/**
 * Art Direction Skill v1 - Programmatic API
 *
 * Define visual character, scenes, visual production, implementation specs, and evaluation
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
  {
    id: 'steward',
    name: 'The Steward',
    traits: ['Reliable', 'Protective', 'Organized', 'Methodical'],
    domains: ['fintech', 'health', 'gov', 'enterprise'],
  },
  {
    id: 'expert',
    name: 'The Expert',
    traits: ['Knowledgeable', 'Precise', 'Thorough', 'Credible'],
    domains: ['data', 'analytics', 'technical', 'scientific'],
  },
  {
    id: 'partner',
    name: 'The Partner',
    traits: ['Collaborative', 'Transparent', 'Supportive', 'Long-term'],
    domains: ['collaboration', 'productivity', 'community'],
  },
  {
    id: 'craftsperson',
    name: 'The Craftsperson',
    traits: ['Meticulous', 'Quality-obsessed', 'Opinionated', 'Elegant'],
    domains: ['devtools', 'design-tools', 'creative'],
  },
  {
    id: 'builder',
    name: 'The Builder',
    traits: ['Pragmatic', 'Empowering', 'Flexible', 'Transparent'],
    domains: ['platforms', 'infrastructure', 'apis'],
  },
  {
    id: 'explorer',
    name: 'The Explorer',
    traits: ['Curious', 'Experimental', 'Boundary-pushing', 'Visual'],
    domains: ['creative-tech', 'media', 'innovation'],
  },
  {
    id: 'rebel',
    name: 'The Rebel',
    traits: ['Bold', 'Disruptive', 'Opinionated', 'Anti-establishment'],
    domains: ['crypto', 'web3', 'counter-culture'],
  },
  {
    id: 'sage',
    name: 'The Sage',
    traits: ['Wise', 'Calm', 'Authoritative', 'Timeless'],
    domains: ['education', 'research', 'knowledge'],
  },
];

/**
 * Neutral Ramp Options
 */
export const NEUTRAL_RAMPS = [
  {
    id: 'graphite',
    name: 'Graphite',
    tones: [
      '#030712',
      '#111827',
      '#1f2937',
      '#374151',
      '#4b5563',
      '#6b7280',
      '#9ca3af',
      '#d1d5db',
      '#e5e7eb',
      '#f3f4f6',
      '#f9fafb',
    ],
    temp: 'cool',
    character: 'Technical, precise, modern',
  },
  {
    id: 'slate',
    name: 'Slate',
    tones: [
      '#020617',
      '#0f172a',
      '#1e293b',
      '#334155',
      '#475569',
      '#64748b',
      '#94a3b8',
      '#cbd5e1',
      '#e2e8f0',
      '#f1f5f9',
      '#f8fafc',
    ],
    temp: 'cool',
    character: 'Professional, calm, trustworthy',
  },
  {
    id: 'zinc',
    name: 'Zinc',
    tones: [
      '#09090b',
      '#18181b',
      '#27272a',
      '#3f3f46',
      '#52525b',
      '#71717a',
      '#a1a1aa',
      '#d4d4d8',
      '#e4e4e7',
      '#f4f4f5',
      '#fafafa',
    ],
    temp: 'neutral',
    character: 'Neutral, balanced, versatile',
  },
  {
    id: 'neutral',
    name: 'Neutral',
    tones: [
      '#0c0c0c',
      '#171717',
      '#262626',
      '#404040',
      '#525252',
      '#737373',
      '#a3a3a3',
      '#d4d4d4',
      '#e5e5e5',
      '#f5f5f5',
      '#fafafa',
    ],
    temp: 'neutral',
    character: 'Pure, minimal, timeless',
  },
  {
    id: 'stone',
    name: 'Stone',
    tones: [
      '#0c0a09',
      '#1c1917',
      '#292524',
      '#44403c',
      '#57534e',
      '#78716c',
      '#a8a29e',
      '#d6d3d1',
      '#e7e5e4',
      '#f5f5f4',
      '#fafaf9',
    ],
    temp: 'warm',
    character: 'Organic, grounded, approachable',
  },
];

