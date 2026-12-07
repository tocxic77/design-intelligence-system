# Image Treatment — Reference Guide

## Overview

Image treatment defines **how photographic and illustrative content is processed, styled, and integrated** into the visual system. It ensures consistency across all imagery sources and reinforces character.

## Treatment Dimensions

### 1. Color Treatment

How color is manipulated in imagery.

| Treatment             | Character                 | Implementation                                   |
| --------------------- | ------------------------- | ------------------------------------------------ |
| **Natural**           | Warm, calm, serious       | Minimal adjustment, preserve original color      |
| **Desaturated**       | Precise, structured, calm | -20% to -50% saturation, retain luminance        |
| **Monochrome**        | Precise, serious, bold    | Single hue mapping (duotone), accent color       |
| **Color-graded**      | Bold, playful, fluid      | LUT/color grading, cinematic look                |
| **Accent-tinted**     | Any (subtle)              | 5-15% accent color overlay in shadows/highlights |
| **High-contrast B&W** | Bold, serious, editorial  | Crushed blacks, blown highlights, grain          |

### 2. Texture & Grain

Surface quality applied to imagery.

| Texture           | Character                 | CSS/Implementation                             |
| ----------------- | ------------------------- | ---------------------------------------------- |
| **None (clean)**  | Precise, structured, bold | Sharp, no filter                               |
| **Fine grain**    | Warm, calm, serious       | `filter: url(#grain-fine)` SVG filter          |
| **Film grain**    | Warm, editorial, fluid    | `filter: url(#grain-film)` + slight vignette   |
| **Paper texture** | Warm, playful, calm       | Multiply blend with paper scan                 |
| **Halftone**      | Playful, bold, editorial  | SVG filter or CSS `image-rendering: pixelated` |
| **Noise overlay** | Any (subtle)              | 2-5% opacity noise PNG overlay                 |

### 3. Cropping & Framing

How images are bounded and composed.

| Approach             | Character                 | Rules                               |
| -------------------- | ------------------------- | ----------------------------------- |
| **Full bleed**       | Bold, fluid, editorial    | Edge-to-edge, no border             |
| **Card/container**   | Structured, precise, calm | Consistent aspect ratio, radius     |
| **Asymmetric crop**  | Fluid, bold, playful      | Off-center, dynamic edges           |
| **Circular/organic** | Warm, playful, calm       | `border-radius: 50%` or blob shapes |
| **Polaroid/mount**   | Warm, calm, editorial     | White border, caption space         |
| **Collage/overlap**  | Fluid, playful, editorial | Layered, rotated, masked            |

### 4. Lighting Consistency

Unified lighting direction across all imagery.

| Lighting               | Character                    | Implementation                 |
| ---------------------- | ---------------------------- | ------------------------------ |
| **Top-left (studio)**  | Precise, structured, serious | Consistent shadow direction    |
| **Golden hour (warm)** | Warm, calm, editorial        | Warm highlights, long shadows  |
| **Overcast (flat)**    | Calm, structured, calm       | Minimal shadows, even exposure |
| **Rim/edge light**     | Bold, playful, fluid         | Highlighted edges, separation  |
| **Ambient occlusion**  | Warm, calm, serious          | Subtle contact shadows         |

### 5. Subject Treatment

How people, objects, spaces are portrayed.

| Subject Style         | Character                    | Guidelines                               |
| --------------------- | ---------------------------- | ---------------------------------------- |
| **Candid/natural**    | Warm, calm, playful          | Unposed, environmental, diverse          |
| **Styled/editorial**  | Bold, fluid, editorial       | Composed, intentional, aspirational      |
| **Product-focused**   | Precise, structured, serious | Clean background, consistent angles      |
| **Abstract/metaphor** | Fluid, bold, playful         | Illustrative, conceptual, minimal        |
| **UI/screenshots**    | Precise, structured          | Device frames, consistent browser chrome |

## Treatment by Image Type

### Photography (Unsplash, Pexels, Pixabay)

```
Pipeline:
1. Source selection → Character alignment
2. License verification → Commercial + model release
3. Color treatment → Apply system treatment
4. Texture → Apply system grain
5. Crop → System aspect ratios (4:3, 16:9, 1:1, 3:4)
6. Optimize → WebP/AVIF, responsive widths, LQIP
6. Metadata → Strip EXIF, register attribution
```

### Illustration (unDraw, custom)

```
Pipeline:
1. Style selection → Character alignment
2. License verification → MIT/CC0 preferred
3. Color adaptation → Map to system palette (accent, neutrals)
4. Stroke weight → Match system weight scale
5. Corner radius → Match system radius scale
6. Optimize → SVG optimization (SVGO), PNG fallbacks
7. Register → Component library integration
```

### Data Visualization (Charts, graphs)

```
Rules:
- Colors from semantic token palette only
- Stroke widths from border token scale
- Typography from semantic type scale
- No external color palettes
- Accessible patterns (not color-only)
- Reduced motion: static by default, animate on hover
```

