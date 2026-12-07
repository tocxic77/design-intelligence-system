# Tailwind Integration — Reference Guide

## Overview

The design system supports **both Tailwind v3 and v4 simultaneously**. They use different configuration approaches but consume the same design tokens.

## Tailwind v3 (JavaScript Config)

### Configuration Structure

```javascript
// tailwind.config.js
import { fontFamily } from 'tailwindcss/defaultTheme';
import tokens from './dist/example-saas/json/tokens.json';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./resources/views/**/*.blade.php', './resources/js/**/*.js'],
  darkMode: 'class',
  theme: {
    extend: {
      // Colors - mapped from semantic tokens
      colors: {
        bg: {
          primary: 'var(--color-background-primary)',
          secondary: 'var(--color-background-secondary)',
          tertiary: 'var(--color-background-tertiary)',
          inverse: 'var(--color-background-inverse)',
        },
        text: {
          primary: 'var(--color-text-primary)',
          secondary: 'var(--color-text-secondary)',
          muted: 'var(--color-text-muted)',
          inverse: 'var(--color-text-inverse)',
          link: 'var(--color-text-link)',
        },
        accent: {
          primary: 'var(--color-accent-primary)',
          onPrimary: 'var(--color-accent-on-primary)',
          primaryHover: 'var(--color-accent-primary-hover)',
          primaryActive: 'var(--color-accent-primary-active)',
          secondary: 'var(--color-accent-secondary)',
        },
        border: {
          default: 'var(--color-border-default)',
          focus: 'var(--color-border-focus)',
          error: 'var(--color-border-error)',
          success: 'var(--color-border-success)',
        },
        status: {
          success: 'var(--color-status-success)',
          warning: 'var(--color-status-warning)',
          error: 'var(--color-status-error)',
          info: 'var(--color-status-info)',
        },
      },

      // Spacing
      spacing: {
        'comp-xs': 'var(--spacing-component-xs)',
        'comp-sm': 'var(--spacing-component-sm)',
        'comp-md': 'var(--spacing-component-md)',
        'comp-lg': 'var(--spacing-component-lg)',
        'comp-xl': 'var(--spacing-component-xl)',
        'layout-gutter': 'var(--spacing-layout-gutter)',
        'layout-section': 'var(--spacing-layout-section)',
        'layout-page': 'var(--spacing-layout-page)',
      },

      // Border Radius
      borderRadius: {
        'comp-sm': 'var(--border-radius-component-sm)',
        comp: 'var(--border-radius-component-md)',
        'comp-lg': 'var(--border-radius-component-lg)',
        'comp-full': 'var(--border-radius-component-full)',
      },

      // Box Shadow
      boxShadow: {
        'elev-1': 'var(--shadow-elevation-1)',
        'elev-2': 'var(--shadow-elevation-2)',
        'elev-3': 'var(--shadow-elevation-3)',
        'elev-4': 'var(--shadow-elevation-4)',
        focus: 'var(--shadow-focus-ring)',
      },

      // Font Family
      fontFamily: {
        sans: ['var(--font-family-sans)', ...fontFamily.sans],
        heading: ['var(--font-family-heading)', ...fontFamily.sans],
        mono: ['var(--font-family-mono)', ...fontFamily.mono],
      },

      // Font Size
      fontSize: {
        'heading-xl': [
          'var(--font-size-heading-xl)',
          {
            lineHeight: 'var(--font-line-height-heading-xl)',
            letterSpacing: 'var(--font-letter-spacing-heading-xl)',
            fontWeight: 'var(--font-weight-heading-xl)',
            fontFamily: 'var(--font-family-heading)',
          },
        ],
        'heading-lg': [
          'var(--font-size-heading-lg)',
          {
            lineHeight: 'var(--font-line-height-heading-lg)',
            letterSpacing: 'var(--font-letter-spacing-heading-lg)',
            fontWeight: 'var(--font-weight-heading-lg)',
            fontFamily: 'var(--font-family-heading)',
          },
        ],
        'heading-md': [
          'var(--font-size-heading-md)',
          {
            lineHeight: 'var(--font-line-height-heading-md)',
            letterSpacing: 'var(--font-letter-spacing-heading-md)',
            fontWeight: 'var(--font-weight-heading-md)',
            fontFamily: 'var(--font-family-heading)',
          },
        ],
        'heading-sm': [
          'var(--font-size-heading-sm)',
          {
            lineHeight: 'var(--font-line-height-heading-sm)',
            letterSpacing: 'var(--font-letter-spacing-heading-sm)',
            fontWeight: 'var(--font-weight-heading-sm)',
            fontFamily: 'var(--font-family-heading)',
          },
        ],
        'body-lg': [
          'var(--font-size-body-lg)',
          {
            lineHeight: 'var(--font-line-height-body-lg)',
            letterSpacing: 'var(--font-letter-spacing-body-lg)',
            fontWeight: 'var(--font-weight-body-lg)',
          },
        ],
        'body-md': [
          'var(--font-size-body-md)',
          {
            lineHeight: 'var(--font-line-height-body-md)',
            letterSpacing: 'var(--font-letter-spacing-body-md)',
            fontWeight: 'var(--font-weight-body-md)',
          },
        ],
        'body-sm': [
          'var(--font-size-body-sm)',
          {
            lineHeight: 'var(--font-line-height-body-sm)',
            letterSpacing: 'var(--font-letter-spacing-body-sm)',
            fontWeight: 'var(--font-weight-body-sm)',
          },
        ],
        'body-xs': [
          'var(--font-size-body-xs)',
          {
            lineHeight: 'var(--font-line-height-body-xs)',
            letterSpacing: 'var(--font-letter-spacing-body-xs)',
            fontWeight: 'var(--font-weight-body-xs)',
          },
        ],
      },

      // Transition Duration
      transitionDuration: {
        instant: 'var(--motion-duration-instant)',
        fast: 'var(--motion-duration-fast)',
        normal: 'var(--motion-duration-normal)',
        slow: 'var(--motion-duration-slow)',
      },

      // Transition Timing
      transitionTimingFunction: {
        standard: 'var(--motion-easing-standard)',
        decelerate: 'var(--motion-easing-decelerate)',
        accelerate: 'var(--motion-easing-accelerate)',
      },

      // Z-Index
      zIndex: {
        dropdown: 'var(--z-index-dropdown)',
        sticky: 'var(--z-index-sticky)',
        'modal-backdrop': 'var(--z-index-modal-backdrop)',
        modal: 'var(--z-index-modal)',
        popover: 'var(--z-index-popover)',
        tooltip: 'var(--z-index-tooltip)',
        toast: 'var(--z-index-toast)',
      },

      // Max Width
      maxWidth: {
        narrow: 'var(--max-width-narrow)',
        read: 'var(--max-width-read)',
        standard: 'var(--max-width-standard)',
        wide: 'var(--max-width-wide)',
      },
    },
  },
  plugins: [],
};
```

