/**
 * Visual QA Regression Module
 * Pixel-perfect comparison against committed baselines
 */

import { chromium, firefox, webkit } from 'playwright';
import { PNG } from 'pngjs';
import pixelmatch from 'pixelmatch';
import fs from 'fs-extra';
import path from 'path';
import ora from 'ora';
import { BREAKPOINTS, BROWSERS } from './index.js';
import { generateReport } from './report.js';

const browserMap = { chromium, firefox, webkit };

export async function regress(options) {
  const { url, baselineDir, project, browsers, breakpoints, outputDir, threshold, update } =
    options;

  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const runDir = path.join(outputDir, project, `regression-${timestamp}`);
  await fs.ensureDir(runDir);
  await fs.ensureDir(path.join(runDir, 'screenshots'));
  await fs.ensureDir(path.join(runDir, 'diffs'));

  const allFindings = [];
  const runInfo = {
    url,
    project,
    timestamp,
    baselineDir,
    browsers,
    breakpoints,
    threshold,
    update,
  };
  let passed = 0,
    failed = 0,
    diffs = 0;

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
        await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
        await page.waitForLoadState('domcontentloaded');
        await waitForFonts(page);

        const currentPath = path.join(
          runDir,
          'screenshots',
          `${project}-${browserName}-${bpName}.png`
        );
        await page.screenshot({ path: currentPath, fullPage: true });

        const baselinePath = path.join(baselineDir, `${project}-${browserName}-${bpName}.png`);

        if (await fs.pathExists(baselinePath)) {
          const diffResult = await compareImages(baselinePath, currentPath, threshold);

          if (diffResult.mismatch > threshold) {
            diffs++;
            failed++;

            const diffPath = path.join(
              runDir,
              'diffs',
              `${project}-${browserName}-${bpName}-diff.png`
            );
            await saveDiff(baselinePath, currentPath, diffPath, threshold);

            allFindings.push({
              id: `REG-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
              project,
              browser: browserName,
              breakpoint: bpName,
              type: 'visual-regression',
              severity: diffResult.mismatch > 0.5 ? 'high' : 'medium',
              classification: 'defect',
              confidence: 0.95,
              element: { selector: 'page', tagName: 'html' },
              evidence: {
                mismatch: diffResult.mismatch,
                threshold,
                baseline: baselinePath,
                current: currentPath,
                diff: diffPath,
              },
              diagnosis: {
                probableCause: 'Visual difference from baseline',
                rootCause: 'Unintentional design change or rendering difference',
                tokenGap: 'Various',
              },
              recommendation: {
                action:
                  'Review visual diff. If intentional, approve for baseline update. If not, fix regression.',
                tokens: [],
                effort: 'medium',
              },
              timestamp: new Date().toISOString(),
            });

            // Update baseline if requested
            if (update) {
              await fs.copy(currentPath, baselinePath);
              console.log(`Updated baseline: ${baselinePath}`);
            }
          } else {
            passed++;
          }
        } else {
          // No baseline exists - create it
          await fs.copy(currentPath, baselinePath);
          console.log(`Created new baseline: ${baselinePath}`);
          passed++;
        }
      } catch (error) {
        console.error(`Regression error ${browserName}/${bpName}:`, error.message);
        failed++;
        allFindings.push({
          id: `ERR-${Date.now()}`,
          project,
          browser: browserName,
          breakpoint: bpName,
          type: 'error',
          severity: 'critical',
          classification: 'defect',
          confidence: 1.0,
          element: { selector: 'page', tagName: 'html' },
          evidence: { error: error.message },
          diagnosis: {
            probableCause: 'Regression execution failed',
            rootCause: error.message,
            tokenGap: 'N/A',
          },
          recommendation: { action: 'Fix regression error and re-run', tokens: [], effort: 'high' },
          timestamp: new Date().toISOString(),
        });
      } finally {
        await context.close();
      }
    }

    await browser.close();
  }

  const report = await generateReport(allFindings, runInfo, runDir);

  return {
    reportPath: report.path,
    findings: allFindings,
    summary: {
      total: allFindings.length,
      passed,
      failed,
      diffs,
      ...report.summary,
    },
    runDir,
  };
}

async function compareImages(baselinePath, currentPath, threshold) {
  return new Promise((resolve, reject) => {
    const baseline = fs.createReadStream(baselinePath).pipe(new PNG());
    const current = fs.createReadStream(currentPath).pipe(new PNG());

    let baselineData, currentData;

    baseline.on('parsed', () => {
      baselineData = baseline;
      checkReady();
    });
    current.on('parsed', () => {
      currentData = current;
      checkReady();
    });

    function checkReady() {
      if (baselineData && currentData) {
        const { width, height } = baselineData;
        const diff = new PNG({ width, height });

        const mismatch = pixelmatch(baselineData.data, currentData.data, diff.data, width, height, {
          threshold,
          includeAA: false,
          alpha: 0.1,
        });

        resolve({ mismatch: mismatch / (width * height) });
      }
    }
  });
}

async function saveDiff(baselinePath, currentPath, diffPath, threshold) {
  const baseline = fs.createReadStream(baselinePath).pipe(new PNG());
  const current = fs.createReadStream(currentPath).pipe(new PNG());

  return new Promise((resolve, reject) => {
    let baselineData, currentData;

    baseline.on('parsed', () => {
      baselineData = baseline;
      checkReady();
    });
    current.on('parsed', () => {
      currentData = current;
      checkReady();
    });

    function checkReady() {
      if (baselineData && currentData) {
        const { width, height } = baselineData;
        const diff = new PNG({ width, height });

        pixelmatch(baselineData.data, currentData.data, diff.data, width, height, {
          threshold,
          includeAA: false,
          alpha: 0.1,
          diffColor: [255, 0, 0],
        });

        diff.pack().pipe(fs.createWriteStream(diffPath)).on('finish', resolve).on('error', reject);
      }
    }
  });
}

async function waitForFonts(page) {
  try {
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(500);
  } catch {
    // Ignore
  }
}
