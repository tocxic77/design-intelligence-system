/**
 * UI/UX Design Skill - Programmatic API
 * 
 * Information architecture, user flows, responsive behavior, micro-interactions
 */

import { readFileSync, writeFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/**
 * Breakpoint definitions
 */
export const BREAKPOINTS = {
  mobile: { min: 0, max: 639, label: 'Mobile', cols: 1 },
  tablet: { min: 640, max: 1023, label: 'Tablet', cols: 2 },
  desktop: { min: 1024, max: 1535, label: 'Desktop', cols: 3 },
  wide: { min: 1536, max: Infinity, label: 'Wide', cols: 4 }
};

/**
 * Motion tokens for interactions
 */
export const MOTION_TOKENS = {
  duration: {
    instant: 0,
    fast: 100,
    normal: 200,
    slow: 400
  },
  easing: {
    standard: [0.22, 1, 0.36, 1],
    decelerate: [0, 0, 0.2, 1],
    accelerate: [0.4, 0, 1, 1],
    spring: [0.34, 1.56, 0.64, 1]
  }
};

/**
 * Touch target minimums
 */
export const TOUCH_TARGETS = {
  minWidth: 44,
  minHeight: 44,
  minSpacing: 8
};

/**
 * Generate IA map structure
 */
export function generateIAMAP(project, direction) {
  return {
    project,
    sitemap: [],
    navigation: {
      primary: [],
      secondary: [],
      tertiary: []
    },
    contentInventory: [],
    generatedAt: new Date().toISOString()
  };
}

/**
 * Generate user flows
 */
export function generateUserFlows(project, requirements) {
  return {
    project,
    primaryFlows: [],
    edgeCaseFlows: [],
    wireflows: [],
    stateMatrix: [],
    generatedAt: new Date().toISOString()
  };
}

/**
 * Generate responsive spec
 */
export function generateResponsiveSpec(project, tokens) {
  const spec = {
    project,
    breakpoints: {},
    containerQueries: [],
    fluidTypography: {},
    touchTargets: TOUCH_TARGETS,
    generatedAt: new Date().toISOString()
  };
  
  for (const [name, bp] of Object.entries(BREAKPOINTS)) {
    spec.breakpoints[name] = {
      minWidth: bp.min,
      maxWidth: bp.max === Infinity ? null : bp.max,
      label: bp.label,
      columns: bp.cols
    };
  }
  
  // Fluid typography using clamp()
  if (tokens?.typography?.semantic?.fontSizes) {
    const sizes = tokens.typography.semantic.fontSizes;
    for (const [role, roleSizes] of Object.entries(sizes)) {
      for (const [sizeName, sizeToken] of Object.entries(roleSizes)) {
        const minSize = parseFloat(sizeToken.$value) * 0.875;
        const maxSize = parseFloat(sizeToken.$value) * 1.125;
        spec.fluidTypography[`${role}-${sizeName}`] = `clamp(${minSize}rem, 1vw + ${minSize}rem, ${maxSize}rem)`;
      }
    }
  }
  
  return spec;
}

/**
 * Generate interaction specs
 */
export function generateInteractionSpecs(project, componentTokens) {
  const specs = {
    project,
    components: {},
    motionTokens: MOTION_TOKENS,
    reducedMotion: {},
    generatedAt: new Date().toISOString()
  };
  
  for (const [compName, comp] of Object.entries(componentTokens)) {
    specs.components[compName] = {
      interactions: [],
      states: [],
      motion: {}
    };
    
    // Extract states from component tokens
    if (comp.states) {
      specs.components[compName].states = Object.keys(comp.states);
    }
    
    // Map motion tokens to interactions
    specs.components[compName].motion = {
      hover: { duration: MOTION_TOKENS.duration.fast, easing: MOTION_TOKENS.easing.standard },
      active: { duration: MOTION_TOKENS.duration.instant, easing: MOTION_TOKENS.easing.standard },
      focus: { duration: MOTION_TOKENS.duration.fast, easing: MOTION_TOKENS.easing.standard },
      enter: { duration: MOTION_TOKENS.duration.normal, easing: MOTION_TOKENS.easing.decelerate },
      exit: { duration: MOTION_TOKENS.duration.fast, easing: MOTION_TOKENS.easing.accelerate }
    };
    
    // Reduced motion equivalents
    specs.reducedMotion[compName] = {
      hover: { duration: MOTION_TOKENS.duration.instant },
      active: { duration: MOTION_TOKENS.duration.instant },
      focus: { duration: MOTION_TOKENS.duration.instant },
      enter: { duration: MOTION_TOKENS.duration.instant },
      exit: { duration: MOTION_TOKENS.duration.instant }
    };
  }
  
  return specs;
}

/**
 * Validate IA and flows
 */
export function validateIA(iaMap) {
  const errors = [];
  const warnings = [];
  
  if (!iaMap.sitemap || iaMap.sitemap.length === 0) {
    errors.push('Sitemap is empty');
  }
  
  if (!iaMap.navigation?.primary || iaMap.navigation.primary.length === 0) {
    warnings.push('No primary navigation defined');
  }
  
  if (!iaMap.contentInventory || iaMap.contentInventory.length === 0) {
    warnings.push('Content inventory is empty');
  }
  
  return { errors, warnings, passed: errors.length === 0 };
}

/**
 * Validate responsive spec
 */
export function validateResponsive(spec) {
  const errors = [];
  const warnings = [];
  
  const requiredBreakpoints = ['mobile', 'tablet', 'desktop', 'wide'];
  for (const bp of requiredBreakpoints) {
    if (!spec.breakpoints[bp]) {
      errors.push(`Missing breakpoint: ${bp}`);
    }
  }
  
  if (!spec.fluidTypography || Object.keys(spec.fluidTypography).length === 0) {
    warnings.push('No fluid typography defined');
  }
  
  if (!spec.containerQueries || spec.containerQueries.length === 0) {
    warnings.push('No container queries defined');
  }
  
  return { errors, warnings, passed: errors.length === 0 };
}

/**
 * Validate interaction specs
 */
export function validateInteractions(specs) {
  const errors = [];
  const warnings = [];
  
  for (const [compName, comp] of Object.entries(specs.components)) {
    if (!comp.states || comp.states.length === 0) {
      warnings.push(`Component ${compName} has no states defined`);
    }
    
    if (!comp.motion) {
      warnings.push(`Component ${compName} has no motion spec`);
    } else {
      // Check all motions reference tokens
      for (const [interaction, motion] of Object.entries(comp.motion)) {
        if (!motion.duration || !motion.easing) {
          warnings.push(`Component ${compName} ${interaction} missing duration/easing`);
        }
      }
    }
    
    // Check reduced motion
    if (!specs.reducedMotion[compName]) {
      warnings.push(`Component ${compName} missing reduced-motion spec`);
    }
  }
  
  return { errors, warnings, passed: errors.length === 0 };
}

export default {
  BREAKPOINTS,
  MOTION_TOKENS,
  TOUCH_TARGETS,
  generateIAMAP,
  generateUserFlows,
  generateResponsiveSpec,
  generateInteractionSpecs,
  validateIA,
  validateResponsive,
  validateInteractions
};