### Preset for Reuse

```javascript
// tailwind.preset.js
import sharedConfig from './tailwind.config.js';

export default {
  ...sharedConfig,
  content: ['./resources/views/**/*.blade.php', './resources/js/**/*.js'],
};
```

## Tailwind v4 (CSS-First)

### Theme CSS (CSS Custom Properties → @theme)

```css
/* resources/css/theme.css */
@import 'tailwindcss';

@theme {
  /* Colors */
  --color-bg-primary: var(--color-background-primary);
  --color-bg-secondary: var(--color-background-secondary);
  --color-bg-tertiary: var(--color-background-tertiary);
  --color-bg-inverse: var(--color-background-inverse);

  --color-text-primary: var(--color-text-primary);
  --color-text-secondary: var(--color-text-secondary);
  --color-text-muted: var(--color-text-muted);
  --color-text-inverse: var(--color-text-inverse);
  --color-text-link: var(--color-text-link);

  --color-accent-primary: var(--color-accent-primary);
  --color-accent-on-primary: var(--color-accent-on-primary);
  --color-accent-primary-hover: var(--color-accent-primary-hover);
  --color-accent-primary-active: var(--color-accent-primary-active);
  --color-accent-secondary: var(--color-accent-secondary);

  --color-border-default: var(--color-border-default);
  --color-border-focus: var(--color-border-focus);
  --color-border-error: var(--color-border-error);
  --color-border-success: var(--color-border-success);

  --color-status-success: var(--color-status-success);
  --color-status-warning: var(--color-status-warning);
  --color-status-error: var(--color-status-error);
  --color-status-info: var(--color-status-info);

  /* Spacing */
  --spacing-comp-xs: var(--spacing-component-xs);
  --spacing-comp-sm: var(--spacing-component-sm);
  --spacing-comp-md: var(--spacing-component-md);
  --spacing-comp-lg: var(--spacing-component-lg);
  --spacing-comp-xl: var(--spacing-component-xl);
  --spacing-layout-gutter: var(--spacing-layout-gutter);
  --spacing-layout-section: var(--spacing-layout-section);
  --spacing-layout-page: var(--spacing-layout-page);

  /* Border Radius */
  --radius-comp-sm: var(--border-radius-component-sm);
  --radius-comp: var(--border-radius-component-md);
  --radius-comp-lg: var(--border-radius-component-lg);
  --radius-comp-full: var(--border-radius-component-full);

  /* Shadows */
  --shadow-elev-1: var(--shadow-elevation-1);
  --shadow-elev-2: var(--shadow-elevation-2);
  --shadow-elev-3: var(--shadow-elevation-3);
  --shadow-elev-4: var(--shadow-elevation-4);
  --shadow-focus: var(--shadow-focus-ring);

  /* Font Families */
  --font-sans: var(--font-family-sans), system-ui, sans-serif;
  --font-heading: var(--font-family-heading), system-ui, sans-serif;
  --font-mono: var(--font-family-mono), ui-monospace, monospace;

  /* Font Sizes */
  --text-heading-xl: var(--font-size-heading-xl);
  --text-heading-lg: var(--font-size-heading-lg);
  --text-heading-md: var(--font-size-heading-md);
  --text-heading-sm: var(--font-size-heading-sm);
  --text-body-lg: var(--font-size-body-lg);
  --text-body-md: var(--font-size-body-md);
  --text-body-sm: var(--font-size-body-sm);
  --text-body-xs: var(--font-size-body-xs);

  /* Line Heights */
  --leading-heading-xl: var(--font-line-height-heading-xl);
  --leading-heading-lg: var(--font-line-height-heading-lg);
  --leading-heading-md: var(--font-line-height-heading-md);
  --leading-heading-sm: var(--font-line-height-heading-sm);
  --leading-body-lg: var(--font-line-height-body-lg);
  --leading-body-md: var(--font-line-height-body-md);
  --leading-body-sm: var(--font-line-height-body-sm);
  --leading-body-xs: var(--font-line-height-body-xs);

  /* Letter Spacing */
  --tracking-heading-xl: var(--font-letter-spacing-heading-xl);
  --tracking-heading-lg: var(--font-letter-spacing-heading-lg);
  --tracking-heading-md: var(--font-letter-spacing-heading-md);
  --tracking-heading-sm: var(--font-letter-spacing-heading-sm);
  --tracking-body-lg: var(--font-letter-spacing-body-lg);
  --tracking-body-md: var(--font-letter-spacing-body-md);
  --tracking-body-sm: var(--font-letter-spacing-body-sm);
  --tracking-body-xs: var(--font-letter-spacing-body-xs);

  /* Font Weights */
  --font-weight-heading-xl: var(--font-weight-heading-xl);
  --font-weight-heading-lg: var(--font-weight-heading-lg);
  --font-weight-heading-md: var(--font-weight-heading-md);
  --font-weight-heading-sm: var(--font-weight-heading-sm);
  --font-weight-body-lg: var(--font-weight-body-lg);
  --font-weight-body-md: var(--font-weight-body-md);
  --font-weight-body-sm: var(--font-weight-body-sm);
  --font-weight-body-xs: var(--font-weight-body-xs);

  /* Transitions */
  --duration-instant: var(--motion-duration-instant);
  --duration-fast: var(--motion-duration-fast);
  --duration-normal: var(--motion-duration-normal);
  --duration-slow: var(--motion-duration-slow);

  --ease-standard: var(--motion-easing-standard);
  --ease-decelerate: var(--motion-easing-decelerate);
  --ease-accelerate: var(--motion-easing-accelerate);

  /* Z-Index */
  --z-dropdown: var(--z-index-dropdown);
  --z-sticky: var(--z-index-sticky);
  --z-modal-backdrop: var(--z-index-modal-backdrop);
  --z-modal: var(--z-index-modal);
  --z-popover: var(--z-index-popover);
  --z-tooltip: var(--z-index-tooltip);
  --z-toast: var(--z-index-toast);

  /* Max Width */
  --max-width-narrow: var(--max-width-narrow);
  --max-width-read: var(--max-width-read);
  --max-width-standard: var(--max-width-standard);
  --max-width-wide: var(--max-width-wide);

  /* Breakpoints */
  --breakpoint-mobile: var(--breakpoint-mobile);
  --breakpoint-tablet: var(--breakpoint-tablet);
  --breakpoint-desktop: var(--breakpoint-desktop);
  --breakpoint-wide: var(--breakpoint-wide);
}

/* Utility mappings */
@utility container-narrow {
  max-width: var(--max-width-narrow);
  margin-inline: auto;
  padding-inline: var(--spacing-layout-gutter);
}
@utility container-read {
  max-width: var(--max-width-read);
  margin-inline: auto;
  padding-inline: var(--spacing-layout-gutter);
}
@utility container-standard {
  max-width: var(--max-width-standard);
  margin-inline: auto;
  padding-inline: var(--spacing-layout-gutter);
}
@utility container-wide {
  max-width: var(--max-width-wide);
  margin-inline: auto;
  padding-inline: var(--spacing-layout-gutter);
}

@utility rounded-comp {
  border-radius: var(--radius-comp);
}
@utility rounded-comp-sm {
  border-radius: var(--radius-comp-sm);
}
@utility rounded-comp-lg {
  border-radius: var(--radius-comp-lg);
}
@utility rounded-comp-full {
  border-radius: var(--radius-comp-full);
}

@utility shadow-elev-1 {
  box-shadow: var(--shadow-elev-1);
}
@utility shadow-elev-2 {
  box-shadow: var(--shadow-elev-2);
}
@utility shadow-elev-3 {
  box-shadow: var(--shadow-elev-3);
}
@utility shadow-elev-4 {
  box-shadow: var(--shadow-elev-4);
}
@utility shadow-focus {
  box-shadow: var(--shadow-focus);
}

@utility duration-instant {
  transition-duration: var(--duration-instant);
}
@utility duration-fast {
  transition-duration: var(--duration-fast);
}
@utility duration-normal {
  transition-duration: var(--duration-normal);
}
@utility duration-slow {
  transition-duration: var(--duration-slow);
}

@utility ease-standard {
  transition-timing-function: var(--ease-standard);
}
@utility ease-decelerate {
  transition-timing-function: var(--ease-decelerate);
}
@utility ease-accelerate {
  transition-timing-function: var(--ease-accelerate);
}
```

