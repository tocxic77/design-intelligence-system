# Signature Elements — Reference Guide

## Overview

Signature elements are **distinctive, repeatable visual motifs** that make a product instantly recognizable. They're the "logo" of the interface — not the brand mark, but the design language's fingerprints.

## Signature Element Categories

### 1. Corner Language

How corners behave across the system.

| Style                  | Character              | Token Mapping                         | Example                 |
| ---------------------- | ---------------------- | ------------------------------------- | ----------------------- |
| **Sharp (0-4px)**      | Precise, bold, serious | `--radius-sm: 0-4px`                  | Linear, Stripe          |
| **Consistent (8px)**   | Structured, calm       | `--radius-md: 8px`                    | GitHub, Vercel          |
| **Generous (12-16px)** | Warm, playful, calm    | `--radius-lg: 12-16px`                | Airbnb, Notion          |
| **Variable**           | Fluid, playful         | `--radius-sm: 4px, --radius-lg: 24px` | Figma, Framer           |
| **Pill (full)**        | Playful, warm          | `--radius-full: 9999px`               | Mobile apps, CTAs       |
| **Asymmetric**         | Fluid, bold            | Per-side radius tokens                | Editorial, experimental |

**Rule:** Pick ONE corner language. Apply systematically.

### 2. Divider & Rule Language

How separation is expressed.

| Style                      | Character                 | Implementation                                                                |
| -------------------------- | ------------------------- | ----------------------------------------------------------------------------- |
| **Hairline (0.5-1px)**     | Precise, structured, calm | `border: 0.5px solid var(--border-default)`                                   |
| **Standard (1-2px)**       | Warm, serious, structured | `border: 1px solid var(--border-default)`                                     |
| **Expressive (2-4px)**     | Bold, playful, fluid      | `border: 3px solid var(--accent-primary)`                                     |
| **Invisible (space only)** | Calm, editorial           | `gap: var(--space-section)`                                                   |
| **Gradient**               | Bold, fluid, playful      | `background: linear-gradient(90deg, transparent, var(--accent), transparent)` |
| **Dotted/Dashed**          | Playful, editorial        | `border-style: dashed; border-width: 1px`                                     |

### 3. Shadow & Elevation Language

How depth is communicated.

| Style                       | Character                 | Token Values                                    |
| --------------------------- | ------------------------- | ----------------------------------------------- |
| **Flat (none)**             | Calm, structured, precise | `--elevation-1: none`                           |
| **Subtle (1-2px blur)**     | Warm, calm, serious       | `--elevation-1: 0 1px 2px rgba(0,0,0,0.05)`     |
| **Soft (8-16px blur)**      | Warm, playful, fluid      | `--elevation-2: 0 8px 24px rgba(0,0,0,0.08)`    |
| **Dramatic (24-48px blur)** | Bold, editorial, fluid    | `--elevation-3: 0 24px 48px rgba(0,0,0,0.15)`   |
| **Colored glow**            | Bold, playful, fluid      | `--focus-ring: 0 0 0 3px var(--accent-primary)` |
| **Inner shadow**            | Serious, editorial        | `inset 0 1px 2px rgba(0,0,0,0.1)`               |

### 4. Motion Language

How movement feels.

| Style                  | Character                 | Duration                   | Easing                              |
| ---------------------- | ------------------------- | -------------------------- | ----------------------------------- |
| **Snappy (100-150ms)** | Precise, bold, structured | `--duration-fast: 120ms`   | `cubic-bezier(0.2, 0, 0, 1)`        |
| **Smooth (160-250ms)** | Warm, calm, serious       | `--duration-normal: 200ms` | `cubic-bezier(0.22, 1, 0.36, 1)`    |
| **Gentle (300-500ms)** | Calm, playful, fluid      | `--duration-slow: 400ms`   | `cubic-bezier(0.4, 0, 0.2, 1)`      |
| **Spring (bounce)**    | Playful, bold, fluid      | `--duration-spring: 500ms` | `cubic-bezier(0.34, 1.56, 0.64, 1)` |
| **Instant (0ms)**      | Serious, structured       | `--duration-instant: 0ms`  | N/A                                 |

### 5. Icon Language

How icons are drawn and used.

| Style                 | Character                 | Specs                                   |
| --------------------- | ------------------------- | --------------------------------------- |
| **Outline (1.5-2px)** | Precise, structured, calm | 24×24 grid, 1.5px stroke, square caps   |
| **Filled**            | Bold, serious, playful    | 24×24 grid, solid, rounded corners      |
| **Duotone**           | Fluid, bold, editorial    | Two weights: outline + fill accent      |
| **Hand-drawn**        | Warm, playful, calm       | Variable stroke, organic corners, 20×20 |
| **Minimal (1px)**     | Calm, precise, editorial  | 20×20 grid, 1px stroke, round caps      |
| **Sharp/Geometric**   | Precise, bold, structured | 24×24 grid, 2px stroke, sharp corners   |

### 6. Numeral Language

How numbers appear.

