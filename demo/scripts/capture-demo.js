#!/usr/bin/env node
/**
 * Playwright screenshot capture for a demo project
 * Usage: node scripts/capture-demo.js <project-dir-name> [sections...]
 */

import { chromium } from 'playwright';
import fs from 'fs/promises';
import path from 'path';

const project = process.argv[2];
if (!project) {
  console.error('Usage: node scripts/capture-demo.js <project-dir-name>');
  process.exit(1);
}

const DEMO_DIR = path.join(process.cwd(), 'demo', project);
const SCREENSHOTS_DIR = path.join(DEMO_DIR, 'screenshots');
const BASE_URL = `file://${DEMO_DIR.replace(/\\/g, '/')}/index.html`;

// Sections per project
const SECTIONS = {
  'agro-corporate': [
    { sel: 'header.hero', name: 'hero' },
    { sel: '#tecnologia', name: 'features' },
    { sel: '#casos', name: 'case-study' },
    { sel: '#contacto', name: 'cta' },
    { sel: 'footer.footer', name: 'footer' },
  ],
  'saas-platform': [
    { sel: 'header.hero', name: 'hero' },
    { sel: '#platform', name: 'platform' },
    { sel: '#architecture', name: 'architecture' },
    { sel: '#pricing', name: 'pricing' },
    { sel: '#cta', name: 'cta' },
    { sel: 'footer.footer', name: 'footer' },
  ],
  'editorial-consulting': [
    { sel: 'header.masthead', name: 'masthead' },
    { sel: '#thinking', name: 'thinking' },
    { sel: '#work', name: 'work' },
    { sel: '#frameworks', name: 'frameworks' },
    { sel: '#firm', name: 'firm' },
    { sel: 'section.brief', name: 'newsletter' },
    { sel: 'footer.colophon', name: 'colophon' },
  ],
};

const VIEWPORTS = [
  { width: 1440, height: 900 },
  { width: 390, height: 844 },
];

async function scrollThrough(page) {
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let total = 0;
      const step = 150;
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
  console.log(`🎭 Capturing: ${project}\n`);
  await fs.mkdir(SCREENSHOTS_DIR, { recursive: true });

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  // Full homepage per viewport
  for (const vp of VIEWPORTS) {
    await page.setViewportSize(vp);
    await page.goto(BASE_URL, { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForTimeout(800);
    await scrollThrough(page);
    await page.waitForTimeout(600);
    const out = path.join(SCREENSHOTS_DIR, `homepage-${vp.width}w.png`);
    await page.screenshot({ path: out, fullPage: true });
    console.log(`✅ homepage-${vp.width}w.png`);
  }

  // Sections per viewport
  for (const vp of VIEWPORTS) {
    await page.setViewportSize(vp);
    await page.goto(BASE_URL, { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForTimeout(600);
    await scrollThrough(page);

    for (const sec of (SECTIONS[project] || [])) {
      try {
        const loc = page.locator(sec.sel).first();
        await loc.scrollIntoViewIfNeeded();
        await page.waitForTimeout(350);
        const out = path.join(SCREENSHOTS_DIR, `${sec.name}-${vp.width}w.png`);
        await loc.screenshot({ path: out });
        console.log(`✅ ${sec.name}-${vp.width}w.png`);
      } catch (e) {
        console.log(`⚠️  ${sec.name}-${vp.width}w skipped: ${e.message.split('\n')[0]}`);
      }
    }
  }

  await browser.close();

  const files = (await fs.readdir(SCREENSHOTS_DIR)).sort();
  console.log(`\n✨ Done — ${files.length} screenshots in ${SCREENSHOTS_DIR}`);
}

main().catch((e) => { console.error(e); process.exit(1); });
