#!/usr/bin/env node
/**
 * Final delivery verification: HTTP status, console errors, viewport widths,
 * screenshot integrity per manifest.
 */
import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';

const PORT = 7350;
const PROJECTS = ['agro-corporate', 'saas-platform', 'editorial-consulting'];
let failures = 0;

const browser = await chromium.launch({ headless: true });

for (const project of PROJECTS) {
  console.log(`\n${'═'.repeat(64)}\n  ${project}\n${'═'.repeat(64)}`);

  // 1. HTTP + console errors
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(e.message));

  const resp = await page.goto(`http://127.0.0.1:${PORT}/demo/${project}/`, {
    waitUntil: 'networkidle', timeout: 60000,
  });
  console.log(`  HTTP            ${resp.status()} ${resp.status() === 200 ? '✅' : '❌'}`);
  if (resp.status() !== 200) failures++;

  console.log(`  Console errors  ${errors.length === 0 ? '0 ✅' : errors.length + ' ❌'}`);
  errors.slice(0, 3).forEach(e => console.log(`     · ${e.slice(0, 90)}`));
  if (errors.length) failures++;

  // 2. Titles
  console.log(`  Title           ${(await page.title()).slice(0, 50)}`);

  // 3. Overflow at both widths
  for (const w of [1440, 390]) {
    await page.setViewportSize({ width: w, height: 900 });
    await page.waitForTimeout(300);
    const sw = await page.evaluate(() => document.documentElement.scrollWidth);
    const ok = sw <= w + 1;
    console.log(`  No overflow @${w}  scrollWidth=${sw} ${ok ? '✅' : '❌'}`);
    if (!ok) failures++;
  }

  // 4. Images loaded - scroll to trigger lazy loading
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(1000);
  
  const imgStats = await page.evaluate(() => {
    const imgs = [...document.images];
    return {
      total: imgs.length,
      broken: imgs.filter(i => !i.complete || i.naturalWidth === 0).map(i => i.currentSrc.split('/').pop()),
    };
  });
  console.log(`  Images          ${imgStats.total} total, ${imgStats.broken.length} broken ${imgStats.broken.length === 0 ? '✅' : '❌ ' + imgStats.broken.join(',')}`);
  if (imgStats.broken.length) failures++;

  await page.close();

  // 5. Manifest + PNG integrity
  const dir = path.join('demo', project, 'screenshots');
  const manifest = JSON.parse(fs.readFileSync(path.join(dir, 'manifest.json'), 'utf8'));
  let bad = 0;
  for (const shot of manifest.screenshots) {
    const buf = fs.readFileSync(path.join(dir, shot.file));
    const w = buf.readUInt32BE(16);
    const expect = shot.viewport.split('x')[0] | 0;
    if (buf.length !== shot.imageBytes || w !== expect) bad++;
  }
  console.log(`  Screenshots     ${manifest.screenshots.length} in manifest, ${bad} mismatched ${bad === 0 ? '✅' : '❌'}`);
  if (bad) failures++;
}

await browser.close();

console.log(`\n${'═'.repeat(64)}`);
console.log(failures === 0 ? '  ✅ DELIVERY VERIFIED — all checks passed' : `  ❌ ${failures} check(s) failed`);
console.log('═'.repeat(64));
process.exit(failures ? 1 : 0);
