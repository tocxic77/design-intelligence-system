# Platform Adapters — Reference Guide

## Overview

Platform adapters transform **semantic + component tokens** into platform-specific formats. Each adapter is a pure function: tokens in → platform output.

## Supported Platforms

| Platform        | Format                | Use Case                               |
| --------------- | --------------------- | -------------------------------------- |
| **CSS**         | CSS Custom Properties | No framework, vanilla, any framework   |
| **Tailwind v3** | JS Config + Preset    | Existing Tailwind v3 projects          |
| **Tailwind v4** | CSS @theme + @utility | New projects, modern CSS               |
| **JavaScript**  | ESM + CJS             | React, Vue, Svelte, vanilla JS         |
| **JSON**        | Flat JSON             | Cross-platform, tooling, documentation |
| **SCSS**        | Sass Map + Variables  | Legacy Sass projects                   |

## Adapter Architecture

```javascript
// Each adapter exports:
export function buildCSS(tokens) {
  return cssString;
}
export function buildTailwindV3(tokens) {
  return { config, preset };
}
export function buildTailwindV4(tokens) {
  return { themeCSS, globalsCSS };
}
export function buildJS(tokens) {
  return { esm, cjs };
}
export function buildJSON(tokens) {
  return flatJSON;
}
export function buildSCSS(tokens) {
  return scssString;
}
```

## CSS Adapter (CSS Custom Properties)

### Output Structure

