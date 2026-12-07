# Editorial / Content-First Examples — Reference Guide

## Overview

Editorial products prioritize **reading, comprehension, and narrative**. Character is **Calm + Warm** or **Fluid + Editorial**. The interface recedes; content advances. Differentiation comes from _typographic excellence and generous whitespace_.

## Character Profile

| Axis        | Position               | Rationale                                     |
| ----------- | ---------------------- | --------------------------------------------- |
| Temperature | **Warm → Calm**        | Long-form reading needs comfort, not clinical |
| Energy      | **Calm**               | Low arousal supports sustained attention      |
| Tone        | **Serious → Playful**  | Authority with moments of delight             |
| Structure   | **Fluid → Structured** | Content-driven layout, not grid-forced        |

## Visual World

| Aspect         | Treatment                                              |
| -------------- | ------------------------------------------------------ |
| **Metaphor**   | Book / Magazine / Library / Study / Journal            |
| **Materials**  | Paper (cream, texture), ink, cloth binding, marginalia |
| **Atmosphere** | Natural light, soft shadows, golden hour warmth        |
| **Physics**    | Page-turn, smooth scroll, gentle transitions           |

## Token Manifest

### Neutral Ramp: Warm (Cream → Umber)

```
50:  #f7f4ee   100: #efe9e0   200: #dfd8c9
300: #cfc7b2   400: #bdb49a   500: #ada383
600: #8d8469   700: #6e6650   800: #524d3b
900: #3a3528   950: #1f1c16
```

_Rationale: Paper-like warmth reduces eye strain. Cream-50 for light, umber-950 for dark._

### Alternative: Neutral (True Gray)

```
50:  #fafafa   100: #f5f5f5   200: #e5e5e5
300: #d4d4d4   400: #a3a3a3   500: #737373
600: #525252   700: #404040   800: #262626
900: #171717   950: #0a0a0a
```

_For more serious/academic editorial. No color cast._

### Accent: Whisper Accent (5-10% saturation)

