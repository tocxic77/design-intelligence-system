# Visual QA Fixtures — Reference Guide

## Overview

Fixtures are **isolated test pages** that exercise components in all their variants, states, and contexts. They serve as the ground truth for Visual QA validation.

## Fixture Structure

```
TEMPLATES/visual-qa-fixture/
├── broken/                    # Deliberately broken (for testing QA detection)
│   ├── index.html
│   └── variants.json
├── button/
│   ├── index.html
│   ├── variants.json
│   └── baseline/
│       ├── chromium/
│       ├── firefox/
│       └── webkit/
├── input/
├── badge/
├── avatar/
├── card/
├── container/
├── grid/
├── stack/
├── navigation/
├── modal/
├── toast/
├── data-table/
├── form-field/
└── composite/
    └── dashboard/
```

## Fixture HTML Template

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Visual QA Fixture: {{ component }}</title>
    <link rel="stylesheet" href="/css/variables.css" />
    <link rel="stylesheet" href="/css/design-tokens.css" />
    <style>
      /* Fixture-specific styles only - no component styles */
      body {
        padding: 2rem;
        font-family: var(--font-family-sans);
      }
      .fixture-section {
        margin-bottom: 4rem;
      }
      .fixture-title {
        font-size: 1.5rem;
        font-weight: 600;
        margin-bottom: 1rem;
      }
      .variant-grid {
        display: grid;
        gap: 1.5rem;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      }
      .variant-card {
        padding: 1rem;
        border: 1px solid var(--color-border-default);
        border-radius: var(--border-radius-component-md);
      }
      .variant-name {
        font-size: 0.875rem;
        font-weight: 500;
        color: var(--color-text-secondary);
        margin-bottom: 0.5rem;
      }
    </style>
  </head>
  <body>
    <header>
      <h1>{{ component }} Fixture</h1>
      <p>All variants, sizes, and states for Visual QA validation</p>
    </header>

    <main>
      {{#each sections}}
      <section class="fixture-section">
        <h2 class="fixture-title">{{ title }}</h2>
        <div class="variant-grid">
          {{#each variants}}
          <div class="variant-card" data-variant="{{ name }}" data-state="{{ state }}">
            <div class="variant-name">{{ name }}{{#if state}} — {{ state }}{{/if}}</div>
            {{{ html }}}
          </div>
          {{/each}}
        </div>
      </section>
      {{/each}}
    </main>

    <script>
      // Auto-scroll for full-page screenshots
      if (window.visualQA) {
        window.visualQA.ready = true;
      }
    </script>
  </body>
</html>
```

## Variants.json Schema

```json
{
  "component": "button",
  "sections": [
    {
      "title": "Variants (default size)",
      "variants": [
        {
          "name": "primary",
          "state": "default",
          "html": "<button class=\"btn btn-primary\">Primary</button>"
        },
        {
          "name": "secondary",
          "state": "default",
          "html": "<button class=\"btn btn-secondary\">Secondary</button>"
        },
        {
          "name": "ghost",
          "state": "default",
          "html": "<button class=\"btn btn-ghost\">Ghost</button>"
        },
        {
          "name": "danger",
          "state": "default",
          "html": "<button class=\"btn btn-danger\">Danger</button>"
        },
        {
          "name": "success",
          "state": "default",
          "html": "<button class=\"btn btn-success\">Success</button>"
        },
        {
          "name": "outline",
          "state": "default",
          "html": "<button class=\"btn btn-outline\">Outline</button>"
        }
      ]
    },
    {
      "title": "Sizes (primary variant)",
      "variants": [
        {
          "name": "xs",
          "state": "default",
          "html": "<button class=\"btn btn-primary btn-xs\">Extra Small</button>"
        },
        {
          "name": "sm",
          "state": "default",
          "html": "<button class=\"btn btn-primary btn-sm\">Small</button>"
        },
        {
          "name": "md",
          "state": "default",
          "html": "<button class=\"btn btn-primary btn-md\">Medium</button>"
        },
        {
          "name": "lg",
          "state": "default",
          "html": "<button class=\"btn btn-primary btn-lg\">Large</button>"
        },
        {
          "name": "xl",
          "state": "default",
          "html": "<button class=\"btn btn-primary btn-xl\">Extra Large</button>"
        }
      ]
    },
    {
      "title": "States (primary, md)",
      "variants": [
        {
          "name": "default",
          "state": "default",
          "html": "<button class=\"btn btn-primary btn-md\">Default</button>"
        },
        {
          "name": "hover",
          "state": "hover",
          "html": "<button class=\"btn btn-primary btn-md\" style=\"background: var(--color-accent-primary-hover)\">Hover</button>"
        },
        {
          "name": "active",
          "state": "active",
          "html": "<button class=\"btn btn-primary btn-md\" style=\"background: var(--color-accent-primary-active)\">Active</button>"
        },
        {
          "name": "focus",
          "state": "focus",
          "html": "<button class=\"btn btn-primary btn-md\" style=\"box-shadow: var(--shadow-focus-ring)\">Focus</button>"
        },
        {
          "name": "disabled",
          "state": "disabled",
          "html": "<button class=\"btn btn-primary btn-md\" disabled>Disabled</button>"
        },
        {
          "name": "loading",
          "state": "loading",
          "html": "<button class=\"btn btn-primary btn-md\"><span class=\"spinner\"></span> Loading</button>"
        }
      ]
    },
    {
      "title": "With Icons",
      "variants": [
        {
          "name": "primary + leading icon",
          "state": "default",
          "html": "<button class=\"btn btn-primary btn-md\"><svg class=\"h-4 w-4\"><use href=\"#plus\"></use></svg> Add</button>"
        },
        {
          "name": "primary + trailing icon",
          "state": "default",
          "html": "<button class=\"btn btn-primary btn-md\">Next <svg class=\"h-4 w-4\"><use href=\"#chevron-right\"></use></svg></button>"
        }
      ]
    }
  ],
  "expectedTokens": {
    "primary": {
      "backgroundColor": "var(--color-accent-primary)",
      "color": "var(--color-accent-on-primary)",
      "borderColor": "var(--color-accent-primary)",
      "borderRadius": "var(--border-radius-component-md)",
      "padding": "var(--spacing-component-md) var(--spacing-component-lg)",
      "fontSize": "var(--font-size-body-md)",
      "fontWeight": "var(--font-weight-body-md)"
    }
  }
}
```

## Fixture Server

```javascript
// scripts/visual-qa-fixture-server.js
import { createServer } from 'vite';
import { readFileSync } from 'fs';
import { join } from 'path';

async function startFixtureServer() {
  const server = await createServer({
    root: 'TEMPLATES/visual-qa-fixture',
    server: {
      port: 3000,
      open: false,
    },
  });

  await server.listen();
  console.log('Fixture server running at http://localhost:3000');

  // Handle graceful shutdown
  process.on('SIGINT', async () => {
    await server.close();
    process.exit(0);
  });
}

startFixtureServer();
```

## Running Fixture Tests

```bash
# Start fixture server
pnpm visual-qa serve:fixture --port=3000

# Test specific fixture
pnpm visual-qa inspect \
  --project=test \
  --url=http://localhost:3000/button \
  --capabilities=all

# Test all fixtures
pnpm visual-qa test:fixtures --project=test

# Test with broken fixture (should detect all 8 defects)
pnpm visual-qa test:fixture --project=test --fixture=broken
```

## Expected Fixture Coverage

| Fixture    | Variants | Sizes | States | Breakpoints | Total Screenshots |
| ---------- | -------- | ----- | ------ | ----------- | ----------------- |
| button     | 7        | 5     | 6      | 4           | 840               |
| input      | 1        | 1     | 4      | 4           | 48                |
| badge      | 6        | 1     | 1      | 4           | 72                |
| avatar     | 1        | 5     | 1      | 4           | 60                |
| card       | 5        | 6     | 1      | 4           | 360               |
| container  | 5        | 1     | 1      | 4           | 60                |
| grid       | 2        | 6     | 1      | 4           | 144               |
| stack      | 2        | 5     | 1      | 4           | 120               |
| navigation | 1        | 1     | 1      | 4           | 12                |
| **Total**  |          |       |        |             | **~1,716**        |

_Per browser (3) = ~5,148 screenshots per run_

## Fixture Validation

Each fixture validates:

### Token Compliance

```javascript
// For each variant, verify computed styles match expectedTokens
{
  "backgroundColor": "var(--color-accent-primary)",
  "color": "var(--color-accent-on-primary)",
  "borderRadius": "var(--border-radius-component-md)",
  "padding": "var(--spacing-component-md) var(--spacing-component-lg)"
}
```

### Accessibility

- Focus visible on all interactive
- ARIA attributes correct
- Color contrast ≥ 4.5:1
- Keyboard operable

### Responsive

- No horizontal overflow at any breakpoint
- Touch targets ≥ 44px on mobile
- Layout adapts correctly

### States

- Hover: Visual feedback
- Active: Pressed state
- Focus: Ring visible
- Disabled: Muted, not interactive
- Loading: Spinner shown

## Broken Fixture (QA Test)

The `broken/` fixture contains **8 deliberate defects**:

| #   | Defect                               | Capability    | Selector                           |
| --- | ------------------------------------ | ------------- | ---------------------------------- |
| 1   | Horizontal overflow (420px > 375px)  | Overflow      | `.overflow-container`              |
| 2   | Text clipped without ellipsis        | Overflow      | `.text-overflow`                   |
| 3   | Overlapping elements (z-index)       | Overlaps      | `.overlap-top` / `.overlap-bottom` |
| 4   | Fixed 4-col grid breaks on tablet    | Responsive    | `.responsive-grid`                 |
| 5   | Contrast 4.2:1 (fails AA)            | Accessibility | `.low-contrast`                    |
| 6   | Missing focus ring (outline: none)   | Accessibility | `.no-focus`                        |
| 7   | Sticky header at top: -10px          | Off-Viewport  | `.sticky-header`                   |
| 8   | Hardcoded padding 12px vs token 16px | Box Model     | `.box-model-card`                  |

**Visual QA MUST detect all 8 defects with high confidence (≥0.9)**

## Anti-Patterns

| Anti-Pattern                 | Problem               | Fix                            |
| ---------------------------- | --------------------- | ------------------------------ |
| Fixtures share global styles | Cross-contamination   | Isolated CSS per fixture       |
| Missing variants             | Incomplete coverage   | Generate from component tokens |
| No baseline screenshots      | Can't regress         | Commit baselines               |
| Only testing happy path      | Misses error states   | Test all states                |
| Manual fixture updates       | Drift from tokens     | Generate from tokens           |
| No broken fixture            | Can't verify QA works | Maintain broken fixture        |
