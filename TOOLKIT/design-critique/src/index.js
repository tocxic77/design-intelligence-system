/**
 * Design Critique Engine - Main Entry Point
 * Weighted rubric, technical audit, facilitated sessions
 */

export { runCritique } from './critique.js';
export { runAudit } from './audit.js';
export {
  calculateScore,
  determineDecision,
  checkCriticalDefects,
  generateCritiqueReport,
  parseVisualQaForCritique,
} from './score.js';

export const DIMENSIONS = {
  conceptual: [
    { id: 'identity', name: 'Identity & Differentiation', weight: 1.0 },
    { id: 'hierarchy', name: 'Visual Hierarchy & Composition', weight: 1.0 },
    { id: 'typography', name: 'Typography & Readability', weight: 1.0 },
    { id: 'imagery', name: 'Imagery & Asset Quality', weight: 0.5 },
  ],
  technical: [
    { id: 'compliance', name: 'Component & Token Compliance', weight: 1.5 },
    { id: 'accessibility', name: 'Accessibility & Inclusive Design', weight: 2.0 },
    { id: 'responsive', name: 'Responsive & Cross-Device', weight: 1.0 },
  ],
};

export const TOTAL_WEIGHT = 8.0;

export const SCORE_LABELS = {
  10: 'Exemplary',
  9: 'Excellent',
  8: 'Strong',
  7: 'Good',
  6: 'Adequate',
  5: 'Below Bar',
  4: 'Poor',
  3: 'Critical Defect',
  2: 'Fundamental Flaw',
  1: 'Unacceptable',
};

export const CRITICAL_DEFECT_THRESHOLDS = {
  maxDimensionScore: 3,
  visualQaCritical: true,
  wcagContrastFailure: true,
  keyboardTrap: true,
  missingFocusIndicator: true,
  mobileHorizontalOverflow: true,
  hardcodedTokensInProduction: true,
};

export const DECISION_THRESHOLDS = {
  pass: 8.0,
  conditional: 7.0,
  block: 0,
};
