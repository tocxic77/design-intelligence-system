/**
 * Visual QA Toolkit - Main Entry Point
 * Exports all public APIs
 */

export { inspect } from './inspect.js';
export { regress } from './regress.js';
export { diagnose } from './diagnose.js';
export { runFixtures } from './fixtures.js';
export { generateReport } from './report.js';

export const BREAKPOINTS = {
  mobile: { width: 375, height: 667, name: 'Mobile' },
  tablet: { width: 768, height: 1024, name: 'Tablet' },
  desktop: { width: 1280, height: 720, name: 'Desktop' },
  wide: { width: 1536, height: 864, name: 'Wide' },
};

export const BROWSERS = ['chromium', 'firefox', 'webkit'];

export const INSPECTION_CAPABILITIES = [
  'computed-styles',
  'geometry',
  'dom-structure',
  'typography',
  'box-model',
  'positioning',
  'scroll-dimensions',
  'overflow',
  'off-viewport',
  'overlaps',
  'responsive',
  'accessibility',
  'visual-regression',
];

export const SEVERITY = {
  CRITICAL: 'critical',
  HIGH: 'high',
  MEDIUM: 'medium',
  LOW: 'low',
};

export const CLASSIFICATION = {
  DEFECT: 'defect',
  INTENTIONAL: 'intentional',
  WARNING: 'warning',
};
