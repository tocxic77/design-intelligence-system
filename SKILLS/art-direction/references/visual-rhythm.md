# Visual Rhythm — Reference Guide

## Overview

Visual rhythm is the **repetition and variation of visual elements** that creates flow, predictsability, and pleasure. It's the difference between a layout that feels "right" and one that feels "off" — even when hierarchy and alignment are correct.

## Rhythm Dimensions

### 1. Spatial Rhythm (Horizontal)

Repetition across the horizontal axis.

| Rhythm Type     | Pattern               | Character                 | Implementation                             |
| --------------- | --------------------- | ------------------------- | ------------------------------------------ |
| **Regular**     | Equal intervals       | Structured, precise, calm | `grid-template-columns: repeat(12, 1fr)`   |
| **Progressive** | Increasing/decreasing | Fluid, editorial, bold    | `grid-template-columns: 1fr 1.5fr 2fr 3fr` |
| **Alternating** | A-B-A-B pattern       | Playful, warm             | `nth-child(odd/even)` variations           |
| **Clustered**   | Groups with gaps      | Warm, serious             | `gap: 8px 8px 32px 8px` (group spacing)    |
| **Asymmetric**  | Intentional imbalance | Fluid, bold, editorial    | Optical alignment > mathematical           |

### 2. Spatial Rhythm (Vertical)

Repetition down the page — the **reading rhythm**.

| Rhythm Type         | Pattern                     | Character                 | Implementation                                           |
| ------------------- | --------------------------- | ------------------------- | -------------------------------------------------------- |
| **Baseline grid**   | Fixed line-height multiple  | Structured, precise, calm | `line-height: 1.5; margin-bottom: 1.5rem`                |
| **Modular scale**   | Ratio-based spacing         | Editorial, warm, serene   | `--space-1: 1rem, --space-2: 1.5rem, --space-3: 2.25rem` |
| **Section cadence** | Predictable section heights | Serious, structured       | `--section-height: 96vh, --section-gap: 12vh`            |
| **Content-aware**   | Varies by content type      | Fluid, warm, playful      | Container queries, intrinsic sizing                      |

### 3. Typographic Rhythm

Repetition in type treatment.

| Element              | Rhythm Rule                               | Character                   |
| -------------------- | ----------------------------------------- | --------------------------- |
| **Heading cadence**  | H1 → H2 → H3 at predictable intervals     | All                         |
| **Paragraph rhythm** | Consistent line-height, paragraph spacing | Structured, calm, editorial |
| **List rhythm**      | Consistent item spacing, marker alignment | All                         |
| **Table rhythm**     | Consistent cell padding, row striping     | Precise, structured         |
| **Form rhythm**      | Label-input pairs at fixed intervals      | Structured, serious         |

### 4. Color Rhythm

Repetition in color application.

| Rhythm Type              | Pattern                                   | Character            |
| ------------------------ | ----------------------------------------- | -------------------- |
| **Accent cadence**       | Accent appears at predictable moments     | All (restrained)     |
| **Neutral layers**       | Background → Surface → Elevated → Overlay | Structured, calm     |
| **Semantic consistency** | Success=green, Error=red, everywhere      | All                  |
| **Gradient rhythm**      | Gradient direction/angle repeated         | Bold, fluid, playful |

### 5. Interactive Rhythm

Repetition in behavior.

| Element               | Rhythm Rule                           | Character           |
| --------------------- | ------------------------------------- | ------------------- |
| **Hover timing**      | All interactive: same duration/easing | All                 |
| **Focus rhythm**      | Focus ring: same style everywhere     | All (accessibility) |
| **Transition rhythm** | Page/panel transitions: same family   | Structured, calm    |
| **Feedback rhythm**   | Toast, modal, tooltip: same timing    | All                 |

## Rhythm by Character

| Character      | Spatial                        | Typographic                                | Color                            | Interactive                             |
| -------------- | ------------------------------ | ------------------------------------------ | -------------------------------- | --------------------------------------- |
| **Precise**    | 8px modular grid, regular      | Modular scale (1.25), strict baseline      | Restrained accent, semantic only | Snappy (120ms), cubic-bezier(0.2,0,0,1) |
| **Warm**       | 4px baseline, generous gutters | Modular scale (1.333), relaxed line-height | Warm neutrals, accent in moments | Smooth (200ms), ease-out                |
| **Bold**       | Asymmetric, progressive        | Large scale jumps (1.5), dramatic          | High contrast, accent everywhere | Spring (400ms), bounce                  |
| **Calm**       | Single column, abundant space  | Small scale (1.2), generous leading        | Whisper accent, near-monochrome  | Gentle (300ms), ease-in-out             |
| **Playful**    | Clustered, alternating         | Variable scale, mixed weights              | Multi-accent, colorful           | Spring (500ms), bounce                  |
| **Serious**    | Classical grid, symmetric      | Classical scale (1.414), serif heads       | Conservative, gold/navy accents  | Subtle (200ms), linear                  |
| **Fluid**      | Container queries, intrinsic   | Optical sizing, variable fonts             | Gradient shifts, atmospheric     | Physics-based, natural                  |
| **Structured** | 8px modular, 12-col grid       | Modular scale (1.25), strict               | Systematic, tokenized only       | Mechanical (160ms), cubic-bezier        |

