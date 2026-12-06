/**
 * Laravel Design Implementation Skill - Programmatic API
 * 
 * Blade components, Tailwind 3/4 integration, asset pipeline, validation
 */

import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const SKILL_ROOT = join(__dirname, '..');

/**
 * Detect Tailwind version from package.json
 */
export function detectTailwindVersion(projectPath) {
  const pkgPath = join(projectPath, 'package.json');
  if (!existsSync(pkgPath)) return '3';
  
  const pkg = JSON.parse(readFileSync(pkgPath, 'utf-8'));
  const version = pkg.devDependencies?.tailwindcss || pkg.dependencies?.tailwindcss || '';
  
  if (version.startsWith('4') || version.startsWith('^4')) {
    return '4';
  }
  return '3';
}

/**
 * Generate Blade component from token API
 */
export function generateBladeComponent(componentName, componentToken, semanticTokens) {
  const { root, variants, sizes, states, slots } = componentToken;
  
  // This would use a template engine in real implementation
  // Returning template structure for now
  return {
    name: componentName,
    props: generateProps(variants, sizes, states),
    classes: generateClasses(root, variants, sizes, states, semanticTokens),
    slots: slots
  };
}

/**
 * Generate @props declaration
 */
function generateProps(variants, sizes, states) {
  const variantNames = Object.keys(variants || {});
  const sizeNames = Object.keys(sizes || {});
  const stateNames = Object.keys(states || {});
  
  return [
    `@props([`,
    `    'variant' => '${variantNames[0] || 'default'}',`,
    `    'size' => '${sizeNames[0] || 'md'}',`,
    `    'class' => '',`,
    `    'disabled' => false,`,
    ...(stateNames.includes('loading') ? [`    'loading' => false,`] : []),
    `])`
  ].join('\n');
}

/**
 * Generate utility classes from tokens
 */
function generateClasses(root, variants, sizes, states, semanticTokens) {
  const classes = {};
  
  // Root classes
  if (root) {
    classes.root = tokenToUtilities(root, semanticTokens);
  }
  
  // Variant classes
  if (variants) {
    classes.variants = {};
    for (const [name, variant] of Object.entries(variants)) {
      classes.variants[name] = tokenToUtilities(variant, semanticTokens);
    }
  }
  
  // Size classes
  if (sizes) {
    classes.sizes = {};
    for (const [name, size] of Object.entries(sizes)) {
      classes.sizes[name] = tokenToUtilities(size, semanticTokens);
    }
  }
  
  // State classes
  if (states) {
    classes.states = {};
    for (const [name, state] of Object.entries(states)) {
      classes.states[name] = tokenToUtilities(state, semanticTokens);
    }
  }
  
  return classes;
}

/**
 * Convert token object to Tailwind utility classes
 */
function tokenToUtilities(tokenObj, semanticTokens) {
  const utilities = [];
  
  for (const [key, value] of Object.entries(tokenObj)) {
    const utility = mapTokenToUtility(key, value);
    if (utility) utilities.push(utility);
  }
  
  return utilities.join(' ');
}

/**
 * Map token key/value to Tailwind utility
 */
function mapTokenToUtility(key, value) {
  const mappings = {
    backgroundColor: (v) => `bg-${tokenRefToUtility(v)}`,
    color: (v) => `text-${tokenRefToUtility(v)}`,
    borderColor: (v) => `border-${tokenRefToUtility(v)}`,
    borderWidth: (v) => `border-${tokenRefToUtility(v)}`,
    borderRadius: (v) => `rounded-${tokenRefToUtility(v)}`,
    padding: (v) => `p-${tokenRefToUtility(v)}`,
    paddingX: (v) => `px-${tokenRefToUtility(v)}`,
    paddingY: (v) => `py-${tokenRefToUtility(v)}`,
    margin: (v) => `m-${tokenRefToUtility(v)}`,
    gap: (v) => `gap-${tokenRefToUtility(v)}`,
    fontSize: (v) => `text-${tokenRefToUtility(v)}`,
    fontWeight: (v) => `font-${tokenRefToUtility(v)}`,
    lineHeight: (v) => `leading-${tokenRefToUtility(v)}`,
    letterSpacing: (v) => `tracking-${tokenRefToUtility(v)}`,
    boxShadow: (v) => `shadow-${tokenRefToUtility(v)}`,
    opacity: (v) => `opacity-${Math.round(v * 100)}`,
    cursor: (v) => `cursor-${v}`,
    display: (v) => v,
    alignItems: (v) => `items-${v}`,
    justifyContent: (v) => `justify-${v}`,
    flexDirection: (v) => `flex-${v}`,
    transition: (v) => `transition-${tokenRefToUtility(v)}`,
    userSelect: (v) => `select-${v}`,
    overflow: (v) => `overflow-${v}`,
    width: (v) => `w-${tokenRefToUtility(v)}`,
    height: (v) => `h-${tokenRefToUtility(v)}`,
    objectFit: (v) => `object-${v}`
  };
  
  const mapper = mappings[key];
  if (mapper) return mapper(value);
  return null;
}

