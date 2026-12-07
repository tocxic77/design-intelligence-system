# Design Intelligence Process — 5-Phase Overview

## Overview

The Design Intelligence Process is a **structured, evidence-based workflow** for creating distinctive, accessible, and maintainable design systems. Five phases, each with clear gates and deliverables.

---

## Phase 1: Direction (Art Direction)

**Skill:** `art-direction` | **Duration:** 4-8 hours | **Gate:** Stakeholder sign-off

### Objective

Define the **visual character and identity** of the project. Answer: "What does this FEEL like?"

### Workflows (8 steps)

1. **Define Character** — Archetype, personality, voice, emotional targets
2. **Select Neutral Ramp** — Foundational grayscale (Graphite/Slate/Zinc/Neutral/Stone)
3. **Define Accent** — Primary brand color + harmonic relationships + accessibility
4. **Define Typography** — Heading/body/mono pairing, scale, weights, line heights
5. **Define Signature Elements** — 4 distinctive markers: corners, shadows, motion, focus
6. **Define Moments** — 3-5 signature visual moments (hero, empty, error, success, etc.)
7. **Define World** — Materials, lighting, atmosphere, composition rules
8. **Validate Differentiation** — Blur test, grayscale test, competitor matrix

### Outputs

- `direction.md` — Complete art direction specification
- `tokens/project.dtcg.json` — Project token overrides (neutral ramp, accent, fonts)

### Gate Criteria

- [ ] All 8 workflows complete
- [ ] Differentiation validated (passes blur + grayscale tests)
- [ ] Accent contrast ≥ 4.5:1 on both backgrounds
- [ ] Variable fonts confirmed available
- [ ] Stakeholder sign-off documented

---

## Phase 2: Tokens (Design System Architect)

**Skill:** `design-system-architect` | **Duration:** 2-4 hours | **Gate:** All validations pass

### Objective

Build the **complete token architecture** at three levels with multi-platform output.

### Token Levels

| Level         | Purpose         | References     | Output                               |
| ------------- | --------------- | -------------- | ------------------------------------ |
| **Primitive** | Raw values      | None           | 8 categories, complete scales        |
| **Semantic**  | Meaning/purpose | Primitive only | 10 categories, dark/light            |
| **Component** | Component APIs  | Semantic only  | 16 components, variants/sizes/states |

### Workflows

1. **Build Primitive Tokens** — From art direction (neutral, accent, fonts)
2. **Build Semantic Tokens** — Primitive refs + project overrides
3. **Build Component Tokens** — Semantic refs + signature elements
4. **Generate Platform Adapters** — CSS, TW3, TW4, JS, JSON, SCSS
5. **Validate All** — Cross-level references, adapter syntax

### Outputs

```
dist/{project}/
├── css/variables.css
├── tailwind-v3/tailwind.config.js + tailwind.preset.js
├── tailwind-v4/theme.css + globals.css
├── js/tokens.js + tokens.cjs
├── json/tokens.json
├── scss/_tokens.scss
└── version.json
```

### Gate Criteria

- [ ] Primitive: 8 categories, no refs, complete scales
- [ ] Semantic: 10 categories, dark/light complete, primitive refs only
- [ ] Component: 16 components, complete variant/size/state, semantic refs only
- [ ] All 6 adapters generated and valid
- [ ] Cross-level references resolve, no orphans
- [ ] version.json + CHANGELOG.md updated

---

## Phase 3: Components (UI/UX Design + Design System Architect)

**Skills:** `ui-ux-design`, `design-system-architect` | **Duration:** 4-8 hours | **Gate:** Token coverage complete

### Objective

Design the **structural and behavioral layer**: IA, flows, responsive behavior, interactions.

### Workflows

1. **Design IA and Flows** — Content inventory, sitemap, user flows, wireflows, state matrix
2. **Design Interactions** — Interaction inventory, motion spec, feedback design, accessibility

### Outputs

- `ia-map.md` — Sitemap, navigation, content inventory
- `user-flows.md` — Primary + edge case flows, wireflows
- `responsive-spec.md` — 4 breakpoints, container queries, fluid type, touch targets
- `interaction-specs.md` — Per-component states, motion tokens, reduced-motion

### Gate Criteria

- [ ] IA map complete with sitemap + navigation + content inventory
- [ ] Primary flows documented (happy path + 2 edge cases each)
- [ ] Responsive spec defines all 4 breakpoints + container queries
- [ ] Fluid typography with clamp()
- [ ] Touch targets ≥ 44px verified
- [ ] Interaction specs reference motion tokens (no hardcoded values)
- [ ] Reduced-motion equivalents defined

---

## Phase 4: Implementation (Laravel Design + Image Research)

**Skills:** `laravel-design-implementation`, `image-research` | **Duration:** 4-8 hours | **Gate:** All 4 validations pass

### Objective

Implement the design system in **Laravel/Blade** with Tailwind CSS.

### Workflows

1. **Generate All Components** — Blade components from token APIs (ui, layout, composite, forms)
2. **Generate Tailwind Configs** — v3 or v4 from semantic tokens
3. **Sync Assets** — Fonts (WOFF2), icons (sprite), images (optimized), design tokens CSS
4. **Source & Evaluate Assets** — 6 free sources, license verification, scoring
5. **Optimize Assets** — WebP/AVIF/JPEG, responsive, metadata, manifest

### Outputs

