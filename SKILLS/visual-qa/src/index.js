/**
 * Visual QA Skill - Programmatic API
 *
 * 13 inspection capabilities, regression testing, fixture validation
 */

import { readFileSync, writeFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/**
 * 13 Inspection Capabilities
 */
export const INSPECTION_CAPABILITIES = [
  { id: 'computed-styles', name: 'Computed Styles', category: 'token-compliance', weight: 1.0 },
  { id: 'geometry', name: 'Geometry', category: 'layout', weight: 1.0 },
  { id: 'dom-structure', name: 'DOM Structure', category: 'semantics', weight: 1.0 },
  { id: 'typography', name: 'Typography', category: 'token-compliance', weight: 1.0 },
  { id: 'box-model', name: 'Box Model', category: 'token-compliance', weight: 1.0 },
  { id: 'positioning', name: 'Positioning', category: 'layout', weight: 1.0 },
  { id: 'scroll-dimensions', name: 'Scroll Dimensions', category: 'layout', weight: 0.5 },
  { id: 'overflow', name: 'Overflow', category: 'layout', weight: 1.0 },
  { id: 'off-viewport', name: 'Off-Viewport', category: 'layout', weight: 1.0 },
  { id: 'overlaps', name: 'Overlaps', category: 'layout', weight: 1.0 },
  { id: 'responsive', name: 'Responsive', category: 'responsive', weight: 1.5 },
  { id: 'accessibility', name: 'Accessibility', category: 'a11y', weight: 2.0 },
  { id: 'visual-regression', name: 'Visual Regression', category: 'regression', weight: 1.0 },
];

/**
 * Browser × Breakpoint configurations
 */
export const BROWSER_BREAKPOINTS = {
  chromium: { mobile: 375, tablet: 768, desktop: 1280, wide: 1536 },
  firefox: { mobile: 375, tablet: 768, desktop: 1280, wide: 1536 },
  webkit: { mobile: 375, tablet: 768, desktop: 1280, wide: 1536 },
};

/**
 * Special mode configurations
 */
export const SPECIAL_MODES = [
  { name: 'reduced-motion', context: { reducedMotion: 'reduce' } },
  { name: 'high-contrast', context: { forcedColors: 'active' } },
  { name: 'dark', context: { colorScheme: 'dark' } },
];

/**
 * Regression thresholds per context
 */
export const REGRESSION_THRESHOLDS = {
  component: 0.05, // 0.05%
  page: 0.1, // 0.1%
  crossBrowser: 0.2, // 0.2%
};

/**
 * Classify finding
 */
export function classifyFinding(finding) {
  const { type, severity, evidence, tokenGap } = finding;

  // Critical defects
  if (severity === 'critical') return { classification: 'defect', severity: 'critical' };

  // Token mismatches
  if (type === 'token-mismatch') {
    if (severity === 'high') return { classification: 'defect', severity: 'high' };
    return { classification: 'defect', severity: 'medium' };
  }

  // Accessibility violations
  if (type === 'accessibility') {
    if (evidence.impact === 'critical' || evidence.impact === 'serious') {
      return { classification: 'defect', severity: 'high' };
    }
    return { classification: 'defect', severity: 'medium' };
  }

  // Overflow on mobile = critical
  if (type === 'overflow' && evidence.viewport === 'mobile') {
    return { classification: 'defect', severity: 'critical' };
  }

  // Default classification
  return { classification: 'defect', severity: severity || 'medium' };
}

/**
 * Generate diagnosis for finding
 */
export function generateDiagnosis(finding, tokens) {
  const { type, element, evidence } = finding;

  const diagnoses = {
    'token-mismatch': {
      probableCause: `Element uses hardcoded value instead of semantic token`,
      rootCause: `Component template or style not updated to use token API`,
      tokenGap: tokenGap || 'Unknown token reference',
    },
    overflow: {
      probableCause: `Element width exceeds viewport`,
      rootCause: `Missing max-width constraint or responsive breakpoint handling`,
      tokenGap: 'maxWidth.semantic or spacing.semantic.layout.gutter',
    },
    accessibility: {
      probableCause: evidence.description || 'Accessibility violation',
      rootCause: 'Component missing required ARIA, contrast, or keyboard support',
      tokenGap: 'color.semantic (contrast), motion.semantic (reduced-motion)',
    },
    overlaps: {
      probableCause: 'Elements occupy same space with conflicting z-index',
      rootCause: 'zIndex.semantic not applied or stacking context issue',
      tokenGap: 'zIndex.semantic',
    },
    'off-viewport': {
      probableCause: 'Element positioned outside viewport bounds',
      rootCause: 'Fixed/sticky positioning without viewport constraints',
      tokenGap: 'positioning tokens, zIndex.semantic',
    },
  };

  return (
    diagnoses[type] || {
      probableCause: 'Unknown',
      rootCause: 'Unknown',
      tokenGap: 'Unknown',
    }
  );
}

/**
 * Generate recommendation for finding
 */
export function generateRecommendation(finding, tokens) {
  const { type, element, diagnosis } = finding;

  const recommendations = {
    'token-mismatch': {
      action: `Replace hardcoded value with semantic token utility`,
      tokens: [diagnosis.tokenGap],
      effort: 'low',
    },
    overflow: {
      action: `Add max-width constraint using semantic token`,
      tokens: ['maxWidth.semantic.standard', 'spacing.semantic.layout.gutter'],
      effort: 'low',
    },
    accessibility: {
      action: `Fix accessibility violation per WCAG AA`,
      tokens: diagnosis.tokenGap ? [diagnosis.tokenGap] : ['color.semantic', 'motion.semantic'],
      effort: 'medium',
    },
    overlaps: {
      action: `Apply correct z-index semantic token`,
      tokens: ['zIndex.semantic'],
      effort: 'low',
    },
    'off-viewport': {
      action: `Constrain positioning to viewport`,
      tokens: ['zIndex.semantic', 'spacing.semantic.layout'],
      effort: 'medium',
    },
  };

  return (
    recommendations[type] || {
      action: 'Investigate and fix',
      tokens: [],
      effort: 'medium',
    }
  );
}

/**
 * Calculate confidence score
 */
export function calculateConfidence(finding) {
  const { type, evidence } = finding;

  // High confidence for direct token mismatches
  if (type === 'token-mismatch' && evidence.computedValue && evidence.tokenValue) {
    return 0.95;
  }

  // High confidence for accessibility violations
  if (type === 'accessibility' && evidence.rule) {
    return 0.9;
  }

  // High confidence for overflow with measurements
  if (type === 'overflow' && evidence.elementWidth && evidence.viewportWidth) {
    return 0.95;
  }

  // Medium confidence for layout issues
  if (['overlaps', 'off-viewport', 'positioning'].includes(type)) {
    return 0.75;
  }

  // Lower confidence for visual regression
  if (type === 'visual-regression') {
    return evidence.diffPercent > 1 ? 0.9 : 0.6;
  }

  return 0.5;
}

/**
 * Generate inspection report
 */
export function generateInspectionReport(input) {
  const { project, url, findings, summary, timestamp } = input;

  return {
    project,
    url,
    timestamp,
    browsers: Object.keys(BROWSER_BREAKPOINTS),
    breakpoints: ['mobile', 'tablet', 'desktop', 'wide'],
    summary: {
      total: findings.length,
      critical: findings.filter(f => f.severity === 'critical').length,
      high: findings.filter(f => f.severity === 'high').length,
      medium: findings.filter(f => f.severity === 'medium').length,
      low: findings.filter(f => f.severity === 'low').length,
      intentional: findings.filter(f => f.classification === 'intentional').length,
      warnings: findings.filter(f => f.classification === 'warning').length,
    },
    findings: findings.map(f => ({
      ...f,
      confidence: f.confidence || calculateConfidence(f),
      diagnosis: f.diagnosis || generateDiagnosis(f),
      recommendation: f.recommendation || generateRecommendation(f),
    })),
  };
}

/**
 * Check acceptance gates
 */
export function checkGates(report, level = 'component') {
  const { summary, findings } = report;
  const gates = { passed: true, failures: [] };

  if (level === 'component') {
    if (summary.critical > 0) {
      gates.passed = false;
      gates.failures.push(`${summary.critical} critical findings`);
    }
    if (summary.high > 0) {
      gates.passed = false;
      gates.failures.push(`${summary.high} high findings`);
    }
    const tokenMismatches = findings.filter(f => f.type === 'token-mismatch');
    if (tokenMismatches.length > 0) {
      gates.passed = false;
      gates.failures.push(`${tokenMismatches.length} token mismatches`);
    }
    const a11yCritical = findings.filter(
      f => f.type === 'accessibility' && ['critical', 'serious'].includes(f.evidence?.impact)
    );
    if (a11yCritical.length > 0) {
      gates.passed = false;
      gates.failures.push(`${a11yCritical.length} critical accessibility violations`);
    }
  }

  if (level === 'page') {
    if (summary.critical > 0) {
      gates.passed = false;
      gates.failures.push(`${summary.critical} critical findings`);
    }
    if (summary.high > 2) {
      gates.passed = false;
      gates.failures.push(`${summary.high} high findings (max 2 with waivers)`);
    }
    // Check all breakpoints tested
    const breakpointsTested = new Set(findings.flatMap(f => f.evidence?.breakpoints || []));
    if (breakpointsTested.size < 4) {
      gates.passed = false;
      gates.failures.push(`Not all 4 breakpoints tested`);
    }
  }

  return gates;
}

export default {
  INSPECTION_CAPABILITIES,
  BROWSER_BREAKPOINTS,
  SPECIAL_MODES,
  REGRESSION_THRESHOLDS,
  classifyFinding,
  generateDiagnosis,
  generateRecommendation,
  calculateConfidence,
  generateInspectionReport,
  checkGates,
};
