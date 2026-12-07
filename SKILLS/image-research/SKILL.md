---
name: 'image-research'
displayName: 'Image Research'
version: '1.0.0'
description: 'Free image sourcing from 6 approved sources with license verification, optimization pipeline (WebP/AVIF/JPEG), attribution tracking, and manifest generation'
category: 'toolkit'
tags:
  - 'image-sourcing'
  - 'license-verification'
  - 'image-optimization'
  - 'webp'
  - 'avif'
  - 'attribution'
author: 'Design Intelligence System'
license: 'MIT'
repository: 'https://github.com/design-intelligence-system/design-intelligence-system'
systemVersion: '1.0.0'
entryPoints:
  cli: 'bin/image-research.js'
  api: 'src/index.js'
  workflow: 'workflows/source-assets.yaml'
configSchema:
  type: 'object'
  properties:
    project:
      type: 'string'
      description: 'Project system name (e.g., example-fintech)'
    outputDir:
      type: 'string'
      description: 'Output directory for generated artifacts'
  required: ['project']
capabilities:
  - 'search:images'
  - 'verify:license'
  - 'optimize:assets'
  - 'generate:manifest'
  - 'track:attribution'
outputs:
  - 'assets/metadata/{id}.json'
  - 'assets/optimized/*.webp'
  - 'assets/optimized/*.avif'
  - 'assets/optimized/*.jpg'
  - 'manifest.json'
  - 'ATTRIBUTIONS.md'
  - 'LICENSES.md'
inputs:
  - 'direction.md (moments with image queries)'
  - 'art direction (visual world keywords)'
examples:
  - description: 'Search and evaluate for project moments'
    command: 'image-research search --project=example-fintech'
  - description: 'Optimize selected assets'
    command: 'image-research optimize --project=example-fintech'
  - description: 'Generate attributions'
    command: 'image-research attributions --project=example-fintech'
  - description: 'Verify license compliance'
    command: 'image-research verify --project=example-fintech'
references:
  - 'SKILLS/image-research/references/source-evaluation.md'
  - 'SKILLS/image-research/references/optimization-pipeline.md'
changelog:
  - version: '1.0.0'
    date: '2026-12-04'
    changes: ['Initial release']
---

# Image Research Skill

Sources, evaluates, and optimizes **free images** from 6 approved sources. Full license verification, multi-format optimization, and attribution tracking.

## 6 Approved Sources (`source-evaluation.md`)

| Source                | License                     | Commercial | Attribution | Best For                    |
| --------------------- | --------------------------- | ---------- | ----------- | --------------------------- |
| **Unsplash**          | Unsplash License            | ✅         | ❌          | Hero, editorial photography |
| **Pexels**            | Pexels License              | ✅         | ❌          | Business, lifestyle         |
| **Pixabay**           | Pixabay License             | ✅         | ❌          | Illustrations, vectors      |
| **Openverse**         | CC0, CC BY, CC BY-SA        | ✅*        | ✅*         | Cultural, archival          |
| **Wikimedia Commons** | CC0, CC BY, CC BY-SA, PD    | ✅*        | ✅*         | Diagrams, educational       |
| **GitHub**            | Per repo (MIT, Apache, CC0) | ✅*        | ✅*         | Open-source illustrations   |

*License-dependent — verified per asset

## License Verification Matrix

- ✅ **Approved:** Unsplash, Pexels, Pixabay, CC0
- ⚠️ **Approved with Attribution:** CC BY, CC BY-SA
- ❌ **Rejected:** CC BY-NC (non-commercial), CC BY-ND (no derivatives), GPL (viral), Custom/unverified

## Optimization Pipeline (`optimization-pipeline.md`)

```
Source → sRGB normalize → Responsive resize (640, 1024, 1920, 2560)
  → Multi-format encode (WebP q80, AVIF q50, JPEG q80)
  → Metadata injection (EXIF/XMP attribution)
  → manifest.json (srcset) + ATTRIBUTIONS.md + LICENSES.md
```

### Formats & Settings

- **WebP (primary):** q80, sharp_yuv, metadata preserved
- **AVIF (modern):** q50, speed 6, yuv 420
- **JPEG (fallback):** q80, optimized, progressive
- **SVG:** svgo optimized (no rasterization)

### Breakpoints

- 640px (mobile large)
- 1024px (tablet/desktop small)
- 1920px (desktop standard)
- 2560px (desktop large/2K)

## Workflows

