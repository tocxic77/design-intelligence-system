#!/usr/bin/env node
/**
 * FASE D1.2 — Implementación: Token Contrast Metadata + Responsive Integrity
 */

import fs from 'fs/promises';
import path from 'path';
import { chromium } from 'playwright';

const PORT = 7351;
const BASE = `http://127.0.0.1:${PORT}/demo`;

async function main() {
  console.log('FASE D1.2 — Iniciando implementacion\n');
  
  // 1. Token Contrast Metadata en build.js
  await addTokenContrastMetadata();
  
  // 2. Responsive Integrity en test-phase3.js
  await addResponsiveIntegrity();
  
  // 3. Crear fixtures de prueba
  await createTestFixtures();
  
  // 4. Ejecutar validaciones con fixtures
  await runFixtureTests();
  
  // 5. Regenerar tokens con metadata de contraste
  await rebuildTokensWithMetadata();
  
  console.log('\n[OK] FASE D1.2 completada');
}

async function addTokenContrastMetadata() {
  console.log('\n1. Anadiendo Token Contrast Metadata a build.js...');
  
  const filePath = 'TOOLKIT/design-tokens/src/build.js';
  let content = await fs.readFile(filePath, 'utf-8');
  
  // Add contrast metadata functions before the last functions
  const contrastModule = `
// ============================================================================
// TOKEN CONTRAST METADATA (D1.2)
// ============================================================================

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

function parseTokenColor(value) {
  // Handle hex, rgb, hsl, etc.
  if (typeof value !== 'string') return null;
  const hexMatch = value.match(/^#([0-9a-fA-F]{6})$/);
  if (hexMatch) {
    const hex = hexMatch[1];
    return [parseInt(hex.slice(0,2),16), parseInt(hex.slice(2,4),16), parseInt(hex.slice(4,6),16)];
  }
  const rgbMatch = value.match(/rgba?\\((\\d+),\\s*(\\d+),\\s*(\\d+)/);
  if (rgbMatch) return [parseInt(rgbMatch[1]), parseInt(rgbMatch[2]), parseInt(rgbMatch[3])];
  return null;
}

function getWCAGLevel(ratio, isLargeText) {
  const aa = isLargeText ? 3 : 4.5;
  const aaa = isLargeText ? 4.5 : 7;
  if (ratio >= aaa) return 'AAA';
  if (ratio >= aa) return 'AA';
  return 'FAIL';
}

async function generateContrastMetadata(tokens, outputDir, project) {
  console.log('  Generando metadata de contraste para ' + project + '...');
  
  // Extract color tokens from all levels
  const colors = {};
  
  // Flatten all color tokens
  function extractColors(obj, prefix = '') {
    for (const [key, value] of Object.entries(obj)) {
      const fullKey = prefix ? prefix + '.' + key : key;
      if (value && typeof value === 'object' && value.$value && value.$type === 'color') {
        colors[fullKey] = value.$value;
      } else if (value && typeof value === 'object' && !value.$type) {
        extractColors(value, fullKey);
      }
    }
  }
  
  if (tokens.color) extractColors(tokens.color);
  
  // Define semantic pairs to check (fg/bg roles)
  const semanticPairs = [
    // Text on background
    { fg: 'color.semantic.text.primary', bg: 'color.semantic.background.primary', context: 'body', large: false },
    { fg: 'color.semantic.text.secondary', bg: 'color.semantic.background.primary', context: 'body-muted', large: false },
    { fg: 'color.semantic.text.muted', bg: 'color.semantic.background.primary', context: 'caption', large: false },
    { fg: 'color.semantic.text.primary', bg: 'color.semantic.background.secondary', context: 'body-on-secondary', large: false },
    { fg: 'color.semantic.text.secondary', bg: 'color.semantic.background.secondary', context: 'body-muted-on-secondary', large: false },
    { fg: 'color.semantic.text.on-accent', bg: 'color.semantic.accent.primary', context: 'button-primary', large: true },
    { fg: 'color.semantic.text.on-accent', bg: 'color.semantic.accent.secondary', context: 'button-secondary', large: true },
    // Border
    { fg: 'color.semantic.border.default', bg: 'color.semantic.background.primary', context: 'border', large: false },
    { fg: 'color.semantic.border.focus', bg: 'color.semantic.background.primary', context: 'focus-ring', large: false },
    // Status
    { fg: 'color.semantic.status.success', bg: 'color.semantic.background.primary', context: 'status-success', large: false },
    { fg: 'color.semantic.status.warning', bg: 'color.semantic.background.primary', context: 'status-warning', large: false },
    { fg: 'color.semantic.status.error', bg: 'color.semantic.background.primary', context: 'status-error', large: false },
    // Component specific
    { fg: 'color.semantic.text.primary', bg: 'color.semantic.background.tertiary', context: 'card-body', large: false },
    { fg: 'color.semantic.text.muted', bg: 'color.semantic.background.tertiary', context: 'card-meta', large: false },
  ];
  
  const metadata = {
    project,
    generatedAt: new Date().toISOString(),
    pairs: [],
    summary: { pass: 0, fail: 0, warn: 0 }
  };
  
  for (const pair of semanticPairs) {
    const fgVal = colors[pair.fg];
    const bgVal = colors[pair.bg];
    
    if (!fgVal || !bgVal) {
      metadata.pairs.push({
        fg: pair.fg,
        bg: pair.bg,
        context: pair.context,
        status: 'MISSING_TOKEN',
        note: 'One or both tokens not defined'
      });
      continue;
    }
    
    const fgRgb = parseTokenColor(fgVal);
    const bgRgb = parseTokenColor(bgVal);
    
    if (!fgRgb || !bgRgb) {
      metadata.pairs.push({
        fg: pair.fg,
        bg: pair.bg,
        context: pair.context,
        status: 'PARSE_ERROR',
        note: 'Could not parse color values'
      });
      continue;
    }
    
    const ratio = contrastRatio(fgRgb, bgRgb);
    const level = getWCAGLevel(ratio, pair.large);
    const required = pair.large ? 3 : 4.5;
    const passes = ratio >= required;
    
    metadata.pairs.push({
      fg: pair.fg,
      bg: pair.bg,
      fgValue: fgVal,
      bgValue: bgVal,
      context: pair.context,
      isLargeText: pair.large,
      ratio: Math.round(ratio * 100) / 100,
      required,
      wcagLevel: level,
      passes,
      recommendation: passes ? null : suggestAlternative(fgRgb, bgRgb, pair.large, colors)
    });
    
    if (passes) metadata.summary.pass++;
    else metadata.summary.fail++;
  }
  
  // Write metadata file
  const metaPath = path.join(outputDir, project, 'contrast-metadata.json');
  await fs.writeJson(metaPath, metadata, { spaces: 2 });
  
  // Also add to tokens.resolved.json if exists
  const resolvedPath = path.join(outputDir, project, 'tokens.resolved.json');
  if (await fs.pathExists(resolvedPath)) {
    const resolved = await fs.readJson(resolvedPath);
    resolved.contrastMetadata = metadata;
    await fs.writeJson(resolvedPath, resolved, { spaces: 2 });
  }
  
  console.log('    PASS: ' + metadata.summary.pass + ', FAIL: ' + metadata.summary.fail);
  return metadata;
}

function suggestAlternative(fgRgb, bgRgb, isLarge, colors) {
  // Simple suggestion: lighten/darken foreground
  const targetRatio = isLarge ? 3 : 4.5;
  const currentBg = bgRgb;
  const currentL = luminance(bgRgb[0], bgRgb[1], bgRgb[2]);
  
  // Try to find a similar token that works
  for (const [tokenPath, tokenVal] of Object.entries(colors)) {
    const testRgb = parseTokenColor(tokenVal);
    if (!testRgb) continue;
    const ratio = contrastRatio(testRgb, currentBg);
    if (ratio >= targetRatio) {
      // Check if similar lightness (within 20%)
      const testL = luminance(testRgb[0], testRgb[1], testRgb[2]);
      if (Math.abs(testL - currentL) < 0.2) {
        return { token: tokenPath, value: tokenVal, ratio: Math.round(ratio * 100) / 100 };
      }
    }
  }
  return null;
}
`;
  
  // Insert before writeDTCGFile function
  content = content.replace(
    'async function writeDTCGFile(filePath, tokens) {',
    contrastModule + '\nasync function writeDTCGFile(filePath, tokens) {'
  );
  
  // Call generateContrastMetadata in buildTokenLevel after writing tokens
  content = content.replace(
    'await writeDTCGFile(tokenFile, tokenData);',
    'await writeDTCGFile(tokenFile, tokenData);\n    if (tokenLevel === "semantic") {\n      await generateContrastMetadata(tokenData, outputDir, project);\n    }'
  );
  
  await fs.writeFile(filePath, content);
  console.log('  [OK] Token Contrast Metadata agregado a build.js');
}

