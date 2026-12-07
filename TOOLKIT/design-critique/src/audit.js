/**
 * Design Critique Audit Module
 * Automated technical audit
 */

import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function runAudit(options) {
  const { project, url, qaReport, outputDir } = options;

  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const runDir = path.join(outputDir, project, `audit-${timestamp}`);
  await fs.ensureDir(runDir);

  // Load Visual QA report
  let visualQaData = null;
  if (await fs.pathExists(qaReport)) {
    visualQaData = await fs.readJson(qaReport);
  }

  const checks = [];

  // 1. Token Compliance
  checks.push(await auditTokenCompliance(visualQaData));

  // 2. Accessibility
  checks.push(await auditAccessibility(visualQaData));

  // 3. Responsive
  checks.push(await auditResponsive(visualQaData));

  // 4. Component API
  checks.push(await auditComponentAPI(visualQaData));

  // 5. Performance
  checks.push(await auditPerformance(visualQaData));

  const passed = checks.filter(c => c.passed).length;
  const failed = checks.filter(c => !c.passed).length;

  const report = {
    project,
    url,
    date: new Date().toISOString().split('T')[0],
    checks,
    summary: { total: checks.length, passed, failed },
  };

  const reportPath = path.join(runDir, 'technical-audit-report.json');
  await fs.writeJson(reportPath, report, { spaces: 2 });

  // Generate markdown
  const mdPath = path.join(runDir, 'technical-audit-report.md');
  const markdown = generateAuditMarkdown(report);
  await fs.writeFile(mdPath, markdown);

  return { reportPath, passed, failed, total: checks.length, runDir };
}

async function auditTokenCompliance(visualQaData) {
  const tokenMismatches = visualQaData?.findings?.filter(f => f.type === 'token-mismatch') || [];
  const critical = tokenMismatches.filter(f => f.severity === 'critical').length;
  const high = tokenMismatches.filter(f => f.severity === 'high').length;

  return {
    id: 'token-compliance',
    name: 'Component & Token Compliance',
    passed: critical === 0 && high <= 2,
    details: {
      totalMismatches: tokenMismatches.length,
      critical,
      high,
      threshold: '0 critical, ≤2 high',
    },
    evidence: tokenMismatches.slice(0, 5).map(f => ({
      element: f.element.selector,
      property: f.evidence.property,
      tokenGap: f.diagnosis.tokenGap,
    })),
  };
}

async function auditAccessibility(visualQaData) {
  const a11yFindings = visualQaData?.findings?.filter(f => f.type === 'accessibility') || [];
  const critical = a11yFindings.filter(f => f.severity === 'critical').length;
  const serious = a11yFindings.filter(f => f.severity === 'high').length; // axe "serious" maps to our "high"

  return {
    id: 'accessibility',
    name: 'Accessibility & Inclusive Design (WCAG 2.1 AA)',
    passed: critical === 0 && serious === 0,
    details: {
      totalViolations: a11yFindings.length,
      critical,
      serious,
      threshold: '0 critical, 0 serious',
    },
    evidence: a11yFindings.slice(0, 5).map(f => ({
      rule: f.evidence.rule,
      element: f.element.selector,
      impact: f.evidence.impact,
    })),
  };
}

async function auditResponsive(visualQaData) {
  const overflowFindings = visualQaData?.findings?.filter(f => f.type === 'overflow') || [];
  const mobileOverflow = overflowFindings.filter(f => f.breakpoint === 'mobile').length;
  const touchTargetIssues =
    visualQaData?.findings?.filter(
      f => f.type === 'geometry' && f.evidence.issue === 'touch-target'
    ) || [];

  const breakpointsTested = visualQaData?.meta?.runInfo?.breakpoints?.length || 0;
  const browsersTested = visualQaData?.meta?.runInfo?.browsers?.length || 0;

  return {
    id: 'responsive',
    name: 'Responsive & Cross-Device',
    passed:
      mobileOverflow === 0 &&
      touchTargetIssues.length === 0 &&
      breakpointsTested >= 4 &&
      browsersTested >= 3,
    details: {
      mobileOverflow,
      touchTargetIssues: touchTargetIssues.length,
      breakpointsTested,
      browsersTested,
      threshold: '0 mobile overflow, 0 touch target issues, ≥4 breakpoints, ≥3 browsers',
    },
    evidence: overflowFindings.slice(0, 5).map(f => ({
      breakpoint: f.breakpoint,
      element: f.element.selector,
      issue: f.evidence.direction || 'overflow',
    })),
  };
}

async function auditComponentAPI(visualQaData) {
  // Check for component structure issues
  const domIssues = visualQaData?.findings?.filter(f => f.type === 'dom-structure') || [];
  const missingLabels = domIssues.filter(f => f.evidence.description?.includes('label')).length;
  const missingAlts = domIssues.filter(f => f.evidence.description?.includes('alt')).length;
  const headingSkips = domIssues.filter(f => f.evidence.description?.includes('heading')).length;

  return {
    id: 'component-api',
    name: 'Component API Validity',
    passed: missingLabels === 0 && missingAlts === 0 && headingSkips === 0,
    details: {
      missingLabels,
      missingAlts,
      headingSkips,
      threshold: '0 missing labels, 0 missing alts, 0 heading skips',
    },
    evidence: domIssues.slice(0, 5).map(f => ({
      issue: f.evidence.description,
      element: f.element.selector,
    })),
  };
}

async function auditPerformance(visualQaData) {
  // Performance checks would require CWV data
  // For now, check for layout shift indicators from QA
  const layoutShifts = visualQaData?.findings?.filter(f => f.type === 'layout-shift') || [];
  const clsViolations = layoutShifts.filter(f => f.evidence.cls > 0.1).length;

  return {
    id: 'performance',
    name: 'Core Web Vitals (LCP, CLS, INP)',
    passed: clsViolations === 0,
    details: {
      clsViolations,
      threshold: 'CLS ≤ 0.1 (needs real CWV data for LCP/INP)',
    },
    evidence: layoutShifts.slice(0, 5).map(f => ({
      cls: f.evidence.cls,
      breakpoint: f.breakpoint,
    })),
  };
}

function generateAuditMarkdown(report) {
  let md = `# Technical Audit Report\n\n`;
  md += `**Project:** ${report.project}\n`;
  md += `**URL:** ${report.url}\n`;
  md += `**Date:** ${report.date}\n\n`;

  md += `## Summary\n\n`;
  md += `| Check | Status |\n|-------|--------|\n`;
  for (const check of report.checks) {
    md += `| ${check.name} | ${check.passed ? '✅ PASS' : '❌ FAIL'} |\n`;
  }
  md += `\n**Total:** ${report.summary.passed}/${report.summary.total} passed\n\n`;

  for (const check of report.checks) {
    md += `## ${check.name} ${check.passed ? '✅' : '❌'}\n\n`;
    md += `**Passed:** ${check.passed ? 'Yes' : 'No'}\n\n`;
    md += `**Details:**\n`;
    for (const [key, value] of Object.entries(check.details)) {
      md += `- ${key}: ${value}\n`;
    }
    md += `\n`;

    if (check.evidence && check.evidence.length > 0) {
      md += `**Evidence:**\n`;
      for (const ev of check.evidence) {
        md += `- ${JSON.stringify(ev)}\n`;
      }
      md += `\n`;
    }
  }

  return md;
}