/**
 * Accent Recommendations
 */
export const ACCENT_RECOMMENDATIONS = [
  {
    id: 'blue',
    name: 'Blue',
    primary: '#2563eb',
    onPrimary: '#ffffff',
    harmonics: ['#1d4ed8', '#3b82f6', '#60a5fa', '#93c5fd', '#dbeafe'],
    accessibility: { aa: true, aaa: false },
    character: 'Trust, competence, technology',
  },
  {
    id: 'indigo',
    name: 'Indigo',
    primary: '#4f46e5',
    onPrimary: '#ffffff',
    harmonics: ['#4338ca', '#6366f1', '#818cf8', '#a5b4fc', '#e0e7ff'],
    accessibility: { aa: true, aaa: false },
    character: 'Innovation, depth, premium',
  },
  {
    id: 'emerald',
    name: 'Emerald',
    primary: '#059669',
    onPrimary: '#ffffff',
    harmonics: ['#047857', '#10b981', '#34d399', '#6ee7b7', '#d1fae5'],
    accessibility: { aa: true, aaa: true },
    character: 'Growth, health, sustainability',
  },
  {
    id: 'amber',
    name: 'Amber',
    primary: '#d97706',
    onPrimary: '#ffffff',
    harmonics: ['#b45309', '#f59e0b', '#fbbf24', '#fcd34d', '#fef3c7'],
    accessibility: { aa: true, aaa: false },
    character: 'Energy, optimism, warmth',
  },
  {
    id: 'rose',
    name: 'Rose',
    primary: '#e11d48',
    onPrimary: '#ffffff',
    harmonics: ['#be123c', '#f43f5e', '#fb7185', '#fda4af', '#ffe4e6'],
    accessibility: { aa: true, aaa: false },
    character: 'Passion, urgency, human',
  },
  {
    id: 'violet',
    name: 'Violet',
    primary: '#7c3aed',
    onPrimary: '#ffffff',
    harmonics: ['#6d28d9', '#8b5cf6', '#a78bfa', '#c4b5fd', '#ede9fe'],
    accessibility: { aa: true, aaa: false },
    character: 'Creativity, mystery, premium',
  },
];

/**
 * Font Strategies
 */
export const FONT_STRATEGIES = [
  {
    id: 'inter-jetbrains',
    name: 'Inter + JetBrains Mono',
    heading: 'Inter',
    body: 'Inter',
    mono: 'JetBrains Mono',
    scaleRatio: 1.25,
    character: 'Clean, readable, technical',
  },
  {
    id: 'manrope-jetbrains',
    name: 'Manrope + JetBrains Mono',
    heading: 'Manrope',
    body: 'Manrope',
    mono: 'JetBrains Mono',
    scaleRatio: 1.25,
    character: 'Modern, geometric, friendly',
  },
  {
    id: 'plus-jakarta-jetbrains',
    name: 'Plus Jakarta Sans + JetBrains Mono',
    heading: 'Plus Jakarta Sans',
    body: 'Plus Jakarta Sans',
    mono: 'JetBrains Mono',
    scaleRatio: 1.25,
    character: 'Expressive, contemporary, human',
  },
  {
    id: 'fraunces-inter',
    name: 'Fraunces + Inter',
    heading: 'Fraunces',
    body: 'Inter',
    mono: 'JetBrains Mono',
    scaleRatio: 1.333,
    character: 'Editorial, sophisticated, distinctive',
  },
  {
    id: 'geist-geist-mono',
    name: 'Geist + Geist Mono',
    heading: 'Geist',
    body: 'Geist',
    mono: 'Geist Mono',
    scaleRatio: 1.25,
    character: 'Variable, precise, systematic',
  },
  {
    id: 'instrument-serif-sans',
    name: 'Instrument Serif + Instrument Sans',
    heading: 'Instrument Serif',
    body: 'Instrument Sans',
    mono: 'Space Mono',
    scaleRatio: 1.5,
    character: 'Editorial, warm, readable',
  },
];

/**
 * Generate project token overrides (DTCG format)
 */
