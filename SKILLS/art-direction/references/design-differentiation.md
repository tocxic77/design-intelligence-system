# Design Differentiation — Reference Guide

## Overview

Differentiation is **intentional deviation from category conventions** to create memorable, ownable visual identity. It answers: "Why does this look like _this_ product and not any other?"

## The Differentiation Framework

### 1. Category Convention Audit

Before differentiating, map what's **expected** in your category.

```
Process:
1. Collect 10-20 competitor screens (home, dashboard, key flows)
2. Annotate: Colors, typography, layout patterns, components
3. Identify: Universal conventions vs. category conventions
4. Map: Convention → Visual treatment → User expectation
```

| Category               | Universal Conventions                | Category Conventions                            |
| ---------------------- | ------------------------------------ | ----------------------------------------------- |
| **B2B SaaS**           | Left nav, top bar, cards, tables     | Blue/navy, dense, 12-col grid, Inter/Roboto     |
| **Fintech**            | Trust signals, security, data viz    | Blue/green, serious, Shield icons, tabular nums |
| **E-commerce**         | Product grid, filters, cart          | White bg, sales badges, star ratings, urgency   |
| **Social**             | Feed, infinite scroll, reactions     | Bright, rounded, playful, stories, avatars      |
| **Developer Tools**    | Dark mode, mono, density, keyboard   | Dark default, technical, command palette        |
| **Health/Wellness**    | Calm, tracking, progress             | Green/teal, soft, illustrations, gentle motion  |
| **Creative/Portfolio** | Full bleed, minimal UI, case studies | Experimental, asymmetric, personality           |

### 2. Differentiation Vectors

Where to deviate. **Pick 2-3, not all.**

| Vector           | Low Diff (Safe)      | Medium Diff (Distinctive)         | High Diff (Ownable)                           |
| ---------------- | -------------------- | --------------------------------- | --------------------------------------------- |
| **Color**        | Different blue shade | Unexpected accent (coral, purple) | Monochrome + single accent, or no brand color |
| **Typography**   | Different sans-serif | Serif headings + sans body        | Custom/display font, variable optical sizing  |
| **Layout**       | Asymmetric grid      | Broken grid, editorial            | Single column, content-first, no chrome       |
| **Imagery**      | Styled stock photos  | Custom illustration style         | Generative/algorithmic, user-generated        |
| **Motion**       | Standard easing      | Spring physics                    | Physics-based, gesture-driven                 |
| **Density**      | Standard spacing     | Generous breathing room           | Radical minimalism or maximalism              |
| **Components**   | Rounded cards        | Pill buttons, floating elements   | No cards, inline editing, spatial UI          |
| **Navigation**   | Left sidebar         | Top tabs, spatial nav             | Voice/gesture, canvas-based                   |
| **Data Display** | Tables, charts       | Narrative data, annotated         | Sonification, tactile, AR                     |

### 3. Differentiation Decision Matrix

```
For each vector, ask:
1. Does this deviation serve the character? (Y/N)
2. Does it improve usability? (Y/N/Neutral)
3. Is it technically feasible? (Y/N)
4. Does it survive scaling? (Y/N)
5. Is it defensible to stakeholders? (Y/N)

Only proceed if: Character=Y AND (Usability=Y OR Neutral) AND Feasible=Y AND Scalable=Y
```

## Differentiation by Character

### Precise (SaaS, DevTools)

| Convention        | Differentiation                             | Example                 |
| ----------------- | ------------------------------------------- | ----------------------- |
| Blue primary      | **Graphite neutral + single cobalt accent** | Linear, Vercel          |
| Dense 12-col grid | **8px modular, generous whitespace**        | Notion, Superhuman      |
| Inter/Roboto      | **Geist/IBM Plex + tabular mono**           | GitHub, Stripe          |
| Standard cards    | **Borderless, elevation-only surfaces**     | Linear                  |
| Hover states      | **Instant (0ms) or snappy (100ms)**         | Linear, Raycast         |
| Command palette   | **Primary navigation (⌘K everywhere)**      | Linear, Raycast, Vercel |

### Warm (Fintech, Health)

| Convention             | Differentiation                              | Example                  |
| ---------------------- | -------------------------------------------- | ------------------------ |
| Blue/green trust       | **Warm cream→umber + coral accent**          | Robinhood (early), Chime |
| Serious photography    | **Hand-drawn illustrations + paper texture** | Headspace, Calm          |
| Standard border-radius | **Generous 12-16px + pill CTAs**             | Airbnb, Monzo            |
| Tabular numerals only  | **Proportional oldstyle for reading**        | Monzo, Revolut           |
| Loading spinners       | **Illustrated empty states + friendly copy** | Headspace, Duolingo      |
| Data tables            | **Narrative insights + visual metaphors**    | YNAB, Copilot            |

### Bold (Marketing, Creative)

| Convention          | Differentiation                           | Example         |
| ------------------- | ----------------------------------------- | --------------- |
| Safe hero sections  | **Full-bleed video/canvas, no fold**      | Framer, Figma   |
| Standard typography | **Display font (Syne, Clash) + variable** | Framer, Raycast |
| Card grids          | **Asymmetric, overlapping, layered**      | Framer, Vercel  |
| Subtle motion       | **Spring physics, 400-600ms, bounce**     | Framer, Linear  |
| Neutral backgrounds | **Gradients, mesh, animated blobs**       | Stripe, Framer  |
| Standard components | **Custom, playful, personality-rich**     | Arc, Raycast    |

