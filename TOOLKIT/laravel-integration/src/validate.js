/**
 * Laravel Integration Validation Module
 * Validates Blade components, Tailwind config, assets, and token compliance
 */

import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function validateImplementation(options) {
  const { project, layer, url } = options;
  
  const projectDir = path.join(process.cwd(), 'PROJECT_SYSTEMS', project);
  const laravelDir = path.join(projectDir, '..', '..'); // Assuming Laravel at root
  const errors = [];
  const warnings = [];
  
  if (layer === 'all' || layer === 'blade') {
    await validateBladeComponents(laravelDir, errors, warnings);
  }
  
  if (layer === 'all' || layer === 'tailwind') {
    await validateTailwindConfig(laravelDir, errors, warnings);
  }
  
  if (layer === 'all' || layer === 'assets') {
    await validateAssets(laravelDir, errors, warnings);
  }
  
  if (layer === 'all' || layer === 'tokens') {
    if (url) {
      await validateTokenCompliance(url, projectDir, errors, warnings);
    } else {
      warnings.push('Token compliance validation requires --url parameter');
    }
  }
  
  return { errors, warnings };
}

async function validateBladeComponents(laravelDir, errors, warnings) {
  const componentsDir = path.join(laravelDir, 'resources', 'views', 'components');
  
  if (!await fs.pathExists(componentsDir)) {
    warnings.push('Blade components directory not found');
    return;
  }
  
  const categories = ['ui', 'layout', 'composite', 'forms'];
  
  for (const category of categories) {
    const catDir = path.join(componentsDir, category);
    if (!await fs.pathExists(catDir)) continue;
    
    const files = await fs.readdir(catDir);
    for (const file of files) {
      if (file.endsWith('.blade.php')) {
        const content = await fs.readFile(path.join(catDir, file), 'utf-8');
        const fileErrors = validateBladeComponent(content, `${category}/${file}`);
        errors.push(...fileErrors);
      }
    }
  }
}

function validateBladeComponent(content, fileName) {
  const errors = [];
  
  // Check for @props
  if (!content.includes('@props')) {
    errors.push(`${fileName}: Missing @props declaration`);
  }
  
  // Check for hardcoded colors
  const hardcodedColors = content.match(/(bg|text|border|ring)-(red|blue|green|yellow|purple|pink|indigo|gray|slate|zinc|neutral|stone)-\d+/g) || [];
  for (const match of hardcodedColors) {
    errors.push(`${fileName}: Hardcoded color class "${match}" - should use semantic tokens`);
  }
  
  // Check for hardcoded spacing
  const hardcodedSpacing = content.match(/(p|m|gap|space)-[xy]?-\d+/g) || [];
  for (const match of hardcodedSpacing) {
    // Allow 0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24, 32
    const num = parseInt(match.match(/\d+/)?.[0] || '0');
    if (![0,1,2,3,4,5,6,8,10,12,16,20,24,32].includes(num)) {
      warnings.push(`${fileName}: Non-standard spacing "${match}"`);
    }
  }
  
  // Check for hardcoded border radius
  const hardcodedRadius = content.match(/rounded-(none|sm|md|lg|xl|2xl|full)/g) || [];
  // These are actually OK - they map to tokens
  
  // Check for focus styles
  if (!content.includes('focus:') && !content.includes('focus-visible:')) {
    warnings.push(`${fileName}: No focus styles found`);
  }
  
  // Check for form labels (inputs)
  if (fileName.includes('input') || fileName.includes('form-field')) {
    if (!content.includes('label') && !content.includes('aria-label') && !content.includes('aria-labelledby')) {
      errors.push(`${fileName}: Missing accessible label`);
    }
  }
  
  // Check for alt on images
  const imgTags = content.match(/<img[^>]*>/g) || [];
  for (const img of imgTags) {
    if (!img.includes('alt=')) {
      errors.push(`${fileName}: Image missing alt attribute`);
    }
  }
  
  // Check for $attributes merge
  if (!content.includes('$attributes->merge')) {
    warnings.push(`${fileName}: Not using \$attributes->merge()`);
  }
  
  return errors;
}