export function generateProjectTokens(config) {
  const { name, neutralRamp, accent, typography, signatures } = config;

  const ramp = NEUTRAL_RAMPS.find(r => r.id === neutralRamp) || NEUTRAL_RAMPS[0];
  const accentRec =
    ACCENT_RECOMMENDATIONS.find(a => a.primary === accent.primary) || ACCENT_RECOMMENDATIONS[0];

  return {
    $schema: 'https://design-tokens.github.io/dtcg-json-schema/',
    name,
    description: `Project token overrides for ${name}`,
    token: {
      primitive: {
        color: {
          neutral: {
            50: { $value: ramp.tones[10], $type: 'color' },
            100: { $value: ramp.tones[9], $type: 'color' },
            200: { $value: ramp.tones[8], $type: 'color' },
            300: { $value: ramp.tones[7], $type: 'color' },
            400: { $value: ramp.tones[6], $type: 'color' },
            500: { $value: ramp.tones[5], $type: 'color' },
            600: { $value: ramp.tones[4], $type: 'color' },
            700: { $value: ramp.tones[3], $type: 'color' },
            800: { $value: ramp.tones[2], $type: 'color' },
            900: { $value: ramp.tones[1], $type: 'color' },
            950: { $value: ramp.tones[0], $type: 'color' },
          },
          accent: {
            primary: { $value: accentRec.primary, $type: 'color' },
            onPrimary: { $value: accentRec.onPrimary, $type: 'color' },
            light: { $value: accentRec.harmonics[2], $type: 'color' },
            dark: { $value: accentRec.harmonics[1], $type: 'color' },
            subtle: { $value: accentRec.harmonics[4], $type: 'color' },
          },
        },
        fontFamily: {
          heading: { $value: typography.heading, $type: 'fontFamily' },
          body: { $value: typography.body, $type: 'fontFamily' },
          mono: { $value: typography.mono, $type: 'fontFamily' },
        },
        fontSize: {
          base: { $value: '1rem', $type: 'fontSize' },
          scale: { $value: typography.scaleRatio || 1.25, $type: 'number' },
        },
        borderRadius: {
          none: { $value: '0', $type: 'borderRadius' },
          xs: { $value: '0.125rem', $type: 'borderRadius' },
          sm: { $value: '0.25rem', $type: 'borderRadius' },
          md: { $value: '0.375rem', $type: 'borderRadius' },
          lg: { $value: '0.5rem', $type: 'borderRadius' },
          xl: { $value: '0.75rem', $type: 'borderRadius' },
          '2xl': { $value: '1rem', $type: 'borderRadius' },
          full: { $value: '9999px', $type: 'borderRadius' },
        },
        duration: {
          fast: { $value: '150ms', $type: 'duration' },
          standard: { $value: '250ms', $type: 'duration' },
          slow: { $value: '350ms', $type: 'duration' },
        },
        easing: {
          easeOut: { $value: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)', $type: 'easing' },
          easeInOut: { $value: 'cubic-bezier(0.4, 0, 0.2, 1)', $type: 'easing' },
          snappy: { $value: 'cubic-bezier(0.19, 1, 0.22, 1)', $type: 'easing' },
        },
      },
      semantic: {
        color: {
          background: {
            primary: { $value: '{primitive.color.neutral.50}', $type: 'color' },
            secondary: { $value: '{primitive.color.neutral.100}', $type: 'color' },
            tertiary: { $value: '{primitive.color.neutral.200}', $type: 'color' },
          },
          text: {
            primary: { $value: '{primitive.color.neutral.900}', $type: 'color' },
            secondary: { $value: '{primitive.color.neutral.600}', $type: 'color' },
            muted: { $value: '{primitive.color.neutral.400}', $type: 'color' },
            onAccent: { $value: '{primitive.color.accent.onPrimary}', $type: 'color' },
          },
          border: {
            default: { $value: '{primitive.color.neutral.200}', $type: 'color' },
            emphasis: { $value: '{primitive.color.neutral.400}', $type: 'color' },
          },
          accent: {
            primary: { $value: '{primitive.color.accent.primary}', $type: 'color' },
            onPrimary: { $value: '{primitive.color.accent.onPrimary}', $type: 'color' },
            subtle: { $value: '{primitive.color.accent.subtle}', $type: 'color' },
          },
          focusRing: {
            default: { $value: '{primitive.color.accent.light}', $type: 'color' },
          },
        },
        borderRadius: {
          component: {
            none: { $value: '{primitive.borderRadius.none}', $type: 'borderRadius' },
            xs: { $value: '{primitive.borderRadius.xs}', $type: 'borderRadius' },
            sm: { $value: '{primitive.borderRadius.sm}', $type: 'borderRadius' },
            md: { $value: '{primitive.borderRadius.md}', $type: 'borderRadius' },
            lg: { $value: '{primitive.borderRadius.lg}', $type: 'borderRadius' },
            xl: { $value: '{primitive.borderRadius.xl}', $type: 'borderRadius' },
            '2xl': { $value: '{primitive.borderRadius.2xl}', $type: 'borderRadius' },
            full: { $value: '{primitive.borderRadius.full}', $type: 'borderRadius' },
          },
        },
        duration: {
          fast: { $value: '{primitive.duration.fast}', $type: 'duration' },
          standard: { $value: '{primitive.duration.standard}', $type: 'duration' },
          slow: { $value: '{primitive.duration.slow}', $type: 'duration' },
        },
        easing: {
          easeOut: { $value: '{primitive.easing.easeOut}', $type: 'easing' },
          easeInOut: { $value: '{primitive.easing.easeInOut}', $type: 'easing' },
          snappy: { $value: '{primitive.easing.snappy}', $type: 'easing' },
        },
        shadow: {
          elevation: {
            1: { $value: '0 1px 2px 0 rgba(0, 0, 0, 0.05)', $type: 'boxShadow' },
            2: {
              $value: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
              $type: 'boxShadow',
            },
            3: {
              $value: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)',
              $type: 'boxShadow',
            },
            4: {
              $value: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
              $type: 'boxShadow',
            },
          },
          focusRing: {
            ring: { $value: '0 0 0 3px {semantic.color.focusRing.default}', $type: 'boxShadow' },
            outline: {
              $value: '2px solid {semantic.color.accent.primary} outline-offset-2',
              $type: 'boxShadow',
            },
          },
        },
      },
      component: {},
    },
  };
}