### Source & Evaluate Assets (`source-assets.yaml`)

Searches and selects images for signature moments.

1. **Query Formulation** - Enhance moment queries with visual world keywords
2. **Multi-Source Search** - Search all 6 sources with filters
3. **License Verification** - Check against matrix, reject NC/ND/viral
4. **Quality & Relevance Scoring** - Composite score (relevance 2× + quality + technical + uniqueness)
5. **Asset Selection** - Primary + alternates with rationale
6. **Metadata Registration** - Create metadata.json per asset

### Optimize Assets (`optimize-assets.yaml`)

Transforms selected assets to production-ready deliverables.

1. **Environment Validation** - Verify all tools (cwebp, avifenc, cjpeg, exiftool, convert, svgo)
2. **Source Integrity Check** - Verify files, dimensions, color space
3. **Color Profile Normalization** - Convert to sRGB, strip metadata
4. **Responsive Multi-Format Encoding** - All formats at all breakpoints
5. **Metadata Injection** - EXIF/XMP with attribution
6. **Manifest Generation** - manifest.json with srcset entries
7. **Attribution & License Documentation** - Update ATTRIBUTIONS.md, LICENSES.md
8. **Quality Validation** - File sizes, dimensions, color space, visual spot-check

## CLI Usage

```bash
# Search and evaluate for project moments
image-research search --project=my-project

# Optimize selected assets
image-research optimize --project=my-project

# Generate attributions
image-research attributions --project=my-project

# Verify license compliance
image-research verify --project=my-project
```

## API Usage

```javascript
import {
  verifyLicense,
  calculateRelevanceScore,
  generateAssetMetadata,
  buildManifest,
} from 'image-research';

const license = verifyLicense('CC BY-SA 4.0'); // { status: 'approved', attributionRequired: true, shareAlike: true }
const score = calculateRelevanceScore({ relevance: 5, quality: 4, technical: 5, uniqueness: 4 });
const metadata = generateAssetMetadata(asset, evaluation, 'my-project');
const manifest = buildManifest(assets);
```

## Output: Asset Metadata (`assets/metadata/{id}.json`)

```json
{
  "id": "hero-dashboard",
  "source": "unsplash",
  "sourceUrl": "https://unsplash.com/photos/abc123",
  "downloadUrl": "https://images.unsplash.com/photo-abc123?w=4000&q=100",
  "license": "Unsplash License",
  "attribution": {
    "required": false,
    "text": "Photo by John Doe on Unsplash",
    "url": "https://unsplash.com/@johndoe"
  },
  "technical": { "width": 4000, "height": 2667, "format": "jpeg", "colorSpace": "sRGB" },
  "evaluation": {
    "relevanceScore": 5,
    "qualityScore": 4,
    "compositeScore": 4.5,
    "licenseRisk": "low"
  },
  "usage": {
    "project": "my-project",
    "moment": "hero-dashboard",
    "selectedAt": "2024-01-15T10:30:00Z"
  }
}
```

## Output: manifest.json

```json
{
  "version": "1.0",
  "generated": "2024-01-15T10:30:00Z",
  "images": {
    "hero-dashboard": {
      "webp": "/assets/optimized/hero-dashboard-640.webp 640w, /assets/optimized/hero-dashboard-1024.webp 1024w, ...",
      "avif": "/assets/optimized/hero-dashboard-640.avif 640w, ...",
      "jpeg": "/assets/optimized/hero-dashboard-640.jpg 640w, ...",
      "alt": "Clean minimal desk setup",
      "license": "Unsplash License",
      "attribution": "Photo by John Doe on Unsplash"
    }
  }
}
```

## Acceptance Criteria

- [ ] All moments have ≥1 primary asset selected
- [ ] All selected assets have verified commercial licenses
- [ ] No NC, ND, or viral licenses in selection
- [ ] Attribution recorded for CC BY/CC BY-SA assets
- [ ] Metadata files created for all selected assets
- [ ] Top 3 candidates scored per moment
- [ ] All assets encoded in WebP, AVIF, JPEG at 4+ breakpoints
- [ ] manifest.json valid with complete srcset entries
- [ ] File sizes within limits (Hero <500KB WebP 1920, UI <100KB WebP 1024)
- [ ] Color space sRGB verified
- [ ] Attribution metadata injected in files
- [ ] ATTRIBUTIONS.md and LICENSES.md updated
- [ ] No NC/ND/viral licenses in deliverables
