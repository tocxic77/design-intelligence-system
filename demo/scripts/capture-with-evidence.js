#!/usr/bin/env node
/**
 * Playwright capture with evidence manifest.
 * Captures against the live HTTP server and writes screenshots/manifest.json
 * proving each PNG came from a real browser execution.
 *
 * Usage: node scripts/capture-with-evidence.js <project-dir> [baseUrl]
 */

import { chromium } from 'playwright';
import fs from 'fs/promises';
import crypto from 'crypto';
import path from 'path';

const project = process.argv[2];
if (!project) {
  console.error('Usage: node scripts/capture-with-evidence.js <project-dir> [baseUrl]');
  process.exit(1);
}

const PORT = 7350;
const BASE_URL = process.argv[3] || `http://127.0.0.1:${PORT}/demo/${project}/`;
const DEMO_DIR = path.join(process.cwd(), 'demo', project);
const OUT_DIR = path.join(DEMO_DIR, 'screenshots');

const SECTIONS = {
  'agro-corporate': [
    ['#inicio', 'hero'],
    ['#tecnologia', 'features'],
    ['#casos', 'case-study'],
    ['#contacto', 'cta'],
    ['footer.footer', 'footer'],
  ],
  'saas-platform': [
    ['.hero', 'hero'],
    ['#platform', 'platform'],
    ['#architecture', 'architecture'],
    ['#pricing', 'pricing'],
    ['#cta', 'cta'],
    ['footer.footer', 'footer'],
  ],
  'editorial-consulting': [
    ['header.masthead', 'masthead'],
    ['#thinking', 'thinking'],
    ['#work', 'work'],
    ['#frameworks', 'frameworks'],
    ['#firm', 'firm'],
    ['section.brief', 'newsletter'],
    ['footer.colophon', 'colophon'],
  ],
};

const VIEWPORTS = [
  { width: 1440, height: 900 },
  { width: 390, height: 844 },
];

function sha256(buf) {
  return crypto.createHash('sha256').update(buf).digest('hex');
}

async function scrollThrough(page) {
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let total = 0;
      const step = 160;
      const timer = setInterval(() => {
        window.scrollBy(0, step);
        total += step;
        if (total >= document.body.scrollHeight - window.innerHeight) {
          clearInterval(timer);
          window.scrollTo(0, 0);
          resolve();
        }
      }, 40);
    });
  });
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });

  const browser = await chromium.launch({ headless: true });
  const browserVersion = browser.version();
  const context = await browser.newContext({
    userAgent: 'DevFlow-Capture/1.0 Playwright',
    colorScheme: 'light',
  });
  const page = await context.newPage();

  const manifest = {
    project,
    url: BASE_URL,
    capturedAt: new Date().toISOString(),
    playwrightVersion: '1.56+',
    browser: 'chromium',
    browserVersion,
    node: process.version,
    platform: process.platform,
    screenshots: [],
  };

  // Full page per viewport
  for (const vp of VIEWPORTS) {
    await page.setViewportSize(vp);
    await page.goto(BASE_URL, { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForTimeout(700);
    await scrollThrough(page);
    await page.waitForTimeout(500);

    const title = await page.title();
    const bodyLen = (await page.content()).length;

    const file = `homepage-${vp.width}w.png`;
    const full = path.join(OUT_DIR, file);
    const buf = await page.screenshot({ path: full, fullPage: true });

    manifest.screenshots.push({
      file,
      kind: 'full-page',
      viewport: `${vp.width}x${vp.height}`,
      documentTitle: title,
      documentBytes: bodyLen,
      imageBytes: buf.length,
      sha256: sha256(buf),
    });
    console.log(`✅ ${file} (${(buf.length / 1024).toFixed(0)} KB)`);
  }

  // Sections per viewport
  for (const vp of VIEWPORTS) {
    await page.setViewportSize(vp);
    await page.goto(BASE_URL, { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForTimeout(500);
    await scrollThrough(page);

    for (const [sel, name] of (SECTIONS[project] || [])) {
      try {
        const loc = page.locator(sel).first();
        await loc.scrollIntoViewIfNeeded();
        await page.waitForTimeout(300);
        const box = await loc.boundingBox();
        if (!box || box.width < 10 || box.height < 10) {
          console.log(`⚠️  ${name}-${vp.width}w zero-size, skipped`);
          continue;
        }
        const file = `${name}-${vp.width}w.png`;
        const full = path.join(OUT_DIR, file);
        const buf = await loc.screenshot({ path: full });

        manifest.screenshots.push({
          file,
          kind: 'section',
          selector: sel,
          viewport: `${vp.width}x${vp.height}`,
          elementBox: {
            width: Math.round(box.width),
            height: Math.round(box.height),
          },
          imageBytes: buf.length,
          sha256: sha256(buf),
        });
        console.log(`✅ ${file}`);
      } catch (e) {
        console.log(`⚠️  ${name}-${vp.width}w: ${e.message.split('\n')[0]}`);
      }
    }
  }

  await browser.close();

  const manifestPath = path.join(OUT_DIR, 'manifest.json');
  await fs.writeFile(manifestPath, JSON.stringify(manifest, null, 2));

  console.log(`\n📄 Manifest: ${manifestPath}`);
  console.log(`✨ ${manifest.screenshots.length} screenshots with evidence`);
}

main().catch((e) => { console.error(e); process.exit(1); });
