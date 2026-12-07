# Token Levels and Structure — Standard

**Version:** 1.0.0

## Overview

Three-level token architecture: **Primitive → Semantic → Component**. Strict reference rules enforce separation of concerns.

## Level 1: Primitive Tokens

**Definition:** Raw, indivisible design values. No references to other tokens.

### Characteristics

- Complete scales (10-step colors, full spacing range)
- Format-agnostic canonical values
- No semantic meaning — just values
- Extensible (projects can add custom primitives)
- Versioned independently

### Categories (8)

```
color.primitive.*       # 4 neutral ramps + 10 hue ramps
typography.primitive.*  # fontFamilies, fontWeights, fontSizes, lineHeights, letterSpacings
spacing.primitive.*     # 0-32 scale (4px base)
border.primitive.*      # radius, width
shadow.primitive.*      # elevation, focusRing
motion.primitive.*      # duration, easing
breakpoints.primitive.* # mobile, tablet, desktop, wide
zIndex.primitive.*      # base through toast
```

### Reference Rules

- **NEVER** reference other tokens
- Values stored in CSS-compatible format
- Hex for colors, rem/px for dimensions, numbers for unitless

### File Structure

```
tokens/primitive/
├── color.dtcg.json
├── typography.dtcg.json
├── spacing.dtcg.json
├── border.dtcg.json
├── shadow.dtcg.json
├── motion.dtcg.json
├── breakpoints.dtcg.json
└── zIndex.dtcg.json
```

## Level 2: Semantic Tokens

**Definition:** Meaning/purpose assigned to primitive values. Answer "what is this FOR?"

### Characteristics

- **Always** reference primitive tokens via `{category.primitive.name}` syntax
- Dark/light modes for all colors
- Single purpose per token
- Complete coverage for component needs
- Project-agnostic (system-level)

### Categories (10)

```
color.semantic.*        # background, text, accent, border, status
spacing.semantic.*      # component, layout
border.semantic.*       # radius (component)
shadow.semantic.*       # elevation, focusRing
typography.semantic.*   # fontFamilies, fontWeights, fontSizes, lineHeights, letterSpacings
motion.semantic.*       # duration, easing
breakpoints.semantic.*  # mobile, tablet, desktop, wide
zIndex.semantic.*       # dropdown through toast
maxWidth.semantic.*     # narrow, read, standard, wide
```

### Reference Rules

- **ONLY** reference primitive tokens
- **NEVER** reference other semantic tokens
- **NEVER** reference component tokens
- Dark/light values required for colors

### File Structure

```
tokens/semantic/
├── color.dtcg.json
├── spacing.dtcg.json
├── border.dtcg.json
├── shadow.dtcg.json
├── typography.dtcg.json
├── motion.dtcg.json
├── breakpoints.dtcg.json
├── zIndex.dtcg.json
└── maxWidth.dtcg.json
```

## Level 3: Component Tokens

**Definition:** Component-specific token APIs. Constrained interface for each component.

### Characteristics

- **Only** reference semantic tokens
- Define root, variants, sizes, states, slots
- Generated from art direction + component requirements
- Project-specific (each project has its own component tokens)
- Consumed by platform adapters for component output

### Structure per Component

```json
{
  "component": {
    "button": {
      "root": { /* base styles */ },
      "variants": { "primary": {}, "secondary": {}, ... },
      "sizes": { "xs": {}, "sm": {}, "md": {}, "lg": {}, "xl": {} },
      "states": { "hover": {}, "active": {}, "focus": {}, "disabled": {}, "loading": {} },
      "slots": { "icon": {}, "spinner": {} }
    }
  }
}
```

### Reference Rules

- **ONLY** reference semantic tokens
- **NEVER** reference primitive tokens directly
- **NEVER** reference other component tokens
- Complete variant/size/state coverage

### File Structure

```
tokens/component/
├── button.dtcg.json
├── input.dtcg.json
├── badge.dtcg.json
├── avatar.dtcg.json
├── card.dtcg.json
├── container.dtcg.json
├── grid.dtcg.json
├── stack.dtcg.json
├── modal.dtcg.json
├── toast.dtcg.json
├── navigation.dtcg.json
├── data-table.dtcg.json
├── form-field.dtcg.json
├── select.dtcg.json
├── checkbox.dtcg.json
├── radio.dtcg.json
└── textarea.dtcg.json
```

