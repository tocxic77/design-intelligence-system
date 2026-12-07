#!/usr/bin/env node
/**
 * Detect horizontal overflow at 390px in each demo.
 */
import { chromium } from 'playwright';

const PORT = 7350;
const PROJECTS = ['agro-corporate', 'saas-platform', 'editorial-consulting'];

const findOverflow = () => {
  const vw = document.documentElement.clientWidth;
  const out = [];
  document.querySelectorAll('*').forEach(el => {
    const r = el.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) return;
    if (r.right > vw + 1 || r.left < -1) {
      out.push({
        tag: el.tagName.toLowerCase(),
        cls: (el.className || '').toString().slice(0, 60),
        left: Math.round(r.left),
        right: Math.round(r.right),
        width: Math.round(r.width),
      });
    }
  });
  return { vw, scrollWidth: document.documentElement.scrollWidth, items: out.slice(0, 25) };
};

for (const project of PROJECTS) {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(`http://127.0.0.1:${PORT}/demo/${project}/`, {
    waitUntil: 'networkidle',
    timeout: 60000,
  });
  await page.waitForTimeout(700);
  const res = await page.evaluate(findOverflow);

  console.log(`\n=== ${project} === viewport=${res.vw} scrollWidth=${res.scrollWidth}`);
  if (res.items.length === 0) {
    console.log('  no overflow');
  } else {
    for (const it of res.items) {
      console.log(
        `  <${it.tag} class="${it.cls}"> left=${it.left} right=${it.right} w=${it.width}`
      );
    }
  }
  await browser.close();
}
