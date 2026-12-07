# Visual QA Protocol — Standard

**Version:** 1.0.0

## Overview

This standard defines the **mandatory Visual QA process** for all design system implementations. No component or page ships without passing Visual QA.

## Inspection Requirements

### Mandatory Capabilities (All 13)

Every inspection must run all 13 capabilities:

1. **Computed Styles** — Token compliance verification
2. **Geometry** — Bounding box, viewport bounds
3. **DOM Structure** — Semantics, ARIA, composition
4. **Typography** — Font loading, scale, readability
5. **Box Model** — Padding, margin, border, gap
6. **Positioning** — z-index, stacking, fixed/sticky
7. **Scroll Dimensions** — Overflow detection
8. **Overflow** — Horizontal/vertical classification
9. **Off-Viewport** — Escapee detection
10. **Overlaps** — Intersection, z-index conflicts
11. **Responsive** — All breakpoints (mobile, tablet, desktop, wide)
12. **Accessibility** — axe-core WCAG 2.1 AA
13. **Visual Regression** — pixelmatch vs baseline

### Browser Matrix (Required)

| Browser  | Mobile | Tablet | Desktop | Wide |
| -------- | ------ | ------ | ------- | ---- |
| Chromium | ✅     | ✅     | ✅      | ✅   |
| Firefox  | ✅     | ✅     | ✅      | ✅   |
| WebKit   | ✅     | ✅     | ✅      | ✅   |

**Total: 12 browser/breakpoint combinations minimum**

### Special Modes (Required)

- `prefers-reduced-motion: reduce`
- `prefers-contrast: more` (forced-colors)
- `prefers-color-scheme: dark` (separate pass)

## Finding Classification

Every finding **must** be classified:

| Classification  | Criteria                               | Resolution              |
| --------------- | -------------------------------------- | ----------------------- |
| **Defect**      | Unintentional violation of tokens/spec | Must fix before ship    |
| **Intentional** | Documented deviation with rationale    | Approved by design lead |
| **Warning**     | Near boundary, potential future issue  | Track, monitor          |

### Severity Levels

| Level        | Criteria                                            | SLA                   |
| ------------ | --------------------------------------------------- | --------------------- |
| **Critical** | Blocks task, data loss, security, a11y blocker      | Fix immediately       |
| **High**     | Token violation, visible layout break, a11y serious | Fix in current sprint |
| **Medium**   | Warning, near-boundary, minor visual inconsistency  | Fix in next sprint    |
| **Low**      | Cosmetic, preference, enhancement                   | Backlog               |

## Confidence Scoring

Each finding receives confidence 0-1:

| Score    | Evidence                                              |
| -------- | ----------------------------------------------------- |
| 0.9-1.0  | Direct token mismatch, clear a11y violation           |
| 0.7-0.89 | Computed value differs from token, cascade complexity |
| 0.5-0.69 | Heuristic, layout ambiguity                           |
| <0.5     | Speculative, needs human review                       |

**Findings with confidence <0.7 are flagged for human review**

## Diagnosis Requirements

Every defect finding **must** include diagnosis:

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

## Acceptance Gates

### Component Level

- [ ] All 13 capabilities pass on component fixture
- [ ] Zero critical/high findings
- [ ] Token compliance: 100% of computed values match tokens
- [ ] Accessibility: Zero axe-core violations (critical/serious)
- [ ] Regression: Zero pixel differences vs baseline

### Page/Flow Level

- [ ] All 13 capabilities pass on all pages in flow
- [ ] Zero critical findings
- [ ] High findings ≤ 2 (with approved waivers)
- [ ] Responsive: All 4 breakpoints functional
- [ ] Reduced-motion: All animations respect preference
- [ ] High-contrast: All content visible

### Release Level

- [ ] All component + page gates pass
- [ ] Visual regression baseline updated
- [ ] Design critique score ≥ 7/10
- [ ] Stakeholder sign-off documented

## Waiver Process

Waivers for **Intentional** findings require:

1. Written rationale in finding
2. Design lead approval
3. Expiration date (max 90 days)
4. Link to ticket for remediation

**Critical findings CANNOT be waived**

## Fixture Testing

### Mandatory Fixtures

