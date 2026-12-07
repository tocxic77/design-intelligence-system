# Visual QA Inspection Capabilities — Reference Guide

## Overview

Visual QA performs **real browser inspection** using Playwright. It doesn't just take screenshots — it queries the live DOM, computed styles, geometry, and accessibility tree to produce evidence-based findings with diagnosis.

## 13 Inspection Capabilities

### 1. Computed Styles

**What:** `getComputedStyle(element)` for all CSS properties
**Why:** Verifies tokens are applied, catches cascade issues
**Output:** Property map with computed values, source (inline, stylesheet, UA)

```javascript
const styles = await page.evaluate(el => {
  const computed = getComputedStyle(el);
  const result = {};
  for (let i = 0; i < computed.length; i++) {
    const prop = computed[i];
    result[prop] = computed.getPropertyValue(prop);
  }
  return result;
}, element);
```

**Token Validation:** Compares computed values against expected token values

### 2. Geometry

**What:** `getBoundingClientRect()`, viewport-relative position
**Why:** Detects overflow, misalignment, incorrect sizing
**Output:** `{ x, y, width, height, top, right, bottom, left }`

**Checks:**

- Element within viewport bounds
- No negative dimensions
- Expected size matches token values

### 3. DOM Structure

**What:** Element tree, attributes, ARIA, slot composition
**Why:** Semantic correctness, accessibility, component composition
**Output:** Serialized DOM with attributes, roles, aria-*

**Checks:**

- Proper heading hierarchy (h1→h2→h3)
- Landmarks present (main, nav, aside)
- Form labels associated
- Slot content projected correctly

### 4. Typography

**What:** Font loading, line height, letter spacing, scale
**Why:** Readability, token compliance, font loading issues
**Output:** Font family, size, weight, line-height, letter-spacing, loaded fonts

**Checks:**

- Font family matches token
- Line height ≥ 1.5 for body
- Letter spacing appropriate
- No fallback font flash (font-display: swap verified)

### 5. Box Model

**What:** Padding, margin, border, gap per side
**Why:** Spacing token compliance, layout issues
**Output:** `{ paddingTop, paddingRight, ..., marginTop, ..., borderTopWidth, ... }`

**Checks:**

- Values match spacing tokens
- No negative margins (unless intentional)
- Box-sizing: border-box

### 6. Positioning

**What:** Position, z-index, stacking context, inset
**Why:** Overlaps, layering issues, fixed/sticky behavior
**Output:** Position type, z-index, stacking context root, inset values

**Checks:**

- z-index within defined scale
- Fixed/sticky elements not off-viewport
- Stacking contexts understood

### 7. Scroll Dimensions

**What:** scrollWidth, scrollHeight vs clientWidth, clientHeight
**Why:** Hidden overflow, content clipping
**Output:** `{ scrollWidth, scrollHeight, clientWidth, clientHeight }`

**Checks:**

- scrollWidth ≤ clientWidth (no horizontal overflow)
- scrollHeight reasonable for content

### 8. Overflow

**What:** Horizontal/vertical overflow, intentional vs defect
**Why:** Layout breaks, hidden content
**Output:** Overflow direction, cause element, intent classification

**Classification:**

- **Intentional:** `overflow: auto` on scroll container
- **Defect:** Unintended horizontal scroll, clipped content
- **Warning:** Near-boundary content

### 9. Off-Viewport Elements

**What:** Fixed/sticky elements beyond viewport bounds
**Why:** Inaccessible UI, broken sticky headers
**Output:** Element selector, position, viewport bounds, overlap

**Checks:**

- Fixed headers/footers within viewport
- Sticky elements don't escape
- Tooltips/popovers positioned correctly

### 10. Overlaps

**What:** Element intersection, z-index conflicts
**Why:** Unclickable elements, visual confusion
**Output:** Overlapping pair, intersection area, z-index values

**Checks:**

- No unintended overlaps
- Click targets not covered
- Focus indicators not obscured

### 11. Responsive Behavior

**What:** All capabilities at each breakpoint
**Why:** Breakpoint-specific defects
**Output:** Per-breakpoint findings with viewport context

**Breakpoints Tested:**

- Mobile (375px)
- Tablet (768px)
- Desktop (1024px)
- Wide (1440px)

### 12. Accessibility (axe-core)

**What:** WCAG 2.1 AA compliance via axe-core
**Why:** Legal compliance, inclusive design
**Output:** Violations with impact, nodes, help URLs

**Rules Tested:**

