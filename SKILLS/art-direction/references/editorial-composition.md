# Editorial Composition — Reference Guide

## Overview

Editorial composition applies **print design principles** to digital interfaces. It treats the screen as a page: structured, hierarchical, paced, and readable. This prevents "dashboard default" layouts where everything competes equally.

## Core Principles

### 1. Hierarchy Before Layout

Determine what matters **before** arranging elements.

```
Content Audit → Priority Ranking → Visual Weight Assignment → Layout
```

| Priority      | Visual Treatment                      | Examples                               |
| ------------- | ------------------------------------- | -------------------------------------- |
| **Primary**   | Largest, highest contrast, most space | H1, key metric, primary CTA            |
| **Secondary** | Clear but subordinate                 | H2, supporting data, secondary actions |
| **Tertiary**  | Readable but recessive                | Body text, labels, tertiary actions    |
| **Noise**     | Minimal or hidden                     | Metadata, timestamps, legal            |

### 2. Modular Scale

All sizing derives from a **base unit** and **ratio**.

```css
/* Example: 16px base, 1.25 ratio (major third) */
--step--2: 10.24px /* caption */ --step--1: 12.8px /* small */ --step-0: 16px /* body */
  --step-1: 20px /* body-lg */ --step-2: 25px /* h4 */ --step-3: 31.25px /* h3 */ --step-4: 39px
  /* h2 */ --step-5: 49px /* h1 */ --step-6: 61px /* display */;
```

**Ratio selection by character:**

| Character          | Ratio | Name           | Feel                |
| ------------------ | ----- | -------------- | ------------------- |
| Precise/Structured | 1.25  | Major Third    | Rational, technical |
| Warm/Calm          | 1.333 | Perfect Fourth | Harmonious, human   |
| Bold/Playful       | 1.5   | Perfect Fifth  | Strong, dramatic    |
| Fluid/Editorial    | 1.618 | Golden Ratio   | Organic, classical  |

### 3. Vertical Rhythm

Consistent vertical spacing creates **reading flow**.

```css
/* Baseline grid: 4px or 8px */
--space-1: 4px /* tight */ --space-2: 8px /* base */ --space-3: 16px /* paragraph */ --space-4: 24px
  /* section */ --space-5: 48px /* major section */ --space-6: 96px /* page */
  /* Line height aligns to grid */ --line-height-tight: 1.1 /* headings */ --line-height-normal: 1.5
  /* body */ --line-height-relaxed: 1.75 /* long-form */;
```

### 4. Horizontal Rhythm

Column systems with **meaningful gutters**.

```css
/* 12-column grid with semantic names */
--col-content: 1fr; /* main content */
--col-sidebar: 280px; /* fixed sidebar */
--col-gutter: 24px; /* standard gutter */
--col-gutter-tight: 12px; /* compact */
--col-gutter-loose: 48px; /* generous */

/* Max widths by content type */
--max-width-narrow: 480px; /* forms, auth */
--max-width-read: 720px; /* articles, docs */
--max-width-standard: 1024px; /* dashboards */
--max-width-wide: 1440px; /* complex tools */
```

### 5. Whitespace as Active Element

Whitespace is not empty — it **structures relationships**.

| Whitespace Type | Purpose                  | Measurement                         |
| --------------- | ------------------------ | ----------------------------------- |
| **Micro**       | Element internal padding | 4-12px                              |
| **Macro**       | Between sibling elements | 16-32px                             |
| **Section**     | Between major sections   | 48-96px                             |
| **Page**        | Page margins             | 24-48px (mobile), 48-96px (desktop) |
| **Breathing**   | Around focal elements    | 2-3x standard                       |

## Composition Patterns

### Pattern 1: Hero + Supporting

```
[ HERO: Full-width, primary message, primary CTA ]
[ SUPPORTING: 2-3 columns, equal weight, secondary CTAs ]
[ FOOTER: Low contrast, tertiary links ]
```

### Pattern 2: Dashboard (Precise/Structured)

