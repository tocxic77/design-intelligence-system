# Visual World — Reference Guide

## Overview

The **visual world** is the conceptual environment your product inhabits. It defines the metaphors, textures, atmosphere, and rules that make the interface feel like a coherent place — not just a collection of screens.

## World Components

### 1. Core Metaphor

The central organizing concept that explains "what this is."

| Metaphor Type    | Examples                     | Visual Translation                           |
| ---------------- | ---------------------------- | -------------------------------------------- |
| **Workspace**    | Desk, studio, lab            | Grid paper, tools, layers, tangible objects  |
| **Dashboard**    | Cockpit, control panel       | Gauges, readouts, toggle switches, telemetry |
| **Library**      | Archive, catalog, collection | Cards, spines, categories, browsing          |
| **Conversation** | Chat, letter, dialogue       | Threads, bubbles, timestamps, replies        |
| **Journey**      | Map, path, expedition        | Progress, waypoints, terrain, destinations   |
| **Garden**       | Growth, cultivation, seasons | Organic shapes, nurturing, cycles, patience  |
| **Studio**       | Canvas, easel, palette       | Layers, brushes, iterations, critique        |
| **Marketplace**  | Bazaar, store, exchange      | Stalls, listings, comparison, transaction    |

### 2. Material & Texture

The tactile quality of the world.

| Material           | Character Alignment          | Implementation                                |
| ------------------ | ---------------------------- | --------------------------------------------- |
| **Paper**          | Warm, calm, serious          | Subtle grain, fiber, fold shadows, off-white  |
| **Glass**          | Precise, bold, fluid         | Translucency, refraction, edge highlights     |
| **Metal**          | Precise, serious, structured | Brushed, anodized, machined, reflections      |
| **Fabric**         | Warm, playful, fluid         | Weave, stitching, drape, softness             |
| **Wood**           | Warm, calm, serious          | Grain, knots, warmth, organic variation       |
| **Digital-native** | Precise, bold, fluid         | Pure geometry, glow, particle, code aesthetic |
| **Clay/ceramic**   | Warm, playful, fluid         | Matte, hand-formed, imperfect, tactile        |

### 3. Atmosphere & Light

The environmental conditions.

| Atmosphere          | Light Quality                   | Mood                         |
| ------------------- | ------------------------------- | ---------------------------- |
| **Studio daylight** | Even, cool, shadowless          | Precise, calm, structured    |
| **Golden hour**     | Warm, directional, long shadows | Warm, inviting, human        |
| **Overcast**        | Soft, diffused, low contrast    | Calm, serious, muted         |
| **Neon night**      | Colored, high contrast, glow    | Bold, playful, fluid         |
| **Candlelight**     | Warm, intimate, flickering      | Warm, serious, focused       |
| **Fluorescent**     | Cool, harsh, clinical           | Precise, serious, structured |

### 4. Physics Rules

How objects behave in this world.

| Rule          | Options                                    | Character Impact      |
| ------------- | ------------------------------------------ | --------------------- |
| **Gravity**   | Normal, low, zero, reversed                | Grounded vs. floating |
| **Friction**  | High (snappy), low (slide), zero (inertia) | Precise vs. fluid     |
| **Collision** | Hard (bounce), soft (absorb), pass-through | Structured vs. fluid  |
| **Mass**      | Uniform, varied, weightless                | Serious vs. playful   |
| **Time**      | Normal, slow-mo, time-lapse, reversible    | Calm vs. bold         |

## World Building Process

### Step 1: Define the Metaphor (15 min)

```
Questions:
- If this product were a physical place, what would it be?
- What do users "do" there? (work, browse, create, decide, learn)
- What tools exist there?
- What does "finished" look like?
```

### Step 2: Select Materials (10 min)

```
Choose 1-2 primary materials:
- Primary: Dominant surface quality
- Secondary: Accent/interaction material
Test: Do they combine coherently? (Paper + glass = yes; Paper + neon = maybe)
```

### Step 3: Set Atmosphere (10 min)

```
Define:
- Time of day / lighting condition
- Color temperature of ambient light
- Shadow behavior (hard/soft, colored/neutral)
- Depth cues (layers, blur, perspective)
```

### Step 4: Establish Physics (5 min)

```
Define:
- How do cards/modals enter? (slide, fade, scale, flip)
- How do buttons respond? (press, ripple, morph)
- How does scrolling feel? (momentum, snap, parallax)
```

### Step 5: Document in `direction.md`

```markdown
## World

[1-2 paragraph description of the conceptual world]

## Metaphor

[Core metaphor with rationale]

## Materials

**Primary:** [material] — [implementation notes]
**Secondary:** [material] — [implementation notes]

## Atmosphere

[Lighting, color temperature, shadow behavior]

## Physics

[Motion, interaction, scroll behavior]
```

## World → Token Mapping

| World Aspect | Token Categories Affected                                      |
| ------------ | -------------------------------------------------------------- |
| Material     | Background textures, border styles, shadow color/temperature   |
| Atmosphere   | Color temperature (warm/cool neutrals), shadow blur, elevation |
| Physics      | Motion duration, easing curves, transition behavior            |
| Metaphor     | Component shapes, layout patterns, icon style                  |

## Anti-Patterns

| Anti-Pattern                      | Problem                     | Fix                              |
| --------------------------------- | --------------------------- | -------------------------------- |
| "Clean and modern" world          | Meaningless, generic        | Specific metaphor + materials    |
| World only in hero section        | Inconsistent, shallow       | World rules apply everywhere     |
| Conflicting materials             | Visual confusion            | Max 2 materials, clear hierarchy |
| Physics that change per page      | Unpredictable, broken trust | Global physics, documented       |
| World without character alignment | Disconnected                | World expresses character        |

## World Validation Checklist

- [ ] Core metaphor named and justified
- [ ] 1-2 materials selected with implementation notes
- [ ] Atmosphere defined (light, shadow, depth)
- [ ] Physics rules documented
- [ ] World expressed in `direction.md`
- [ ] World survives component audit (buttons, cards, modals all belong)
- [ ] World differentiates from competitors
- [ ] World works in both light/dark modes
- [ ] World works without images (pure CSS)