### Iconography (Lucide, Heroicons, custom)

```
Rules:
- Stroke weight: 1.5-2px (consistent)
- Corner radius: Match system `--border-radius-component-sm`
- Visual weight: Balanced across set
- Sizes: 16, 20, 24, 32px (tokenized)
- Format: SVG sprite + individual files
```

## Treatment Pipeline (Automated)

```javascript
// TOOLKIT/image-research/src/pipeline.js
const treatmentPipeline = {
  // 1. Character-based presets
  presets: {
    precise: { saturation: -30, grain: 'none', crop: '4:3', lighting: 'studio' },
    warm: { saturation: 0, grain: 'fine', crop: '3:4', lighting: 'golden' },
    bold: { saturation: +20, grain: 'none', crop: '16:9', lighting: 'rim' },
    calm: { saturation: -15, grain: 'fine', crop: '4:3', lighting: 'overcast' },
    playful: { saturation: +10, grain: 'halftone', crop: '1:1', lighting: 'ambient' },
    serious: { saturation: -20, grain: 'film', crop: '3:2', lighting: 'studio' },
    fluid: { saturation: 0, grain: 'none', crop: 'dynamic', lighting: 'ambient' },
    structured: { saturation: -25, grain: 'none', crop: '4:3', lighting: 'studio' },
  },

  // 2. Aspect ratio tokens (from design tokens)
  aspectRatios: {
    hero: '16:9',
    card: '4:3',
    avatar: '1:1',
    article: '3:4',
    gallery: '4:3',
    thumbnail: '1:1',
  },

  // 3. Responsive widths (from tokens)
  widths: [320, 640, 960, 1280, 1920, 2560],

  // 4. Output formats
  formats: ['avif', 'webp', 'jpg'],

  // 5. Quality per format
  quality: { avif: 50, webp: 75, jpg: 82 },

  // 6. LQIP (Low Quality Image Placeholder)
  lqip: { width: 20, height: 20, blur: 10, format: 'base64' },
};
```

## Character-Specific Treatment Examples

### Precise (SaaS, Analytics)

- **Photos:** Desaturated, clean, 4:3, studio lighting
- **Illustrations:** Geometric, single-weight stroke, accent color only
- **Data viz:** Mono-color + accent, tabular numerals, no decoration
- **Icons:** 1.5px stroke, sharp corners, 24px grid

### Warm (Fintech, Health)

- **Photos:** Natural color, fine grain, 3:4 portrait, golden hour
- **Illustrations:** Hand-drawn feel, variable stroke, warm palette
- **Data viz:** Warm neutrals + coral accent, proportional numerals
- **Icons:** 2px stroke, rounded corners, 20px grid

### Bold (Marketing, Creative)

- **Photos:** High saturation, full bleed, 16:9, rim lighting
- **Illustrations:** Thick stroke, flat color, multi-accent
- **Data viz:** High contrast, large type, animated entrance
- **Icons:** 2.5px stroke, mixed corners, 32px feature size

### Calm (Reading, Meditation)

- **Photos:** Desaturated, fine grain, 4:3, overcast
- **Illustrations:** Minimal line work, ample negative space
- **Data viz:** Monochrome + whisper accent, slow reveal
- **Icons:** 1.5px stroke, rounded, 20px, low contrast

## Anti-Patterns

| Anti-Pattern                | Problem                  | Fix                                              |
| --------------------------- | ------------------------ | ------------------------------------------------ |
| Mixing treatments randomly  | Visual chaos, no system  | One treatment preset per project                 |
| Stock photo aesthetics      | Generic, untrustworthy   | Curate for character, avoid "business handshake" |
| Color-only data viz         | Inaccessible             | Patterns + labels + color                        |
| Inconsistent stroke weights | Unprofessional           | Tokenize stroke weights                          |
| No LQIP/blur                | Layout shift, poor UX    | Mandatory LQIP for all images                    |
| Hotlinking sources          | Broken, slow, no control | Download, optimize, self-host                    |
| Ignoring dark mode          | Images blow out in dark  | Test/adjust for both modes                       |
| No attribution tracking     | Legal risk               | Automated metadata registry                      |

## Image Treatment Validation Checklist

- [ ] Treatment preset defined for project character
- [ ] Color treatment documented with values
- [ ] Texture/grain defined with implementation
- [ ] Aspect ratios tokenized and enforced
- [ ] Lighting direction consistent
- [ ] Subject style guidelines documented
- [ ] Pipeline automated (search → optimize → register)
- [ ] License verification integrated
- [ ] Attribution metadata captured
- [ ] Dark mode tested for all image types
- [ ] LQIP generated for all responsive images
- [ ] SVG icons optimized and sprited
- [ ] Data viz uses only semantic tokens
- [ ] Treatment survives grayscale test
- [ ] Treatment survives reduced-motion test
