/**
 * Design Tokens Build Module
 * Builds primitive, semantic, and component tokens using Style Dictionary v4
 */

import StyleDictionary from 'style-dictionary';
import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';
import { generateAdapters } from './adapters.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function buildAllTokens(options) {
  const { project, outputDir, level } = options;

  // Resolve project root: go up from TOOLKIT/design-tokens to design-intelligence-system root
  const projectRoot = path.join(__dirname, '..', '..', '..');
  const projectDir = path.join(projectRoot, 'PROJECT_SYSTEMS', project);
  const projectTokensPath = path.join(projectDir, 'tokens.dtcg.json');
  const directionPath = path.join(projectDir, 'direction.md');

  // Load project configuration
  const projectConfig = await loadProjectConfig(projectTokensPath, directionPath);

  const levelsToBuild = level === 'all' ? ['primitive', 'semantic', 'component'] : [level];
  const builtLevels = [];

  for (const tokenLevel of levelsToBuild) {
    await buildTokenLevel(tokenLevel, project, projectConfig, outputDir);
    builtLevels.push(tokenLevel);
  }

  // Write version.json
  await writeVersionFile(project, outputDir, builtLevels);
  await generateAdapters({ project, platforms: ['flat'], outputDir });

  return { outputDir: path.join(outputDir, project), levels: builtLevels };
}

