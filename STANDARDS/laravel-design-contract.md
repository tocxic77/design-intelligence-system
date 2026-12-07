# Laravel Design Output Contract

**Version:** 1.0.0

## Overview

This contract defines the **exact output format** and **integration requirements** for consuming design tokens in Laravel projects using Blade, CSS, Tailwind CSS 3.x, and Tailwind CSS 4.x. The tokens are the **single source of truth** — all implementations derive from them.

## Version Compatibility

| Component    | Versions Supported | Notes                               |
| ------------ | ------------------ | ----------------------------------- |
| Laravel      | 10.x, 11.x         | LTS preferred                       |
| PHP          | 8.2+               | Required for typed Blade components |
| Tailwind CSS | 3.4+, 4.0+         | Dual adapter output                 |
| Vite         | 5.x+               | For asset pipeline                  |
| Node.js      | 20+                | For build tools                     |

---

## 1. Token Structure (DTCG Format)

### Three-Level Architecture

```
tokens/
├── primitive/              # Level 1: Raw values (no references)
│   ├── color.dtcg.json
│   ├── spacing.dtcg.json
│   ├── typography.dtcg.json
│   ├── border.dtcg.json
│   ├── shadow.dtcg.json
│   └── motion.dtcg.json
├── semantic/               # Level 2: Meaningful aliases (ref primitives)
│   ├── color.dtcg.json
│   ├── spacing.dtcg.json
│   ├── typography.dtcg.json
│   ├── border.dtcg.json
│   ├── shadow.dtcg.json
│   └── motion.dtcg.json
└── component/              # Level 3: Component-specific (ref semantic)
    ├── button.dtcg.json
    ├── card.dtcg.json
    ├── input.dtcg.json
    ├── badge.dtcg.json
    ├── modal.dtcg.json
    └── navigation.dtcg.json
```

### Reference Rules

| Level     | Can Reference              | Example                                       |
| --------- | -------------------------- | --------------------------------------------- |
| Primitive | None (literal values only) | `"$value": "#3b82f6"`                         |
| Semantic  | Primitive only             | `"$value": "{color.primitive.blue.500}"`      |
| Component | Semantic only              | `"$value": "{color.semantic.accent.primary}"` |

### Project Overrides

Projects define identity at **semantic level**:

```json
// PROJECT_SYSTEMS/example-fintech/tokens.dtcg.json
{
  "project": {
    "name": "example-fintech",
    "neutralRamp": "warm",
    "accent": {
      "primary": { "$value": "#f97316", "$type": "color" }
    }
  },
  "color": {
    "semantic": {
      "background": {
        "primary": {
          "dark": { "$value": "{color.primitive.warm.900}", "$type": "color" },
          "light": { "$value": "{color.primitive.warm.50}", "$type": "color" }
        }
      },
      "accent": {
        "primary": {
          "dark": { "$value": "{project.accent.primary}", "$type": "color" },
          "light": { "$value": "{project.accent.primary}", "$type": "color" }
        }
      }
    }
  }
}
```

---

## 2. CSS Custom Properties Output

### Generated File: `dist/{project}/css/variables.css`