```css
/* dist/project/css/variables.css */
:root {
  /* Color - Background */
  --color-background-primary-light: #f0f4f8;
  --color-background-primary-dark: #102a43;
  --color-background-secondary-light: #d9e2ec;
  --color-background-secondary-dark: #1e293b;
  --color-background-tertiary-light: #bcccdc;
  --color-background-tertiary-dark: #334155;
  --color-background-inverse-light: #102a43;
  --color-background-inverse-dark: #f0f4f8;
  --color-background-accent-light: #2563eb;
  --color-background-accent-dark: #3b82f6;

  /* Color - Text */
  --color-text-primary-light: #102a43;
  --color-text-primary-dark: #f0f4f8;
  --color-text-secondary-light: #486581;
  --color-text-secondary-dark: #94a3b8;
  --color-text-muted-light: #627d98;
  --color-text-muted-dark: #64748b;
  --color-text-inverse-light: #f0f4f8;
  --color-text-inverse-dark: #102a43;
  --color-text-link-light: #2563eb;
  --color-text-link-dark: #60a5fa;

  /* Color - Accent */
  --color-accent-primary-light: #2563eb;
  --color-accent-primary-dark: #3b82f6;
  --color-accent-on-primary-light: #ffffff;
  --color-accent-on-primary-dark: #ffffff;
  --color-accent-primary-hover-light: #1d4ed8;
  --color-accent-primary-hover-dark: #60a5fa;
  --color-accent-primary-active-light: #1e40af;
  --color-accent-primary-active-dark: #93c5fd;
  --color-accent-secondary-light: #06b6d4;
  --color-accent-secondary-dark: #22d3ee;

  /* Color - Border */
  --color-border-default-light: #bcccdc;
  --color-border-default-dark: #334155;
  --color-border-focus-light: #2563eb;
  --color-border-focus-dark: #3b82f6;
  --color-border-error-light: #ef4444;
  --color-border-error-dark: #f87171;
  --color-border-success-light: #10b981;
  --color-border-success-dark: #34d399;

  /* Color - Status */
  --color-status-success-light: #10b981;
  --color-status-success-dark: #34d399;
  --color-status-warning-light: #f59e0b;
  --color-status-warning-dark: #fbbf24;
  --color-status-error-light: #ef4444;
  --color-status-error-dark: #f87171;
  --color-status-info-light: #3b82f6;
  --color-status-info-dark: #60a5fa;

  /* Spacing - Component */
  --spacing-component-xs: 4px;
  --spacing-component-sm: 8px;
  --spacing-component-md: 16px;
  --spacing-component-lg: 24px;
  --spacing-component-xl: 32px;

  /* Spacing - Layout */
  --spacing-layout-gutter: 24px;
  --spacing-layout-section: 64px;
  --spacing-layout-page: 96px;

  /* Border Radius - Component */
  --border-radius-component-sm: 4px;
  --border-radius-component-md: 8px;
  --border-radius-component-lg: 12px;
  --border-radius-component-full: 9999px;

  /* Shadow - Elevation */
  --shadow-elevation-1: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --shadow-elevation-2: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1);
  --shadow-elevation-3: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1);
  --shadow-elevation-4: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1);
  --shadow-focus-ring: 0 0 0 3px rgba(37, 99, 235, 0.4);

  /* Typography */
  --font-family-sans: 'Inter', system-ui, sans-serif;
  --font-family-heading: 'Geist', 'Inter', system-ui, sans-serif;
  --font-family-mono: 'JetBrains Mono', 'Fira Code', ui-monospace, monospace;

  --font-size-heading-xl: 3.75rem;
  --font-size-heading-lg: 2.25rem;
  --font-size-heading-md: 1.5rem;
  --font-size-heading-sm: 1.25rem;
  --font-size-body-lg: 1.125rem;
  --font-size-body-md: 1rem;
  --font-size-body-sm: 0.875rem;
  --font-size-body-xs: 0.75rem;

  --font-line-height-heading-xl: 1.1;
  --font-line-height-heading-lg: 1.1;
  --font-line-height-heading-md: 1.25;
  --font-line-height-heading-sm: 1.25;
  --font-line-height-body-lg: 1.6;
  --font-line-height-body-md: 1.5;
  --font-line-height-body-sm: 1.5;
  --font-line-height-body-xs: 1.5;

  --font-letter-spacing-heading-xl: -0.025em;
  --font-letter-spacing-heading-lg: -0.025em;
  --font-letter-spacing-heading-md: 0;
  --font-letter-spacing-heading-sm: 0;
  --font-letter-spacing-body-lg: 0;
  --font-letter-spacing-body-md: 0;
  --font-letter-spacing-body-sm: 0.025em;
  --font-letter-spacing-body-xs: 0.025em;

  --font-weight-heading-xl: 700;
  --font-weight-heading-lg: 700;
  --font-weight-heading-md: 600;
  --font-weight-heading-sm: 600;
  --font-weight-body-lg: 500;
  --font-weight-body-md: 400;
  --font-weight-body-sm: 400;
  --font-weight-body-xs: 400;

  /* Motion */
  --motion-duration-instant: 0ms;
  --motion-duration-fast: 100ms;
  --motion-duration-normal: 200ms;
  --motion-duration-slow: 400ms;

  --motion-easing-standard: cubic-bezier(0.22, 1, 0.36, 1);
  --motion-easing-decelerate: cubic-bezier(0, 0, 0.2, 1);
  --motion-easing-accelerate: cubic-bezier(0.4, 0, 1, 1);

  /* Breakpoints */
  --breakpoint-mobile: 640px;
  --breakpoint-tablet: 1024px;
  --breakpoint-desktop: 1280px;
  --breakpoint-wide: 1536px;

  /* Z-Index */
  --z-index-dropdown: 100;
  --z-index-sticky: 200;
  --z-index-modal-backdrop: 300;
  --z-index-modal: 400;
  --z-index-popover: 500;
  --z-index-tooltip: 600;
  --z-index-toast: 700;

  /* Max Width */
  --max-width-narrow: 480px;
  --max-width-read: 720px;
  --max-width-standard: 1024px;
  --max-width-wide: 1440px;
}

/* Dark mode */
.dark {
  --color-background-primary: var(--color-background-primary-dark);
  --color-background-secondary: var(--color-background-secondary-dark);
  --color-background-tertiary: var(--color-background-tertiary-dark);
  --color-background-inverse: var(--color-background-inverse-dark);
  --color-background-accent: var(--color-background-accent-dark);

  --color-text-primary: var(--color-text-primary-dark);
  --color-text-secondary: var(--color-text-secondary-dark);
  --color-text-muted: var(--color-text-muted-dark);
  --color-text-inverse: var(--color-text-inverse-dark);
  --color-text-link: var(--color-text-link-dark);

  --color-accent-primary: var(--color-accent-primary-dark);
  --color-accent-on-primary: var(--color-accent-on-primary-dark);
  --color-accent-primary-hover: var(--color-accent-primary-hover-dark);
  --color-accent-primary-active: var(--color-accent-primary-active-dark);
  --color-accent-secondary: var(--color-accent-secondary-dark);

  --color-border-default: var(--color-border-default-dark);
  --color-border-focus: var(--color-border-focus-dark);
  --color-border-error: var(--color-border-error-dark);
  --color-border-success: var(--color-border-success-dark);

  --color-status-success: var(--color-status-success-dark);
  --color-status-warning: var(--color-status-warning-dark);
  --color-status-error: var(--color-status-error-dark);
  --color-status-info: var(--color-status-info-dark);
}
```