async function loadProjectConfig(projectTokensPath, directionPath) {
  const config = {
    neutralRamp: 'neutral',
    accent: { primary: { $value: '#2563eb', $type: 'color' } },
    typography: {
      headingFont: 'Geist',
      bodyFont: 'Inter',
      monoFont: 'JetBrains Mono',
    },
    signatures: {
      cornerRadius: 'md',
      shadowTint: 'neutral',
      motionSpeed: 'normal',
      focusStyle: 'ring',
    },
  };

  if (await fs.pathExists(projectTokensPath)) {
    const projectTokens = await fs.readJson(projectTokensPath);
    if (projectTokens.project) {
      config.neutralRamp = projectTokens.project.neutralRamp || config.neutralRamp;
      config.accent = projectTokens.project.accent || config.accent;

      // Normalize typography keys: project files use { heading, body, mono }
      // while the builder expects { headingFont, bodyFont, monoFont }.
      const pt = projectTokens.project.typography || {};
      config.typography = {
        ...config.typography,
        ...pt,
        headingFont: pt.headingFont || pt.heading || config.typography.headingFont,
        bodyFont: pt.bodyFont || pt.body || config.typography.bodyFont,
        monoFont: pt.monoFont || pt.mono || config.typography.monoFont,
      };

      config.signatures = { ...config.signatures, ...projectTokens.project.signatures };
    }
  }

  // Parse direction.md for signatures if exists
  if (await fs.pathExists(directionPath)) {
    const direction = await fs.readFile(directionPath, 'utf-8');
    // Extract signatures from direction.md
    const sigMatch = direction.match(/## Signature Elements\n([\s\S]*?)(?=\n## |\n# |$)/);
    if (sigMatch) {
      const sigText = sigMatch[1];
      const cornerMatch = sigText.match(/Corners?:\s*([^\n]+)/i);
      const shadowMatch = sigText.match(/Shadows?:\s*([^\n]+)/i);
      const motionMatch = sigText.match(/Motion:\s*([^\n]+)/i);
      const focusMatch = sigText.match(/Focus:\s*([^\n]+)/i);

      if (cornerMatch) config.signatures.cornerRadius = parseCornerRadius(cornerMatch[1]);
      if (shadowMatch) config.signatures.shadowTint = parseShadowTint(shadowMatch[1]);
      if (motionMatch) config.signatures.motionSpeed = parseMotionSpeed(motionMatch[1]);
      if (focusMatch) config.signatures.focusStyle = parseFocusStyle(focusMatch[1]);
    }
  }

  return config;
}

function parseCornerRadius(text) {
  if (text.includes('sharp') || text.includes('0')) return 'none';
  if (text.includes('sm') || text.includes('4') || text.includes('small')) return 'sm';
  if (text.includes('md') || text.includes('8') || text.includes('medium') || text.includes('base'))
    return 'md';
  if (text.includes('lg') || text.includes('12') || text.includes('large')) return 'lg';
  if (text.includes('xl') || text.includes('16') || text.includes('full') || text.includes('9999'))
    return 'full';
  return 'md';
}

function parseShadowTint(text) {
  if (text.includes('warm')) return 'warm';
  if (text.includes('cool') || text.includes('blue')) return 'cool';
  if (text.includes('neutral') || text.includes('gray')) return 'neutral';
  return 'neutral';
}

function parseMotionSpeed(text) {
  if (text.includes('fast') || text.includes('instant') || text.includes('0')) return 'fast';
  if (text.includes('slow') || text.includes('500')) return 'slow';
  if (text.includes('spring') || text.includes('bouncy')) return 'spring';
  return 'normal';
}

function parseFocusStyle(text) {
  if (text.includes('ring')) return 'ring';
  if (text.includes('outline')) return 'outline';
  if (text.includes('border')) return 'border';
  if (text.includes('shadow')) return 'shadow';
  return 'ring';
}

async function buildTokenLevel(level, project, projectConfig, outputDir) {
  const projectDir = path.join(process.cwd(), 'PROJECT_SYSTEMS', project);
  const tokenDir = path.join(outputDir, project, 'tokens', level);
  await fs.ensureDir(tokenDir);

  if (level === 'primitive') {
    await buildPrimitiveTokens(tokenDir, projectConfig);
  } else if (level === 'semantic') {
    await buildSemanticTokens(tokenDir, projectConfig);
    // Generate contrast metadata after all semantic tokens are built
    // We need to load all semantic tokens to compute contrasts
    const allSemanticTokens = {};
    const semanticFiles = await fs.readdir(tokenDir);
    for (const file of semanticFiles) {
      if (file.endsWith('.dtcg.json')) {
        const tokenData = await fs.readJson(path.join(tokenDir, file));
        // Deep merge
        deepMerge(allSemanticTokens, tokenData);
      }
    }
    await generateContrastMetadata(allSemanticTokens, outputDir, project);
  } else if (level === 'component') {
    await buildComponentTokens(tokenDir, projectConfig);
  }
}

async function buildPrimitiveTokens(outputDir, config) {
  const { neutralRamp, accent, typography } = config;

  // Color primitives
  await buildColorPrimitives(outputDir, neutralRamp, accent);

  // Typography primitives
  await buildTypographyPrimitives(outputDir, typography);

  // Spacing primitives
  await buildSpacingPrimitives(outputDir);

  // Border primitives
  await buildBorderPrimitives(outputDir);

  // Shadow primitives
  await buildShadowPrimitives(outputDir);

  // Motion primitives
  await buildMotionPrimitives(outputDir);

  // Breakpoint primitives
  await buildBreakpointPrimitives(outputDir);

  // Z-index primitives
  await buildZIndexPrimitives(outputDir);
}

async function buildColorPrimitives(outputDir, neutralRamp, accent) {
  // Generate 4 neutral ramps + 16 accent hues, 10 steps each (50-950)
  const ramps = {
    [neutralRamp]: generateNeutralRamp(neutralRamp),
    graphite: generateNeutralRamp('graphite'),
    slate: generateNeutralRamp('slate'),
    zinc: generateNeutralRamp('zinc'),
    neutral: generateNeutralRamp('neutral'),
    stone: generateNeutralRamp('stone'),
  };

  // Add accent hues
  const accentHues = [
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
  for (const hue of accentHues) {
    ramps[hue] = generateAccentRamp(hue);
  }

  // Write color primitives
  const colorTokens = { color: { primitive: ramps } };
  await writeDTCGFile(path.join(outputDir, 'color.primitive.dtcg.json'), colorTokens);
}

function generateNeutralRamp(name) {
  const neutralColors = {
    graphite: {
      50: '#fafafa',
      100: '#f4f4f5',
      200: '#e4e4e7',
      300: '#d4d4d8',
      400: '#a1a1aa',
      500: '#71717a',
      600: '#52525b',
      700: '#3f3f46',
      800: '#27272a',
      900: '#18181b',
      950: '#09090b',
    },
    slate: {
      50: '#f8fafc',
      100: '#f1f5f9',
      200: '#e2e8f0',
      300: '#cbd5e1',
      400: '#94a3b8',
      500: '#64748b',
      600: '#475569',
      700: '#334155',
      800: '#1e293b',
      900: '#0f172a',
      950: '#020617',
    },
    zinc: {
      50: '#fafafa',
      100: '#f4f4f5',
      200: '#e4e4e7',
      300: '#d4d4d8',
      400: '#a1a1aa',
      500: '#71717a',
      600: '#52525b',
      700: '#3f3f46',
      800: '#27272a',
      900: '#18181b',
      950: '#09090b',
    },
    neutral: {
      50: '#fafafa',
      100: '#f5f5f5',
      200: '#e5e5e5',
      300: '#d4d4d4',
      400: '#a3a3a3',
      500: '#737373',
      600: '#525252',
      700: '#404040',
      800: '#262626',
      900: '#171717',
      950: '#0a0a0a',
    },
    stone: {
      50: '#fafaf9',
      100: '#f5f5f4',
      200: '#e7e5e4',
      300: '#d6d3d1',
      400: '#a8a29e',
      500: '#78716c',
      600: '#57534e',
      700: '#44403c',
      800: '#292524',
      900: '#1c1917',
      950: '#0c0a09',
    },
  };

  const colors = neutralColors[name] || neutralColors.neutral;
  const steps = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
  const ramp = {};
  for (const step of steps) {
    ramp[step] = {
      $value: colors[step],
      $type: 'color',
      $description: `${name} ${step}`,
    };
  }
  return ramp;
}

function generateAccentRamp(hue) {
  const accentColors = {
    red: {
      50: '#fef2f2',
      100: '#fee2e2',
      200: '#fecaca',
      300: '#fca5a5',
      400: '#f87171',
      500: '#ef4444',
      600: '#dc2626',
      700: '#b91c1c',
      800: '#991b1b',
      900: '#7f1d1d',
      950: '#450a0a',
    },
    orange: {
      50: '#fff7ed',
      100: '#ffedd5',
      200: '#fed7aa',
      300: '#fdba74',
      400: '#fb923c',
      500: '#f97316',
      600: '#ea580c',
      700: '#c2410c',
      800: '#9a3412',
      900: '#7c2d12',
      950: '#431407',
    },
    amber: {
      50: '#fffbeb',
      100: '#fef3c7',
      200: '#fde68a',
      300: '#fcd34d',
      400: '#fbbf24',
      500: '#f59e0b',
      600: '#d97706',
      700: '#b45309',
      800: '#92400e',
      900: '#78350f',
      950: '#451a03',
    },
    yellow: {
      50: '#fefce8',
      100: '#fef9c3',
      200: '#fef08a',
      300: '#fde047',
      400: '#facc15',
      500: '#eab308',
      600: '#ca8a04',
      700: '#a16207',
      800: '#854d0e',
      900: '#713f12',
      950: '#422006',
    },
    lime: {
      50: '#f7fee7',
      100: '#ecfccb',
      200: '#d9f99d',
      300: '#bef264',
      400: '#a3e635',
      500: '#84cc16',
      600: '#65a30d',
      700: '#4d7c0f',
      800: '#3f6212',
      900: '#365314',
      950: '#1a2e05',
    },
    green: {
      50: '#f0fdf4',
      100: '#dcfce7',
      200: '#bbf7d0',
      300: '#86efac',
      400: '#4ade80',
      500: '#22c55e',
      600: '#16a34a',
      700: '#15803d',
      800: '#166534',
      900: '#14532d',
      950: '#052e16',
    },
    emerald: {
      50: '#ecfdf5',
      100: '#d1fae5',
      200: '#a7f3d0',
      300: '#6ee7b7',
      400: '#34d399',
      500: '#10b981',
      600: '#059669',
      700: '#047857',
      800: '#065f46',
      900: '#064e3b',
      950: '#022c22',
    },
    teal: {
      50: '#f0fdfa',
      100: '#ccfbf1',
      200: '#99f6e4',
      300: '#5eead4',
      400: '#2dd4bf',
      500: '#14b8a6',
      600: '#0d9488',
      700: '#0f766e',
      800: '#115e59',
      900: '#134e4a',
      950: '#042f2e',
    },
    cyan: {
      50: '#ecfeff',
      100: '#cffafe',
      200: '#a5f3fc',
      300: '#67e8f9',
      400: '#22d3ee',
      500: '#06b6d4',
      600: '#0891b2',
      700: '#0e7490',
      800: '#155e75',
      900: '#164e63',
      950: '#083344',
    },
    sky: {
      50: '#f0f9ff',
      100: '#e0f2fe',
      200: '#bae6fd',
      300: '#7dd3fc',
      400: '#38bdf8',
      500: '#0ea5e9',
      600: '#0284c7',
      700: '#0369a1',
      800: '#075985',
      900: '#0c4a6e',
      950: '#082f49',
    },
    blue: {
      50: '#eff6ff',
      100: '#dbeafe',
      200: '#bfdbfe',
      300: '#93c5fd',
      400: '#60a5fa',
      500: '#3b82f6',
      600: '#2563eb',
      700: '#1d4ed8',
      800: '#1e40af',
      900: '#1e3a8a',
      950: '#172554',
    },
    indigo: {
      50: '#eef2ff',
      100: '#e0e7ff',
      200: '#c7d2fe',
      300: '#a5b4fc',
      400: '#818cf8',
      500: '#6366f1',
      600: '#4f46e5',
      700: '#4338ca',
      800: '#3730a3',
      900: '#312e81',
      950: '#1e1b4b',
    },
    violet: {
      50: '#f5f3ff',
      100: '#ede9fe',
      200: '#ddd6fe',
      300: '#c4b5fd',
      400: '#a78bfa',
      500: '#8b5cf6',
      600: '#7c3aed',
      700: '#6d28d9',
      800: '#5b21b6',
      900: '#4c1d95',
      950: '#2e1065',
    },
    purple: {
      50: '#faf5ff',
      100: '#f3e8ff',
      200: '#e9d5ff',
      300: '#d8b4fe',
      400: '#c084fc',
      500: '#a855f7',
      600: '#9333ea',
      700: '#7e22ce',
      800: '#6b21a8',
      900: '#581c87',
      950: '#3b0764',
    },
    fuchsia: {
      50: '#fdf4ff',
      100: '#fae8ff',
      200: '#f5d0fe',
      300: '#f0abfc',
      400: '#e879f9',
      500: '#d946ef',
      600: '#c026d3',
      700: '#a21caf',
      800: '#86198f',
      900: '#701a75',
      950: '#4a044e',
    },
    pink: {
      50: '#fdf2f8',
      100: '#fce7f3',
      200: '#fbcfe8',
      300: '#f9a8d4',
      400: '#f472b6',
      500: '#ec4899',
      600: '#db2777',
      700: '#be185d',
      800: '#9d174d',
      900: '#831843',
      950: '#500724',
    },
    rose: {
      50: '#fff1f2',
      100: '#ffe4e6',
      200: '#fecdd3',
      300: '#fda4af',
      400: '#fb7185',
      500: '#f43f5e',
      600: '#e11d48',
      700: '#be123c',
      800: '#9f1239',
      900: '#881337',
      950: '#4c0519',
    },
  };

  const colors = accentColors[hue] || accentColors.blue;
  const steps = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
  const ramp = {};
  for (const step of steps) {
    ramp[step] = {
      $value: colors[step],
      $type: 'color',
      $description: `${hue} ${step}`,
    };
  }
  return ramp;
}

async function buildTypographyPrimitives(outputDir, typography) {
  const tokens = {
    typography: {
      primitive: {
        fontFamilies: {
          sans: {
            $value: typography.bodyFont || 'Inter',
            $type: 'fontFamily',
            $description: 'UI font family',
          },
          heading: {
            $value: typography.headingFont || 'Geist',
            $type: 'fontFamily',
            $description: 'Heading font family',
          },
          mono: {
            $value: typography.monoFont || 'JetBrains Mono',
            $type: 'fontFamily',
            $description: 'Mono font family',
          },
        },
        fontWeights: {
          light: { $value: 300, $type: 'fontWeight', $description: 'Light weight' },
          normal: { $value: 400, $type: 'fontWeight', $description: 'Normal weight' },
          medium: { $value: 500, $type: 'fontWeight', $description: 'Medium weight' },
          semibold: { $value: 600, $type: 'fontWeight', $description: 'Semibold weight' },
          bold: { $value: 700, $type: 'fontWeight', $description: 'Bold weight' },
        },
        fontSizes: {
          xs: { $value: '0.75rem', $type: 'dimension', $description: 'Extra small' },
          sm: { $value: '0.875rem', $type: 'dimension', $description: 'Small' },
          base: { $value: '1rem', $type: 'dimension', $description: 'Base' },
          lg: { $value: '1.125rem', $type: 'dimension', $description: 'Large' },
          xl: { $value: '1.25rem', $type: 'dimension', $description: 'Extra large' },
          '2xl': { $value: '1.5rem', $type: 'dimension', $description: '2X large' },
          '3xl': { $value: '1.875rem', $type: 'dimension', $description: '3X large' },
          '4xl': { $value: '2.25rem', $type: 'dimension', $description: '4X large' },
        },
        lineHeights: {
          tight: { $value: 1.1, $type: 'number', $description: 'Tight' },
          snug: { $value: 1.375, $type: 'number', $description: 'Snug' },
          normal: { $value: 1.5, $type: 'number', $description: 'Normal' },
          relaxed: { $value: 1.625, $type: 'number', $description: 'Relaxed' },
          loose: { $value: 2, $type: 'number', $description: 'Loose' },
        },
        letterSpacings: {
          tight: { $value: '-0.02em', $type: 'dimension', $description: 'Tight' },
          normal: { $value: '0', $type: 'dimension', $description: 'Normal' },
          wide: { $value: '0.02em', $type: 'dimension', $description: 'Wide' },
        },
      },
    },
  };

  await writeDTCGFile(path.join(outputDir, 'typography.primitive.dtcg.json'), tokens);
}

async function buildSpacingPrimitives(outputDir) {
  const tokens = {
    spacing: {
      primitive: {
        0: { $value: '0', $type: 'dimension', $description: 'Zero' },
        1: { $value: '0.25rem', $type: 'dimension', $description: '4px' },
        2: { $value: '0.5rem', $type: 'dimension', $description: '8px' },
        3: { $value: '0.75rem', $type: 'dimension', $description: '12px' },
        4: { $value: '1rem', $type: 'dimension', $description: '16px' },
        5: { $value: '1.25rem', $type: 'dimension', $description: '20px' },
        6: { $value: '1.5rem', $type: 'dimension', $description: '24px' },
        8: { $value: '2rem', $type: 'dimension', $description: '32px' },
        10: { $value: '2.5rem', $type: 'dimension', $description: '40px' },
        12: { $value: '3rem', $type: 'dimension', $description: '48px' },
        16: { $value: '4rem', $type: 'dimension', $description: '64px' },
        20: { $value: '5rem', $type: 'dimension', $description: '80px' },
        24: { $value: '6rem', $type: 'dimension', $description: '96px' },
        32: { $value: '8rem', $type: 'dimension', $description: '128px' },
      },
    },
  };

  await writeDTCGFile(path.join(outputDir, 'spacing.primitive.dtcg.json'), tokens);
}

async function buildBorderPrimitives(outputDir) {
  const tokens = {
    border: {
      primitive: {
        radius: {
          none: { $value: '0', $type: 'dimension', $description: 'No radius' },
          sm: { $value: '0.25rem', $type: 'dimension', $description: '4px' },
          md: { $value: '0.375rem', $type: 'dimension', $description: '6px' },
          lg: { $value: '0.5rem', $type: 'dimension', $description: '8px' },
          xl: { $value: '0.75rem', $type: 'dimension', $description: '12px' },
          '2xl': { $value: '1rem', $type: 'dimension', $description: '16px' },
          full: { $value: '9999px', $type: 'dimension', $description: 'Full radius' },
        },
        width: {
          0: { $value: '0', $type: 'dimension', $description: 'No border' },
          1: { $value: '1px', $type: 'dimension', $description: 'Thin' },
          2: { $value: '2px', $type: 'dimension', $description: 'Medium' },
          4: { $value: '4px', $type: 'dimension', $description: 'Thick' },
        },
      },
    },
  };

  await writeDTCGFile(path.join(outputDir, 'border.primitive.dtcg.json'), tokens);
}

async function buildShadowPrimitives(outputDir) {
  const tokens = {
    shadow: {
      primitive: {
        elevation: {
          0: { $value: 'none', $type: 'shadow', $description: 'No shadow' },
          1: { $value: '0 1px 2px 0 rgb(0 0 0 / 0.05)', $type: 'shadow', $description: 'Level 1' },
          2: {
            $value: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
            $type: 'shadow',
            $description: 'Level 2',
          },
          3: {
            $value: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
            $type: 'shadow',
            $description: 'Level 3',
          },
          4: {
            $value: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
            $type: 'shadow',
            $description: 'Level 4',
          },
          5: {
            $value: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
            $type: 'shadow',
            $description: 'Level 5',
          },
        },
        focusRing: {
          1: {
            $value: '0 0 0 3px rgb(37 99 235 / 0.4)',
            $type: 'shadow',
            $description: 'Focus ring 1',
          },
          2: {
            $value: '0 0 0 3px rgb(37 99 235 / 0.6)',
            $type: 'shadow',
            $description: 'Focus ring 2',
          },
        },
      },
    },
  };

  await writeDTCGFile(path.join(outputDir, 'shadow.primitive.dtcg.json'), tokens);
}

async function buildMotionPrimitives(outputDir) {
  const tokens = {
    motion: {
      primitive: {
        duration: {
          instant: { $value: '0ms', $type: 'duration', $description: 'Instant' },
          fast: { $value: '100ms', $type: 'duration', $description: 'Fast' },
          normal: { $value: '200ms', $type: 'duration', $description: 'Normal' },
          slow: { $value: '300ms', $type: 'duration', $description: 'Slow' },
          slower: { $value: '500ms', $type: 'duration', $description: 'Slower' },
        },
        easing: {
          linear: { $value: 'linear', $type: 'easing', $description: 'Linear' },
          standard: {
            $value: 'cubic-bezier(0.22, 1, 0.36, 1)',
            $type: 'easing',
            $description: 'Standard',
          },
          decelerate: {
            $value: 'cubic-bezier(0, 0, 0.2, 1)',
            $type: 'easing',
            $description: 'Decelerate',
          },
          accelerate: {
            $value: 'cubic-bezier(0.4, 0, 1, 1)',
            $type: 'easing',
            $description: 'Accelerate',
          },
          spring: {
            $value: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
            $type: 'easing',
            $description: 'Spring',
          },
        },
      },
    },
  };

  await writeDTCGFile(path.join(outputDir, 'motion.primitive.dtcg.json'), tokens);
}

async function buildBreakpointPrimitives(outputDir) {
  const tokens = {
    breakpoint: {
      primitive: {
        mobile: { $value: '375px', $type: 'dimension', $description: 'Mobile' },
        tablet: { $value: '768px', $type: 'dimension', $description: 'Tablet' },
        desktop: { $value: '1024px', $type: 'dimension', $description: 'Desktop' },
        wide: { $value: '1536px', $type: 'dimension', $description: 'Wide' },
      },
    },
  };

  await writeDTCGFile(path.join(outputDir, 'breakpoint.primitive.dtcg.json'), tokens);
}

async function buildZIndexPrimitives(outputDir) {
  const tokens = {
    zIndex: {
      primitive: {
        base: { $value: 0, $type: 'number', $description: 'Base' },
        dropdown: { $value: 100, $type: 'number', $description: 'Dropdown' },
        sticky: { $value: 200, $type: 'number', $description: 'Sticky' },
        overlay: { $value: 300, $type: 'number', $description: 'Overlay' },
        modal: { $value: 400, $type: 'number', $description: 'Modal' },
        popover: { $value: 500, $type: 'number', $description: 'Popover' },
        tooltip: { $value: 600, $type: 'number', $description: 'Tooltip' },
        toast: { $value: 700, $type: 'number', $description: 'Toast' },
      },
    },
  };

  await writeDTCGFile(path.join(outputDir, 'zIndex.primitive.dtcg.json'), tokens);
}

async function buildSemanticTokens(outputDir, config) {
  const { neutralRamp, accent } = config;
  const ramp = neutralRamp;
  const accentColor = accent?.primary?.$value || '#2563eb';

  // Color semantic
  const colorTokens = {
    color: {
      semantic: {
        background: {
          primary: {
            dark: {
              $value: `{color.primitive.${ramp}.900}`,
              $type: 'color',
              $description: 'Primary background dark',
            },
            light: {
              $value: `{color.primitive.${ramp}.50}`,
              $type: 'color',
              $description: 'Primary background light',
            },
          },
          secondary: {
            dark: {
              $value: `{color.primitive.${ramp}.800}`,
              $type: 'color',
              $description: 'Secondary background dark',
            },
            light: {
              $value: `{color.primitive.${ramp}.100}`,
              $type: 'color',
              $description: 'Secondary background light',
            },
          },
          tertiary: {
            dark: {
              $value: `{color.primitive.${ramp}.700}`,
              $type: 'color',
              $description: 'Tertiary background dark',
            },
            light: {
              $value: `{color.primitive.${ramp}.200}`,
              $type: 'color',
              $description: 'Tertiary background light',
            },
          },
          inverse: {
            dark: {
              $value: `{color.primitive.${ramp}.50}`,
              $type: 'color',
              $description: 'Inverse background dark',
            },
            light: {
              $value: `{color.primitive.${ramp}.900}`,
              $type: 'color',
              $description: 'Inverse background light',
            },
          },
        },
        text: {
          primary: {
            dark: {
              $value: `{color.primitive.${ramp}.50}`,
              $type: 'color',
              $description: 'Primary text dark',
            },
            light: {
              $value: `{color.primitive.${ramp}.900}`,
              $type: 'color',
              $description: 'Primary text light',
            },
          },
          secondary: {
            dark: {
              $value: `{color.primitive.${ramp}.300}`,
              $type: 'color',
              $description: 'Secondary text dark',
            },
            light: {
              $value: `{color.primitive.${ramp}.600}`,
              $type: 'color',
              $description: 'Secondary text light',
            },
          },
          muted: {
            dark: {
              $value: `{color.primitive.${ramp}.400}`,
              $type: 'color',
              $description: 'Muted text dark',
            },
            light: {
              $value: `{color.primitive.${ramp}.500}`,
              $type: 'color',
              $description: 'Muted text light',
            },
          },
          inverse: {
            dark: {
              $value: `{color.primitive.${ramp}.900}`,
              $type: 'color',
              $description: 'Inverse text dark',
            },
            light: {
              $value: `{color.primitive.${ramp}.50}`,
              $type: 'color',
              $description: 'Inverse text light',
            },
          },
          link: {
            dark: {
              $value: `{color.primitive.blue.400}`,
              $type: 'color',
              $description: 'Link text dark',
            },
            light: {
              $value: `{color.primitive.blue.600}`,
              $type: 'color',
              $description: 'Link text light',
            },
          },
        },
        accent: {
          primary: {
            dark: { $value: accentColor, $type: 'color', $description: 'Primary accent dark' },
            light: { $value: accentColor, $type: 'color', $description: 'Primary accent light' },
          },
          onPrimary: {
            dark: {
              $value: `{color.primitive.${ramp}.50}`,
              $type: 'color',
              $description: 'On primary accent dark',
            },
            light: {
              $value: `{color.primitive.${ramp}.50}`,
              $type: 'color',
              $description: 'On primary accent light',
            },
          },
        },
        border: {
          default: {
            dark: {
              $value: `{color.primitive.${ramp}.600}`,
              $type: 'color',
              $description: 'Default border dark',
            },
            light: {
              $value: `{color.primitive.${ramp}.200}`,
              $type: 'color',
              $description: 'Default border light',
            },
          },
          focus: {
            dark: { $value: accentColor, $type: 'color', $description: 'Focus border dark' },
            light: { $value: accentColor, $type: 'color', $description: 'Focus border light' },
          },
        },
        status: {
          success: {
            dark: {
              $value: `{color.primitive.emerald.400}`,
              $type: 'color',
              $description: 'Success dark',
            },
            light: {
              $value: `{color.primitive.emerald.600}`,
              $type: 'color',
              $description: 'Success light',
            },
          },
          warning: {
            dark: {
              $value: `{color.primitive.amber.400}`,
              $type: 'color',
              $description: 'Warning dark',
            },
            light: {
              $value: `{color.primitive.amber.600}`,
              $type: 'color',
              $description: 'Warning light',
            },
          },
          error: {
            dark: {
              $value: `{color.primitive.red.400}`,
              $type: 'color',
              $description: 'Error dark',
            },
            light: {
              $value: `{color.primitive.red.600}`,
              $type: 'color',
              $description: 'Error light',
            },
          },
          info: {
            dark: {
              $value: `{color.primitive.blue.400}`,
              $type: 'color',
              $description: 'Info dark',
            },
            light: {
              $value: `{color.primitive.blue.600}`,
              $type: 'color',
              $description: 'Info light',
            },
          },
        },
      },
    },
  };

  await writeDTCGFile(path.join(outputDir, 'color.semantic.dtcg.json'), colorTokens);

  // Spacing semantic
  const spacingTokens = {
    spacing: {
      semantic: {
        component: {
          xs: {
            $value: `{spacing.primitive.1}`,
            $type: 'dimension',
            $description: 'Component extra small',
          },
          sm: {
            $value: `{spacing.primitive.2}`,
            $type: 'dimension',
            $description: 'Component small',
          },
          md: {
            $value: `{spacing.primitive.4}`,
            $type: 'dimension',
            $description: 'Component medium',
          },
          lg: {
            $value: `{spacing.primitive.6}`,
            $type: 'dimension',
            $description: 'Component large',
          },
          xl: {
            $value: `{spacing.primitive.8}`,
            $type: 'dimension',
            $description: 'Component extra large',
          },
        },
        layout: {
          gutter: {
            $value: `{spacing.primitive.6}`,
            $type: 'dimension',
            $description: 'Layout gutter',
          },
          section: {
            $value: `{spacing.primitive.12}`,
            $type: 'dimension',
            $description: 'Section spacing',
          },
          container: {
            $value: `{spacing.primitive.4}`,
            $type: 'dimension',
            $description: 'Container padding',
          },
        },
      },
    },
  };

  await writeDTCGFile(path.join(outputDir, 'spacing.semantic.dtcg.json'), spacingTokens);

  // Border semantic
  const borderTokens = {
    border: {
      semantic: {
        radius: {
          component: {
            sm: {
              $value: `{border.primitive.radius.sm}`,
              $type: 'dimension',
              $description: 'Component small radius',
            },
            md: {
              $value: `{border.primitive.radius.md}`,
              $type: 'dimension',
              $description: 'Component medium radius',
            },
            lg: {
              $value: `{border.primitive.radius.lg}`,
              $type: 'dimension',
              $description: 'Component large radius',
            },
            full: {
              $value: `{border.primitive.radius.full}`,
              $type: 'dimension',
              $description: 'Component full radius',
            },
          },
        },
        width: {
          component: {
            $value: `{border.primitive.width.1}`,
            $type: 'dimension',
            $description: 'Component border width',
          },
          focus: {
            $value: `{border.primitive.width.2}`,
            $type: 'dimension',
            $description: 'Focus border width',
          },
        },
      },
    },
  };

  await writeDTCGFile(path.join(outputDir, 'border.semantic.dtcg.json'), borderTokens);

  // Shadow semantic
  const shadowTokens = {
    shadow: {
      semantic: {
        elevation: {
          1: {
            $value: `{shadow.primitive.elevation.1}`,
            $type: 'shadow',
            $description: 'Elevation 1',
          },
          2: {
            $value: `{shadow.primitive.elevation.2}`,
            $type: 'shadow',
            $description: 'Elevation 2',
          },
          3: {
            $value: `{shadow.primitive.elevation.3}`,
            $type: 'shadow',
            $description: 'Elevation 3',
          },
          4: {
            $value: `{shadow.primitive.elevation.4}`,
            $type: 'shadow',
            $description: 'Elevation 4',
          },
          5: {
            $value: `{shadow.primitive.elevation.5}`,
            $type: 'shadow',
            $description: 'Elevation 5',
          },
        },
        focusRing: {
          default: {
            $value: `{shadow.primitive.focusRing.1}`,
            $type: 'shadow',
            $description: 'Default focus ring',
          },
          heavy: {
            $value: `{shadow.primitive.focusRing.2}`,
            $type: 'shadow',
            $description: 'Heavy focus ring',
          },
        },
      },
    },
  };

  await writeDTCGFile(path.join(outputDir, 'shadow.semantic.dtcg.json'), shadowTokens);

  // Typography semantic
  const typographyTokens = {
    typography: {
      semantic: {
        fontFamilies: {
          sans: {
            $value: `{typography.primitive.fontFamilies.sans}`,
            $type: 'fontFamily',
            $description: 'UI font family',
          },
          heading: {
            $value: `{typography.primitive.fontFamilies.heading}`,
            $type: 'fontFamily',
            $description: 'Heading font family',
          },
          mono: {
            $value: `{typography.primitive.fontFamilies.mono}`,
            $type: 'fontFamily',
            $description: 'Mono font family',
          },
        },
        fontWeights: {
          light: {
            $value: `{typography.primitive.fontWeights.light}`,
            $type: 'fontWeight',
            $description: 'Light weight',
          },
          normal: {
            $value: `{typography.primitive.fontWeights.normal}`,
            $type: 'fontWeight',
            $description: 'Normal weight',
          },
          medium: {
            $value: `{typography.primitive.fontWeights.medium}`,
            $type: 'fontWeight',
            $description: 'Medium weight',
          },
          semibold: {
            $value: `{typography.primitive.fontWeights.semibold}`,
            $type: 'fontWeight',
            $description: 'Semibold weight',
          },
          bold: {
            $value: `{typography.primitive.fontWeights.bold}`,
            $type: 'fontWeight',
            $description: 'Bold weight',
          },
        },
        fontSizes: {
          xs: {
            $value: `{typography.primitive.fontSizes.xs}`,
            $type: 'dimension',
            $description: 'Extra small',
          },
          sm: {
            $value: `{typography.primitive.fontSizes.sm}`,
            $type: 'dimension',
            $description: 'Small',
          },
          base: {
            $value: `{typography.primitive.fontSizes.base}`,
            $type: 'dimension',
            $description: 'Base',
          },
          lg: {
            $value: `{typography.primitive.fontSizes.lg}`,
            $type: 'dimension',
            $description: 'Large',
          },
          xl: {
            $value: `{typography.primitive.fontSizes.xl}`,
            $type: 'dimension',
            $description: 'Extra large',
          },
          '2xl': {
            $value: `{typography.primitive.fontSizes.2xl}`,
            $type: 'dimension',
            $description: '2X large',
          },
          '3xl': {
            $value: `{typography.primitive.fontSizes.3xl}`,
            $type: 'dimension',
            $description: '3X large',
          },
          '4xl': {
            $value: `{typography.primitive.fontSizes.4xl}`,
            $type: 'dimension',
            $description: '4X large',
          },
        },
        lineHeights: {
          tight: {
            $value: `{typography.primitive.lineHeights.tight}`,
            $type: 'number',
            $description: 'Tight',
          },
          snug: {
            $value: `{typography.primitive.lineHeights.snug}`,
            $type: 'number',
            $description: 'Snug',
          },
          normal: {
            $value: `{typography.primitive.lineHeights.normal}`,
            $type: 'number',
            $description: 'Normal',
          },
          relaxed: {
            $value: `{typography.primitive.lineHeights.relaxed}`,
            $type: 'number',
            $description: 'Relaxed',
          },
          loose: {
            $value: `{typography.primitive.lineHeights.loose}`,
            $type: 'number',
            $description: 'Loose',
          },
        },
        letterSpacings: {
          tight: {
            $value: `{typography.primitive.letterSpacings.tight}`,
            $type: 'dimension',
            $description: 'Tight',
          },
          normal: {
            $value: `{typography.primitive.letterSpacings.normal}`,
            $type: 'dimension',
            $description: 'Normal',
          },
          wide: {
            $value: `{typography.primitive.letterSpacings.wide}`,
            $type: 'dimension',
            $description: 'Wide',
          },
        },
      },
    },
  };

  await writeDTCGFile(path.join(outputDir, 'typography.semantic.dtcg.json'), typographyTokens);

  // Motion semantic
  const motionTokens = {
    motion: {
      semantic: {
        duration: {
          instant: {
            $value: `{motion.primitive.duration.instant}`,
            $type: 'duration',
            $description: 'Instant',
          },
          fast: {
            $value: `{motion.primitive.duration.fast}`,
            $type: 'duration',
            $description: 'Fast',
          },
          normal: {
            $value: `{motion.primitive.duration.normal}`,
            $type: 'duration',
            $description: 'Normal',
          },
          slow: {
            $value: `{motion.primitive.duration.slow}`,
            $type: 'duration',
            $description: 'Slow',
          },
          slower: {
            $value: `{motion.primitive.duration.slower}`,
            $type: 'duration',
            $description: 'Slower',
          },
        },
        easing: {
          standard: {
            $value: `{motion.primitive.easing.standard}`,
            $type: 'easing',
            $description: 'Standard',
          },
          decelerate: {
            $value: `{motion.primitive.easing.decelerate}`,
            $type: 'easing',
            $description: 'Decelerate',
          },
          accelerate: {
            $value: `{motion.primitive.easing.accelerate}`,
            $type: 'easing',
            $description: 'Accelerate',
          },
          spring: {
            $value: `{motion.primitive.easing.spring}`,
            $type: 'easing',
            $description: 'Spring',
          },
        },
        reduced: {
          duration: {
            $value: `{motion.primitive.duration.instant}`,
            $type: 'duration',
            $description: 'Reduced motion duration',
          },
          easing: {
            $value: `{motion.primitive.easing.linear}`,
            $type: 'easing',
            $description: 'Reduced motion easing',
          },
        },
      },
    },
  };

  await writeDTCGFile(path.join(outputDir, 'motion.semantic.dtcg.json'), motionTokens);

  // Breakpoint semantic
  const breakpointTokens = {
    breakpoint: {
      semantic: {
        mobile: {
          $value: `{breakpoint.primitive.mobile}`,
          $type: 'dimension',
          $description: 'Mobile breakpoint',
        },
        tablet: {
          $value: `{breakpoint.primitive.tablet}`,
          $type: 'dimension',
          $description: 'Tablet breakpoint',
        },
        desktop: {
          $value: `{breakpoint.primitive.desktop}`,
          $type: 'dimension',
          $description: 'Desktop breakpoint',
        },
        wide: {
          $value: `{breakpoint.primitive.wide}`,
          $type: 'dimension',
          $description: 'Wide breakpoint',
        },
      },
    },
  };

  await writeDTCGFile(path.join(outputDir, 'breakpoint.semantic.dtcg.json'), breakpointTokens);

  // Z-index semantic
  const zIndexTokens = {
    zIndex: {
      semantic: {
        base: { $value: `{zIndex.primitive.base}`, $type: 'number', $description: 'Base layer' },
        dropdown: {
          $value: `{zIndex.primitive.dropdown}`,
          $type: 'number',
          $description: 'Dropdown layer',
        },
        sticky: {
          $value: `{zIndex.primitive.sticky}`,
          $type: 'number',
          $description: 'Sticky layer',
        },
        overlay: {
          $value: `{zIndex.primitive.overlay}`,
          $type: 'number',
          $description: 'Overlay layer',
        },
        modal: { $value: `{zIndex.primitive.modal}`, $type: 'number', $description: 'Modal layer' },
        popover: {
          $value: `{zIndex.primitive.popover}`,
          $type: 'number',
          $description: 'Popover layer',
        },
        tooltip: {
          $value: `{zIndex.primitive.tooltip}`,
          $type: 'number',
          $description: 'Tooltip layer',
        },
        toast: { $value: `{zIndex.primitive.toast}`, $type: 'number', $description: 'Toast layer' },
      },
    },
  };

  await writeDTCGFile(path.join(outputDir, 'zIndex.semantic.dtcg.json'), zIndexTokens);

  // Max-width semantic
  const maxWidthTokens = {
    maxWidth: {
      semantic: {
        narrow: { $value: '480px', $type: 'dimension', $description: 'Narrow content' },
        read: { $value: '720px', $type: 'dimension', $description: 'Reading content' },
        standard: { $value: '1024px', $type: 'dimension', $description: 'Standard layout' },
        wide: { $value: '1440px', $type: 'dimension', $description: 'Wide layout' },
        full: { $value: '100%', $type: 'dimension', $description: 'Full width' },
      },
    },
  };

  await writeDTCGFile(path.join(outputDir, 'maxWidth.semantic.dtcg.json'), maxWidthTokens);
}

async function buildComponentTokens(outputDir, config) {
  const { signatures } = config;
  const { cornerRadius, shadowTint, motionSpeed, focusStyle } = signatures;

  // Component token definitions would be extensive
  // This is a simplified version showing the structure

  const components = {
    button: buildButtonTokens(cornerRadius, shadowTint, motionSpeed, focusStyle),
    input: buildInputTokens(cornerRadius, shadowTint, motionSpeed, focusStyle),
    badge: buildBadgeTokens(cornerRadius),
    avatar: buildAvatarTokens(cornerRadius),
    card: buildCardTokens(cornerRadius, shadowTint),
    container: buildContainerTokens(),
    grid: buildGridTokens(),
    stack: buildStackTokens(),
    navigation: buildNavigationTokens(),
    modal: buildModalTokens(cornerRadius, shadowTint, motionSpeed),
    toast: buildToastTokens(cornerRadius, shadowTint, motionSpeed),
    dataTable: buildDataTableTokens(),
    formField: buildFormFieldTokens(),
    select: buildSelectTokens(cornerRadius, shadowTint, motionSpeed, focusStyle),
    checkbox: buildCheckboxTokens(),
    radio: buildRadioTokens(),
    textarea: buildTextareaTokens(cornerRadius, shadowTint, motionSpeed, focusStyle),
  };

  for (const [name, tokens] of Object.entries(components)) {
    await writeDTCGFile(path.join(outputDir, `${name}.component.dtcg.json`), {
      [name]: { component: tokens },
    });
  }
}

function buildButtonTokens(cornerRadius, shadowTint, motionSpeed, focusStyle) {
  return {
    root: {
      fontFamily: '{typography.semantic.fontFamilies.sans}',
      fontWeight: '{typography.semantic.fontWeights.medium}',
      fontSize: '{typography.semantic.fontSizes.sm}',
      lineHeight: '{typography.semantic.lineHeights.normal}',
      borderRadius: `{border.semantic.radius.component.${cornerRadius}}`,
      padding: '{spacing.semantic.component.md} {spacing.semantic.component.lg}',
      transition: `all ${motionSpeed} ease`,
      cursor: 'pointer',
    },
    variants: {
      primary: {
        backgroundColor: '{color.semantic.accent.primary.light}',
        color: '{color.semantic.accent.onPrimary.light}',
        '&:hover': { backgroundColor: '{color.semantic.accent.primary.light}' },
        '&:active': { backgroundColor: '{color.semantic.accent.primary.light}' },
      },
      secondary: {
        backgroundColor: '{color.semantic.background.secondary.light}',
        color: '{color.semantic.text.primary.light}',
        border: '1px solid {color.semantic.border.default.light}',
      },
      ghost: {
        backgroundColor: 'transparent',
        color: '{color.semantic.text.primary.light}',
        '&:hover': { backgroundColor: '{color.semantic.background.tertiary.light}' },
      },
      danger: {
        backgroundColor: '{color.semantic.status.error.light}',
        color: '{color.semantic.text.inverse.light}',
      },
    },
    sizes: {
      sm: {
        fontSize: '{typography.semantic.fontSizes.xs}',
        padding: '{spacing.semantic.component.sm} {spacing.semantic.component.md}',
      },
      md: {
        fontSize: '{typography.semantic.fontSizes.sm}',
        padding: '{spacing.semantic.component.md} {spacing.semantic.component.lg}',
      },
      lg: {
        fontSize: '{typography.semantic.fontSizes.base}',
        padding: '{spacing.semantic.component.lg} {spacing.semantic.component.xl}',
      },
    },
    states: {
      focus: { boxShadow: `{shadow.semantic.focusRing.default}` },
      disabled: { opacity: 0.4, cursor: 'not-allowed' },
      loading: { position: 'relative', color: 'transparent' },
    },
  };
}

function buildInputTokens(cornerRadius, shadowTint, motionSpeed, focusStyle) {
  return {
    root: {
      fontFamily: '{typography.semantic.fontFamilies.sans}',
      fontSize: '{typography.semantic.fontSizes.sm}',
      lineHeight: '{typography.semantic.lineHeights.normal}',
      borderRadius: `{border.semantic.radius.component.${cornerRadius}}`,
      border: '1px solid {color.semantic.border.default.light}',
      backgroundColor: '{color.semantic.background.primary.light}',
      color: '{color.semantic.text.primary.light}',
      padding: '{spacing.semantic.component.sm} {spacing.semantic.component.md}',
      transition: `all ${motionSpeed} ease`,
      '&:focus': {
        outline: 'none',
        borderColor: '{color.semantic.border.focus.light}',
        boxShadow: `{shadow.semantic.focusRing.default}`,
      },
      '&::placeholder': { color: '{color.semantic.text.muted.light}' },
      '&:disabled': {
        opacity: 0.4,
        cursor: 'not-allowed',
        backgroundColor: '{color.semantic.background.secondary.light}',
      },
    },
    variants: {
      error: {
        borderColor: '{color.semantic.status.error.light}',
        '&:focus': { boxShadow: '0 0 0 3px rgb(239 68 68 / 0.4)' },
      },
      success: {
        borderColor: '{color.semantic.status.success.light}',
        '&:focus': { boxShadow: '0 0 0 3px rgb(16 185 129 / 0.4)' },
      },
    },
    sizes: {
      sm: {
        fontSize: '{typography.semantic.fontSizes.xs}',
        padding: '{spacing.semantic.component.xs} {spacing.semantic.component.sm}',
      },
      md: {
        fontSize: '{typography.semantic.fontSizes.sm}',
        padding: '{spacing.semantic.component.sm} {spacing.semantic.component.md}',
      },
      lg: {
        fontSize: '{typography.semantic.fontSizes.base}',
        padding: '{spacing.semantic.component.md} {spacing.semantic.component.lg}',
      },
    },
  };
}

function buildBadgeTokens(cornerRadius) {
  return {
    root: {
      fontFamily: '{typography.semantic.fontFamilies.sans}',
      fontWeight: '{typography.semantic.fontWeights.medium}',
      fontSize: '{typography.semantic.fontSizes.xs}',
      lineHeight: '{typography.semantic.lineHeights.normal}',
      borderRadius: `{border.semantic.radius.component.${cornerRadius}}`,
      padding: '{spacing.semantic.component.xs} {spacing.semantic.component.sm}',
      display: 'inline-flex',
      alignItems: 'center',
    },
    variants: {
      default: {
        backgroundColor: '{color.semantic.background.tertiary.light}',
        color: '{color.semantic.text.primary.light}',
      },
      success: {
        backgroundColor: '{color.semantic.status.success.light}',
        color: '{color.semantic.text.inverse.light}',
      },
      warning: {
        backgroundColor: '{color.semantic.status.warning.light}',
        color: '{color.semantic.text.inverse.light}',
      },
      error: {
        backgroundColor: '{color.semantic.status.error.light}',
        color: '{color.semantic.text.inverse.light}',
      },
      info: {
        backgroundColor: '{color.semantic.status.info.light}',
        color: '{color.semantic.text.inverse.light}',
      },
    },
    sizes: {
      sm: {
        fontSize: '{typography.semantic.fontSizes.xs}',
        padding: '{spacing.semantic.component.xs} {spacing.semantic.component.sm}',
      },
      md: {
        fontSize: '{typography.semantic.fontSizes.sm}',
        padding: '{spacing.semantic.component.xs} {spacing.semantic.component.md}',
      },
    },
  };
}

function buildAvatarTokens(cornerRadius) {
  return {
    root: {
      borderRadius: `{border.semantic.radius.component.${cornerRadius === 'full' ? 'full' : 'md'}`,
      backgroundColor: '{color.semantic.background.tertiary.light}',
      color: '{color.semantic.text.primary.light}',
      fontFamily: '{typography.semantic.fontFamilies.sans}',
      fontWeight: '{typography.semantic.fontWeights.medium}',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
    },
    sizes: {
      xs: { width: '1.5rem', height: '1.5rem', fontSize: '{typography.semantic.fontSizes.xs}' },
      sm: { width: '2rem', height: '2rem', fontSize: '{typography.semantic.fontSizes.sm}' },
      md: { width: '2.5rem', height: '2.5rem', fontSize: '{typography.semantic.fontSizes.base}' },
      lg: { width: '3rem', height: '3rem', fontSize: '{typography.semantic.fontSizes.lg}' },
      xl: { width: '4rem', height: '4rem', fontSize: '{typography.semantic.fontSizes.xl}' },
    },
    variants: {
      image: { objectFit: 'cover' },
      initials: {},
      fallback: {
        backgroundColor: '{color.semantic.accent.primary.light}',
        color: '{color.semantic.accent.onPrimary.light}',
      },
    },
  };
}

function buildCardTokens(cornerRadius, shadowTint) {
  return {
    root: {
      borderRadius: `{border.semantic.radius.component.${cornerRadius}}`,
      backgroundColor: '{color.semantic.background.primary.light}',
      border: '1px solid {color.semantic.border.default.light}',
      boxShadow: '{shadow.semantic.elevation.1}',
      overflow: 'hidden',
    },
    variants: {
      default: {},
      elevated: { boxShadow: '{shadow.semantic.elevation.3}' },
      outlined: { border: '1px solid {color.semantic.border.default.light}', boxShadow: 'none' },
      interactive: {
        transition: 'all 200ms ease',
        '&:hover': { boxShadow: '{shadow.semantic.elevation.3}', transform: 'translateY(-2px)' },
      },
    },
    sizes: {
      sm: { padding: '{spacing.semantic.component.md}' },
      md: { padding: '{spacing.semantic.component.lg}' },
      lg: { padding: '{spacing.semantic.component.xl}' },
    },
  };
}

function buildContainerTokens() {
  return {
    root: {
      width: '100%',
      marginLeft: 'auto',
      marginRight: 'auto',
      paddingLeft: '{spacing.semantic.layout.container}',
      paddingRight: '{spacing.semantic.layout.container}',
    },
    variants: {
      default: { maxWidth: '{maxWidth.semantic.standard}' },
      narrow: { maxWidth: '{maxWidth.semantic.narrow}' },
      wide: { maxWidth: '{maxWidth.semantic.wide}' },
      full: { maxWidth: '{maxWidth.semantic.full}', paddingLeft: 0, paddingRight: 0 },
    },
  };
}

function buildGridTokens() {
  return {
    root: {
      display: 'grid',
      gap: '{spacing.semantic.layout.gutter}',
    },
    variants: {
      default: { gridTemplateColumns: 'repeat(12, 1fr)' },
      autoFit: { gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' },
      autoFill: { gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))' },
    },
  };
}

function buildStackTokens() {
  return {
    root: { display: 'flex', flexDirection: 'column' },
    variants: {
      default: { gap: '{spacing.semantic.component.md}' },
      inline: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: '{spacing.semantic.component.sm}',
      },
      spaceBetween: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '{spacing.semantic.component.md}',
      },
    },
  };
}