| Fixture      | Purpose                         | Variants Tested                 |
| ------------ | ------------------------------- | ------------------------------- |
| `button`     | All variants, sizes, states     | 6 variants × 5 sizes × 4 states |
| `input`      | Default, focus, error, disabled | 4 states                        |
| `card`       | All variants, paddings          | 5 variants × 6 paddings         |
| `navigation` | Mobile drawer, tablet, desktop  | 3 breakpoints                   |
| `container`  | All max-widths                  | 5 sizes                         |
| `grid`       | 1-4 columns, responsive         | 4 col counts × 4 breakpoints    |
| `stack`      | All gaps, directions            | 5 gaps × 2 directions           |

### Fixture Validation

Each fixture has:

- `index.html` — Component exercises
- `variants.json` — Expected token values per variant
- `baseline/` — Screenshots per browser/breakpoint

## CI Integration

```yaml
# .github/workflows/visual-qa.yml
name: Visual QA
on: [push, pull_request]

jobs:
  visual-qa:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: '20', cache: 'pnpm' }
      - run: pnpm install --frozen-lockfile
      - run: pnpm build:all
      - run: pnpm serve:preview & sleep 10
      - run: |
          pnpm visual-qa inspect \
            --project=${{ matrix.project }} \
            --url=http://localhost:3000 \
            --browsers=chromium,firefox,webkit \
            --breakpoints=mobile,tablet,desktop,wide \
            --output=visual-qa-report.json
      - run: |
          # Fail on critical/high defects
          CRITICAL=$(jq '.summary.critical' visual-qa-report.json)
          HIGH=$(jq '.summary.high' visual-qa-report.json)
          if [ "$CRITICAL" -gt 0 ] || [ "$HIGH" -gt 2 ]; then
            exit 1
          fi
```

## Reporting

### Machine Output: `visual-qa-report.json`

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

### Human Output: `diagnosis-report.md`

```markdown
# Visual QA Diagnosis Report

**Project:** example-saas  
**Date:** 2024-01-15  
**URL:** http://localhost:3000

## Summary

- **Critical:** 0
- **High:** 1
- **Medium:** 12
- **Low:** 34
- **Intentional:** 3

## Critical Findings

_None_

## High Findings

### FIND-001: Horizontal overflow on mobile hero

**Selector:** `.hero-title`  
**Viewport:** 375px (mobile)  
**Confidence:** 95%  
**Classification:** Defect

**Evidence:** Computed width 420px exceeds viewport 375px  
**Diagnosis:** Missing max-width constraint on hero container  
**Token Gap:** `spacing.layout.maxWidth` not applied

**Recommendation:** Add `max-width: var(--max-width-standard)` to hero container  
**Effort:** Low  
**Tokens:** `maxWidth.standard`, `breakpoints.mobile`

## Intentional Findings

### FIND-045: Custom focus ring on primary button

**Rationale:** Brand-specific focus style approved by design lead  
**Expires:** 2024-04-15  
**Ticket:** DESIGN-123
```

## Anti-Patterns

| Anti-Pattern              | Violation                    | Correction                       |
| ------------------------- | ---------------------------- | -------------------------------- |
| Screenshot-only testing   | Misses computed styles, a11y | Full 13-capability inspection    |
| Single browser            | Browser bugs missed          | Chromium + Firefox + WebKit      |
| Single breakpoint         | Responsive defects missed    | 4 breakpoints                    |
| No baseline management    | False positives/negatives    | Committed baselines, CI updates  |
| Testing production only   | Late detection               | Test in CI on every PR           |
| Ignoring reduced-motion   | Motion sickness, a11y fail   | Test with prefers-reduced-motion |
| No token validation       | Drift from design system     | Compare computed vs token values |
| Waiving critical findings | Unacceptable risk            | Critical = block, no exceptions  |

## Tooling Requirements

- Playwright ≥ 1.40
- axe-core ≥ 4.8
- pixelmatch ≥ 5.3
- Node ≥ 20
- pnpm ≥ 9

## Training

All team members must:

1. Complete Visual QA onboarding (2 hours)
2. Pass fixture test (detect all 8 defects in broken fixture)
3. Shadow 2 real inspections
4. Lead 1 inspection with mentor review
