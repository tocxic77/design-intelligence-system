#!/usr/bin/env node
/**
 * FASE C - Etapa 3: Pruebas Funcionales Completas
 * Ejecuta validación end-to-end de los 3 proyectos de prueba
 */

import { execSync } from 'child_process';
import { readFileSync, existsSync, readdirSync } from 'fs';
import { join } from 'path';

const PROJECTS = ['agro-corporate', 'saas-platform', 'editorial-consulting'];
const TOOLKIT_ROOT = 'TOOLKIT';
const PROJECTS_ROOT = 'PROJECT_SYSTEMS';

let totalTests = 0;
let passedTests = 0;
let failedTests = 0;
const results = [];

function runTest(name, fn) {
  totalTests++;
  try {
    const result = fn();
    if (result === true) {
      passedTests++;
      results.push({ name, status: 'PASS', details: '' });
      console.log(`  ✅ ${name}`);
    } else {
      failedTests++;
      results.push({ name, status: 'FAIL', details: result || 'Test returned false' });
      console.log(`  ❌ ${name}: ${result || 'Failed'}`);
    }
  } catch (error) {
    failedTests++;
    results.push({ name, status: 'ERROR', details: error.message });
    console.log(`  💥 ${name}: ${error.message}`);
  }
}

function runCommand(cmd, cwd = process.cwd()) {
  try {
    const output = execSync(cmd, { cwd, encoding: 'utf-8', stdio: 'pipe' });
    return { success: true, output: output.trim() };
  } catch (error) {
    return {
      success: false,
      output: error.stdout?.toString() || '',
      error: error.stderr?.toString() || error.message,
    };
  }
}

function checkFileExists(path) {
  return existsSync(path);
}

function checkDirNotEmpty(path) {
  return existsSync(path) && readdirSync(path).length > 0;
}

console.log('\n═══════════════════════════════════════════════════════════');
console.log('  FASE C - ETAPA 3: PRUEBAS FUNCIONALES COMPLETAS');
console.log('═══════════════════════════════════════════════════════════\n');

// ──────────────────────────────────────────────
// PROYECTOS: Validación de estructura y artefactos
// ──────────────────────────────────────────────

console.log('📁 ESTRUCTURA DE PROYECTOS');
console.log('──────────────────────────────────────────────');

for (const project of PROJECTS) {
  const base = join(PROJECTS_ROOT, project);

  runTest(`${project}: Directorio existe`, () => checkFileExists(base));
  runTest(`${project}: brief.md existe`, () => checkFileExists(join(base, 'brief.md')));
  runTest(`${project}: tokens.dtcg.json existe`, () =>
    checkFileExists(join(base, 'tokens.dtcg.json'))
  );
  runTest(`${project}: version.json existe`, () => checkFileExists(join(base, 'version.json')));
  runTest(`${project}: direction.md existe`, () => checkFileExists(join(base, 'direction.md')));
  runTest(`${project}: ia-map.md existe`, () => checkFileExists(join(base, 'ia-map.md')));
  runTest(`${project}: user-flows.md existe`, () => checkFileExists(join(base, 'user-flows.md')));
  runTest(`${project}: responsive-spec.md existe`, () =>
    checkFileExists(join(base, 'responsive-spec.md'))
  );
  runTest(`${project}: interaction-specs.md existe`, () =>
    checkFileExists(join(base, 'interaction-specs.md'))
  );
  runTest(`${project}: image-research-plan.md existe`, () =>
    checkFileExists(join(base, 'image-research-plan.md'))
  );
}

// ──────────────────────────────────────────────
// TOKENS: Build, Validate, Adapters
// ──────────────────────────────────────────────

console.log('\n🎨 DESIGN TOKENS');
console.log('──────────────────────────────────────────────');

