# Image Research Protocol — Free Sources Only

**Version:** 1.0.0

## Overview

This protocol defines the **research and assisted download workflow** for graphic assets from free sources. No paid APIs, no automated bulk download, no assumption of freedom based on search results alone.

## Core Principles

1. **Research First, Download Second** — Every asset is evaluated before download
2. **License Verification is Mandatory** — Check each source's current terms at time of use
3. **Attribution Tracking is Non-Negotiable** — Record author, source, license for every asset
4. **Human Decision Required** — No auto-selection; designer/art-direction approves
5. **Project-Scoped Organization** — Assets organized by project, context, and usage rights

---

## Supported Sources (Free Tiers Only)

| Source        | Type                  | License Model              | Attribution                | Commercial Use | API               | Rate Limit |
| ------------- | --------------------- | -------------------------- | -------------------------- | -------------- | ----------------- | ---------- |
| **Unsplash**  | Photos                | Unsplash License           | Required (name + link)     | ✅ Yes         | ✅ Official       | 50 req/hr  |
| **Pexels**    | Photos/Videos         | Pexels License             | Not required (appreciated) | ✅ Yes         | ✅ Official       | 200 req/hr |
| **Pixabay**   | Photos/Vectors/Videos | Pixabay License            | Not required               | ✅ Yes         | ✅ Official (key) | 5000/day   |
| **Openverse** | Images/Audio          | CC0, CC-BY, CC-BY-SA, etc. | Per license                | Per license    | ✅ Public         | None       |
| **unDraw**    | Illustrations (SVG)   | MIT                        | Not required               | ✅ Yes         | ❌ Scraping only  | N/A        |
| **SVG Repo**  | Vectors (SVG)         | Varies (MIT, CC0, custom)  | Per license                | Per license    | ❌ Scraping only  | N/A        |

> ⚠️ **License terms change**. Always verify current terms at source before production use.

---

## Workflow: Research & Assisted Download

### Phase 1: Context Definition (Input)

```json
{
  "project": "example-fintech",
  "context": {
    "character": "warm",
    "world": "human",
    "moments": [
      "Hand-drawn style illustrations of financial goals",
      "Warm paper texture backgrounds",
      "Diverse people saving/investing"
    ],
    "colorPalette": {
      "primary": "#f97316",
      "neutral": "warm",
      "background": "#f7f4ee"
    },
    "orientation": "landscape",
    "usage": ["hero", "illustration", "background"]
  },
  "constraints": {
    "maxResults": 20,
    "minResolution": "1920x1080",
    "excludeKeywords": ["stock", "corporate", "staged", "fake"],
    "requireModelRelease": true,
    "requirePropertyRelease": false
  }
}
```

### Phase 2: Multi-Source Search (Parallel)

```javascript
// TOOLKIT/image-research/src/sources/*.js

// Each source adapter implements:
interface SourceAdapter {
  name: 'unsplash' | 'pexels' | 'pixabay' | 'openverse' | 'undraw' | 'svgrepo';
  search(params: SearchParams): Promise<AssetCandidate[]>;
  getAssetDetails(assetId: string): Promise<AssetDetails>;
  downloadAsset(assetId: string, options: DownloadOptions): Promise<Buffer>;
  verifyLicense(assetDetails: AssetDetails): LicenseVerification;
}

// SearchParams from context
interface SearchParams {
  query: string;                    // Built from character + moments + keywords
  orientation: 'landscape' | 'portrait' | 'square';
  color?: string;                   // Hex or palette name
  minWidth: number;
  minHeight: number;
  page: number;
  perPage: number;
}

// Normalized candidate (all sources → same shape)
interface AssetCandidate {
  source: SourceAdapter['name'];
  sourceId: string;
  sourceUrl: string;
  previewUrl: string;               // Low-res for review
  width: number;
  height: number;
  format: 'jpg' | 'png' | 'svg' | 'webp';
  author: {
    name: string;
    profileUrl: string;
    avatarUrl?: string;
  };
  tags: string[];
  description?: string;
  license: {
    type: string;                   // e.g., "Unsplash License", "CC0", "MIT"
    url: string;
    commercialUse: boolean;
    modificationAllowed: boolean;
    attributionRequired: boolean;
    attributionText?: string;       // Pre-formatted if available
  };
  modelRelease?: boolean;           // For photos with people
  propertyRelease?: boolean;
  downloadedAt?: string;
}
```

### Phase 3: Candidate Review & Scoring (Human-in-the-loop)