| Style                     | Character                      | Implementation                                                      |
| ------------------------- | ------------------------------ | ------------------------------------------------------------------- |
| **Tabular lining**        | Precise, serious, structured   | `font-variant-numeric: tabular-nums lining-nums`                    |
| **Proportional oldstyle** | Warm, calm, editorial          | `font-variant-numeric: proportional-nums oldstyle-nums`             |
| **Monospace**             | Precise, structured, technical | `font-family: var(--font-mono); font-variant-numeric: tabular-nums` |
| **Display/Stylistic**     | Bold, playful, fluid           | `font-feature-settings: "ss01" 1;` (alternates)                     |
| **Handwritten**           | Warm, playful                  | Custom numeral font or SVG                                          |

### 7. Focus Ring Language

How focus is indicated.

| Style                    | Character                 | Token                                                        |
| ------------------------ | ------------------------- | ------------------------------------------------------------ |
| **Standard (3px solid)** | Structured, serious, calm | `--focus-ring: 0 0 0 3px var(--accent-primary)`              |
| **Offset (2px gap)**     | Precise, warm, accessible | `--focus-ring: 0 0 0 2px var(--bg), 0 0 0 4px var(--accent)` |
| **Glow (blur)**          | Bold, playful, fluid      | `--focus-ring: 0 0 8px 2px var(--accent-primary)`            |
| **Underline**            | Calm, editorial, minimal  | `outline: none; border-bottom: 2px solid var(--accent)`      |
| **Double ring**          | Accessible, serious       | `0 0 0 2px var(--bg), 0 0 0 4px var(--accent)`               |

### 8. Loading & Empty States

How absence is expressed.

| Style                  | Character                | Examples                            |
| ---------------------- | ------------------------ | ----------------------------------- |
| **Skeleton (shimmer)** | Precise, structured      | Gray pulses matching layout         |
| **Spinner (brand)**    | Any (consistent)         | Accent-colored, sized to context    |
| **Illustrated empty**  | Warm, playful, calm      | Custom illustration + friendly copy |
| **Minimal text**       | Calm, serious, editorial | "No data yet" in muted text         |
| **Progressive reveal** | Fluid, bold              | Content animates in as loaded       |

## Signature Element System

### Definition Template

```markdown
## Signature Elements: [Project Name]

### Corner Language

**Style:** [Sharp/Consistent/Generous/Variable/Pill/Asymmetric]
**Tokens:** `--radius-sm: X, --radius-md: Y, --radius-lg: Z, --radius-full: 9999px`
**Rationale:** [Why this matches character]

### Divider Language

**Style:** [Hairline/Standard/Expressive/Invisible/Gradient/Dotted]
**Tokens:** `--border-width-thin: X, --border-width-medium: Y, --border-color-default: Z`
**Rationale:** [Why this matches character]

### Shadow Language

**Style:** [Flat/Subtle/Soft/Dramatic/Colored Glow/Inner]
**Tokens:** `--shadow-1: X, --shadow-2: Y, --shadow-3: Z, --focus-ring: W`
**Rationale:** [Why this matches character]

### Motion Language

**Style:** [Snappy/Smooth/Gentle/Spring/Instant]
**Tokens:** `--duration-fast: X, --duration-normal: Y, --duration-slow: Z, --easing-standard: W`
**Rationale:** [Why this matches character]

### Icon Language

**Style:** [Outline/Filled/Duotone/Hand-drawn/Minimal/Sharp]
**Specs:** Grid: XXpx, Stroke: Xpx, Caps: [square/round], Corners: [sharp/rounded]
**Rationale:** [Why this matches character]

### Numeral Language

**Style:** [Tabular Lining/Proportional Oldstyle/Monospace/Display/Handwritten]
**Tokens:** `--font-mono: X, font-variant-numeric: Y`
**Rationale:** [Why this matches character]

### Focus Ring Language

**Style:** [Standard/Offset/Glow/Underline/Double]
**Tokens:** `--focus-ring: X`
**Rationale:** [Why this matches character]

### Loading/Empty Language

**Style:** [Skeleton/Spinner/Illustrated/Minimal/Progressive]
**Rationale:** [Why this matches character]
```

## Anti-Patterns

| Anti-Pattern                  | Problem                  | Fix                                |
| ----------------------------- | ------------------------ | ---------------------------------- |
| Mixing corner languages       | Inconsistent, cheap feel | One corner language, tokenized     |
| Default browser focus         | Invisible, inaccessible  | Custom focus ring per system       |
| Generic spinners              | Forgettable, brandless   | Branded spinner or skeleton        |
| Inconsistent icon weights     | Unprofessional           | Single icon set, tokenized stroke  |
| Random shadow values          | No depth system          | Elevation scale (1-4), tokenized   |
| Motion without easing         | Mechanical, jarring      | Named easing curves, tokenized     |
| Numerals misaligned in tables | Unreadable data          | Tabular lining enforced via tokens |

## Signature Element Validation Checklist

- [ ] Corner language defined + tokenized
- [ ] Divider language defined + tokenized
- [ ] Shadow/elevation scale defined (1-4 levels)
- [ ] Motion language defined (durations + easings)
- [ ] Icon language specified (grid, stroke, caps, corners)
- [ ] Numeral language defined per context
- [ ] Focus ring language defined + accessible
- [ ] Loading/empty state language defined
- [ ] All signatures reinforce character (not contradict)
- [ ] Signatures documented in `direction.md`
- [ ] Signatures applied to component token APIs
- [ ] Signatures survive component audit
