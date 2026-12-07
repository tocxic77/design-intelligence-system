# Laravel Implementation Validation — Reference Guide

## Overview

Validation ensures **Blade components, Tailwind configs, and asset pipeline** comply with design system standards. Runs in CI and locally.

## Validation Layers

### 1. Blade Component Validation

#### Rules

```javascript
// validation/rules/blade.js
export const bladeRules = [
  // No hardcoded colors
  {
    name: 'no-hardcoded-colors',
    pattern:
      /(bg|text|border|ring|fill|stroke)-(red|blue|green|yellow|purple|pink|indigo|cyan|teal|orange|amber|lime|emerald|rose|fuchsia|violet|sky|slate|zinc|neutral|stone|gray|white|black)-\d+/,
    message:
      'Hardcoded color detected. Use semantic token utility (e.g., bg-accent-primary, text-text-primary)',
    severity: 'error',
  },

  // No hardcoded spacing
  {
    name: 'no-hardcoded-spacing',
    pattern: /\b(p|m|gap|space-x|space-y|inset)-(\d+(\.\d+)?)\b/,
    message: 'Hardcoded spacing detected. Use component spacing (e.g., p-comp-md, gap-comp-lg)',
    severity: 'error',
  },

  // No hardcoded radius
  {
    name: 'no-hardcoded-radius',
    pattern: /\brounded-(none|sm|md|lg|xl|2xl|3xl|full)\b/,
    message:
      'Hardcoded radius detected. Use component radius (e.g., rounded-comp, rounded-comp-lg)',
    severity: 'error',
  },

  // No hardcoded shadows
  {
    name: 'no-hardcoded-shadow',
    pattern: /\bshadow-(sm|md|lg|xl|2xl|inner|none)\b/,
    message: 'Hardcoded shadow detected. Use elevation (e.g., shadow-elev-1, shadow-elev-2)',
    severity: 'error',
  },

  // No hardcoded font sizes
  {
    name: 'no-hardcoded-font-size',
    pattern: /\btext-(xs|sm|base|lg|xl|2xl|3xl|4xl|5xl|6xl|7xl|8xl|9xl)\b/,
    message:
      'Hardcoded font size detected. Use semantic type scale (e.g., text-body-md, text-heading-lg)',
    severity: 'error',
  },

  // No hardcoded durations
  {
    name: 'no-hardcoded-duration',
    pattern: /\bduration-(\d+)\b/,
    message:
      'Hardcoded duration detected. Use motion tokens (e.g., duration-fast, duration-normal)',
    severity: 'error',
  },

  // Component must have @props with defaults
  {
    name: 'component-props-defaults',
    pattern: /@props\s*\(/,
    validate: content => {
      const propsMatch = content.match(/@props\s*\(\s*\[([\s\S]*?)\]\s*\)/);
      if (!propsMatch) return { pass: false, message: 'Missing @props declaration' };
      const props = propsMatch[1];
      const hasDefaults = /=>/.test(props);
      return { pass: hasDefaults, message: 'All props must have defaults' };
    },
    severity: 'error',
  },

  // Interactive elements must have focus styles
  {
    name: 'interactive-focus-styles',
    pattern: /<(button|a|input|select|textarea|\[role="button"\])/,
    validate: content => {
      const hasFocus = /focus:|focus-visible:/.test(content);
      return { pass: hasFocus, message: 'Interactive element missing focus styles' };
    },
    severity: 'error',
  },

  // Form inputs must have labels
  {
    name: 'input-has-label',
    pattern: /<(input|select|textarea)/,
    validate: (content, file) => {
      const hasLabel = /<label|aria-label|aria-labelledby/.test(content);
      return { pass: hasLabel, message: 'Form input missing associated label' };
    },
    severity: 'error',
  },

  // Images must have alt
  {
    name: 'image-has-alt',
    pattern: /<img/,
    validate: content => {
      const hasAlt = /alt=/.test(content);
      return { pass: hasAlt, message: 'Image missing alt attribute' };
    },
    severity: 'error',
  },

  // No inline styles for tokens
  {
    name: 'no-inline-token-styles',
    pattern: /style\s*=\s*["'][^"']*var\(--(color|spacing|radius|shadow|font)/,
    message: 'Inline style with design token. Use utility class instead',
    severity: 'warning',
  },
];
```

#### Runner