```javascript
// Scoring algorithm (assistive, not decisive)
function scoreCandidate(candidate: AssetCandidate, context: Context): number {
  let score = 0;

  // Relevance (0-40)
  score += relevanceScore(candidate.tags, context.moments, context.character);

  // License compliance (0-30)
  if (!candidate.license.commercialUse) return 0;        // Hard filter
  if (candidate.license.attributionRequired) score += 10; // Trackable
  else score += 30;                                       // No attribution = simpler

  // Quality (0-20)
  score += qualityScore(candidate.width, candidate.height, context.minResolution);

  // Character fit (0-10)
  score += characterFitScore(candidate, context.colorPalette, context.character);

  return Math.min(100, score);
}

// Output for human review
interface ReviewCandidate extends AssetCandidate {
  score: number;
  flags: string[];                    // e.g., ["attribution-required", "model-release-missing"]
  recommendation: 'strong' | 'consider' | 'weak' | 'reject';
}
```

**Review UI (CLI or Web)**:

```
┌─ Image Research: example-fintech / hero-moment-1 ────────────────────┐
│ Context: warm, human, financial goals, paper texture, coral accent   │
├──────────────────────────────────────────────────────────────────────┤
│ 1. ★★★★★ 92/100  Unsplash  @johndoe  "Savings jar on wooden table"  │
│    📐 4000×2667  📄 JPG  ✅ Commercial  ✅ Model Release             │
│    🏷️ savings, finance, warm, hands, wood  🔗 https://unspl.sh/abc  │
│    ⚠️ Attribution required: "Photo by John Doe on Unsplash"          │
│                                                                      │
│ 2. ★★★★☆ 87/100  Pexels    @janedoe  "Investment growth chart"      │
│    📐 3840×2160  📄 JPG  ✅ Commercial  ❓ Model Release             │
│    🏷️ chart, growth, finance, coral, upward  🔗 https://pexels.com/  │
│    ⚠️ Model release not confirmed — verify if people visible         │
│                                                                      │
│ 3. ★★★☆☆ 71/100  unDraw    (illustration)  "Financial planning"     │
│    📐 SVG (scalable)  ✅ MIT  ✅ Commercial  ✅ No attribution       │
│    🏷️ illustration, planning, finance, warm  🔗 https://undraw.co/   │
│    ⚠️ Style may not match "hand-drawn" character                     │
└──────────────────────────────────────────────────────────────────────┘
Action: [Select] [View Details] [Download] [Skip] [Search More]
```

### Phase 4: Verified Download & Optimization

```javascript
// Download options
interface DownloadOptions {
  format: 'original' | 'webp' | 'avif' | 'jpg' | 'png';
  widths: number[];                   // [320, 640, 1280, 1920, 2560]
  quality: number;                    // 80-90
  stripMetadata: boolean;             // Remove EXIF, GPS, etc.
  generateLQIP: boolean;              // Low Quality Image Placeholder (blur)
  generateThumbnail: boolean;         // 200x200 for admin
}

// Download result
interface DownloadedAsset {
  original: {
    path: string;                     // assets/images/original/hero-savings.jpg
    width: number;
    height: number;
    size: number;                     // bytes
    format: string;
    hash: string;                     // SHA256 for deduplication
  };
  optimized: {
    webp: { [width: number]: string }; // assets/images/hero-savings-1280.webp
    avif: { [width: number]: string };
    jpg:  { [width: number]: string };
  };
  lqip: string;                       // Base64 blur placeholder (20x20)
  thumbnail: string;                  // 200x200
  metadata: AssetMetadata;            // See below
}
```

### Phase 5: Metadata & Attribution Registry

**Per-asset metadata** (`assets/metadata.json`):

```json
{
  "hero-savings.jpg": {
    "project": "example-fintech",
    "context": "hero-moment-1",
    "source": {
      "name": "Unsplash",
      "url": "https://unsplash.com/photos/abc123",
      "author": {
        "name": "John Doe",
        "profileUrl": "https://unsplash.com/@johndoe",
        "avatarUrl": "https://images.unsplash.com/profile-abc.jpg"
      },
      "downloadedAt": "2026-12-04T19:30:00Z",
      "searchQuery": "savings warm hands wood financial goals"
    },
    "license": {
      "type": "Unsplash License",
      "url": "https://unsplash.com/license",
      "commercialUse": true,
      "modificationAllowed": true,
      "attributionRequired": true,
      "attributionText": "Photo by John Doe on Unsplash",
      "attributionHtml": "Photo by <a href=\"https://unsplash.com/@johndoe\">John Doe</a> on <a href=\"https://unsplash.com/\">Unsplash</a>"
    },
    "releases": {
      "modelRelease": true,
      "propertyRelease": false,
      "verifiedAt": "2026-12-04T19:30:00Z",
      "notes": "Person in photo — model release confirmed via Unsplash"
    },
    "optimization": {
      "originalFormat": "jpg",
      "originalSize": 2847392,
      "optimizedFormats": ["webp", "avif", "jpg"],
      "widths": [320, 640, 1280, 1920],
      "quality": 85,
      "lqipGenerated": true,
      "metadataStripped": true
    },
    "usage": {
      "component": "Hero",
      "page": "home",
      "breakpoints": ["mobile", "tablet", "desktop", "wide"]
    },
    "approval": {
      "approvedBy": "art-direction",
      "approvedAt": "2026-12-04T19:35:00Z",
      "notes": "Matches warm character, paper texture background"
    }
  }
}
```

