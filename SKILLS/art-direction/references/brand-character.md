# Brand Character — Reference Guide

## Overview

Brand character is the **personality** of a visual system. It answers: "If this product were a person, how would they speak, dress, and behave?" Character drives every visual decision — color, typography, spacing, imagery, motion, tone.

## Character Spectrum

Character exists on four primary axes. A system selects **one primary** and **one secondary** trait.

| Axis            | Poles              | Description                                   |
| --------------- | ------------------ | --------------------------------------------- |
| **Temperature** | Precise ↔ Warm     | Clinical/technical vs. human/approachable     |
| **Energy**      | Bold ↔ Calm        | High contrast, loud vs. restrained, quiet     |
| **Tone**        | Playful ↔ Serious  | Light, unexpected vs. formal, authoritative   |
| **Structure**   | Fluid ↔ Structured | Organic, asymmetric vs. grid-aligned, modular |

## Character Definitions

### Precise

**Keywords:** Technical, reliable, efficient, sharp, deliberate
**Visual signals:**

- Cool neutral ramps (graphite, slate)
- Sharp corners (4-8px)
- Mono-space numerals
- Restrained color (single accent)
- High information density
- Grid-aligned layouts
- Subtle motion (ease-out, 120-160ms)

**Use cases:** B2B SaaS, developer tools, fintech infrastructure, analytics, medical

### Warm

**Keywords:** Approachable, human, trustworthy, friendly, inviting
**Visual signals:**

- Warm neutral ramps (cream → umber)
- Rounded corners (12-16px)
- Hand-drawn/illustrative elements
- Paper/organic textures
- Soft shadows (elevation 1-3)
- Generous whitespace
- Gentle motion (ease-in-out, 160-300ms)

**Use cases:** Consumer finance, health/wellness, education, community, retail

### Bold

**Keywords:** Confident, energetic, distinctive, loud, memorable
**Visual signals:**

- High contrast (black/white + saturated accent)
- Large typography scale
- Asymmetric layouts
- Oversized elements
- Sharp, fast motion (100-150ms)
- Strong visual hierarchy

**Use cases:** Marketing sites, creative agencies, sports, entertainment, launch campaigns

### Calm

**Keywords:** Peaceful, focused, uncluttered, meditative, spacious
**Visual signals:**

- Low contrast neutrals
- Minimal color (monochrome + whisper accent)
- Abundant whitespace
- Small typography scale
- Slow, gentle motion (200-400ms)
- Reduced visual noise

**Use cases:** Meditation, reading, writing tools, productivity, wellness

### Playful

**Keywords:** Delightful, unexpected, lively, curious, human
**Visual signals:**

- Rounded, organic shapes
- Varied corner radii
- Illustrative iconography
- Colorful, multi-accent palettes
- Bouncy, spring motion (200-500ms)
- Micro-surprises (hover, loading, empty states)

**Use cases:** Consumer apps, kids/family, creative tools, social, gaming

### Serious

**Keywords:** Authoritative, trustworthy, formal, established, institutional
**Visual signals:**

- Traditional typography (serif headings)
- Conservative color (navy, charcoal, gold)
- Symmetric layouts
- Subtle motion (or none)
- High information density
- Clear hierarchy

**Use cases:** Legal, government, banking, insurance, enterprise, healthcare

### Fluid

**Keywords:** Organic, adaptive, natural, flowing, asymmetric
**Visual signals:**

- Irregular shapes
- Overlapping elements
- Gradient/organic backgrounds
- Variable typography
- Physics-based motion
- Container queries over breakpoints

**Use cases:** Creative portfolios, design tools, experimental, art/culture

### Structured

**Keywords:** Modular, systematic, predictable, scalable, engineering-minded
**Visual signals:**

- Strict grid (4px/8px base)
- Consistent spacing scale
- Component-based architecture
- Predictable responsive behavior
- Mechanical motion (linear, cubic-bezier)
- Design token discipline

**Use cases:** Design systems, enterprise UI, complex dashboards, developer tools

## Character Combinations

| Primary + Secondary  | Archetype               | Example Brands                 |
| -------------------- | ----------------------- | ------------------------------ |
| Precise + Calm       | **Clinical Excellence** | Stripe, Linear, Notion         |
| Precise + Structured | **Engineering-First**   | GitHub, Vercel, Supabase       |
| Warm + Playful       | **Human Delight**       | Duolingo, Headspace, Mailchimp |
| Warm + Calm          | **Trusted Companion**   | Robinhood (early), Chime, Calm |
| Bold + Playful       | **Energetic Disruptor** | Figma, Framer, Raycast         |
| Bold + Structured    | **Confident Platform**  | Shopify, Webflow, Airtable     |
| Serious + Structured | **Institutional Trust** | JPMorgan, Salesforce, Oracle   |
| Serious + Calm       | **Quiet Authority**     | Apple, Braun, Muji             |
| Fluid + Playful      | **Creative Expression** | Behance, Dribbble, Are.na      |

## Character → Token Mapping

| Character  | Neutral Ramp     | Corner Radius  | Shadow Depth   | Motion              | Typography                    |
| ---------- | ---------------- | -------------- | -------------- | ------------------- | ----------------------------- |
| Precise    | Graphite/Slate   | 4-8px          | 1-2            | Fast, ease-out      | Mono numerals, geometric sans |
| Warm       | Warm/Neutral     | 12-16px        | 1-3 soft       | Gentle, ease-in-out | Humanist sans, display serif  |
| Bold       | High contrast    | 0-4px or 16px+ | 3-4 sharp      | Fast, spring        | Display sans, extreme scale   |
| Calm       | Low contrast     | 8-12px         | 1 subtle       | Slow, ease          | Small scale, generous leading |
| Playful    | Colorful         | Varied 8-24px  | 2-3 bouncy     | Spring, bounce      | Rounded sans, variable        |
| Serious    | Navy/Charcoal    | 4-8px          | 1-2 subtle     | Minimal             | Serif heading, classic sans   |
| Fluid      | Gradient/organic | Organic        | 2-3 layered    | Physics-based       | Variable, expressive          |
| Structured | Systematic       | 4/8/12/16px    | 1-4 systematic | Mechanical          | Modular scale, geometric      |

## Anti-Patterns to Avoid

| Anti-Pattern                  | Why It Fails                           | Correction                             |
| ----------------------------- | -------------------------------------- | -------------------------------------- |
| "Dashboard default" character | Generic, undifferentiated, forgettable | Define specific character axes         |
| Mixing >2 character traits    | Visual schizophrenia, no clear voice   | Commit to primary + secondary only     |
| Character only in color       | Shallow, breaks in grayscale           | Character in form, motion, type, space |
| Character without rationale   | Arbitrary, indefensible                | Document why each trait fits           |
| Competitor mimicry            | Me-too, no differentiation             | Find white space in character map      |

## Character Validation Checklist

- [ ] Primary character defined with 3+ keywords
- [ ] Secondary character defined (different axis)
- [ ] Character documented in `direction.md`
- [ ] Neutral ramp selected to reinforce character
- [ ] Accent color tested in both modes
- [ ] Corner radius scale matches character
- [ ] Shadow system matches character
- [ ] Motion values match character
- [ ] Typography pairing matches character
- [ ] Imagery style defined for character
- [ ] Competitive differentiation mapped
- [ ] Character survives grayscale test
- [ ] Character survives motion-reduced test
