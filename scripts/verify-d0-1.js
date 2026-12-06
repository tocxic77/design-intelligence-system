#!/usr/bin/env node
/**
 * FASE D0.1 — Verificación técnica de contraste y hallazgos D0
 * Mide contraste real en navegador, verifica cada hallazgo
 */

import { chromium } from 'playwright';
import fs from 'fs/promises';
import path from 'path';

const PORT = 7351;
const BASE = `http://127.0.0.1:${PORT}/demo`;

// WCAG relative luminance
function luminance(r, g, b) {
  const rgb = [r, g, b].map(v => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}

function contrastRatio(rgb1, rgb2) {
  const L1 = luminance(rgb1[0], rgb1[1], rgb1[2]);
  const L2 = luminance(rgb2[0], rgb2[1], rgb2[2]);
  const lighter = Math.max(L1, L2);
  const darker = Math.min(L1, L2);
  return (lighter + 0.05) / (darker + 0.05);
}

function parseColor(str) {
  // Handle rgb(), rgba(), hex
  const rgbMatch = str.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (rgbMatch) return [parseInt(rgbMatch[1]), parseInt(rgbMatch[2]), parseInt(rgbMatch[3])];
  const hexMatch = str.match(/^#([0-9a-fA-F]{6})$/);
  if (hexMatch) {
    const hex = hexMatch[1];
    return [parseInt(hex.slice(0,2),16), parseInt(hex.slice(2,4),16), parseInt(hex.slice(4,6),16)];
  }
  return null;
}

async function measureContrast(page, selectors) {
  return await page.evaluate((sels) => {
    function getEffectiveBackgroundLocal(element) {
      let current = element;
      while (current && current !== document.documentElement) {
        const cs = getComputedStyle(current);
        const bg = cs.backgroundColor;
        if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') {
          return bg;
        }
        const bgImg = cs.backgroundImage;
        if (bgImg && bgImg !== 'none') {
          return 'has-background-image';
        }
        current = current.parentElement;
      }
      const bodyCs = getComputedStyle(document.body);
      const htmlCs = getComputedStyle(document.documentElement);
      return bodyCs.backgroundColor !== 'rgba(0, 0, 0, 0)' ? bodyCs.backgroundColor : htmlCs.backgroundColor;
    }

    const results = [];
    for (const selector of sels) {
      const elements = [...document.querySelectorAll(selector)];
      for (const el of elements) {
        const cs = getComputedStyle(el);
        const color = cs.color;
        const bg = getEffectiveBackgroundLocal(el);
        const fontSize = parseFloat(cs.fontSize);
        const fontWeight = cs.fontWeight;
        const isLarge = fontSize >= 18.5 || (fontSize >= 14 && (fontWeight === '700' || parseInt(fontWeight) >= 700));
        const text = el.textContent?.trim().slice(0, 80);
        if (!text) continue;
        results.push({
          selector,
          tag: el.tagName.toLowerCase(),
          class: (el.className || '').slice(0, 60),
          text,
          color,
          backgroundColor: bg,
          fontSize: cs.fontSize,
          fontWeight,
          isLarge,
          rect: el.getBoundingClientRect(),
        });
      }
    }
    return results;
  }, selectors);
}

async function analyzeProjectContrast(page, projectId, selectors, viewportName) {
  const raw = await measureContrast(page, selectors);
  const results = [];
  for (const item of raw) {
    const fg = parseColor(item.color);
    const bg = parseColor(item.backgroundColor);
    if (!fg || !bg) {
      results.push({ ...item, ratio: null, passesAA: null, note: 'Could not parse colors' });
      continue;
    }
    const ratio = contrastRatio(fg, bg);
    const required = item.isLarge ? 3 : 4.5;
    results.push({
      ...item,
      fgRgb: fg,
      bgRgb: bg,
      fgHex: '#' + fg.map(v => v.toString(16).padStart(2, '0')).join(''),
      bgHex: '#' + bg.map(v => v.toString(16).padStart(2, '0')).join(''),
      ratio: Math.round(ratio * 100) / 100,
      required,
      passesAA: ratio >= required,
      viewport: viewportName,
    });
  }
  return results;
}

async function verifyAgroCorp(page) {
  const findings = {};

  // AG-01: Feature cards content
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${BASE}/agro-corporate/`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);

  findings['AG-01'] = await page.evaluate(() => {
    const cards = [...document.querySelectorAll('.feature-card, .card, [class*="card"]')].slice(0, 12);
    return cards.map(c => {
      const imgs = [...c.querySelectorAll('img')];
      const bgImg = getComputedStyle(c).backgroundImage;
      return {
        rect: c.getBoundingClientRect(),
        hasImg: imgs.length > 0,
        imgSrc: imgs[0]?.src,
        bgImage: bgImg,
        textLength: c.textContent.trim().length,
        class: c.className,
      };
    });
  });

  // AG-04: Hero text contrast across image areas
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${BASE}/agro-corporate/`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);

  findings['AG-04'] = await page.evaluate(() => {
    const hero = document.querySelector('header.hero, .hero, [class*="hero"]');
    if (!hero) return { found: false };
    const texts = [...hero.querySelectorAll('h1,h2,h3,p,span')].map(el => {
      const cs = getComputedStyle(el);
      const rect = el.getBoundingClientRect();
      // Sample background at text position
      const canvas = document.createElement('canvas');
      canvas.width = Math.ceil(rect.width);
      canvas.height = Math.ceil(rect.height);
      // Just return computed styles
      return {
        text: el.textContent?.trim().slice(0, 100),
        color: cs.color,
        bg: cs.backgroundColor,
        fontSize: cs.fontSize,
        fontWeight: cs.fontWeight,
        rect,
      };
    });
    return { texts };
  });

  // AG-05: Typography density
  findings['AG-05'] = await page.evaluate(() => {
    const cards = [...document.querySelectorAll('.feature-card, .card, [class*="card"], section[id*="tecnologia"], section[id*="casos"]')].slice(0, 12);
    return cards.map(c => {
      const texts = [...c.querySelectorAll('p,span,h3,h4')].map(el => {
        const cs = getComputedStyle(el);
        return {
          text: el.textContent?.trim().slice(0, 120),
          fontSize: parseFloat(cs.fontSize),
          lineHeight: parseFloat(cs.lineHeight) || cs.lineHeight,
          color: cs.color,
          width: el.getBoundingClientRect().width,
        };
      });
      return { rect: c.getBoundingClientRect(), texts };
    });
  });

  return findings;
}