function buildNavigationTokens() {
  return {
    root: {
      fontFamily: '{typography.semantic.fontFamilies.sans}',
      fontSize: '{typography.semantic.fontSizes.sm}',
    },
    variants: {
      sidebar: { display: 'flex', flexDirection: 'column', gap: '{spacing.semantic.component.xs}' },
      tabs: {
        display: 'flex',
        gap: '{spacing.semantic.component.md}',
        borderBottom: '1px solid {color.semantic.border.default.light}',
      },
      breadcrumbs: {
        display: 'flex',
        alignItems: 'center',
        gap: '{spacing.semantic.component.sm}',
        fontSize: '{typography.semantic.fontSizes.sm}',
      },
      pagination: { display: 'flex', gap: '{spacing.semantic.component.xs}' },
    },
  };
}

function buildModalTokens(cornerRadius, shadowTint, motionSpeed) {
  return {
    root: {
      position: 'fixed',
      inset: 0,
      zIndex: '{zIndex.semantic.modal}',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '{spacing.semantic.component.md}',
      backgroundColor: 'rgb(0 0 0 / 0.5)',
      animation: `fade-in ${motionSpeed} ease`,
    },
    content: {
      backgroundColor: '{color.semantic.background.primary.light}',
      borderRadius: `{border.semantic.radius.component.${cornerRadius}}`,
      boxShadow: '{shadow.semantic.elevation.5}',
      maxHeight: '90vh',
      overflow: 'auto',
      animation: `slide-up ${motionSpeed} ease`,
    },
    variants: {
      default: { maxWidth: '32rem' },
      confirmation: { maxWidth: '24rem' },
      form: { maxWidth: '40rem' },
      fullscreen: { maxWidth: '90vw', maxHeight: '90vh', margin: 0, borderRadius: 0 },
    },
    sizes: {
      sm: { maxWidth: '24rem' },
      md: { maxWidth: '32rem' },
      lg: { maxWidth: '48rem' },
      xl: { maxWidth: '64rem' },
    },
  };
}