- **Primary:** Deep hue at low saturation (e.g., #5c4d3d warm brown, #3d4d5c cool slate)
- **Usage:** Links only, occasional pull-quote rule
- **Never:** Buttons, backgrounds, UI chrome
- **Hover:** Slightly more saturated (15%), never full

### Typography

```
Display/Headline:  Editorial serif (Fraunces, Canela, Tiempos, GT America)
                   Optical sizing ON, variable font
Heading:           Same serif, lighter weight
Body:              Humanist sans (GT America, Suisse Int'l, Instrument Sans)
                   OR same serif at text size (if highly readable)
Mono:              GT America Mono / Suisse Mono (for code snippets)
Numerals:          Proportional oldstyle (onum) for body
                   Tabular lining (tnum) for tables only
Line height:       1.7-1.85 (generous)
Measure:           65-75ch (ideal reading)
```

### Spacing & Layout

```
Base unit: 4px (baseline grid)
Single column: 640-720px max (measure-driven)
Two column:  320px + 320px + 32px gutter (notes/refs)
Section rhythm: 96px / 144px / 192px (generous)
Margins:       48px mobile, 96px desktop
```

### Signature Elements

| Element         | Specification                                    |
| --------------- | ------------------------------------------------ |
| **Corners**     | 0px (images), 4px (UI), 8px (cards) — minimal    |
| **Dividers**    | Invisible (space) or 0.5px hairline warm-300/700 |
| **Shadows**     | None (flat) or paper curl (subtle) on cards      |
| **Motion**      | 300-400ms, ease-in-out, page-turn feel           |
| **Icons**       | Minimal, 1px stroke, 20×20, only functional      |
| **Focus**       | Underline (2px) or subtle background, no ring    |
| **Pull quotes** | Large serif, accent rule left, 1.5× body size    |

## Differentiation Vectors

| Convention        | Our Deviation                                | Why                |
| ----------------- | -------------------------------------------- | ------------------ |
| Dashboard density | **Single column, maximal whitespace**        | Reading focus      |
| Multiple CTAs     | **One action per screen (continue reading)** | Decision fatigue   |
| Bright accents    | **Whisper accent (links only)**              | No distraction     |
| Card grids        | **Inline flow, no cards**                    | Continuous reading |
| Standard motion   | **Slow (300ms+), ease-in-out**               | Calm pace          |
| Sidebar nav       | **Table of contents / progress**             | Contextual         |
| Data tables       | **Narrative + annotated, not raw**           | Comprehension      |

## Component Patterns

### Article Layout

```blade
<article class="article">
  <header class="article-header">
    <span class="article-kicker">Essay</span>
    <h1 class="article-title">The Architecture of Attention</h1>
    <p class="article-dek">How digital spaces shape what we notice</p>
    <div class="article-meta">
      <span class="article-author">By Jane Doe</span>
      <time class="article-date">March 15, 2024</time>
      <span class="article-read-time">12 min read</span>
    </div>
  </header>

  <figure class="article-hero">
    <img src="..." alt="..." loading="eager">
    <figcaption>Caption in muted, small type</figcaption>
  </figure>

  <div class="article-body">
    <p class="article-lead">Lead paragraph in slightly larger type...</p>
    <p>Body paragraphs at 1.8 line-height, 70ch measure...</p>

    <aside class="pull-quote">
      <blockquote>
        "The interface is not the product. The attention is."
      </blockquote>
      <cite>— Someone Smart</cite>
    </aside>

    <figure class="figure-full">
      <img src="..." alt="...">
      <figcaption>Full-bleed figure, caption below</figcaption>
    </figure>
  </div>

  <footer class="article-footer">
    <nav class="article-toc">Table of contents</nav>
    <div class="article-tags">Tags</div>
    <div class="article-share">Share (minimal)</div>
  </footer>
</article>
```

### Table of Contents (Sticky)

```blade
<nav class="toc" aria-label="Table of contents">
  <ol class="toc-list">
    <li><a href="#introduction">Introduction</a></li>
    <li><a href="#section-1">The Problem</a>
      <ol>
        <li><a href="#subsection">Detail</a></li>
      </ol>
    </li>
  </ol>
  <div class="toc-progress" role="progressbar" aria-valuenow="35"></div>
</nav>
```

- Sticky on desktop, collapsible on mobile
- Active section highlighted
- Progress indicator (reading position)

### Footnotes / Sidenotes

```blade
<p>Text with a reference<sup id="fnref-1"><a href="#fn-1" class="footnote-ref">1</a></sup> inline.</p>

<aside class="sidenotes">
  <ol class="footnotes">
    <li id="fn-1">
      <a href="#fnref-1" class="footnote-backref">↩</a>
      Footnote content in small type, generous leading.
    </li>
  </ol>
</aside>
```

- Desktop: Sidenotes in right margin
- Mobile: Footnotes at bottom, back-link returns

### Reading Progress

```blade
<div class="reading-progress" role="progressbar" aria-valuenow="42" aria-valuemin="0" aria-valuemax="100">
  <div class="reading-progress-bar" style="width: 42%"></div>
</div>
```

- Top of viewport, 2px height
- Accent color (whisper)
- Updates on scroll

## Anti-Patterns for Editorial

| Anti-Pattern      | Why It Fails Here     | Correction                          |
| ----------------- | --------------------- | ----------------------------------- |
| Dashboard layout  | Fragments attention   | Single column flow                  |
| Sticky CTAs       | Interrupts reading    | End-of-article only                 |
| Pop-ups/modals    | Breaks immersion      | Inline, contextual                  |
| Infinite scroll   | No closure, no pacing | Paginated or chaptered              |
| Bright UI chrome  | Competes with content | Receding, minimal                   |
| Sans-serif body   | Fatigue at length     | Humanist serif or high-quality sans |
| Tight line height | Reading strain        | 1.7-1.85                            |
| Wide measure      | Lost lines            | 65-75ch max                         |

## Reference Implementations

| Product                     | Character         | Notable Choices                                |
| --------------------------- | ----------------- | ---------------------------------------------- |
| **Medium**                  | Calm + Warm       | Single column, generous whitespace, TOC        |
| **Substack**                | Calm + Warm       | Email-first, minimal chrome, serif option      |
| **Notion (docs)**           | Calm + Structured | Nested pages, clean typography, slash commands |
| **Readwise Reader**         | Calm + Structured | Highlights, TOC, keyboard nav, TTS             |
| **Kindle / Apple Books**    | Calm + Warm       | Page-turn, margins, font controls, themes      |
| **The Browser / Longreads** | Calm + Editorial  | Curated, minimal, link blog format             |
| **Obsidian / Logseq**       | Calm + Structured | Graph view, backlinks, markdown native         |
| **Tldraw / Excalidraw**     | Fluid + Playful   | Infinite canvas, hand-drawn feel               |

## Validation Checklist for Editorial

- [ ] Neutral ramp: Warm (cream→umber) or Neutral (true gray)
- [ ] Accent: Whisper (5-10% saturation), links only
- [ ] Headlines: Editorial serif with optical sizing
- [ ] Body: Humanist sans or readable serif, 1.7-1.85 line-height
- [ ] Measure: 65-75ch enforced
- [ ] Numerals: Proportional oldstyle (onum) for body
- [ ] Single column primary layout
- [ ] Section rhythm: 96px+ generous
- [ ] Motion: 300-400ms ease-in-out
- [ ] Corners: Minimal (0-4-8px)
- [ ] Shadows: None or paper curl only
- [ ] Dividers: Invisible (space) preferred
- [ ] TOC / progress indicator for long content
- [ ] Sidenotes/footnotes for references
- [ ] No sticky CTAs, no pop-ups
- [ ] Dark mode: warm dark (not pure black)
- [ ] Survives grayscale test
- [ ] Survives reduced-motion test