```
resources/views/components/
├── ui/ (button, input, badge, avatar, icon, spinner)
├── layout/ (container, grid, stack, section, divider)
├── composite/ (card, form-field, data-table, navigation, modal, toast)
└── forms/ (select, checkbox, radio, textarea)

public/
├── css/design-tokens.css + fonts.css
├── fonts/*.woff2
├── icons/sprite.svg
├── assets/optimized/ + manifest.json
└── build/manifest.json
```

### Gate Criteria (4 Validations)

| Layer                | Checks                                                                                                           |
| -------------------- | ---------------------------------------------------------------------------------------------------------------- |
| **Blade**            | No hardcoded colors/spacing/radius/shadows/font-sizes/durations; @props defaults; focus styles; labels; alt text |
| **Tailwind**         | All tokens mapped; CSS var refs; darkMode: class; no raw values                                                  |
| **Assets**           | WOFF2 fonts; font-display: swap; sprite.svg; optimized images; manifest                                          |
| **Token Compliance** | Visual QA: 100% computed styles match semantic tokens                                                            |

---

## Phase 5: Critique (Visual QA + Design Critique Engine)

**Skills:** `visual-qa`, `design-critique-engine` | **Duration:** 2-3 hours | **Gate:** Weighted avg ≥ 7.0, no critical defects

### Objective

**Evidence-based evaluation** combining conceptual critique with technical audit.

### Visual QA (13 Capabilities × 12 Browser/Breakpoint + 3 Special Modes)

1. Computed Styles — Token compliance
2. Geometry — Bounding boxes
3. DOM Structure — Semantics, ARIA
4. Typography — Font loading, scale
5. Box Model — Padding, margin, border
6. Positioning — z-index, stacking
7. Scroll Dimensions — Overflow detection
8. Overflow — Horizontal/vertical
9. Off-Viewport — Escapees
10. Overlaps — Intersections
11. Responsive — 4 breakpoints
12. Accessibility — axe-core WCAG AA
13. Visual Regression — pixelmatch vs baseline

### Design Critique (7 Dimensions, Weighted Rubric)

| #         | Dimension                        | Weight  | Type       |
| --------- | -------------------------------- | ------- | ---------- |
| 1         | Identity & Differentiation       | 1.0     | Conceptual |
| 2         | Visual Hierarchy & Composition   | 1.0     | Conceptual |
| 3         | Typography & Readability         | 1.0     | Conceptual |
| 4         | Imagery & Asset Quality          | 0.5     | Conceptual |
| 5         | Component & Token Compliance     | 1.5     | Technical  |
| 6         | Accessibility & Inclusive Design | 2.0     | Technical  |
| 7         | Responsive & Cross-Device        | 1.0     | Technical  |
| **Total** |                                  | **8.0** |            |

### Decision Thresholds

- **≥ 8.0** → PASS
- **7.0-7.9** → CONDITIONAL PASS (fix action items)
- **< 7.0** → BLOCK
- **Any dimension ≤ 3** → BLOCK (critical defect)
- **Any Visual QA critical** → BLOCK

### Process (90 min)

1. Silent Review (15) — Independent scoring
2. Conceptual Discussion (25) — Dimensions 1-4
3. Technical Discussion (25) — Dimensions 5-7 **(with Visual QA evidence)**
4. Critical Defect Review (10) — Blockers
5. Synthesis (10) — Weighted avg, action items, decision

### Outputs

- `visual-qa-report.json` — Machine-readable findings
- `diagnosis-report.md` — Human-readable with root causes
- `critique-report.json` — Scores, decision, action items
- `regression-diffs` — Annotated diff images

### Gate Criteria

- [ ] Visual QA: 0 critical, high ≤ 2, 100% token compliance, 0 a11y critical
- [ ] Critique: Weighted average ≥ 7.0
- [ ] No critical defects (dimension ≤ 3, QA critical, WCAG fail, keyboard trap, etc.)
- [ ] Action items have owner, due date, verification method
- [ ] Follow-up scheduled if conditional/block

---

## Phase Summary

| Phase             | Skill                           | Duration | Gate                       |
| ----------------- | ------------------------------- | -------- | -------------------------- |
| 1. Direction      | art-direction                   | 4-8h     | Sign-off + differentiation |
| 2. Tokens         | design-system-architect         | 2-4h     | All validations pass       |
| 3. Components     | ui-ux-design + DSA              | 4-8h     | Token coverage complete    |
| 4. Implementation | laravel-design + image-research | 4-8h     | 4 validations pass         |
| 5. Critique       | visual-qa + DCE                 | 2-3h     | Weighted avg ≥ 7.0         |

**Total: 16-34 hours (2-5 days)**

---

## Parallelization Opportunities

- **Phase 2-3 overlap:** Component tokens can start once semantic tokens stable
- **Phase 4 can begin:** After Phase 2 tokens ready (before Phase 3 complete)
- **Asset sourcing:** Can start during Phase 1 (moments defined)
- **Critique milestones:** After Phase 1 (conceptual), Phase 3 (component), Phase 4 (implementation), Phase 5 (release)

---

## Rollback Strategy

Each phase is **independent and reversible**:

- Phase 1: Re-run art-direction workflows
- Phase 2: `migrate-tokens` or restore from backup
- Phase 3: Re-generate from tokens
- Phase 4: Re-generate components/assets
- Phase 5: Fix and re-critique

No phase requires redoing previous phases unless token structure changes.
