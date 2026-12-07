# Semantic Tokens — Reference Guide

## Overview

Semantic tokens give **meaning to primitive values**. They answer "what is this color/spacing/shadow FOR?" rather than "what is its value?". Every semantic token references a primitive token.

## Token Hierarchy

```
Primitive (raw values)
    → Semantic (meaning/purpose)
        → Component (usage/context)
```

## Semantic Color Tokens

### Background

```json
{
  "color": {
    "semantic": {
      "background": {
        "primary": {
          "dark": { "$value": "{color.primitive.graphite.900}", "$type": "color" },
          "light": { "$value": "{color.primitive.graphite.50}", "$type": "color" }
        },
        "secondary": {
          "dark": { "$value": "{color.primitive.graphite.800}", "$type": "color" },
          "light": { "$value": "{color.primitive.graphite.100}", "$type": "color" }
        },
        "tertiary": {
          "dark": { "$value": "{color.primitive.graphite.700}", "$type": "color" },
          "light": { "$value": "{color.primitive.graphite.200}", "$type": "color" }
        },
        "inverse": {
          "dark": { "$value": "{color.primitive.graphite.50}", "$type": "color" },
          "light": { "$value": "{color.primitive.graphite.900}", "$type": "color" }
        },
        "accent": {
          "dark": { "$value": "{project.accent.primary}", "$type": "color" },
          "light": { "$value": "{project.accent.primary}", "$type": "color" }
        }
      }
    }
  }
}
```

### Text

```json
"text": {
  "primary": {
    "dark": { "$value": "{color.primitive.graphite.50}", "$type": "color" },
    "light": { "$value": "{color.primitive.graphite.900}", "$type": "color" }
  },
  "secondary": {
    "dark": { "$value": "{color.primitive.graphite.300}", "$type": "color" },
    "light": { "$value": "{color.primitive.graphite.600}", "$type": "color" }
  },
  "muted": {
    "dark": { "$value": "{color.primitive.graphite.400}", "$type": "color" },
    "light": { "$value": "{color.primitive.graphite.500}", "$type": "color" }
  },
  "inverse": {
    "dark": { "$value": "{color.primitive.graphite.900}", "$type": "color" },
    "light": { "$value": "{color.primitive.graphite.50}", "$type": "color" }
  },
  "link": {
    "dark": { "$value": "{color.primitive.blue.400}", "$type": "color" },
    "light": { "$value": "{color.primitive.blue.600}", "$type": "color" }
  }
}
```

### Accent (from project)

```json
"accent": {
  "primary": {
    "dark": { "$value": "{project.accent.primary}", "$type": "color" },
    "light": { "$value": "{project.accent.primary}", "$type": "color" }
  },
  "onPrimary": {
    "dark": { "$value": "{project.accent.onPrimary}", "$type": "color" },
    "light": { "$value": "{project.accent.onPrimary}", "$type": "color" }
  },
  "primaryHover": {
    "dark": { "$value": "{project.accent.primaryHover}", "$type": "color" },
    "light": { "$value": "{project.accent.primaryHover}", "$type": "color" }
  },
  "primaryActive": {
    "dark": { "$value": "{project.accent.primaryActive}", "$type": "color" },
    "light": { "$value": "{project.accent.primaryActive}", "$type": "color" }
  },
  "secondary": {
    "dark": { "$value": "{project.accent.secondary}", "$type": "color" },
    "light": { "$value": "{project.accent.secondary}", "$type": "color" }
  }
}
```

### Border

```json
"border": {
  "default": {
    "dark": { "$value": "{color.primitive.graphite.700}", "$type": "color" },
    "light": { "$value": "{color.primitive.graphite.200}", "$type": "color" }
  },
  "focus": {
    "dark": { "$value": "{project.accent.primary}", "$type": "color" },
    "light": { "$value": "{project.accent.primary}", "$type": "color" }
  },
  "error": {
    "dark": { "$value": "{color.primitive.red.500}", "$type": "color" },
    "light": { "$value": "{color.primitive.red.600}", "$type": "color" }
  },
  "success": {
    "dark": { "$value": "{color.primitive.emerald.500}", "$type": "color" },
    "light": { "$value": "{color.primitive.emerald.600}", "$type": "color" }
  }
}
```

### Status (Semantic Colors)

