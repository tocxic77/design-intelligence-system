/**
 * Design Tokens Adapters Module
 * Generates platform-specific output from semantic tokens
 */

import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function generateAdapters(options) {
  const { project, platforms, outputDir } = options;

  const tokenDir = path.join(outputDir, project, 'tokens', 'semantic');
  const distDir = path.join(outputDir, project);

  // Load all semantic tokens
  const tokens = await loadAllTokens(tokenDir);

  const results = { platforms: [], outputDir: distDir };

  for (const platform of platforms) {
    const platformDir = path.join(distDir, platform);
    await fs.ensureDir(platformDir);

    if (platform === 'css') {
      await generateCSSAdapter(tokens, platformDir);
      results.platforms.push('css');
    } else if (platform === 'tailwind-v3') {
      await generateTailwindV3Adapter(tokens, platformDir);
      results.platforms.push('tailwind-v3');
    } else if (platform === 'tailwind-v4') {
      await generateTailwindV4Adapter(tokens, platformDir);
      results.platforms.push('tailwind-v4');
    } else if (platform === 'js') {
      await generateJSAdapter(tokens, platformDir);
      results.platforms.push('js');
    } else if (platform === 'json') {
      await generateJSONAdapter(tokens, platformDir);
      results.platforms.push('json');
    } else if (platform === 'scss') {
      await generateSCSSAdapter(tokens, platformDir);
      results.platforms.push('scss');
    } else if (platform === 'flat') {
      // Flat platform: escribe los archivos de plataforma directamente en la raíz de salida
      await generateCSSAdapter(tokens, distDir);
      await generateTailwindV3Adapter(tokens, distDir);
      await generateTailwindV4Adapter(tokens, distDir);
      results.platforms.push('flat');
    }
  }

  return results;
}

async function loadAllTokens(tokenDir) {
  const tokens = {};
  const files = await fs.readdir(tokenDir);

  for (const file of files) {
    if (file.endsWith('.dtcg.json')) {
      const content = await fs.readJson(path.join(tokenDir, file));
      Object.assign(tokens, content);
    }
  }

  return tokens;
}

function flattenTokens(tokens, prefix = '') {
  const result = {};

  for (const [key, value] of Object.entries(tokens)) {
    const newKey = prefix ? `${prefix}.${key}` : key;

    if (value && typeof value === 'object' && '$value' in value) {
      result[newKey] = value.$value;
    } else if (value && typeof value === 'object') {
      Object.assign(result, flattenTokens(value, newKey));
    }
  }

  return result;
}

async function generateCSSAdapter(tokens, outputDir) {
  const flat = flattenTokens(tokens);

  let css = ':root {\n';

  // Sort keys for consistent output
  for (const key of Object.keys(flat).sort()) {
    const value = flat[key];
    const cssVar = key.replace(/\./g, '-');
    css += `  --${cssVar}: ${formatCSSValue(value)};\n`;
  }

  css += '}\n\n';

  // Dark mode
  css += '@media (prefers-color-scheme: dark) {\n';
  css += '  :root {\n';

  // For dark mode, we'd need to swap light/dark values
  // This is simplified - in reality would use .dark class
  css += '  }\n';
  css += '}\n\n';

  // .dark class for manual dark mode
  css += '.dark {\n';
  for (const key of Object.keys(flat).sort()) {
    const value = flat[key];
    const cssVar = key.replace(/\./g, '-');
    // In real implementation, would use dark-specific values
    css += `  --${cssVar}: ${formatCSSValue(value)};\n`;
  }
  css += '}\n';

  await fs.writeFile(path.join(outputDir, 'variables.css'), css);
}

function formatCSSValue(value) {
  if (typeof value === 'string') {
    // Already formatted
    return value;
  }
  if (typeof value === 'number') {
    return `${value}`;
  }
  if (typeof value === 'object') {
    return JSON.stringify(value);
  }
  return String(value);
}

async function generateTailwindV3Adapter(tokens, outputDir) {
  const flat = flattenTokens(tokens);

  const config = {
    content: [
      './resources/views/**/*.blade.php',
      './resources/js/**/*.{js,ts,vue}',
      './app/**/*.php',
    ],
    darkMode: 'class',
    theme: {
      extend: {},
    },
    plugins: [],
  };

  // Map tokens to Tailwind theme
  for (const [key, value] of Object.entries(flat)) {
    const parts = key.split('.');
    const category = parts[0];
    const subCategory = parts[1];
    const rest = parts.slice(2).join('.');

    const twKey = `${category}.${subCategory}.${rest}`.replace(/\./g, '-');

    if (!config.theme.extend[category]) {
      config.theme.extend[category] = {};
    }

    if (!config.theme.extend[category][subCategory]) {
      config.theme.extend[category][subCategory] = {};
    }

    config.theme.extend[category][subCategory][rest] = `var(--${twKey})`;
  }

  // Write tailwind.config.js
  const configJS = `// Tailwind v3 Config - Generated from Design Tokens
/** @type {import('tailwindcss').Config} */
module.exports = ${JSON.stringify(config, null, 2)};
`;

  await fs.writeFile(path.join(outputDir, 'tailwind.config.js'), configJS);

  // Write tailwind.preset.js
  const preset = {
    ...config,
    content: [
      '../../resources/views/**/*.blade.php',
      '../../resources/js/**/*.{js,ts,vue}',
      '../../app/**/*.php',
    ],
  };

  const presetJS = `// Tailwind v3 Preset - For package consumers
/** @type {import('tailwindcss').Config} */
module.exports = ${JSON.stringify(preset, null, 2)};
`;

  await fs.writeFile(path.join(outputDir, 'tailwind.preset.js'), presetJS);
}