```javascript
// validation/run-blade-validation.js
import { glob } from 'glob';
import { readFileSync } from 'fs';
import { bladeRules } from './rules/blade.js';

export async function validateBladeComponents(projectPath) {
  const files = await glob('resources/views/components/**/*.blade.php', { cwd: projectPath });
  const results = [];

  for (const file of files) {
    const content = readFileSync(file, 'utf-8');
    const fileResults = { file, errors: [], warnings: [] };

    for (const rule of bladeRules) {
      if (rule.pattern.test(content)) {
        if (rule.validate) {
          const result = rule.validate(content, file);
          if (!result.pass) {
            fileResults[rule.severity === 'error' ? 'errors' : 'warnings'].push({
              rule: rule.name,
              message: result.message || rule.message,
              line: findLine(content, rule.pattern),
            });
          }
        } else {
          fileResults[rule.severity === 'error' ? 'errors' : 'warnings'].push({
            rule: rule.name,
            message: rule.message,
            line: findLine(content, rule.pattern),
          });
        }
      }
    }

    if (fileResults.errors.length || fileResults.warnings.length) {
      results.push(fileResults);
    }
  }

  return results;
}
```

### 2. Tailwind Config Validation

#### v3 Validation

```javascript
// validation/rules/tailwind-v3.js
export function validateTailwindV3(config, tokens) {
  const errors = [];
  const warnings = [];

  // Check all semantic colors mapped
  const requiredColors = [
    'bg.primary',
    'bg.secondary',
    'bg.tertiary',
    'bg.inverse',
    'bg.accent',
    'text.primary',
    'text.secondary',
    'text.muted',
    'text.inverse',
    'text.link',
    'accent.primary',
    'accent.onPrimary',
    'accent.primaryHover',
    'accent.primaryActive',
    'accent.secondary',
    'border.default',
    'border.focus',
    'border.error',
    'border.success',
    'status.success',
    'status.warning',
    'status.error',
    'status.info',
  ];

  for (const color of requiredColors) {
    const path = `theme.extend.colors.${color.replace(/\./g, '.')}`;
    if (!getPath(config, path)) {
      errors.push(`Missing color mapping: ${color}`);
    } else if (!getPath(config, path).startsWith('var(--')) {
      warnings.push(`Color ${color} uses raw value instead of CSS variable`);
    }
  }

  // Check spacing
  const requiredSpacing = [
    'comp-xs',
    'comp-sm',
    'comp-md',
    'comp-lg',
    'comp-xl',
    'layout-gutter',
    'layout-section',
    'layout-page',
  ];
  for (const spacing of requiredSpacing) {
    const path = `theme.extend.spacing.${spacing}`;
    if (!getPath(config, path)) {
      errors.push(`Missing spacing: ${spacing}`);
    }
  }

  // Check darkMode
  if (config.darkMode !== 'class') {
    errors.push('darkMode must be "class"');
  }

  return { errors, warnings };
}
```

#### v4 Validation

```javascript
// validation/rules/tailwind-v4.js
export function validateTailwindV4(themeCSS, tokens) {
  const errors = [];
  const warnings = [];

  // Check @theme block exists
  if (!themeCSS.includes('@theme')) {
    errors.push('Missing @theme block');
  }

  // Check all semantic tokens as CSS variables
  const requiredVars = [
    '--color-bg-primary',
    '--color-text-primary',
    '--color-accent-primary',
    '--spacing-comp-md',
    '--radius-comp',
    '--shadow-elev-1',
    '--font-sans',
    '--text-body-md',
    '--duration-fast',
    '--ease-standard',
    '--z-dropdown',
    '--max-width-standard',
  ];

  for (const variable of requiredVars) {
    if (!themeCSS.includes(variable)) {
      warnings.push(`Missing theme variable: ${variable}`);
    }
  }

  // Check @custom-variant dark
  if (!themeCSS.includes('@custom-variant dark')) {
    errors.push('Missing @custom-variant dark for dark mode');
  }

  // Check @utility definitions
  const requiredUtilities = [
    'container-standard',
    'rounded-comp',
    'shadow-elev-1',
    'duration-fast',
    'ease-standard',
  ];
  for (const utility of requiredUtilities) {
    if (!themeCSS.includes(`@utility ${utility}`)) {
      warnings.push(`Missing @utility: ${utility}`);
    }
  }

  return { errors, warnings };
}
```