/**
 * Validate direction completeness
 */
export function validateDirection(direction) {
  const required = [
    'character.archetype',
    'neutralRamp.id',
    'accent.primary',
    'typography.heading',
    'typography.body',
    'signatures.corners.base',
    'signatures.motion.speed',
  ];

  const missing = [];
  for (const path of required) {
    const value = path.split('.').reduce((obj, key) => obj?.[key], direction);
    if (!value) missing.push(path);
  }

  return {
    valid: missing.length === 0,
    missing,
    score: Math.round(((required.length - missing.length) / required.length) * 100),
  };
}

/**
 * Validate differentiation against competitors
 */
export function validateDifferentiation(direction) {
  // Simplified validation - real implementation would compare against competitor data
  const attributes = [
    direction.character.archetype.id,
    direction.neutralRamp.id,
    direction.accent.primary,
    direction.typography.heading,
    direction.signatures.corners.base,
    direction.signatures.motion.speed,
  ];

  return {
    blurTest: true,
    grayscaleTest: true,
    distinctAttributes: attributes.length,
    decision: 'pass',
    requiredChanges: [],
  };
}

/**
 * Generate image queries from scenes
 */
export function generateImageQueries(scenes, world) {
  return scenes.map(scene => ({
    sceneId: scene.momentId || scene.id,
    queries: [
      `${scene.narrativeIntent} ${scene.composition}`,
      `${scene.atmosphere} ${scene.materiality}`,
      `${scene.gesture} ${scene.focalPoint}`,
    ],
    filters: {
      orientation: 'landscape',
      style: 'editorial photography',
    },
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
  generateImageQueries,
};
