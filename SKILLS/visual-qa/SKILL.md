---
name: 'visual-qa'
displayName: 'Visual QA'
version: '1.0.0'
description: 'Visual Quality Assurance: 13 inspection capabilities across 3 browsers × 4 breakpoints with token compliance, accessibility, and regression testing'
category: 'toolkit'
tags:
  - 'visual-testing'
  - 'playwright'
  - 'axe-core'
  - 'pixelmatch'
  - 'regression-testing'
  - 'accessibility-testing'
author: 'Design Intelligence System'
license: 'MIT'
repository: 'https://github.com/design-intelligence-system/design-intelligence-system'
systemVersion: '1.0.0'
entryPoints:
  cli: 'bin/visual-qa.js'
  api: 'src/index.js'
  workflow: 'workflows/full-inspection.yaml'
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
  - 'inspect:computed-styles'
  - 'inspect:geometry'
  - 'inspect:dom-structure'
  - 'inspect:typography'
  - 'inspect:box-model'
  - 'inspect:positioning'
  - 'inspect:scroll-dimensions'
  - 'inspect:overflow'
  - 'inspect:off-viewport'
  - 'inspect:overlaps'
  - 'inspect:responsive'
  - 'inspect:accessibility'
  - 'inspect:visual-regression'
outputs:
  - 'visual-qa-report.json'
  - 'diagnosis-report.md'
  - 'regression-diffs/'
  - 'baseline/'
inputs:
  - 'Implementation deployed to test URL'
  - 'Baseline screenshots (for regression)'
  - 'Component tokens (for compliance)'
examples:
  - description: 'Run full inspection'
    command: 'visual-qa inspect --project=example-fintech --url=http://localhost:3000'
  - description: 'Run regression test'
    command: 'visual-qa regress --project=example-fintech --baseline=main'
  - description: 'Test fixtures'
    command: 'visual-qa test:fixtures --project=example-fintech'
  - description: 'Test broken fixture (QA validation)'
    command: 'visual-qa test:fixture --project=example-fintech --fixture=broken'
references:
  - 'SKILLS/visual-qa/references/inspection-capabilities.md'
  - 'SKILLS/visual-qa/references/regression-protocol.md'
  - 'SKILLS/visual-qa/references/fixtures.md'
  - 'STANDARDS/visual-qa-protocol.md'
changelog:
  - version: '1.0.0'
    date: '2026-12-04'
    changes: ['Initial release']
---

# Visual QA Skill

Comprehensive **visual quality assurance** using real browser inspection (Playwright) across 13 capabilities, 3 browsers, 4 breakpoints. Detects defects with root-cause diagnosis linked to design tokens.

## 13 Inspection Capabilities (`inspection-capabilities.md`)

| #   | Capability        | What It Checks                              |
| --- | ----------------- | ------------------------------------------- |
| 1   | Computed Styles   | Token compliance (computed vs token values) |
| 2   | Geometry          | Bounding box, viewport bounds, dimensions   |
| 3   | DOM Structure     | Semantics, ARIA, composition, nesting       |
| 4   | Typography        | Font loading, scale, readability, measure   |
| 5   | Box Model         | Padding, margin, border, gap                |
| 6   | Positioning       | z-index, stacking contexts, fixed/sticky    |
| 7   | Scroll Dimensions | Scrollable areas, overflow detection        |
| 8   | Overflow          | Horizontal/vertical classification          |
| 9   | Off-Viewport      | Elements escaping viewport                  |
| 10  | Overlaps          | Intersection, z-index conflicts             |
| 11  | Responsive        | All 4 breakpoints functional                |
| 12  | Accessibility     | axe-core WCAG 2.1 AA                        |
| 13  | Visual Regression | pixelmatch vs baseline                      |

## Browser × Breakpoint Matrix (Required)

| Browser  | Mobile (375) | Tablet (768) | Desktop (1280) | Wide (1536) |
| -------- | ------------ | ------------ | -------------- | ----------- |
| Chromium | ✅           | ✅           | ✅             | ✅          |
| Firefox  | ✅           | ✅           | ✅             | ✅          |
| WebKit   | ✅           | ✅           | ✅             | ✅          |

**Total: 12 combinations minimum**

Plus special modes:

- `prefers-reduced-motion: reduce`
- `prefers-contrast: more` (forced-colors)
- `prefers-color-scheme: dark` (separate pass)

## Finding Classification

Every finding classified as:

- **Defect** - Unintentional violation (must fix)
- **Intentional** - Documented deviation with rationale (design lead approval, expires)
- **Warning** - Near boundary, potential future issue (track)

