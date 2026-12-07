# Asset Pipeline — Reference Guide

## Overview

Asset pipeline handles **fonts, icons, images, and static assets** for Laravel implementation. All assets are versioned, optimized, and cache-busted.

## Font Pipeline

### Source Fonts

```
resources/fonts/
├── inter/
│   ├── Inter-VariableFont_opsz,wght.ttf
│   ├── Inter-Italic-VariableFont_opsz,wght.ttf
│   └── LICENSE.txt
├── geist/
│   ├── Geist-VariableFont_wght.ttf
│   ├── Geist-Italic-VariableFont_wght.ttf
│   └── LICENSE.txt
└── jetbrains-mono/
    ├── JetBrainsMono-VariableFont_wght.ttf
    └── LICENSE.txt
```

### Build Process

```bash
# 1. Subset for used characters (unicode-range)
# 2. Convert to WOFF2 (best compression)
# 3. Generate @font-face declarations
# 4. Output to public/fonts/
```

### Vite Plugin

```javascript
// vite.config.js
import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';

export default defineConfig({
  plugins: [
    laravel({
      input: ['resources/css/app.css', 'resources/js/app.js'],
      refresh: true,
    }),
  ],
  build: {
    rollupOptions: {
      output: {
        assetFileNames: assetInfo => {
          if (/\.(woff2?|ttf|eot)$/.test(assetInfo.name)) {
            return 'fonts/[name]-[hash][extname]';
          }
          return 'assets/[name]-[hash][extname]';
        },
      },
    },
  },
});
```

### CSS Output

```css
/* public/css/fonts.css (auto-generated) */
@font-face {
  font-family: 'Inter';
  font-style: normal;
  font-weight: 100 900;
  font-stretch: 75% 125%;
  font-display: swap;
  src: url('../fonts/Inter-VariableFont_opsz,wght.woff2') format('woff2-variations');
  unicode-range:
    U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2074,
    U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}

@font-face {
  font-family: 'Inter';
  font-style: italic;
  font-weight: 100 900;
  font-stretch: 75% 125%;
  font-display: swap;
  src: url('../fonts/Inter-Italic-VariableFont_opsz,wght.woff2') format('woff2-variations');
  unicode-range:
    U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2074,
    U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
```

### Blade Integration

```blade
{{-- resources/views/layouts/app.blade.php --}}
<head>
    @vite(['resources/css/app.css', 'resources/js/app.css'])
    @fontsource('inter') {{-- Helper loads fonts.css --}}
</head>
```

## Icon Pipeline

### Source Icons

```
resources/icons/
├── system/           # UI icons (Lucide, Phosphor, etc.)
│   ├── home.svg
│   ├── user.svg
│   └── ...
├── brand/            # Logo, wordmark
│   ├── logo.svg
│   ├── logo-dark.svg
│   └── wordmark.svg
└── illustrative/     # Custom illustrations
    ├── empty-state.svg
    └── onboarding-1.svg
```

### Sprite Generation

```javascript
// scripts/build-icons.js
import { readFileSync, writeFileSync, readdirSync } from 'fs';
import { optimize } from 'svgo';

const iconsDir = 'resources/icons/system';
const output = 'public/icons/sprite.svg';

const svgFiles = readdirSync(iconsDir).filter(f => f.endsWith('.svg'));

let sprite = '<svg xmlns="http://www.w3.org/2000/svg" style="display:none">\n';
sprite += '  <defs>\n';

for (const file of svgFiles) {
  const name = file.replace('.svg', '');
  let content = readFileSync(`${iconsDir}/${file}`, 'utf-8');
  content = optimize(content, {
    plugins: [
      'cleanupAttrs',
      'removeDoctype',
      'removeXMLProcInst',
      'removeComments',
      'removeMetadata',
      'removeTitle',
      'removeDesc',
      'removeUselessDefs',
      'removeEditorsNSData',
      'removeEmptyAttrs',
      'removeHiddenElems',
      'removeEmptyText',
      'removeEmptyContainers',
      'cleanupEnableBackground',
      'convertStyleToAttrs',
      'convertColors',
      'convertPathData',
      'convertTransform',
      'removeUnknownsAndDefaults',
      'removeNonInheritableGroupAttrs',
      'removeUselessStrokeAndFill',
      'cleanupNumericValues',
      'moveElemsAttrsToGroup',
      'moveGroupAttrsToElems',
      'collapseGroups',
      'removeRasterImages',
      'mergePaths',
      'convertShapeToPath',
      'moveElemsAttrsToGroup',
      'sortAttrs',
      'removeDimensions',
      'removeAttrs',
      { removeAttrs: '(fill|stroke)' },
    ],
  }).data;

  const viewBoxMatch = content.match(/viewBox="([^"]+)"/);
  const viewBox = viewBoxMatch ? viewBoxMatch[1] : '0 0 24 24';
  const pathMatch = content.match(/<path[^>]*d="([^"]+)"/);
  const path = pathMatch ? pathMatch[1] : '';

  sprite += `    <symbol id="${name}" viewBox="${viewBox}">\n`;
  sprite += `      <path d="${path}" />\n`;
  sprite += `    </symbol>\n`;
}

sprite += '  </defs>\n';
sprite += '</svg>\n';

writeFileSync(output, sprite);
```

### Blade Component