**Project attributions file** (`assets/ATTRIBUTIONS.md`):

```markdown
# Image Attributions — example-fintech

## Hero Section

- **hero-savings.jpg** — Photo by John Doe on Unsplash (https://unsplash.com/photos/abc123) — Unsplash License
- **hero-investment.jpg** — Photo by Jane Smith on Pexels (https://pexels.com/photo/xyz789) — Pexels License

## Illustrations

- **illustration-planning.svg** — unDraw (https://undraw.co/illustrations/financial-planning) — MIT License

## Background Textures

- **bg-paper-texture.jpg** — Pixabay (https://pixabay.com/photos/paper-texture-...) — Pixabay License

---

_Generated by design-intelligence-system image-research toolkit_
_Last updated: 2026-12-04_
```

---

## License Verification Rules

### Mandatory Checks (Per Source)

**Unsplash**:

- ✅ Commercial use allowed
- ✅ Modification allowed
- ⚠️ Attribution required (track in metadata)
- ✅ Model release for identifiable people (Unsplash guarantees)
- ❌ No selling unaltered copies as standalone product

**Pexels**:

- ✅ Commercial use allowed
- ✅ Modification allowed
- ✅ Attribution not required (but track anyway)
- ⚠️ Model release NOT guaranteed — verify per image
- ❌ No selling unaltered copies

**Pixabay**:

- ✅ Commercial use allowed
- ✅ Modification allowed
- ✅ Attribution not required
- ⚠️ Some content has custom restrictions — check per image
- ❌ No selling unaltered copies
- ❌ No use in trademarks/logos

**Openverse**:

- 🔍 **Per-image license check mandatory**
- CC0: ✅ No restrictions
- CC-BY: ✅ Attribution required
- CC-BY-SA: ⚠️ ShareAlike — derivative must be same license
- CC-BY-NC: ❌ Non-commercial — REJECT for commercial projects
- CC-BY-ND: ❌ No derivatives — REJECT for modification
- Public Domain: ✅ No restrictions

**unDraw**:

- ✅ MIT License — commercial, modification, no attribution required
- ✅ SVG format — scalable, editable
- ⚠️ Illustration style fixed — may not match all characters

**SVG Repo**:

- 🔍 **Per-asset license check mandatory**
- MIT/CC0: ✅
- Custom licenses: Read terms
- ⚠️ Some assets have "Editorial Use Only" — REJECT for commercial

### Automated License Flags

```javascript
function verifyLicense(candidate: AssetCandidate): LicenseVerification {
  const flags = [];
  const errors = [];
  const warnings = [];

  // Hard requirements
  if (!candidate.license.commercialUse) {
    errors.push('Commercial use not permitted');
  }

  // Attribution tracking
  if (candidate.license.attributionRequired) {
    flags.push('attribution-required');
    if (!candidate.license.attributionText) {
      warnings.push('Attribution text not provided by source');
    }
  }

  // Model/property releases
  if (hasPeople(candidate.tags) && !candidate.modelRelease) {
    warnings.push('People visible — model release not confirmed');
  }

  // License type specific
  if (candidate.license.type.includes('CC-BY-NC')) {
    errors.push('Non-commercial license (CC-BY-NC)');
  }
  if (candidate.license.type.includes('CC-BY-ND')) {
    errors.push('No derivatives license (CC-BY-ND)');
  }
  if (candidate.license.type.includes('CC-BY-SA')) {
    warnings.push('ShareAlike license — derivatives must use same license');
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
    flags,
    requiresAttribution: candidate.license.attributionRequired,
    attributionText: candidate.license.attributionText,
  };
}
```

---

## Project Asset Organization

