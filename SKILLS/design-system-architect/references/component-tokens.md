# Component Tokens — Reference Guide

## Overview

Component tokens define the **token API for each component**. They consume semantic tokens and expose a constrained, component-specific interface. This prevents arbitrary token usage and ensures consistency.

## Component Token Structure

Each component token file contains:

- **Root tokens** — Base styles applied to component root
- **Variant tokens** — Per-variant overrides
- **Size tokens** — Per-size overrides
- **State tokens** — Interactive states (hover, focus, active, disabled)
- **Sub-component tokens** — Tokens for child elements

## Button Component Tokens

```json
{
  "component": {
    "button": {
      "root": {
        "display": "inline-flex",
        "alignItems": "center",
        "justifyContent": "center",
        "gap": "{spacing.semantic.component.sm}",
        "fontFamily": "{typography.semantic.fontFamilies.sans}",
        "fontWeight": "{typography.semantic.fontWeights.medium}",
        "borderRadius": "{border.semantic.radius.component.md}",
        "borderWidth": "{border.primitive.width.1}",
        "transition": "background-color {motion.semantic.duration.fast} {motion.semantic.easing.standard}, border-color {motion.semantic.duration.fast} {motion.semantic.easing.standard}, box-shadow {motion.semantic.duration.fast} {motion.semantic.easing.standard}",
        "cursor": "pointer",
        "userSelect": "none"
      },
      "variants": {
        "primary": {
          "backgroundColor": "{color.semantic.accent.primary}",
          "color": "{color.semantic.accent.onPrimary}",
          "borderColor": "{color.semantic.accent.primary}",
          "hover": { "backgroundColor": "{color.semantic.accent.primaryHover}" },
          "active": { "backgroundColor": "{color.semantic.accent.primaryActive}" },
          "focus": { "boxShadow": "{shadow.semantic.focusRing}" }
        },
        "secondary": {
          "backgroundColor": "{color.semantic.background.secondary}",
          "color": "{color.semantic.text.primary}",
          "borderColor": "{color.semantic.border.default}",
          "hover": { "backgroundColor": "{color.semantic.background.tertiary}" },
          "active": { "backgroundColor": "{color.semantic.border.default}" },
          "focus": { "boxShadow": "{shadow.semantic.focusRing}" }
        },
        "ghost": {
          "backgroundColor": "transparent",
          "color": "{color.semantic.text.primary}",
          "borderColor": "transparent",
          "hover": { "backgroundColor": "{color.semantic.background.tertiary}" },
          "active": { "backgroundColor": "{color.semantic.border.default}" },
          "focus": { "boxShadow": "{shadow.semantic.focusRing}" }
        },
        "danger": {
          "backgroundColor": "{color.semantic.status.error}",
          "color": "{color.semantic.text.inverse}",
          "borderColor": "{color.semantic.status.error}",
          "hover": { "backgroundColor": "{color.primitive.red.700}" },
          "active": { "backgroundColor": "{color.primitive.red.800}" },
          "focus": { "boxShadow": "0 0 0 3px {color.primitive.red.500 / 0.4}" }
        }
      },
      "sizes": {
        "xs": {
          "paddingX": "{spacing.semantic.component.xs}",
          "paddingY": "{spacing.semantic.component.xs}",
          "fontSize": "{typography.semantic.fontSizes.body.xs}",
          "gap": "{spacing.semantic.component.xs}"
        },
        "sm": {
          "paddingX": "{spacing.semantic.component.sm}",
          "paddingY": "{spacing.semantic.component.xs}",
          "fontSize": "{typography.semantic.fontSizes.body.sm}",
          "gap": "{spacing.semantic.component.sm}"
        },
        "md": {
          "paddingX": "{spacing.semantic.component.md}",
          "paddingY": "{spacing.semantic.component.sm}",
          "fontSize": "{typography.semantic.fontSizes.body.md}",
          "gap": "{spacing.semantic.component.md}"
        },
        "lg": {
          "paddingX": "{spacing.semantic.component.lg}",
          "paddingY": "{spacing.semantic.component.md}",
          "fontSize": "{typography.semantic.fontSizes.body.lg}",
          "gap": "{spacing.semantic.component.lg}"
        }
      },
      "states": {
        "disabled": {
          "opacity": 0.5,
          "cursor": "not-allowed",
          "pointerEvents": "none"
        },
        "loading": {
          "cursor": "wait"
        }
      },
      "slots": {
        "icon": {
          "width": "1em",
          "height": "1em",
          "flexShrink": 0
        },
        "spinner": {
          "width": "1em",
          "height": "1em",
          "animation": "spin {motion.semantic.duration.normal} linear infinite"
        }
      }
    }
  }
}
```

## Input Component Tokens

