/**
 * Visual QA Fixtures Module
 * Tests component fixtures in isolation with deliberate defects for QA validation
 */

import { chromium, firefox, webkit } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';
import { PNG } from 'pngjs';
import pixelmatch from 'pixelmatch';
import fs from 'fs-extra';
import path from 'path';
import { BREAKPOINTS, BROWSERS, INSPECTION_CAPABILITIES } from './index.js';
import { generateReport } from './report.js';

const browserMap = { chromium, firefox, webkit };

// Component fixtures to test
export const FIXTURES = [
  {
    name: 'button',
    variants: ['primary', 'secondary', 'ghost', 'danger'],
    sizes: ['sm', 'md', 'lg'],
    states: ['default', 'hover', 'active', 'focus', 'disabled', 'loading'],
  },
  {
    name: 'input',
    variants: ['default', 'error', 'success'],
    sizes: ['sm', 'md', 'lg'],
    states: ['default', 'focus', 'disabled', 'error'],
  },
  {
    name: 'badge',
    variants: ['default', 'success', 'warning', 'error', 'info'],
    sizes: ['sm', 'md'],
    states: ['default'],
  },
  {
    name: 'avatar',
    variants: ['image', 'initials', 'fallback'],
    sizes: ['xs', 'sm', 'md', 'lg', 'xl'],
    states: ['default'],
  },
  {
    name: 'card',
    variants: ['default', 'elevated', 'outlined', 'interactive'],
    sizes: ['sm', 'md', 'lg'],
    states: ['default', 'hover', 'focus'],
  },
  {
    name: 'container',
    variants: ['default', 'narrow', 'wide', 'full'],
    sizes: [],
    states: ['default'],
  },
  { name: 'grid', variants: ['default', 'auto-fit', 'auto-fill'], sizes: [], states: ['default'] },
  {
    name: 'stack',
    variants: ['default', 'inline', 'space-between'],
    sizes: [],
    states: ['default'],
  },
  {
    name: 'navigation',
    variants: ['sidebar', 'tabs', 'breadcrumbs', 'pagination'],
    sizes: [],
    states: ['default', 'active'],
  },
  {
    name: 'modal',
    variants: ['default', 'confirmation', 'form', 'fullscreen'],
    sizes: ['sm', 'md', 'lg', 'xl'],
    states: ['open'],
  },
  {
    name: 'toast',
    variants: ['success', 'error', 'warning', 'info', 'default'],
    sizes: ['sm', 'md'],
    states: ['visible'],
  },
  {
    name: 'data-table',
    variants: ['default', 'sortable', 'selectable', 'expandable'],
    sizes: [],
    states: ['default', 'loading', 'empty', 'error'],
  },
  {
    name: 'form-field',
    variants: ['default', 'required', 'error', 'success'],
    sizes: ['sm', 'md', 'lg'],
    states: ['default', 'focus', 'error'],
  },
  {
    name: 'select',
    variants: ['default', 'searchable', 'multi'],
    sizes: ['sm', 'md', 'lg'],
    states: ['default', 'focus', 'open', 'disabled'],
  },
  {
    name: 'checkbox',
    variants: ['default', 'indeterminate'],
    sizes: ['sm', 'md'],
    states: ['default', 'checked', 'focus', 'disabled'],
  },
  {
    name: 'radio',
    variants: ['default', 'inline'],
    sizes: ['sm', 'md'],
    states: ['default', 'checked', 'focus', 'disabled'],
  },
  {
    name: 'textarea',
    variants: ['default', 'resizable', 'auto-grow'],
    sizes: ['sm', 'md', 'lg'],
    states: ['default', 'focus', 'disabled', 'error'],
  },
];

