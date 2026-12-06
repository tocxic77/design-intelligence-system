/**
 * Laravel Integration Tailwind Module
 * Generates Tailwind v3 and v4 configs from tokens
 */

import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function generateTailwind(options) {
  const { project, version, outputDir } = options;
  
  const rootDir = path.join(__dirname, '..', '..', '..');
  const projectDir = path.join(rootDir, 'PROJECT_SYSTEMS', project);
  const tokenDir = path.join(rootDir, 'TOOLKIT', 'design-tokens', 'dist', project, 'tokens', 'semantic');
  const distDir = outputDir || path.join(rootDir, 'TOOLKIT', 'design-tokens', 'dist', project);
  
  const tokens = await loadAllTokens(tokenDir);
  const flat = flattenTokens(tokens);
  
  const results = [];
  
  if (version === 'v3' || version === 'both') {
    await generateTailwindV3(flat, distDir);
    results.push('v3');
  }
  
  if (version === 'v4' || version === 'both') {
    await generateTailwindV4(flat, distDir);
    results.push('v4');
  }
  
  // Always generate CSS variables
  await generateCSSVariables(flat, distDir);
  
  return { version: results.join(', '), outputDir: distDir };
}

async function loadAllTokens(tokenDir) {
  const tokens = {};
  
  if (!await fs.pathExists(tokenDir)) return tokens;
  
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

async function generateTailwindV3(flat, outputDir) {
  const config = {
    content: [
      './resources/views/**/*.blade.php',
      './resources/js/**/*.{js,ts,vue}',
      './app/**/*.php'
    ],
    darkMode: 'class',
    theme: {
      extend: {}
    },
    plugins: []
  };
  
  // Map tokens to Tailwind theme
  for (const [key, value] of Object.entries(flat)) {
    const parts = key.split('.');
    if (parts.length < 2) continue;
    
    const category = parts[0];
    const subCategory = parts[1];
    const rest = parts.slice(2).join('-');
    
    if (!config.theme.extend[category]) {
      config.theme.extend[category] = {};
    }
    
    if (!config.theme.extend[category][subCategory]) {
      config.theme.extend[category][subCategory] = {};
    }
    
    const cssVar = key.replace(/\./g, '-');
    config.theme.extend[category][subCategory][rest] = `var(--${cssVar})`;
  }
  
  const configJS = `// Tailwind v3 Config - Generated from Design Tokens
/** @type {import('tailwindcss').Config} */
module.exports = ${JSON.stringify(config, null, 2)};
`;
  
  await fs.writeFile(path.join(outputDir, 'tailwind.config.js'), configJS);
  
  // Preset
  const preset = {
    ...config,
    content: [
      '../../resources/views/**/*.blade.php',
      '../../resources/js/**/*.{js,ts,vue}',
      '../../app/**/*.php'
    ]
  };
  
  const presetJS = `// Tailwind v3 Preset
/** @type {import('tailwindcss').Config} */
module.exports = ${JSON.stringify(preset, null, 2)};
`;
  
  await fs.writeFile(path.join(outputDir, 'tailwind.preset.js'), presetJS);
}

async function generateTailwindV4(flat, outputDir) {
  let themeCSS = '@import "tailwindcss";\n\n';
  themeCSS += '@theme {\n';
  
  for (const [key, value] of Object.entries(flat).sort()) {
    const twKey = key.replace(/\./g, '-');
    themeCSS += `  --${twKey}: ${formatCSSValue(value)};\n`;
  }
  
  themeCSS += '}\n\n';
  themeCSS += '@custom-variant dark (&:where(.dark, .dark *));\n\n';
  
  // Utility classes
  themeCSS += '/* Semantic utilities */\n';
  themeCSS += '@utility bg-primary { background-color: var(--color-semantic-background-primary); }\n';
  themeCSS += '@utility bg-secondary { background-color: var(--color-semantic-background-secondary); }\n';
  themeCSS += '@utility text-primary { color: var(--color-semantic-text-primary); }\n';
  themeCSS += '@utility text-secondary { color: var(--color-semantic-text-secondary); }\n';
  themeCSS += '@utility border-primary { border-color: var(--color-semantic-border-default); }\n';
  themeCSS += '@utility focus-ring { box-shadow: var(--shadow-semantic-focusRing-default); }\n';
  themeCSS += '@utility radius-component { border-radius: var(--border-semantic-radius-component-md); }\n';
  
  await fs.writeFile(path.join(outputDir, 'theme.css'), themeCSS);
  
  // Globals
  let globalsCSS = '@import "./theme.css";\n\n';
  globalsCSS += '@layer base {\n';
  globalsCSS += '  :root {\n';
  globalsCSS += '    /* Light mode (default) */\n';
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

async function generateCSSVariables(flat, outputDir) {
  let css = ':root {\n';
  
  for (const [key, value] of Object.entries(flat).sort()) {
    const cssVar = key.replace(/\./g, '-');
    css += `  --${cssVar}: ${formatCSSValue(value)};\n`;
  }
  
  css += '}\n\n';
  
  css += '.dark {\n';
  for (const [key, value] of Object.entries(flat).sort()) {
    const cssVar = key.replace(/\./g, '-');
    // In real implementation, would use dark-specific values
    css += `  --${cssVar}: ${formatCSSValue(value)};\n`;
  }
  css += '}\n';
  
  await fs.writeFile(path.join(outputDir, 'variables.css'), css);
}

function formatCSSValue(value) {
  if (typeof value === 'string') return value;
  if (typeof value === 'number') return String(value);
  return JSON.stringify(value);
}