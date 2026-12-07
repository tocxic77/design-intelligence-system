# Tailwind Adapters — Standard

**Version:** 1.0.0

## Overview

Dual Tailwind support: **v3 (JS config)** and **v4 (CSS-first)**. Both consume the same design tokens. Projects choose ONE.

## Version Detection

```javascript
// Auto-detect from package.json
function getTailwindVersion() {
  const pkg = JSON.parse(readFileSync('package.json', 'utf-8'));
  const version = pkg.devDependencies?.tailwindcss || pkg.dependencies?.tailwindcss || '';
  return version.startsWith('4') || version.startsWith('^4') ? '4' : '3';
}
```

## Tailwind v3 Adapter

### Output Files

```
dist/{project}/tailwind-v3/
├── tailwind.config.js    # Full config with theme.extend
├── tailwind.preset.js    # Preset for consuming projects
└── README.md             # Usage instructions
```

### Config Requirements

- `darkMode: 'class'`
- All semantic tokens mapped to `theme.extend`
- CSS custom property references (not raw values)
- Preset exports config with project content paths

### Token → v3 Mapping

| Semantic Token                 | v3 Theme Path                       | Example                                 |
| ------------------------------ | ----------------------------------- | --------------------------------------- |
| `color.background.primary`     | `colors.bg.primary`                 | `var(--color-background-primary)`       |
| `color.text.primary`           | `colors.text.primary`               | `var(--color-text-primary)`             |
| `color.accent.primary`         | `colors.accent.primary`             | `var(--color-accent-primary)`           |
| `spacing.component.md`         | `spacing.comp-md`                   | `var(--spacing-component-md)`           |
| `border.radius.component.md`   | `borderRadius.comp`                 | `var(--border-radius-component-md)`     |
| `shadow.elevation.1`           | `boxShadow.elev-1`                  | `var(--shadow-elevation-1)`             |
| `typography.fontFamilies.sans` | `fontFamily.sans`                   | `var(--font-family-sans), ...`          |
| `typography.fontSizes.body.md` | `fontSize.body-md`                  | `var(--font-size-body-md) + lineHeight` |
| `motion.duration.fast`         | `transitionDuration.fast`           | `var(--motion-duration-fast)`           |
| `motion.easing.standard`       | `transitionTimingFunction.standard` | `var(--motion-easing-standard)`         |
| `zIndex.dropdown`              | `zIndex.dropdown`                   | `var(--z-index-dropdown)`               |
| `maxWidth.standard`            | `maxWidth.standard`                 | `var(--max-width-standard)`             |

### Font Size Tuple Format

```javascript
'body-md': [
  'var(--font-size-body-md)',
  {
    lineHeight: 'var(--font-line-height-body-md)',
    letterSpacing: 'var(--font-letter-spacing-body-md)',
    fontWeight: 'var(--font-weight-body-md)',
    fontFamily: 'var(--font-family-sans)'
  }
]
```

## Tailwind v4 Adapter

### Output Files

```
dist/{project}/tailwind-v4/
├── theme.css      # @theme with all tokens as CSS variables
├── globals.css    # @import theme.css + variables.css + base styles
└── README.md      # Usage instructions
```

### Theme.css Requirements

- `@import "tailwindcss";`
- `@theme { --color-*: var(--color-*-light); }` (light mode defaults)
- All semantic tokens as `--color-*`, `--spacing-*`, `--radius-*`, `--shadow-*`, `--font-*`, `--text-*`, `--leading-*`, `--tracking-*`, `--font-weight-*`, `--duration-*`, `--ease-*`, `--z-*`, `--max-width-*`, `--breakpoint-*`
- `@utility` definitions for component-level utilities
- Dark mode handled by `variables.css` `.dark` selector

### Globals.css Requirements

```css
@import './theme.css';
@import '../../css/variables.css';

@custom-variant dark (&:where(.dark, .dark *));

/* Base styles from variables.css */
```

### Token → v4 Mapping

| Semantic Token                 | v4 Theme Variable        | Utility              |
| ------------------------------ | ------------------------ | -------------------- |
| `color.background.primary`     | `--color-bg-primary`     | `bg-bg-primary`      |
| `color.text.primary`           | `--color-text-primary`   | `text-text-primary`  |
| `color.accent.primary`         | `--color-accent-primary` | `bg-accent-primary`  |
| `spacing.component.md`         | `--spacing-comp-md`      | `p-comp-md`          |
| `border.radius.component.md`   | `--radius-comp`          | `rounded-comp`       |
| `shadow.elevation.1`           | `--shadow-elev-1`        | `shadow-elev-1`      |
| `typography.fontFamilies.sans` | `--font-sans`            | `font-sans`          |
| `typography.fontSizes.body.md` | `--text-body-md`         | `text-body-md`       |
| `motion.duration.fast`         | `--duration-fast`        | `duration-fast`      |
| `motion.easing.standard`       | `--ease-standard`        | `ease-standard`      |
| `zIndex.dropdown`              | `--z-dropdown`           | `z-dropdown`         |
| `maxWidth.standard`            | `--max-width-standard`   | `container-standard` |

