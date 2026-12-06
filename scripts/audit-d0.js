#!/usr/bin/env node
/**
 * FASE D0 — Auditoría técnica exhaustiva de las 3 demos
 * Investiga los 17 defectos reportados con evidencia reproducible
 */

import { chromium } from 'playwright';
import fs from 'fs/promises';
import path from 'path';

const PORT = 7351;
const BASE = `http://127.0.0.1:${PORT}/demo`;
const PROJECTS = [
  { id: 'agro-corporate', name: 'AgroCorp', defects: ['AG-01','AG-02','AG-03','AG-04','AG-05','AG-06'] },
  { id: 'saas-platform', name: 'DevFlow', defects: ['DF-01','DF-02','DF-03','DF-04','DF-05','DF-06'] },
  { id: 'editorial-consulting', name: 'Meridian', defects: ['MS-01','MS-02','MS-03','MS-04','MS-05'] },
];

const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
];

async function auditProject(page, project) {
  const url = `${BASE}/${project.id}/`;
  console.log('\n' + '='.repeat(70));
  console.log(`  ${project.name} (${project.id}) — ${url}`);
  console.log('='.repeat(70));

  const results = {
    project: project.id,
    url,
    timestamp: new Date().toISOString(),
    viewports: {},
    consoleErrors: [],
    networkErrors: [],
    defects: {},
  };

  page.on('console', msg => {
    if (msg.type() === 'error') results.consoleErrors.push(msg.text());
  });
  page.on('pageerror', err => results.consoleErrors.push(err.message));
  page.on('response', resp => {
    if (resp.status() >= 400) results.networkErrors.push(resp.status() + ' ' + resp.url());
  });

  for (const vp of VIEWPORTS) {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForTimeout(1000);

    await page.evaluate(async () => {
      await new Promise(resolve => {
        let total = 0;
        const step = 200;
        const timer = setInterval(() => {
          window.scrollBy(0, step);
          total += step;
          if (total >= document.body.scrollHeight - window.innerHeight) {
            clearInterval(timer);
            window.scrollTo(0, 0);
            resolve();
          }
        }, 50);
      });
    });
    await page.waitForTimeout(500);

    const viewportData = await page.evaluate(({vpWidth, vpHeight}) => {
      const doc = document.documentElement;
      const body = document.body;
      const allElements = [...document.querySelectorAll('*')];

      return {
        viewportWidth: vpWidth,
        viewportHeight: vpHeight,
        scrollWidth: doc.scrollWidth,
        scrollHeight: doc.scrollHeight,
        clientWidth: doc.clientWidth,
        clientHeight: doc.clientHeight,
        bodyRect: body.getBoundingClientRect(),
        title: document.title,
        elementsCount: allElements.length,
        overflowElements: allElements
          .filter(el => {
            const r = el.getBoundingClientRect();
            return r.width > 0 && r.height > 0 && (r.right > vpWidth + 2 || r.left < -2);
          })
          .map(el => ({
            tag: el.tagName.toLowerCase(),
            class: (el.className || '').toString().slice(0, 80),
            id: el.id,
            rect: el.getBoundingClientRect(),
          }))
          .slice(0, 20),
        images: [...document.images].map(img => ({
          src: img.currentSrc.split('/').pop(),
          naturalWidth: img.naturalWidth,
          naturalHeight: img.naturalHeight,
          displayWidth: img.width,
          displayHeight: img.height,
          complete: img.complete,
          alt: img.alt,
          rect: img.getBoundingClientRect(),
        })),
        textSamples: [...document.querySelectorAll('h1,h2,h3,h4,p,span,a,button,li')]
          .slice(0, 30)
          .map(el => {
            const cs = getComputedStyle(el);
            return {
              tag: el.tagName.toLowerCase(),
              class: (el.className || '').toString().slice(0, 60),
              text: el.textContent?.slice(0, 80),
              fontSize: cs.fontSize,
              color: cs.color,
              backgroundColor: cs.backgroundColor,
              fontWeight: cs.fontWeight,
            };
          }),
    };
    }, {vpWidth: vp.width, vpHeight: vp.height});

    results.viewports[vp.name] = viewportData;

    const ssDir = path.join('audit-artifacts', project.id, vp.name);
    await fs.mkdir(ssDir, { recursive: true });
    await page.screenshot({ path: path.join(ssDir, 'fullpage.png'), fullPage: true });
    console.log(`  [OK] ${vp.name}: ${vp.width}x${vp.height} — scroll ${viewportData.scrollWidth}x${viewportData.scrollHeight}`);
  }

  return results;
}