/**
 * Convert token reference to utility suffix
 */
function tokenRefToUtility(ref) {
  if (!ref || typeof ref !== 'string') return ref;
  
  // {color.semantic.accent.primary} → accent-primary
  // {spacing.semantic.component.md} → comp-md
  // var(--color-accent-primary) → accent-primary
  return ref
    .replace('{color.semantic.', '')
    .replace('{color.', '')
    .replace('{spacing.semantic.', '')
    .replace('{spacing.', '')
    .replace('{border.semantic.', '')
    .replace('{border.', '')
    .replace('{shadow.semantic.', '')
    .replace('{shadow.', '')
    .replace('{typography.semantic.', '')
    .replace('{typography.', '')
    .replace('{motion.semantic.', '')
    .replace('{motion.', '')
    .replace('{zIndex.semantic.', '')
    .replace('{zIndex.', '')
    .replace('{maxWidth.semantic.', '')
    .replace('{maxWidth.', '')
    .replace('var(--', '')
    .replace('}', '')
    .replace('--', '-')
    .replace(/\./g, '-');
}

/**
 * Validate Blade component
 */
export function validateBladeComponent(content, filePath) {
  const errors = [];
  const warnings = [];
  
  // Check for hardcoded colors
  const hardcodedColors = content.match(/(bg|text|border|ring|fill|stroke)-(red|blue|green|yellow|purple|pink|indigo|cyan|teal|orange|amber|lime|emerald|rose|fuchsia|violet|sky|slate|zinc|neutral|stone|gray|white|black)-\d+/g);
  if (hardcodedColors) {
    errors.push({ rule: 'no-hardcoded-colors', matches: hardcodedColors });
  }
  
  // Check for hardcoded spacing
  const hardcodedSpacing = content.match(/\b(p|m|gap|space-x|space-y|inset)-(\d+(\.\d+)?)\b/g);
  if (hardcodedSpacing) {
    errors.push({ rule: 'no-hardcoded-spacing', matches: hardcodedSpacing });
  }
  
  // Check for hardcoded radius
  const hardcodedRadius = content.match(/\brounded-(none|sm|md|lg|xl|2xl|3xl|full)\b/g);
  if (hardcodedRadius) {
    errors.push({ rule: 'no-hardcoded-radius', matches: hardcodedRadius });
  }
  
  // Check for hardcoded shadows
  const hardcodedShadow = content.match(/\bshadow-(sm|md|lg|xl|2xl|inner|none)\b/g);
  if (hardcodedShadow) {
    errors.push({ rule: 'no-hardcoded-shadow', matches: hardcodedShadow });
  }
  
  // Check for hardcoded font sizes
  const hardcodedFontSize = content.match(/\btext-(xs|sm|base|lg|xl|2xl|3xl|4xl|5xl|6xl|7xl|8xl|9xl)\b/g);
  if (hardcodedFontSize) {
    errors.push({ rule: 'no-hardcoded-font-size', matches: hardcodedFontSize });
  }
  
  // Check for @props with defaults
  const propsMatch = content.match(/@props\s*\(\s*\[([\s\S]*?)\]\s*\)/);
  if (!propsMatch) {
    errors.push({ rule: 'missing-props', message: 'Missing @props declaration' });
  } else {
    const props = propsMatch[1];
    if (!/=>/.test(props)) {
      warnings.push({ rule: 'props-no-defaults', message: 'Props should have defaults' });
    }
  }
  
  // Check interactive elements have focus styles
  const interactiveElements = content.match(/<(button|a|input|select|textarea|\[role="button"\])/g);
  if (interactiveElements) {
    const hasFocus = /focus:|focus-visible:/.test(content);
    if (!hasFocus) {
      errors.push({ rule: 'missing-focus-styles', message: 'Interactive elements must have focus styles' });
    }
  }
  
  // Check form inputs have labels
  const inputs = content.match(/<(input|select|textarea)/g);
  if (inputs) {
    const hasLabel = /<label|aria-label|aria-labelledby/.test(content);
    if (!hasLabel) {
      errors.push({ rule: 'input-missing-label', message: 'Form inputs must have associated labels' });
    }
  }
  
  // Check images have alt
  const images = content.match(/<img/g);
  if (images) {
    const hasAlt = /alt=/.test(content);
    if (!hasAlt) {
      errors.push({ rule: 'image-missing-alt', message: 'Images must have alt attribute' });
    }
  }
  
  return { errors, warnings };
}

export default {
  detectTailwindVersion,
  generateBladeComponent,
  validateBladeComponent,
  tokenToUtilities: generateClasses
};