/**
 * Design Critique Engine Skill - Programmatic API
 *
 * Structured design critique with conceptual + technical evaluation
 */

import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/**
 * Critique dimensions with weights
 */
export const CRITIQUE_DIMENSIONS = [
  { id: 'identity', name: 'Identity & Differentiation', weight: 1.0, conceptual: true },
  { id: 'hierarchy', name: 'Visual Hierarchy & Composition', weight: 1.0, conceptual: true },
  { id: 'typography', name: 'Typography & Readability', weight: 1.0, conceptual: true },
  { id: 'imagery', name: 'Imagery & Asset Quality', weight: 0.5, conceptual: true },
  { id: 'compliance', name: 'Component & Token Compliance', weight: 1.5, conceptual: false },
  { id: 'accessibility', name: 'Accessibility & Inclusive Design', weight: 2.0, conceptual: false },
  { id: 'responsive', name: 'Responsive & Cross-Device', weight: 1.0, conceptual: false },
];

export const TOTAL_WEIGHT = 8.0;

/**
 * Calculate weighted average
 */
export function calculateWeightedAverage(scores) {
  let weightedSum = 0;
  let totalWeight = 0;

  for (const dim of CRITIQUE_DIMENSIONS) {
    const score = scores[dim.id];
    if (typeof score === 'number') {
      weightedSum += score * dim.weight;
      totalWeight += dim.weight;
    }
  }

  return totalWeight > 0 ? Math.round((weightedSum / totalWeight) * 10) / 10 : 0;
}

/**
 * Determine decision from weighted average and critical defects
 */
export function determineDecision(weightedAverage, criticalDefects) {
  if (criticalDefects.length > 0) {
    return { decision: 'block', reason: 'Critical defects present' };
  }

  if (weightedAverage >= 8.0) {
    return { decision: 'pass', reason: 'Exceeds quality bar' };
  }

  if (weightedAverage >= 7.0) {
    return { decision: 'conditional', reason: 'Meets minimum with improvements needed' };
  }

  return { decision: 'block', reason: 'Below quality bar' };
}

/**
 * Check for critical defects
 */
export function checkCriticalDefects(scores, visualQaReport) {
  const defects = [];

  // Dimension score ≤ 3
  for (const dim of CRITIQUE_DIMENSIONS) {
    if (scores[dim.id] <= 3) {
      defects.push({
        type: 'dimension-critical',
        dimension: dim.name,
        score: scores[dim.id],
        message: `${dim.name} scored ${scores[dim.id]}/10 (≤3 = critical defect)`,
      });
    }
  }

  // Visual QA critical findings
  if (visualQaReport?.findings) {
    const criticalFindings = visualQaReport.findings.filter(f => f.severity === 'critical');
    for (const finding of criticalFindings) {
      defects.push({
        type: 'visual-qa-critical',
        finding: finding.id,
        message: `Visual QA critical: ${finding.diagnosis?.probableCause || finding.type}`,
      });
    }
  }

  // Hardcoded tokens check
  if (visualQaReport?.findings) {
    const tokenMismatches = visualQaReport.findings.filter(
      f => f.type === 'token-mismatch' && (f.severity === 'critical' || f.severity === 'high')
    );
    if (tokenMismatches.length > 0) {
      defects.push({
        type: 'hardcoded-tokens',
        count: tokenMismatches.length,
        message: `${tokenMismatches.length} hardcoded token violations (critical/high)`,
      });
    }
  }

  return defects;
}

/**
 * Generate critique report
 */
export function generateCritiqueReport(input) {
  const { project, url, scores, visualQaReport, participants, actionItems } = input;

  const criticalDefects = checkCriticalDefects(scores, visualQaReport);
  const weightedAverage = calculateWeightedAverage(scores);
  const { decision, reason } = determineDecision(weightedAverage, criticalDefects);

  return {
    artifact: { type: 'implementation', url, description: project },
    date: new Date().toISOString().split('T')[0],
    participants,
    scores: {
      identity: scores.identity || 0,
      hierarchy: scores.hierarchy || 0,
      typography: scores.typography || 0,
      imagery: scores.imagery || 0,
      compliance: scores.compliance || 0,
      accessibility: scores.accessibility || 0,
      responsive: scores.responsive || 0,
      weightedAverage,
    },
    criticalDefects,
    actionItems: actionItems || [],
    decision,
    reason,
    nextCritique:
      decision === 'pass'
        ? null
        : new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  };
}

/**
 * Parse Visual QA report for technical discussion
 */
export function parseVisualQaForCritique(qaReportPath) {
  const report = JSON.parse(readFileSync(qaReportPath, 'utf-8'));

  return {
    tokenCompliance: report.findings?.filter(f => f.type === 'token-mismatch') || [],
    accessibility: report.findings?.filter(f => f.type === 'accessibility') || [],
    responsive: report.findings?.filter(f => ['overflow', 'responsive'].includes(f.type)) || [],
    summary: report.summary || {},
  };
}

export default {
  CRITIQUE_DIMENSIONS,
  TOTAL_WEIGHT,
  calculateWeightedAverage,
  determineDecision,
  checkCriticalDefects,
  generateCritiqueReport,
  parseVisualQaForCritique,
};