```css
/**
 * Design Tokens — CSS Custom Properties
 * Project: example-fintech
 * Generated: 2026-12-04T19:30:00Z
 * Source: tokens/semantic/*.dtcg.json
 * DO NOT EDIT DIRECTLY — Regenerate via design-tokens toolkit
 */

:root {
  /* ============================================================
     COLOR — Semantic tokens (light mode defaults)
     ============================================================ */

  /* Background */
  --color-background-primary: #f7f4ee;
  --color-background-secondary: #efe9df;
  --color-background-tertiary: #e6dfd3;
  --color-background-inverse: #12110f;

  /* Text */
  --color-text-primary: #1f1b16;
  --color-text-secondary: #5e554a;
  --color-text-muted: #7b7266;
  --color-text-inverse: #efe9de;
  --color-text-link: #f97316;
  --color-text-link-hover: #ea580c;

  /* Accent */
  --color-accent-primary: #f97316;
  --color-accent-on-primary: #ffffff;
  --color-accent-secondary: #16a34a;
  --color-accent-on-secondary: #ffffff;

  /* Border */
  --color-border-default: #d6ccc2;
  --color-border-focus: #f97316;
  --color-border-error: #dc2626;
  --color-border-success: #16a34a;

  /* Status */
  --color-status-success: #16a34a;
  --color-status-warning: #f59e0b;
  --color-status-error: #dc2626;
  --color-status-info: #3b82f6;

  /* ============================================================
     TYPOGRAPHY
     ============================================================ */

  /* Font Families (4 characters + mono) */
  --font-family-sans: 'Instrument Sans', 'DM Sans', 'Figtree', system-ui, sans-serif;
  --font-family-heading: 'Geist', 'Inter', 'IBM Plex Sans', system-ui, sans-serif;
  --font-family-display: 'Instrument Serif', 'Georgia', serif;
  --font-family-mono: 'JetBrains Mono', 'Fira Code', monospace;

  /* Font Sizes — Fluid scale using clamp() */
  --font-size-heading-xl: clamp(2.5rem, 5vw, 4rem); /* 40-64px */
  --font-size-heading-lg: clamp(2rem, 4vw, 3rem); /* 32-48px */
  --font-size-heading-md: clamp(1.5rem, 3vw, 2rem); /* 24-32px */
  --font-size-heading-sm: clamp(1.25rem, 2.5vw, 1.5rem); /* 20-24px */
  --font-size-body-lg: clamp(1.125rem, 2vw, 1.25rem); /* 18-20px */
  --font-size-body-md: clamp(1rem, 1.5vw, 1.125rem); /* 16-18px */
  --font-size-body-sm: 0.875rem; /* 14px */
  --font-size-body-xs: 0.75rem; /* 12px */
  --font-size-code-md: 0.875rem; /* 14px */

  /* Line Heights */
  --font-line-height-heading: 1.15;
  --font-line-height-body: 1.6;
  --font-line-height-code: 1.5;

  /* Font Weights */
  --font-weight-light: 300;
  --font-weight-normal: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;

  /* Letter Spacing */
  --font-letter-spacing-tight: -0.02em;
  --font-letter-spacing-normal: 0;
  --font-letter-spacing-wide: 0.02em;

  /* ============================================================
     SPACING — Semantic aliases
     ============================================================ */

  /* Component spacing */
  --spacing-component-xs: 4px;
  --spacing-component-sm: 8px;
  --spacing-component-md: 16px;
  --spacing-component-lg: 24px;
  --spacing-component-xl: 32px;

  /* Layout spacing */
  --spacing-layout-gutter: 24px;
  --spacing-layout-section: 64px;
  --spacing-layout-page: 96px;

  /* ============================================================
     BORDER RADIUS
     ============================================================ */
  --border-radius-component-sm: 4px;
  --border-radius-component-md: 8px;
  --border-radius-component-lg: 12px;
  --border-radius-component-full: 9999px;

  /* ============================================================
     SHADOWS
     ============================================================ */
  --shadow-elevation-1: 0 1px 2px rgba(18, 17, 15, 0.05);
  --shadow-elevation-2: 0 4px 8px rgba(18, 17, 15, 0.08);
  --shadow-elevation-3: 0 8px 24px rgba(18, 17, 15, 0.1);
  --shadow-elevation-4: 0 16px 48px rgba(18, 17, 15, 0.12);
  --shadow-focus-ring: 0 0 0 3px rgba(249, 115, 22, 0.4);

  /* ============================================================
     MOTION
     ============================================================ */
  --motion-duration-instant: 0ms;
  --motion-duration-fast: 120ms;
  --motion-duration-normal: 160ms;
  --motion-duration-slow: 300ms;
  --motion-easing-standard: cubic-bezier(0.22, 1, 0.36, 1);
  --motion-easing-decelerate: cubic-bezier(0, 0, 0.2, 1);
  --motion-easing-accelerate: cubic-bezier(0.4, 0, 1, 1);

  /* ============================================================
     BREAKPOINTS
     ============================================================ */
  --breakpoint-mobile: 375px;
  --breakpoint-tablet: 768px;
  --breakpoint-desktop: 1024px;
  --breakpoint-wide: 1440px;

  /* ============================================================
     Z-INDEX LAYERS
     ============================================================ */
  --z-index-base: 0;
  --z-index-dropdown: 100;
  --z-index-sticky: 200;
  --z-index-modal-backdrop: 300;
  --z-index-modal: 400;
  --z-index-popover: 500;
  --z-index-tooltip: 600;
  --z-index-toast: 700;
}

/* ============================================================
   DARK MODE — Media query based (default)
   ============================================================ */
@media (prefers-color-scheme: dark) {
  :root {
    /* Background */
    --color-background-primary: #12110f;
    --color-background-secondary: #1c1a18;
    --color-background-tertiary: #262421;
    --color-background-inverse: #f7f4ee;

    /* Text */
    --color-text-primary: #efe9de;
    --color-text-secondary: #aaa398;
    --color-text-muted: #8a847a;
    --color-text-inverse: #1f1b16;
    --color-text-link: #fb923c;
    --color-text-link-hover: #fed7aa;

    /* Border */
    --color-border-default: #44403c;
    --color-border-focus: #fb923c;
    --color-border-error: #f87171;
    --color-border-success: #4ade80;

    /* Status */
    --color-status-success: #4ade80;
    --color-status-warning: #fbbf24;
    --color-status-error: #f87171;
    --color-status-info: #60a5fa;

    /* Shadows */
    --shadow-elevation-1: 0 1px 2px rgba(0, 0, 0, 0.3);
    --shadow-elevation-2: 0 4px 8px rgba(0, 0, 0, 0.4);
    --shadow-elevation-3: 0 8px 24px rgba(0, 0, 0, 0.5);
    --shadow-elevation-4: 0 16px 48px rgba(0, 0, 0, 0.6);
    --shadow-focus-ring: 0 0 0 3px rgba(251, 146, 60, 0.4);
  }
}

/* ============================================================
   REDUCED MOTION
   ============================================================ */
@media (prefers-reduced-motion: reduce) {
  :root {
    --motion-duration-instant: 0ms;
    --motion-duration-fast: 0ms;
    --motion-duration-normal: 0ms;
    --motion-duration-slow: 0ms;
  }
}

/* ============================================================
   HIGH CONTRAST
   ============================================================ */
@media (prefers-contrast: high) {
  :root {
    --color-border-default: currentColor;
    --color-border-focus: currentColor;
    --shadow-focus-ring: 0 0 0 3px currentColor;
  }
}
```

### Laravel Integration

