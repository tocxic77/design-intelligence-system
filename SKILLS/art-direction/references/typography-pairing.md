# Typography Pairing — Reference Guide

## Overview

Typography pairing creates **typographic personality**. The right pair reinforces character; the wrong pair creates dissonance. This guide provides principled pairing strategies, not font recommendations.

## Pairing Principles

### 1. Contrast, Not Conflict

Pair **different** classifications with **shared** qualities.

| Contrast Axis      | High Contrast (Good)     | Low Contrast (Risky)        |
| ------------------ | ------------------------ | --------------------------- |
| **Classification** | Serif + Sans             | Sans + Sans (similar)       |
| **Weight**         | Light + Bold             | Regular + Medium            |
| **Width**          | Condensed + Extended     | Normal + Normal             |
| **Style**          | Upright + Italic         | Upright + Upright           |
| **Mood**           | Geometric + Humanist     | Geometric + Geometric       |
| **Era**            | Contemporary + Classical | Contemporary + Contemporary |

### 2. Shared DNA

Despite contrast, pairings need **common ground**:

| Shared Quality       | Why It Matters                   |
| -------------------- | -------------------------------- |
| **x-height**         | Visual alignment at same size    |
| **Character width**  | Rhythm compatibility             |
| **Stroke contrast**  | Harmonic tension                 |
| **Terminal style**   | Rounded/flat/serifed consistency |
| **Designer/foundry** | Inherent design language         |

### 3. Role Clarity

Each font has a **defined job**:

| Role        | Classification                  | Weight Range     | Usage                           |
| ----------- | ------------------------------- | ---------------- | ------------------------------- |
| **Display** | Serif, Slab, High-contrast sans | Light → Black    | Hero, marketing, large headings |
| **Heading** | Sans, Slab, Semi-serif          | Medium → Bold    | Section heads, card titles      |
| **UI/Body** | Sans, Humanist                  | Regular → Medium | Body text, labels, buttons      |
| **Mono**    | Monospace                       | Regular → Medium | Code, data, numerals            |

## Pairing Strategies by Character

### Precise / Structured

**Strategy:** Geometric sans + Tabular mono

```
Display:  — (use Heading)
Heading:  Geist, Inter, IBM Plex Sans, Space Grotesk
Body:     Geist, Inter, IBM Plex Sans, DM Sans
Mono:     JetBrains Mono, IBM Plex Mono, Space Mono, Fira Code
Numerals: Tabular lining (tnum)
```

**Why:** Uniform width, rational geometry, engineering aesthetic

### Warm / Calm

**Strategy:** Humanist sans + Transitional serif

```
Display:  Instrument Serif, Merriweather, Source Serif Pro
Heading:  Instrument Sans, DM Sans, Figtree, Outfit
Body:     Instrument Sans, DM Sans, Figtree, Public Sans
Mono:     JetBrains Mono, Fira Code, Victor Mono
Numerals: Proportional oldstyle (onum) for reading, tabular for data
```

**Why:** Organic warmth, readable long-form, human scale

### Bold / Playful

**Strategy:** Display sans + Rounded/Variable

```
Display:  Syne, Clash Display, Plus Jakarta Sans, Sora
Heading:  Syne, Plus Jakarta Sans, Sora, Manrope
Body:     Manrope, Nunito, Quicksand, Inter
Mono:     JetBrains Mono, Space Mono, Mona Sans Mono
Numerals: Tabular lining, possibly stylistic alternates
```

**Why:** Personality at large sizes, friendly at small sizes

### Serious / Institutional

**Strategy:** Classical serif + Neutral sans

```
Display:  Fraunces, Playfair Display, Cormorant, Bodoni
Heading:  Fraunces (medium), Source Sans Pro, Inter
Body:     Source Sans Pro, Inter, Roboto, Public Sans
Mono:     Source Code Pro, JetBrains Mono, IBM Plex Mono
Numerals: Tabular lining (financial), proportional (reading)
```

**Why:** Authority, trust, timelessness

### Fluid / Editorial

**Strategy:** High-contrast serif + Variable sans

```
Display:  Editorial New, Canela, Tiempos, GT America
Heading:  GT America, Söhne, Suisse Int'l, Inter Variable
Body:     GT America, Suisse Int'l, Inter Variable
Mono:     GT America Mono, Suisse Int'l Mono
Numerals: Proportional oldstyle (onum) default
```

**Why:** Editorial heritage, expressive range, optical sizing

## Font Loading Strategy

### Self-Hosted (Recommended)

