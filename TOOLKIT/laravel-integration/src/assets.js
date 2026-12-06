/**
 * Laravel Integration Assets Module
 * Syncs fonts, icons, images, and design tokens CSS to Laravel public directory
 */

import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function syncAssets(options) {
  const { project, laravelRoot } = options;
  
  const projectDir = path.join(process.cwd(), 'PROJECT_SYSTEMS', project);
  const laravelPath = path.resolve(laravelRoot);
  const publicPath = path.join(laravelPath, 'public');
  
  await fs.ensureDir(publicPath);
  
  let fonts = 0, icons = 0, images = 0, tokensCss = false;
  
  // Sync fonts
  const projectFontsDir = path.join(projectDir, 'assets', 'fonts');
  const publicFontsDir = path.join(publicPath, 'fonts');
  await fs.ensureDir(publicFontsDir);
  
  if (await fs.pathExists(projectFontsDir)) {
    const fontFiles = await fs.readdir(projectFontsDir);
    for (const file of fontFiles) {
      if (file.endsWith('.woff2')) {
        await fs.copy(
          path.join(projectFontsDir, file),
          path.join(publicFontsDir, file)
        );
        fonts++;
      }
    }
  }
  
  // Generate fonts.css
  const fontsCss = await generateFontsCss(publicFontsDir);
  await fs.writeFile(path.join(publicPath, 'css', 'fonts.css'), fontsCss);
  
  // Sync icons
  const projectIconsDir = path.join(projectDir, 'assets', 'icons');
  const publicIconsDir = path.join(publicPath, 'icons');
  await fs.ensureDir(publicIconsDir);
  
  if (await fs.pathExists(projectIconsDir)) {
    const iconFiles = await fs.readdir(projectIconsDir);
    for (const file of iconFiles) {
      if (file.endsWith('.svg')) {
        await fs.copy(
          path.join(projectIconsDir, file),
          path.join(publicIconsDir, file)
        );
        icons++;
      }
    }
  }
  
  // Generate icon sprite
  await generateIconSprite(projectIconsDir, publicIconsDir);
  
  // Sync optimized images
  const projectImagesDir = path.join(projectDir, 'assets', 'optimized');
  const publicImagesDir = path.join(publicPath, 'assets', 'optimized');
  await fs.ensureDir(publicImagesDir);
  
  if (await fs.pathExists(projectImagesDir)) {
    const imageFiles = await fs.readdir(projectImagesDir);
    for (const file of imageFiles) {
      if (['.webp', '.avif', '.jpg', '.jpeg', '.png', '.svg'].includes(path.extname(file))) {
        await fs.copy(
          path.join(projectImagesDir, file),
          path.join(publicImagesDir, file)
        );
        images++;
      }
    }
  }
  
  // Copy manifest
  const manifestPath = path.join(projectImagesDir, 'manifest.json');
  if (await fs.pathExists(manifestPath)) {
    await fs.copy(manifestPath, path.join(publicImagesDir, 'manifest.json'));
  }
  
  // Sync design tokens CSS
  const distDir = path.join(process.cwd(), 'TOOLKIT', 'design-tokens', 'dist', project);
  const cssPath = path.join(distDir, 'css', 'variables.css');
  
  if (await fs.pathExists(cssPath)) {
    await fs.ensureDir(path.join(publicPath, 'css'));
    await fs.copy(cssPath, path.join(publicPath, 'css', 'design-tokens.css'));
    tokensCss = true;
  }
  
  // Copy Vite manifest if exists
  const viteManifestPath = path.join(projectDir, '..', '..', 'public', 'build', 'manifest.json');
  if (await fs.pathExists(viteManifestPath)) {
    await fs.ensureDir(path.join(publicPath, 'build'));
    await fs.copy(viteManifestPath, path.join(publicPath, 'build', 'manifest.json'));
  }
  
  return { fonts, icons, images, tokensCss };
}

async function generateFontsCss(fontsDir) {
  if (!await fs.pathExists(fontsDir)) return '';
  
  const files = await fs.readdir(fontsDir);
  const fontFamilies = {};
  
  for (const file of files) {
    if (file.endsWith('.woff2')) {
      const name = file.replace('.woff2', '');
      const parts = name.split('-');
      const family = parts[0];
      
      if (!fontFamilies[family]) {
        fontFamilies[family] = [];
      }
      
      fontFamilies[family].push({
        file,
        weight: parts.includes('variable') ? 'variable' : parts.find(p => ['100','200','300','400','500','600','700','800','900'].includes(p)) || '400',
        style: parts.includes('italic') ? 'italic' : 'normal'
      });
    }
  }
  
  let css = '/* Auto-generated fonts.css */\n\n';
  
  for (const [family, variants] of Object.entries(fontFamilies)) {
    css += `@font-face {\n`;
    css += `  font-family: '${family}';\n`;
    css += `  font-display: swap;\n`;
    
    if (variants.some(v => v.weight === 'variable')) {
      css += `  src: url('../fonts/${variants.find(v => v.weight === 'variable').file}') format('woff2-variations');\n`;
      css += `  font-weight: 100 900;\n`;
    } else {
      for (const v of variants) {
        css += `  src: url('../fonts/${v.file}') format('woff2');\n`;
        css += `  font-weight: ${v.weight};\n`;
        css += `  font-style: ${v.style};\n`;
      }
    }
    
    css += `  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;\n`;
    css += `}\n\n`;
  }
  
  return css;
}

async function generateIconSprite(sourceDir, targetDir) {
  if (!await fs.pathExists(sourceDir)) return;
  
  const files = await fs.readdir(sourceDir);
  const svgFiles = files.filter(f => f.endsWith('.svg') && f !== 'sprite.svg');
  
  if (svgFiles.length === 0) return;
  
  let sprite = '<svg xmlns="http://www.w3.org/2000/svg" style="display:none">\n';
  sprite += '  <defs>\n';
  
  for (const file of svgFiles) {
    const name = file.replace('.svg', '');
    const content = await fs.readFile(path.join(sourceDir, file), 'utf-8');
    
    // Extract SVG content
    const match = content.match(/<svg[^>]*>([\s\S]*?)<\/svg>/);
    if (match) {
      sprite += `    <symbol id="${name}" viewBox="0 0 24 24">\n`;
      sprite += `      ${match[1].trim()}\n`;
      sprite += `    </symbol>\n`;
    }
  }
  
  sprite += '  </defs>\n';
  sprite += '</svg>\n';
  
  await fs.writeFile(path.join(targetDir, 'sprite.svg'), sprite);
  
  // Generate icon Blade component
  const iconComponent = `{{-- Icon component --}}
@props([
    'name' => '',
    'class' => 'w-5 h-5',
    'aria-hidden' => 'true',
])

@if($name)
    <svg {{ $attributes->merge(['class' => $class, 'aria-hidden' => $ariaHidden]) }}>
        <use href="/icons/sprite.svg#{{ $name }}" />
    </svg>
@endif
`;
  
  const componentsDir = path.join(targetDir, '..', '..', 'resources', 'views', 'components', 'ui');
  await fs.ensureDir(componentsDir);
  await fs.writeFile(path.join(componentsDir, 'icon.blade.php'), iconComponent);
}