```blade
{{-- resources/views/partials/head.blade.php --}}
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    {{-- Design tokens CSS --}}
    <link rel="stylesheet" href="{{ asset('css/design-tokens.css') }}">

    {{-- Vite assets (Tailwind, JS) --}}
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
```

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
    // Copy design tokens to public
    build: {
        copyPublicDir: true,
    },
});

// resources/css/app.css
@import "design-tokens.css";  // Copied from dist/{project}/css/variables.css

/* Or if using Tailwind 4: */
@import "../../dist/example-fintech/tailwind/v4/globals.css";
```

---

## 3. Tailwind CSS 3.x Integration

### Generated: `dist/{project}/tailwind/v3/tailwind.config.js`

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'media',
  content: ['./resources/views/**/*.blade.php', './resources/js/**/*.{js,vue,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: {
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
          secondary: 'var(--color-accent-secondary)',
        },
        border: {
          DEFAULT: 'var(--color-border-default)',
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
      fontFamily: {
        sans: ['var(--font-family-sans)'],
        heading: ['var(--font-family-heading)'],
        display: ['var(--font-family-display)'],
        mono: ['var(--font-family-mono)'],
      },
      fontSize: {
        'heading-xl': [
          'var(--font-size-heading-xl)',
          {
            lineHeight: 'var(--font-line-height-heading)',
            fontWeight: 'var(--font-weight-bold)',
            letterSpacing: 'var(--font-letter-spacing-tight)',
          },
        ],
        'heading-lg': [
          'var(--font-size-heading-lg)',
          {
            lineHeight: 'var(--font-line-height-heading)',
            fontWeight: 'var(--font-weight-bold)',
            letterSpacing: 'var(--font-letter-spacing-tight)',
          },
        ],
        'heading-md': [
          'var(--font-size-heading-md)',
          {
            lineHeight: 'var(--font-line-height-heading)',
            fontWeight: 'var(--font-weight-semibold)',
            letterSpacing: 'var(--font-letter-spacing-tight)',
          },
        ],
        'heading-sm': [
          'var(--font-size-heading-sm)',
          {
            lineHeight: 'var(--font-line-height-heading)',
            fontWeight: 'var(--font-weight-medium)',
            letterSpacing: 'var(--font-letter-spacing-normal)',
          },
        ],
        'body-lg': [
          'var(--font-size-body-lg)',
          {
            lineHeight: 'var(--font-line-height-body)',
            fontWeight: 'var(--font-weight-normal)',
          },
        ],
        'body-md': [
          'var(--font-size-body-md)',
          {
            lineHeight: 'var(--font-line-height-body)',
            fontWeight: 'var(--font-weight-normal)',
          },
        ],
        'body-sm': [
          'var(--font-size-body-sm)',
          {
            lineHeight: 'var(--font-line-height-body)',
            fontWeight: 'var(--font-weight-normal)',
          },
        ],
        'body-xs': [
          'var(--font-size-body-xs)',
          {
            lineHeight: 'var(--font-line-height-body)',
            fontWeight: 'var(--font-weight-medium)',
          },
        ],
        'code-md': [
          'var(--font-size-code-md)',
          {
            lineHeight: 'var(--font-line-height-code)',
            fontFamily: 'var(--font-family-mono)',
          },
        ],
      },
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
      borderRadius: {
        'comp-sm': 'var(--border-radius-component-sm)',
        'comp-md': 'var(--border-radius-component-md)',
        'comp-lg': 'var(--border-radius-component-lg)',
        'comp-full': 'var(--border-radius-component-full)',
      },
      boxShadow: {
        'elev-1': 'var(--shadow-elevation-1)',
        'elev-2': 'var(--shadow-elevation-2)',
        'elev-3': 'var(--shadow-elevation-3)',
        'elev-4': 'var(--shadow-elevation-4)',
        focus: 'var(--shadow-focus-ring)',
      },
      transitionDuration: {
        instant: 'var(--motion-duration-instant)',
        fast: 'var(--motion-duration-fast)',
        normal: 'var(--motion-duration-normal)',
        slow: 'var(--motion-duration-slow)',
      },
      transitionTimingFunction: {
        standard: 'var(--motion-easing-standard)',
        decelerate: 'var(--motion-easing-decelerate)',
        accelerate: 'var(--motion-easing-accelerate)',
      },
      screens: {
        mobile: 'var(--breakpoint-mobile)',
        tablet: 'var(--breakpoint-tablet)',
        desktop: 'var(--breakpoint-desktop)',
        wide: 'var(--breakpoint-wide)',
      },
      zIndex: {
        base: 'var(--z-index-base)',
        dropdown: 'var(--z-index-dropdown)',
        sticky: 'var(--z-index-sticky)',
        'modal-backdrop': 'var(--z-index-modal-backdrop)',
        modal: 'var(--z-index-modal)',
        popover: 'var(--z-index-popover)',
        tooltip: 'var(--z-index-tooltip)',
        toast: 'var(--z-index-toast)',
      },
    },
  },
  plugins: [],
};
```

### Project Tailwind Config (Extends Preset)

```javascript
// tailwind.config.js (in Laravel project)
const preset = require('./dist/example-fintech/tailwind/v3/tailwind.preset.js');

module.exports = {
  ...preset,
  content: ['./resources/views/**/*.blade.php', './resources/js/**/*.js'],
  // Project-specific overrides if needed
  theme: {
    extend: {
      // ... preset.extend
    },
  },
};
```

---

## 4. Tailwind CSS 4.x Integration

### Generated: `dist/{project}/tailwind/v4/theme.css` (Primary)

