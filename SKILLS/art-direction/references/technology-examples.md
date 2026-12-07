# Technology / Developer-Focused Examples — Reference Guide

## Overview

Technology/developer art direction patterns: **precision, speed, craft, transparency, hackability**. Used for dev tools, APIs, infrastructure, platforms, technical products.

## Character Archetypes

### The Craftsperson

- **Traits:** Meticulous, quality-obsessed, opinionated, elegant
- **Voice:** Precise, "show don't tell", code-first, respectful of expertise
- **Visual Language:** Mono-heavy, syntax highlighting, keyboard-centric, dense but scannable
- **Examples:** Linear, Vercel, Railway, Render, Netlify

### The Builder

- **Traits:** Pragmatic, empowering, flexible, transparent
- **Voice:** Direct, documentation-as-UI, "here's how it works"
- **Visual Language:** Component playgrounds, live examples, copy-paste ready
- **Examples:** Stripe, Supabase, PlanetScale, Neon, Clerk

### The Explorer

- **Traits:** Curious, experimental, boundary-pushing, visual
- **Voice:** Inspiring, "what if", demo-driven, community-focused
- **Visual Language:** Interactive demos, visual metaphors, gradient/glow accents
- **Examples:** Figma, Framer, Rive, Spline, Three.js sites

## Neutral Ramps

