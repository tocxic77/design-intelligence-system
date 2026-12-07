# Source Evaluation — Reference Guide

## Overview

Image research evaluates **6 free image sources** for licensing, quality, relevance, and technical suitability. Every asset must pass verification before use.

## 6 Approved Free Sources

### 1. Unsplash (unsplash.com)

| Aspect          | Details                                                     |
| --------------- | ----------------------------------------------------------- |
| **License**     | Unsplash License (free commercial, no attribution required) |
| **API**         | Yes (50 req/hour free)                                      |
| **Quality**     | High (professional photography)                             |
| **Categories**  | Broad (nature, tech, people, architecture)                  |
| **Search**      | Keywords, collections, colors, orientation                  |
| **Attribution** | Appreciated but not required                                |
| **Hotlinking**  | Allowed via API URLs                                        |
| **Best For**    | Hero images, backgrounds, editorial photography             |

### 2. Pexels (pexels.com)

| Aspect          | Details                                                   |
| --------------- | --------------------------------------------------------- |
| **License**     | Pexels License (free commercial, no attribution required) |
| **API**         | Yes (200 req/hour free)                                   |
| **Quality**     | High (curated community)                                  |
| **Categories**  | Broad, strong in lifestyle/business                       |
| **Search**      | Keywords, colors, orientation, size                       |
| **Attribution** | Appreciated but not required                              |
| **Hotlinking**  | Allowed via API URLs                                      |
| **Best For**    | Business, lifestyle, team photos                          |

### 3. Pixabay (pixabay.com)

| Aspect          | Details                                                    |
| --------------- | ---------------------------------------------------------- |
| **License**     | Pixabay License (free commercial, no attribution required) |
| **API**         | Yes (no rate limit published)                              |
| **Quality**     | Variable (community uploads)                               |
| **Categories**  | Very broad (illustrations, vectors, video)                 |
| **Search**      | Keywords, category, colors, orientation, type              |
| **Attribution** | Not required                                               |
| **Hotlinking**  | Allowed                                                    |
| **Best For**    | Illustrations, vectors, icons, diverse styles              |

### 4. Openverse (openverse.org) — Creative Commons

| Aspect          | Details                                        |
| --------------- | ---------------------------------------------- |
| **License**     | CC0, CC BY, CC BY-SA (varies per asset)        |
| **API**         | Yes (open, no key required)                    |
| **Quality**     | Variable (museums, archives, creators)         |
| **Categories**  | Cultural, historical, scientific, artistic     |
| **Search**      | Keywords, license filter, source, aspect ratio |
| **Attribution** | **Required for CC BY/CC BY-SA**                |
| **Hotlinking**  | Varies by provider                             |
| **Best For**    | Unique, archival, cultural, scientific imagery |

### 5. Wikimedia Commons (commons.wikimedia.org)

| Aspect          | Details                                               |
| --------------- | ----------------------------------------------------- |
| **License**     | CC0, CC BY, CC BY-SA, GFDL, Public Domain             |
| **API**         | Yes (MediaWiki API)                                   |
| **Quality**     | High (curated, educational)                           |
| **Categories**  | Encyclopedic (diagrams, maps, scientific, historical) |
| **Search**      | Categories, keywords, license, quality                |
| **Attribution** | **Required for most licenses**                        |
| **Hotlinking**  | Allowed (with attribution)                            |
| **Best For**    | Diagrams, maps, technical illustrations, educational  |

### 6. GitHub / Code-hosted (raw.githubusercontent.com, etc.)

| Aspect          | Details                                                 |
| --------------- | ------------------------------------------------------- |
| **License**     | Per repository (MIT, Apache, CC0, custom)               |
| **API**         | GitHub API                                              |
| **Quality**     | Project-specific                                        |
| **Categories**  | Illustrations, diagrams, UI kits, icons                 |
| **Search**      | Repository search, topic tags                           |
| **Attribution** | Per license                                             |
| **Hotlinking**  | Allowed via raw URLs                                    |
| **Best For**    | Open-source illustrations, diagram libraries, icon sets |

## License Verification Matrix