```css
/* dist/example-fintech/tailwind/v4/theme.css */
@theme {
  /* Colors */
  --color-background-primary: var(--color-background-primary);
  --color-background-secondary: var(--color-background-secondary);
  --color-background-tertiary: var(--color-background-tertiary);
  --color-background-inverse: var(--color-background-inverse);

  --color-text-primary: var(--color-text-primary);
  --color-text-secondary: var(--color-text-secondary);
  --color-text-muted: var(--color-text-muted);
  --color-text-inverse: var(--color-text-inverse);
  --color-text-link: var(--color-text-link);

  --color-accent-primary: var(--color-accent-primary);
  --color-accent-on-primary: var(--color-accent-on-primary);
  --color-accent-secondary: var(--color-accent-secondary);

  --color-border-default: var(--color-border-default);
  --color-border-focus: var(--color-border-focus);
  --color-border-error: var(--color-border-error);
  --color-border-success: var(--color-border-success);

  --color-status-success: var(--color-status-success);
  --color-status-warning: var(--color-status-warning);
  --color-status-error: var(--color-status-error);
  --color-status-info: var(--color-status-info);

  /* Typography */
  --font-family-sans: var(--font-family-sans);
  --font-family-heading: var(--font-family-heading);
  --font-family-display: var(--font-family-display);
  --font-family-mono: var(--font-family-mono);

  --font-size-heading-xl: var(--font-size-heading-xl);
  --font-size-heading-lg: var(--font-size-heading-lg);
  --font-size-heading-md: var(--font-size-heading-md);
  --font-size-heading-sm: var(--font-size-heading-sm);
  --font-size-body-lg: var(--font-size-body-lg);
  --font-size-body-md: var(--font-size-body-md);
  --font-size-body-sm: var(--font-size-body-sm);
  --font-size-body-xs: var(--font-size-body-xs);
  --font-size-code-md: var(--font-size-code-md);

  --font-line-height-heading: var(--font-line-height-heading);
  --font-line-height-body: var(--font-line-height-body);
  --font-line-height-code: var(--font-line-height-code);

  --font-weight-light: var(--font-weight-light);
  --font-weight-normal: var(--font-weight-normal);
  --font-weight-medium: var(--font-weight-medium);
  --font-weight-semibold: var(--font-weight-semibold);
  --font-weight-bold: var(--font-weight-bold);

  --font-letter-spacing-tight: var(--font-letter-spacing-tight);
  --font-letter-spacing-normal: var(--font-letter-spacing-normal);
  --font-letter-spacing-wide: var(--font-letter-spacing-wide);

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
  --radius-comp-md: var(--border-radius-component-md);
  --radius-comp-lg: var(--border-radius-component-lg);
  --radius-comp-full: var(--border-radius-component-full);

  /* Shadows */
  --shadow-elev-1: var(--shadow-elevation-1);
  --shadow-elev-2: var(--shadow-elevation-2);
  --shadow-elev-3: var(--shadow-elevation-3);
  --shadow-elev-4: var(--shadow-elevation-4);
  --shadow-focus: var(--shadow-focus-ring);

  /* Motion */
  --duration-instant: var(--motion-duration-instant);
  --duration-fast: var(--motion-duration-fast);
  --duration-normal: var(--motion-duration-normal);
  --duration-slow: var(--motion-duration-slow);
  --easing-standard: var(--motion-easing-standard);
  --easing-decelerate: var(--motion-easing-decelerate);
  --easing-accelerate: var(--motion-easing-accelerate);

  /* Breakpoints */
  --breakpoint-mobile: var(--breakpoint-mobile);
  --breakpoint-tablet: var(--breakpoint-tablet);
  --breakpoint-desktop: var(--breakpoint-desktop);
  --breakpoint-wide: var(--breakpoint-wide);

  /* Z-Index */
  --z-index-base: var(--z-index-base);
  --z-index-dropdown: var(--z-index-dropdown);
  --z-index-sticky: var(--z-index-sticky);
  --z-index-modal-backdrop: var(--z-index-modal-backdrop);
  --z-index-modal: var(--z-index-modal);
  --z-index-popover: var(--z-index-popover);
  --z-index-tooltip: var(--z-index-tooltip);
  --z-index-toast: var(--z-index-toast);
}

/* Dark mode */
@media (prefers-color-scheme: dark) {
  @theme {
    --color-background-primary: var(--color-background-primary-dark);
    --color-background-secondary: var(--color-background-secondary-dark);
    --color-background-tertiary: var(--color-background-tertiary-dark);
    --color-background-inverse: var(--color-background-inverse-dark);

    --color-text-primary: var(--color-text-primary-dark);
    --color-text-secondary: var(--color-text-secondary-dark);
    --color-text-muted: var(--color-text-muted-dark);
    --color-text-inverse: var(--color-text-inverse-dark);
    --color-text-link: var(--color-text-link-dark);

    --color-accent-primary: var(--color-accent-primary-dark);
    --color-accent-on-primary: var(--color-accent-on-primary-dark);

    --color-border-default: var(--color-border-default-dark);
    --color-border-focus: var(--color-border-focus-dark);

    --shadow-elev-1: var(--shadow-elevation-1-dark);
    --shadow-elev-2: var(--shadow-elevation-2-dark);
    --shadow-elev-3: var(--shadow-elevation-3-dark);
    --shadow-elev-4: var(--shadow-elevation-4-dark);
    --shadow-focus: var(--shadow-focus-ring-dark);
  }
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  @theme {
    --duration-instant: 0ms;
    --duration-fast: 0ms;
    --duration-normal: 0ms;
    --duration-slow: 0ms;
  }
}
```