| Ramp                    | Character Fit          | Use Case                                        |
| ----------------------- | ---------------------- | ----------------------------------------------- |
| **Slate**               | Craftsperson, Builder  | Cool precision, code-like, terminal aesthetic   |
| **Zinc**                | Craftsperson, Explorer | Pure neutrality, lets accent shine              |
| **Neutral**             | Builder                | Pure gray, documentation feel                   |
| **Graphite**            | Builder                | Slight warmth, approachable technical           |
| **Custom (Near-Black)** | Craftsperson           | High contrast, terminal vibe (#0d0d0d, #111111) |

## Accent Strategies

### Syntax-Inspired

- Accent maps to syntax highlighting (keyword, string, function, comment)
- **Best for:** Craftsperson, Builder — familiar to developers
- **Example:** Vercel (Green), Linear (Cyan), Railway (Purple)

### Mono + One Accent

- Near-monochrome UI, single accent for primary actions
- **Best for:** Craftsperson — focus, restraint
- **Example:** Linear (Cyan), Raycast (Blue), Warp (Purple)

### Functional Palette

- Distinct hues per category: Primary, Success, Warning, Error, Info, Code
- **Best for:** Builder — clear semantics in complex UIs
- **Example:** Stripe (Blue, Green, Yellow, Red, Purple, Orange)

### Gradient/Brand Accent

- Gradient or multi-stop accent for brand moments
- **Best for:** Explorer — visual interest, memorability
- **Example:** Vercel (Gradient), Supabase (Green gradient), Framer (Purple gradient)

## Typography Patterns

### Mono-First (Code as UI)

- **Character:** Craftsperson, Builder
- **Headings:** Variable Sans (Geist, Inter, DM Sans)
- **Body:** Variable Sans
- **Code/Monospace:** JetBrains Mono, Geist Mono, Fira Code, IBM Plex Mono
- **Usage:** Mono for ANY technical content (paths, commands, IDs, keys)

### Sans + Mono (Technical Hierarchy)

- **Character:** Builder, Explorer
- **Headings:** Geometric Variable (Geist, Space Grotesk, DM Sans)
- **Body:** Humanist Variable (Inter, Source Sans, DM Sans)
- **Code:** JetBrains Mono, Geist Mono
- **Usage:** Clear distinction between prose and code

### Display + Sans (Marketing + Product)

- **Character:** Explorer
- **Headings:** Distinctive Display (Space Grotesk, Satoshi, General Sans)
- **Body:** Neutral Variable (Inter, DM Sans)
- **Code:** JetBrains Mono
- **Usage:** Marketing pages distinct from product

## Signature Elements

| Element     | Tech Pattern                                                        |
| ----------- | ------------------------------------------------------------------- |
| **Corners** | 4-6px (precise), 0px for code blocks, 8px for cards                 |
| **Shadows** | Subtle (elevation 1), inner shadows for code inputs, glow for focus |
| **Motion**  | 100-200ms (fast), instant for toggles, spring for panels            |
| **Focus**   | 2px ring, accent color, often inset or glow (keyboard-first)        |

## Moments

### Dashboard: "Control Plane"

- Information density, scannable, keyboard navigable
- Live data, real-time indicators
- Command palette accessible (⌘K)

### Empty State: "Quick Start"

- Copy-paste commands, one-liner to value
- Live preview if possible
- "Time to Hello World" prominent

### Error: "Debug Companion"

- Full context: request ID, timestamp, stack trace link
- Copyable error code, docs link, Discord/support link
- Not alarming — errors are normal in development

### Documentation: "Executable Reference"

- Live code editors, copy buttons
- API explorer with real credentials
- Versioned, searchable, offline-capable

### Deployment: "Ship It"

- Real-time logs, progress visualization
- Rollback one-click
- Preview URLs automatic

## Visual World

| Aspect           | Tech Treatment                                                  |
| ---------------- | --------------------------------------------------------------- |
| **Materials**    | Terminal, code editor, glass, metal, paper (docs)               |
| **Lighting**     | Dark mode default, syntax highlighting as "light", subtle glows |
| **Atmosphere**   | Focused, dense, efficient, dark-mode-native                     |
| **Composition**  | Information-dense, scannable, keyboard-aligned, modular         |
| **Imagery**      | Architecture diagrams, sequence diagrams, live screenshots      |
| **Illustration** | Algorithmic, generative, geometric, code-as-art                 |

## Differentiation Strategies

### Within Category (e.g., Deployment Platforms)

- **Vercel:** Gradient brand, "Develop. Preview. Ship.", Next.js native
- **Netlify:** Teal/green, "All-in-one", form/functions/edge built-in
- **Railway:** Purple, "Infrastructure as code", database-first
- **Render:** Blue, "Zero DevOps", automatic scaling
- **Fly.io:** Orange, "Global apps", edge-focused, literal fly metaphor

### Dev Tools vs Infra vs Platform

- **Dev Tools (Linear, Raycast):** Craft, speed, keyboard, mono-heavy
- **Infra (PlanetScale, Neon, Upstash):** Reliability, transparency, diagrams
- **Platform (Vercel, Supabase, Clerk):** Complete solution, "batteries included"

## Anti-Patterns

| Anti-Pattern                      | Why It Fails                | Correction                               |
| --------------------------------- | --------------------------- | ---------------------------------------- |
| Marketing-speak ("revolutionary") | Developers detect BS        | Show code, benchmarks, specs             |
| Low contrast "aesthetic" code     | Unreadable in terminal      | High contrast, syntax highlighting       |
| Decorative gradients everywhere   | Distracts from content      | Restrained: hero only, or focus rings    |
| Hiding complexity                 | Developers need control     | Progressive disclosure, not removal      |
| No dark mode                      | Primary environment is dark | Dark-first, light as alternative         |
| Generic stock illustrations       | Signals "not technical"     | Diagrams, architecture, real screenshots |
| Mouse-only interactions           | Keyboard is primary         | Every action keyboard-accessible         |

## Case Study References

| Product         | Archetype    | Neutral    | Accent                  | Typography                     | Key Differentiator                 |
| --------------- | ------------ | ---------- | ----------------------- | ------------------------------ | ---------------------------------- |
| **Linear**      | Craftsperson | Slate      | Cyan 500                | Inter + JetBrains Mono         | Speed, craft, keyboard-first       |
| **Vercel**      | Explorer     | Zinc       | Gradient (Purple→Pink)  | Geist + Inter                  | DX, Next.js, gradient brand        |
| **Stripe**      | Builder      | Slate      | Indigo 600 + Functional | Sharp Grotesk + JetBrains Mono | Documentation-as-UI, precision     |
| **Supabase**    | Builder      | Slate      | Green 500 (gradient)    | Inter + JetBrains Mono         | Open source, Postgres, real-time   |
| **Raycast**     | Craftsperson | Near-Black | Blue 500                | SF Pro + SF Mono               | Extensibility, speed, macOS native |
| **Warp**        | Craftsperson | Near-Black | Purple 500              | Inter + JetBrains Mono         | Rust-based, AI, blocks             |
| **PlanetScale** | Builder      | Graphite   | Teal 500                | Inter + JetBrains Mono         | Branching, schema safety           |
| **Clerk**       | Builder      | Slate      | Indigo 600              | Inter + JetBrains Mono         | Auth components, developer-first   |
| **Turborepo**   | Craftsperson | Zinc       | Orange 500              | Geist Mono + Inter             | Build system, caching, visual      |
| **Prisma**      | Builder      | Slate      | Teal 500                | Inter + JetBrains Mono         | Type-safe ORM, schema-driven       |

## Token Override Examples

```json
// Craftsperson (Dev Tool)
{
  "project": { "neutralRamp": "slate" },
  "color": { "semantic": { "accent": { "primary": { "dark": "{project.accent.primary}", "light": "{project.accent.primary}" }}}}
}
// Accent: #06b6d4 (Cyan 500) - syntax highlighting cyan

// Builder (Platform)
{
  "project": { "neutralRamp": "slate" },
  "color": { "semantic": { "accent": { "primary": { "dark": "{project.accent.primary}", "light": "{project.accent.primary}" }}}}
}
// Accent: #10b981 (Emerald 500) - success/green, trust

// Explorer (Creative Tech)
{
  "project": { "neutralRamp": "zinc" },
  "color": { "semantic": { "accent": { "primary": { "dark": "{project.accent.primary}", "light": "{project.accent.primary}" }}}}
}
// Accent: #a855f7 (Purple 500) - creative, gradient-capable

// Terminal-Native (Dark-first)
{
  "project": { "neutralRamp": "custom", "customNeutral": { "950": "#0d0d0d", "900": "#111111", "800": "#1a1a1a" }},
  "color": { "semantic": { "background": { "primary": { "dark": "{color.primitive.custom.950}", "light": "{color.primitive.graphite.50}" }}}}
}
// Accent: #22d3ee (Cyan 400) - pops on near-black
```

## Technical-Specific Token Considerations

### Syntax Colors as Semantic Tokens

```json
{
  "color": {
    "semantic": {
      "syntax": {
        "keyword": { "dark": "#c678dd", "light": "#7c3aed" },
        "string": { "dark": "#98c379", "light": "#16a34a" },
        "function": { "dark": "#61afef", "light": "#2563eb" },
        "number": { "dark": "#d19a66", "light": "#ea580c" },
        "comment": { "dark": "#5c6370", "light": "#6b7280" },
        "operator": { "dark": "#56b6c2", "light": "#0891b2" }
      }
    }
  }
}
```

### Terminal Colors (ANSI 16)

```json
{
  "color": {
    "primitive": {
      "terminal": {
        "black": { "normal": "#1e1e1e", "bright": "#5c6370" },
        "red": { "normal": "#f44747", "bright": "#ff5f5f" },
        "green": { "normal": "#89d185", "bright": "#a0e29a" },
        "yellow": { "normal": "#dcdcaa", "bright": "#edeaaa" },
        "blue": { "normal": "#6cb6ff", "bright": "#8abfff" },
        "magenta": { "normal": "#c792ea", "bright": "#d4a9f7" },
        "cyan": { "normal": "#89ddff", "bright": "#a3eaff" },
        "white": { "normal": "#cccccc", "bright": "#ffffff" }
      }
    }
  }
}
```

### Code Block Tokens

```json
{
  "component": {
    "code-block": {
      "root": {
        "backgroundColor": "{color.semantic.background.tertiary.dark}",
        "borderRadius": "{border.semantic.radius.component.sm}",
        "fontFamily": "{typography.semantic.fontFamilies.mono}",
        "fontSize": "{typography.semantic.fontSizes.body.sm}",
        "lineHeight": "{typography.semantic.lineHeights.body.md}",
        "padding": "{spacing.semantic.component.md}"
      }
    }
  }
}
```