function buildToastTokens(cornerRadius, shadowTint, motionSpeed) {
  return {
    root: {
      position: 'fixed',
      bottom: '{spacing.semantic.component.lg}',
      right: '{spacing.semantic.component.lg}',
      zIndex: '{zIndex.semantic.toast}',
      display: 'flex',
      alignItems: 'center',
      gap: '{spacing.semantic.component.sm}',
      padding: '{spacing.semantic.component.md} {spacing.semantic.component.lg}',
      borderRadius: `{border.semantic.radius.component.${cornerRadius}}`,
      boxShadow: '{shadow.semantic.elevation.4}',
      animation: `slide-in ${motionSpeed} ease`,
      minWidth: '20rem',
      maxWidth: '36rem',
    },
    variants: {
      success: {
        backgroundColor: '{color.semantic.status.success.light}',
        color: '{color.semantic.text.inverse.light}',
      },
      error: {
        backgroundColor: '{color.semantic.status.error.light}',
        color: '{color.semantic.text.inverse.light}',
      },
      warning: {
        backgroundColor: '{color.semantic.status.warning.light}',
        color: '{color.semantic.text.inverse.light}',
      },
      info: {
        backgroundColor: '{color.semantic.status.info.light}',
        color: '{color.semantic.text.inverse.light}',
      },
      default: {
        backgroundColor: '{color.semantic.background.primary.light}',
        color: '{color.semantic.text.primary.light}',
        border: '1px solid {color.semantic.border.default.light}',
      },
    },
    sizes: {
      sm: {
        padding: '{spacing.semantic.component.sm} {spacing.semantic.component.md}',
        minWidth: '16rem',
      },
      md: {
        padding: '{spacing.semantic.component.md} {spacing.semantic.component.lg}',
        minWidth: '20rem',
      },
    },
  };
}