async function generateTailwindV4Adapter(tokens, outputDir) {
  const flat = flattenTokens(tokens);

  // Theme.css with @theme directive
  let themeCSS = '@import "tailwindcss";\n\n';
  themeCSS += '@theme {\n';

  for (const [key, value] of Object.entries(flat).sort()) {
    const twKey = key.replace(/\./g, '-');
    themeCSS += `  --${twKey}: ${formatCSSValue(value)};\n`;
  }

  themeCSS += '}\n\n';

  // Dark mode variant
  themeCSS += '@custom-variant dark (&:where(.dark, .dark *));\n\n';

  // Utility classes for semantic tokens
  themeCSS += '/* Semantic utility classes */\n';
  themeCSS +=
    '@utility bg-primary { background-color: var(--color-semantic-background-primary); }\n';
  themeCSS += '@utility text-primary { color: var(--color-semantic-text-primary); }\n';
  themeCSS += '@utility border-primary { border-color: var(--color-semantic-border-default); }\n';
  themeCSS += '@utility focus-ring { box-shadow: var(--shadow-semantic-focusRing-default); }\n';

  await fs.writeFile(path.join(outputDir, 'theme.css'), themeCSS);

  // Globals.css
  let globalsCSS = '@import "./theme.css";\n\n';
  globalsCSS += '@layer base {\n';
  globalsCSS += '  :root {\n';
  globalsCSS += '    /* Light mode values (default) */\n';
  globalsCSS += '  }\n\n';
  globalsCSS += '  .dark {\n';
  globalsCSS += '    /* Dark mode overrides */\n';
  globalsCSS += '  }\n';
  globalsCSS += '}\n\n';
  globalsCSS += '@layer components {\n';
  globalsCSS += '  /* Component utilities */\n';
  globalsCSS += '}\n';

  await fs.writeFile(path.join(outputDir, 'globals.css'), globalsCSS);
}

async function generateJSAdapter(tokens, outputDir) {
  const flat = flattenTokens(tokens);

  // ESM
  const esm = `// Design Tokens - ESM Module
// Generated from DTCG tokens

export const tokens = ${JSON.stringify(flat, null, 2)};

export default tokens;
`;

  await fs.writeFile(path.join(outputDir, 'tokens.js'), esm);

  // CJS
  const cjs = `// Design Tokens - CommonJS Module
// Generated from DTCG tokens

module.exports = ${JSON.stringify(flat, null, 2)};
`;

  await fs.writeFile(path.join(outputDir, 'tokens.cjs'), cjs);

  // TypeScript types
  const types = generateTypeScriptTypes(flat);
  await fs.writeFile(path.join(outputDir, 'tokens.d.ts'), types);
}

function generateTypeScriptTypes(flat) {
  let types = '// Design Tokens - TypeScript Types\n// Generated from DTCG tokens\n\n';
  types += 'export interface DesignTokens {\n';

  for (const key of Object.keys(flat).sort()) {
    const value = flat[key];
    const tsKey = key.replace(/\./g, '_');
    const type =
      typeof value === 'string' ? 'string' : typeof value === 'number' ? 'number' : 'any';
    types += `  ${tsKey}: ${type};\n`;
  }

  types += '}\n\n';
  types += 'export const tokens: DesignTokens;\n\n';
  types += 'export default tokens;\n';

  return types;
}

async function generateJSONAdapter(tokens, outputDir) {
  const flat = flattenTokens(tokens);

  await fs.writeJson(path.join(outputDir, 'tokens.json'), flat, { spaces: 2 });
}

async function generateSCSSAdapter(tokens, outputDir) {
  const flat = flattenTokens(tokens);

  let scss = '// Design Tokens - Sass Map\n// Generated from DTCG tokens\n\n';
  scss += '$tokens: (\n';

  for (const [key, value] of Object.entries(flat).sort()) {
    const scssKey = key.replace(/\./g, '-');
    const formatted = formatSCSSValue(value);
    scss += `  '${scssKey}': ${formatted},\n`;
  }

  scss += ');\n\n';

  // Helper functions
  scss += '@function token($key) {\n';
  scss += '  @return map-get($tokens, $key);\n';
  scss += '}\n\n';

  scss += '@function token-get($keys...) {\n';
  scss += '  $result: $tokens;\n';
  scss += '  @each $key in $keys {\n';
  scss += '    $result: map-get($result, $key);\n';
  scss += '  }\n';
  scss += '  @return $result;\n';
  scss += '}\n\n';

  // Variable assignments for easy use
  scss += '// CSS Custom Property helpers\n';
  scss += '@function var($key) {\n';
  scss += '  @return var(--#{$key});\n';
  scss += '}\n\n';

  scss += '$colors: map-get($tokens, color-semantic-*);\n';
  scss += '$spacing: map-get($tokens, spacing-semantic-*);\n';
  scss += '$typography: map-get($tokens, typography-semantic-*);\n';
  scss += '$shadows: map-get($tokens, shadow-semantic-*);\n';
  scss += '$radius: map-get($tokens, border-semantic-radius-*);\n';
  scss += '$motion: map-get($tokens, motion-semantic-*);\n';
  scss += '$z-index: map-get($tokens, zIndex-semantic-*);\n';
  scss += '$max-width: map-get($tokens, maxWidth-semantic-*);\n';

  await fs.writeFile(path.join(outputDir, '_tokens.scss'), scss);
}

function formatSCSSValue(value) {
  if (typeof value === 'string') {
    // Check if it's a CSS var reference
    if (value.includes('var(')) {
      return `#{$key}`; // Will be replaced
    }
    return `"${value}"`;
  }
  if (typeof value === 'number') {
    return `${value}`;
  }
  return `"${String(value)}"`;
}