### Usage

```html
<link rel="stylesheet" href="/css/variables.css" />
<style>
  .my-component {
    background: var(--color-background-primary);
    color: var(--color-text-primary);
    padding: var(--spacing-component-md);
    border-radius: var(--border-radius-component-md);
    box-shadow: var(--shadow-elevation-1);
  }
</style>
```

## Tailwind v3 Adapter

### Config Output

```javascript
// dist/project/tailwind-v3/tailwind.config.js
import { fontFamily } from 'tailwindcss/defaultTheme';

export default {
  darkMode: 'class',
  content: [],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: 'var(--color-background-primary)',
          secondary: 'var(--color-background-secondary)',
          tertiary: 'var(--color-background-tertiary)',
          inverse: 'var(--color-background-inverse)',
          accent: 'var(--color-background-accent)',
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
        comp: 'var(--border-radius-component-md)',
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
      fontFamily: {
        sans: ['var(--font-family-sans)', ...fontFamily.sans],
        heading: ['var(--font-family-heading)', ...fontFamily.sans],
        mono: ['var(--font-family-mono)', ...fontFamily.mono],
      },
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
      zIndex: {
        dropdown: 'var(--z-index-dropdown)',
        sticky: 'var(--z-index-sticky)',
        'modal-backdrop': 'var(--z-index-modal-backdrop)',
        modal: 'var(--z-index-modal)',
        popover: 'var(--z-index-popover)',
        tooltip: 'var(--z-index-tooltip)',
        toast: 'var(--z-index-toast)',
      },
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

### Preset Output

```javascript
// dist/project/tailwind-v3/tailwind.preset.js
import config from './tailwind.config.js';

export default {
  ...config,
  content: ['./resources/views/**/*.blade.php', './resources/js/**/*.js'],
};
```

## Tailwind v4 Adapter

### Theme CSS Output

```css
/* dist/project/tailwind-v4/theme.css */
@import 'tailwindcss';