function buildDataTableTokens() {
  return {
    root: {
      width: '100%',
      borderCollapse: 'collapse',
      fontSize: '{typography.semantic.fontSizes.sm}',
    },
    variants: {
      default: {},
      sortable: { '& th': { cursor: 'pointer', userSelect: 'none' } },
      selectable: { '& td:first-child, & th:first-child': { width: '3rem' } },
      expandable: { '& td:first-child, & th:first-child': { width: '2.5rem' } },
    },
    states: {
      default: {},
      loading: { opacity: 0.6 },
      empty: { textAlign: 'center', padding: '{spacing.semantic.component.xl}' },
      error: { color: '{color.semantic.status.error.light}' },
    },
  };
}

function buildFormFieldTokens() {
  return {
    root: { display: 'flex', flexDirection: 'column', gap: '{spacing.semantic.component.xs}' },
    variants: {
      default: {},
      required: {
        '& label::after': { content: '" * "', color: '{color.semantic.status.error.light}' },
      },
      error: { '& input': { borderColor: '{color.semantic.status.error.light}' } },
      success: { '& input': { borderColor: '{color.semantic.status.success.light}' } },
    },
  };
}

function buildSelectTokens(cornerRadius, shadowTint, motionSpeed, focusStyle) {
  return {
    root: {
      fontFamily: '{typography.semantic.fontFamilies.sans}',
      fontSize: '{typography.semantic.fontSizes.sm}',
      lineHeight: '{typography.semantic.lineHeights.normal}',
      borderRadius: `{border.semantic.radius.component.${cornerRadius}}`,
      border: '1px solid {color.semantic.border.default.light}',
      backgroundColor: '{color.semantic.background.primary.light}',
      color: '{color.semantic.text.primary.light}',
      padding: '{spacing.semantic.component.sm} {spacing.semantic.component.md}',
      paddingRight: '2.5rem',
      appearance: 'none',
      backgroundImage: 'url("data:image/svg+xml,...")',
      backgroundRepeat: 'no-repeat',
      backgroundPosition: 'right 0.5rem center',
      transition: `all ${motionSpeed} ease`,
      '&:focus': {
        outline: 'none',
        borderColor: '{color.semantic.border.focus.light}',
        boxShadow: `{shadow.semantic.focusRing.default}`,
      },
      '&:disabled': { opacity: 0.4, cursor: 'not-allowed' },
    },
    variants: {
      default: {},
      searchable: {},
      multi: { height: 'auto', minHeight: '2.5rem' },
    },
    sizes: {
      sm: {
        fontSize: '{typography.semantic.fontSizes.xs}',
        padding: '{spacing.semantic.component.xs} {spacing.semantic.component.sm}',
      },
      md: {
        fontSize: '{typography.semantic.fontSizes.sm}',
        padding: '{spacing.semantic.component.sm} {spacing.semantic.component.md}',
      },
      lg: {
        fontSize: '{typography.semantic.fontSizes.base}',
        padding: '{spacing.semantic.component.md} {spacing.semantic.component.lg}',
      },
    },
  };
}