```blade
{{-- resources/views/components/ui/icon.blade.php --}}
@props([
    'name',
    'class' => 'h-5 w-5',
    'aria-hidden' => 'true',
])

<svg class="{{ $class }}" aria-hidden="{{ $ariaHidden }}" role="img">
    <use href="{{ asset('icons/sprite.svg#' . $name) }}" />
</svg>
```

### Usage

```blade
<x-ui.icon name="home" class="h-6 w-6 text-text-secondary" />
<x-ui.icon name="user" class="h-5 w-5" aria-hidden="false" />
```

## Image Pipeline

### Source Images

```
resources/images/
├── illustrations/
│   ├── onboarding-1.svg
│   ├── empty-state.svg
│   └── error-state.svg
├── photography/
│   ├── hero/
│   │   ├── hero-mobile.webp
│   │   ├── hero-tablet.webp
│   │   └── hero-desktop.webp
│   └── team/
└── patterns/
    ├── noise.svg
    └── grid.svg
```

### Optimization

```javascript
// vite.config.js - Image optimization
import imagetools from 'vite-imagetools';

export default defineConfig({
  plugins: [
    laravel({ ... }),
    imagetools({
      defaultDirectives: (url) => {
        return new URLSearchParams({
          format: 'webp;avif;jpeg',
          as: 'picture',
          w: '320;640;1024;1920',
          quality: '80',
          withoutEnlargement: 'true',
        }).toString();
      },
    }),
  ],
});
```

### Responsive Images Component

```blade
{{-- resources/views/components/ui/responsive-image.blade.php --}}
@props([
    'src',
    'alt',
    'sizes' => '(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw',
    'class' => '',
    'loading' => 'lazy',
    'priority' => false,
])

<?php
$srcset = $src . '?w=320 320w, ' . $src . '?w=640 640w, ' . $src . '?w=1024 1024w, ' . $src . '?w=1920 1920w';
?>

<picture>
    <source type="image/avif" srcset="{{ $srcset }}&format=avif" sizes="{{ $sizes }}">
    <source type="image/webp" srcset="{{ $srcset }}&format=webp" sizes="{{ $sizes }}">
    <img
        src="{{ $src }}?w=1024&format=jpeg"
        alt="{{ $alt }}"
        sizes="{{ $sizes }}"
        class="{{ $class }}"
        loading="{{ $loading }}"
        {{ $priority ? 'fetchpriority="high"' : '' }}
    >
</picture>
```

## Design Tokens CSS

### Output

```css
/* public/css/design-tokens.css */
:root {
  /* All semantic tokens as CSS custom properties */
  --color-background-primary: #f0f4f8;
  --color-background-primary-dark: #102a43;
  /* ... all tokens */
}

.dark {
  --color-background-primary: var(--color-background-primary-dark);
  /* ... dark mode overrides */
}
```

### Generation

```javascript
// scripts/build-design-tokens-css.js
import { readFileSync, writeFileSync } from 'fs';
import { tokens } from '../dist/example-saas/json/tokens.json';

function generateCSS(customProperties) {
  let css = ':root {\n';
  for (const [key, value] of Object.entries(customProperties)) {
    css += `  --${key}: ${value};\n`;
  }
  css += '}\n\n.dark {\n';
  for (const [key, value] of Object.entries(customProperties)) {
    if (key.endsWith('-dark')) {
      const lightKey = key.replace('-dark', '');
      css += `  --${lightKey}: var(--${key});\n`;
    }
  }
  css += '}\n';
  return css;
}

const lightTokens = flattenTokens(tokens, 'light');
const darkTokens = flattenTokens(tokens, 'dark');

writeFileSync('public/css/design-tokens.css', generateCSS({ ...lightTokens, ...darkTokens }));
```

## Versioning & Cache Busting

### Manifest

```json
// public/build/manifest.json
{
  "resources/css/app.css": "/build/assets/app-Cx9vK2mL.css",
  "resources/js/app.js": "/build/assets/app-B7nV4xK1.js",
  "resources/fonts/Inter-VariableFont_opsz,wght.ttf": "/build/fonts/Inter-VariableFont_opsz,wght-D3mK9vL2.woff2",
  "resources/icons/sprite.svg": "/build/icons/sprite-A8nM2kL4.svg"
}
```

### Blade Helper

```php
// AppServiceProvider.php
Blade::directive('assetVersion', function ($path) {
    $manifest = json_decode(file_get_contents(public_path('build/manifest.json')), true);
    return "echo asset('{$manifest[$path] ?? $path}')";
});
```

```blade
<link rel="stylesheet" href="@assetVersion('resources/css/app.css')">
<script src="@assetVersion('resources/js/app.js')" defer></script>
```

## Anti-Patterns

| Anti-Pattern           | Problem                  | Fix                                  |
| ---------------------- | ------------------------ | ------------------------------------ |
| Unoptimized fonts      | Large downloads, CLS     | Subset, WOFF2, font-display: swap    |
| Inline SVGs everywhere | No caching, bloated HTML | Sprite for UI icons                  |
| Unoptimized images     | Slow LCP                 | WebP/AVIF, responsive, proper sizing |
| No cache busting       | Stale assets             | Vite manifest + hashed filenames     |
| Missing unicode-range  | Download unused glyphs   | Subset fonts                         |
| No font-display        | Flash of invisible text  | font-display: swap                   |