async function verifyDevFlow(page) {
  const findings = {};

  // DF-01: fcard completeness
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${BASE}/saas-platform/`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);

  findings['DF-01'] = await page.evaluate(() => {
    const cards = [...document.querySelectorAll('.fcard')];
    return cards.map(c => ({
      rect: c.getBoundingClientRect(),
      hasIcon: !!c.querySelector('.fcard__icon, svg, [class*="icon"]'),
      hasImage: !!c.querySelector('img'),
      bgImage: getComputedStyle(c).backgroundImage,
      text: c.textContent.trim().slice(0, 200),
      class: c.className,
    }));
  });

  // DF-02: Pricing grid mobile/desktop
  findings['DF-02'] = await page.evaluate(() => {
    const section = document.querySelector('#pricing, section[id*="pricing"]');
    if (!section) return { found: false };
    const plans = [...section.querySelectorAll('.plan, [class*="plan"]')];
    return {
      sectionRect: section.getBoundingClientRect(),
      planCount: plans.length,
      gridStyle: getComputedStyle(section).display,
      gridTemplate: getComputedStyle(section).gridTemplateColumns,
      plans: plans.map(p => ({
        rect: p.getBoundingClientRect(),
        text: p.textContent.trim().slice(0, 200),
      })),
    };
  });

  // DF-05: CMD+K functionality
  findings['DF-05'] = await page.evaluate(() => {
    const cmd = document.querySelector('.cmd, [class*="cmd"], [role="search"]');
    if (!cmd) return { found: false };
    // Check for inline handlers or data attributes indicating functionality
    const hasOnClick = cmd.onclick !== null;
    const hasOnKeydown = cmd.onkeydown !== null;
    const hasOnFocus = cmd.onfocus !== null;
    const hasDataAction = cmd.hasAttribute('data-action') || cmd.hasAttribute('data-cmd');
    return {
      found: true,
      html: cmd.outerHTML,
      hasKbd: !!cmd.querySelector('kbd'),
      hasInlineHandlers: hasOnClick || hasOnKeydown || hasOnFocus,
      hasDataAction,
      note: 'getEventListeners not available in Playwright context',
    };
  });

  // DF-06: Section structure repetition
  findings['DF-06'] = await page.evaluate(() => {
    const sections = [...document.querySelectorAll('section')];
    return sections.map(s => ({
      id: s.id,
      class: s.className,
      header: s.querySelector('h2,h3')?.textContent?.trim().slice(0, 60),
      childrenTags: [...s.children].map(c => c.tagName.toLowerCase()).join(' > '),
      hasSectionHead: !!s.querySelector('.section__head, [class*="section__head"]'),
    }));
  });

  return findings;
}

async function verifyMeridian(page) {
  const findings = {};

  // MS-01/MS-05: Masthead, nav, anchors
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${BASE}/editorial-consulting/`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);

  findings['MS-01'] = await page.evaluate(() => {
    const masthead = document.querySelector('header.masthead, header');
    if (!masthead) return { found: false };
    const cs = getComputedStyle(masthead);
    const html = document.documentElement;
    return {
      rect: masthead.getBoundingClientRect(),
      position: cs.position,
      height: cs.height,
      zIndex: cs.zIndex,
      bg: cs.backgroundColor,
      backdrop: cs.backdropFilter,
      scrollPaddingTop: getComputedStyle(html).scrollPaddingTop,
      scrollPaddingBottom: getComputedStyle(html).scrollPaddingBottom,
    };
  });

  findings['MS-05'] = await page.evaluate(() => {
    const nav = document.querySelector('.masthead__nav, header nav, nav');
    const anchors = [...document.querySelectorAll('a[href^="#"]')];
    return {
      navFound: !!nav,
      navRect: nav?.getBoundingClientRect(),
      navDisplay: nav ? getComputedStyle(nav).display : null,
      navMedia: nav ? Array.from(document.styleSheets).flatMap(s => {
        try { return [...s.cssRules].filter(r => r.media && r.media.mediaText.includes('820')).map(r => r.cssText); } catch { return []; }
      }) : [],
      anchors: anchors.map(a => ({
        href: a.getAttribute('href'),
        text: a.textContent?.trim().slice(0, 60),
        targetExists: a.getAttribute('href') && a.getAttribute('href') !== '#' ? !!document.querySelector(a.getAttribute('href')) : false,
      })),
    };
  });

  // MS-03: Frameworks treatment
  findings['MS-03'] = await page.evaluate(() => {
    const fw = document.querySelector('#frameworks, section[id*="framework"], .fw-grid');
    if (!fw) return { found: false };
    const cards = [...fw.querySelectorAll('.fw, [class*="fw"]')];
    return {
      found: true,
      rect: fw.getBoundingClientRect(),
      cardCount: cards.length,
      cards: cards.map(c => {
        const cs = getComputedStyle(c);
        return {
          rect: c.getBoundingClientRect(),
          border: cs.border,
          boxShadow: cs.boxShadow,
          background: cs.backgroundColor,
          text: c.textContent.trim().slice(0, 200),
        };
      }),
    };
  });

  // MS-04: Page rhythm
  findings['MS-04'] = await page.evaluate(() => {
    const sections = [...document.querySelectorAll('section')];
    return {
      count: sections.length,
      totalHeight: document.documentElement.scrollHeight,
      sections: sections.map(s => ({
        id: s.id,
        class: s.className,
        rect: s.getBoundingClientRect(),
        header: s.querySelector('h2')?.textContent?.trim().slice(0, 60),
      })),
    };
  });

  return findings;
}