function buildCheckboxTokens() {
  return {
    root: {
      width: '1.25rem',
      height: '1.25rem',
      borderRadius: '0.25rem',
      border: '2px solid {color.semantic.border.default.light}',
      backgroundColor: '{color.semantic.background.primary.light}',
      appearance: 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'all 100ms ease',
      '&:checked': {
        backgroundColor: '{color.semantic.accent.primary.light}',
        borderColor: '{color.semantic.accent.primary.light}',
      },
      '&:focus': { outline: 'none', boxShadow: `{shadow.semantic.focusRing.default}` },
      '&:disabled': { opacity: 0.4, cursor: 'not-allowed' },
    },
    variants: {
      default: {},
      indeterminate: {
        '&:indeterminate': {
          backgroundColor: '{color.semantic.accent.primary.light}',
          borderColor: '{color.semantic.accent.primary.light}',
        },
      },
    },
    sizes: {
      sm: { width: '1rem', height: '1rem' },
      md: { width: '1.25rem', height: '1.25rem' },
    },
  };
}

function buildRadioTokens() {
  return {
    root: {
      width: '1.25rem',
      height: '1.25rem',
      borderRadius: '50%',
      border: '2px solid {color.semantic.border.default.light}',
      backgroundColor: '{color.semantic.background.primary.light}',
      appearance: 'none',
      transition: 'all 100ms ease',
      '&:checked': { borderColor: '{color.semantic.accent.primary.light}' },
      '&:checked::before': {
        content: '""',
        display: 'block',
        width: '0.5rem',
        height: '0.5rem',
        borderRadius: '50%',
        backgroundColor: '{color.semantic.accent.primary.light}',
      },
      '&:focus': { outline: 'none', boxShadow: `{shadow.semantic.focusRing.default}` },
      '&:disabled': { opacity: 0.4, cursor: 'not-allowed' },
    },
    variants: {
      default: {},
      inline: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: '{spacing.semantic.component.sm}',
      },
    },
    sizes: {
      sm: { width: '1rem', height: '1rem' },
      md: { width: '1.25rem', height: '1.25rem' },
    },
  };
}