```json
"status": {
  "success": {
    "dark": { "$value": "{color.primitive.emerald.500}", "$type": "color" },
    "light": { "$value": "{color.primitive.emerald.600}", "$type": "color" }
  },
  "warning": {
    "dark": { "$value": "{color.primitive.amber.500}", "$type": "color" },
    "light": { "$value": "{color.primitive.amber.600}", "$type": "color" }
  },
  "error": {
    "dark": { "$value": "{color.primitive.red.500}", "$type": "color" },
    "light": { "$value": "{color.primitive.red.600}", "$type": "color" }
  },
  "info": {
    "dark": { "$value": "{color.primitive.blue.500}", "$type": "color" },
    "light": { "$value": "{color.primitive.blue.600}", "$type": "color" }
  }
}
```

## Semantic Spacing Tokens

### Component Spacing (UI element internal)

```json
"spacing": {
  "semantic": {
    "component": {
      "xs": { "$value": "{spacing.primitive.1}", "$type": "dimension" },   // 4px
      "sm": { "$value": "{spacing.primitive.2}", "$type": "dimension" },   // 8px
      "md": { "$value": "{spacing.primitive.4}", "$type": "dimension" },   // 16px
      "lg": { "$value": "{spacing.primitive.6}", "$type": "dimension" },   // 24px
      "xl": { "$value": "{spacing.primitive.8}", "$type": "dimension" }    // 32px
    },
    "layout": {
      "gutter": { "$value": "{spacing.primitive.6}", "$type": "dimension" },    // 24px
      "section": { "$value": "{spacing.primitive.16}", "$type": "dimension" },  // 64px
      "page": { "$value": "{spacing.primitive.24}", "$type": "dimension" }      // 96px
    }
  }
}
```

## Semantic Border Radius Tokens

```json
"border": {
  "semantic": {
    "radius": {
      "component": {
        "sm": { "$value": "{border.primitive.radius.2}", "$type": "dimension" },   // 4px
        "md": { "$value": "{border.primitive.radius.4}", "$type": "dimension" },   // 8px
        "lg": { "$value": "{border.primitive.radius.6}", "$type": "dimension" },   // 12px
        "full": { "$value": "{border.primitive.radius.full}", "$type": "dimension" }
      }
    }
  }
}
```

## Semantic Shadow Tokens

```json
"shadow": {
  "semantic": {
    "elevation": {
      "1": { "$value": "{shadow.primitive.elevation.1}", "$type": "shadow" },
      "2": { "$value": "{shadow.primitive.elevation.2}", "$type": "shadow" },
      "3": { "$value": "{shadow.primitive.elevation.3}", "$type": "shadow" },
      "4": { "$value": "{shadow.primitive.elevation.4}", "$type": "shadow" }
    },
    "focusRing": {
      "$value": "{shadow.primitive.focusRing}",
      "$type": "shadow"
    }
  }
}
```

## Semantic Typography Tokens

```json
"typography": {
  "semantic": {
    "fontFamilies": {
      "sans": { "$value": "{typography.primitive.fontFamilies.inter}", "$type": "fontFamily" },
      "heading": { "$value": "{typography.primitive.fontFamilies.geist}", "$type": "fontFamily" },
      "mono": { "$value": "{typography.primitive.fontFamilies.jetbrainsMono}", "$type": "fontFamily" }
    },
    "fontWeights": {
      "normal": { "$value": "{typography.primitive.fontWeights.normal}", "$type": "fontWeight" },
      "medium": { "$value": "{typography.primitive.fontWeights.medium}", "$type": "fontWeight" },
      "semibold": { "$value": "{typography.primitive.fontWeights.semibold}", "$type": "fontWeight" },
      "bold": { "$value": "{typography.primitive.fontWeights.bold}", "$type": "fontWeight" }
    },
    "fontSizes": {
      "heading": {
        "xl": { "$value": "{typography.primitive.fontSizes.10}", "$type": "dimension" },
        "lg": { "$value": "{typography.primitive.fontSizes.8}", "$type": "dimension" },
        "md": { "$value": "{typography.primitive.fontSizes.6}", "$type": "dimension" },
        "sm": { "$value": "{typography.primitive.fontSizes.5}", "$type": "dimension" }
      },
      "body": {
        "lg": { "$value": "{typography.primitive.fontSizes.5}", "$type": "dimension" },
        "md": { "$value": "{typography.primitive.fontSizes.3}", "$type": "dimension" },
        "sm": { "$value": "{typography.primitive.fontSizes.2}", "$type": "dimension" },
        "xs": { "$value": "{typography.primitive.fontSizes.1}", "$type": "dimension" }
      }
    },
    "lineHeights": {
      "heading": {
        "xl": { "$value": "{typography.primitive.lineHeights.tight}", "$type": "number" },
        "lg": { "$value": "{typography.primitive.lineHeights.tight}", "$type": "number" },
        "md": { "$value": "{typography.primitive.lineHeights.snug}", "$type": "number" },
        "sm": { "$value": "{typography.primitive.lineHeights.snug}", "$type": "number" }
      },
      "body": {
        "lg": { "$value": "{typography.primitive.lineHeights.relaxed}", "$type": "number" },
        "md": { "$value": "{typography.primitive.lineHeights.normal}", "$type": "number" },
        "sm": { "$value": "{typography.primitive.lineHeights.normal}", "$type": "number" },
        "xs": { "$value": "{typography.primitive.lineHeights.normal}", "$type": "number" }
      }
    },
    "letterSpacings": {
      "heading": {
        "xl": { "$value": "{typography.primitive.letterSpacings.tight}", "$type": "dimension" },
        "lg": { "$value": "{typography.primitive.letterSpacings.tight}", "$type": "dimension" },
        "md": { "$value": "{typography.primitive.letterSpacings.normal}", "$type": "dimension" },
        "sm": { "$value": "{typography.primitive.letterSpacings.normal}", "$type": "dimension" }
      },
      "body": {
        "lg": { "$value": "{typography.primitive.letterSpacings.normal}", "$type": "dimension" },
        "md": { "$value": "{typography.primitive.letterSpacings.normal}", "$type": "dimension" },
        "sm": { "$value": "{typography.primitive.letterSpacings.wide}", "$type": "dimension" },
        "xs": { "$value": "{typography.primitive.letterSpacings.wide}", "$type": "dimension" }
      }
    }
  }
}
```