// Broken fixture with 8 deliberate defects for QA validation
export const BROKEN_FIXTURE = {
  name: 'broken',
  defects: [
    {
      id: 'hardcoded-color',
      description: 'Hardcoded color value instead of token',
      component: 'button',
      expected: 'token-mismatch',
    },
    {
      id: 'missing-focus',
      description: 'Missing focus-visible styles',
      component: 'input',
      expected: 'accessibility',
    },
    {
      id: 'low-contrast',
      description: 'Text contrast below 4.5:1',
      component: 'badge',
      expected: 'accessibility',
    },
    {
      id: 'horizontal-overflow',
      description: 'Content overflows viewport on mobile',
      component: 'data-table',
      expected: 'overflow',
    },
    {
      id: 'non-token-spacing',
      description: 'Hardcoded 7px padding (not 4px scale)',
      component: 'card',
      expected: 'box-model',
    },
    {
      id: 'heading-skip',
      description: 'Heading jumps from h1 to h3',
      component: 'card',
      expected: 'dom-structure',
    },
    {
      id: 'missing-label',
      description: 'Form input without accessible label',
      component: 'form-field',
      expected: 'accessibility',
    },
    {
      id: 'z-index-conflict',
      description: 'Arbitrary z-index 9999 on tooltip',
      component: 'toast',
      expected: 'positioning',
    },
  ],
};

export async function runFixtures(options) {
  const { project, browsers, breakpoints, outputDir, baselineDir } = options;

  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const runDir = path.join(outputDir, project, `fixtures-${timestamp}`);
  await fs.ensureDir(runDir);
  await fs.ensureDir(path.join(runDir, 'screenshots'));
  await fs.ensureDir(path.join(runDir, 'diffs'));

  const allFindings = [];
  const runInfo = { project, timestamp, browsers, breakpoints, fixtureCount: FIXTURES.length };

  for (const fixture of FIXTURES) {
    for (const variant of fixture.variants) {
      for (const size of fixture.sizes.length ? fixture.sizes : ['default']) {
        for (const state of fixture.states) {
          const fixtureId = `${fixture.name}-${variant}-${size}-${state}`;

          for (const browserName of browsers) {
            const browserType = browserMap[browserName];
            if (!browserType) continue;

            const browser = await browserType.launch({ headless: true });

            for (const bpName of breakpoints) {
              const bp = BREAKPOINTS[bpName];
              if (!bp) continue;

              const context = await browser.newContext({
                viewport: { width: bp.width, height: bp.height },
                deviceScaleFactor: 1,
                colorScheme: 'light',
              });

              const page = await context.newPage();

              try {
                // Load fixture page (would be generated from component library)
                const fixtureUrl = `file://${path.resolve(process.cwd(), 'fixtures', fixtureId, 'index.html')}`;

                if (await fs.pathExists(fixtureUrl.replace('file://', ''))) {
                  await page.goto(fixtureUrl, { waitUntil: 'networkidle', timeout: 15000 });
                  await waitForFonts(page);

                  const screenshotPath = path.join(
                    runDir,
                    'screenshots',
                    `${project}-${fixtureId}-${browserName}-${bpName}.png`
                  );
                  await page.screenshot({ path: screenshotPath, fullPage: true });

                  // Run inspections
                  const findings = await runFixtureInspections(page, {
                    project,
                    browser: browserName,
                    breakpoint: bpName,
                    bp,
                    fixtureId,
                    screenshotPath,
                    runDir,
                  });

                  allFindings.push(...findings);
                }
              } catch (error) {
                console.error(
                  `Fixture error ${fixtureId} ${browserName}/${bpName}:`,
                  error.message
                );
              } finally {
                await context.close();
              }
            }

            await browser.close();
          }
        }
      }
    }
  }

  const report = await generateReport(allFindings, runInfo, runDir);

  return {
    reportPath: report.path,
    findings: allFindings,
    summary: report.summary,
    runDir,
  };
}

