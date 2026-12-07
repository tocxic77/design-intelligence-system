/**
 * Design Critique Score Module
 * Weighted average calculation, critical defect detection, decision logic
 */

import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  DIMENSIONS,
  TOTAL_WEIGHT,
  DECISION_THRESHOLDS,
  CRITICAL_DEFECT_THRESHOLDS,
  SCORE_LABELS,
} from './index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Calculate weighted average from dimension scores
 * @param {Object} scores - Dimension scores (1-10 each)
 * @returns {Object} weightedAverage, breakdown
 */
export function calculateScore(scores) {
  const conceptual = DIMENSIONS.conceptual;
  const technical = DIMENSIONS.technical;

  let weightedSum = 0;
  const breakdown = {};

  // Conceptual dimensions
  for (const dim of conceptual) {
    const score = scores[dim.id] || 0;
    const weighted = score * dim.weight;
    weightedSum += weighted;
    breakdown[dim.id] = { score, weight: dim.weight, weighted };
  }

  // Technical dimensions
  for (const dim of technical) {
    const score = scores[dim.id] || 0;
    const weighted = score * dim.weight;
    weightedSum += weighted;
    breakdown[dim.id] = { score, weight: dim.weight, weighted };
  }

  const weightedAverage = Math.round((weightedSum / TOTAL_WEIGHT) * 10) / 10;

  return { weightedAverage, breakdown, totalWeight: TOTAL_WEIGHT };
}

/**
 * Check for critical defects that block release
 * @param {Object} scores - Dimension scores
 * @param {Object} visualQaData - Visual QA report data
 * @returns {Array} List of critical defect descriptions
 */
export function checkCriticalDefects(scores, visualQaData) {
  const defects = [];

  // Check dimension scores ≤ 3
  for (const [dimension, score] of Object.entries(scores)) {
    if (score <= CRITICAL_DEFECT_THRESHOLDS.maxDimensionScore) {
      const dimInfo = [...DIMENSIONS.conceptual, ...DIMENSIONS.technical].find(
        d => d.id === dimension
      );
      defects.push(`${dimInfo?.name || dimension} score ${score} (≤3 = critical defect)`);
    }
  }

  // Check Visual QA critical findings
  if (visualQaData && CRITICAL_DEFECT_THRESHOLDS.visualQaCritical) {
    const criticalFindings =
      visualQaData.findings?.filter(
        f => f.severity === 'critical' && f.classification === 'defect'
      ) || [];
    if (criticalFindings.length > 0) {
      defects.push(`${criticalFindings.length} Visual QA critical finding(s)`);
    }
  }

  // Check WCAG contrast failures
  if (visualQaData && CRITICAL_DEFECT_THRESHOLDS.wcagContrastFailure) {
    const contrastFailures =
      visualQaData.findings?.filter(
        f => f.type === 'accessibility' && f.evidence.rule?.includes('contrast')
      ) || [];
    if (contrastFailures.length > 0) {
      defects.push(`${contrastFailures.length} WCAG contrast failure(s)`);
    }
  }

  // Check keyboard traps
  if (visualQaData && CRITICAL_DEFECT_THRESHOLDS.keyboardTrap) {
    const keyboardTraps =
      visualQaData.findings?.filter(
        f => f.type === 'accessibility' && f.evidence.rule?.includes('keyboard')
      ) || [];
    if (keyboardTraps.length > 0) {
      defects.push(`${keyboardTraps.length} keyboard trap(s)`);
    }
  }

  // Check missing focus indicators
  if (visualQaData && CRITICAL_DEFECT_THRESHOLDS.missingFocusIndicator) {
    const focusIssues =
      visualQaData.findings?.filter(
        f => f.type === 'accessibility' && f.evidence.rule?.includes('focus')
      ) || [];
    if (focusIssues.length > 0) {
      defects.push(`${focusIssues.length} missing focus indicator(s)`);
    }
  }

  // Check mobile horizontal overflow
  if (visualQaData && CRITICAL_DEFECT_THRESHOLDS.mobileHorizontalOverflow) {
    const mobileOverflow =
      visualQaData.findings?.filter(f => f.type === 'overflow' && f.breakpoint === 'mobile') || [];
    if (mobileOverflow.length > 0) {
      defects.push(`${mobileOverflow.length} mobile horizontal overflow(s)`);
    }
  }

  // Check hardcoded tokens in production
  if (visualQaData && CRITICAL_DEFECT_THRESHOLDS.hardcodedTokensInProduction) {
    const hardcoded = visualQaData.findings?.filter(f => f.type === 'token-mismatch') || [];
    if (hardcoded.length > 0) {
      defects.push(`${hardcoded.length} hardcoded token value(s) in production`);
    }
  }

  return defects;
}

