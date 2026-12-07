# Corporate / Enterprise Examples — Reference Guide

## Overview

Corporate/enterprise art direction patterns: **trust, stability, clarity, professionalism**. Used for B2B SaaS, fintech, health tech, government, institutional products.

## Character Archetypes

### The Steward

- **Traits:** Reliable, protective, organized, methodical
- **Voice:** Authoritative but accessible, precise, reassuring
- **Visual Language:** Structured grids, muted palette, clear hierarchy
- **Examples:** Salesforce, Workday, ServiceNow, SAP

### The Expert

- **Traits:** Knowledgeable, precise, thorough, credible
- **Voice:** Technical but clear, evidence-based, confident
- **Visual Language:** Data-dense, typographic precision, purposeful color
- **Examples:** Bloomberg, Refinitiv, Tableau, Looker

### The Partner

- **Traits:** Collaborative, transparent, supportive, long-term
- **Voice:** Warm, inclusive, "we" language, consultative
- **Visual Language:** Open layouts, human photography, approachable accents
- **Examples:** Slack (enterprise), Atlassian, Notion, Monday.com

## Neutral Ramps

| Ramp         | Character Fit   | Use Case                                      |
| ------------ | --------------- | --------------------------------------------- |
| **Graphite** | Steward, Expert | Warmth with authority, financial/legal        |
| **Slate**    | Expert, Partner | Cool precision, tech/data platforms           |
| **Zinc**     | Steward         | Balanced neutrality, government/institutional |
| **Neutral**  | Partner         | Pure neutrality, collaborative tools          |
| **Stone**    | Partner         | Organic warmth, health/wellness enterprise    |

## Accent Strategies

### Single Primary (Monochrome)

- One accent hue, full semantic range
- **Best for:** Steward, Expert — clarity, recognition
- **Example:** Salesforce Blue, IBM Blue, SAP Blue

### Primary + Functional Secondaries

- Primary for brand, secondaries for status (success/warning/error)
- **Best for:** All — clear semantics
- **Example:** Atlassian (Blue primary, Green/Red/Yellow status)

### Restrained Palette

- Primary + 1 complementary, heavy neutral usage
- **Best for:** Expert — data density, low distraction
- **Example:** Bloomberg (Terminal Orange + Charcoal)

## Typography Patterns

### Heading: Serif / Body: Sans

- **Character:** Expert, Steward (tradition, authority)
- **Pairings:** Georgia + Inter, Merriweather + Source Sans, Charter + IBM Plex Sans

### Heading: Geometric Sans / Body: Humanist Sans

- **Character:** Steward, Partner (modern, structured)
- **Pairings:** Geist + Inter, Circular + Source Sans, DM Sans + DM Sans

### Heading: Variable Grotesque / Body: Variable Grotesque

- **Character:** Partner, modern Expert (flexibility, performance)
- **Pairings:** Inter (all), Geist (all), IBM Plex (all)

## Signature Elements

| Element     | Corporate Pattern                                          |
| ----------- | ---------------------------------------------------------- |
| **Corners** | 4-8px (structured, not playful)                            |
| **Shadows** | Subtle, layered, professional (elevation 1-2 primarily)    |
| **Motion**  | 150-250ms, standard/decelerate (efficient, not delightful) |
| **Focus**   | 2-3px ring, primary color, offset (clear, accessible)      |

## Moments

### Dashboard: "Command Center"

- High data density, clear visual hierarchy
- Persistent navigation, modular widgets
- Color used only for status/alerts

### Empty State: "Guided Start"

- Clear next step, educational illustration
- Professional photography or clean illustration
- Primary CTA prominent

### Error: "Guardrail"

- Non-alarming, actionable, specific
- Inline validation preferred over toasts
- Clear recovery path

### Data Visualization: "Evidence"

- Accessible color palettes (colorblind-safe)
- Direct labeling, minimal legends
- Interactive exploration on demand

## Visual World

| Aspect           | Corporate Treatment                                 |
| ---------------- | --------------------------------------------------- |
| **Materials**    | Matte surfaces, frosted glass, brushed metal, paper |
| **Lighting**     | Even, top-down, minimal drama (office lighting)     |
| **Atmosphere**   | Clean, organized, spacious, calm                    |
| **Composition**  | Grid-based, aligned, generous whitespace, modular   |
| **Photography**  | Real people in work contexts, diverse, authentic    |
| **Illustration** | Minimal, geometric, diagrammatic, not decorative    |

## Differentiation Strategies

### Within Category (e.g., CRM)

- **Salesforce:** Blue authority, cloud metaphor, "Customer 360"
- **HubSpot:** Orange warmth, flywheel metaphor, inbound methodology
- **Pipedrive:** Green growth, pipeline visualization, sales-focused

### Cross-Category (e.g., Fintech vs Health Tech)

- **Fintech:** Blue/Green trust, data density, security cues
- **Health Tech:** Teal/Blue care, human photography, clarity
- **Gov Tech:** Blue/Gray authority, accessibility-first, compliance visible

## Anti-Patterns

| Anti-Pattern               | Why It Fails                      | Correction                   |
| -------------------------- | --------------------------------- | ---------------------------- |
| Consumer-style playfulness | Undermines trust                  | Restrained delight only      |
| Overuse of accent color    | Visual noise, loses meaning       | 10-15% accent max            |
| Decorative illustrations   | Appears unprofessional            | Diagrammatic/functional only |
| Low contrast "modern" look | Accessibility failure, trust loss | WCAG AA minimum              |
| Inconsistent icon styles   | Appears fragmented                | Single icon system           |
| Motion for motion's sake   | Distracts from work               | Functional motion only       |

## Case Study References

| Product        | Archetype | Neutral  | Accent           | Typography             | Key Differentiator              |
| -------------- | --------- | -------- | ---------------- | ---------------------- | ------------------------------- |
| **Salesforce** | Steward   | Graphite | Blue 600         | Custom Sans            | Cloud metaphor, "360"           |
| **Atlassian**  | Partner   | Slate    | Blue 500         | Charter + Inter        | Team-focused, playful restraint |
| **Stripe**     | Expert    | Slate    | Indigo 600       | Custom (Sharp Grotesk) | Developer-first, precision      |
| **Workday**    | Steward   | Graphite | Green 600        | Custom                 | Unified suite, people-centric   |
| **Vercel**     | Expert    | Zinc     | Geometric accent | Geist + Inter          | Developer experience, speed     |
| **Linear**     | Expert    | Slate    | Cyan 500         | Inter + JetBrains Mono | Craft, keyboard-first           |
| **Notion**     | Partner   | Stone    | Yellow 500       | Inter + Serif          | Block-based, minimal            |
| **Figma**      | Partner   | Slate    | Purple 500       | Inter + Custom         | Collaborative, spatial          |

## Token Override Examples

```json
// Corporate Steward (Financial)
{
  "project": { "neutralRamp": "graphite" },
  "color": { "semantic": { "accent": { "primary": { "dark": "{project.accent.primary}", "light": "{project.accent.primary}" }}}}
}
// Accent: #1e40af (Blue 800)

// Corporate Partner (Collaborative)
{
  "project": { "neutralRamp": "stone" },
  "color": { "semantic": { "accent": { "primary": { "dark": "{project.accent.primary}", "light": "{project.accent.primary}" }}}}
}
// Accent: #ca8a04 (Yellow 600)

// Corporate Expert (Data/Technical)
{
  "project": { "neutralRamp": "slate" },
  "color": { "semantic": { "accent": { "primary": { "dark": "{project.accent.primary}", "light": "{project.accent.primary}" }}}}
}
// Accent: #4338ca (Indigo 600)
```