function buildTextareaTokens(cornerRadius, shadowTint, motionSpeed, focusStyle) {
  return {
    root: {
      fontFamily: '{typography.semantic.fontFamilies.sans}',
      fontSize: '{typography.semantic.fontSizes.sm}',
      lineHeight: '{typography.semantic.lineHeights.normal}',
      borderRadius: `{border.semantic.radius.component.${cornerRadius}}`,
      border: '1px solid {color.semantic.border.default.light}',
      backgroundColor: '{color.semantic.background.primary.light}',
      color: '{color.semantic.text.primary.light}',
      padding: '{spacing.semantic.component.sm} {spacing.semantic.component.md}',
      transition: `all ${motionSpeed} ease`,
      resize: 'vertical',
      minHeight: '6rem',
      '&:focus': {
        outline: 'none',
        borderColor: '{color.semantic.border.focus.light}',
        boxShadow: `{shadow.semantic.focusRing.default}`,
      },
      '&::placeholder': { color: '{color.semantic.text.muted.light}' },
      '&:disabled': {
        opacity: 0.4,
        cursor: 'not-allowed',
        backgroundColor: '{color.semantic.background.secondary.light}',
      },
    },
    variants: {
      default: {},
      resizable: { resize: 'both' },
      autoGrow: { resize: 'none' },
    },
    sizes: {
      sm: {
        fontSize: '{typography.semantic.fontSizes.xs}',
        padding: '{spacing.semantic.component.xs} {spacing.semantic.component.sm}',
        minHeight: '4rem',
      },
      md: {
        fontSize: '{typography.semantic.fontSizes.sm}',
        padding: '{spacing.semantic.component.sm} {spacing.semantic.component.md}',
        minHeight: '6rem',
      },
      lg: {
        fontSize: '{typography.semantic.fontSizes.base}',
        padding: '{spacing.semantic.component.md} {spacing.semantic.component.lg}',
        minHeight: '8rem',
      },
    },
  };
}

// ============================================================================
// TOKEN CONTRAST METADATA (D1.2)
// ============================================================================