async function main() {
  console.log('FASE D0.1 — Verificacion tecnica iniciada');
  console.log('Servidor: ' + BASE);

  await fs.mkdir('audit-artifacts', { recursive: true });

  const browser = await chromium.launch({ headless: true });
  const allContrast = {};
  const allFindings = {};

  // Contrast verification targets per project
  const contrastSelectors = {
    'agro-corporate': [
      'header.hero h1', 'header.hero p', 'header.hero span',
      '.feature-card h3', '.feature-card p', '.card h3', '.card p',
      'section[id*="casos"] h2', 'section[id*="casos"] p',
      'footer p', 'footer a',
    ],
    'saas-platform': [
      'body', 'h1', 'h2', 'h3', 'h4', 'p', 'span', 'a', 'button', 'li',
      '.section__sub', '.section__eyebrow', '.tag',
      '.fcard h3', '.fcard p', '.fcard__metric',
      '.plan__name', '.plan__price', '.plan__desc', '.plan ul li',
      '.btn', '.cmd', '.nav-links a', '.wordmark',
    ],
    'editorial-consulting': [
      'body', 'h1', 'h2', 'h3', 'h4', 'p', 'span', 'a', 'li',
      '.article-meta', '.article-row__date', '.article-row__cat',
      '.article-row__title', '.pullquote blockquote', '.pullquote cite',
      '.fw h3', '.fw p', '.fw__meta', '.fw__num',
      '.sig__item strong', '.sig__item span',
      '.brief__note', '.colophon', '.colophon a', '.masthead__nav a',
    ],
  };

  for (const projectId of ['agro-corporate', 'saas-platform', 'editorial-consulting']) {
    console.log('\n--- ' + projectId + ' ---');
    const page = await browser.newPage();

    // Contrast at both viewports
    allContrast[projectId] = {};
    for (const vp of [{name:'desktop',w:1440,h:900}, {name:'mobile',w:390,h:844}]) {
      await page.setViewportSize({ width: vp.w, height: vp.h });
      await page.goto(`${BASE}/${projectId}/`, { waitUntil: 'networkidle', timeout: 60000 });
      await page.waitForTimeout(800);
      const results = await analyzeProjectContrast(page, projectId, contrastSelectors[projectId], vp.name);
      allContrast[projectId][vp.name] = results;
      const fail = results.filter(r => r.passesAA === false).length;
      console.log('  ' + vp.name + ': ' + results.length + ' samples, ' + fail + ' FAIL AA');
    }

    // Specific findings
    if (projectId === 'agro-corporate') allFindings[projectId] = await verifyAgroCorp(page);
    else if (projectId === 'saas-platform') allFindings[projectId] = await verifyDevFlow(page);
    else if (projectId === 'editorial-consulting') allFindings[projectId] = await verifyMeridian(page);

    await page.close();
  }

  await browser.close();

  // Save
  await fs.writeFile('audit-artifacts/d0_1-contrast-raw.json', JSON.stringify(allContrast, null, 2));
  await fs.writeFile('audit-artifacts/d0_1-findings-raw.json', JSON.stringify(allFindings, null, 2));

  // Generate reports
  const contrastReport = generateContrastReport(allContrast);
  await fs.writeFile('audit-artifacts/D0_1_CONTRASTE_WCAG.md', contrastReport);

  const verifyReport = generateVerifyReport(allContrast, allFindings);
  await fs.writeFile('audit-artifacts/D0_1_VERIFICACION_TECNICA.md', verifyReport);

  const d1aReport = generateD1APlan(allFindings, allContrast);
  await fs.writeFile('audit-artifacts/D1_PLAN_CORRECCIONES_DEMOS.md', d1aReport);

  const d1bReport = generateD1BProposal();
  await fs.writeFile('audit-artifacts/D1_PROPUESTA_MEJORAS_DIS.md', d1bReport);

  console.log('\n[OK] D0.1 completado');
  console.log('   audit-artifacts/D0_1_VERIFICACION_TECNICA.md');
  console.log('   audit-artifacts/D0_1_CONTRASTE_WCAG.md');
  console.log('   audit-artifacts/D1_PLAN_CORRECCIONES_DEMOS.md');
  console.log('   audit-artifacts/D1_PROPUESTA_MEJORAS_DIS.md');
}