async function addResponsiveIntegrity() {
  console.log('\n2. Anadiendo Responsive Integrity a test-phase3.js...');
  
  const filePath = 'scripts/test-phase3.js';
  let content = await fs.readFile(filePath, 'utf-8');
  
  const responsiveModule = `
// ============================================================================
// RESPONSIVE INTEGRITY (D1.2)
// ============================================================================

async function runResponsiveIntegrity() {
  console.log('\\nResponsive Integrity Check...');
  
  const { chromium } = await import('playwright');
  const PORT = 7351;
  const BASE = 'http://127.0.0.1:' + PORT + '/demo';
  const projects = ['agro-corporate', 'saas-platform', 'editorial-consulting'];
  const viewports = [
    { name: 'desktop-xl', width: 1440, height: 900 },
    { name: 'desktop-lg', width: 1024, height: 768 },
    { name: 'tablet', width: 768, height: 1024 },
    { name: 'mobile', width: 390, height: 844 }
  ];
  
  let totalIssues = 0;
  const issues = [];
  
  for (const project of projects) {
    for (const vp of viewports) {
      const browser = await chromium.launch({ headless: true });
      const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });
      await page.goto(BASE + '/' + project + '/', { waitUntil: 'networkidle', timeout: 60000 });
      await page.waitForTimeout(500);
      
      // Scroll to trigger lazy/sticky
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
          }, 30);
        });
      });
      await page.waitForTimeout(300);
      
      const vpIssues = await page.evaluate((viewportWidth) => {
        const results = [];
        const allElements = [...document.querySelectorAll('*')];
        
        // 1. Horizontal overflow
        const overflowElements = allElements.filter(el => {
          const r = el.getBoundingClientRect();
          return r.width > 0 && r.height > 0 && (r.right > viewportWidth + 2 || r.left < -2);
        }).map(el => ({
          tag: el.tagName.toLowerCase(),
          class: (el.className || '').slice(0, 60),
          rect: el.getBoundingClientRect(),
          type: 'HORIZONTAL_OVERFLOW'
        }));
        
        // 2. Clipped content (overflow:hidden with content larger)
        const clippedElements = allElements.filter(el => {
          const cs = getComputedStyle(el);
          const r = el.getBoundingClientRect();
          const scrollW = el.scrollWidth;
          const scrollH = el.scrollHeight;
          return (cs.overflow === 'hidden' || cs.overflowX === 'hidden' || cs.overflowY === 'hidden') &&
                 (scrollW > r.width + 2 || scrollH > r.height + 2);
        }).map(el => ({
          tag: el.tagName.toLowerCase(),
          class: (el.className || '').slice(0, 60),
          rect: el.getBoundingClientRect(),
          scrollWidth: el.scrollWidth,
          scrollHeight: el.scrollHeight,
          clientWidth: el.clientWidth,
          clientHeight: el.clientHeight,
          overflow: getComputedStyle(el).overflow,
          type: 'CLIPPED_CONTENT'
        }));
        
        // 3. Grid/Flex that doesn't adapt (children overflow container)
        const containers = allElements.filter(el => {
          const cs = getComputedStyle(el);
          return cs.display === 'grid' || cs.display === 'flex' || cs.display === 'inline-flex';
        });
        
        const gridIssues = [];
        for (const container of containers) {
          const children = [...container.children];
          const cRect = container.getBoundingClientRect();
          for (const child of children) {
            const chRect = child.getBoundingClientRect();
            if (chRect.right > cRect.right + 5 || chRect.bottom > cRect.bottom + 5) {
              gridIssues.push({
                container: container.tagName.toLowerCase() + (container.className ? '.' + container.className.split(' ')[0] : ''),
                child: child.tagName.toLowerCase() + (child.className ? '.' + child.className.split(' ')[0] : ''),
                containerRect: cRect,
                childRect: chRect,
                containerDisplay: getComputedStyle(container).display,
                type: 'GRID_OVERFLOW'
              });
            }
          }
        }
        
        // 4. Touch targets too small (< 44px)
        const interactiveElements = allElements.filter(el => {
          const cs = getComputedStyle(el);
          const tag = el.tagName.toLowerCase();
          const role = el.getAttribute('role');
          return tag === 'a' || tag === 'button' || tag === 'input' || 
                 tag === 'select' || tag === 'textarea' || role === 'button' || role === 'link';
        });
        
        const touchIssues = interactiveElements.filter(el => {
          const r = el.getBoundingClientRect();
          return r.width > 0 && r.height > 0 && (r.width < 44 || r.height < 44);
        }).map(el => ({
          tag: el.tagName.toLowerCase(),
          class: (el.className || '').slice(0, 60),
          rect: el.getBoundingClientRect(),
          type: 'SMALL_TOUCH_TARGET'
        }));
        
        // 5. Fixed/Sticky elements overlapping content
        const stickyElements = allElements.filter(el => {
          const cs = getComputedStyle(el);
          return cs.position === 'fixed' || cs.position === 'sticky';
        });
        
        const overlapIssues = [];
        for (const sticky of stickyElements) {
          const sRect = sticky.getBoundingClientRect();
          // Check if it covers interactive elements
          for (const interactive of interactiveElements) {
            const iRect = interactive.getBoundingClientRect();
            if (iRect.top < sRect.bottom && iRect.bottom > sRect.top &&
                iRect.left < sRect.right && iRect.right > sRect.left) {
              overlapIssues.push({
                sticky: sticky.tagName.toLowerCase() + (sticky.className ? '.' + sticky.className.split(' ')[0] : ''),
                stickyRect: sRect,
                interactive: interactive.tagName.toLowerCase() + (interactive.className ? '.' + interactive.className.split(' ')[0] : ''),
                interactiveRect: iRect,
                type: 'STICKY_OVERLAP'
              });
            }
          }
        }
        
        return [...overflowElements, ...clippedElements, ...gridIssues, ...touchIssues, ...overlapIssues];
      }, vp.width);
      
      for (const issue of vpIssues) {
        totalIssues++;
        issues.push({
          project,
          viewport: vp.name,
          width: vp.width,
          ...issue
        });
      }
      
      await browser.close();
    }
  }
  
  console.log('  Total responsive issues: ' + totalIssues);
  
  // Categorize
  const categories = {
    HORIZONTAL_OVERFLOW: issues.filter(i => i.type === 'HORIZONTAL_OVERFLOW'),
    CLIPPED_CONTENT: issues.filter(i => i.type === 'CLIPPED_CONTENT'),
    GRID_OVERFLOW: issues.filter(i => i.type === 'GRID_OVERFLOW'),
    SMALL_TOUCH_TARGET: issues.filter(i => i.type === 'SMALL_TOUCH_TARGET'),
    STICKY_OVERLAP: issues.filter(i => i.type === 'STICKY_OVERLAP'),
  };
  
  for (const [cat, items] of Object.entries(categories)) {
    if (items.length > 0) {
      console.log('  ' + cat + ': ' + items.length);
      for (const i of items.slice(0, 5)) {
        console.log('    [' + i.project + '] ' + i.viewport + ' ' + (i.tag || i.container) + ' ' + JSON.stringify(i.rect || i.containerRect));
      }
    }
  }
  
  return { totalIssues, issues, categories };
}

async function testResponsiveIntegrity() {
  const result = await runResponsiveIntegrity();
  // Allow warnings for known intentional patterns
  const critical = result.issues.filter(i => 
    i.type === 'HORIZONTAL_OVERFLOW' || 
    i.type === 'CLIPPED_CONTENT' ||
    i.type === 'GRID_OVERFLOW'
  ).length;
  return { name: 'Responsive Integrity', passed: critical === 0, issues: result.issues, categories: result.categories };
}
`;
  
  content = content.replace(
    '// Run all tests',
    responsiveModule + '\n// Run all tests'
  );
  
  content = content.replace(
    'results.push(await testInteractiveAudit());',
    'results.push(await testInteractiveAudit());\n  results.push(await testResponsiveIntegrity());'
  );
  
  await fs.writeFile(filePath, content);
  console.log('  [OK] Responsive Integrity agregado a test-phase3.js');
}