function luminance(r, g, b) {
  const rgb = [r, g, b].map(v => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}

function contrastRatio(rgb1, rgb2) {
  const L1 = luminance(rgb1[0], rgb1[1], rgb1[2]);
  const L2 = luminance(rgb2[0], rgb2[1], rgb2[2]);
  const lighter = Math.max(L1, L2);
  const darker = Math.min(L1, L2);
  return (lighter + 0.05) / (darker + 0.05);
}

function parseTokenColor(value) {
  // Handle hex, rgb, hsl, etc.
  if (typeof value !== 'string') return null;
  const hexMatch = value.match(/^#([0-9a-fA-F]{6})$/);
  if (hexMatch) {
    const hex = hexMatch[1];
    return [
      parseInt(hex.slice(0, 2), 16),
      parseInt(hex.slice(2, 4), 16),
      parseInt(hex.slice(4, 6), 16),
    ];
  }
  const rgbMatch = value.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (rgbMatch) return [parseInt(rgbMatch[1]), parseInt(rgbMatch[2]), parseInt(rgbMatch[3])];
  return null;
}

function getWCAGLevel(ratio, isLargeText) {
  const aa = isLargeText ? 3 : 4.5;
  const aaa = isLargeText ? 4.5 : 7;
  if (ratio >= aaa) return 'AAA';
  if (ratio >= aa) return 'AA';
  return 'FAIL';
}

function deepMerge(target, source) {
  for (const key of Object.keys(source)) {
    if (
      source[key] &&
      typeof source[key] === 'object' &&
      !source[key].$type &&
      !Array.isArray(source[key])
    ) {
      if (!target[key]) target[key] = {};
      deepMerge(target[key], source[key]);
    } else {
      target[key] = source[key];
    }
  }
}

async function generateContrastMetadata(tokens, outputDir, project) {
  console.log('  Generando metadata de contraste para ' + project + '...');

  // Load primitive tokens to resolve references
  const primitiveDir = path.join(outputDir, project, 'tokens', 'primitive');
  const primitiveTokens = {};
  if (await fs.pathExists(primitiveDir)) {
    const primitiveFiles = await fs.readdir(primitiveDir);
    for (const file of primitiveFiles) {
      if (file.endsWith('.dtcg.json')) {
        const tokenData = await fs.readJson(path.join(primitiveDir, file));
        deepMerge(primitiveTokens, tokenData);
      }
    }
  }

  // Function to resolve token references
  function resolveColorValue(val, allTokens) {
    if (typeof val !== 'string') return val;
    // Check for reference like {color.primitive.stone.50}
    const refMatch = val.match(/^\{(.+)\}$/);
    if (refMatch) {
      const refPath = refMatch[1].split('.');
      let current = allTokens;
      for (const part of refPath) {
        if (current && current[part]) {
          current = current[part];
        } else {
          return val; // Can't resolve
        }
      }
      // If resolved value is also a reference, recurse
      if (typeof current === 'object' && current.$value) {
        return resolveColorValue(current.$value, allTokens);
      }
      return current;
    }
    return val;
  }

  // Extract color tokens from all levels
  const colors = {};

  // Flatten all color tokens
  function extractColors(obj, prefix = '') {
    for (const [key, value] of Object.entries(obj)) {
      const fullKey = prefix ? prefix + '.' + key : key;
      if (value && typeof value === 'object' && value.$value && value.$type === 'color') {
        // Resolve reference if needed
        const resolved = resolveColorValue(value.$value, tokens);
        colors[fullKey] = resolved;
      } else if (value && typeof value === 'object' && !value.$type) {
        extractColors(value, fullKey);
      }
    }
  }

  // Combine all tokens for reference resolution
  const allTokens = { ...tokens };
  if (primitiveTokens.color) {
    if (!allTokens.color) allTokens.color = {};
    allTokens.color.primitive = primitiveTokens.color.primitive;
  }

  if (tokens.color) extractColors(tokens.color);

  // Define semantic pairs to check (fg/bg roles)
  // Check both dark and light modes
  const modes = ['dark', 'light'];
  const basePairs = [
    // Text on background
    {
      fg: 'semantic.text.primary',
      bg: 'semantic.background.primary',
      context: 'body',
      large: false,
    },
    {
      fg: 'semantic.text.secondary',
      bg: 'semantic.background.primary',
      context: 'body-muted',
      large: false,
    },
    {
      fg: 'semantic.text.muted',
      bg: 'semantic.background.primary',
      context: 'caption',
      large: false,
    },
    {
      fg: 'semantic.text.primary',
      bg: 'semantic.background.secondary',
      context: 'body-on-secondary',
      large: false,
    },
    {
      fg: 'semantic.text.secondary',
      bg: 'semantic.background.secondary',
      context: 'body-muted-on-secondary',
      large: false,
    },
    {
      fg: 'semantic.text.on-accent',
      bg: 'semantic.accent.primary',
      context: 'button-primary',
      large: true,
    },
    {
      fg: 'semantic.text.on-accent',
      bg: 'semantic.accent.secondary',
      context: 'button-secondary',
      large: true,
    },
    // Border
    {
      fg: 'semantic.border.default',
      bg: 'semantic.background.primary',
      context: 'border',
      large: false,
    },
    {
      fg: 'semantic.border.focus',
      bg: 'semantic.background.primary',
      context: 'focus-ring',
      large: false,
    },
    // Status
    {
      fg: 'semantic.status.success',
      bg: 'semantic.background.primary',
      context: 'status-success',
      large: false,
    },
    {
      fg: 'semantic.status.warning',
      bg: 'semantic.background.primary',
      context: 'status-warning',
      large: false,
    },
    {
      fg: 'semantic.status.error',
      bg: 'semantic.background.primary',
      context: 'status-error',
      large: false,
    },
    // Component specific
    {
      fg: 'semantic.text.primary',
      bg: 'semantic.background.tertiary',
      context: 'card-body',
      large: false,
    },
    {
      fg: 'semantic.text.muted',
      bg: 'semantic.background.tertiary',
      context: 'card-meta',
      large: false,
    },
  ];

  const semanticPairs = [];
  for (const mode of modes) {
    for (const pair of basePairs) {
      semanticPairs.push({
        fg: pair.fg + '.' + mode,
        bg: pair.bg + '.' + mode,
        context: pair.context + '-' + mode,
        large: pair.large,
      });
    }
  }

  const metadata = {
    project,
    generatedAt: new Date().toISOString(),
    pairs: [],
    summary: { pass: 0, fail: 0, warn: 0 },
  };

  for (const pair of semanticPairs) {
    const fgVal = colors[pair.fg];
    const bgVal = colors[pair.bg];

    if (!fgVal || !bgVal) {
      metadata.pairs.push({
        fg: pair.fg,
        bg: pair.bg,
        context: pair.context,
        status: 'MISSING_TOKEN',
        note: 'One or both tokens not defined',
      });
      continue;
    }

    const fgRgb = parseTokenColor(fgVal);
    const bgRgb = parseTokenColor(bgVal);

    if (!fgRgb || !bgRgb) {
      metadata.pairs.push({
        fg: pair.fg,
        bg: pair.bg,
        context: pair.context,
        status: 'PARSE_ERROR',
        note: 'Could not parse color values',
      });
      continue;
    }

    const ratio = contrastRatio(fgRgb, bgRgb);
    const level = getWCAGLevel(ratio, pair.large);
    const required = pair.large ? 3 : 4.5;
    const passes = ratio >= required;

    metadata.pairs.push({
      fg: pair.fg,
      bg: pair.bg,
      fgValue: fgVal,
      bgValue: bgVal,
      context: pair.context,
      isLargeText: pair.large,
      ratio: Math.round(ratio * 100) / 100,
      required,
      wcagLevel: level,
      passes,
      recommendation: passes ? null : suggestAlternative(fgRgb, bgRgb, pair.large, colors),
    });

    if (passes) metadata.summary.pass++;
    else metadata.summary.fail++;
  }

  // Write metadata file
  const metaPath = path.join(outputDir, project, 'contrast-metadata.json');
  await fs.writeJson(metaPath, metadata, { spaces: 2 });

  // Also add to tokens.resolved.json if exists
  const resolvedPath = path.join(outputDir, project, 'tokens.resolved.json');
  if (await fs.pathExists(resolvedPath)) {
    const resolved = await fs.readJson(resolvedPath);
    resolved.contrastMetadata = metadata;
    await fs.writeJson(resolvedPath, resolved, { spaces: 2 });
  }

  console.log('    PASS: ' + metadata.summary.pass + ', FAIL: ' + metadata.summary.fail);
  return metadata;
}

function suggestAlternative(fgRgb, bgRgb, isLarge, colors) {
  // Simple suggestion: lighten/darken foreground
  const targetRatio = isLarge ? 3 : 4.5;
  const currentBg = bgRgb;
  const currentL = luminance(bgRgb[0], bgRgb[1], bgRgb[2]);

  // Try to find a similar token that works
  for (const [tokenPath, tokenVal] of Object.entries(colors)) {
    const testRgb = parseTokenColor(tokenVal);
    if (!testRgb) continue;
    const ratio = contrastRatio(testRgb, currentBg);
    if (ratio >= targetRatio) {
      // Check if similar lightness (within 20%)
      const testL = luminance(testRgb[0], testRgb[1], testRgb[2]);
      if (Math.abs(testL - currentL) < 0.2) {
        return { token: tokenPath, value: tokenVal, ratio: Math.round(ratio * 100) / 100 };
      }
    }
  }
  return null;
}

async function writeDTCGFile(filePath, tokens) {
  await fs.writeJson(filePath, tokens, { spaces: 2 });
}

async function writeVersionFile(project, outputDir, builtLevels) {
  const version = {
    project,
    version: '1.0.0',
    builtAt: new Date().toISOString(),
    levels: builtLevels,
    platforms: ['flat'],
  };

  await fs.writeJson(path.join(outputDir, project, 'version.json'), version, { spaces: 2 });
}