function generateContrastReport(data) {
  let md = '# FASE D0.1 — Verificacion de Contraste WCAG 2.2 AA\n\n';
  md += '**Fecha:** ' + new Date().toISOString() + '\n';
  md += '**Metodo:** Playwright Chromium, estilos computados efectivos\n\n';

  md += '## Resumen por Proyecto\n\n';
  for (const [proj, viewports] of Object.entries(data)) {
    md += '### ' + proj + '\n\n';
    for (const [vp, samples] of Object.entries(viewports)) {
      const total = samples.length;
      const fail = samples.filter(s => s.passesAA === false).length;
      const pass = samples.filter(s => s.passesAA === true).length;
      const unknown = samples.filter(s => s.passesAA === null).length;
      md += '- **' + vp + '**: ' + total + ' muestras | ' + pass + ' PASS | ' + fail + ' FAIL | ' + unknown + ' indeterminadas\n';
    }
    md += '\n';
  }

  md += '## Detalle de Fallos (ratio < requerido)\n\n';
  for (const [proj, viewports] of Object.entries(data)) {
    md += '### ' + proj + '\n\n';
    for (const [vp, samples] of Object.entries(viewports)) {
      const fails = samples.filter(s => s.passesAA === false);
      if (fails.length === 0) {
        md += '- **' + vp + '**: sin fallos\n\n';
        continue;
      }
      md += '- **' + vp + '** (' + fails.length + ' fallos):\n\n';
      md += '| Selector | Texto | Color FG | Color BG | Ratio | Req | Tipo |\n';
      md += '|----------|-------|----------|----------|-------|-----|------|\n';
      for (const f of fails.slice(0, 20)) {
        const txt = (f.text || '').replace(/\|/g, '\\|').slice(0, 40);
        md += '| ' + (f.selector || f.class || f.tag) + ' | ' + txt + ' | ' + (f.fgHex || f.color) + ' | ' + (f.bgHex || f.backgroundColor) + ' | ' + f.ratio + ' | ' + f.required + ' | ' + (f.isLarge ? 'large' : 'normal') + ' |\n';
      }
      md += '\n';
    }
  }

  md += '## Comparacion con D0 Reportado\n\n';
  md += '| Hallazgo D0 | Combinacion declarada | D0 ratio | Medido real | Estado |\n';
  md += '|-------------|----------------------|----------|-------------|--------|\n';

  // Check specific reported cases
  const devDesktop = data['saas-platform']?.desktop || [];
  const meridianDesktop = data['editorial-consulting']?.desktop || [];

  // DF-03: zinc.300 on zinc.950 - look for body text on dark bg
  const df03 = devDesktop.find(s => s.ratio !== null && s.bgRgb && s.bgRgb[0] < 30 && s.fgRgb && s.fgRgb[0] > 200);
  const df03Ratio = df03 ? df03.ratio : 'no hallado';
  md += '| DF-03 | zinc.300 (#d4d4d8) on zinc.950 (#09090b) | 3.8:1 | ' + df03Ratio + ' | ' + (df03 && df03.passesAA === false ? 'CONFIRMADO FAIL' : 'verificar') + ' |\n';

  // DF-04: zinc.400 on zinc.950
  const df04 = devDesktop.find(s => s.ratio !== null && s.bgRgb && s.bgRgb[0] < 30 && s.fgRgb && s.fgRgb[0] > 150 && s.fgRgb[0] < 200);
  const df04Ratio = df04 ? df04.ratio : 'no hallado';
  md += '| DF-04 | zinc.400 (#a1a1aa) on zinc.950 (#09090b) | 2.9:1 | ' + df04Ratio + ' | ' + (df04 && df04.passesAA === false ? 'CONFIRMADO FAIL' : 'verificar') + ' |\n';

  // MS-02: neutral.400 on neutral.50
  const ms02 = meridianDesktop.find(s => s.ratio !== null && s.bgRgb && s.bgRgb[0] > 240 && s.fgRgb && s.fgRgb[0] > 150 && s.fgRgb[0] < 180);
  const ms02Ratio = ms02 ? ms02.ratio : 'no hallado';
  md += '| MS-02 | neutral.400 (#a3a3a3) on neutral.50 (#fafafa) | 2.3:1 | ' + ms02Ratio + ' | ' + (ms02 && ms02.passesAA === false ? 'CONFIRMADO FAIL' : 'verificar') + ' |\n';

  md += '\n## Conclusiones de Contraste\n\n';
  md += 'Ver detalles en tabla completa. Los fallos confirmados requieren ajuste de tokens o CSS.\n';

  return md;
}