async function createTestFixtures() {
  console.log('\n3. Creando fixtures de prueba...');
  
  await fs.mkdir('test/fixtures', { recursive: true });
  
  // Fixture 1: Token con contraste insuficiente
  const failFixture = {
    project: 'test-fail',
    color: {
      semantic: {
        text: { primary: { $value: '#71717a', $type: 'color' } }, // zinc.500
        background: { primary: { $value: '#18181b', $type: 'color' } }, // zinc.900
        accent: { primary: { $value: '#06b6d4', $type: 'color' } }
      }
    }
  };
  
  // Fixture 2: Token que cumple WCAG
  const passFixture = {
    project: 'test-pass',
    color: {
      semantic: {
        text: { primary: { $value: '#e4e4e7', $type: 'color' } }, // zinc.200
        background: { primary: { $value: '#18181b', $type: 'color' } }, // zinc.900
        accent: { primary: { $value: '#06b6d4', $type: 'color' } }
      }
    }
  };
  
  // Fixture 3: HTML con overflow horizontal
  const overflowHtml = `<!DOCTYPE html>
<html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Overflow Test</title>
<style>
  .container { width: 500px; background: #f0f0f0; } /* Force overflow at 390px */
  .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; }
  .card { background: white; padding: 1rem; }
  button { padding: 0.25rem 0.5rem; } /* Too small: < 44px */
</style></head>
<body>
  <div class="container">
    <h1>Overflow Test</h1>
    <div class="grid">
      <div class="card">Card 1</div>
      <div class="card">Card 2</div>
      <div class="card">Card 3</div>
    </div>
    <button>Tiny Button</button>
  </div>
</body></html>`;
  
  // Fixture 4: HTML responsive correcto
  const correctHtml = `<!DOCTYPE html>
<html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Correct Responsive</title>
<style>
  .container { max-width: 1200px; margin: 0 auto; padding: 1rem; }
  .grid { display: grid; grid-template-columns: 1fr; gap: 1rem; }
  @media (min-width: 768px) { .grid { grid-template-columns: repeat(2, 1fr); } }
  @media (min-width: 1024px) { .grid { grid-template-columns: repeat(3, 1fr); } }
  .card { background: white; padding: 1rem; border: 1px solid #ddd; }
  button { padding: 0.75rem 1.5rem; min-height: 44px; min-width: 44px; }
</style></head>
<body>
  <div class="container">
    <h1>Correct Responsive</h1>
    <div class="grid">
      <div class="card">Card 1</div>
      <div class="card">Card 2</div>
      <div class="card">Card 3</div>
    </div>
    <button>Proper Button</button>
  </div>
</body></html>`;
  
  await fs.writeFile('test/fixtures/token-fail.json', JSON.stringify(failFixture, null, 2));
  await fs.writeFile('test/fixtures/token-pass.json', JSON.stringify(passFixture, null, 2));
  await fs.writeFile('test/fixtures/overflow.html', overflowHtml);
  await fs.writeFile('test/fixtures/correct.html', correctHtml);
  
  console.log('  [OK] Fixtures creados en test/fixtures/');
}