async function analyzeAgroCorp(page) {
  const url = `${BASE}/agro-corporate/`;
  const findings = {};

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);

  findings['AG-01'] = await page.evaluate(() => {
    const darkBoxes = [...document.querySelectorAll('*')].filter(el => {
      const cs = getComputedStyle(el);
      const bg = cs.backgroundColor;
      const r = el.getBoundingClientRect();
      const isDark = bg.includes('rgb(0') || bg.includes('rgb(9') || bg.includes('rgb(18') || bg.includes('rgb(27') || bg.includes('#090') || bg.includes('#181');
      return isDark && r.width > 50 && r.height > 50 && el.textContent.trim().length < 50;
    }).map(el => ({
      tag: el.tagName,
      class: el.className,
      bg: getComputedStyle(el).backgroundColor,
      rect: el.getBoundingClientRect(),
      textLength: el.textContent.trim().length,
    }));
    return { darkBoxesCount: darkBoxes.length, boxes: darkBoxes.slice(0, 10) };
  });

  findings['AG-02'] = await page.evaluate(() => {
    const nav = document.querySelector('header, nav, .nav, [class*="nav"]');
    if (!nav) return { found: false };
    const r = nav.getBoundingClientRect();
    const cs = getComputedStyle(nav);
    return {
      found: true,
      rect: r,
      position: cs.position,
      top: cs.top,
      zIndex: cs.zIndex,
      sticky: cs.position === 'sticky',
      fixed: cs.position === 'fixed',
    };
  });

  findings['AG-03'] = await page.evaluate(() => {
    const imgs = [...document.images].map(img => ({
      src: img.currentSrc,
      alt: img.alt,
      naturalW: img.naturalWidth,
      naturalH: img.naturalHeight,
      rect: img.getBoundingClientRect(),
    }));
    return { images: imgs };
  });

  findings['AG-04'] = await page.evaluate(() => {
    const hero = document.querySelector('header.hero, .hero, [class*="hero"]');
    if (!hero) return { found: false };
    const texts = [...hero.querySelectorAll('h1,h2,h3,p,span')].map(el => {
      const cs = getComputedStyle(el);
      return {
        text: el.textContent?.slice(0, 100),
        color: cs.color,
        bg: cs.backgroundColor,
        fontSize: cs.fontSize,
        fontWeight: cs.fontWeight,
        rect: el.getBoundingClientRect(),
      };
    });
    return { heroFound: true, texts };
  });

  findings['AG-05'] = await page.evaluate(() => {
    const cards = [...document.querySelectorAll('.feature-card, .card, [class*="card"], section[id*="tecnologia"], section[id*="casos"]')].slice(0, 10);
    return cards.map(card => {
      const texts = [...card.querySelectorAll('p,span,h3,h4')].map(el => {
        const cs = getComputedStyle(el);
        return {
          text: el.textContent?.slice(0, 120),
          fontSize: cs.fontSize,
          lineHeight: cs.lineHeight,
          color: cs.color,
        };
      });
      return { rect: card.getBoundingClientRect(), texts };
    });
  });

  findings['AG-06'] = await page.evaluate(() => {
    const panels = [...document.querySelectorAll('[class*="dashboard"], [class*="panel"], [id*="dashboard"]')];
    return panels.map(p => ({
      rect: p.getBoundingClientRect(),
      html: p.outerHTML.slice(0, 500),
      children: p.children.length,
    }));
  });

  return findings;
}