```
PROJECT_SYSTEMS/{project}/
├── assets/
│   ├── images/
│   │   ├── hero/
│   │   │   ├── original/
│   │   │   │   └── hero-savings.jpg
│   │   │   ├── optimized/
│   │   │   │   ├── webp/
│   │   │   │   │   ├── hero-savings-320.webp
│   │   │   │   │   ├── hero-savings-640.webp
│   │   │   │   │   ├── hero-savings-1280.webp
│   │   │   │   │   └── hero-savings-1920.webp
│   │   │   │   ├── avif/
│   │   │   │   │   └── ...
│   │   │   │   └── jpg/
│   │   │   │       └── ...
│   │   │   ├── lqip/
│   │   │   │   └── hero-savings.lqip.txt (base64)
│   │   │   └── thumbnails/
│   │   │       └── hero-savings-200.jpg
│   │   ├── illustrations/
│   │   │   └── ...
│   │   └── backgrounds/
│   │       └── ...
│   ├── metadata.json              # Per-asset metadata
│   ├── ATTRIBUTIONS.md            # Human-readable credits
│   └── LICENSES.md                # License summaries per source
```

---

## CLI Interface

```bash
# Search with context
npx image-research search --project=example-fintech --context=hero-moment-1

# Interactive review & download
npx image-research review --project=example-fintech --session=hero-moment-1

# Download approved assets
npx image-research download --project=example-fintech --assets=hero-savings,illustration-planning

# Generate attributions file
npx image-research attributions --project=example-fintech --output=assets/ATTRIBUTIONS.md

# Verify all licenses in project
npx image-research verify-licenses --project=example-fintech

# Update metadata (re-check licenses)
npx image-research update-metadata --project=example-fintech
```

---

## Integration with Art Direction & Design Critique

```
Art Direction Skill                    Image Research Toolkit
─────────────────────────              ─────────────────────────
Defines character, world,              Receives context, returns
moments, color palette,                scored candidates
signature visuals                      with license verification
                                        │
                                        ▼
                              Art Direction reviews &
                              selects (human decision)
                                        │
                                        ▼
                              Downloads & optimizes
                              (toolkit handles technical)
                                        │
                                        ▼
                              Assets organized in
                              PROJECT_SYSTEMS/{project}/assets/
                                        │
                                        ▼
                              Design Critique evaluates
                              image quality, relevance,
                              composition in context
```

---

## Prohibited Behaviors

| Behavior                                                  | Reason                                     |
| --------------------------------------------------------- | ------------------------------------------ |
| Bulk download without review                              | Violates source ToS, misses license issues |
| Assume "free" = "unrestricted"                            | Licenses vary; CC-BY-NC, CC-BY-ND exist    |
| Strip attribution metadata                                | Violates CC-BY, Unsplash, Pexels terms     |
| Use images with identifiable people without model release | Legal risk                                 |
| Cache API responses long-term                             | License terms change; search results stale |
| Hotlink source images in production                       | Bandwidth theft, broken links, no control  |
| Modify CC-BY-SA assets without sharing derivative         | License violation                          |

---

## Error Handling & Fallbacks

```javascript
// If primary source fails or returns no results
const FALLBACK_CHAIN = [
  'unsplash',
  'pexels',
  'pixabay',
  'openverse',
  'undraw',      // Illustrations only
  'svgrepo',     // Vectors only
];

// If all sources exhausted
function handleNoResults(context: Context): FallbackAction {
  return {
    action: 'escalate',
    reason: 'No suitable free assets found for context',
    alternatives: [
      'Adjust search terms / broaden constraints',
      'Create custom illustration (design-system-architect)',
      'Use placeholder with design token colors',
      'Commission photography (budget required)',
    ],
  };
}
```

---

## Rate Limiting & Caching

```javascript
// Respect source rate limits
const RATE_LIMITS = {
  unsplash: { requests: 50, window: '1h' },
  pexels: { requests: 200, window: '1h' },
  pixabay: { requests: 5000, window: '1d' },
  openverse: { requests: Infinity, window: 'none' }, // Public API
  undraw: { requests: 10, window: '1m' }, // Scraping courtesy
  svgrepo: { requests: 10, window: '1m' }, // Scraping courtesy
};

// Cache search results (short TTL)
const CACHE_TTL = {
  search: '1h', // Results may change
  assetDetails: '24h', // License info stable
  licenseTerms: '7d', // Terms change rarely
};
```

---

## Security & Privacy

- **No API keys in repo** — Stored in `.env.local` (gitignored) or DSH/Hermes secure config
- **No PII in metadata** — Only public author profile info
- **EXIF stripped** — GPS, camera info, timestamps removed
- **HTTPS only** — All downloads over TLS
- **Checksums** — SHA256 for integrity verification