### Generated: `dist/{project}/tailwind/v4/globals.css` (Entry Point)

```css
/* dist/example-fintech/tailwind/v4/globals.css */
@import 'tailwindcss';
@import './theme.css';

@layer base {
  html {
    font-family: var(--font-family-sans);
    font-size: var(--font-size-body-md);
    line-height: var(--font-line-height-body);
    color: var(--color-text-primary);
    background-color: var(--color-background-primary);
  }

  *:focus-visible {
    outline: 2px solid var(--color-border-focus);
    outline-offset: 2px;
  }
}

@layer utilities {
  /* Semantic utility aliases */
  .bg-bg-primary {
    background-color: var(--color-background-primary);
  }
  .bg-bg-secondary {
    background-color: var(--color-background-secondary);
  }
  .bg-bg-tertiary {
    background-color: var(--color-background-tertiary);
  }
  .bg-accent-primary {
    background-color: var(--color-accent-primary);
  }
  .text-text-primary {
    color: var(--color-text-primary);
  }
  .text-text-muted {
    color: var(--color-text-muted);
  }
  .text-accent-primary {
    color: var(--color-accent-primary);
  }
  .border-border-default {
    border-color: var(--color-border-default);
  }
  .rounded-comp {
    border-radius: var(--radius-comp-md);
  }
  .shadow-elev-1 {
    box-shadow: var(--shadow-elev-1);
  }
  .shadow-elev-2 {
    box-shadow: var(--shadow-elev-2);
  }
  .shadow-elev-3 {
    box-shadow: var(--shadow-elev-3);
  }
  .shadow-focus {
    box-shadow: var(--shadow-focus);
  }
}
```

### Laravel Usage (Tailwind 4)

```css
/* resources/css/app.css */
@import '../../dist/example-fintech/tailwind/v4/globals.css';

/* Custom components using semantic utilities */
@layer components {
  .btn-primary {
    @apply bg-accent-primary text-white px-comp-md py-comp-sm rounded-comp 
           font-medium transition-colors duration-fast ease-standard
           hover:bg-accent-primary/90 focus-visible:shadow-focus;
  }

  .card {
    @apply bg-bg-primary border border-border-default rounded-comp-lg 
           shadow-elev-1 p-comp-md;
  }
}
```

```blade
{{-- resources/views/partials/head.blade.php --}}
@vite(['resources/css/app.css', 'resources/js/app.js'])
```

---

## 5. Blade Component Conventions

### Directory Structure

```
resources/views/components/
├── ui/                         # Primitive components (tokens only)
│   ├── button.blade.php
│   ├── input.blade.php
│   ├── badge.blade.php
│   ├── avatar.blade.php
│   ├── icon.blade.php
│   └── spinner.blade.php
├── layout/                     # Layout primitives
│   ├── container.blade.php
│   ├── grid.blade.php
│   ├── stack.blade.php
│   ├── section.blade.php
│   └── divider.blade.php
├── composite/                  # Business components
│   ├── card.blade.php
│   ├── form-field.blade.php
│   ├── data-table.blade.php
│   ├── navigation.blade.php
│   ├── modal.blade.php
│   └── toast.blade.php
└── forms/                      # Form-specific
    ├── select.blade.php
    ├── checkbox.blade.php
    ├── radio.blade.php
    └── textarea.blade.php
```

### Component Token Usage Rule

> **Components MUST use semantic tokens via CSS variables or Tailwind utilities. No hardcoded values.**

```blade
{{-- resources/views/components/ui/button.blade.php --}}
@props([
    'variant' => 'primary',     // primary, secondary, ghost, danger
    'size' => 'md',             // sm, md, lg
    'disabled' => false,
    'loading' => false,
    'type' => 'button',
    'class' => '',
])

<?php
$variants = [
    'primary' => 'bg-accent-primary text-white hover:bg-accent-primary/90',
    'secondary' => 'bg-bg-tertiary text-text-primary hover:bg-bg-secondary border border-border-default',
    'ghost' => 'bg-transparent text-text-primary hover:bg-bg-tertiary',
    'danger' => 'bg-status-error text-white hover:bg-status-error/90',
];

$sizes = [
    'sm' => 'px-comp-sm py-comp-xs text-body-sm',
    'md' => 'px-comp-md py-comp-sm text-body-md',
    'lg' => 'px-comp-lg py-comp-md text-body-lg',
];

$variantClass = $variants[$variant] ?? $variants['primary'];
$sizeClass = $sizes[$size] ?? $sizes['md'];
$disabledClass = $disabled ? 'opacity-50 cursor-not-allowed pointer-events-none' : '';
$loadingClass = $loading ? 'relative' : '';
?>

<button
    type="{{ $type }}"
    class="inline-flex items-center justify-center font-medium rounded-comp transition-all duration-fast ease-standard focus-visible:shadow-focus {{ $variantClass }} {{ $sizeClass }} {{ $disabledClass }} {{ $loadingClass }} {{ $class }}"
    {{ $disabled ? 'disabled' : '' }}
    {{ $attributes->except(['class']) }}
>
    @if($loading)
        <x-ui.spinner class="w-4 h-4 mr-2" />
    @endif
    {{ $slot }}
</button>
```

