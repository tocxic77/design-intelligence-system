#!/usr/bin/env node
/**
 * Test Rubric Script
 * Tests design critique rubric calculations and logic
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import chalk from 'chalk';
import { calculateScore, determineDecision, checkCriticalDefects } from '../src/score.js';
import { runAudit } from '../src/audit.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..', '..', '..');

async function runTests() {
  console.log(chalk.bold('\n🧪 Testing Design Critique Rubric...\n'));

  const results = {
    passed: 0,
    failed: 0,
    tests: [],
  };

  function addTest(name, passed, details = '') {
    results.tests.push({ name, passed, details });
    if (passed) {
      results.passed++;
      console.log(chalk.green(`  ✅ ${name}`));
    } else {
      results.failed++;
      console.log(chalk.red(`  ❌ ${name}`));
      if (details) console.log(chalk.gray(`     ${details}`));
    }
  }

  // Test 1: Verify score module exports
  try {
    const scorePath = path.join(ROOT, 'TOOLKIT', 'design-critique', 'src', 'score.js');
    const indexPath = path.join(ROOT, 'TOOLKIT', 'design-critique', 'src', 'index.js');
    if (fs.existsSync(scorePath) && fs.existsSync(indexPath)) {
      const scoreContent = fs.readFileSync(scorePath, 'utf-8');
      const indexContent = fs.readFileSync(indexPath, 'utf-8');
      const hasCalculateScore = scoreContent.includes('export function calculateScore');
      const hasDetermineDecision = scoreContent.includes('export function determineDecision');
      const hasCheckCriticalDefects = scoreContent.includes('export function checkCriticalDefects');
      const hasWeights =
        indexContent.includes('weight: 1.0') &&
        indexContent.includes('weight: 1.5') &&
        indexContent.includes('weight: 2.0');
      const hasTotalWeight = indexContent.includes('TOTAL_WEIGHT') && indexContent.includes('8.0');
      addTest(
        'score.js exports all functions with correct weights',
        hasCalculateScore &&
          hasDetermineDecision &&
          hasCheckCriticalDefects &&
          hasWeights &&
          hasTotalWeight
      );
    } else {
      addTest('score.js module exists', false, 'File not found');
    }
  } catch (e) {
    addTest('score.js module', false, e.message);
  }

  // Test 2: Test calculateScore function
  try {
    const scores = {
      identity: 8,
      hierarchy: 7,
      typography: 9,
      imagery: 7,
      compliance: 6,
      accessibility: 8,
      responsive: 7,
    };

    const result = calculateScore(scores);

    // Manual calculation:
    // Conceptual: (8*1.0 + 7*1.0 + 9*1.0 + 7*0.5) = 27.5
    // Technical: (6*1.5 + 8*2.0 + 7*1.0) = 32.0
    // Total weighted sum: 59.5
    // Weighted average: 59.5 / 8.0 = 7.4375 -> rounded to 7.4 (1 decimal)

    const expectedWeightedAverage = 7.4; // Rounded to 1 decimal place as per implementation
    const tolerance = 0.01;
    const passed = Math.abs(result.weightedAverage - expectedWeightedAverage) < tolerance;

    addTest(
      'calculateScore computes correct weighted average',
      passed,
      `Expected ${expectedWeightedAverage}, got ${result.weightedAverage}`
    );
  } catch (e) {
    addTest('calculateScore function', false, e.message);
  }

  // Test 3: Test critical defect detection
  try {
    const scoresWithCritical = {
      identity: 3,
      hierarchy: 7,
      typography: 7,
      imagery: 7,
      compliance: 7,
      accessibility: 7,
      responsive: 7,
    };

    const criticalDefects = checkCriticalDefects(scoresWithCritical, null);
    const hasCritical =
      criticalDefects.length > 0 && criticalDefects.some(d => d.includes('Identity'));
    addTest(
      'checkCriticalDefects detects score ≤ 3',
      hasCritical,
      `Defects found: ${criticalDefects.length}`
    );
  } catch (e) {
    addTest('checkCriticalDefects function', false, e.message);
  }

  // Test 4: Test critical defect from Visual QA
  try {
    const mockQAReport = {
      findings: [
        {
          severity: 'critical',
          classification: 'defect',
          type: 'accessibility',
          evidence: { rule: 'contrast' },
        },
        {
          severity: 'high',
          classification: 'defect',
          type: 'overflow',
          evidence: { rule: 'overflow' },
        },
      ],
    };

    const scoresGood = {
      identity: 8,
      hierarchy: 8,
      typography: 8,
      imagery: 8,
      compliance: 8,
      accessibility: 8,
      responsive: 8,
    };

    const criticalDefects = checkCriticalDefects(scoresGood, mockQAReport);
    const hasCritical =
      criticalDefects.length > 0 && criticalDefects.some(d => d.includes('Visual QA'));
    addTest(
      'checkCriticalDefects detects Visual QA critical findings',
      hasCritical,
      `Defects found: ${criticalDefects.length}: ${criticalDefects.join(', ')}`
    );
  } catch (e) {
    addTest('checkCriticalDefects with QA report', false, e.message);
  }

  // Test 5: Test decision thresholds
  try {
    // Test Pass (≥ 8.0)
    let decision = determineDecision(8.5, []);
    addTest('determineDecision: Pass (≥ 8.0)', decision === 'pass', `Got: ${decision}`);

    // Test Conditional Pass (7.0 - 7.9)
    decision = determineDecision(7.5, []);
    addTest(
      'determineDecision: Conditional Pass (7.0-7.9)',
      decision === 'conditional',
      `Got: ${decision}`
    );

    // Test Block (< 7.0)
    decision = determineDecision(6.5, []);
    addTest('determineDecision: Block (< 7.0)', decision === 'block', `Got: ${decision}`);

    // Test Block with critical defect
    decision = determineDecision(8.5, ['Critical defect found']);
    addTest(
      'determineDecision: Block with critical defect',
      decision === 'block',
      `Got: ${decision}`
    );
  } catch (e) {
    addTest('determineDecision function', false, e.message);
  }

  // Test 6: Verify audit module
  try {
    const auditPath = path.join(ROOT, 'TOOLKIT', 'design-critique', 'src', 'audit.js');
    if (fs.existsSync(auditPath)) {
      const content = fs.readFileSync(auditPath, 'utf-8');
      const hasExport = content.includes('export async function runAudit');
      const hasQA = content.includes('qaReport') || content.includes('visual-qa');
      const hasTokenCheck = content.includes('token') || content.includes('compliance');
      const hasA11yCheck = content.includes('accessibility') || content.includes('a11y');
      addTest(
        'runAudit module with QA/token/a11y checks',
        hasExport && hasQA && hasTokenCheck && hasA11yCheck
      );
    } else {
      addTest('audit.js module exists', false, 'File not found');
    }
  } catch (e) {
    addTest('runAudit module', false, e.message);
  }

  // Test 7: Verify critique session module
  try {
    const critiquePath = path.join(ROOT, 'TOOLKIT', 'design-critique', 'src', 'critique.js');
    if (fs.existsSync(critiquePath)) {
      const content = fs.readFileSync(critiquePath, 'utf-8');
      const hasExport = content.includes('export async function runCritique');
      const hasSimulate = content.includes('simulateCritiqueSession');
      const hasScoreCalc = content.includes('calculateScore');
      const hasReport =
        content.includes('generateCritiqueReport') || content.includes('critique-report');
      addTest(
        'runCritique module with session simulation',
        hasExport && hasSimulate && hasScoreCalc && hasReport
      );
    } else {
      addTest('critique.js module exists', false, 'File not found');
    }
  } catch (e) {
    addTest('runCritique module', false, e.message);
  }

  // Test 8: Functional test - import and run score calculation
  try {
    const scoreModule = await import('../src/score.js');
    const hasCalculate = typeof scoreModule.calculateScore === 'function';
    const hasDetermine = typeof scoreModule.determineDecision === 'function';
    const hasCheck = typeof scoreModule.checkCriticalDefects === 'function';
    addTest('All score functions importable', hasCalculate && hasDetermine && hasCheck);
  } catch (e) {
    addTest('Score functions importable', false, e.message);
  }

  // Test 9: Functional test - audit importable
  try {
    const auditModule = await import('../src/audit.js');
    const hasRunAudit = typeof auditModule.runAudit === 'function';
    addTest('runAudit function importable', hasRunAudit);
  } catch (e) {
    addTest('runAudit importable', false, e.message);
  }

  // Test 10: Functional test - critique importable
  try {
    const critiqueModule = await import('../src/critique.js');
    const hasRunCritique = typeof critiqueModule.runCritique === 'function';
    addTest('runCritique function importable', hasRunCritique);
  } catch (e) {
    addTest('runCritique importable', false, e.message);
  }

  // Summary
  console.log(
    chalk.bold(`\n📊 Test Results: ${results.passed} passed, ${results.failed} failed\n`)
  );

  if (results.failed > 0) {
    console.log(chalk.red('\nFailed tests:'));
    for (const test of results.tests) {
      if (!test.passed) {
        console.log(chalk.red(`  - ${test.name}`));
        if (test.details) console.log(chalk.gray(`    ${test.details}`));
      }
    }
    process.exit(1);
  }

  console.log(chalk.green('\n✅ All rubric tests passed!\n'));
}

runTests().catch(err => {
  console.error(chalk.red('Test runner failed:'), err);
  process.exit(1);
});