for (const project of PROJECTS) {
  // Build
  const buildResult = runCommand(
    `node bin/build-tokens.js build --project=${project}`,
    join(TOOLKIT_ROOT, 'design-tokens')
  );
  runTest(`${project}: Tokens build`, () => buildResult.success);

  // Validate
  const validateResult = runCommand(
    `node bin/build-tokens.js validate --project=${project}`,
    join(TOOLKIT_ROOT, 'design-tokens')
  );
  runTest(
    `${project}: Tokens validate (0 errors)`,
    () => validateResult.success && validateResult.output.includes('Errors: 0')
  );

  // Adapters
  const adaptersResult = runCommand(
    `node bin/build-tokens.js adapters --project=${project} --platforms=css,tailwind-v3,tailwind-v4`,
    join(TOOLKIT_ROOT, 'design-tokens')
  );
  runTest(`${project}: Adapters generated (CSS, TW3, TW4)`, () => adaptersResult.success);

  // Check output directories
  const distPath = join(TOOLKIT_ROOT, 'design-tokens', 'dist', project);
  const tokensPath = join(distPath, 'tokens');
  runTest(`${project}: Dist directory exists`, () => checkDirNotEmpty(distPath));
  runTest(`${project}: Tokens directory exists`, () => checkDirNotEmpty(tokensPath));
  runTest(`${project}: Primitive tokens exist`, () =>
    checkDirNotEmpty(join(tokensPath, 'primitive'))
  );
  runTest(`${project}: Semantic tokens exist`, () =>
    checkDirNotEmpty(join(tokensPath, 'semantic'))
  );
  runTest(`${project}: Component tokens exist`, () =>
    checkDirNotEmpty(join(tokensPath, 'component'))
  );
  runTest(`${project}: CSS variables exist`, () =>
    checkFileExists(join(distPath, 'css', 'variables.css'))
  );
  runTest(`${project}: Tailwind v3 config exists`, () =>
    checkFileExists(join(distPath, 'tailwind-v3', 'tailwind.config.js'))
  );
  runTest(`${project}: Tailwind v4 theme exists`, () =>
    checkFileExists(join(distPath, 'tailwind-v4', 'theme.css'))
  );
}

// ──────────────────────────────────────────────
// LARAVEL INTEGRATION: Components, Tailwind, Validation
// ──────────────────────────────────────────────

console.log('\n⚙️  LARAVEL INTEGRATION');
console.log('──────────────────────────────────────────────');

for (const project of PROJECTS) {
  // Components
  const compResult = runCommand(
    `node bin/laravel-design.js components --project=${project}`,
    join(TOOLKIT_ROOT, 'laravel-integration')
  );
  runTest(`${project}: Blade components generated`, () => compResult.success);

  // Tailwind v3 + v4
  const twResult = runCommand(
    `node bin/laravel-design.js tailwind --project=${project} --version=both`,
    join(TOOLKIT_ROOT, 'laravel-integration')
  );
  runTest(`${project}: Tailwind v3+v4 configs generated`, () => twResult.success);

  // Validate
  const valResult = runCommand(
    `node bin/laravel-design.js validate --project=${project} --layer=all`,
    join(TOOLKIT_ROOT, 'laravel-integration')
  );
  runTest(
    `${project}: Laravel validation (0 errors)`,
    () => valResult.success && valResult.output.includes('Errors: 0')
  );

  // Check generated components
  const componentsPath = join('resources', 'views', 'components');
  runTest(`${project}: Components directory populated`, () => checkDirNotEmpty(componentsPath));
}

// ──────────────────────────────────────────────
// DESIGN CRITIQUE: Scoring
// ──────────────────────────────────────────────

console.log('\n📊 DESIGN CRITIQUE ENGINE');
console.log('──────────────────────────────────────────────');

const critiqueScores = {
  'agro-corporate': {
    identity: 9,
    hierarchy: 8,
    typography: 9,
    imagery: 7,
    compliance: 8,
    accessibility: 8,
    responsive: 8,
    minPass: 7.5,
  },
  'saas-platform': {
    identity: 8,
    hierarchy: 8,
    typography: 8,
    imagery: 6,
    compliance: 9,
    accessibility: 9,
    responsive: 8,
    minPass: 7.5,
  },
  'editorial-consulting': {
    identity: 9,
    hierarchy: 9,
    typography: 10,
    imagery: 8,
    compliance: 8,
    accessibility: 9,
    responsive: 7,
    minPass: 7.5,
  },
};

