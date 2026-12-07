/**
 * Visual QA Diagnose Module
 * Accessibility audit and comprehensive diagnostics
 */

import { chromium } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';
import fs from 'fs-extra';
import path from 'path';
import ora from 'ora';
import { BREAKPOINTS } from './index.js';
import { generateReport } from './report.js';

export async function diagnose(options) {
  const { url, project, outputDir } = options;

  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const runDir = path.join(outputDir, project, `diagnosis-${timestamp}`);
  await fs.ensureDir(runDir);
  await fs.ensureDir(path.join(runDir, 'screenshots'));

  const allFindings = [];
  const runInfo = { url, project, timestamp };
  let critical = 0,
    serious = 0,
    violations = 0;

  const browser = await chromium.launch({ headless: true });

  for (const bpName of ['mobile', 'tablet', 'desktop', 'wide']) {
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

      // Run axe-core accessibility audit
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2aa', 'wcag21aa', 'best-practice'])
        .analyze();

      for (const violation of results.violations) {
        violations++;
        if (violation.impact === 'critical') critical++;
        if (violation.impact === 'serious') serious++;

        for (const node of violation.nodes) {
          allFindings.push({
            id: `A11Y-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            project,
            browser: 'chromium',
            breakpoint: bpName,
            type: 'accessibility',
            severity: mapImpact(violation.impact),
            classification: 'defect',
            confidence: 0.95,
            element: { selector: node.target.join(' '), html: node.html },
            evidence: {
              rule: violation.id,
              description: violation.description,
              help: violation.help,
              helpUrl: violation.helpUrl,
              impact: violation.impact,
              tags: violation.tags,
              wcag: violation.tags.filter(t => t.startsWith('wcag')),
            },
            diagnosis: {
              probableCause: violation.description,
              rootCause: `Missing ${violation.id} implementation`,
              tokenGap: getTokenGap(violation.id),
            },
            recommendation: {
              action: `Fix ${violation.id}: ${violation.help}`,
              tokens: getTokensForViolation(violation.id),
              effort:
                violation.impact === 'critical'
                  ? 'high'
                  : violation.impact === 'serious'
                    ? 'medium'
                    : 'low',
            },
            timestamp: new Date().toISOString(),
          });
        }
      }

      // Additional diagnostics
      allFindings.push(...(await runAdditionalDiagnostics(page, { project, breakpoint: bpName })));

      const screenshotPath = path.join(runDir, 'screenshots', `${project}-diagnosis-${bpName}.png`);
      await page.screenshot({ path: screenshotPath, fullPage: true });
    } catch (error) {
      console.error(`Diagnosis error ${bpName}:`, error.message);
    } finally {
      await context.close();
    }
  }

  await browser.close();

  const report = await generateReport(allFindings, runInfo, runDir);

  return {
    reportPath: report.path,
    findings: allFindings,
    summary: {
      total: allFindings.length,
      violations,
      critical,
      serious,
      ...report.summary,
    },
    runDir,
  };
}

async function runAdditionalDiagnostics(page, context) {
  const findings = [];

  // Check for console errors
  const consoleErrors = await page.evaluate(() => {
    return window.__consoleErrors || [];
  });

  if (consoleErrors.length > 0) {
    findings.push({
      id: `DIAG-${Date.now()}`,
      ...context,
      type: 'console-error',
      severity: 'high',
      classification: 'defect',
      confidence: 1.0,
      element: { selector: 'page', tagName: 'html' },
      evidence: { errors: consoleErrors },
      diagnosis: {
        probableCause: 'JavaScript errors in console',
        rootCause: 'Unhandled exceptions or failed resources',
        tokenGap: 'N/A',
      },
      recommendation: {
        action: 'Fix JavaScript errors',
        tokens: [],
        effort: 'high',
      },
      timestamp: new Date().toISOString(),
    });
  }

  // Check for missing fonts
  const fontIssues = await page.evaluate(() => {
    const issues = [];
    const fonts = document.fonts;
    for (const font of fonts) {
      if (font.status === 'loading') {
        issues.push({ family: font.family, status: font.status });
      }
    }
    return issues;
  });

  for (const issue of fontIssues) {
    findings.push({
      id: `DIAG-${Date.now()}`,
      ...context,
      type: 'font-loading',
      severity: 'medium',
      classification: 'warning',
      confidence: 0.8,
      element: { selector: 'page', tagName: 'html' },
      evidence: issue,
      diagnosis: {
        probableCause: 'Font still loading',
        rootCause: 'Font loading timeout or network issue',
        tokenGap: 'typography.primitive.fontFamilies',
      },
      recommendation: {
        action: 'Ensure fonts are preloaded and subset',
        tokens: ['typography.primitive.fontFamilies'],
        effort: 'medium',
      },
      timestamp: new Date().toISOString(),
    });
  }

  // Check for layout shift indicators
  const layoutShifts = await page.evaluate(() => {
    return new Promise(resolve => {
      let cls = 0;
      const observer = new PerformanceObserver(list => {
        for (const entry of list.getEntries()) {
          if (entry.hadRecentInput) continue;
          cls += entry.value;
        }
      });
      observer.observe({ type: 'layout-shift', buffered: true });
      setTimeout(() => {
        observer.disconnect();
        resolve(cls);
      }, 2000);
    });
  });

  if (layoutShifts > 0.1) {
    findings.push({
      id: `DIAG-${Date.now()}`,
      ...context,
      type: 'layout-shift',
      severity: layoutShifts > 0.25 ? 'high' : 'medium',
      classification: 'defect',
      confidence: 0.85,
      element: { selector: 'page', tagName: 'html' },
      evidence: { cls: layoutShifts },
      diagnosis: {
        probableCause: `Cumulative Layout Shift: ${layoutShifts.toFixed(3)}`,
        rootCause: 'Elements shifting without reserved space',
        tokenGap: 'spacing.semantic, typography.semantic',
      },
      recommendation: {
        action: 'Reserve space for dynamic content, use aspect-ratio, font-display: swap',
        tokens: ['spacing.semantic', 'typography.semantic'],
        effort: 'medium',
      },
      timestamp: new Date().toISOString(),
    });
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

function getTokenGap(violationId) {
  if (violationId.includes('color-contrast') || violationId.includes('contrast')) {
    return 'color.semantic';
  }
  if (violationId.includes('focus')) {
    return 'shadow.semantic.focusRing';
  }
  if (violationId.includes('keyboard') || violationId.includes('tab')) {
    return 'zIndex.semantic, spacing.semantic';
  }
  if (violationId.includes('label') || violationId.includes('name')) {
    return 'N/A';
  }
  if (violationId.includes('image-alt')) {
    return 'N/A';
  }
  if (violationId.includes('heading')) {
    return 'typography.semantic';
  }
  return 'N/A';
}

function getTokensForViolation(violationId) {
  if (violationId.includes('color-contrast') || violationId.includes('contrast')) {
    return ['color.semantic.background', 'color.semantic.text', 'color.semantic.accent'];
  }
  if (violationId.includes('focus')) {
    return ['shadow.semantic.focusRing', 'color.semantic.accent.focus'];
  }
  if (violationId.includes('keyboard') || violationId.includes('tab')) {
    return ['zIndex.semantic', 'spacing.semantic.component'];
  }
  if (violationId.includes('heading')) {
    return ['typography.semantic.fontSizes', 'typography.semantic.fontWeights'];
  }
  return [];
}

async function waitForFonts(page) {
  try {
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(500);
  } catch {
    // Ignore
  }
}