```blade
{{-- resources/views/components/ui/input.blade.php --}}
@props([
    'type' => 'text',
    'name',
    'id',
    'label',
    'error' => null,
    'placeholder' => '',
    'value' => null,
    'disabled' => false,
    'required' => false,
    'class' => '',
])

<div class="form-field w-full">
    @if($label)
        <label for="{{ $id }}" class="block text-body-sm font-medium text-text-primary mb-comp-xs">
            {{ $label }}
            @if($required)
                <span class="text-status-error ml-1" aria-hidden="true">*</span>
            @endif
        </label>
    @endif

    <input
        type="{{ $type }}"
        name="{{ $name }}"
        id="{{ $id }}"
        value="{{ $value }}"
        placeholder="{{ $placeholder }}"
        class="w-full bg-bg-primary border border-border-default rounded-comp-md px-comp-md py-comp-sm text-text-primary placeholder:text-text-muted transition-all duration-fast ease-standard
               focus:outline-none focus:border-border-focus focus:shadow-focus
               disabled:bg-bg-tertiary disabled:text-text-muted disabled:cursor-not-allowed
               {{ $error ? 'border-border-error focus:border-border-error focus:shadow-[0_0_0_3px_rgba(220,38,38,0.4)]' : '' }}
               {{ $class }}"
        {{ $disabled ? 'disabled' : '' }}
        {{ $required ? 'required' : '' }}
        {{ $attributes->except(['class', 'id', 'name', 'type', 'placeholder', 'value', 'disabled', 'required']) }}
    />

    @if($error)
        <p class="mt-comp-xs text-body-sm text-status-error" role="alert">{{ $error }}</p>
    @endif
</div>
```

### Usage in Views

```blade
{{-- resources/views/auth/login.blade.php --}}
<x-layout.auth>
    <x-layout.container class="py-layout-page">
        <x-layout.stack gap="comp-lg" class="max-w-md mx-auto">
            <x-ui.heading size="lg" class="text-center">Welcome back</x-ui.heading>

            <form method="POST" action="{{ route('login') }}" class="space-y-comp-md">
                @csrf

                <x-ui.input
                    type="email"
                    name="email"
                    id="email"
                    label="Email address"
                    placeholder="you@example.com"
                    required
                    :error="$errors->first('email')"
                    autocomplete="email"
                />

                <x-ui.input
                    type="password"
                    name="password"
                    id="password"
                    label="Password"
                    placeholder="••••••••"
                    required
                    :error="$errors->first('password')"
                    autocomplete="current-password"
                />

                <x-ui.button variant="primary" class="w-full">
                    Sign in
                </x-ui.button>
            </form>
        </x-layout.stack>
    </x-layout.container>
</x-layout.auth>
```

---

## 6. Separation: Tokens / Components / Layouts

| Layer          | Responsibility                           | Examples                                                        | Token Usage                            |
| -------------- | ---------------------------------------- | --------------------------------------------------------------- | -------------------------------------- |
| **Tokens**     | Atomic values, no composition            | `--color-accent-primary`, `--spacing-component-md`              | Source of truth                        |
| **Components** | Reusable UI units, single responsibility | `<x-ui.button>`, `<x-ui.input>`, `<x-ui.badge>`                 | Consume tokens via CSS vars / Tailwind |
| **Layouts**    | Page composition, responsive structure   | `<x-layout.container>`, `<x-layout.grid>`, `<x-layout.section>` | Compose components; use layout tokens  |

### Layout Components

```blade
{{-- resources/views/components/layout/container.blade.php --}}
@props(['maxWidth' => 'page', 'class' => ''])

<?php
$maxWidths = [
    'sm' => 'max-w-sm',
    'md' => 'max-w-md',
    'lg' => 'max-w-lg',
    'xl' => 'max-w-xl',
    '2xl' => 'max-w-2xl',
    'page' => 'max-w-[var(--spacing-layout-page)] mx-auto px-comp-md',
    'full' => 'w-full px-comp-md',
];
$maxWidthClass = $maxWidths[$maxWidth] ?? $maxWidths['page'];
?>

<div class="{{ $maxWidthClass }} {{ $class }}">
    {{ $slot }}
</div>
```

```blade
{{-- resources/views/components/layout/stack.blade.php --}}
@props(['gap' => 'comp-md', 'class' => '', 'as' => 'div'])

<?php
$gaps = [
    'none' => 'gap-0',
    'comp-xs' => 'gap-comp-xs',
    'comp-sm' => 'gap-comp-sm',
    'comp-md' => 'gap-comp-md',
    'comp-lg' => 'gap-comp-lg',
    'comp-xl' => 'gap-comp-xl',
    'layout-gutter' => 'gap-layout-gutter',
    'layout-section' => 'gap-layout-section',
];
$gapClass = $gaps[$gap] ?? 'gap-comp-md';
?>

<{{ $as }} class="flex flex-col {{ $gapClass }} {{ $class }}">
    {{ $slot }}
</{{ $as }}>
```

---

## 7. Font Management

### Self-Hosted (Recommended)

```
public/
├── fonts/
│   ├── Geist-Variable.woff2
│   ├── InstrumentSans-Variable.woff2
│   ├── InstrumentSerif-Regular.woff2
│   └── JetBrainsMono-Variable.woff2
```

