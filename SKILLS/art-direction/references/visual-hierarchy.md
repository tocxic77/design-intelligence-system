# Visual Hierarchy — Reference Guide

## Overview

Visual hierarchy controls **what users see, in what order, and with what emphasis**. It transforms information into understanding. Without deliberate hierarchy, users default to scanning patterns (F, Z, layer cake) that may miss critical content.

## The Hierarchy Stack

```
1. POSITION      → Where it is (top-left, center, above fold)
2. SIZE          → How big it is (scale, dominance)
3. COLOR         → Hue, saturation, contrast, temperature
4. CONTRAST      → Light/dark, warm/cool, saturated/muted
5. TYPOGRAPHY    → Weight, style, case, letter-spacing
6. WHITESPACE    → Isolation, grouping, breathing room
7. MOTION        → Animation, transition, entrance timing
8. SHAPE         → Geometry, iconography, framing
```

**Rule:** Higher in stack = stronger signal. Combine 2-3 for clarity.

## Hierarchy Levels

### Level 1: Primary (One per view)

**Purpose:** The single most important thing.
**Treatment:**

- Largest type (display/H1)
- Highest contrast (brand color on neutral, or neutral on brand)
- Most whitespace isolation (2-3x standard)
- Top-left or center position
- May have entrance animation

**Examples:** Page title, key metric, primary CTA, hero statement

### Level 2: Secondary (2-4 per view)

**Purpose:** Supporting actions or key information.
**Treatment:**

- Large type (H2/H3)
- High contrast (but not highest)
- Standard+ whitespace
- Grouped with primary or in clear zones
- Subtle hover/tap feedback

**Examples:** Section headers, primary metrics, secondary CTAs, primary navigation

### Level 3: Tertiary (Many per view)

**Purpose:** Standard content, navigation, inputs.
**Treatment:**

- Body type scale
- Standard contrast
- Standard spacing
- Consistent alignment
- Standard interactive states

**Examples:** Body text, form labels, table data, secondary nav, card content

### Level 4: Quaternary/Noise (As needed)

**Purpose:** Metadata, legal, timestamps, decorative.
**Treatment:**

- Small type (caption/small)
- Low contrast (muted)
- Minimal whitespace
- Peripheral position
- No interactive states (unless revealed)

**Examples:** Timestamps, version numbers, legal links, decorative icons

## Hierarchy by Character

| Character      | Primary Signal        | Secondary Signal   | Tertiary Approach                       |
| -------------- | --------------------- | ------------------ | --------------------------------------- |
| **Precise**    | Position + Size       | Color (accent)     | High information density, mono numerals |
| **Warm**       | Color + Whitespace    | Size               | Generous measure, friendly weight       |
| **Bold**       | Size + Contrast       | Color (high sat)   | Dramatic scale jumps, asymmetric        |
| **Calm**       | Whitespace + Position | Size (subtle)      | Low contrast, small scale range         |
| **Playful**    | Shape + Motion        | Color (multi)      | Varied weights, unexpected placements   |
| **Serious**    | Position + Typography | Contrast (subtle)  | Traditional scale, serif distinction    |
| **Fluid**      | Motion + Shape        | Color (gradient)   | Organic flow, overlapping               |
| **Structured** | Grid + Size           | Color (systematic) | Modular scale, consistent weights       |

## The Focal Point Rule

Every screen **must have one unambiguous focal point**.

```
Test: Blur your eyes (or squint). What do you see first?
- If multiple things compete → hierarchy failure
- If nothing stands out → hierarchy failure
- If one thing dominates → success
```

**Implementation:**

```css
/* Focal point gets: */
.focal-point {
  /* Size */
  font-size: var(--font-size-heading-xl);
  /* Contrast */
  color: var(--color-text-primary);
  background: var(--color-accent-primary);
  /* Whitespace */
  margin-bottom: var(--spacing-layout-section);
  padding: var(--spacing-layout-gutter);
  /* Position */
  grid-column: 1 / -1; /* full width */
}
```

## Grouping & Proximity

**Gestalt principles** create hierarchy through relationships.

| Principle         | Application               | Token Mapping                     |
| ----------------- | ------------------------- | --------------------------------- |
| **Proximity**     | Related elements close    | `--spacing-component-*`           |
| **Similarity**    | Same style = same meaning | Component token variants          |
| **Continuity**    | Aligned elements flow     | Grid lines, baselines             |
| **Closure**       | Framed groups (cards)     | `--border-radius-*`, `--shadow-*` |
| **Figure/Ground** | Focus vs. context         | `--color-background-*` layers     |

## Interactive Hierarchy

Interactive elements have **state-based hierarchy**.

| State              | Hierarchy Shift | Visual Treatment               |
| ------------------ | --------------- | ------------------------------ |
| **Rest**           | Base level      | Standard                       |
| **Hover**          | +1 level        | Elevate, brighten, scale(1.02) |
| **Active/Pressed** | +1 level        | Depress, darken, scale(0.98)   |
| **Focus**          | +2 levels       | Ring, outline, high contrast   |
| **Disabled**       | -2 levels       | 40% opacity, no interaction    |
| **Loading**        | Base + spinner  | Maintain position, add motion  |

## Anti-Patterns

| Anti-Pattern                  | Why It Fails                  | Fix                                     |
| ----------------------------- | ----------------------------- | --------------------------------------- |
| **Everything bold**           | Nothing is bold               | Only primary gets bold/heavy            |
| **Color-only hierarchy**      | Fails in grayscale/colorblind | Combine size + weight + space           |
| **Competing primaries**       | Decision paralysis            | One primary per view                    |
| **Hidden hierarchy**          | Users miss key actions        | Make secondary visible but subordinate  |
| **Inconsistent patterns**     | Cognitive load                | Systematize: same role = same treatment |
| **Mobile hierarchy collapse** | Primary lost in stack         | Mobile-first: primary stays prominent   |

## Hierarchy Validation Checklist

- [ ] One primary focal point per view (blur test passes)
- [ ] 2-4 secondary elements clearly subordinate
- [ ] Tertiary content readable but not competing
- [ ] Quaternary content muted and peripheral
- [ ] Hierarchy signals combined (size + color + space)
- [ ] Hierarchy matches character (table above)
- [ ] Interactive states shift hierarchy appropriately
- [ ] Grouping via proximity/similarity/continuity
- [ ] Hierarchy survives grayscale test
- [ ] Hierarchy survives mobile stack test
- [ ] Focus state is highest hierarchy for accessibility
- [ ] No "accidental" hierarchy (unintentional emphasis)
