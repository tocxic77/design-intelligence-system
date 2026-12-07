/**
 * Design Intelligence Skill - Programmatic API
 *
 * Orchestrates the 5-phase design intelligence process
 */

import { readFileSync, writeFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/**
 * Phase definitions
 */
export const PHASES = [
  {
    number: 1,
    name: 'Direction',
    skill: 'art-direction',
    workflow: 'complete-art-direction',
    gate: 'Stakeholder sign-off + differentiation validated',
    duration: '4-8 hours',
    outputs: ['direction.md', 'tokens/project.dtcg.json'],
  },
  {
    number: 2,
    name: 'Tokens',
    skill: 'design-system-architect',
    workflow: 'build-all-tokens',
    gate: 'All validations pass',
    duration: '2-4 hours',
    outputs: [
      'Primitive tokens',
      'Semantic tokens',
      'Component tokens',
      '6 platform adapters',
      'version.json',
    ],
  },
  {
    number: 3,
    name: 'Components',
    skill: 'ui-ux-design',
    workflow: 'design-ia-and-flows',
    gate: 'Token coverage complete',
    duration: '4-8 hours',
    outputs: ['ia-map.md', 'user-flows.md', 'responsive-spec.md', 'interaction-specs.md'],
  },
  {
    number: 4,
    name: 'Implementation',
    skill: 'laravel-design-implementation',
    workflow: 'generate-all-components',
    gate: '4 validations pass',
    duration: '4-8 hours',
    outputs: ['Blade components', 'Tailwind configs', 'Assets', 'Validation reports'],
  },
  {
    number: 5,
    name: 'Critique',
    skill: 'visual-qa + design-critique-engine',
    workflow: 'full-inspection + run-critique',
    gate: 'Weighted avg ≥ 7.0, no critical defects',
    duration: '2-3 hours',
    outputs: [
      'visual-qa-report.json',
      'diagnosis-report.md',
      'critique-report.json',
      'regression-diffs',
    ],
  },
];

/**
 * Phase gate criteria
 */
export const PHASE_GATES = {
  1: {
    required: [
      'direction.md exists',
      'tokens/project.dtcg.json exists',
      'differentiation validated',
      'stakeholder sign-off documented',
    ],
    blocking: ['no direction.md', 'differentiation failed', 'no sign-off'],
  },
  2: {
    required: [
      'primitive tokens valid',
      'semantic tokens valid',
      'component tokens valid',
      'all 6 adapters valid',
      'cross-level refs resolve',
    ],
    blocking: ['validation errors', 'unresolved references', 'orphan tokens'],
  },
  3: {
    required: [
      'ia-map.md complete',
      'user-flows.md complete',
      'responsive-spec.md complete',
      'interaction-specs.md complete',
    ],
    blocking: ['missing sitemap', 'missing primary flows', 'missing breakpoints'],
  },
  4: {
    required: [
      'blade validation pass',
      'tailwind validation pass',
      'assets validation pass',
      'token compliance pass',
    ],
    blocking: ['hardcoded values', 'missing focus styles', 'missing labels', 'token mismatches'],
  },
  5: {
    required: [
      'visual-qa-report.json exists',
      'critique-report.json exists',
      'weighted avg ≥ 7.0',
      'no critical defects',
    ],
    blocking: [
      'weighted avg < 7.0',
      'critical defects',
      'visual QA critical findings',
      'WCAG failures',
    ],
  },
};

/**
 * Check if phase gate passes
 */
export function checkPhaseGate(phaseNumber, artifacts) {
  const gate = PHASE_GATES[phaseNumber];
  if (!gate) return { passed: false, reason: 'Invalid phase' };

  const failures = [];

  for (const blocking of gate.blocking) {
    // Check blocking conditions
    if (blocking === 'no direction.md' && !artifacts['direction.md']) {
      failures.push('Missing direction.md');
    }
    if (blocking === 'differentiation failed' && artifacts.differentiationFailed) {
      failures.push('Differentiation validation failed');
    }
    if (blocking === 'no sign-off' && !artifacts.signOff) {
      failures.push('No stakeholder sign-off');
    }
    if (blocking === 'validation errors' && artifacts.validationErrors) {
      failures.push('Token validation errors');
    }
    if (blocking === 'unresolved references' && artifacts.unresolvedRefs) {
      failures.push('Unresolved token references');
    }
    if (blocking === 'orphan tokens' && artifacts.orphanTokens) {
      failures.push('Orphan tokens detected');
    }
    if (blocking === 'missing sitemap' && !artifacts.sitemap) {
      failures.push('Missing sitemap');
    }
    if (blocking === 'missing primary flows' && !artifacts.primaryFlows) {
      failures.push('Missing primary flows');
    }
    if (blocking === 'missing breakpoints' && !artifacts.breakpoints) {
      failures.push('Missing responsive breakpoints');
    }
    if (blocking === 'hardcoded values' && artifacts.hardcodedValues) {
      failures.push('Hardcoded design values detected');
    }
    if (blocking === 'missing focus styles' && artifacts.missingFocusStyles) {
      failures.push('Missing focus styles');
    }
    if (blocking === 'missing labels' && artifacts.missingLabels) {
      failures.push('Missing form labels');
    }
    if (blocking === 'token mismatches' && artifacts.tokenMismatches) {
      failures.push('Token compliance mismatches');
    }
    if (blocking === 'weighted avg < 7.0' && artifacts.weightedAverage < 7.0) {
      failures.push(`Weighted average ${artifacts.weightedAverage} < 7.0`);
    }
    if (
      blocking === 'critical defects' &&
      artifacts.criticalDefects &&
      artifacts.criticalDefects.length > 0
    ) {
      failures.push(`${artifacts.criticalDefects.length} critical defects`);
    }
    if (blocking === 'visual QA critical findings' && artifacts.qaCriticalFindings) {
      failures.push(`${artifacts.qaCriticalFindings} Visual QA critical findings`);
    }
    if (blocking === 'WCAG failures' && artifacts.wcagFailures) {
      failures.push(`${artifacts.wcagFailures} WCAG AA failures`);
    }
  }

  return {
    passed: failures.length === 0,
    failures,
    gate: gate.required,
  };
}

/**
 * Calculate overall project progress
 */
export function calculateProgress(phaseStatuses) {
  const completed = phaseStatuses.filter(s => s.passed).length;
  const total = PHASES.length;
  const percentage = Math.round((completed / total) * 100);

  return {
    completed,
    total,
    percentage,
    currentPhase: phaseStatuses.findIndex(s => !s.passed) + 1 || total + 1,
  };
}

/**
 * Generate phase status report
 */
export function generatePhaseReport(project, phaseStatuses) {
  const progress = calculateProgress(phaseStatuses);

  return {
    project,
    timestamp: new Date().toISOString(),
    progress,
    phases: phaseStatuses.map((status, i) => ({
      phase: i + 1,
      name: PHASES[i].name,
      ...status,
    })),
    nextActions: phaseStatuses
      .map((status, i) =>
        status.passed
          ? null
          : {
              phase: i + 1,
              name: PHASES[i].name,
              missing: PHASE_GATES[i + 1].required.filter(
                r => !status.artifacts?.[r.toLowerCase().replace(/\s+/g, '-')]
              ),
            }
      )
      .filter(Boolean),
  };
}

/**
 * Parallelization hints
 */
export const PARALLELIZATION = {
  '2-3': 'Component tokens can start once semantic tokens stable',
  '4-early': 'Asset sourcing can start during Phase 1 (moments defined)',
  '4-token-ready': 'Implementation can begin after Phase 2 tokens ready (before Phase 3 complete)',
  'critique-milestones': [
    { after: 1, type: 'conceptual', name: 'Direction Critique' },
    { after: 3, type: 'conceptual+technical', name: 'Component/Token Critique' },
    { after: 4, type: 'full', name: 'Implementation Critique' },
    { after: 5, type: 'full', name: 'Release Critique' },
  ],
};

/**
 * Rollback strategy per phase
 */
export const ROLLBACK_STRATEGY = {
  1: 'Re-run art-direction workflows with adjusted inputs',
  2: 'Use migrate-tokens to revert or restore from backup',
  3: 'Re-generate from tokens (no token changes needed)',
  4: 'Re-generate components/assets from tokens',
  5: 'Fix issues and re-run critique (no rework of previous phases unless tokens change)',
};

export default {
  PHASES,
  PHASE_GATES,
  checkPhaseGate,
  calculateProgress,
  generatePhaseReport,
  PARALLELIZATION,
  ROLLBACK_STRATEGY,
};
