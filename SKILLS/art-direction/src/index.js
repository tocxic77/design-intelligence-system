/**
 * Art Direction Skill - Programmatic API
 * 
 * Define visual character, neutral ramp, accent, typography, signatures, moments, world, differentiation
 */

import { readFileSync, writeFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/**
 * Character Archetypes
 */
export const ARCHETYPES = [
  { id: 'steward', name: 'The Steward', traits: ['Reliable', 'Protective', 'Organized', 'Methodical'], domains: ['fintech', 'health', 'gov', 'enterprise'] },
  { id: 'expert', name: 'The Expert', traits: ['Knowledgeable', 'Precise', 'Thorough', 'Credible'], domains: ['data', 'analytics', 'technical', 'scientific'] },
  { id: 'partner', name: 'The Partner', traits: ['Collaborative', 'Transparent', 'Supportive', 'Long-term'], domains: ['collaboration', 'productivity', 'community'] },
  { id: 'craftsperson', name: 'The Craftsperson', traits: ['Meticulous', 'Quality-obsessed', 'Opinionated', 'Elegant'], domains: ['devtools', 'design-tools', 'creative'] },
  { id: 'builder', name: 'The Builder', traits: ['Pragmatic', 'Empowering', 'Flexible', 'Transparent'], domains: ['platforms', 'infrastructure', 'apis'] },
  { id: 'explorer', name: 'The Explorer', traits: ['Curious', 'Experimental', 'Boundary-pushing', 'Visual'], domains: ['creative-tech', 'media', 'innovation'] },
  { id: 'rebel', name: 'The Rebel', traits: ['Bold', 'Disruptive', 'Opinionated', 'Anti-establishment'], domains: ['crypto', 'web3', 'counter-culture'] },
  { id: 'sage', name: 'The Sage', traits: ['Wise', 'Calm', 'Authoritative', 'Timeless'], domains: ['education', 'research', 'knowledge'] }
];

/**
 * Neutral Ramp Options
 */
export const NEUTRAL_RAMPS = [
  { id: 'graphite', name: 'Graphite', undertone: 'warm/brown', character: ['Steward', 'Expert'], useCases: ['finance', 'legal', 'traditional'] },
  { id: 'slate', name: 'Slate', undertone: 'cool/blue', character: ['Expert', 'Craftsperson', 'Builder'], useCases: ['tech', 'data', 'clinical', 'developer'] },
  { id: 'zinc', name: 'Zinc', undertone: 'neutral/blue', character: ['Craftsperson', 'Builder', 'Explorer'], useCases: ['minimal', 'developer-tools', 'pure-function'] },
  { id: 'neutral', name: 'Neutral', undertone: 'pure-gray', character: ['Builder', 'Partner'], useCases: ['documentation', 'utility', 'pure-function'] },
  { id: 'stone', name: 'Stone', undertone: 'warm/yellow', character: ['Partner', 'Explorer'], useCases: ['wellness', 'organic', 'human-centered'] }
];

/**
 * Accent Hue Recommendations by Character
 */
export const ACCENT_RECOMMENDATIONS = {
  steward: { primary: ['blue', 'indigo', 'teal'], avoid: ['red', 'yellow', 'orange'] },
  expert: { primary: ['blue', 'indigo', 'violet'], avoid: ['red', 'yellow', 'orange'] },
  partner: { primary: ['emerald', 'teal', 'amber'], avoid: ['red', 'violet'] },
  craftsperson: { primary: ['cyan', 'blue', 'violet'], avoid: ['red', 'yellow', 'orange'] },
  builder: { primary: ['indigo', 'blue', 'emerald'], avoid: ['red', 'orange'] },
  explorer: { primary: ['violet', 'purple', 'fuchsia', 'orange'], avoid: [] },
  rebel: { primary: ['red', 'orange', 'pink'], avoid: ['blue', 'green'] },
  sage: { primary: ['teal', 'emerald', 'blue'], avoid: ['red', 'orange', 'pink'] }
};

/**
 * Font Pairing Strategies
 */
export const FONT_STRATEGIES = [
  { id: 'serif-sans', name: 'Serif Heading + Sans Body', character: ['Steward', 'Expert', 'Sage'], examples: ['Georgia+Inter', 'Merriweather+Source Sans', 'Charter+IBM Plex Sans'] },
  { id: 'geometric-humanist', name: 'Geometric Sans Heading + Humanist Sans Body', character: ['Steward', 'Craftsperson', 'Builder'], examples: ['Geist+Inter', 'Circular+Source Sans', 'DM Sans+DM Sans'] },
  { id: 'variable-all', name: 'Variable Sans (All)', character: ['Partner', 'Builder', 'Explorer'], examples: ['Inter (all)', 'Geist (all)', 'IBM Plex (all)'] },
  { id: 'display-neutral', name: 'Display Sans + Neutral Sans', character: ['Explorer'], examples: ['Space Grotesk+Inter', 'Satoshi+DM Sans', 'General Sans+Inter'] },
  { id: 'mono-sans', name: 'Mono Heading + Sans Body', character: ['Craftsperson', 'Builder'], examples: ['JetBrains Mono+Inter', 'Geist Mono+Geist', 'Fira Code+Source Sans'] }
];

/**
 * Generate project token overrides
 */
export function generateProjectTokens(direction) {
  const { character, neutralRamp, accent, typography, signatures } = direction;
  
  return {
    project: {
      neutralRamp: neutralRamp?.id || 'slate',
      accent: {
        hue: accent?.hue || 220,
        saturation: accent?.saturation || 0.5,
        luminance: { light: 0.45, dark: 0.65 }
      },
      typography: {
        headingFont: typography?.headingFont || 'Geist',
        bodyFont: typography?.bodyFont || 'Inter',
        monoFont: typography?.monoFont || 'JetBrains Mono'
      },
      signatures: {
        cornerRadius: signatures?.corners?.base || 'md',
        shadowTint: signatures?.shadows?.tint || 'neutral',
        motionSpeed: signatures?.motion?.speed || 'normal',
        focusStyle: signatures?.focus?.style || 'ring'
      }
    }
  };
}

/**
 * Validate direction completeness
 */
export function validateDirection(direction) {
  const errors = [];
  const warnings = [];
  
  const required = ['character', 'neutralRamp', 'accent', 'typography', 'signatures', 'moments', 'world'];
  for (const req of required) {
    if (!direction[req]) {
      errors.push(`Missing required section: ${req}`);
    }
  }
  
  if (direction.character && !direction.character.archetype) {
    errors.push('Character missing archetype');
  }
  
  if (direction.accent) {
    if (!direction.accent.contrasts || direction.accent.contrasts.light < 4.5) {
      errors.push('Accent contrast on light < 4.5:1');
    }
    if (!direction.accent.contrasts || direction.accent.contrasts.dark < 4.5) {
      errors.push('Accent contrast on dark < 4.5:1');
    }
  }
  
  if (direction.signatures) {
    if (!direction.signatures.focus || direction.signatures.focus.ringWidth < 3) {
      warnings.push('Focus ring width < 3px (accessibility risk)');
    }
  }
  
  if (direction.moments) {
    const requiredMoments = ['hero', 'empty', 'error'];
    for (const m of requiredMoments) {
      if (!direction.moments.find(mom => mom.id === m)) {
        warnings.push(`Missing recommended moment: ${m}`);
      }
    }
  }
  
  return { errors, warnings, passed: errors.length === 0 };
}

/**
 * Run differentiation validation
 */
export function validateDifferentiation(direction, competitors) {
  const results = {
    blurTest: { passed: false, details: '' },
    grayscaleTest: { passed: false, details: '' },
    competitorMatrix: { passed: false, scores: {}, details: '' },
    attributeMapping: { passed: false, uniqueAttributes: [], conflicts: [] },
    overall: { passed: false, decision: 'fail' }
  };
  
  // This would be implemented with actual image analysis
  // For now, return structure for manual validation
  
  const attributes = [
    'character', 'accentHue', 'neutralTemp', 'typographyStyle',
    'motionFeel', 'density', 'illustrationStyle', 'cornerStyle',
    'shadowStyle', 'focusStyle'
  ];
  
  results.competitorMatrix.scores = {};
  for (const attr of attributes) {
    results.competitorMatrix.scores[attr] = { ours: 3, competitors: [] };
  }
  
  return results;
}

/**
 * Generate image queries from moments
 */
export function generateImageQueries(moments, world) {
  return moments.map(moment => ({
    momentId: moment.id,
    queries: [
      `${moment.visualTreatment} ${world.materials.join(' ')} ${world.lighting.quality}`,
      `${moment.composition} ${world.atmosphere.mood} ${world.composition.density}`,
      `${moment.emotionalTarget} ${moment.imageKeywords.join(' ')}`
    ],
    filters: {
      orientation: moment.orientation || 'landscape',
      color: world.lighting.colorTemperature,
      style: world.materials[0]
    }
  }));
}

export default {
  ARCHETYPES,
  NEUTRAL_RAMPS,
  ACCENT_RECOMMENDATIONS,
  FONT_STRATEGIES,
  generateProjectTokens,
  validateDirection,
  validateDifferentiation,
  generateImageQueries
};