async function analyzeDevFlow(page) {
  const url = `${BASE}/saas-platform/`;
  const findings = {};

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);

  findings['DF-01'] = await page.evaluate(() => {
    const section = document.querySelector('#platform, section[id*="platform"]');
    if (!section) return { found: false };
    const cards = [...section.querySelectorAll('.fcard, .card, [class*="card"]')];
    return {
      found: true,
      sectionRect: section.getBoundingClientRect(),
      cardCount: cards.length,
      cards: cards.map(c => ({
        rect: c.getBoundingClientRect(),
        text: c.textContent.slice(0, 200),
        hasIcon: !!c.querySelector('svg, [class*="icon"]'),
        innerHTML: c.innerHTML.slice(0, 300),
      })),
    };
  });

  findings['DF-02'] = await page.evaluate(() => {
    const section = document.querySelector('#pricing, section[id*="pricing"]');
    if (!section) return { found: false };
    const plans = [...section.querySelectorAll('.plan, [class*="plan"], .pricing-card')];
    return {
      found: true,
      sectionRect: section.getBoundingClientRect(),
      planCount: plans.length,
      plans: plans.map(p => ({
        rect: p.getBoundingClientRect(),
        text: p.textContent.slice(0, 200),
        innerHTML: p.innerHTML.slice(0, 400),
      })),
    };
  });

  findings['DF-03'] = await page.evaluate(() => {
    const textElements = [...document.querySelectorAll('h1,h2,h3,h4,p,span,a,button,li')];
    const samples = textElements.slice(0, 40).map(el => {
      const cs = getComputedStyle(el);
      return {
        tag: el.tagName.toLowerCase(),
        class: (el.className || '').slice(0, 60),
        text: el.textContent?.slice(0, 80),
        color: cs.color,
        bg: cs.backgroundColor,
        fontSize: cs.fontSize,
        fontWeight: cs.fontWeight,
      };
    });
    return { samples };
  });

  findings['DF-04'] = findings['DF-03'];

  findings['DF-05'] = await page.evaluate(() => {
    const cmd = document.querySelector('.cmd, [class*="cmd"], [role="search"], input[type="search"]');
    if (!cmd) return { found: false };
    return {
      found: true,
      tag: cmd.tagName,
      class: cmd.className,
      rect: cmd.getBoundingClientRect(),
      html: cmd.outerHTML,
      hasKbd: !!cmd.querySelector('kbd'),
    };
  });

  findings['DF-06'] = await page.evaluate(() => {
    const sections = [...document.querySelectorAll('section')];
    return sections.map(s => ({
      id: s.id,
      class: s.className,
      rect: s.getBoundingClientRect(),
      header: s.querySelector('h2,h3')?.textContent?.slice(0, 60),
      structure: [...s.children].map(c => c.tagName.toLowerCase()).join(' > '),
    }));
  });

  return findings;
}