@theme {
  /* Colors */
  --color-bg-primary: var(--color-background-primary);
  --color-bg-secondary: var(--color-background-secondary);
  --color-bg-tertiary: var(--color-background-tertiary);
  --color-bg-inverse: var(--color-background-inverse);
  --color-bg-accent: var(--color-background-accent);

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

### Globals CSS Output

```css
/* dist/project/tailwind-v4/globals.css */
@import './theme.css';
@import '../../css/variables.css';

/* Base styles already in variables.css */

/* Dark mode variant */
@custom-variant dark (&:where(.dark, .dark *));
```

## JavaScript Adapter

### ESM Output

```javascript
// dist/project/js/tokens.js
export const tokens = {
  color: {
    background: {
      primary: { light: '#f0f4f8', dark: '#102a43' },
      secondary: { light: '#d9e2ec', dark: '#1e293b' },
      tertiary: { light: '#bcccdc', dark: '#334155' },
      inverse: { light: '#102a43', dark: '#f0f4f8' },
      accent: { light: '#2563eb', dark: '#3b82f6' },
    },
    text: {
      primary: { light: '#102a43', dark: '#f0f4f8' },
      secondary: { light: '#486581', dark: '#94a3b8' },
      muted: { light: '#627d98', dark: '#64748b' },
      inverse: { light: '#f0f4f8', dark: '#102a43' },
      link: { light: '#2563eb', dark: '#60a5fa' },
    },
    accent: {
      primary: { light: '#2563eb', dark: '#3b82f6' },
      onPrimary: { light: '#ffffff', dark: '#ffffff' },
      primaryHover: { light: '#1d4ed8', dark: '#60a5fa' },
      primaryActive: { light: '#1e40af', dark: '#93c5fd' },
      secondary: { light: '#06b6d4', dark: '#22d3ee' },
    },
    // ... rest of colors
  },
  spacing: {
    component: { xs: '4px', sm: '8px', md: '16px', lg: '24px', xl: '32px' },
    layout: { gutter: '24px', section: '64px', page: '96px' },
  },
  borderRadius: {
    component: { sm: '4px', md: '8px', lg: '12px', full: '9999px' },
  },
  shadow: {
    elevation: {
      1: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
      2: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
      3: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)',
      4: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
    },
    focusRing: '0 0 0 3px rgba(37, 99, 235, 0.4)',
  },
  typography: {
    fontFamilies: {
      sans: "'Inter', system-ui, sans-serif",
      heading: "'Geist', 'Inter', system-ui, sans-serif",
      mono: "'JetBrains Mono', 'Fira Code', ui-monospace, monospace",
    },
    fontSizes: {
      heading: { xl: '3.75rem', lg: '2.25rem', md: '1.5rem', sm: '1.25rem' },
      body: { lg: '1.125rem', md: '1rem', sm: '0.875rem', xs: '0.75rem' },
    },
    lineHeights: {
      heading: { xl: 1.1, lg: 1.1, md: 1.25, sm: 1.25 },
      body: { lg: 1.6, md: 1.5, sm: 1.5, xs: 1.5 },
    },
    letterSpacings: {
      heading: { xl: '-0.025em', lg: '-0.025em', md: '0', sm: '0' },
      body: { lg: '0', md: '0', sm: '0.025em', xs: '0.025em' },
    },
    fontWeights: {
      heading: { xl: 700, lg: 700, md: 600, sm: 600 },
      body: { lg: 500, md: 400, sm: 400, xs: 400 },
    },
  },
  motion: {
    duration: { instant: '0ms', fast: '100ms', normal: '200ms', slow: '400ms' },
    easing: {
      standard: 'cubic-bezier(0.22, 1, 0.36, 1)',
      decelerate: 'cubic-bezier(0, 0, 0.2, 1)',
      accelerate: 'cubic-bezier(0.4, 0, 1, 1)',
    },
  },
  breakpoints: { mobile: '640px', tablet: '1024px', desktop: '1280px', wide: '1536px' },
  zIndex: {
    dropdown: 100,
    sticky: 200,
    modalBackdrop: 300,
    modal: 400,
    popover: 500,
    tooltip: 600,
    toast: 700,
  },
  maxWidth: { narrow: '480px', read: '720px', standard: '1024px', wide: '1440px' },
};

export default tokens;
```

### CJS Output

```javascript
// dist/project/js/tokens.cjs
const tokens = {/* same as ESM */};
module.exports = tokens;
module.exports.default = tokens;
```

## JSON Adapter

### Flat JSON Output

```json
// dist/project/json/tokens.json
{
  "color-background-primary-light": "#f0f4f8",
  "color-background-primary-dark": "#102a43",
  "color-background-secondary-light": "#d9e2ec",
  "color-background-secondary-dark": "#1e293b",
  "color-text-primary-light": "#102a43",
  "color-text-primary-dark": "#f0f4f8",
  "spacing-component-xs": "4px",
  "spacing-component-sm": "8px",
  "spacing-component-md": "16px",
  "border-radius-component-sm": "4px",
  "border-radius-component-md": "8px",
  "shadow-elevation-1": "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
  "font-family-sans": "'Inter', system-ui, sans-serif",
  "font-size-heading-xl": "3.75rem",
  "font-size-body-md": "1rem",
  "motion-duration-fast": "100ms",
  "motion-easing-standard": "cubic-bezier(0.22, 1, 0.36, 1)",
  "breakpoint-mobile": "640px",
  "z-index-dropdown": 100,
  "max-width-standard": "1024px"
}
```

## SCSS Adapter

### SCSS Output

```scss
// dist/project/scss/_tokens.scss
$tokens: (
  color: (
    background: (
      primary: (
        light: #f0f4f8,
        dark: #102a43,
      ),
      secondary: (
        light: #d9e2ec,
        dark: #1e293b,
      ),
      tertiary: (
        light: #bcccdc,
        dark: #334155,
      ),
      inverse: (
        light: #102a43,
        dark: #f0f4f8,
      ),
      accent: (
        light: #2563eb,
        dark: #3b82f6,
      ),
    ),
    text: (
      primary: (
        light: #102a43,
        dark: #f0f4f8,
      ),
      secondary: (
        light: #486581,
        dark: #94a3b8,
      ),
      muted: (
        light: #627d98,
        dark: #64748b,
      ),
      inverse: (
        light: #f0f4f8,
        dark: #102a43,
      ),
      link: (
        light: #2563eb,
        dark: #60a5fa,
      ),
    ),
    // ... rest
  ),
  spacing: (
    component: (
      xs: 4px,
      sm: 8px,
      md: 16px,
      lg: 24px,
      xl: 32px,
    ),
    layout: (
      gutter: 24px,
      section: 64px,
      page: 96px,
    ),
  ),
  border-radius: (
    component: (
      sm: 4px,
      md: 8px,
      lg: 12px,
      full: 9999px,
    ),
  ),
  shadow: (
    elevation: (
      1: 0 1px 2px 0 rgba(0, 0, 0, 0.05),
      2: 0 4px 6px -1px rgba(0, 0, 0, 0.1),
      3: 0 10px 15px -3px rgba(0, 0, 0, 0.1),
      4: 0 20px 25px -5px rgba(0, 0, 0, 0.1),
    ),
    focus-ring: 0 0 0 3px rgba(37, 99, 235, 0.4),
  ),
  typography: (
    font-families: (
      sans: 'Inter, system-ui, sans-serif',
      heading: 'Geist, Inter, system-ui, sans-serif',
      mono: 'JetBrains Mono, Fira Code, ui-monospace, monospace',
    ),
    font-sizes: (
      heading: (
        xl: 3.75rem,
        lg: 2.25rem,
        md: 1.5rem,
        sm: 1.25rem,
      ),
      body: (
        lg: 1.125rem,
        md: 1rem,
        sm: 0.875rem,
        xs: 0.75rem,
      ),
    ),
    // ...
  ),
  motion: (
    duration: (
      instant: 0ms,
      fast: 100ms,
      normal: 200ms,
      slow: 400ms,
    ),
    easing: (
      standard: 'cubic-bezier(0.22, 1, 0.36, 1)',
      decelerate: 'cubic-bezier(0, 0, 0.2, 1)',
      accelerate: 'cubic-bezier(0.4, 0, 1, 1)',
    ),
  ),
  breakpoints: (
    mobile: 640px,
    tablet: 1024px,
    desktop: 1280px,
    wide: 1536px,
  ),
  z-index: (
    dropdown: 100,
    sticky: 200,
    modal-backdrop: 300,
    modal: 400,
    popover: 500,
    tooltip: 600,
    toast: 700,
  ),
  max-width: (
    narrow: 480px,
    read: 720px,
    standard: 1024px,
    wide: 1440px,
  ),
);

// Helper functions
@function token($path) {
  @return map-get($tokens, $path);
}

@function color($category, $name, $mode: light) {
  @return map-get(map-get(map-get($tokens, color), $category), $name) [$mode];
}

@function spacing($category, $size) {
  @return map-get(map-get($tokens, spacing), $category) [$size];
}

@function radius($category, $size) {
  @return map-get(map-get($tokens, border-radius), $category) [$size];
}

@function shadow($name) {
  @return map-get(map-get($tokens, shadow), $name);
}

@function font($category, $size) {
  @return map-get(map-get(map-get($tokens, typography), 'font-sizes'), $category) [$size];
}
```

## Adapter Validation

Each adapter must:

- [ ] Output all semantic tokens
- [ ] Maintain dark/light mode for colors
- [ ] Use consistent naming conventions
- [ ] Generate valid syntax for target platform
- [ ] Pass round-trip test (token → adapter → parsed token = original)
- [ ] Include TypeScript types for JS output