/**
 * Determine decision based on weighted average and critical defects
 * @param {number} weightedAverage - Calculated weighted average
 * @param {Array} criticalDefects - List of critical defects
 * @returns {string} 'pass' | 'conditional' | 'block'
 */
export function determineDecision(weightedAverage, criticalDefects) {
  // Any critical defect = block
  if (criticalDefects.length > 0) {
    return 'block';
  }

  if (weightedAverage >= DECISION_THRESHOLDS.pass) {
    return 'pass';
  }

  if (weightedAverage >= DECISION_THRESHOLDS.conditional) {
    return 'conditional';
  }

  return 'block';
}

/**
 * Generate complete critique report markdown
 * @param {Object} report - Critique report object
 * @returns {string} Markdown report
 */
export function generateCritiqueReport(report) {
  const {
    artifact,
    date,
    participants,
    scores,
    criticalDefects,
    actionItems,
    decision,
    reason,
    nextCritique,
  } = report;

  let md = `# Design Critique Report\n\n`;
  md += `**Artifact:** ${artifact.description} (${artifact.url})\n`;
  md += `**Date:** ${date}\n`;
  md += `**Decision:** ${decision.toUpperCase()}\n\n`;

  md += `## Participants\n\n`;
  for (const p of participants) {
    md += `- **${p.name}** (${p.role})\n`;
  }
  md += `\n`;

  md += `## Scores\n\n`;
  md += `| Dimension | Score | Weight | Weighted |\n|-----------|-------|--------|----------|\n`;

  for (const dim of [...DIMENSIONS.conceptual, ...DIMENSIONS.technical]) {
    const score = scores[dim.id] || 0;
    const weighted = (score * dim.weight).toFixed(1);
    const label = SCORE_LABELS[score] || '';
    md += `| ${dim.name} | ${score} (${label}) | ${dim.weight} | ${weighted} |\n`;
  }

  md += `| **Weighted Average** | **${scores.weightedAverage}/10** | **${TOTAL_WEIGHT}** | **${(scores.weightedAverage * TOTAL_WEIGHT).toFixed(1)}** |\n\n`;

  md += `## Decision: ${decision.toUpperCase()}\n\n`;
  md += `${reason}\n\n`;

  if (criticalDefects.length > 0) {
    md += `## ⚠ Critical Defects\n\n`;
    for (const defect of criticalDefects) {
      md += `- ${defect}\n`;
    }
    md += `\n`;
  }

  if (actionItems.length > 0) {
    md += `## Action Items\n\n`;
    md += `| # | Dimension | Description | Owner | Due | Verification | Priority |\n`;
    md += `|---|-----------|-------------|-------|-----|--------------|----------|\n`;

    for (let i = 0; i < actionItems.length; i++) {
      const item = actionItems[i];
      md += `| ${i + 1} | ${item.dimension} | ${item.description} | ${item.owner} | ${item.due} | ${item.verification} | ${item.priority} |\n`;
    }
    md += `\n`;
  }

  if (nextCritique) {
    md += `## Next Critique\n\n`;
    md += `Scheduled for: ${nextCritique}\n\n`;
  }

  md += `---\n`;
  md += `*Generated by Design Critique Engine on ${new Date().toISOString()}*\n`;

  return md;
}

/**
 * Parse Visual QA report for critique-relevant data
 * @param {string} qaReportPath - Path to visual-qa-report.json
 * @returns {Object} Parsed data for critique
 */
export async function parseVisualQaForCritique(qaReportPath) {
  if (!(await fs.pathExists(qaReportPath))) {
    return null;
  }

  const report = await fs.readJson(qaReportPath);
  const findings = report.findings || [];

  return {
    totalFindings: findings.length,
    bySeverity: {
      critical: findings.filter(f => f.severity === 'critical').length,
      high: findings.filter(f => f.severity === 'high').length,
      medium: findings.filter(f => f.severity === 'medium').length,
      low: findings.filter(f => f.severity === 'low').length,
    },
    byType: {},
    tokenMismatches: findings.filter(f => f.type === 'token-mismatch').length,
    accessibilityViolations: findings.filter(f => f.type === 'accessibility').length,
    overflowIssues: findings.filter(f => f.type === 'overflow').length,
    visualRegressions: findings.filter(f => f.type === 'visual-regression').length,
    criticalA11y: findings.filter(f => f.type === 'accessibility' && f.severity === 'critical')
      .length,
    mobileOverflow: findings.filter(f => f.type === 'overflow' && f.breakpoint === 'mobile').length,
  };
}
