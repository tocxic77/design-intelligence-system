# Primitive Tokens — Reference Guide

## Overview

Primitive tokens are the **raw, indivisible design values** — the atomic units of the design system. They have no references to other tokens. All semantic and component tokens ultimately resolve to primitives.

## Primitive Token Categories

### 1. Color Primitives

Raw color values in multiple formats.

#### Neutral Ramps (4 system ramps + custom)

Each ramp: 10 steps (50-950) + 950

**Graphite (Cool, Technical, SaaS Default)**

```json
{
  "color": {
    "primitive": {
      "graphite": {
        "50": { "$value": "#f0f4f8", "$type": "color" },
        "100": { "$value": "#d9e2ec", "$type": "color" },
        "200": { "$value": "#bcccdc", "$type": "color" },
        "300": { "$value": "#9fb3c8", "$type": "color" },
        "400": { "$value": "#829ab1", "$type": "color" },
        "500": { "$value": "#627d98", "$type": "color" },
        "600": { "$value": "#486581", "$type": "color" },
        "700": { "$value": "#334e68", "$type": "color" },
        "800": { "$value": "#243b53", "$type": "color" },
        "900": { "$value": "#102a43", "$type": "color" },
        "950": { "$value": "#0c1e33", "$type": "color" }
      }
    }
  }
}
```

**Warm (Human, Approachable, Fintech/Editorial)**

```json
"warm": {
  "50":  "#f7f4ee", "100": "#efe9e0", "200": "#dfd8c9",
  "300": "#cfc7b2", "400": "#bdb49a", "500": "#ada383",
  "600": "#8d8469", "700": "#6e6650", "800": "#524d3b",
  "900": "#3a3528", "950": "#1f1c16"
}
```

**Neutral (True Gray, Serious, Institutional)**

```json
"neutral": {
  "50":  "#fafafa", "100": "#f5f5f5", "200": "#e5e5e5",
  "300": "#d4d4d4", "400": "#a3a3a3", "500": "#737373",
  "600": "#525252", "700": "#404040", "800": "#262626",
  "900": "#171717", "950": "#0a0a0a"
}
```

**Slate (Dark-Native, Developer Tools)**

```json
"slate": {
  "50":  "#f8fafc", "100": "#f1f5f9", "200": "#e2e8f0",
  "300": "#cbd5e1", "400": "#94a3b8", "500": "#64748b",
  "600": "#475569", "700": "#334155", "800": "#1e293b",
  "900": "#0f172a", "950": "#020617"
}
```

#### Hue Ramps (Semantic Colors)

Each hue: 10 steps for light/dark mode flexibility

```json
"blue":   { "50": "#eff6ff", "100": "#dbeafe", ..., "900": "#1e3a5f", "950": "#172554" },
"indigo": { "50": "#eef2ff", "100": "#e0e7ff", ..., "900": "#312e81", "950": "#1e1b4b" },
"cyan":   { "50": "#ecfeff", "100": "#cffafe", ..., "900": "#164e63", "950": "#083344" },
"emerald":{ "50": "#ecfdf5", "100": "#d1fae5", ..., "900": "#064e3b", "950": "#022c22" },
"green":  { "50": "#f0fdf4", "100": "#dcfce7", ..., "900": "#14532d", "950": "#052e16" },
"amber":  { "50": "#fffbeb", "100": "#fef3c7", ..., "900": "#78350f", "950": "#451a03" },
"orange": { "50": "#fff7ed", "100": "#ffedd5", ..., "900": "#7c2d12", "950": "#431407" },
"red":    { "50": "#fef2f2", "100": "#fee2e2", ..., "900": "#7f1d1d", "950": "#450a0a" },
"rose":   { "50": "#fff1f2", "100": "#ffe4e6", ..., "900": "#881337", "950": "#4c0519" },
"purple": { "50": "#faf5ff", "100": "#f3e8ff", ..., "900": "#581c87", "950": "#3b0764" },
"violet": { "50": "#f5f3ff", "100": "#ede9fe", ..., "900": "#4c1d95", "950": "#2e1065" }
```

### 2. Typography Primitives

#### Font Families

