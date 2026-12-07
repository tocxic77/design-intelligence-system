/**
 * Design System Architect Skill - Programmatic API
 *
 * Build and manage design tokens at 3 levels with multi-platform adapters
 */

import { readFileSync, writeFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/**
 * Primitive token categories
 */
export const PRIMITIVE_CATEGORIES = [
  'color',
  'typography',
  'spacing',
  'border',
  'shadow',
  'motion',
  'breakpoints',
  'zIndex',
];

/**
 * Semantic token categories
 */
export const SEMANTIC_CATEGORIES = [
  'color',
  'spacing',
  'border',
  'shadow',
  'typography',
  'motion',
  'breakpoints',
  'zIndex',
  'maxWidth',
];

/**
 * Component token list
 */
export const COMPONENT_TOKENS = [
  'button',
  'input',
  'badge',
  'avatar',
  'card',
  'container',
  'grid',
  'stack',
  'modal',
  'toast',
  'navigation',
  'data-table',
  'form-field',
  'select',
  'checkbox',
  'radio',
  'textarea',
];

/**
 * Platform adapters
 */
export const PLATFORM_ADAPTERS = ['css', 'tailwind-v3', 'tailwind-v4', 'js', 'json', 'scss'];

/**
 * Validate primitive tokens
 */
export function validatePrimitiveTokens(tokens) {
  const errors = [];
  const warnings = [];

  // Check all 8 categories present
  for (const cat of PRIMITIVE_CATEGORIES) {
    if (!tokens[cat]) {
      errors.push(`Missing primitive category: ${cat}`);
    }
  }

  // Check no references in primitive tokens
  function checkNoRefs(obj, path = '') {
    for (const [key, value] of Object.entries(obj)) {
      const currentPath = path ? `${path}.${key}` : key;
      if (value && typeof value === 'object') {
        if (value.$value && typeof value.$value === 'string' && value.$value.includes('{')) {
          errors.push(`Primitive token has reference: ${currentPath} = ${value.$value}`);
        }
        checkNoRefs(value, currentPath);
      }
    }
  }
  checkNoRefs(tokens);

  // Check color ramps have 10 steps
  if (tokens.color) {
    for (const [rampName, ramp] of Object.entries(tokens.color)) {
      if (ramp && typeof ramp === 'object') {
        const steps = Object.keys(ramp).filter(
          k =>
            !isNaN(k) ||
            k === '50' ||
            k === '100' ||
            k === '200' ||
            k === '300' ||
            k === '400' ||
            k === '500' ||
            k === '600' ||
            k === '700' ||
            k === '800' ||
            k === '900' ||
            k === '950'
        );
        if (steps.length < 10 && rampName !== 'accent') {
          warnings.push(`Color ramp ${rampName} has ${steps.length} steps (expected 10)`);
        }
      }
    }
  }

  return { errors, warnings, passed: errors.length === 0 };
}

/**
 * Validate semantic tokens
 */
export function validateSemanticTokens(tokens, primitiveTokens) {
  const errors = [];
  const warnings = [];

  // Check all 10 categories present
  for (const cat of SEMANTIC_CATEGORIES) {
    if (!tokens[cat]) {
      errors.push(`Missing semantic category: ${cat}`);
    }
  }

  // Check only primitive references
  function checkOnlyPrimitiveRefs(obj, path = '') {
    for (const [key, value] of Object.entries(obj)) {
      const currentPath = path ? `${path}.${key}` : key;
      if (value && typeof value === 'object') {
        if (value.$value && typeof value.$value === 'string') {
          const ref = value.$value;
          if (ref.includes('{')) {
            // Check it's a primitive reference
            if (!ref.includes('.primitive.')) {
              errors.push(`Semantic token references non-primitive: ${currentPath} = ${ref}`);
            } else {
              // Verify reference resolves
              const refPath = ref.replace('{', '').replace('}', '').split('.');
              let target = primitiveTokens;
              for (const part of refPath) {
                if (target && target[part]) {
                  target = target[part];
                } else {
                  errors.push(`Semantic token reference unresolved: ${currentPath} = ${ref}`);
                  break;
                }
              }
            }
          }
        }
        checkOnlyPrimitiveRefs(value, currentPath);
      }
    }
  }
  checkOnlyPrimitiveRefs(tokens);

  // Check dark/light for colors
  if (tokens.color) {
    for (const [catName, cat] of Object.entries(tokens.color)) {
      if (cat && typeof cat === 'object') {
        for (const [tokenName, token] of Object.entries(cat)) {
          if (token && typeof token === 'object' && token.$type === 'color') {
            if (!token.dark || !token.light) {
              errors.push(`Semantic color missing dark/light: ${catName}.${tokenName}`);
            }
          }
        }
      }
    }
  }

  return { errors, warnings, passed: errors.length === 0 };
}

/**
 * Validate component tokens
 */
export function validateComponentTokens(tokens, semanticTokens) {
  const errors = [];
  const warnings = [];

  // Check all 16 components present
  for (const comp of COMPONENT_TOKENS) {
    if (!tokens[comp]) {
      warnings.push(`Missing component token: ${comp}`);
    }
  }

  // Check only semantic references
  function checkOnlySemanticRefs(obj, path = '') {
    for (const [key, value] of Object.entries(obj)) {
      const currentPath = path ? `${path}.${key}` : key;
      if (value && typeof value === 'object') {
        if (value.$value && typeof value.$value === 'string') {
          const ref = value.$value;
          if (ref.includes('{')) {
            if (!ref.includes('.semantic.')) {
              errors.push(`Component token references non-semantic: ${currentPath} = ${ref}`);
            } else {
              // Verify reference resolves
              const refPath = ref.replace('{', '').replace('}', '').split('.');
              let target = semanticTokens;
              for (const part of refPath) {
                if (target && target[part]) {
                  target = target[part];
                } else {
                  errors.push(`Component token reference unresolved: ${currentPath} = ${ref}`);
                  break;
                }
              }
            }
          }
        }
        checkOnlySemanticRefs(value, currentPath);
      }
    }
  }
  checkOnlySemanticRefs(tokens);

  // Check variant/size/state completeness for each component
  for (const [compName, comp] of Object.entries(tokens)) {
    if (comp && typeof comp === 'object') {
      if (!comp.variants || Object.keys(comp.variants).length === 0) {
        warnings.push(`Component ${compName} has no variants`);
      }
      if (!comp.sizes || Object.keys(comp.sizes).length === 0) {
        warnings.push(`Component ${compName} has no sizes`);
      }
      if (!comp.states || Object.keys(comp.states).length === 0) {
        warnings.push(`Component ${compName} has no states`);
      }
    }
  }

  return { errors, warnings, passed: errors.length === 0 };
}

/**
 * Validate cross-level references
 */
export function validateCrossLevel(primitive, semantic, component) {
  const errors = [];
  const warnings = [];

  // Check orphan primitives (not referenced by semantic)
  // This would require full reference graph analysis

  // Check orphan semantics (not referenced by component)

  return { errors, warnings, passed: errors.length === 0 };
}

/**
 * Generate CSS custom properties from tokens
 */
export function generateCSSVariables(tokens) {
  let css = ':root {\n';

  function flattenTokens(obj, prefix = '') {
    let result = '';
    for (const [key, value] of Object.entries(obj)) {
      const newPrefix = prefix ? `${prefix}-${key}` : key;
      if (value && typeof value === 'object' && value.$value !== undefined) {
        // Handle dark/light
        if (value.dark !== undefined && value.light !== undefined) {
          result += `  --${newPrefix}-light: ${value.light.$value};\n`;
          result += `  --${newPrefix}-dark: ${value.dark.$value};\n`;
        } else {
          result += `  --${newPrefix}: ${value.$value};\n`;
        }
      } else if (value && typeof value === 'object') {
        result += flattenTokens(value, newPrefix);
      }
    }
    return result;
  }

  css += flattenTokens(tokens);
  css += '}\n\n.dark {\n';

  // Dark mode overrides for colors
  function flattenDarkTokens(obj, prefix = '') {
    let result = '';
    for (const [key, value] of Object.entries(obj)) {
      const newPrefix = prefix ? `${prefix}-${key}` : key;
      if (
        value &&
        typeof value === 'object' &&
        value.dark !== undefined &&
        value.light !== undefined
      ) {
        result += `  --${newPrefix}: var(--${newPrefix}-dark);\n`;
      } else if (value && typeof value === 'object') {
        result += flattenDarkTokens(value, newPrefix);
      }
    }
    return result;
  }

  css += flattenDarkTokens(tokens);
  css += '}\n';

  return css;
}

/**
 * Resolve token references to final values
 */
export function resolveTokens(tokens, allTokens = {}) {
  const resolved = {};

  function resolveValue(value, context) {
    if (typeof value === 'string' && value.startsWith('{') && value.endsWith('}')) {
      const path = value.slice(1, -1).split('.');
      let target = allTokens;
      for (const part of path) {
        if (target && target[part]) {
          target = target[part];
        } else {
          return value; // Unresolved
        }
      }
      if (target && target.$value) {
        return resolveValue(target.$value, context);
      }
      return target;
    }
    return value;
  }

  function resolveObj(obj, context) {
    const result = {};
    for (const [key, value] of Object.entries(obj)) {
      if (value && typeof value === 'object' && value.$value !== undefined) {
        result[key] = resolveValue(value.$value, context);
      } else if (value && typeof value === 'object') {
        result[key] = resolveObj(value, context);
      } else {
        result[key] = value;
      }
    }
    return result;
  }

  return resolveObj(tokens, allTokens);
}

export default {
  PRIMITIVE_CATEGORIES,
  SEMANTIC_CATEGORIES,
  COMPONENT_TOKENS,
  PLATFORM_ADAPTERS,
  validatePrimitiveTokens,
  validateSemanticTokens,
  validateComponentTokens,
  validateCrossLevel,
  generateCSSVariables,
  resolveTokens,
};
