/**
 * Design Critique Module
 * Runs facilitated critique sessions
 */

import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  calculateScore,
  determineDecision,
  checkCriticalDefects,
  generateCritiqueReport,
  parseVisualQaForCritique,
  DIMENSIONS,
  TOTAL_WEIGHT,
  DECISION_THRESHOLDS,
} from './index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function runCritique(options) {
  const { project, url, qaReport, outputDir, participants } = options;

  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const runDir = path.join(outputDir, project, `critique-${timestamp}`);
  await fs.ensureDir(runDir);

  // Load Visual QA report
  let visualQaData = null;
  if (await fs.pathExists(qaReport)) {
    visualQaData = await fs.readJson(qaReport);
  }

  // In a real implementation, this would be an interactive session
  // For now, we'll simulate with default scores based on QA data
  const scores = await simulateCritiqueSession(project, url, visualQaData);

  // Calculate weighted average
  const weightedAverage = calculateScore(scores).weightedAverage;

  // Check critical defects
  const criticalDefects = checkCriticalDefects(scores, visualQaData);

  // Determine decision
  const decision = determineDecision(weightedAverage, criticalDefects);

  // Generate action items
  const actionItems = generateActionItems(scores, visualQaData, criticalDefects);

  // Build report
  const report = {
    artifact: { type: 'implementation', url, description: project },
    date: new Date().toISOString().split('T')[0],
    participants: participants.map((name, i) => ({
      name,
      role: i === 0 ? 'facilitator' : i === 1 ? 'designer' : i === 2 ? 'developer' : 'pm',
    })),
    scores: { ...scores, weightedAverage },
    criticalDefects,
    actionItems,
    decision,
    reason: getDecisionReason(decision, weightedAverage, criticalDefects),
    nextCritique:
      decision === 'conditional' || decision === 'block'
        ? new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
        : null,
  };

  const reportPath = path.join(runDir, 'critique-report.json');
  await fs.writeJson(reportPath, report, { spaces: 2 });

  // Generate markdown report
  const mdPath = path.join(runDir, 'critique-report.md');
  const markdown = generateCritiqueReport(report);
  await fs.writeFile(mdPath, markdown);

  return { reportPath, weightedAverage, decision, actionItems, runDir };
}

async function simulateCritiqueSession(project, url, visualQaData) {
  // In reality, this would be an interactive facilitated session
  // For automation, we derive scores from QA data

  const baseScores = {
    identity: 7,
    hierarchy: 7,
    typography: 7,
    imagery: 7,
    compliance: 7,
    accessibility: 7,
    responsive: 7,
  };

  if (visualQaData) {
    const summary = visualQaData.summary || {};

    // Adjust compliance based on token mismatches
    const tokenMismatches =
      visualQaData.findings?.filter(f => f.type === 'token-mismatch').length || 0;
    if (tokenMismatches > 10) baseScores.compliance = Math.max(3, baseScores.compliance - 3);
    else if (tokenMismatches > 5) baseScores.compliance = Math.max(5, baseScores.compliance - 2);
    else if (tokenMismatches > 0) baseScores.compliance = Math.max(6, baseScores.compliance - 1);

    // Adjust accessibility based on a11y violations
    const a11yViolations =
      visualQaData.findings?.filter(f => f.type === 'accessibility').length || 0;
    const criticalA11y =
      visualQaData.findings?.filter(f => f.type === 'accessibility' && f.severity === 'critical')
        .length || 0;
    if (criticalA11y > 0) baseScores.accessibility = 2;
    else if (a11yViolations > 5)
      baseScores.accessibility = Math.max(4, baseScores.accessibility - 3);
    else if (a11yViolations > 0)
      baseScores.accessibility = Math.max(5, baseScores.accessibility - 2);

    // Adjust responsive based on overflow issues
    const overflowIssues = visualQaData.findings?.filter(f => f.type === 'overflow').length || 0;
    const mobileOverflow =
      visualQaData.findings?.filter(f => f.type === 'overflow' && f.breakpoint === 'mobile')
        .length || 0;
    if (mobileOverflow > 0) baseScores.responsive = 2;
    else if (overflowIssues > 3) baseScores.responsive = Math.max(4, baseScores.responsive - 3);
    else if (overflowIssues > 0) baseScores.responsive = Math.max(5, baseScores.responsive - 2);

    // Visual regression
    const regressions =
      visualQaData.findings?.filter(f => f.type === 'visual-regression').length || 0;
    if (regressions > 0) baseScores.compliance = Math.max(baseScores.compliance - 1, 3);
  }

  return baseScores;
}

function generateActionItems(scores, visualQaData, criticalDefects) {
  const items = [];

  // Add action items for low-scoring dimensions
  for (const [dimension, score] of Object.entries(scores)) {
    if (score <= 5) {
      items.push({
        dimension,
        description: `Improve ${dimension} (currently ${score}/10)`,
        owner: getOwnerForDimension(dimension),
        due: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        verification: getVerificationForDimension(dimension),
        priority: score <= 3 ? 'critical' : score <= 5 ? 'high' : 'medium',
      });
    }
  }

  // Add action items for critical defects
  for (const defect of criticalDefects) {
    items.push({
      dimension: 'critical',
      description: `Fix critical defect: ${defect}`,
      owner: 'team',
      due: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      verification: 'Visual QA re-run',
      priority: 'critical',
    });
  }

  // Add QA-based items
  if (visualQaData) {
    const findings = visualQaData.findings || [];
    const highFindings = findings.filter(
      f => f.severity === 'high' && f.classification === 'defect'
    );
    for (const finding of highFindings.slice(0, 5)) {
      items.push({
        dimension: finding.type,
        description:
          finding.recommendation?.action ||
          `Fix ${finding.type}: ${finding.diagnosis?.probableCause}`,
        owner: 'developer',
        due: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        verification: 'Visual QA re-run',
        priority: 'high',
      });
    }
  }

  return items;
}

function getOwnerForDimension(dimension) {
  const owners = {
    identity: 'designer',
    hierarchy: 'designer',
    typography: 'designer',
    imagery: 'designer',
    compliance: 'developer',
    accessibility: 'developer',
    responsive: 'developer',
  };
  return owners[dimension] || 'team';
}

function getVerificationForDimension(dimension) {
  const verifications = {
    identity: 'Blur test, grayscale test, stakeholder review',
    hierarchy: 'Visual QA geometry + composition review',
    typography: 'Visual QA typography inspection',
    imagery: 'Asset manifest + license verification',
    compliance: 'Visual QA token compliance',
    accessibility: 'axe-core re-run',
    responsive: 'Visual QA responsive inspection',
  };
  return verifications[dimension] || 'Manual review';
}

function getDecisionReason(decision, weightedAverage, criticalDefects) {
  if (criticalDefects.length > 0) {
    return `Critical defects found: ${criticalDefects.join(', ')}`;
  }
  if (decision === 'pass') {
    return `Weighted average ${weightedAverage.toFixed(1)} exceeds pass threshold (8.0)`;
  }
  if (decision === 'conditional') {
    return `Weighted average ${weightedAverage.toFixed(1)} meets conditional threshold (7.0-7.9)`;
  }
  return `Weighted average ${weightedAverage.toFixed(1)} below block threshold (7.0)`;
}