| License      | Commercial Use | Attribution Required | Modification | Share Alike | Risk Level               |
| ------------ | -------------- | -------------------- | ------------ | ----------- | ------------------------ |
| **Unsplash** | ✅             | ❌                   | ✅           | ❌          | Low                      |
| **Pexels**   | ✅             | ❌                   | ✅           | ❌          | Low                      |
| **Pixabay**  | ✅             | ❌                   | ✅           | ❌          | Low                      |
| **CC0**      | ✅             | ❌                   | ✅           | ❌          | Low                      |
| **CC BY**    | ✅             | ✅                   | ✅           | ❌          | Medium                   |
| **CC BY-SA** | ✅             | ✅                   | ✅           | ✅          | Medium                   |
| **CC BY-NC** | ❌             | ✅                   | ✅           | ❌          | **HIGH** (no commercial) |
| **CC BY-ND** | ✅             | ✅                   | ❌           | ❌          | Medium                   |
| **GPL**      | ✅             | ✅                   | ✅           | ✅          | High (viral)             |
| **Custom**   | ❓             | ❓                   | ❓           | ❓          | **Verify per asset**     |

**Red Flags:**

- ❌ **Non-commercial (NC)** — Cannot use in commercial products
- ❌ **No derivatives (ND)** — Cannot crop, color-correct, compose
- ❌ **Viral copyleft (GPL, CC BY-SA)** — May require open-sourcing derivatives
- ❌ **No license stated** — Assume all rights reserved
- ❌ **Trademarked content** — Logos, recognizable brands, people (model release)

## Quality Evaluation Criteria

### Technical Quality

| Criterion       | Minimum          | Preferred         |
| --------------- | ---------------- | ----------------- |
| **Resolution**  | 1920px wide      | 3000px+ for hero  |
| **Format**      | JPEG/PNG         | WebP/AVIF source  |
| **Color Space** | sRGB             | sRGB              |
| **Compression** | <10% artifacts   | Visually lossless |
| **Sharpness**   | In-focus subject | Tack sharp        |

### Composition Quality

| Criterion          | Evaluation                   |
| ------------------ | ---------------------------- |
| **Rule of Thirds** | Subject positioned well      |
| **Negative Space** | Room for text overlay        |
| **Color Harmony**  | Matches project palette      |
| **Depth of Field** | Appropriate for context      |
| **Lighting**       | Consistent with visual world |

### Relevance Scoring (1-5)

| Score | Criteria                                    |
| ----- | ------------------------------------------- |
| 5     | Perfect match for moment, metaphor, palette |
| 4     | Strong match, minor adjustments needed      |
| 3     | Acceptable, requires significant editing    |
| 2     | Weak match, major editing required          |
| 1     | Mismatch, do not use                        |

## Search Strategy

### Keyword Formulation

```
[Subject] + [Style] + [Mood] + [Technical]
```

Examples:

- `"minimal desk setup" + "clean" + "calm" + "horizontal"`
- `"data visualization" + "isometric" + "futuristic" + "4k"`
- `"team collaboration" + "documentary" + "warm" + "natural light"`

### Filter Combination

```
Source: Unsplash
Orientation: Landscape
Color: Project accent hue
Min Width: 2400px
License: Free commercial
```

### Batch Search

Search 20-30 candidates per need, score all, select top 3.

## Asset Metadata Schema

```json
{
  "id": "img_abc123",
  "source": "unsplash",
  "sourceUrl": "https://unsplash.com/photos/abc123",
  "downloadUrl": "https://images.unsplash.com/photo-abc123?w=2400&q=80",
  "license": "Unsplash License",
  "licenseUrl": "https://unsplash.com/license",
  "attribution": {
    "required": false,
    "text": "Photo by John Doe on Unsplash",
    "url": "https://unsplash.com/@johndoe"
  },
  "creator": {
    "name": "John Doe",
    "profileUrl": "https://unsplash.com/@johndoe"
  },
  "technical": {
    "width": 4000,
    "height": 2667,
    "format": "jpeg",
    "sizeBytes": 2400000,
    "colorSpace": "sRGB"
  },
  "search": {
    "query": "minimal desk setup calm horizontal",
    "page": 1,
    "position": 3
  },
  "evaluation": {
    "relevanceScore": 5,
    "qualityScore": 4,
    "licenseRisk": "low",
    "notes": "Perfect for hero moment, ample negative space for headline"
  },
  "usage": {
    "project": "example-saas",
    "moment": "hero-dashboard",
    "variant": "desktop",
    "selectedAt": "2024-01-15T10:30:00Z"
  }
}
```