```json
"typography": {
  "primitive": {
    "fontFamilies": {
      "inter": { "$value": "'Inter', system-ui, sans-serif", "$type": "fontFamily" },
      "geist": { "$value": "'Geist', 'Inter', system-ui, sans-serif", "$type": "fontFamily" },
      "instrumentSans": { "$value": "'Instrument Sans', system-ui, sans-serif", "$type": "fontFamily" },
      "instrumentSerif": { "$value": "'Instrument Serif', Georgia, serif", "$type": "fontFamily" },
      "jetbrainsMono": { "$value": "'JetBrains Mono', 'Fira Code', ui-monospace, monospace", "$type": "fontFamily" },
      "ibmPlexSans": { "$value": "'IBM Plex Sans', system-ui, sans-serif", "$type": "fontFamily" },
      "ibmPlexMono": { "$value": "'IBM Plex Mono', 'JetBrains Mono', ui-monospace, monospace", "$type": "fontFamily" },
      "dmSans": { "$value": "'DM Sans', system-ui, sans-serif", "$type": "fontFamily" },
      "figtree": { "$value": "'Figtree', system-ui, sans-serif", "$type": "fontFamily" },
      "outfit": { "$value": "'Outfit', system-ui, sans-serif", "$type": "fontFamily" },
      "manrope": { "$value": "'Manrope', system-ui, sans-serif", "$type": "fontFamily" },
      "nunito": { "$value": "'Nunito', system-ui, sans-serif", "$type": "fontFamily" },
      "quicksand": { "$value": "'Quicksand', system-ui, sans-serif", "$type": "fontFamily" },
      "publicSans": { "$value": "'Public Sans', system-ui, sans-serif", "$type": "fontFamily" },
      "sourceSansPro": { "$value": "'Source Sans Pro', system-ui, sans-serif", "$type": "fontFamily" },
      "sourceCodePro": { "$value": "'Source Code Pro', ui-monospace, monospace", "$type": "fontFamily" }
    }
  }
}
```

#### Font Weights

```json
"fontWeights": {
  "thin":      { "$value": 100, "$type": "fontWeight" },
  "extralight":{ "$value": 200, "$type": "fontWeight" },
  "light":     { "$value": 300, "$type": "fontWeight" },
  "normal":    { "$value": 400, "$type": "fontWeight" },
  "medium":    { "$value": 500, "$type": "fontWeight" },
  "semibold":  { "$value": 600, "$type": "fontWeight" },
  "bold":      { "$value": 700, "$type": "fontWeight" },
  "extrabold": { "$value": 800, "$type": "fontWeight" },
  "black":     { "$value": 900, "$type": "fontWeight" }
}
```

#### Font Sizes (Base 16px, modular scale steps)

```json
"fontSizes": {
  "0":   { "$value": "0.625rem", "$type": "dimension" },  // 10px
  "1":   { "$value": "0.75rem",  "$type": "dimension" },  // 12px
  "2":   { "$value": "0.875rem", "$type": "dimension" },  // 14px
  "3":   { "$value": "1rem",     "$type": "dimension" },  // 16px
  "4":   { "$value": "1.125rem", "$type": "dimension" },  // 18px
  "5":   { "$value": "1.25rem",  "$type": "dimension" },  // 20px
  "6":   { "$value": "1.5rem",   "$type": "dimension" },  // 24px
  "7":   { "$value": "1.875rem", "$type": "dimension" },  // 30px
  "8":   { "$value": "2.25rem",  "$type": "dimension" },  // 36px
  "9":   { "$value": "3rem",     "$type": "dimension" },  // 48px
  "10":  { "$value": "3.75rem",  "$type": "dimension" },  // 60px
  "11":  { "$value": "4.5rem",   "$type": "dimension" },  // 72px
  "12":  { "$value": "6rem",     "$type": "dimension" }   // 96px
}
```

#### Line Heights

```json
"lineHeights": {
  "none":     { "$value": 1, "$type": "number" },
  "tight":    { "$value": 1.1, "$type": "number" },
  "snug":     { "$value": 1.375, "$type": "number" },
  "normal":   { "$value": 1.5, "$type": "number" },
  "relaxed":  { "$value": 1.625, "$type": "number" },
  "loose":    { "$value": 2, "$type": "number" }
}
```

#### Letter Spacings

```json
"letterSpacings": {
  "tighter": { "$value": "-0.05em", "$type": "dimension" },
  "tight":   { "$value": "-0.025em", "$type": "dimension" },
  "normal":  { "$value": "0", "$type": "dimension" },
  "wide":    { "$value": "0.025em", "$type": "dimension" },
  "wider":   { "$value": "0.05em", "$type": "dimension" },
  "widest":  { "$value": "0.1em", "$type": "dimension" }
}
```

### 3. Spacing Primitives

Base unit: 4px (0.25rem). Scale: 0-24

```json
"spacing": {
  "primitive": {
    "0":   { "$value": "0", "$type": "dimension" },
    "1":   { "$value": "0.25rem", "$type": "dimension" },  // 4px
    "2":   { "$value": "0.5rem",  "$type": "dimension" },  // 8px
    "3":   { "$value": "0.75rem", "$type": "dimension" },  // 12px
    "4":   { "$value": "1rem",    "$type": "dimension" },  // 16px
    "5":   { "$value": "1.25rem", "$type": "dimension" },  // 20px
    "6":   { "$value": "1.5rem",  "$type": "dimension" },  // 24px
    "7":   { "$value": "1.75rem", "$type": "dimension" },  // 28px
    "8":   { "$value": "2rem",    "$type": "dimension" },  // 32px
    "9":   { "$value": "2.25rem", "$type": "dimension" },  // 36px
    "10":  { "$value": "2.5rem",  "$type": "dimension" },  // 40px
    "11":  { "$value": "2.75rem", "$type": "dimension" },  // 44px
    "12":  { "$value": "3rem",    "$type": "dimension" },  // 48px
    "14":  { "$value": "3.5rem",  "$type": "dimension" },  // 56px
    "16":  { "$value": "4rem",    "$type": "dimension" },  // 64px
    "20":  { "$value": "5rem",    "$type": "dimension" },  // 80px
    "24":  { "$value": "6rem",    "$type": "dimension" },  // 96px
    "28":  { "$value": "7rem",    "$type": "dimension" },  // 112px
    "32":  { "$value": "8rem",    "$type": "dimension" }   // 128px
  }
}
```