### Global CSS Entry Point

```css
/* resources/css/app.css */
@import './theme.css';
@import './variables.css'; /* Design token CSS custom properties */

/* Base styles */
* {
  box-sizing: border-box;
}

html {
  font-family: var(--font-sans);
  font-size: 16px;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

body {
  margin: 0;
  background-color: var(--color-bg-primary);
  color: var(--color-text-primary);
  transition:
    background-color var(--duration-normal) var(--ease-standard),
    color var(--duration-normal) var(--ease-standard);
}

/* Focus visible polyfill */
:focus:not(:focus-visible) {
  outline: none;
}
:focus-visible {
  outline: none;
  box-shadow: var(--shadow-focus);
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}

/* High contrast */
@media (prefers-contrast: more) {
  :root {
    --color-border-default: var(--color-text-primary);
    --shadow-elev-1: 0 0 0 1px var(--color-text-primary);
    --shadow-elev-2: 0 0 0 2px var(--color-text-primary);
  }
}
```

## Vite Configuration

### For Tailwind v3

```javascript
// vite.config.js (v3)
import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';

export default defineConfig({
  plugins: [
    laravel({
      input: ['resources/css/app.css', 'resources/js/app.js'],
      refresh: true,
    }),
  ],
  css: {
    postcss: './postcss.config.js',
  },
});
```

