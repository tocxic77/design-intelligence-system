---
name: 'laravel-design-implementation'
displayName: 'Laravel Design Implementation'
version: '1.0.0'
description: 'Laravel/Blade implementation: component generation from tokens, Tailwind v3/v4 configs, asset pipeline (fonts, icons, images), validation'
category: 'integration'
tags:
  - 'laravel'
  - 'blade'
  - 'tailwindcss'
  - 'vite'
  - 'design-tokens'
  - 'component-generation'
author: 'Design Intelligence System'
license: 'MIT'
repository: 'https://github.com/design-intelligence-system/design-intelligence-system'
systemVersion: '1.0.0'
entryPoints:
  cli: 'bin/laravel-design.js'
  api: 'src/index.js'
  workflow: 'workflows/generate-all-components.yaml'
configSchema:
  type: 'object'
  properties:
    project:
      type: 'string'
      description: 'Project system name (e.g., example-fintech)'
    outputDir:
      type: 'string'
      description: 'Output directory for generated artifacts'
  required: ['project']
capabilities:
  - 'generate:blade-components'
  - 'generate:tailwind-config'
  - 'sync:assets'
  - 'validate:implementation'
outputs:
  - 'resources/views/components/ui/*.blade.php'
  - 'resources/views/components/layout/*.blade.php'
  - 'resources/views/components/composite/*.blade.php'
  - 'resources/views/components/forms/*.blade.php'
  - 'tailwind.config.js'
  - 'tailwind.preset.js'
  - 'theme.css'
  - 'globals.css'
  - 'public/css/design-tokens.css'
  - 'public/fonts/*.woff2'
  - 'public/icons/sprite.svg'
  - 'public/assets/optimized/'
  - 'public/assets/manifest.json'
inputs:
  - 'component tokens'
  - 'semantic tokens'
  - 'optimized images'
  - 'font files'
examples:
  - description: 'Generate all Blade components'
    command: 'laravel-design components --project=example-fintech'
  - description: 'Generate Tailwind configs (v3 and v4)'
    command: 'laravel-design tailwind --project=example-fintech --version=both'
  - description: 'Sync assets to public/'
    command: 'laravel-design assets --project=example-fintech'
  - description: 'Validate implementation'
    command: 'laravel-design validate --project=example-fintech --layer=all'
references:
  - 'SKILLS/laravel-design-implementation/references/blade-component-patterns.md'
  - 'SKILLS/laravel-design-implementation/references/tailwind-integration.md'
  - 'SKILLS/laravel-design-implementation/references/asset-pipeline.md'
  - 'SKILLS/laravel-design-implementation/references/validation.md'
  - 'SKILLS/laravel-design-implementation/references/component-generation.md'
  - 'STANDARDS/visual-qa-protocol.md'
changelog:
  - version: '1.0.0'
    date: '2026-12-04'
    changes: ['Initial release']
---

# Laravel Design Implementation Skill

Implements the design system in **Laravel/Blade** with Tailwind CSS (v3 or v4). Generates components from tokens, configures Tailwind, manages asset pipeline, and validates compliance.

## Workflows

### Generate All Components (`generate-all-components.yaml`)

Generates Blade components from component tokens.

- **Categories:**
  - **UI Primitives:** button, input, badge, avatar, icon, spinner
  - **Layout:** container, grid, stack, section, divider
  - **Composite:** card, form-field, data-table, navigation, modal, toast
  - **Forms:** select, checkbox, radio, textarea
- **Process:** Load tokens → Render templates → Output to `resources/views/components/`
- **Validation:** No hardcoded values, @props defaults, focus styles, labels, alt text

### Generate Tailwind Configs (`generate-tailwind-configs.yaml`)

Builds Tailwind configuration from semantic tokens.

- **Auto-detects** version from package.json (^3 = v3, ^4 = v4)
- **Tailwind v3:** `tailwind.config.js` (theme.extend with CSS vars) + `tailwind.preset.js` (content paths)
- **Tailwind v4:** `theme.css` (@theme with all tokens) + `globals.css` (@import theme + variables + @custom-variant dark)
- **Both:** `variables.css` (CSS custom properties for :root + .dark)

### Sync Assets (`sync-assets.yaml`)

Copies optimized assets to Laravel public directory.

- **Fonts:** WOFF2, subsetted, font-display: swap → `public/fonts/` + `public/css/fonts.css`
- **Icons:** SVG sprite → `public/icons/sprite.svg` + icon component
- **Images:** WebP/AVIF/JPEG + manifest → `public/assets/optimized/` + `public/assets/manifest.json`
- **Design Tokens CSS:** → `public/css/design-tokens.css`
- **Vite Manifest:** `public/build/manifest.json` for cache busting