```css
/* resources/css/fonts.css — Generated from tokens */
@font-face {
  font-family: 'Geist';
  src: url('/fonts/Geist-Variable.woff2') format('woff2-variations');
  font-weight: 100 900;
  font-stretch: 75% 125%;
  font-display: swap;
  font-named-instance: 'Regular';
}

@font-face {
  font-family: 'Instrument Sans';
  src: url('/fonts/InstrumentSans-Variable.woff2') format('woff2-variations');
  font-weight: 100 900;
  font-display: swap;
}

@font-face {
  font-family: 'Instrument Serif';
  src: url('/fonts/InstrumentSerif-Regular.woff2') format('woff2');
  font-weight: 400;
  font-display: swap;
}

@font-face {
  font-family: 'JetBrains Mono';
  src: url('/fonts/JetBrainsMono-Variable.woff2') format('woff2-variations');
  font-weight: 100 800;
  font-display: swap;
}
```

```blade
{{-- resources/views/partials/fonts.blade.php --}}
@php
    $fontSource = config('app.font_source', 'self-hosted');
@endphp

@if($fontSource === 'cdn')
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Instrument+Sans:wght@100..900&family=Instrument+Serif&family=JetBrains+Mono:wght@100..800&display=swap" rel="stylesheet">
@else
    <link rel="stylesheet" href="{{ asset('css/fonts.css') }}">
@endif
```

---

## 8. SVG Icon Management

### Sprite Generation (Build Step)

```javascript
// TOOLKIT/design-tokens/bin/build-icons.js
// Reads tokens.icons.library → generates sprite
// Output: public/icons/lucide.svg (or project-specific)
```

```blade
{{-- resources/views/components/ui/icon.blade.php --}}
@props(['name', 'size' => 'md', 'class' => '', 'ariaLabel' => null])

<?php
$sizes = [
    'xs' => 'w-3 h-3',      // 12px
    'sm' => 'w-4 h-4',      // 16px
    'md' => 'w-5 h-5',      // 20px
    'lg' => 'w-6 h-6',      // 24px
    'xl' => 'w-8 h-8',      // 32px
];
$sizeClass = $sizes[$size] ?? $sizes['md'];
$ariaAttr = $ariaLabel ? 'aria-label="' . e($ariaLabel) . '"' : 'aria-hidden="true"';
?>

<svg
    class="inline-block {{ $sizeClass }} text-current {{ $class }}"
    {{ $ariaAttr }}
    role="img"
>
    <use href="{{ asset('icons/lucide.svg#' . $name) }}"></use>
</svg>
```

```blade
{{-- Usage --}}
<x-ui.icon name="home" size="lg" />
<x-ui.icon name="user" aria-label="User profile" />
<x-ui.icon name="chevron-down" class="text-text-muted" />
```

---

## 9. Image Management

### Responsive Image Component

```blade
{{-- resources/views/components/ui/image.blade.php --}}
@props([
    'src',
    'alt',
    'width',
    'height',
    'loading' => 'lazy',
    'sizes' => '(max-width: 768px) 100vw, (max-width: 1440px) 50vw, 33vw',
    'class' => '',
    'priority' => false,
])

<?php
$loadingAttr = $priority ? 'eager' : $loading;
$priorityAttr = $priority ? 'fetchpriority="high"' : '';
?>

<img
    src="{{ $src }}"
    alt="{{ $alt }}"
    width="{{ $width }}"
    height="{{ $height }}"
    loading="{{ $loadingAttr }}"
    sizes="{{ $sizes }}"
    {{ $priorityAttr }}
    class="block {{ $class }}"
    {{ $attributes }}
>
```

### Vite Image Optimization

```javascript
// vite.config.js
import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import sharp from 'sharp';

export default defineConfig({
  plugins: [
    laravel({
      input: ['resources/css/app.css', 'resources/js/app.js'],
    }),
    {
      name: 'optimize-images',
      async generateBundle(options, bundle) {
        // Sharp optimization during build
        // Generates: webp, avif, responsive widths, LQIP
      },
    },
  ],
});
```

---

## 10. Responsive Design

### Breakpoints from Tokens

```css
/* Automatic from --breakpoint-* tokens */
/* Mobile First */
@media (min-width: 375px) {
} /* mobile */
@media (min-width: 768px) {
} /* tablet */
@media (min-width: 1024px) {
} /* desktop */
@media (min-width: 1440px) {
} /* wide */

/* Container Queries for Components */
@container (min-width: 320px) {
} /* xs container */
@container (min-width: 480px) {
} /* sm container */
@container (min-width: 768px) {
} /* md container */
@container (min-width: 1024px) {
} /* lg container */
```

### Blade Responsive Utilities

```blade
{{-- Conditional rendering by breakpoint --}}
@if (request()->header('Sec-CH-Width') < 768)
    {{-- Mobile only --}}
@else
    {{-- Tablet+ --}}
@endif

{{-- Or use CSS-only with Tailwind --}}
<div class="hidden tablet:block">Desktop content</div>
<div class="tablet:hidden">Mobile content</div>
```

---

## 11. Accessibility Baseline

### Required in Every Component

```blade
{{-- Focus visible --}}
<button class="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--color-border-focus)]">
```

```blade
{{-- ARIA labels for icon-only --}}
<button aria-label="Close dialog">
    <x-ui.icon name="x" />
</button>
```

```blade
{{-- Form associations --}}
<label for="email">Email</label>
<input id="email" type="email" aria-describedby="email-error" />
@error('email')
    <p id="email-error" role="alert">{{ $message }}</p>
@enderror
```