```json
{
  "component": {
    "input": {
      "root": {
        "display": "flex",
        "flexDirection": "column",
        "gap": "{spacing.semantic.component.xs}"
      },
      "label": {
        "fontSize": "{typography.semantic.fontSizes.body.sm}",
        "fontWeight": "{typography.semantic.fontWeights.medium}",
        "color": "{color.semantic.text.primary}"
      },
      "input": {
        "width": "100%",
        "paddingX": "{spacing.semantic.component.md}",
        "paddingY": "{spacing.semantic.component.sm}",
        "fontSize": "{typography.semantic.fontSizes.body.md}",
        "fontFamily": "{typography.semantic.fontFamilies.sans}",
        "lineHeight": "{typography.semantic.lineHeights.body.md}",
        "backgroundColor": "{color.semantic.background.primary}",
        "borderWidth": "{border.primitive.width.1}",
        "borderRadius": "{border.semantic.radius.component.md}",
        "color": "{color.semantic.text.primary}",
        "placeholderColor": "{color.semantic.text.muted}",
        "transition": "border-color {motion.semantic.duration.fast} {motion.semantic.easing.standard}, box-shadow {motion.semantic.duration.fast} {motion.semantic.easing.standard}",
        "outline": "none"
      },
      "states": {
        "default": {
          "borderColor": "{color.semantic.border.default}",
          "focus": {
            "borderColor": "{color.semantic.border.focus}",
            "boxShadow": "{shadow.semantic.focusRing}"
          }
        },
        "error": {
          "borderColor": "{color.semantic.border.error}",
          "focus": {
            "borderColor": "{color.semantic.border.error}",
            "boxShadow": "0 0 0 3px {color.primitive.red.500 / 0.4}"
          }
        },
        "success": {
          "borderColor": "{color.semantic.border.success}",
          "focus": {
            "borderColor": "{color.semantic.border.success}",
            "boxShadow": "0 0 0 3px {color.primitive.emerald.500 / 0.4}"
          }
        },
        "disabled": {
          "opacity": 0.5,
          "cursor": "not-allowed",
          "backgroundColor": "{color.semantic.background.tertiary}"
        }
      },
      "slots": {
        "errorMessage": {
          "fontSize": "{typography.semantic.fontSizes.body.sm}",
          "color": "{color.semantic.status.error}"
        },
        "hint": {
          "fontSize": "{typography.semantic.fontSizes.body.sm}",
          "color": "{color.semantic.text.muted}"
        }
      }
    }
  }
}
```

## Card Component Tokens

```json
{
  "component": {
    "card": {
      "root": {
        "borderRadius": "{border.semantic.radius.component.lg}",
        "transition": "box-shadow {motion.semantic.duration.normal} {motion.semantic.easing.standard}"
      },
      "variants": {
        "default": {
          "backgroundColor": "{color.semantic.background.primary}",
          "borderWidth": "{border.primitive.width.1}",
          "borderColor": "{color.semantic.border.default}",
          "boxShadow": "{shadow.semantic.elevation.1}"
        },
        "elevated": {
          "backgroundColor": "{color.semantic.background.primary}",
          "borderWidth": "0",
          "boxShadow": "{shadow.semantic.elevation.3}"
        },
        "outlined": {
          "backgroundColor": "transparent",
          "borderWidth": "{border.primitive.width.2}",
          "borderColor": "{color.semantic.border.default}",
          "boxShadow": "none"
        },
        "filled": {
          "backgroundColor": "{color.semantic.background.secondary}",
          "borderWidth": "0",
          "boxShadow": "none"
        },
        "interactive": {
          "backgroundColor": "{color.semantic.background.primary}",
          "borderWidth": "{border.primitive.width.1}",
          "borderColor": "{color.semantic.border.default}",
          "boxShadow": "{shadow.semantic.elevation.1}",
          "hover": {
            "boxShadow": "{shadow.semantic.elevation.2}"
          },
          "active": {
            "boxShadow": "{shadow.semantic.elevation.1}"
          }
        }
      },
      "paddings": {
        "none": { "padding": "0" },
        "xs": { "padding": "{spacing.semantic.component.xs}" },
        "sm": { "padding": "{spacing.semantic.component.sm}" },
        "md": { "padding": "{spacing.semantic.component.md}" },
        "lg": { "padding": "{spacing.semantic.component.lg}" },
        "xl": { "padding": "{spacing.semantic.component.xl}" }
      }
    }
  }
}
```

## Badge Component Tokens

```json
{
  "component": {
    "badge": {
      "root": {
        "display": "inline-flex",
        "alignItems": "center",
        "fontSize": "{typography.semantic.fontSizes.body.xs}",
        "fontWeight": "{typography.semantic.fontWeights.medium}",
        "lineHeight": "1",
        "borderRadius": "{border.semantic.radius.component.full}",
        "paddingX": "{spacing.semantic.component.sm}",
        "paddingY": "{spacing.semantic.component.xs}"
      },
      "variants": {
        "default": {
          "backgroundColor": "{color.semantic.background.tertiary}",
          "color": "{color.semantic.text.secondary}"
        },
        "primary": {
          "backgroundColor": "{color.semantic.accent.primary}",
          "color": "{color.semantic.accent.onPrimary}"
        },
        "success": {
          "backgroundColor": "{color.primitive.emerald.100}",
          "color": "{color.primitive.emerald.800}"
        },
        "warning": {
          "backgroundColor": "{color.primitive.amber.100}",
          "color": "{color.primitive.amber.800}"
        },
        "error": {
          "backgroundColor": "{color.primitive.red.100}",
          "color": "{color.primitive.red.800}"
        },
        "info": {
          "backgroundColor": "{color.primitive.blue.100}",
          "color": "{color.primitive.blue.800}"
        }
      }
    }
  }
}
```