## Shared Requirements

### CSS Variables Dependency

Both adapters **require** `variables.css` (CSS custom properties) to be loaded:

```html
<!-- v3 -->
<link rel="stylesheet" href="/css/variables.css" />

<!-- v4 -->
@import "../../css/variables.css"; /* in globals.css */
```

### Dark Mode

Both use class-based dark mode:

```css
/* variables.css */
:root {
  /* light values */
}
.dark {
  /* dark values */
}
```

```javascript
// v3 tailwind.config.js
darkMode: 'class',
```

```css
/* v4 theme.css */
@custom-variant dark (&:where(.dark, .dark *));
```

### Content Configuration

- **v3**: `tailwind.config.js` has empty content; `tailwind.preset.js` has project paths
- **v4**: Content configured in project's `vite.config.js` or `tailwind.config.js`

## Validation Rules

### v3 Validation

- [ ] `tailwind.config.js` exports valid config
- [ ] All semantic tokens mapped
- [ ] Values are CSS variable references
- [ ] `darkMode: 'class'`
- [ ] Preset extends config with content paths
- [ ] No raw color values (hex, rgb)

### v4 Validation

- [ ] `theme.css` has valid `@theme` block
- [ ] All semantic tokens as CSS variables
- [ ] `@utility` definitions for component utilities
- [ ] `globals.css` imports theme + variables
- [ ] `@custom-variant dark` defined
- [ ] No raw color values

### Cross-Adapter Consistency

- [ ] Same token coverage
- [ ] Same naming patterns (kebab-case)
- [ ] Same dark mode behavior
- [ ] Both generate valid output for same tokens

## Usage in Projects

### Tailwind v3 Project

```javascript
// tailwind.config.js
import preset from '@design-intelligence/example-saas/tailwind-v3/tailwind.preset.js';

export default {
  ...preset,
  content: ['./resources/views/**/*.blade.php', './resources/js/**/*.js'],
};
```

```bash
# Install
pnpm add -D tailwindcss@3 postcss autoprefixer
pnpm add @design-intelligence/example-saas
```

### Tailwind v4 Project

```javascript
// vite.config.js
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [tailwindcss()],
  css: {
    postcss: './postcss.config.js', // optional
  },
});
```

```css
/* resources/css/app.css */
@import '@design-intelligence/example-saas/tailwind-v4/globals.css';
```

```bash
# Install
pnpm add -D tailwindcss@4 @tailwindcss/vite
pnpm add @design-intelligence/example-saas
```

## Anti-Patterns

| Anti-Pattern              | Problem              | Correction                   |
| ------------------------- | -------------------- | ---------------------------- |
| Raw values in config      | `bg-blue-500`, `p-4` | Use semantic token utilities |
| Mixing v3 and v4          | Conflicts, confusion | Pick one per project         |
| No `variables.css`        | Tokens don't work    | Always load CSS variables    |
| Missing dark mode         | Broken in dark       | Class-based dark mode        |
| Wrong content paths       | Classes purged       | Configure content globs      |
| No `@custom-variant` (v4) | Dark mode broken     | Add dark variant             |

## Migration v3 → v4

```bash
# 1. Update package.json
pnpm remove tailwindcss postcss autoprefixer
pnpm add -D tailwindcss@4 @tailwindcss/vite

# 2. Replace config
# Delete tailwind.config.js, postcss.config.js
# Create theme.css + globals.css (from adapter)

# 3. Update Vite
# Add @tailwindcss/vite plugin

# 4. Update imports
# @import "tailwindcss"; → @import "globals.css";

# 5. Update utilities
# text-blue-500 → text-text-link (or custom)
# p-4 → p-comp-md
```

## Testing

```bash
# Build both adapters
design-system-architect build --project=example-saas --platforms=tailwind-v3,tailwind-v4

# Validate outputs
design-system-architect validate:tailwind --project=example-saas --version=3
design-system-architect validate:tailwind --project=example-saas --version=4

# Visual QA on both
visual-qa inspect --project=example-saas --url=http://localhost:3000 --config=tailwind-v3
visual-qa inspect --project=example-saas --url=http://localhost:3001 --config=tailwind-v4
```