## Download & Optimization Pipeline

```bash
# 1. Download original
wget -O "assets/raw/img_abc123.jpg" "https://images.unsplash.com/photo-abc123?w=4000&q=100"

# 2. Verify integrity
file assets/raw/img_abc123.jpg
# JPEG image data, JFIF standard 1.01, resolution 4000x2667

# 3. Optimize for web (multiple formats/sizes)
# WebP
cwebp -q 80 -mt assets/raw/img_abc123.jpg -o assets/optimized/img_abc123-1920.webp
cwebp -q 80 -mt -resize 1920 0 assets/raw/img_abc123.jpg -o assets/optimized/img_abc123-1920.webp
cwebp -q 80 -mt -resize 1024 0 assets/raw/img_abc123.jpg -o assets/optimized/img_abc123-1024.webp
cwebp -q 80 -mt -resize 640 0 assets/raw/img_abc123.jpg -o assets/optimized/img_abc123-640.webp

# AVIF
avifenc --quality 50 --speed 6 assets/raw/img_abc123.jpg assets/optimized/img_abc123-1920.avif

# JPEG fallback
cjpeg -quality 80 -optimize -progressive -outfile assets/optimized/img_abc123-1920.jpg assets/raw/img_abc123.jpg

# 4. Generate metadata
cat > assets/metadata/img_abc123.json << 'EOF'
{ ... metadata schema ... }
EOF

# 5. Update ATTRIBUTIONS.md
echo "- img_abc123: Photo by John Doe on Unsplash (https://unsplash.com/photos/abc123)" >> ATTRIBUTIONS.md
```

## Attribution Management

### ATTRIBUTIONS.md Format

```markdown
# Image Attributions

## Project: example-saas

### Hero Images

- **hero-dashboard-desktop**: Photo by John Doe on Unsplash (https://unsplash.com/photos/abc123)
- **hero-dashboard-mobile**: Photo by Jane Smith on Pexels (https://pexels.com/photo/456789)

### Illustrations

- **empty-state-onboarding**: Illustration by Pixabay User (https://pixabay.com/illustrations/xyz789)
- **error-state**: Vector by OpenClipart (https://openverse.org/image/abc)

### Diagrams

- **architecture-diagram**: By Wikimedia Contributors, CC BY-SA 4.0 (https://commons.wikimedia.org/wiki/File:Architecture.svg)

---

_Generated: 2024-01-15_
_All licenses verified for commercial use._
```

### LICENSES.md Format

```markdown
# License Summary

| Asset                  | Source    | License          | Commercial | Attribution | ShareAlike |
| ---------------------- | --------- | ---------------- | ---------- | ----------- | ---------- |
| hero-dashboard-desktop | Unsplash  | Unsplash License | ✅         | ❌          | ❌         |
| empty-state-onboarding | Pixabay   | Pixabay License  | ✅         | ❌          | ❌         |
| architecture-diagram   | Wikimedia | CC BY-SA 4.0     | ✅         | ✅          | ✅         |

**No NC (Non-Commercial) licenses used.**
**No ND (No Derivatives) licenses used.**
**Viral licenses (CC BY-SA): 1 asset - derivatives must share same license.**
```

## Anti-Patterns

| Anti-Pattern                  | Risk                           | Correction                        |
| ----------------------------- | ------------------------------ | --------------------------------- |
| Using Google Images           | Copyright infringement         | Use approved sources only         |
| Skipping license check        | Legal liability                | Verify every asset                |
| Hotlinking without permission | Bandwidth theft, broken images | Download and self-host            |
| No attribution tracking       | Compliance failure             | ATTRIBUTIONS.md + LICENSES.md     |
| Using NC-licensed images      | Cannot ship commercially       | Filter out NC licenses            |
| No optimization               | Poor performance               | Always optimize (WebP/AVIF)       |
| Single format                 | Browser compatibility          | Multi-format (WebP, AVIF, JPEG)   |
| No responsive sizes           | CLS, bandwidth waste           | Multiple widths (640, 1024, 1920) |