## The Rhythm Audit

### Horizontal Rhythm Check

```
1. Screenshot the page
2. Draw vertical lines at every element edge
3. Measure intervals
4. Are they multiples of base unit (4px/8px)?
5. Do similar elements share rhythm?
```

### Vertical Rhythm Check

```
1. Enable baseline grid overlay (browser devtools)
2. Check: Does body text sit on grid?
3. Check: Do headings align to grid (or intentional break)?
4. Check: Are section gaps multiples of base unit?
4. Check: Is there a "section cadence"?
```

### Typographic Rhythm Check

```
1. List all text styles used
2. Verify: Scale follows defined ratio
3. Verify: Line heights align to baseline grid
4. Verify: Paragraph spacing = 1× line-height
5. Verify: Heading spacing = 0.5-1× line-height
```

### Interactive Rhythm Check

```
1. List all interactive elements
2. Verify: Hover duration identical
3. Verify: Focus ring identical
4. Verify: Tap/click feedback identical
5. Verify: Loading states same family
```

## Rhythm Implementation

### CSS Custom Properties for Rhythm

```css
:root {
  /* Base unit */
  --rhythm-base: 4px; /* or 8px for structured */

  /* Spatial scale (modular) */
  --space-1: calc(var(--rhythm-base) * 1); /* 4px */
  --space-2: calc(var(--rhythm-base) * 2); /* 8px */
  --space-3: calc(var(--rhythm-base) * 4); /* 16px */
  --space-4: calc(var(--rhythm-base) * 6); /* 24px */
  --space-5: calc(var(--rhythm-base) * 12); /* 48px */
  --space-6: calc(var(--rhythm-base) * 24); /* 96px */

  /* Typographic scale */
  --type-ratio: 1.25; /* Character-dependent */
  --type-base: 1rem; /* 16px */

  /* Interactive rhythm */
  --duration-fast: 120ms;
  --duration-normal: 200ms;
  --duration-slow: 300ms;
  --easing-standard: cubic-bezier(0.22, 1, 0.36, 1);

  /* Grid rhythm */
  --grid-columns: 12;
  --grid-gutter: var(--space-3); /* 16px */
}
```

### Container Query Rhythm (Fluid)

```css
.card-grid {
  display: grid;
  gap: var(--grid-gutter);
  grid-template-columns: 1fr;
  container-type: inline-size;
}

@container (min-width: 400px) {
  .card-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@container (min-width: 700px) {
  .card-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@container (min-width: 1000px) {
  .card-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}
```

## Anti-Patterns

| Anti-Pattern                   | Rhythm Failure           | Fix                          |
| ------------------------------ | ------------------------ | ---------------------------- |
| "Magic numbers" everywhere     | No system, unpredictable | Tokenize all spacing         |
| Inconsistent paragraph spacing | Broken reading flow      | One paragraph rhythm         |
| Heading sizes don't scale      | Visual noise             | Modular scale enforced       |
| Grid gutters vary              | Misalignment             | Single gutter token          |
| Interactive timings differ     | Unpredictable feel       | One duration/easing family   |
| Section gaps random            | No page cadence          | Section rhythm tokens        |
| Baseline grid ignored          | Text floats              | Enforce or intentional break |
| Container queries unused       | Viewport-only responsive | Component-level rhythm       |

## Rhythm Validation Checklist

- [ ] Base rhythm unit defined (4px or 8px)
- [ ] Spatial scale tokenized (--space-1 through --space-6)
- [ ] Typographic ratio defined and applied
- [ ] Baseline grid enforced (or intentional breaks documented)
- [ ] Section cadence defined and consistent
- [ ] Grid gutter tokenized and used everywhere
- [ ] Interactive duration/easing family defined
- [ ] Focus ring timing matches interactive family
- [ ] Container queries used for component rhythm
- [ ] Rhythm survives content variation (empty/full/long/short)
- [ ] Rhythm documented in `direction.md`
- [ ] Rhythm tokens integrated into component APIs