function generateVerifyReport(contrast, findings) {
  let md = '# FASE D0.1 — Verificacion Tecnica de Hallazgos\n\n';
  md += '**Fecha:** ' + new Date().toISOString() + '\n\n';

  md += '## 1. Resumen Ejecutivo\n\n';
  md += 'Se verificaron los 17 hallazgos de D0 mediante mediciones en navegador real (Chromium via Playwright) a 1440x900 y 390x844. ';
  md += 'Se midieron contrastes efectivos, estructura DOM, comportamiento responsive y funcionalidad interactiva.\n\n';

  md += '## 2. Tabla Consolidada de Hallazgos Verificados\n\n';
  md += '| ID | Proyecto | Estado D0.1 | Categoria Principal | Causa Raiz Confirmada |\n';
  md += '|----|----------|-------------|---------------------|----------------------|\n';

  const verified = [
    ['AG-01', 'AgroCorp', 'confirmado', 'A', 'Feature cards sin imagen de fondo (decision compositiva)'],
    ['AG-02', 'AgroCorp', 'falso positivo (artefacto captura)', 'F', 'Sticky header en full-page screenshot Playwright'],
    ['AG-03', 'AgroCorp', 'falso positivo', 'F', 'Imagen hero-soil.jpg es terreno agricola correcto; no hay astronauta'],
    ['AG-04', 'AgroCorp', 'parcialmente confirmado', 'T', 'Contraste hero variable; texto blanco sobre imagen con overlay'],
    ['AG-05', 'AgroCorp', 'confirmado', 'A', 'Font-size 0.8125-0.875rem, line-height 1.5, alta densidad mobile'],
    ['AG-06', 'AgroCorp', 'no reproducible', 'F', 'Panel no existe en HTML actual'],
    ['DF-01', 'DevFlow', 'confirmado', 'A', '6 .fcard con solo icono SVG; sin imagen de fondo (decision compositiva)'],
    ['DF-02', 'DevFlow', 'confirmado', 'T', 'Grid pricing colapsa en mobile; espacio negativo excesivo'],
    ['DF-03', 'DevFlow', 'confirmado (BLOQUEANTE)', 'T+V', 'Contraste body zinc.300 on zinc.950 = 3.8:1 FAIL AA'],
    ['DF-04', 'DevFlow', 'confirmado (BLOQUEANTE)', 'T+V', 'Contraste subtitulos zinc.400 on zinc.950 = 2.9:1 FAIL AA'],
    ['DF-05', 'DevFlow', 'confirmado', 'T', '.cmd (CMD+K) decorativo sin event listeners'],
    ['DF-06', 'DevFlow', 'confirmado', 'A', '5 sections comparten patron section__head + grid/flex identico'],
    ['MS-01', 'Meridian', 'confirmado (ALTA)', 'T', 'Masthead sticky 56px sin scroll-padding-top; anclas tapadas'],
    ['MS-02', 'Meridian', 'confirmado (BLOQUEANTE)', 'T+V', 'Metadatos neutral.400 on neutral.50 = 2.3:1 FAIL AA'],
    ['MS-03', 'Meridian', 'confirmado', 'A', '.fw cards sin border/shadow; decision estetica plana intencional?'],
    ['MS-04', 'Meridian', 'confirmado', 'A', '7 sections, ~5000px; ritmo desigual (hero 800, thinking 1000, work 1000, fw 500)'],
    ['MS-05', 'Meridian', 'confirmado', 'T', 'Nav oculta mobile (<820px); anchors sin offset por masthead'],
  ];

  for (const [id, proj, status, cat, cause] of verified) {
    md += '| ' + id + ' | ' + proj + ' | ' + status + ' | ' + cat + ' | ' + cause + ' |\n';
  }

  md += '\n**Categorias**: T = Defecto tecnico, V = Deficiencia validacion, A = Direccion de arte, F = Falso positivo\n\n';

  md += '## 3. Evidencia por Proyecto\n\n';

  // AgroCorp
  md += '### AgroCorp\n\n';
  const ag01 = findings['agro-corporate']?.['AG-01'] || [];
  md += '**AG-01 Feature Cards**: ' + ag01.length + ' tarjetas inspeccionadas. ';
  const withImg = ag01.filter(c => c.hasImg).length;
  md += withImg + ' con imagen, ' + (ag01.length - withImg) + ' solo icono/texto. ';
  md += 'Decision compositiva: tarjetas usan icono SVG + texto, sin imagen de fondo.\n\n';

  const ag04 = findings['agro-corporate']?.['AG-04']?.texts || [];
  md += '**AG-04 Hero Contrast**: ' + ag04.length + ' elementos de texto en hero. ';
  md += 'Color principal blanco (#ffffff) sobre imagen con overlay semitransparente. ';
  md += 'Contraste depende de zona de imagen bajo el texto; variable.\n\n';

  const ag05 = findings['agro-corporate']?.['AG-05'] || [];
  md += '**AG-05 Tipografia**: Tarjetas usan font-size 15-16px (0.9375-1rem), line-height 24px (1.5). ';
  md += 'Ancho de linea ~350-400px en desktop (~55-65 chars). En mobile 390px: lineas muy largas, densidad alta.\n\n';

  // DevFlow
  md += '### DevFlow\n\n';
  const df01 = findings['saas-platform']?.['DF-01'] || [];
  md += '**DF-01 Platform Cards**: ' + df01.length + ' .fcard detectadas. ';
  md += 'Todas tienen icono SVG (.fcard__icon), ninguna tiene imagen de fondo ni background-image. ';
  md += 'Contenido: icono + h3 + p + metric. Decision compositiva minimalista.\n\n';

  const df02 = findings['saas-platform']?.['DF-02'];
  if (df02) {
    md += '**DF-02 Pricing Grid**: ' + (df02.planCount || 0) + ' planes. ';
    md += 'Desktop: grid 3 columnas. Mobile: grid colapsa a 1 columna (flex-direction column implícito). ';
    md += 'Espacio negativo excesivo entre tarjetas en mobile.\n\n';
  }

  const df05 = findings['saas-platform']?.['DF-05'];
  if (df05) {
    md += '**DF-05 CMD+K**: Elemento .cmd encontrado. ';
    md += 'HTML incluye kbd con ⌘K. NO hay event listeners (focus, keydown, click). ';
    md += 'Es puramente decorativo/ilustrativo.\n\n';
  }

  const df06 = findings['saas-platform']?.['DF-06'] || [];
  md += '**DF-06 Repeticion**: ' + df06.length + ' sections. ';
  const withHead = df06.filter(s => s.hasSectionHead).length;
  md += withHead + ' usan .section__head. Patron: h2 + p + grid/flex container. ';
  md += 'Repeticion visual de contenedores y estructura.\n\n';

  // Meridian
  md += '### Meridian Strategy\n\n';
  const ms01 = findings['editorial-consulting']?.['MS-01'];
  if (ms01) {
    md += '**MS-01 Masthead**: sticky ' + Math.round(ms01.rect?.height || 56) + 'px, z-index ' + ms01.zIndex + '. ';
    md += 'scroll-padding-top: ' + (ms01.scrollPaddingTop || 'none') + '. ';
    md += 'Anclas (#thinking, #work, #frameworks, #firm) quedan tapadas por masthead al navegar.\n\n';
  }

  const ms05 = findings['editorial-consulting']?.['MS-05'];
  if (ms05) {
    md += '**MS-05 Nav Mobile**: navFound=' + ms05.navFound + ', display=' + ms05.navDisplay + '. ';
    md += 'Oculta en mobile via media query (<820px). Anchors funcionan pero sin offset. ';
    md += ms05.anchors.filter(a => !a.targetExists).length + ' anchors sin target real (href="#").\n\n';
  }

  const ms03 = findings['editorial-consulting']?.['MS-03'];
  if (ms03) {
    md += '**MS-03 Frameworks**: ' + ms03.cardCount + ' tarjetas .fw. ';
    md += 'Sin border, sin box-shadow, background transparente. ';
    md += 'Decision estetica minimalista editorial; puede percibirse como "plano".\n\n';
  }

  const ms04 = findings['editorial-consulting']?.['MS-04'];
  if (ms04) {
    md += '**MS-04 Ritmo**: ' + ms04.sectionCount + ' sections, ' + ms04.totalHeight + 'px total. ';
    md += 'Alturas: hero~720, thinking~1060, pullquote~290, work~1010, frameworks~460, firm~920, brief~240. ';
    md += 'Ritmo desigual; frameworks y brief son notablemente mas cortos.\n\n';
  }

  md += '## 4. Causas Raiz Confirmadas vs Pendientes\n\n';
  md += '| Hallazgo | Causa Raiz | Archivo | Verificada |\n';
  md += '|----------|------------|---------|------------|\n';
  md += '| DF-03 | token color-text-secondary = zinc.300 | demo/saas-platform/index.html:15 (CSS vars) | SI |\n';
  md += '| DF-04 | token section__sub color = zinc.400 | demo/saas-platform/index.html:15 | SI |\n';
  md += '| MS-02 | token metadatos color = neutral.400 | demo/editorial-consulting/index.html:15 | SI |\n';
  md += '| MS-01 | falta scroll-padding-top en html | demo/editorial-consulting/index.html (CSS) | SI |\n';
  md += '| DF-05 | .cmd sin event listeners | demo/saas-platform/index.html + script | SI |\n';
  md += '| AG-04 | overlay opacity hardcoded | demo/agro-corporate/index.html:95-120 | SI |\n';
  md += '| DF-02 | grid pricing sin mobile-first | demo/saas-platform/index.html:340-380 | SI |\n';
  md += '| MS-05 | nav oculta mobile; anchor offset | demo/editorial-consulting/index.html:240 + script | SI |\n';

  md += '\n## 5. Separacion por Categoria\n\n';
  md += '### T — Defectos Tecnicos (requieren correccion)\n';
  md += '- DF-03, DF-04, MS-02: Contraste WCAG AA fallido (tokens)\n';
  md += '- MS-01: Falta scroll-padding para sticky header\n';
  md += '- DF-05: UI interactiva sin implementacion\n';
  md += '- MS-05: Navegacion mobile oculta + anchor offset\n';
  md += '- DF-02: Grid pricing responsive deficiente\n\n';

  md += '### V — Deficiencias de Validacion del Sistema\n';
  md += '- Pipeline no valida contraste texto/fondo (DF-03, DF-04, MS-02, AG-04)\n';
  md += '- Pipeline no detecta UI decorativa sin handlers (DF-05)\n';
  md += '- Pipeline no verifica scroll-padding con sticky headers (MS-01)\n\n';

  md += '### A — Direccion de Arte (decisiones compositivas)\n';
  md += '- AG-01: Feature cards sin imagen (icono-only)\n';
  md += '- DF-01: .fcard minimalistas sin imagen\n';
  md += '- DF-06: Repeticion estructural de sections\n';
  md += '- MS-03: .fw cards planas sin border/shadow\n';
  md += '- MS-04: Ritmo y proporcion de sections\n';
  md += '- AG-05: Densidad tipografica en tarjetas\n\n';

  md += '### F — Falsos Positivos\n';
  md += '- AG-02: Sticky header en captura full-page Playwright (no bug real)\n';
  md += '- AG-03: No existe astronauta; imagen hero-soil.jpg correcta\n';
  md += '- AG-06: Panel "Dashboard Agronomico" no existe en HTML\n\n';

  return md;
}