### Calm (Reading, Productivity)

| Convention       | Differentiation                       | Example          |
| ---------------- | ------------------------------------- | ---------------- |
| Dense dashboards | **Single column, maximal whitespace** | Bear, Things     |
| Multiple CTAs    | **One primary action per view**       | Things, Bear     |
| Bright accents   | **Whisper accent (5% saturation)**    | Kindle, Pocket   |
| Standard motion  | **Slow (300ms+), ease-in-out**        | Bear, Notion     |
| Data density     | **Progressive disclosure, ambient**   | Things, Obsidian |
| Notifications    | **In-context, non-interruptive**      | Bear, Linear     |

## Anti-Differentiation (What NOT to Do)

| Fake Differentiation            | Why It Fails               | Real Alternative                        |
| ------------------------------- | -------------------------- | --------------------------------------- |
| "We use purple instead of blue" | Color swap ≠ identity      | Change the _system_, not the hue        |
| "We have custom illustrations"  | Style ≠ strategy           | Illustrations from _world_, not library |
| "Our buttons are pill-shaped"   | Component tweak ≠ language | Corner _language_ across system         |
| "We use a display font"         | Font choice ≠ typography   | Typographic _system_ with roles         |
| "Dark mode by default"          | Theme ≠ identity           | Light/dark as _world physics_           |
| "We have animations"            | Motion ≠ behavior          | Motion _language_ with physics          |

## Competitive Differentiation Map

```
Create a 2×2 map for your category:

                    HIGH DIFFERENTIATION
         ┌─────────────────────────────────────┐
         │  ┌─────────┐        ┌─────────┐     │
         │  │         │        │  YOU    │     │
         │  │Competitor│        │  HERE   │     │
         │  └─────────┘        └─────────┘     │
LOW DIFF  │                                     │  HIGH DIFF
          │  ┌─────────┐        ┌─────────┐     │
          │  │         │        │         │     │
          │  │Competitor│        │Competitor│     │
          │  └─────────┘        └─────────┘     │
         └─────────────────────────────────────┘
                    LOW USABILITY          HIGH USABILITY

Target: Top-right quadrant (High Diff + High Usability)
```

## Differentiation Validation

### The "Logo Test"

```
Cover the logo. Can users identify the product from a screenshot?
- Yes → Differentiation working
- No → Generic, keep pushing
```

### The "Grayscale Test"

```
Desaturate the interface. Does hierarchy and character survive?
- Yes → Differentiation structural, not color-dependent
- No → Differentiation shallow, fix hierarchy
```

### The "Motion-Reduced Test"

```
Enable prefers-reduced-motion. Does character survive?
- Yes → Differentiation in form, not just motion
- No → Differentiation motion-dependent, add static signals
```

### The "Competitor Swap Test"

```
Swap your logo for a competitor's. Does the design still make sense?
- Yes → Not differentiated enough
- No → Differentiation owns the space
```

## Differentiation Documentation

```markdown
# Design Differentiation: [Project Name]

## Category

[Category name + top 5 competitors analyzed]

## Convention Audit Summary

[Table: Convention → Competitor Consensus]

## Differentiation Vectors Chosen (2-3)

| Vector | Convention      | Our Deviation                          | Character Alignment | Usability Impact           |
| ------ | --------------- | -------------------------------------- | ------------------- | -------------------------- |
| Color  | Blue primary    | Graphite + Coral                       | Precise + Warm      | Neutral (semantic tokens)  |
| Layout | Dense grid      | Generous whitespace, single-col mobile | Precise + Calm      | Positive (focus)           |
| Motion | Standard easing | Snappy (120ms), instant focus          | Precise             | Positive (perceived speed) |

## Rejected Vectors (with rationale)

| Vector     | Considered             | Rejected Because                       |
| ---------- | ---------------------- | -------------------------------------- |
| Typography | Display serif headings | Compromised readability at small sizes |
| Imagery    | Generative backgrounds | Performance cost, inconsistent quality |

## Ownable Moments

[3-5 specific interactions/visuals that are uniquely ours]

1. Command palette as primary nav (⌘K)
2. Instant focus rings (0ms)
3. Mono numerals in all data contexts
4. Borderless elevation-only cards
5. Progressive density (compact on hover)

## Defense Notes

[Stakeholder talking points for each deviation]
```

## Differentiation Checklist

- [ ] Category conventions audited (10+ competitors)
- [ ] Convention map created
- [ ] 2-3 differentiation vectors selected
- [ ] Each vector passes decision matrix (character, usability, feasible, scalable)
- [ ] Rejected vectors documented with rationale
- [ ] Differentiation documented in `direction.md`
- [ ] Logo test passes
- [ ] Grayscale test passes
- [ ] Motion-reduced test passes
- [ ] Competitor swap test fails (good)
- [ ] Differentiation integrated into token system
- [ ] Differentiation survives component audit