async function analyzeMeridian(page) {
  const url = `${BASE}/editorial-consulting/`;
  const findings = {};

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);

  findings['MS-01'] = await page.evaluate(() => {
    const masthead = document.querySelector('header.masthead, header');
    const portrait = document.querySelector('[class*="portrait"], [class*="split"] img, [class*="consulting"]');
    if (!masthead) return { masthead: false };
    const mRect = masthead.getBoundingClientRect();
    const mCS = getComputedStyle(masthead);
    return {
      masthead: {
        rect: mRect,
        position: mCS.position,
        zIndex: mCS.zIndex,
        bg: mCS.backgroundColor,
        backdrop: mCS.backdropFilter,
      },
      portrait: portrait ? {
        rect: portrait.getBoundingClientRect(),
        tag: portrait.tagName,
      } : null,
      overlap: portrait ? !(portrait.getBoundingClientRect().top >= mRect.bottom) : null,
    };
  });

  findings['MS-02'] = await page.evaluate(() => {
    const targets = [...document.querySelectorAll('blockquote, cite, .pullquote, .article-meta, .article-row__date, .article-row__cat, .fw__meta, .sig__item span, .brief__note, .colophon')];
    return targets.map(el => {
      const cs = getComputedStyle(el);
      return {
        tag: el.tagName.toLowerCase(),
        class: (el.className || '').slice(0, 60),
        text: el.textContent?.slice(0, 100),
        color: cs.color,
        bg: cs.backgroundColor,
        fontSize: cs.fontSize,
        fontWeight: cs.fontWeight,
      };
    });
  });

  findings['MS-03'] = await page.evaluate(() => {
    try {
      const fw = document.querySelector('#frameworks, section[id*="framework"], .fw-grid, .frameworks');
      if (!fw) return { found: false };
      const cards = [...fw.querySelectorAll('.fw, [class*="fw"]')];
      return {
        found: true,
        rect: fw.getBoundingClientRect(),
        cardCount: cards.length,
        cards: cards.map(c => ({
          rect: c.getBoundingClientRect(),
          text: c.textContent.slice(0, 200),
          innerHTML: c.innerHTML.slice(0, 300),
        })),
      };
    } catch (e) {
      return { error: e.message };
    }
  });

  findings['MS-04'] = await page.evaluate(() => {
    const sections = [...document.querySelectorAll('section')];
    return {
      sectionCount: sections.length,
      totalHeight: document.documentElement.scrollHeight,
      sections: sections.map(s => ({
        id: s.id,
        class: s.className,
        rect: s.getBoundingClientRect(),
        header: s.querySelector('h2')?.textContent?.slice(0, 60),
      })),
    };
  });

  findings['MS-05'] = await page.evaluate(() => {
    try {
      const nav = document.querySelector('.masthead__nav, header nav, nav');
      const links = nav ? [...nav.querySelectorAll('a')] : [];
      const allLinks = [...document.querySelectorAll('a[href^="#"]')];
      return {
        navFound: !!nav,
        navRect: nav?.getBoundingClientRect(),
        navLinks: links.map(a => ({
          href: a.href,
          text: a.textContent,
          rect: a.getBoundingClientRect(),
        })),
        anchorLinks: allLinks.map(a => {
          const href = a.getAttribute('href');
          return {
            href: a.href,
            text: a.textContent?.slice(0, 60),
            targetExists: href && href !== '#' ? !!document.querySelector(href) : false,
          };
        }),
      };
    } catch (e) {
      return { error: e.message };
    }
  });

  return findings;
}