export async function runBrokenFixture(options) {
  const { project, browsers, breakpoints, outputDir } = options;

  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const runDir = path.join(outputDir, project, `broken-fixture-${timestamp}`);
  await fs.ensureDir(runDir);
  await fs.ensureDir(path.join(runDir, 'screenshots'));

  const allFindings = [];
  let detected = 0;

  for (const browserName of browsers) {
    const browserType = browserMap[browserName];
    if (!browserType) continue;

    const browser = await browserType.launch({ headless: true });

    for (const bpName of breakpoints) {
      const bp = BREAKPOINTS[bpName];
      if (!bp) continue;

      const context = await browser.newContext({
        viewport: { width: bp.width, height: bp.height },
        deviceScaleFactor: 1,
        colorScheme: 'light',
      });

      const page = await context.newPage();

      try {
        // Load broken fixture page
        const fixtureUrl = `file://${path.resolve(process.cwd(), 'fixtures', 'broken', 'index.html')}`;

        if (await fs.pathExists(fixtureUrl.replace('file://', ''))) {
          await page.goto(fixtureUrl, { waitUntil: 'networkidle', timeout: 15000 });
          await waitForFonts(page);

          // Run all inspections on broken fixture
          const findings = await runFixtureInspections(page, {
            project,
            browser: browserName,
            breakpoint: bpName,
            bp,
            fixtureId: 'broken',
            screenshotPath: '',
            runDir,
          });

          // Check if all 8 deliberate defects were detected
          for (const defect of BROKEN_FIXTURE.defects) {
            const found = findings.find(
              f => f.type === defect.expected && f.evidence.description?.includes(defect.id)
            );
            if (found && found.confidence >= 0.9) {
              detected++;
            }
          }

          allFindings.push(...findings);
        }
      } catch (error) {
        console.error(`Broken fixture error ${browserName}/${bpName}:`, error.message);
      } finally {
        await context.close();
      }
    }

    await browser.close();
  }

  const report = await generateReport(
    allFindings,
    { project, timestamp, defectsTotal: BROKEN_FIXTURE.defects.length, defectsDetected: detected },
    runDir
  );

  return {
    reportPath: report.path,
    findings: allFindings,
    summary: {
      total: allFindings.length,
      defectsTotal: BROKEN_FIXTURE.defects.length,
      defectsDetected: detected,
      detectionRate: detected / BROKEN_FIXTURE.defects.length,
      ...report.summary,
    },
    runDir,
  };
}

async function runFixtureInspections(page, context) {
  const findings = [];

  // Accessibility check (axe-core)
  try {
    const results = await new AxeBuilder({ page }).withTags(['wcag2aa']).analyze();
    for (const violation of results.violations) {
      for (const node of violation.nodes) {
        findings.push({
          id: `FIX-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          ...context,
          type: 'accessibility',
          severity: mapImpact(violation.impact),
          classification: 'defect',
          confidence: 0.9,
          element: { selector: node.target.join(' '), html: node.html },
          evidence: {
            rule: violation.id,
            description: violation.description,
            impact: violation.impact,
          },
          diagnosis: {
            probableCause: violation.description,
            rootCause: 'Fixture defect',
            tokenGap: 'N/A',
          },
          recommendation: { action: `Fix ${violation.id}`, tokens: [], effort: 'high' },
          timestamp: new Date().toISOString(),
        });
      }
    }
  } catch (e) {
    // Ignore
  }

  // Visual regression against baseline
  const baselinePath = path.join(
    context.runDir,
    '..',
    'baseline',
    `${context.project}-${context.fixtureId}-${context.browser}-${context.breakpoint}.png`
  );
  if (context.screenshotPath && (await fs.pathExists(baselinePath))) {
    // Compare images (simplified)
    const screenshotPath = path.join(
      context.runDir,
      'screenshots',
      `${context.project}-${context.fixtureId}-${context.browser}-${context.breakpoint}.png`
    );
    await page.screenshot({ path: screenshotPath, fullPage: true });
    // Would run pixelmatch here
  }

  return findings;
}

function mapImpact(impact) {
  switch (impact) {
    case 'critical':
      return 'critical';
    case 'serious':
      return 'high';
    case 'moderate':
      return 'medium';
    case 'minor':
      return 'low';
    default:
      return 'low';
  }
}

async function waitForFonts(page) {
  try {
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(300);
  } catch (_e) {
    // Ignore font loading errors
  }
}