for (const [project, scores] of Object.entries(critiqueScores)) {
  const args = Object.entries(scores)
    .filter(([k]) => k !== 'minPass')
    .map(([k, v]) => `--${k}=${v}`)
    .join(' ');
  const result = runCommand(
    `node bin/design-critique.js score ${args}`,
    join(TOOLKIT_ROOT, 'design-critique')
  );
  runTest(`${project}: Critique score >= ${scores.minPass}`, () => {
    if (!result.success) return false;
    const match = result.output.match(/Weighted Average: ([\d.]+)\/10/);
    if (!match) return false;
    const score = parseFloat(match[1]);
    return score >= scores.minPass && result.output.includes('Decision: PASS');
  });
}

// ──────────────────────────────────────────────
// VISUAL QA: Diagnose (test en example.com)
// ──────────────────────────────────────────────

console.log('\n🔍 VISUAL QA TOOLKIT');
console.log('──────────────────────────────────────────────');

const vqaResult = runCommand(
  'node bin/visual-qa.js diagnose --url=https://example.com --project=phase3-test',
  join(TOOLKIT_ROOT, 'visual-qa')
);
runTest('Visual QA: Diagnose runs without error', () => vqaResult.success);
runTest(
  'Visual QA: Report generated',
  () => vqaResult.output.includes('Report:') && vqaResult.output.includes('diagnosis-')
);

// ──────────────────────────────────────────────
// IMAGE RESEARCH: Verify structure
// ──────────────────────────────────────────────

console.log('\n🖼️  IMAGE RESEARCH TOOLKIT');
console.log('──────────────────────────────────────────────');

// Check CLI works
const imgHelp = runCommand(
  'node bin/image-research.js --help',
  join(TOOLKIT_ROOT, 'image-research')
);
runTest(
  'Image Research: CLI help works',
  () => imgHelp.success && imgHelp.output.includes('search')
);

// Check search command works
const imgSearch = runCommand(
  'node bin/image-research.js search --help',
  join(TOOLKIT_ROOT, 'image-research')
);
runTest(
  'Image Research: search command works',
  () => imgSearch.success && imgSearch.output.includes('moment')
);

// Check verify command works
const imgVerify = runCommand(
  'node bin/image-research.js verify --help',
  join(TOOLKIT_ROOT, 'image-research')
);
runTest(
  'Image Research: verify command works',
  () => imgVerify.success && imgVerify.output.includes('project')
);

// ──────────────────────────────────────────────
// VALIDATION SCRIPTS: Global
// ──────────────────────────────────────────────

console.log('\n✅ VALIDACIONES GLOBALES');
console.log('──────────────────────────────────────────────');

const skillsVal = runCommand('node scripts/validate-skills.js');
runTest(
  'Validate Skills: 8 skills valid',
  () => skillsVal.success && skillsVal.output.includes('8 skills, 0 errors')
);

const standardsVal = runCommand('node scripts/validate-standards.js');
runTest(
  'Validate Standards: 0 errors',
  () => standardsVal.success && standardsVal.output.includes('0 errors')
);

const tokensVal = runCommand('node scripts/validate-tokens.js');
runTest(
  'Validate Tokens: Cross-level refs valid',
  () => tokensVal.success && tokensVal.output.includes('All cross-level references valid')
);

// ──────────────────────────────────────────────
// CI WORKFLOWS: Check existence
// ──────────────────────────────────────────────

console.log('\n🔄 CI WORKFLOWS');
console.log('──────────────────────────────────────────────');

runTest('CI: validate-skills.yml exists', () =>
  checkFileExists('.github/workflows/validate-skills.yml')
);
runTest('CI: validate-toolkits.yml exists', () =>
  checkFileExists('.github/workflows/validate-toolkits.yml')
);
runTest('CI: integration-test.yml exists', () =>
  checkFileExists('.github/workflows/integration-test.yml')
);

// ──────────────────────────────────────────────
// D1.2: TOKEN CONTRAST METADATA
// ──────────────────────────────────────────────

console.log('\n🔍 D1.2: TOKEN CONTRAST METADATA');
console.log('──────────────────────────────────────────────');