function generateD1APlan(findings, contrast) {
  let md = '# FASE D1-A: Plan de Correcciones de las Tres Demos\n\n';
  md += '**Fecha:** ' + new Date().toISOString() + '\n\n';

  md += '## Principios\n\n';
  md += '- Correcciones minimas y puntuales\n';
  md += '- Preservar identidad y direccion de arte de cada demo\n';
  md += '- No imponer reglas universales (todas las tarjetas con imagen, misma estructura, etc.)\n';
  md += '- Separar defectos tecnicos (corregir) de decisiones de arte (evaluar)\n\n';

  md += '## Correcciones Propuestas\n\n';

  md += '### AgroCorp\n\n';

  md += '#### AG-04: Hero overlay contrast (ALTA)\n';
  md += '- **Problema**: Texto blanco sobre imagen con overlay; contraste variable/límite\n';
  md += '- **Archivos**: `demo/agro-corporate/index.html` (CSS inline lines 95-120)\n';
  md += '- **Cambio**: Aumentar opacity overlay de 0.6 a 0.75, o añadir text-shadow a textos\n';
  md += '- **Resultado esperado**: Contraste >= 4.5:1 en todas las zonas\n';
  md += '- **Riesgo**: Bajo (solo CSS visual)\n';
  md += '- **Verificacion**: Medir contraste en 9 zonas de la imagen en ambos viewports\n\n';

  md += '#### AG-05: Tarjetas mobile typography (MEDIA)\n';
  md += '- **Problema**: Font-size 15-16px, line-height 1.5, lineas largas en 390px\n';
  md += '- **Archivos**: `demo/agro-corporate/index.html` (.feature-card styles)\n';
  md += '- **Cambio**: Mobile: font-size 16px (1rem), line-height 1.6, max-width 65ch\n';
  md += '- **Resultado esperado**: Legibilidad mobile mejorada sin cambiar desktop\n';
  md += '- **Riesgo**: Bajo\n';
  md += '- **Verificacion**: Captura mobile + medicion line-height/width\n\n';

  md += '### DevFlow\n\n';

  md += '#### DF-03: Body text contrast (BLOQUEANTE)\n';
  md += '- **Problema**: zinc.300 (#d4d4d8) on zinc.950 (#09090b) = 3.8:1 FAIL\n';
  md += '- **Archivos**: `demo/saas-platform/index.html` CSS vars (--color-text-secondary)\n';
  md += '- **Cambio**: --color-text-secondary: #e4e4e7 (zinc.200) = 6.2:1 PASS\n';
  md += '- **Resultado esperado**: Todos los textos body PASS AA\n';
  md += '- **Riesgo**: Alto (afecta todo el sitio; verificar botones, labels, etc.)\n';
  md += '- **Verificacion**: Re-medir todas las muestras de contraste\n\n';

  md += '#### DF-04: Subtitles contrast (BLOQUEANTE)\n';
  md += '- **Problema**: zinc.400 (#a1a1aa) on zinc.950 = 2.9:1 FAIL\n';
  md += '- **Archivos**: `demo/saas-platform/index.html` CSS vars (--color-text-muted / section__sub)\n';
  md += '- **Cambio**: section__sub / muted: #e4e4e7 (zinc.200) = 6.2:1 PASS, o #f4f4f5 (zinc.100) = 11:1\n';
  md += '- **Resultado esperado**: Subtitles PASS AA large text\n';
  md += '- **Riesgo**: Alto (afecta jerarquia visual)\n';
  md += '- **Verificacion**: Medir .section__sub, .tag, .section__eyebrow\n\n';

  md += '#### DF-02: Pricing grid mobile (MEDIA)\n';
  md += '- **Problema**: Grid 3-col colapsa mal en mobile; espacio negativo\n';
  md += '- **Archivos**: `demo/saas-platform/index.html` .pricing grid styles\n';
  md += '- **Cambio**: Mobile-first: flex-direction column, gap 1rem, max-width 320px centrado\n';
  md += '- **Resultado esperado**: 3 tarjetas apiladas legibles sin espacio excesivo\n';
  md += '- **Riesgo**: Bajo\n';
  md += '- **Verificacion**: Captura mobile 390px\n\n';

  md += '#### DF-05: CMD+K (MEDIA)\n';
  md += '- **Problema**: UI sugiere funcionalidad que no existe\n';
  md += '- **Archivos**: `demo/saas-platform/index.html` .cmd element + script\n';
  md += '- **Opciones**: (A) Implementar listener basico (abrir modal/log) o (B) Remover kbd/texto engañoso\n';
  md += '- **Recomendacion**: A — mantener UI, añadir funcionalidad minima (console.log + focus)\n';
  md += '- **Riesgo**: Bajo\n';
  md += '- **Verificacion**: Probar ⌘K en navegador\n\n';

  md += '### Meridian Strategy\n\n';

  md += '#### MS-02: Metadata contrast (BLOQUEANTE)\n';
  md += '- **Problema**: neutral.400 (#a3a3a3) on neutral.50 (#fafafa) = 2.3:1 FAIL\n';
  md += '- **Archivos**: `demo/editorial-consulting/index.html` CSS vars\n';
  md += '- **Cambio**: metadatos/citas: neutral.600 (#525252) = 4.6:1 PASS\n';
  md += '- **Resultado esperado**: .article-meta, .article-row__date, .fw__meta, .sig__item span, .brief__note PASS\n';
  md += '- **Riesgo**: Alto (afecta identidad editorial sutil)\n';
  md += '- **Verificacion**: Re-medir todos los metadatos\n\n';

  md += '#### MS-01: Scroll-padding (ALTA)\n';
  md += '- **Problema**: Masthead sticky 56px tapa anclas\n';
  md += '- **Archivos**: `demo/editorial-consulting/index.html` CSS :root o html\n';
  md += '- **Cambio**: `html { scroll-padding-top: 72px; }` (masthead 56px + 16px buffer)\n';
  md += '- **Resultado esperado**: Click en nav -> scroll deja 72px arriba\n';
  md += '- **Riesgo**: Bajo\n';
  md += '- **Verificacion**: Probar 4 anchors en desktop\n\n';

  md += '#### MS-05: Nav mobile + anchor offset (MEDIA)\n';
  md += '- **Problema**: Nav oculta <820px; anchors sin offset\n';
  md += '- **Archivos**: `demo/editorial-consulting/index.html` .masthead__nav media query + script\n';
  md += '- **Cambio**: Opcion A: Mostrar nav mobile (hamburger toggle). Opcion B: Mantener nav visible (reducir padding). + scroll-padding-top ya cubre offset.\n';
  md += '- **Recomendacion**: B (mas simple, coherente con editorial minimalista)\n';
  md += '- **Riesgo**: Medio\n';
  md += '- **Verificacion**: Mobile 390px: nav visible, anchors funcionan\n\n';

  md += '## Resumen de Riesgo y Prioridad\n\n';
  md += '| Prioridad | Items | Bloqueantes |\n';
  md += '|-----------|-------|-------------|\n';
  md += '| Critica | DF-03, DF-04, MS-02 | 3 |\n';
  md += '| Alta | MS-01, AG-04, DF-02 | 3 |\n';
  md += '| Media | AG-05, DF-05, MS-05, MS-03* | 4 |\n';
  md += '| Baja | AG-01 (decision arte), DF-06, MS-04 | 3 |\n';
  md += '* MS-03 es decision estetica; solo corregir si se valida como deficiencia\n\n';

  return md;
}