## Avatar Component Tokens

```json
{
  "component": {
    "avatar": {
      "root": {
        "display": "inline-flex",
        "alignItems": "center",
        "justifyContent": "center",
        "borderRadius": "{border.semantic.radius.component.full}",
        "backgroundColor": "{color.semantic.background.tertiary}",
        "color": "{color.semantic.text.muted}",
        "fontWeight": "{typography.semantic.fontWeights.medium}",
        "overflow": "hidden",
        "flexShrink": 0
      },
      "sizes": {
        "xs": {
          "width": "24px",
          "height": "24px",
          "fontSize": "{typography.semantic.fontSizes.body.xs}"
        },
        "sm": {
          "width": "32px",
          "height": "32px",
          "fontSize": "{typography.semantic.fontSizes.body.sm}"
        },
        "md": {
          "width": "40px",
          "height": "40px",
          "fontSize": "{typography.semantic.fontSizes.body.md}"
        },
        "lg": {
          "width": "48px",
          "height": "48px",
          "fontSize": "{typography.semantic.fontSizes.body.lg}"
        },
        "xl": {
          "width": "64px",
          "height": "64px",
          "fontSize": "{typography.semantic.fontSizes.heading.sm}"
        }
      },
      "slots": {
        "image": {
          "width": "100%",
          "height": "100%",
          "objectFit": "cover"
        },
        "fallback": {
          "fontFamily": "{typography.semantic.fontFamilies.heading}"
        }
      }
    }
  }
}
```

## Container Component Tokens

```json
{
  "component": {
    "container": {
      "root": {
        "marginInline": "auto",
        "paddingInline": "{spacing.semantic.layout.gutter}"
      },
      "sizes": {
        "narrow": { "maxWidth": "{maxWidth.semantic.narrow}" },
        "read": { "maxWidth": "{maxWidth.semantic.read}" },
        "standard": { "maxWidth": "{maxWidth.semantic.standard}" },
        "wide": { "maxWidth": "{maxWidth.semantic.wide}" },
        "full": { "maxWidth": "100%" }
      }
    }
  }
}
```

## Grid Component Tokens

```json
{
  "component": {
    "grid": {
      "root": {
        "display": "grid",
        "gap": "{spacing.semantic.component.md}"
      },
      "variants": {
        "responsive": {
          "gridTemplateColumns": "repeat(1, 1fr)",
          "mediaQueries": {
            "{breakpoints.semantic.tablet}": { "gridTemplateColumns": "repeat(2, 1fr)" },
            "{breakpoints.semantic.desktop}": { "gridTemplateColumns": "repeat(3, 1fr)" },
            "{breakpoints.semantic.wide}": { "gridTemplateColumns": "repeat(4, 1fr)" }
          }
        },
        "fixed": {
          "gridTemplateColumns": "repeat({cols}, 1fr)"
        }
      },
      "gapSizes": {
        "xs": { "gap": "{spacing.semantic.component.xs}" },
        "sm": { "gap": "{spacing.semantic.component.sm}" },
        "md": { "gap": "{spacing.semantic.component.md}" },
        "lg": { "gap": "{spacing.semantic.component.lg}" },
        "xl": { "gap": "{spacing.semantic.component.xl}" },
        "layout": { "gap": "{spacing.semantic.layout.gutter}" }
      }
    }
  }
}
```

## Stack Component Tokens

```json
{
  "component": {
    "stack": {
      "root": {
        "display": "flex"
      },
      "direction": {
        "vertical": { "flexDirection": "column" },
        "horizontal": { "flexDirection": "row" }
      },
      "align": {
        "start": { "alignItems": "flex-start" },
        "center": { "alignItems": "center" },
        "end": { "alignItems": "flex-end" },
        "stretch": { "alignItems": "stretch" },
        "baseline": { "alignItems": "baseline" }
      },
      "gapSizes": {
        "xs": { "gap": "{spacing.semantic.component.xs}" },
        "sm": { "gap": "{spacing.semantic.component.sm}" },
        "md": { "gap": "{spacing.semantic.component.md}" },
        "lg": { "gap": "{spacing.semantic.component.lg}" },
        "xl": { "gap": "{spacing.semantic.component.xl}" }
      }
    }
  }
}
```

## Component Token Rules

1. **Only semantic references** — Never reference primitives directly
2. **Complete variant coverage** — Every component variant defined
3. **State completeness** — default, hover, active, focus, disabled
4. **Size completeness** — xs, sm, md, lg, xl (where applicable)
5. **Slot definitions** — Child element tokens included
6. **No layout in component** — Components don't define their own layout position

## File Structure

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

## Generation from Art Direction

Component tokens are generated from:

1. **Signature elements** (corners, shadows, motion, focus)
2. **Character** (affects variant style)
3. **Signature moments** (affects state transitions)
4. **Art direction workflows** feed into token generation