### 4. Border Primitives

#### Radius

```json
"border": {
  "primitive": {
    "radius": {
      "none":  { "$value": "0", "$type": "dimension" },
      "1":     { "$value": "0.125rem", "$type": "dimension" }, // 2px
      "2":     { "$value": "0.25rem",  "$type": "dimension" }, // 4px
      "3":     { "$value": "0.375rem", "$type": "dimension" }, // 6px
      "4":     { "$value": "0.5rem",   "$type": "dimension" }, // 8px
      "5":     { "$value": "0.625rem", "$type": "dimension" }, // 10px
      "6":     { "$value": "0.75rem",  "$type": "dimension" }, // 12px
      "7":     { "$value": "0.875rem", "$type": "dimension" }, // 14px
      "8":     { "$value": "1rem",     "$type": "dimension" }, // 16px
      "full":  { "$value": "9999px",   "$type": "dimension" }
    }
  }
}
```

#### Width

```json
"width": {
  "0":     { "$value": "0", "$type": "dimension" },
  "1":     { "$value": "1px", "$type": "dimension" },
  "2":     { "$value": "2px", "$type": "dimension" },
  "4":     { "$value": "4px", "$type": "dimension" },
  "8":     { "$value": "8px", "$type": "dimension" }
}
```

### 5. Shadow Primitives

#### Elevation (4 levels)

```json
"shadow": {
  "primitive": {
    "elevation": {
      "1": { "$value": "0 1px 2px 0 rgb(0 0 0 / 0.05)", "$type": "shadow" },
      "2": { "$value": "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)", "$type": "shadow" },
      "3": { "$value": "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)", "$type": "shadow" },
      "4": { "$value": "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)", "$type": "shadow" }
    }
  }
}
```

#### Focus Ring

```json
"focusRing": {
  "$value": "0 0 0 3px rgb(37 99 235 / 0.4)",
  "$type": "shadow"
}
```

### 6. Motion Primitives

#### Duration

```json
"motion": {
  "primitive": {
    "duration": {
      "0":   { "$value": "0ms", "$type": "duration" },
      "1":   { "$value": "100ms", "$type": "duration" },
      "2":   { "$value": "200ms", "$type": "duration" },
      "3":   { "$value": "300ms", "$type": "duration" },
      "4":   { "$value": "400ms", "$type": "duration" },
      "5":   { "$value": "500ms", "$type": "duration" },
      "6":   { "$value": "700ms", "$type": "duration" },
      "7":   { "$value": "1000ms", "$type": "duration" }
    }
  }
}
```

#### Easing

```json
"easing": {
  "linear":       { "$value": "linear", "$type": "cubicBezier" },
  "standard":     { "$value": "cubic-bezier(0.22, 1, 0.36, 1)", "$type": "cubicBezier" },
  "decelerate":   { "$value": "cubic-bezier(0, 0, 0.2, 1)", "$type": "cubicBezier" },
  "accelerate":   { "$value": "cubic-bezier(0.4, 0, 1, 1)", "$type": "cubicBezier" },
  "spring":       { "$value": "cubic-bezier(0.34, 1.56, 0.64, 1)", "$type": "cubicBezier" },
  "bounce":       { "$value": "cubic-bezier(0.68, -0.55, 0.265, 1.55)", "$type": "cubicBezier" }
}
```

### 7. Breakpoint Primitives

```json
"breakpoints": {
  "primitive": {
    "mobile":  { "$value": "640px",  "$type": "dimension" },
    "tablet":  { "$value": "1024px", "$type": "dimension" },
    "desktop": { "$value": "1280px", "$type": "dimension" },
    "wide":    { "$value": "1536px", "$type": "dimension" }
  }
}
```

### 8. Z-Index Primitives

```json
"zIndex": {
  "primitive": {
    "base":         { "$value": 0, "$type": "number" },
    "dropdown":     { "$value": 100, "$type": "number" },
    "sticky":       { "$value": 200, "$type": "number" },
    "modalBackdrop": { "$value": 300, "$type": "number" },
    "modal":        { "$value": 400, "$type": "number" },
    "popover":      { "$value": 500, "$type": "number" },
    "tooltip":      { "$value": 600, "$type": "number" },
    "toast":        { "$value": 700, "$type": "number" }
  }
}
```

## Primitive Token Rules

1. **No references** — Primitives never reference other tokens
2. **Complete scales** — Each category provides full range
3. **Format agnostic** — Values stored in canonical format (CSS-compatible)
4. **Extensible** — Projects can add custom primitives
5. **Versioned** — Changes to primitives = major version

## File Structure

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