async function validateTailwindConfig(laravelDir, errors, warnings) {
  const configPath = path.join(laravelDir, 'tailwind.config.js');
  const presetPath = path.join(laravelDir, 'tailwind.preset.js');
  const themeCssPath = path.join(laravelDir, 'theme.css');
  const globalsCssPath = path.join(laravelDir, 'globals.css');
  const variablesCssPath = path.join(laravelDir, 'resources', 'css', 'variables.css');
  
  // Check Tailwind v3
  if (await fs.pathExists(configPath)) {
    const content = await fs.readFile(configPath, 'utf-8');
    
    if (!content.includes("darkMode: 'class'")) {
      errors.push('tailwind.config.js: Missing darkMode: "class"');
    }
    
    if (!content.includes('theme.extend')) {
      warnings.push('tailwind.config.js: No theme.extend found');
    }
    
    // Check for raw values (should be CSS vars)
    const rawValues = content.match(/['"]([0-9]+(px|rem|em|%|#[0-9a-fA-F]{3,8}))['"]/g) || [];
    for (const match of rawValues) {
      if (!match.includes('var(')) {
        warnings.push(`tailwind.config.js: Possible raw value "${match}"`);
      }
    }
  }
  
  // Check Tailwind v4
  if (await fs.pathExists(themeCssPath)) {
    const content = await fs.readFile(themeCssPath, 'utf-8');
    
    if (!content.includes('@import "tailwindcss"') && !content.includes("@import 'tailwindcss'")) {
      errors.push('theme.css: Missing @import "tailwindcss"');
    }
    
    if (!content.includes('@theme')) {
      warnings.push('theme.css: No @theme directive found');
    }
    
    if (!content.includes('@custom-variant dark')) {
      warnings.push('theme.css: Missing dark mode variant');
    }
  }
  
  // Check variables.css
  if (await fs.pathExists(variablesCssPath)) {
    const content = await fs.readFile(variablesCssPath, 'utf-8');
    
    if (!content.includes(':root')) {
      errors.push('variables.css: Missing :root selector');
    }
    
    if (!content.includes('.dark')) {
      warnings.push('variables.css: Missing .dark selector for dark mode');
    }
  }
}

async function validateAssets(laravelDir, errors, warnings) {
  const publicDir = path.join(laravelDir, 'public');
  
  // Check fonts
  const fontsDir = path.join(publicDir, 'fonts');
  if (!await fs.pathExists(fontsDir)) {
    warnings.push('public/fonts directory not found');
  } else {
    const fontFiles = await fs.readdir(fontsDir);
    const woff2Files = fontFiles.filter(f => f.endsWith('.woff2'));
    if (woff2Files.length === 0) {
      warnings.push('No WOFF2 fonts found in public/fonts');
    }
  }
  
  // Check fonts.css
  const fontsCssPath = path.join(publicDir, 'css', 'fonts.css');
  if (!await fs.pathExists(fontsCssPath)) {
    warnings.push('public/css/fonts.css not found');
  }
  
  // Check icons
  const iconsDir = path.join(publicDir, 'icons');
  if (!await fs.pathExists(iconsDir)) {
    warnings.push('public/icons directory not found');
  } else {
    const spritePath = path.join(iconsDir, 'sprite.svg');
    if (!await fs.pathExists(spritePath)) {
      warnings.push('Icon sprite (sprite.svg) not found');
    }
  }
  
  // Check images
  const imagesDir = path.join(publicDir, 'assets', 'optimized');
  if (!await fs.pathExists(imagesDir)) {
    warnings.push('public/assets/optimized directory not found');
  } else {
    const manifestPath = path.join(imagesDir, 'manifest.json');
    if (!await fs.pathExists(manifestPath)) {
      warnings.push('Image manifest.json not found');
    } else {
      const manifest = await fs.readJson(manifestPath);
      if (!manifest.images || Object.keys(manifest.images).length === 0) {
        warnings.push('Image manifest is empty');
      }
    }
  }
  
  // Check design tokens CSS
  const tokensCssPath = path.join(publicDir, 'css', 'design-tokens.css');
  if (!await fs.pathExists(tokensCssPath)) {
    warnings.push('public/css/design-tokens.css not found');
  }
  
  // Check Vite manifest
  const viteManifestPath = path.join(publicDir, 'build', 'manifest.json');
  if (!await fs.pathExists(viteManifestPath)) {
    warnings.push('public/build/manifest.json not found (Vite manifest)');
  }
}

async function validateTokenCompliance(url, projectDir, errors, warnings) {
  // This would use the visual-qa toolkit to check computed styles
  // For now, just note it needs a running URL
  warnings.push('Token compliance validation requires visual-qa toolkit with running URL');
}