## Semantic Motion Tokens

```json
"motion": {
  "semantic": {
    "duration": {
      "instant": { "$value": "{motion.primitive.duration.0}", "$type": "duration" },
      "fast": { "$value": "{motion.primitive.duration.1}", "$type": "duration" },
      "normal": { "$value": "{motion.primitive.duration.2}", "$type": "duration" },
      "slow": { "$value": "{motion.primitive.duration.4}", "$type": "duration" }
    },
    "easing": {
      "standard": { "$value": "{motion.primitive.easing.standard}", "$type": "cubicBezier" },
      "decelerate": { "$value": "{motion.primitive.easing.decelerate}", "$type": "cubicBezier" },
      "accelerate": { "$value": "{motion.primitive.easing.accelerate}", "$type": "cubicBezier" }
    }
  }
}
```

## Semantic Breakpoint Tokens

```json
"breakpoints": {
  "semantic": {
    "mobile": { "$value": "{breakpoints.primitive.mobile}", "$type": "dimension" },
    "tablet": { "$value": "{breakpoints.primitive.tablet}", "$type": "dimension" },
    "desktop": { "$value": "{breakpoints.primitive.desktop}", "$type": "dimension" },
    "wide": { "$value": "{breakpoints.primitive.wide}", "$type": "dimension" }
  }
}
```

## Semantic Z-Index Tokens

```json
"zIndex": {
  "semantic": {
    "dropdown": { "$value": "{zIndex.primitive.dropdown}", "$type": "number" },
    "sticky": { "$value": "{zIndex.primitive.sticky}", "$type": "number" },
    "modalBackdrop": { "$value": "{zIndex.primitive.modalBackdrop}", "$type": "number" },
    "modal": { "$value": "{zIndex.primitive.modal}", "$type": "number" },
    "popover": { "$value": "{zIndex.primitive.popover}", "$type": "number" },
    "tooltip": { "$value": "{zIndex.primitive.tooltip}", "$type": "number" },
    "toast": { "$value": "{zIndex.primitive.toast}", "$type": "number" }
  }
}
```

## Semantic Max Width Tokens

```json
"maxWidth": {
  "semantic": {
    "narrow": { "$value": "480px", "$type": "dimension" },
    "read": { "$value": "720px", "$type": "dimension" },
    "standard": { "$value": "1024px", "$type": "dimension" },
    "wide": { "$value": "1440px", "$type": "dimension" }
  }
}
```

## Semantic Token Rules

1. **Always reference primitives** — Never hardcode values
2. **Dark/light for colors** — Every color token has both modes
3. **Descriptive names** — `background.primary` not `bg-1`
4. **Single purpose** — One token = one semantic meaning
5. **Complete coverage** — All component needs met at semantic level

## File Structure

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