Severity: Critical → High → Medium → Low

## Diagnosis Requirement

Every defect **must** include diagnosis:

```json
{
  "diagnosis": {
    "probableCause": "What directly caused the symptom",
    "rootCause": "Why the cause exists in the system",
    "tokenGap": "Which token(s) missing or misconfigured"
  },
  "recommendation": {
    "action": "Specific fix action",
    "tokens": ["token.path.here"],
    "effort": "low|medium|high"
  }
}
```

## Workflows

### Full Inspection (`full-inspection.yaml`)

Runs all 13 capabilities on target URL.

- **Inputs:** Project, URL, browsers, breakpoints
- **Outputs:** `visual-qa-report.json`, `diagnosis-report.md`
- **Gates:** 0 critical, high ≤ 2 (with waivers), 100% token compliance

### Regression Test (`regression-test.yaml`)

Pixel-perfect comparison against committed baselines.

- **Algorithm:** pixelmatch with configurable thresholds
- **Thresholds:** Component 0.05%, Page 0.1%, Cross-browser 0.2%
- **Workflow:** Detect → Classify (Intentional/Defect/Noise) → Approve → Update baseline

### Fixture Test (`fixture-test.yaml`)

Tests component fixtures in isolation.

- **Fixtures:** button, input, badge, avatar, card, container, grid, stack, navigation, modal, toast, data-table, form-field
- **Coverage:** All variants × sizes × states × breakpoints × browsers
- **Broken Fixture:** 8 deliberate defects for QA testing

## CLI Usage

```bash
# Full inspection
visual-qa inspect --project=my-project --url=http://localhost:3000

# With specific browsers/breakpoints
visual-qa inspect --project=my-project --url=http://localhost:3000 --browsers=chromium,firefox,webkit --breakpoints=mobile,tablet,desktop,wide

# Regression test
visual-qa regress --project=my-project --baseline=main --current=HEAD

# Update baseline for approved changes
visual-qa regress --project=my-project --baseline=main --update-baseline --approve=FIND-001,FIND-002

# Test fixtures
visual-qa test:fixtures --project=my-project

# Validate QA detection (broken fixture)
visual-qa test:fixture --project=my-project --fixture=broken
```

## API Usage

```javascript
import { inspect, regress, testFixtures } from 'visual-qa';

const report = await inspect({ project: 'my-project', url: 'http://localhost:3000' });
const regression = await regress({ project: 'my-project', baseline: 'main' });
const fixtureResults = await testFixtures({ project: 'my-project' });
```

## Output: visual-qa-report.json

```json
{
  "project": "example-saas",
  "url": "http://localhost:3000",
  "timestamp": "2024-01-15T10:30:00Z",
  "browsers": ["chromium", "firefox", "webkit"],
  "breakpoints": ["mobile", "tablet", "desktop", "wide"],
  "summary": {
    "total": 47,
    "critical": 0,
    "high": 1,
    "medium": 12,
    "low": 34,
    "intentional": 3,
    "warnings": 5
  },
  "findings": [
    {
      "id": "FIND-001",
      "type": "overflow",
      "severity": "high",
      "classification": "defect",
      "confidence": 0.95,
      "element": { "selector": ".hero-title", "tagName": "H1" },
      "evidence": { "computedStyles": {}, "geometry": {}, "screenshot": "..." },
      "diagnosis": { "probableCause": "...", "rootCause": "...", "tokenGap": "..." },
      "recommendation": { "action": "...", "tokens": [...], "effort": "low" }
    }
  ]
}
```

## Output: diagnosis-report.md

Human-readable report with:

- Summary by severity/classification
- Detailed findings with evidence screenshots
- Root cause diagnosis per defect
- Specific token-level recommendations
- Action items prioritized by effort/impact

## Acceptance Criteria

- [ ] All 13 capabilities execute on all 12 browser/breakpoint combos
- [ ] Special modes tested (reduced-motion, high-contrast, dark)
- [ ] Zero critical findings
- [ ] High findings ≤ 2 (with approved waivers)
- [ ] Token compliance: 100% computed values match tokens
- [ ] Accessibility: 0 axe-core critical/serious violations
- [ ] Regression: 0 pixel differences vs baseline (or approved)
- [ ] Diagnosis included for every defect (probableCause, rootCause, tokenGap)
- [ ] Recommendations include specific token paths and effort estimate
- [ ] Confidence scores calibrated (≥0.7 for actionable findings)
- [ ] Broken fixture detects all 8 deliberate defects with confidence ≥0.9