## References

### Blade Component Patterns (`blade-component-patterns.md`)

- Anonymous vs class components
- Slot patterns (default, named, scoped)
- Attribute merging (`$attributes->merge()`)
- Variant/size/state class composition
- Accessibility patterns (ARIA, focus, labels)

### Tailwind Integration (`tailwind-integration.md`)

- v3: Config object with CSS variable references
- v4: @theme directive with CSS variables
- Dark mode: class-based (.dark selector)
- Content configuration per project
- Utility patterns for semantic tokens

### Asset Pipeline (`asset-pipeline.md`)

- Font subsetting + WOFF2 + font-display: swap
- Icon sprite generation with svgo
- Image optimization: WebP/AVIF/JPEG + responsive srcset
- Design tokens CSS generation
- Vite manifest for cache busting

### Validation (`validation.md`)

- **Blade:** No hardcoded colors/spacing/radius/shadows/font-sizes/durations
- **Tailwind:** All tokens mapped, CSS var refs, darkMode class
- **Assets:** WOFF2 fonts, sprite.svg, optimized images, manifest
- **Token Compliance:** Visual QA computed styles match semantic tokens

### Component Generation (`component-generation.md`)

- Template-driven from component tokens
- Token-to-utility mapping
- Variant/size/state class generation
- Slot composition patterns
- Regeneration workflow

## CLI Usage

```bash
# Generate components
laravel-design components --project=my-project

# Generate Tailwind configs
laravel-design tailwind --project=my-project --version=both

# Sync assets
laravel-design assets --project=my-project

# Validate implementation
laravel-design validate --project=my-project --layer=all --url=http://localhost:3000

# Specific validation layer
laravel-design validate --project=my-project --layer=blade
laravel-design validate --project=my-project --layer=tailwind
laravel-design validate --project=my-project --layer=assets
laravel-design validate --project=my-project --layer=tokens --url=http://localhost:3000
```

## API Usage

```javascript
import {
  detectTailwindVersion,
  generateBladeComponent,
  validateBladeComponent,
} from 'laravel-design-implementation';

const version = detectTailwindVersion(projectPath);
const component = generateBladeComponent('button', buttonToken, semanticTokens);
const validation = validateBladeComponent(bladeContent, 'button.blade.php');
```

## Output Structure

```
resources/views/components/
├── ui/
│   ├── button.blade.php
│   ├── input.blade.php
│   ├── badge.blade.php
│   ├── avatar.blade.php
│   ├── icon.blade.php
│   └── spinner.blade.php
├── layout/
│   ├── container.blade.php
│   ├── grid.blade.php
│   ├── stack.blade.php
│   ├── section.blade.php
│   └── divider.blade.php
├── composite/
│   ├── card.blade.php
│   ├── form-field.blade.php
│   ├── data-table.blade.php
│   ├── navigation.blade.php
│   ├── modal.blade.php
│   └── toast.blade.php
└── forms/
    ├── select.blade.php
    ├── checkbox.blade.php
    ├── radio.blade.php
    └── textarea.blade.php

public/
├── css/
│   ├── design-tokens.css
│   └── fonts.css
├── fonts/
│   ├── inter-variable.woff2
│   ├── geist-variable.woff2
│   └── jetbrains-mono-variable.woff2
├── icons/
│   └── sprite.svg
├── assets/
│   ├── optimized/
│   │   ├── hero-dashboard-640.webp
│   │   ├── hero-dashboard-1024.webp
│   │   └── ...
│   └── manifest.json
└── build/
    └── manifest.json
```

## Acceptance Criteria

- [ ] All component tokens have corresponding Blade components
- [ ] Zero validation errors (hardcoded values, missing props, etc.)
- [ ] All interactive elements have focus-visible styles
- [ ] All form inputs have proper label association
- [ ] Components use only semantic token utilities
- [ ] Tailwind config matches project version (v3 or v4)
- [ ] All semantic tokens mapped in Tailwind config
- [ ] No raw values in Tailwind config (all CSS variable references)
- [ ] Dark mode works (class-based)
- [ ] Fonts: WOFF2, font-display: swap, unicode-range subsetted
- [ ] Icons: sprite.svg with all system icons as symbols
- [ ] Images: Optimized WebP/AVIF/JPEG at 4 breakpoints + manifest
- [ ] Design tokens CSS in public/css/ with :root + .dark
- [ ] Vite manifest generated for cache busting
- [ ] Token compliance: Visual QA shows 100% computed styles match tokens