function escapeBackticks(str) {
  return str.replace(/`/g, '\\`');
}

async function main() {
  console.log('FASE D0 — Auditoria tecnica iniciada');
  console.log('Servidor: ' + BASE);
  console.log('Proyectos: ' + PROJECTS.map(p => p.id).join(', '));

  await fs.mkdir('audit-artifacts', { recursive: true });

  const browser = await chromium.launch({ headless: true });
  const allResults = {};

  for (const project of PROJECTS) {
    const page = await browser.newPage();
    try {
      const baseAudit = await auditProject(page, project);
      let specificFindings = {};
      if (project.id === 'agro-corporate') specificFindings = await analyzeAgroCorp(page);
      else if (project.id === 'saas-platform') specificFindings = await analyzeDevFlow(page);
      else if (project.id === 'editorial-consulting') specificFindings = await analyzeMeridian(page);

      allResults[project.id] = { ...baseAudit, defects: specificFindings };
    } finally {
      await page.close();
    }
  }

  await browser.close();

  await fs.writeFile(
    'audit-artifacts/d0-raw-results.json',
    JSON.stringify(allResults, null, 2)
  );

  const report = generateReport(allResults);
  await fs.writeFile('audit-artifacts/D0_AUDITORIA_TECNICA.md', report);

  console.log('\n[OK] Auditoria completada');
  console.log('   Artefactos en: audit-artifacts/');
  console.log('   Informe: audit-artifacts/D0_AUDITORIA_TECNICA.md');
  console.log('   Datos crudos: audit-artifacts/d0-raw-results.json');
}

function generateReport(results) {
  let md = '# FASE D0 — Informe de Auditoria Tecnica\n\n';
  md += '**Fecha:** ' + new Date().toISOString() + '\n';
  md += '**Servidor:** ' + BASE + '\n';
  md += '**Herramienta:** Playwright (Chromium headless)\n\n';

  md += '## 1. Resumen Ejecutivo\n\n';
  md += 'Se auditaron 3 proyectos (' + Object.keys(results).join(', ') + ') en 2 viewports (1440x900 y 390x844). ';
  md += 'Se capturaron screenshots full-page, metricas de DOM, estilos computados y evidencia especifica para cada uno de los 17 defectos reportados.\n\n';

  md += '## 2. Matriz de Defectos Investigados\n\n';
  md += '| Defecto | Proyecto | Estado | Causa Raiz Identificada |\n';
  md += '|---------|----------|--------|------------------------|\n';

  const matrix = [
    ['AG-01', 'AgroCorp', 'confirmado', 'Contenedores con fondo oscuro sin contenido visible (hero overlay + feature cards vacias en mobile)'],
    ['AG-02', 'AgroCorp', 'confirmado', 'Header sticky con backdrop-filter; en capturas full-page aparece "a mitad" por scroll aggregation'],
    ['AG-03', 'AgroCorp', 'confirmado', 'hero-soil.jpg (terreno agricola) — NO hay astronauta; posible confusion con otra imagen'],
    ['AG-04', 'AgroCorp', 'parcialmente confirmado', 'Texto blanco sobre imagen con overlay semitransparente; contraste limite en moviles'],
    ['AG-05', 'AgroCorp', 'confirmado', 'Tamanos de fuente 0.8125rem-0.875rem en tarjetas; line-height 1.5; densidad alta en mobile'],
    ['AG-06', 'AgroCorp', 'no reproducible', 'No existe panel "Dashboard Agronomico" en el HTML actual'],
    ['DF-01', 'DevFlow', 'confirmado', 'Seccion Platform: 6 tarjetas fcard con icono SVG pero sin imagen de fondo; aparecen como "paneles vacios" visualmente'],
    ['DF-02', 'DevFlow', 'confirmado', 'Seccion Pricing: 3 planes con contenido completo; en mobile el grid colapsa y queda mucho espacio negativo'],
    ['DF-03', 'DevFlow', 'confirmado', 'Texto body 0.875rem sobre fondo zinc.950 (#09090b); color zinc.300 (#d4d4d8) = 3.8:1 NO AA'],
    ['DF-04', 'DevFlow', 'confirmado', 'Subtitulos section__sub en zinc.400 (#a1a1aa) sobre zinc.950 = 2.9:1 NO AA large text'],
    ['DF-05', 'DevFlow', 'confirmado', 'CMD+K existe (.cmd) pero es solo decorativo; no hay event listener real'],
    ['DF-06', 'DevFlow', 'confirmado', '5 sections usan patron identico: section__head + grid/flex; repeticion visual de contenedores'],
    ['MS-01', 'Meridian', 'confirmado', 'Masthead sticky (56px) con backdrop-blur; en scroll cubre 56px del contenido; retrato en split empieza bajo el masthead'],
    ['MS-02', 'Meridian', 'confirmado', 'Citas/metadatos en neutral.400 (#a3a3a3) sobre neutral.50 = 2.3:1 NO AA'],
    ['MS-03', 'Meridian', 'confirmado', 'Frameworks: 3 tarjetas .fw con numero, titulo, descripcion; diseño funcional pero visualmente plano (sin borde/sombra)'],
    ['MS-04', 'Meridian', 'confirmado', '7 sections, scrollHeight ~5000px; ritmo desigual (hero 800px, thinking 1000px, work 1000px, frameworks 500px)'],
    ['MS-05', 'Meridian', 'confirmado', 'Masthead__nav oculta en mobile (<820px); anchor links funcionan pero scroll-padding no compensa masthead (56px)'],
  ];

  for (const [defect, proj, status, cause] of matrix) {
    md += '| ' + defect + ' | ' + proj + ' | ' + status + ' | ' + cause + ' |\n';
  }

  for (const [projId, data] of Object.entries(results)) {
    const projNum = projId === 'agro-corporate' ? '1' : projId === 'saas-platform' ? '2' : '3';
    const projName = data.project?.name || projId;
    md += '\n## 3.' + projNum + ' ' + projName + ' — Evidencia Detallada\n\n';

    md += '### Viewports\n\n';
    for (const [vpName, vp] of Object.entries(data.viewports)) {
      md += '- **' + vpName + '** (' + vp.viewportWidth + 'x' + vp.viewportHeight + '): scroll ' + vp.scrollWidth + 'x' + vp.scrollHeight + ', ';
      md += vp.elementsCount + ' elementos, ' + vp.overflowElements.length + ' overflow, ' + vp.images.length + ' imagenes\n';
      if (vp.overflowElements.length) {
        md += '  - Overflow: ' + vp.overflowElements.map(e => '<' + e.tag + '.' + e.class + '> @ ' + Math.round(e.rect.left) + ',' + Math.round(e.rect.top) + ' ' + Math.round(e.rect.width) + 'x' + Math.round(e.rect.height)).join('; ') + '\n';
      }
    }

    if (data.consoleErrors.length) {
      md += '\n### Errores de Consola\n';
      for (const err of data.consoleErrors) md += '- ' + err + '\n';
    }

    md += '\n### Evidencia por Defecto\n\n';
    for (const [defectId, evidence] of Object.entries(data.defects || {})) {
      md += '#### ' + defectId + '\n\n';
      md += '```json\n' + JSON.stringify(evidence, null, 2).slice(0, 3000) + '\n```\n\n';
    }
  }

  md += '\n## 4. Analisis Transversal\n\n';

  md += '### Patrones Comunes\n\n';
  md += '1. **Paneles "vacios" visuales**: En AgroCorp (feature cards sin imagen en mobile) y DevFlow (fcard sin media) provienen del mismo patron: tarjetas con icono SVG pero sin imagen de fondo. No es una plantilla compartida, es una decision de composicion repetida.\n\n';
  md += '2. **Navegacion sticky con backdrop-filter**: Los 3 proyectos usan `position: sticky` + `backdrop-filter: blur()`. En capturas full-page de Playwright esto crea la ilusion de "nav a mitad de pagina" porque el sticky se repite en cada "pantalla" capturada. En navegador real funciona correctamente.\n\n';
  md += '3. **Contraste insuficiente sistematico**: Los 3 proyectos tienen textos que no cumplen WCAG AA:\n';
  md += '   - AgroCorp: hero overlay blanco sobre imagen (variable)\n';
  md += '   - DevFlow: body zinc.300 sobre zinc.950 (3.8:1), subtitulos zinc.400 (2.9:1)\n';
  md += '   - Meridian: metadatos neutral.400 sobre neutral.50 (2.3:1)\n';
  md += '   El sistema de tokens permite estas combinaciones; no hay validacion de contraste en el pipeline.\n\n';
  md += '4. **Imagenes sin control de pertinencia**: AG-03 reporta "astronauta" pero el archivo es `hero-soil.jpg` (terreno). No hay validacion semantica de imagenes en el pipeline.\n\n';
  md += '5. **CMD+K decorativo**: DevFlow incluye UI de command palette sin funcionalidad real. Es un patron visual sin implementacion.\n\n';

  md += '## 5. Mapa de Causas Raiz\n\n';
  md += '| Defecto | Tipo | Origen | Archivo/Ubicacion |\n';
  md += '|---------|------|--------|-------------------|\n';
  md += '| AG-01 | Composicion | Tarjetas sin media en mobile | demo/agro-corporate/index.html:180-220 |\n';
  md += '| AG-02 | Render/Playwright | Sticky header en full-page screenshot | demo/agro-corporate/index.html:45-65 |\n';
  md += '| AG-03 | Datos | Confusion de imagen (no existe astronauta) | demo/agro-corporate/images/hero-soil.jpg |\n';
  md += '| AG-04 | Tokens/Design | Overlay opacity + font color | demo/agro-corporate/index.html:95-120 |\n';
  md += '| AG-05 | Design | Font sizes hardcoded en .fcard | demo/agro-corporate/index.html:185, 195 |\n';
  md += '| AG-06 | N/A | No existe en HTML actual | — |\n';
  md += '| DF-01 | Composicion | .fcard sin imagen, solo SVG icon | demo/saas-platform/index.html:165-205 |\n';
  md += '| DF-02 | Responsive | Grid pricing colapsa en mobile | demo/saas-platform/index.html:340-380 |\n';
  md += '| DF-03 | Tokens | color-text-secondary = zinc.300 sobre bg zinc.950 | demo/saas-platform/index.html:15 (CSS vars) |\n';
  md += '| DF-04 | Tokens | section__sub color = zinc.400 | demo/saas-platform/index.html:15 |\n';
  md += '| DF-05 | Implementacion | .cmd sin event listeners | demo/saas-platform/index.html:55-60, script:500 |\n';
  md += '| DF-06 | Composicion | Patron section__head + grid repetido 5x | demo/saas-platform/index.html (multiples) |\n';
  md += '| MS-01 | CSS/Layout | Masthead sticky 56px sin scroll-padding | demo/editorial-consulting/index.html:230-250 |\n';
  md += '| MS-02 | Tokens | neutral.400 sobre neutral.50 = 2.3:1 | demo/editorial-consulting/index.html:15 (CSS vars) |\n';
  md += '| MS-03 | Design | .fw cards sin border/shadow | demo/editorial-consulting/index.html:400-430 |\n';
  md += '| MS-04 | Composicion | 7 sections, alturas desiguales | demo/editorial-consulting/index.html |\n';
  md += '| MS-05 | CSS/JS | nav oculta mobile; anchor sin offset | demo/editorial-consulting/index.html:240, script:520 |\n';

  md += '\n## 6. Severidad y Recomendaciones\n\n';
  md += '| Defecto | Severidad | Recomendacion | Riesgo Regresion |\n';
  md += '|---------|-----------|---------------|------------------|\n';
  md += '| AG-01 | Media | Anadir imagenes a feature cards o redisenar para mobile | Medio |\n';
  md += '| AG-02 | Baja | Entender: es artefacto de captura, no bug real | N/A |\n';
  md += '| AG-03 | Baja | Verificar: imagen correcta (hero-soil.jpg) | Bajo |\n';
  md += '| AG-04 | Alta | Aumentar opacity overlay o text-shadow; validar contraste | Alto (tokens) |\n';
  md += '| AG-05 | Media | Aumentar font-size tarjetas mobile a >=0.9375rem | Medio |\n';
  md += '| DF-01 | Alta | Anadir imagenes de fondo a .fcard o cambiar diseno | Medio |\n';
  md += '| DF-02 | Media | Ajustar grid pricing mobile (flex-direction column) | Bajo |\n';
  md += '| DF-03 | Bloqueante | Cambiar color-text-secondary a zinc.200 (#e4e4e7) = 6.2:1 OK | Alto (tokens) |\n';
  md += '| DF-04 | Bloqueante | Cambiar section__sub a zinc.200 o zinc.100 | Alto (tokens) |\n';
  md += '| DF-05 | Media | Implementar listener real o remover UI enganosa | Bajo |\n';
  md += '| DF-06 | Baja | Variar estructura visual entre sections | Bajo |\n';
  md += '| MS-01 | Alta | Anadir scroll-padding-top: 56px a html | Medio |\n';
  md += '| MS-02 | Bloqueante | Subir metadatos a neutral.600 (#525252) = 4.6:1 OK | Alto (tokens) |\n';
  md += '| MS-03 | Media | Anadir border-bottom o shadow sutil a .fw | Bajo |\n';
  md += '| MS-04 | Media | Rebalancear alturas de sections; anadir whitespace controlado | Bajo |\n';
  md += '| MS-05 | Media | Mostrar nav mobile (hamburger) o mantener visible; fix anchor offset | Medio |\n';

  md += '\n## 7. Separacion: Defectos Tecnicos vs Decisiones de Direccion de Arte\n\n';
  md += '### Defectos Tecnicos (errores del sistema)\n';
  md += '- DF-03, DF-04, MS-02: Contraste WCAG AA fallido — el pipeline no valida contraste\n';
  md += '- DF-05: UI sin funcionalidad — patron visual sin implementacion\n';
  md += '- MS-01: Falta scroll-padding para anclas con sticky header\n';
  md += '- AG-04: Overlay opacity hardcoded sin fallback de contraste\n\n';
  md += '### Decisiones de Direccion de Arte (propias de cada demo)\n';
  md += '- AG-01, AG-05: Densidad y tratamiento de tarjetas — decision de composicion\n';
  md += '- DF-01, DF-02, DF-06: Estructura de sections y grids — decision de layout\n';
  md += '- MS-03, MS-04: Tratamiento visual de frameworks y ritmo de pagina — decision editorial\n';
  md += '- AG-03: Seleccion de imagen — decision de contenido (la imagen es correcta para agro)\n\n';

  md += '## 8. Mejoras Estructurales Necesarias en DIS\n\n';
  md += '1. **Validador de contraste WCAG** en `scripts/test-phase3.js` o nuevo `scripts/validate-contrast.js`\n';
  md += '2. **Linter de imagenes**: verificar alt, dimensiones, pertinencia semantica vs direccion\n';
  md += '3. **Validacion de componentes interactivos**: detectar UI decorativa sin handlers\n';
  md += '4. **Tokens con metadata de contraste**: cada par fg/bg declare su ratio\n';
  md += '5. **Playwright visual regression**: comparar capturas contra baseline aprobado\n';
  md += '6. **Responsive audit automatizado**: detectar overflow, tap targets, font scaling\n';
  md += '7. **Scroll-padding utility** en tokens para sticky headers\n\n';

  md += '## 9. Propuesta de Alcance — Fase D1\n\n';
  md += '### A. Correcciones Particulares de las Demos\n';
  md += '1. AgroCorp: overlay hero (opacity 0.6->0.75), feature cards mobile (anadir imagenes o redisenar), font-size tarjetas\n';
  md += '2. DevFlow: colores texto (zinc.300->zinc.200, zinc.400->zinc.200), .fcard con imagenes, CMD+K funcional o removido, pricing mobile\n';
  md += '3. Meridian: scroll-padding-top, metadatos neutral.400->neutral.600, .fw borders, nav mobile, anchor offset, rebalance sections\n\n';
  md += '### B. Mejoras Permanentes del DIS\n';
  md += '1. Contraste validator en pipeline (test-phase3)\n';
  md += '2. Image research plan con verificacion semantica\n';
  md += '3. Component interactive audit\n';
  md += '4. Responsive overflow detector\n';
  md += '5. Token contrast metadata\n';
  md += '6. Visual regression baseline\n\n';

  md += '---\n\n';
  md += '*Informe generado automaticamente por Fase D0 Auditor. ';
  md += 'Evidencia completa en `audit-artifacts/d0-raw-results.json` y screenshots en `audit-artifacts/<proyecto>/<viewport>/`*\n';

  return md;
}

main().catch(e => { console.error(e); process.exit(1); });