```blade
{{-- Heading hierarchy --}}
<h1>Page Title</h1>
<section aria-labelledby="section-heading">
    <h2 id="section-heading">Section</h2>
</section>
```

```blade
{{-- Landmarks --}}
<header role="banner">...</header>
<nav role="navigation">...</nav>
<main role="main">...</main>
<aside role="complementary">...</aside>
<footer role="contentinfo">...</footer>
```

### Reduced Motion

```css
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
```

### High Contrast

```css
@media (prefers-contrast: high) {
  :root {
    --color-border-default: currentColor;
    --color-border-focus: currentColor;
    --shadow-focus-ring: 0 0 0 3px currentColor;
  }
}
```

---

## 12. Build & Deployment

### Copy Tokens to Public

```json
// package.json (Laravel project)
{
  "scripts": {
    "design-tokens:copy": "cp -r ../design-intelligence-system/TOOLKIT/design-tokens/dist/example-fintech/css/variables.css public/css/design-tokens.css && cp -r ../design-intelligence-system/TOOLKIT/design-tokens/dist/example-fintech/tailwind/v3/tailwind.preset.js .",
    "design-tokens:build": "cd ../design-intelligence-system && pnpm --filter design-tokens run build:tokens example-fintech",
    "build": "npm run design-tokens:build && npm run design-tokens:copy && vite build"
  }
}
```

### CI Pipeline

```yaml
# .github/workflows/design-tokens.yml
name: Design Tokens
on:
  push:
    paths:
      - 'design-intelligence-system/TOOLKIT/design-tokens/**'
  workflow_dispatch:

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v3
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'pnpm'
      - run: pnpm install --frozen-lockfile
        working-directory: ./design-intelligence-system
      - run: pnpm --filter design-tokens run build:tokens --all
        working-directory: ./design-intelligence-system
      - run: pnpm --filter design-tokens run test
        working-directory: ./design-intelligence-system
```

---

## 13. Validation Checklist

### Pre-Deployment Verification

| Check                   | Command                                                          | Expected           |
| ----------------------- | ---------------------------------------------------------------- | ------------------ |
| Token build succeeds    | `pnpm --filter design-tokens run build:tokens --all`             | Exit 0             |
| CSS variables valid     | `npx stylelint public/css/design-tokens.css`                     | No errors          |
| Tailwind 3 config valid | `npx tailwindcss --config=dist/.../tailwind.config.js --postcss` | No errors          |
| Tailwind 4 theme valid  | `npx @tailwindcss/postcss --config=dist/.../theme.css`           | No errors          |
| Blade components render | `php artisan view:cache`                                         | No errors          |
| No hardcoded values     | `grep -r "#[0-9a-fA-F]\{6\}" resources/views/components/`        | Only in comments   |
| Accessibility baseline  | `pnpm --filter visual-qa run test --project=example-fintech`     | 0 critical/serious |
| Visual regression       | `pnpm --filter visual-qa run regress --baseline=main`            | All pass           |

---

## 14. Versioning & Updates

### Token Versioning

```
design-tokens/
├── CHANGELOG.md
├── package.json          # version: "1.2.0"
└── tokens/
    └── semantic/
        └── color.dtcg.json
```

### Semantic Versioning Rules

| Change Type | Version Bump                                               | Example       |
| ----------- | ---------------------------------------------------------- | ------------- |
| Patch       | Bug fix, documentation                                     | 1.2.0 → 1.2.1 |
| Minor       | New tokens, new component variants (backward compatible)   | 1.2.0 → 1.3.0 |
| Major       | Breaking changes (token rename, removal, structure change) | 1.2.0 → 2.0.0 |

### Update Procedure

1. **Design System Architect** updates tokens in `design-intelligence-system`
2. **Version bump** per semver
3. **CHANGELOG.md** updated with migration notes
4. **Release** tagged in git
5. **Laravel projects** update via `composer update` or manual copy
6. **Visual QA** runs regression against new tokens
7. **Deploy** after passing all checks

---

## Appendix: Token Naming Quick Reference

| Category                 | CSS Variable                   | Tailwind 3              | Tailwind 4                                     | JS/TS                      |
| ------------------------ | ------------------------------ | ----------------------- | ---------------------------------------------- | -------------------------- |
| Color background primary | `--color-background-primary`   | `bg-background-primary` | `bg-background-primary`                        | `color.background.primary` |
| Color text muted         | `--color-text-muted`           | `text-text-muted`       | `text-text-muted`                              | `color.text.muted`         |
| Color accent primary     | `--color-accent-primary`       | `bg-accent-primary`     | `bg-accent-primary`                            | `color.accent.primary`     |
| Spacing component md     | `--spacing-component-md`       | `p-comp-md`             | `p-comp-md`                                    | `spacing.component.md`     |
| Font size heading lg     | `--font-size-heading-lg`       | `text-heading-lg`       | `text-heading-lg`                              | `typography.heading.lg`    |
| Border radius comp md    | `--border-radius-component-md` | `rounded-comp`          | `rounded-comp`                                 | `border.radius.compMd`     |
| Shadow elev 2            | `--shadow-elevation-2`         | `shadow-elev-2`         | `shadow-elev-2`                                | `shadow.elevation[2]`      |
| Duration fast            | `--motion-duration-fast`       | `duration-fast`         | `duration-fast`                                | `motion.duration.fast`     |
| Breakpoint tablet        | `--breakpoint-tablet`          | `tablet:`               | `@media (min-width: var(--breakpoint-tablet))` | `breakpoints.tablet`       |