- Color contrast (4.5:1 normal, 3:1 large)
- Keyboard navigation
- Focus visible
- ARIA attributes
- Landmarks
- Form labels
- Heading hierarchy
- Image alt text
- Link purpose
- Language declaration

### 13. Visual Regression (pixelmatch)

**What:** Pixel-perfect screenshot comparison
**Why:** Unintentional visual changes
**Output:** Diff image, difference percentage, pass/fail

**Configuration:**

- Threshold: 0.1% (configurable)
- Ignore: Antialiasing, noise
- Baseline: Committed screenshots per browser/breakpoint

## Finding Classification

Every finding is classified:

| Classification  | Meaning                             | Action          |
| --------------- | ----------------------------------- | --------------- |
| **Defect**      | Unintentional, violates tokens/spec | Must fix        |
| **Intentional** | Deliberate deviation, documented    | Review, approve |
| **Warning**     | Near boundary, potential issue      | Monitor         |

## Confidence Scoring

Each finding gets confidence 0-1:

| Score    | Basis                                      |
| -------- | ------------------------------------------ |
| 0.9-1.0  | Direct token mismatch, clear violation     |
| 0.7-0.89 | Computed value differs, cascade complexity |
| 0.5-0.69 | Heuristic, layout ambiguity                |
| <0.5     | Speculative, needs human review            |

## Diagnosis Report

Each finding includes diagnosis:

```json
{
  "id": "FIND-001",
  "type": "overflow",
  "severity": "high",
  "classification": "defect",
  "confidence": 0.95,
  "element": {
    "selector": ".hero-title",
    "tagName": "H1",
    "attributes": { "class": "hero-title" }
  },
  "evidence": {
    "computedStyles": { "width": "1200px", "maxWidth": "none" },
    "geometry": { "width": 1200, "viewportWidth": 375 },
    "screenshot": "findings/overflow-hero-mobile.png"
  },
  "diagnosis": {
    "probableCause": "Missing max-width: 100% or container constraint",
    "rootCause": "Component token API missing responsive width constraint",
    "tokenGap": "spacing.layout.maxWidth not applied to hero component"
  },
  "recommendation": {
    "action": "Add max-width: var(--max-width-standard) to hero container",
    "tokens": ["spacing.layout.maxWidth", "breakpoints.mobile"],
    "effort": "low"
  }
}
```

## Fixture-Based Testing

Fixtures in `TEMPLATES/visual-qa-fixture/`:

| Fixture             | Purpose                                  |
| ------------------- | ---------------------------------------- |
| `button/`           | All variants, sizes, states, focus       |
| `input/`            | Default, focus, error, disabled, labeled |
| `card/`             | Default, elevated, outlined, interactive |
| `navigation/`       | Mobile drawer, tablet, desktop           |
| `layout/container/` | All max-widths                           |
| `layout/grid/`      | 1-4 columns, responsive                  |
| `layout/stack/`     | All gap sizes                            |

Each fixture has:

- `index.html` — Component exercises
- `variants.json` — Expected token values per variant
- `baseline/` — Committed screenshots per browser

## Running Inspection

```bash
# Full inspection
pnpm --filter visual-qa run inspect \
  --project=example-saas \
  --url=http://localhost:3000 \
  --browsers=chromium,firefox,webkit \
  --breakpoints=mobile,tablet,desktop,wide

# Specific capability
pnpm --filter visual-qa run inspect \
  --capability=overflow \
  --selector=.hero \
  --project=example-saas

# Regression
pnpm --filter visual-qa run regress \
  --baseline=main \
  --current=feature/login \
  --project=example-saas
```

## Output Formats

| Format                  | Use Case                           |
| ----------------------- | ---------------------------------- |
| `visual-qa-report.json` | Machine-readable, CI integration   |
| `diagnosis-report.md`   | Human-readable, stakeholder review |
| `screenshots/`          | Visual evidence                    |
| `diffs/`                | Regression diffs                   |

## Anti-Patterns

| Anti-Pattern            | Problem                               | Fix                                |
| ----------------------- | ------------------------------------- | ---------------------------------- |
| Screenshot-only testing | Misses computed style, a11y, geometry | Full inspection                    |
| Single browser          | Browser-specific bugs missed          | Chromium + Firefox + WebKit        |
| Single breakpoint       | Responsive defects missed             | 4 breakpoints                      |
| No baseline management  | False positives/negatives             | Committed baselines, CI updates    |
| Testing production only | Late detection                        | Test in CI on every PR             |
| Ignoring reduced-motion | Motion sickness, a11y fail            | Test with `prefers-reduced-motion` |
| No token validation     | Drift from design system              | Compare computed vs token values   |