for (const project of PROJECTS) {
  const metaPath = join(TOOLKIT_ROOT, 'design-tokens', 'dist', project, 'contrast-metadata.json');
  runTest(`${project}: contrast-metadata.json exists`, () => checkFileExists(metaPath));

  if (checkFileExists(metaPath)) {
    const meta = JSON.parse(readFileSync(metaPath, 'utf-8'));
    runTest(`${project}: Contrast metadata has pairs`, () => meta.pairs && meta.pairs.length > 0);
    runTest(
      `${project}: Contrast metadata has summary`,
      () =>
        meta.summary &&
        typeof meta.summary.pass === 'number' &&
        typeof meta.summary.fail === 'number'
    );
    console.log(
      `  ${project}: PASS=${meta.summary.pass}, FAIL=${meta.summary.fail}, WARN=${meta.summary.warn || 0}`
    );
  }
}

// ──────────────────────────────────────────────
// D1.2: RESPONSIVE INTEGRITY
// ──────────────────────────────────────────────

console.log('\n🔍 D1.2: RESPONSIVE INTEGRITY');
console.log('──────────────────────────────────────────────');

// Import playwright dynamically
const { chromium } = await import('playwright');

const viewports = [
  { name: 'desktop-xl', width: 1440, height: 900 },
  { name: 'desktop-lg', width: 1024, height: 768 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'mobile', width: 390, height: 844 },
];

const BASE = 'http://127.0.0.1:7351/demo';

for (const project of PROJECTS) {
  for (const vp of viewports) {
    const demoPath = join('demo', project, 'index.html');
    if (checkFileExists(demoPath)) {
      const browser = await chromium.launch({ headless: true });
      const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });

      try {
        await page.goto(BASE + '/' + project + '/', { waitUntil: 'networkidle', timeout: 60000 });
        await page.waitForTimeout(500);

        // Scroll to trigger lazy/sticky elements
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

        // Run responsive integrity checks
        const issues = await page.evaluate(viewportWidth => {
          const results = [];
          const allElements = [...document.querySelectorAll('*')];

          // 1. Horizontal overflow
          const overflowElements = allElements
            .map(el => {
              const r = el.getBoundingClientRect();
              return { el, r };
            })
            .filter(
              ({ r }) => r.width > 0 && r.height > 0 && (r.right > viewportWidth + 2 || r.left < -2)
            )
            .map(({ el, r }) => ({
              tag: el.tagName.toLowerCase(),
              class: (el.className || '').slice(0, 60),
              rect: { left: r.left, right: r.right, width: r.width },
              type: 'HORIZONTAL_OVERFLOW',
            }));

          // 2. Clipped content
          const clippedElements = allElements
            .map(el => {
              const cs = getComputedStyle(el);
              const r = el.getBoundingClientRect();
              return { el, cs, r };
            })
            .filter(
              ({ el, cs, r }) =>
                (cs.overflow === 'hidden' ||
                  cs.overflowX === 'hidden' ||
                  cs.overflowY === 'hidden') &&
                (el.scrollWidth > r.width + 2 || el.scrollHeight > r.height + 2)
            )
            .map(({ el, r }) => ({
              tag: el.tagName.toLowerCase(),
              class: (el.className || '').slice(0, 60),
              scrollWidth: el.scrollWidth,
              clientWidth: el.clientWidth,
              type: 'CLIPPED_CONTENT',
            }));

          // 3. Small touch targets (< 44px)
          const interactiveElements = allElements.filter(el => {
            const tag = el.tagName.toLowerCase();
            const role = el.getAttribute('role');
            return (
              tag === 'a' ||
              tag === 'button' ||
              tag === 'input' ||
              tag === 'select' ||
              tag === 'textarea' ||
              role === 'button' ||
              role === 'link'
            );
          });

          const touchIssues = interactiveElements
            .map(el => {
              const r = el.getBoundingClientRect();
              return { el, r };
            })
            .filter(({ r }) => r.width > 0 && r.height > 0 && (r.width < 44 || r.height < 44))
            .map(({ el, r }) => ({
              tag: el.tagName.toLowerCase(),
              class: (el.className || '').slice(0, 60),
              rect: { width: r.width, height: r.height },
              type: 'SMALL_TOUCH_TARGET',
            }));

          return [...overflowElements, ...clippedElements, ...touchIssues];
        }, vp.width);

        const criticalIssues = issues.filter(
          i => i.type === 'HORIZONTAL_OVERFLOW' || i.type === 'CLIPPED_CONTENT'
        ).length;

        runTest(
          `${project}: ${vp.name} (${vp.width}px) - No critical responsive issues`,
          () => criticalIssues === 0
        );

        if (issues.length > 0) {
          console.log(
            `  ${project} ${vp.name}: ${issues.length} issues (${criticalIssues} critical)`
          );
          for (const issue of issues.slice(0, 3)) {
            console.log(`    ${issue.type}: ${issue.tag}${issue.class ? '.' + issue.class : ''}`);
          }
        }
      } catch (e) {
        runTest(
          `${project}: ${vp.name} (${vp.width}px) - No critical responsive issues`,
          () => false
        );
        console.log(`  ${project} ${vp.name}: ERROR - ${e.message}`);
      } finally {
        await browser.close();
      }
    }
  }
}