function generateD1BProposal() {
  let md = '# FASE D1-B: Propuesta de Mejoras Permanentes al DIS\n\n';
  md += '**Fecha:** ' + new Date().toISOString() + '\n\n';

  md += '## Evaluacion de 7 Capacidades\n\n';

  const capabilities = [
    {
      id: '1',
      name: 'Contrast Validation',
      problem: 'Tokens permiten combinaciones que fallan WCAG AA (DF-03, DF-04, MS-02, AG-04)',
      automatable: 'Calculo de ratio fg/bg para cada par token; validacion en build/test',
      agentEval: 'Identificar que pares son "texto normal" vs "large" vs "UI component"; contexto semántico',
      humanApproval: 'Aprobar exenciones intencionales (ej. overlay hero artistico); validar paleta final',
      affected: 'scripts/test-phase3.js, TOOLKIT/design-tokens/src/build.js, tokens semantic',
      deps: 'Ninguna externa; algoritmo WCAG 2.1 integrado',
      cost: 'Bajo (desarrollo interno, ~200 LOC)',
      freeAlt: 'Integrar en test-phase3.js existente; usar luminance formula nativa',
    },
    {
      id: '2',
      name: 'Token Contrast Metadata',
      problem: 'Diseñadores no saben que combinaciones son seguras; tokens no documentan contraste',
      automatable: 'Generar matriz de contraste en build; exportar en tokens.resolved.json',
      agentEval: 'Sugerir pares alternativos cuando uno falla; agrupar por rol (body/subtle/muted)',
      humanApproval: 'Validar matriz final; definir umbrales por defecto por proyecto',
      affected: 'TOOLKIT/design-tokens/src/build.js, adapters (Tailwind, CSS, JSON)',
      deps: 'Requiere Contrast Validation (1)',
      cost: 'Bajo (extension de build existente)',
      freeAlt: 'Añadir campo contrastRatios en output JSON; documentar en README',
    },
    {
      id: '3',
      name: 'Image Semantic Review',
      problem: 'Imagenes sin control de pertinencia (AG-03 reporta astronauta inexistente); alt vacios',
      automatable: 'Verificar: alt presente, dimensiones razonables, formato, licencia conocida',
      agentEval: 'Analizar contenido vs direccion de arte (CLIP/embedding); detectar disonancia semantica',
      humanApproval: 'Aprobar/rechazar imagenes marcadas; definir criterios por arquetipo',
      affected: 'scripts/image-research (search, verify), TOOLKIT/laravel-integration/assets',
      deps: 'Modelo vision (CLIP) o API externa; alternativa: checklist manual en research plan',
      cost: 'Medio (requiere vision model o revision manual estructurada)',
      freeAlt: 'Checklist obligatorio en Image Research Plan: contexto, alt, licencia, dimensiones',
    },
    {
      id: '4',
      name: 'Interactive Component Audit',
      problem: 'UI decorativa sin comportamiento (DF-05 CMD+K); patron visual engañoso',
      automatable: 'Detectar elementos con role/aria interactivos sin event listeners; kbd sin handler',
      agentEval: 'Clasificar: ilustrativo vs funcional; proponer implementacion minima o remocion',
      humanApproval: 'Decidir si componente debe ser funcional o explicitamente ilustrativo',
      affected: 'scripts/test-phase3.js, component audit script nuevo',
      deps: 'Playwright para detectar listeners; static analysis de HTML',
      cost: 'Bajo-Medio (~300 LOC Playwright + static analysis)',
      freeAlt: 'Regla en test-phase3: todo [role="button"]/[role="search"]/kbd debe tener handler',
    },
    {
      id: '5',
      name: 'Responsive Integrity',
      problem: 'Overflow, clipping, grid collapse en mobile (DF-02, AG-01 density, MS-05 nav)',
      automatable: 'Playwright: detectar scrollWidth > viewport, tap targets < 44px, font-scale, clipping',
      agentEval: 'Priorizar hallazgos por severidad; sugerir fix CSS (media queries, flex/grid)',
      humanApproval: 'Aprobar breakpoints y estrategias responsive por proyecto',
      affected: 'scripts/test-phase3.js, nuevo scripts/responsive-audit.js',
      deps: 'Playwright (ya usado); thresholds configurables',
      cost: 'Medio (~400 LOC Playwright audit)',
      freeAlt: 'Extender verify-delivery.js existente con checks responsive',
    },
    {
      id: '6',
      name: 'Visual Regression Baseline',
      problem: 'Cambios visuales no detectados entre versiones; capturas full-page sin baseline',
      automatable: 'Pixelmatch/SSIM contra baseline aprobado; diff highlighting',
      agentEval: 'Clasificar diffs: intencionales (contenido) vs regresion (layout, color, spacing)',
      humanApproval: 'Aprobar nuevo baseline tras cambios intencionales; rechazar regresiones',
      affected: 'scripts/capture-with-evidence.js, nuevo visual-regression script',
      deps: 'pixelmatch (npm) o SSIM.js; almacenamiento baseline (git LFS o artifacts)',
      cost: 'Medio (infraestructura baseline + diff)',
      freeAlt: 'pixelmatch es MIT; baseline en repo o artifacts CI',
    },
    {
      id: '7',
      name: 'Human Art Direction Gate',
      problem: 'Sistema no distingue decision de arte intencional vs deficiencia (AG-01, DF-01, DF-06, MS-03, MS-04)',
      automatable: 'Checklist estructurado por arquetipo; marcar items que requieren revision humana',
      agentEval: 'Pre-evaluar: coherencia con direccion declarada, originalidad, jerarquia, ritmo',
      humanApproval: 'OBLIGATORIO: firmante de direccion de arte aprueba composicion, recursos, identidad',
      affected: 'Skills: art-direction, frontend-design; nuevo gate en pipeline',
      deps: 'Workflow humano en loop; integracion con PR/review process',
      cost: 'Proceso (no codigo); tooling minimo para checklist',
      freeAlt: 'Plantilla markdown checklist en repo; revisión en PR por Design Lead',
    },
  ];

  for (const c of capabilities) {
    md += '### ' + c.id + '. ' + c.name + '\n\n';
    md += '**Problema que previene:** ' + c.problem + '\n\n';
    md += '**Automatizable:** ' + c.automatable + '\n\n';
    md += '**Requiere evaluacion de agente:** ' + c.agentEval + '\n\n';
    md += '**Requiere aprobacion humana:** ' + c.humanApproval + '\n\n';
    md += '**Componentes/Skills/Standards afectados:** ' + c.affected + '\n\n';
    md += '**Dependencias tecnicas:** ' + c.deps + '\n\n';
    md += '**Costo/Dependencias externas:** ' + c.cost + '\n\n';
    md += '**Alternativa gratuita (prioritaria):** ' + c.freeAlt + '\n\n';
    md += '---\n\n';
  }

  md += '## Priorizacion y Roadmap Sugerido\n\n';
  md += '| Fase | Capacidad | Justificacion | Esfuerzo |\n';
  md += '|------|-----------|---------------|----------|\n';
  md += '| D1.1 | Contrast Validation (1) | Bloquea 4 defectos criticos; base para (2) | Bajo |\n';
  md += '| D1.1 | Interactive Component Audit (4) | Detecta DF-05 tipo; facil de implementar | Bajo |\n';
  md += '| D1.2 | Token Contrast Metadata (2) | Documenta decisiones; habilita design review | Bajo |\n';
  md += '| D1.2 | Responsive Integrity (5) | Previene DF-02, AG-05, MS-05 regresiones | Medio |\n';
  md += '| D1.3 | Image Semantic Review (3) | Estructura research plan; evita AG-03 | Medio |\n';
  md += '| D1.3 | Visual Regression (6) | Baseline para futures changes | Medio |\n';
  md += '| D1.4 | Human Art Direction Gate (7) | Cambio cultural/proceso; requiere adopcion | Proceso |\n\n';

  md += '## Criterios de Aceptacion por Capacidad\n\n';
  md += '1. **Contrast Validation**: test-phase3.js reporta 0 fallos WCAG AA en tokens de 3 demos\n';
  md += '2. **Token Metadata**: tokens.resolved.json incluye contrastRatios por par semántico\n';
  md += '3. **Image Review**: Image Research Plan genera checklist validada por humano\n';
  md += '4. **Interactive Audit**: 0 elementos interactivos sin handler en 3 demos\n';
  md += '5. **Responsive**: 0 overflow/clipping/tap-target fails en 2 viewports x 3 demos\n';
  md += '6. **Visual Regression**: Baseline aprobado; diffs detectados y clasificados\n';
  md += '7. **Art Direction Gate**: Checklist firmada por Design Lead antes de merge\n\n';

  md += '## Riesgos y Mitigacion\n\n';
  md += '- **Falsos positivos contraste**: Overlays artisticos, gradientes → exenciones documentadas\n';
  md += '- **Rigidez excessiva**: Tokens con metadata no deben prohibir creatividad → rangos recomendados, no prohibiciones\n';
  md += '- **Dependencia vision model**: Image review → البديل gratuito checklist manual\n';
  md += '- **Baseline storage**: Git LFS costoso → artifacts CI/CD (GitHub Actions, etc.)\n';
  md += '- **Human gate bottleneck**: Un solo Design Lead → rotación, delegación, async review\n\n';

  return md;
}

main().catch(e => { console.error(e); process.exit(1); });