```javascript
// postcss.config.js (v3)
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

### For Tailwind v4

```javascript
// vite.config.js (v4)
import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [
    laravel({
      input: ['resources/css/app.css', 'resources/js/app.js'],
      refresh: true,
    }),
    tailwindcss(),
  ],
});
```

## Version Detection

```php
// Laravel service provider or helper
function getTailwindVersion(): string
{
    $packageJson = json_decode(file_get_contents(base_path('package.json')), true);
    $version = $packageJson['devDependencies']['tailwindcss'] ??
               $packageJson['dependencies']['tailwindcss'] ?? '';

    if (str_starts_with($version, '4') || str_starts_with($version, '^4')) {
        return '4';
    }
    return '3';
}

// Usage in component generation
$tailwindVersion = getTailwindVersion();
if ($tailwindVersion === '4') {
    // Generate theme.css + globals.css
} else {
    // Generate tailwind.config.js + tailwind.preset.js
}
```

## Dark Mode

Both versions support class-based dark mode:

```css
/* variables.css */
:root {
  --color-bg-primary: #f0f4f8;
  --color-text-primary: #102a43;
  /* ... light mode values */
}

.dark {
  --color-bg-primary: #102a43;
  --color-text-primary: #f0f4f8;
  /* ... dark mode values */
}
```

```javascript
// tailwind.config.js (v3)
export default {
  darkMode: 'class',
  // ...
};
```

```css
/* theme.css (v4) */
@custom-variant dark (&:where(.dark, .dark *));
```

## Utility Classes Reference

| Category   | v3 Class                | v4 Class                | Token                    |
| ---------- | ----------------------- | ----------------------- | ------------------------ |
| Background | `bg-bg-primary`         | `bg-bg-primary`         | `--color-bg-primary`     |
| Text       | `text-text-primary`     | `text-text-primary`     | `--color-text-primary`   |
| Accent     | `bg-accent-primary`     | `bg-accent-primary`     | `--color-accent-primary` |
| Border     | `border-border-default` | `border-border-default` | `--color-border-default` |
| Spacing    | `p-comp-md`             | `p-comp-md`             | `--spacing-comp-md`      |
| Radius     | `rounded-comp`          | `rounded-comp`          | `--radius-comp`          |
| Shadow     | `shadow-elev-1`         | `shadow-elev-1`         | `--shadow-elev-1`        |
| Duration   | `duration-fast`         | `duration-fast`         | `--duration-fast`        |
| Easing     | `ease-standard`         | `ease-standard`         | `--ease-standard`        |
| Container  | `container-standard`    | `container-standard`    | `--max-width-standard`   |

## Anti-Patterns

| Anti-Pattern              | Problem              | Fix                          |
| ------------------------- | -------------------- | ---------------------------- |
| Hardcoded Tailwind values | `bg-blue-500`, `p-4` | Use semantic token utilities |
| Mixing v3 and v4 syntax   | Conflicts, confusion | Pick one per project         |
| No dark mode support      | Broken in dark       | Define both modes in tokens  |
| Missing content paths     | Classes purged       | Configure content globs      |
| No `@custom-variant` (v4) | Dark mode broken     | Add dark variant             |