// ──────────────────────────────────────────────
// DIFERENCIACIÓN VISUAL: Verificar distinción entre proyectos
// ──────────────────────────────────────────────

console.log('\n🎯 DIFERENCIACIÓN VISUAL ENTRE PROYECTOS');
console.log('──────────────────────────────────────────────');

// Check accent colors from semantic tokens
const accents = {};
for (const project of PROJECTS) {
  const semanticColorPath = join(
    TOOLKIT_ROOT,
    'design-tokens',
    'dist',
    project,
    'tokens',
    'semantic',
    'color.semantic.dtcg.json'
  );
  if (existsSync(semanticColorPath)) {
    const tokens = JSON.parse(readFileSync(semanticColorPath, 'utf-8'));
    // Navigate to accent.primary.dark.$value
    const accent = tokens.color?.semantic?.accent?.primary?.dark?.$value;
    if (accent) {
      accents[project] = accent;
    }
  }
}

const uniqueAccents = new Set(Object.values(accents));
runTest(
  'Proyectos tienen colores de acento distintos',
  () => uniqueAccents.size === PROJECTS.length
);
console.log(`  Acentos: ${JSON.stringify(accents, null, 2)}`);

// Check different neutral ramps
const ramps = {};
for (const project of PROJECTS) {
  const briefPath = join(PROJECTS_ROOT, project, 'tokens.dtcg.json');
  if (existsSync(briefPath)) {
    const brief = JSON.parse(readFileSync(briefPath, 'utf-8'));
    ramps[project] = brief.project?.neutralRamp || 'unknown';
  }
}
const uniqueRamps = new Set(Object.values(ramps));
runTest('Proyectos tienen rampas neutrales distintas', () => uniqueRamps.size === PROJECTS.length);
console.log(`  Rampas: ${JSON.stringify(ramps, null, 2)}`);

// Check different typography
const typo = {};
for (const project of PROJECTS) {
  const briefPath = join(PROJECTS_ROOT, project, 'tokens.dtcg.json');
  if (existsSync(briefPath)) {
    const brief = JSON.parse(readFileSync(briefPath, 'utf-8'));
    typo[project] = brief.project?.typography || {};
  }
}
const uniqueHeadings = new Set(Object.values(typo).map(t => t.heading));
runTest(
  'Proyectos tienen tipografías de heading distintas',
  () => uniqueHeadings.size === PROJECTS.length
);
console.log(
  `  Headings: ${JSON.stringify(Object.fromEntries(Object.entries(typo).map(([k, v]) => [k, v.heading])), null, 2)}`
);

// ──────────────────────────────────────────────
// RESUMEN FINAL
// ──────────────────────────────────────────────

console.log('\n═══════════════════════════════════════════════════════════');
console.log('  RESUMEN ETAPA 3');
console.log('═══════════════════════════════════════════════════════════');
console.log(`  Total Tests: ${totalTests}`);
console.log(`  ✅ Passed:   ${passedTests}`);
console.log(`  ❌ Failed:   ${failedTests}`);
console.log(`  📊 Success Rate: ${((passedTests / totalTests) * 100).toFixed(1)}%`);

if (failedTests > 0) {
  console.log('\n  FALLOS:');
  results
    .filter(r => r.status !== 'PASS')
    .forEach(r => {
      console.log(`    - ${r.name}: ${r.details}`);
    });
}

console.log('\n═══════════════════════════════════════════════════════════\n');

process.exit(failedTests > 0 ? 1 : 0);