```
[ HEADER: Title + global actions ]
[ METRICS ROW: 4-6 cards, equal height, mono numerals ]
[ PRIMARY VIEW: 2/3 width, data visualization ]
[ SECONDARY: 1/3 width, lists, alerts, quick actions ]
```

### Pattern 3: Editorial/Content (Warm/Calm)

```
[ HEADER: Minimal, back + title ]
[ LEAD: Large image + dek + byline ]
[ BODY: Single column, generous measure, pull quotes ]
[ SIDEBAR: Optional, related, footnotes ]
```

### Pattern 4: Tool/Canvas (Fluid/Bold)

```
[ TOOLBAR: Persistent, dense, icon-heavy ]
[ CANVAS: Maximum space, minimal chrome ]
[ PANELS: Collapsible, contextual, overlay ]
[ STATUS: Peripheral, glanceable ]
```

### Pattern 5: Form/Task (Any)

```
[ PROGRESS: Step indicator ]
[ PRIMARY: One task per screen, labeled inputs ]
[ SECONDARY: Optional fields, collapsible ]
[ ACTIONS: Primary + cancel, aligned right ]
[ HELP: Inline, contextual, non-intrusive ]
```

## Grid Systems by Character

| Character  | Grid Type         | Columns  | Gutter     | Margins    |
| ---------- | ----------------- | -------- | ---------- | ---------- |
| Precise    | Modular (8px)     | 12       | 24px       | 24px       |
| Warm       | Baseline (4px)    | 6-8      | 16-24px    | 24-32px    |
| Bold       | Asymmetric        | 4-6      | 32-48px    | 48-64px    |
| Calm       | Single column     | 1        | N/A        | 48-64px    |
| Playful    | Broken grid       | 8-12     | Varied     | Varied     |
| Serious    | Classical         | 12       | 24px       | 32-48px    |
| Fluid      | Container queries | Flexible | Contextual | Contextual |
| Structured | 8px modular       | 12/16    | 24px       | 24px       |

## Responsive Composition

### Breakpoint Strategy

Design **mobile-first**, enhance at breakpoints.

| Breakpoint | Width       | Composition Change                      |
| ---------- | ----------- | --------------------------------------- |
| Mobile     | 320-639px   | Single column, stacked, touch targets   |
| Tablet     | 640-1023px  | 2-column, sidebar inline, expanded      |
| Desktop    | 1024-1439px | Full grid, multi-panel, hover states    |
| Wide       | 1440px+     | Max-width constrained, generous margins |

### Container Queries (Fluid/Structured)

```css
/* Component adapts to its container, not viewport */
.card-container {
  container-type: inline-size;
}

@container (min-width: 400px) {
  .card {
    display: grid;
    grid-template-columns: 1fr 2fr;
  }
}

@container (min-width: 600px) {
  .card {
    grid-template-columns: 1fr 1fr 1fr;
  }
}
```

## Anti-Patterns

| Anti-Pattern                       | Editorial Fix                        |
| ---------------------------------- | ------------------------------------ |
| Equal-weight cards everywhere      | Establish primary/secondary/tertiary |
| Dense dashboards with no hierarchy | One focal metric, others supporting  |
| Forms spread across full width     | Constrained measure (480px max)      |
| Infinite scroll without landmarks  | Section breaks, progress indicators  |
| Tables with 15+ columns            | Progressive disclosure, card view    |
| Modals for everything              | Inline expansion, drawers, pages     |

## Composition Validation Checklist

- [ ] Content prioritized before layout
- [ ] Modular scale defined and applied
- [ ] Vertical rhythm consistent (baseline grid)
- [ ] Horizontal rhythm intentional (grid + gutters)
- [ ] Whitespace used actively, not as leftover
- [ ] Composition pattern matches character
- [ ] Responsive behavior enhances, doesn't just squeeze
- [ ] Container queries used for component-level responsiveness
- [ ] Measure (line length) 45-75ch for reading
- [ ] Focal element clear on every screen
- [ ] Composition survives content variation (long/short, empty/full)