## Reference Flow

```
Primitive (no refs)
    ↓ referenced by
Semantic (refs primitive only)
    ↓ referenced by
Component (refs semantic only)
    ↓ consumed by
Platform Adapters (CSS, TW3, TW4, JS, JSON, SCSS)
```

## Validation Rules

### Primitive Validation

- [ ] No `$value` contains `{` (no references)
- [ ] All color ramps have 10 steps (50-950)
- [ ] Spacing scale consistent (4px base)
- [ ] All 8 categories present

### Semantic Validation

- [ ] Every `$value` references primitive: `{color.primitive.*.*}`
- [ ] All colors have dark AND light
- [ ] No references to semantic or component
- [ ] All 10 categories present

### Component Validation

- [ ] Every `$value` references semantic: `{color.semantic.*.*}`
- [ ] No references to primitive or component
- [ ] All variants/sizes/states defined
- [ ] Slot tokens included

### Cross-Level Validation

- [ ] All primitive references resolve
- [ ] All semantic references resolve
- [ ] No circular references
- [ ] No orphan tokens (unused primitives/semantics)

## DTCG Format Requirements

### Token Structure

```json
{
  "tokenName": {
    "$value": "{reference.to.primitive}" | "raw-value",
    "$type": "color|dimension|fontFamily|fontWeight|number|duration|cubicBezier|shadow",
    "$description": "Human-readable description"
  }
}
```

### Required $type Values

| Type          | Use For                                          |
| ------------- | ------------------------------------------------ |
| `color`       | All color values                                 |
| `dimension`   | Spacing, sizing, border-radius, font-size        |
| `fontFamily`  | Font family stacks                               |
| `fontWeight`  | Font weights (100-900)                           |
| `number`      | Line heights, letter spacing (unitless), z-index |
| `duration`    | Motion durations                                 |
| `cubicBezier` | Easing curves                                    |
| `shadow`      | Box shadows                                      |

### Group Tokens (Nested)

```json
{
  "color": {
    "semantic": {
      "background": {
        "primary": {
          "dark": { "$value": "{color.primitive.graphite.900}", "$type": "color" },
          "light": { "$value": "{color.primitive.graphite.50}", "$type": "color" }
        }
      }
    }
  }
}
```

## Project Token Override

Projects define `tokens.dtcg.json` with overrides:

```json
{
  "project": {
    "name": "example-saas",
    "neutralRamp": "graphite",
    "accent": {
      "primary": { "$value": "#2563eb", "$type": "color" }
    }
  },
  "color": {
    "semantic": {
      "accent": {
        "primary": {
          "dark": { "$value": "{project.accent.primary}", "$type": "color" },
          "light": { "$value": "{project.accent.primary}", "$type": "color" }
        }
      }
    }
  }
}
```

### Merge Rules

1. Project tokens **override** system semantic tokens
2. Deep merge: project values replace system values at same path
3. Project can add new tokens not in system
4. Project cannot remove system tokens (only override)

## Anti-Patterns

| Anti-Pattern                          | Violation               | Correction                 |
| ------------------------------------- | ----------------------- | -------------------------- |
| Semantic referencing semantic         | Circular/indirect       | Reference primitives only  |
| Component referencing primitive       | Bypasses semantic       | Reference semantic only    |
| Hardcoded values in semantic          | Not maintainable        | Use primitive references   |
| Missing dark/light in colors          | Dark mode broken        | Always provide both        |
| Incomplete variant coverage           | Inconsistent components | Define all variants        |
| Orphan primitives                     | Bloat, confusion        | Remove or use              |
| Token drift (hardcoded in components) | Inconsistency           | Visual QA token compliance |

## Tooling

```bash
# Validate all levels
validate-tokens --level=all --project=example-saas

# Validate specific level
validate-tokens --level=primitive
validate-tokens --level=semantic
validate-tokens --level=component --project=example-saas

# Check references
validate-tokens --check-refs --project=example-saas

# Generate report
validate-tokens --report=token-validation-report.json
```