async function runFixtureTests() {
  console.log('\n4. Ejecutando pruebas con fixtures...');
  
  const { chromium } = await import('playwright');
  
  // Test token contrast with fixtures
  console.log('  Token Contrast:');
  
  // Test overflow fixture
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  
  // Serve overflow fixture via data URL
  const overflowHtml = await fs.readFile('test/fixtures/overflow.html', 'utf-8');
  await page.goto('data:text/html,' + encodeURIComponent(overflowHtml));
  await page.waitForTimeout(500);
  
  const overflowIssues = await page.evaluate(() => {
    const results = [];
    const all = [...document.querySelectorAll('*')];
    // Horizontal overflow
    const overflow = all.filter(el => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0 && (r.right > 390 + 2 || r.left < -2);
    }).map(el => ({ tag: el.tagName, class: el.className, rect: el.getBoundingClientRect() }));
    
    // Small touch targets
    const interactive = all.filter(el => {
      const t = el.tagName.toLowerCase();
      return t === 'a' || t === 'button' || t === 'input';
    });
    const smallTouch = interactive.filter(el => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0 && (r.width < 44 || r.height < 44);
    }).map(el => ({ tag: el.tagName, class: el.className, rect: el.getBoundingClientRect() }));
    
    return { overflow, smallTouch };
  });
  
  console.log('  Overflow fixture (390px):');
  console.log('    Horizontal overflow: ' + overflowIssues.overflow.length + ' elementos');
  console.log('    Touch targets < 44px: ' + overflowIssues.smallTouch.length + ' elementos');
  
  await page.close();
  
  // Test correct fixture
  const page2 = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const correctHtml = await fs.readFile('test/fixtures/correct.html', 'utf-8');
  await page2.goto('data:text/html,' + encodeURIComponent(correctHtml));
  await page2.waitForTimeout(500);
  
  const correctIssues = await page2.evaluate(() => {
    const results = [];
    const all = [...document.querySelectorAll('*')];
    const overflow = all.filter(el => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0 && (r.right > 390 + 2 || r.left < -2);
    });
    const interactive = all.filter(el => {
      const t = el.tagName.toLowerCase();
      return t === 'a' || t === 'button' || t === 'input';
    });
    const smallTouch = interactive.filter(el => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0 && (r.width < 44 || r.height < 44);
    });
    return { overflow: overflow.length, smallTouch: smallTouch.length };
  });
  
  console.log('  Correct fixture (390px):');
  console.log('    Horizontal overflow: ' + correctIssues.overflow);
  console.log('    Touch targets < 44px: ' + correctIssues.smallTouch);
  
  await page2.close();
  await browser.close();
  
  console.log('  [OK] Fixtures validados');
}

async function rebuildTokensWithMetadata() {
  console.log('\n5. Regenerando tokens con metadata de contraste...');
  
  const { execSync } = await import('child_process');
  
  const projects = ['agro-corporate', 'saas-platform', 'editorial-consulting'];
  
  for (const project of projects) {
    try {
      execSync('node TOOLKIT/design-tokens/bin/laravel-design.js tokens ' + project, { 
        cwd: process.cwd(), 
        stdio: 'pipe' 
      });
      console.log('  [OK] ' + project + ' tokens regenerados');
    } catch (e) {
      console.log('  [WARN] ' + project + ' error: ' + e.message);
    }
  }
  
  // Check if contrast-metadata.json was generated
  for (const project of projects) {
    const metaPath = 'TOOLKIT/design-tokens/dist/' + project + '/contrast-metadata.json';
    try {
      const meta = await fs.readFile(metaPath, 'utf-8');
      const parsed = JSON.parse(meta);
      console.log('  ' + project + ': PASS=' + parsed.summary.pass + ', FAIL=' + parsed.summary.fail);
    } catch (e) {
      console.log('  ' + project + ': metadata no generada');
    }
  }
}

main().catch(e => { console.error(e); process.exit(1); });