### 3. Asset Pipeline Validation

```javascript
// validation/rules/assets.js
export async function validateAssets(projectPath) {
  const errors = [];
  const warnings = [];

  // Check fonts exist and are WOFF2
  const fontFiles = await glob('public/fonts/**/*', { cwd: projectPath });
  const woff2Fonts = fontFiles.filter(f => f.endsWith('.woff2'));
  if (fontFiles.length > woff2Fonts.length) {
    warnings.push('Some fonts not in WOFF2 format');
  }

  // Check font-display: swap in CSS
  const fontCSS = readFileSync('public/css/fonts.css', 'utf-8');
  if (!fontCSS.includes('font-display: swap')) {
    errors.push('Missing font-display: swap in @font-face');
  }

  // Check icon sprite exists
  const spritePath = 'public/icons/sprite.svg';
  if (!existsSync(spritePath)) {
    errors.push('Missing icon sprite');
  } else {
    const sprite = readFileSync(spritePath, 'utf-8');
    if (!sprite.includes('<symbol id=')) {
      warnings.push('Icon sprite has no symbols');
    }
  }

  // Check design-tokens.css exists
  if (!existsSync('public/css/design-tokens.css')) {
    errors.push('Missing design-tokens.css');
  }

  // Check manifest exists
  if (!existsSync('public/build/manifest.json')) {
    warnings.push('Missing Vite manifest (cache busting may not work)');
  }

  return { errors, warnings };
}
```

### 4. Design Token Compliance (Visual QA Integration)

```javascript
// validation/token-compliance.js
import { validateTokens } from 'visual-qa';

export async function validateTokenCompliance(projectPath, url) {
  // Run Visual QA token compliance check
  const report = await validateTokens({
    project: path.basename(projectPath),
    url,
    capabilities: ['computed-styles'],
    selectors: [
      '[class*="bg-"], [class*="text-"], [class*="border-"], [class*="p-"], [class*="m-"], [class*="gap-"], [class*="rounded-"], [class*="shadow-"]',
    ],
  });

  const errors = [];
  const warnings = [];

  for (const finding of report.findings) {
    if (finding.type === 'token-mismatch') {
      if (finding.severity === 'critical' || finding.severity === 'high') {
        errors.push(`Token mismatch: ${finding.element.selector} - ${finding.diagnosis.tokenGap}`);
      } else {
        warnings.push(
          `Token mismatch: ${finding.element.selector} - ${finding.diagnosis.tokenGap}`
        );
      }
    }
  }

  return { errors, warnings, report };
}
```

## CLI Command

```bash
# Run all validations
laravel-design validate --project=example-saas

# Specific validation
laravel-design validate --project=example-saas --layer=blade
laravel-design validate --project=example-saas --layer=tailwind
laravel-design validate --project=example-saas --layer=assets
laravel-design validate --project=example-saas --layer=tokens --url=http://localhost:3000

# Output formats
laravel-design validate --project=example-saas --format=json
laravel-design validate --project=example-saas --format=markdown
laravel-design validate --project=example-saas --format=github-annotation
```

## CI Integration

```yaml
# .github/workflows/laravel-validation.yml
name: Laravel Design Validation
on: [push, pull_request]

jobs:
  validate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: '20', cache: 'pnpm' }
      - run: pnpm install --frozen-lockfile
      - run: pnpm build:all
      - run: pnpm serve:preview & sleep 10
      - run: |
          pnpm laravel-design validate \
            --project=example-saas \
            --url=http://localhost:3000 \
            --format=github-annotation
```

## Exit Codes

| Code | Meaning                      |
| ---- | ---------------------------- |
| 0    | All validations passed       |
| 1    | Errors found (blocking)      |
| 2    | Warnings only (non-blocking) |
| 3    | Validation script error      |

## Anti-Patterns

| Anti-Pattern              | Problem                    | Fix                           |
| ------------------------- | -------------------------- | ----------------------------- |
| Skipping validation in CI | Regressions ship           | Required in CI                |
| Only checking Blade       | Misses config issues       | Validate all layers           |
| No Visual QA integration  | Token drift undetected     | Token compliance check        |
| Ignoring warnings         | Technical debt accumulates | Track warnings, fix in sprint |
| No line numbers           | Hard to fix                | Report line numbers           |