```css
/* Preload critical fonts */
<link rel="preload" href="/fonts/Heading-Regular.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/Body-Regular.woff2" as="font" type="font/woff2" crossorigin>

/* Font-face with font-display: swap */
@font-face {
  font-family: 'Heading';
  src: url('/fonts/Heading-Variable.woff2') format('woff2-variations');
  font-weight: 100 900;
  font-display: swap;
  font-named-instance: 'Regular';
}

@font-face {
  font-family: 'Body';
  src: url('/fonts/Body-Variable.woff2') format('woff2-variations');
  font-weight: 100 900;
  font-display: swap;
}
```

### Variable Fonts (Preferred)

```css
/* Single file, full range */
@font-face {
  font-family: 'System';
  src: url('/fonts/System-Variable.woff2') format('woff2-variations');
  font-weight: 100 900;
  font-stretch: 75% 125%;
  font-display: swap;
}

/* Usage */
.heading {
  font-family: 'System';
  font-weight: 700;
  font-optical-sizing: auto;
}
.body {
  font-family: 'System';
  font-weight: 400;
  font-optical-sizing: auto;
}
```

## Fallback Stacks

```css
/* Precise/Structured */
--font-heading: 'Geist', 'Inter', 'IBM Plex Sans', system-ui, sans-serif;
--font-body: 'Geist', 'Inter', 'IBM Plex Sans', system-ui, sans-serif;
--font-mono: 'JetBrains Mono', 'IBM Plex Mono', 'Fira Code', ui-monospace, monospace;

/* Warm/Calm */
--font-heading: 'Instrument Serif', 'Merriweather', Georgia, serif;
--font-body: 'Instrument Sans', 'DM Sans', 'Figtree', system-ui, sans-serif;
--font-mono: 'JetBrains Mono', 'Fira Code', ui-monospace, monospace;

/* Bold/Playful */
--font-heading: 'Syne', 'Plus Jakarta Sans', 'Sora', system-ui, sans-serif;
--font-body: 'Manrope', 'Nunito', 'Quicksand', system-ui, sans-serif;
--font-mono: 'Space Mono', 'JetBrains Mono', ui-monospace, monospace;

/* Serious/Institutional */
--font-heading: 'Fraunces', 'Playfair Display', Georgia, serif;
--font-body: 'Source Sans Pro', 'Inter', 'Roboto', system-ui, sans-serif;
--font-mono: 'Source Code Pro', 'JetBrains Mono', ui-monospace, monospace;
```

## Numerals Strategy

| Context                          | Numeral Style         | CSS                                                      |
| -------------------------------- | --------------------- | -------------------------------------------------------- |
| **Data tables, metrics, prices** | Tabular lining        | `font-variant-numeric: tabular-nums;`                    |
| **Running text, body copy**      | Proportional oldstyle | `font-variant-numeric: proportional-nums oldstyle-nums;` |
| **Headings, isolated numbers**   | Proportional lining   | Default                                                  |
| **Code, technical**              | Tabular lining        | `font-variant-numeric: tabular-nums;`                    |

## Anti-Patterns

| Anti-Pattern            | Problem                           | Fix                                         |
| ----------------------- | --------------------------------- | ------------------------------------------- |
| 3+ font families        | Visual noise, performance         | Max 2-3 (heading, body, mono)               |
| Google Fonts CDN only   | Privacy, performance, reliability | Self-host with CDN fallback                 |
| No fallback stack       | Layout shift, missing glyphs      | Always define system-ui fallbacks           |
| `font-display: block`   | Invisible text during load        | Use `swap` or `optional`                    |
| Mixing numeral styles   | Misaligned columns                | Explicit `font-variant-numeric` per context |
| Ignoring variable fonts | Multiple files, limited weights   | Prefer variable (woff2-variations)          |
| No optical sizing       | Poor readability at extremes      | Enable `font-optical-sizing: auto`          |

## Pairing Validation Checklist

- [ ] Max 3 font families (heading, body, mono)
- [ ] Clear role assignment per family
- [ ] Contrast principle applied (classification, weight, mood)
- [ ] Shared DNA verified (x-height, width, terminals)
- [ ] Variable fonts preferred, woff2 format
- [ ] Self-hosted with preload, `font-display: swap`
- [ ] System-ui fallbacks defined
- [ ] Numeral strategy defined per context
- [ ] Optical sizing enabled
- [ ] Pairing tested at all scales (12px → 96px)
- [ ] Pairing tested in both light/dark modes
- [ ] Pairing survives fallback to system fonts
