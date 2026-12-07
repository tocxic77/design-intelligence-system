/**
 * Design Tokens Toolkit - Main Entry Point
 * Style Dictionary v4 + DTCG, multi-platform output
 */

export { buildAllTokens } from './build.js';
export { generateAdapters } from './adapters.js';
export { validateTokens } from './validate.js';
export { migrateTokens } from './migrate.js';

export const TOKEN_LEVELS = ['primitive', 'semantic', 'component'];
export const PLATFORMS = ['css', 'tailwind-v3', 'tailwind-v4', 'js', 'json', 'scss'];

export const PRIMITIVE_CATEGORIES = [
  'color',
  'typography',
  'spacing',
  'border',
  'shadow',
  'motion',
  'breakpoint',
  'zIndex',
];

export const SEMANTIC_CATEGORIES = [
  'color',
  'spacing',
  'border',
  'shadow',
  'typography',
  'motion',
  'breakpoint',
  'zIndex',
  'maxWidth',
];

export const COMPONENT_CATEGORIES = [
  'button',
  'input',
  'badge',
  'avatar',
  'card',
  'container',
  'grid',
  'stack',
  'navigation',
  'modal',
  'toast',
  'data-table',
  'form-field',
  'select',
  'checkbox',
  'radio',
  'textarea',
];

export const NEUTRAL_RAMPS = ['graphite', 'slate', 'zinc', 'neutral', 'stone'];
export const ACCENT_HUES = [
  'red',
  'orange',
  'amber',
  'yellow',
  'lime',
  'green',
  'emerald',
  'teal',
  'cyan',
  'sky',
  'blue',
  'indigo',
  'violet',
  'purple',
  'fuchsia',
  'pink',
  'rose',
];
