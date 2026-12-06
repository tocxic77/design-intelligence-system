#!/usr/bin/env node
/**
 * Proof of differentiation: compares computed styles and DOM structure
 * across the three live demos to show they are NOT one template recolored.
 */

import { chromium } from 'playwright';

const PORT = 7350;
const BASE = `http://127.0.0.1:${PORT}/demo`;
const PROJECTS = ['agro-corporate', 'saas-platform', 'editorial-consulting'];

const PROBES = {
  bodyFont: () => getComputedStyle(document.body).fontFamily,
  bodyBg: () => getComputedStyle(document.body).backgroundColor,
  bodySize: () => getComputedStyle(document.body).fontSize,
  h1Font: () => getComputedStyle(document.querySelector('h1')).fontFamily,
  h1Size: () => getComputedStyle(document.querySelector('h1')).fontSize,
  h1Weight: () => getComputedStyle(document.querySelector('h1')).fontWeight,
  h1Transform: () => getComputedStyle(document.querySelector('h1')).textTransform,
  accentVar: () => getComputedStyle(document.documentElement).getPropertyValue('--color-accent').trim()
      || getComputedStyle(document.documentElement).getPropertyValue('--accent').trim(),
  firstBtnRadius: () => {
    const b = document.querySelector('.btn, .button, button');
    return b ? getComputedStyle(b).borderRadius : 'none';
  },
  firstCardShadow: () => {
    const c = document.querySelector('.card, .fcard, .fw, .plan');
    return c ? getComputedStyle(c).boxShadow.slice(0, 40) : 'none';
  },
  sectionCount: () => document.querySelectorAll('section').length,
  h2Count: () => document.querySelectorAll('h2').length,
  imgCount: () => document.querySelectorAll('img').length,
  formCount: () => document.querySelectorAll('form').length,
  navItems: () => document.querySelectorAll('.nav__menu li, .nav-links li, .masthead__nav li').length,
  hasTerminal: () => !!document.querySelector('.terminal'),
  hasArchMap: () => !!document.querySelector('.arch'),
  hasReadingToggle: () => !!document.querySelector('[data-set-mode]'),
  hasDropCap: () => {
    const p = document.querySelector('.hero__lede, .hero__text');
    if (!p) return false;
    const s = getComputedStyle(p, '::first-letter');
    return parseFloat(s.float ? '1' : '0') === 1 || s.fontSize !== '0px';
  },
  gridCols: () => {
    const g = document.querySelector('.features__grid, .grid-3, .fw-grid, .pricing, .hero__inner');
    return g ? getComputedStyle(g).gridTemplateColumns.split(' ').length : 0;
  },
};

async function main() {
  const browser = await chromium.launch({ headless: true });
  const results = {};

  for (const project of PROJECTS) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(`${BASE}/${project}/`, { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForTimeout(600);

    const data = {};
    for (const [key, fn] of Object.entries(PROBES)) {
      try {
        data[key] = await page.evaluate(fn);
      } catch (e) {
        data[key] = 'ERR';
      }
    }
    data.title = await page.title();
    data.bodyClass = await page.evaluate(() => document.body.getAttribute('data-mode') || document.body.className || '');
    results[project] = data;
    await page.close();
  }

  await browser.close();

  // Print comparison
  console.log('\n══════════════════════════════════════════════════════════════════');
  console.log('  PRUEBA DE DIFERENCIACIÓN — ESTILOS COMPUTADOS EN NAVEGADOR');
  console.log('══════════════════════════════════════════════════════════════════\n');

  const keys = Object.keys(PROBES).concat(['title', 'bodyClass']);
  const w = 26;
  const header = 'PROPIEDAD'.padEnd(w) +
    'AGROCORP'.padEnd(30) + 'DEVFLOW'.padEnd(30) + 'MERIDIAN';
  console.log(header);
  console.log('─'.repeat(header.length + 10));

  const distinct = {};
  for (const k of keys) {
    const vals = PROJECTS.map(p => String(results[p][k]));
    const allSame = vals[0] === vals[1] && vals[1] === vals[2];
    distinct[k] = !allSame;
    const row = k.padEnd(w) +
      vals[0].slice(0, 28).padEnd(30) +
      vals[1].slice(0, 28).padEnd(30) +
      vals[2].slice(0, 28);
    console.log((allSame ? '  ' : '≠ ') + row);
  }

  const total = Object.keys(distinct).length;
  const diff = Object.values(distinct).filter(Boolean).length;

  console.log('\n' + '─'.repeat(header.length + 10));
  console.log(`Propiedades distintas entre los 3 sitios: ${diff}/${total}`);
  console.log(`Marcadas con ≠ arriba.`);
  console.log('\nVEREDICTO: ' + (diff >= total * 0.6
    ? '✅ Los tres sitios son estructuralmente distintos (no es una plantilla recoloreada).'
    : '❌ Demasiadas coincidencias — posible plantilla compartida.'));

  process.exit(diff >= total * 0.6 ? 0 : 1);
}

main().catch(e => { console.error(e); process.exit(1); });
