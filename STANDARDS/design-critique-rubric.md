# Design Critique Rubric — Standard

**Version:** 1.0.0

## Overview

Structured, evidence-based design critique using **7 dimensions** with weighted scoring. Combines conceptual and technical evaluation.

## Dimensions & Weights

### Conceptual Dimensions (Weight: 3.5 total)

| #   | Dimension                          | Weight | Description                                                     |
| --- | ---------------------------------- | ------ | --------------------------------------------------------------- |
| 1   | **Identity & Differentiation**     | 1.0    | Expresses defined character, distinguishable from competitors   |
| 2   | **Visual Hierarchy & Composition** | 1.0    | Clear focal points, guides task completion, active whitespace   |
| 3   | **Typography & Readability**       | 1.0    | Pairing reinforces character, measure 45-75ch, line-height ≥1.5 |
| 4   | **Imagery & Asset Quality**        | 0.5    | Treatment consistent with visual world, licenses verified       |

### Technical Dimensions (Weight: 4.5 total) — Informed by Visual QA

| #   | Dimension                            | Weight | Description                                                             |
| --- | ------------------------------------ | ------ | ----------------------------------------------------------------------- |
| 5   | **Component & Token Compliance**     | 1.5    | Zero hardcoded values, semantic tokens used correctly                   |
| 6   | **Accessibility & Inclusive Design** | 2.0    | WCAG AA contrast, keyboard operable, focus visible, reduced motion      |
| 7   | **Responsive & Cross-Device**        | 1.0    | All breakpoints functional, touch targets ≥44px, no horizontal overflow |

**Total Weight: 8.0**

## Scoring Scale (1-10 per dimension)

| Score | Label            | Criteria                                     |
| ----- | ---------------- | -------------------------------------------- |
| 10    | Exemplary        | Sets new standard, teaches others            |
| 9     | Excellent        | Exceeds expectations, no issues              |
| 8     | Strong           | Meets all criteria, minor polish needed      |
| 7     | Good             | Meets criteria, some improvements identified |
| 6     | Adequate         | Meets minimum, notable gaps                  |
| 5     | Below Bar        | Significant gaps, needs revision             |
| 4     | Poor             | Major issues, doesn't meet requirements      |
| 3     | Critical Defect  | Fails dimension, blocks progression          |
| 2     | Fundamental Flaw | Wrong approach, redesign needed              |
| 1     | Unacceptable     | Cannot ship, complete rework                 |

## Critical Defects (Automatic Block)

Any dimension scoring **≤ 3** = Critical Defect. Cannot be compensated by high scores elsewhere.

Additional automatic critical defects:

- Any Visual QA critical finding
- Any WCAG AA contrast failure
- Any keyboard trap
- Any focus indicator missing
- Any horizontal overflow on mobile
- Hardcoded design token values in production code

## Evaluation Process

### 1. Silent Review (15 min)

- Participants examine artifact independently
- Score each dimension 1-10 with evidence
- Note: What works? Concerns? Questions?

### 2. Conceptual Discussion (25 min)

- Discuss dimensions 1-4
- Reference: direction.md character, world, moments
- Blur test for hierarchy
- Grayscale test for identity

### 3. Technical Discussion (25 min)

- Discuss dimensions 5-7
- **Reference Visual QA report for evidence**
- Token compliance: computed vs token values
- Accessibility: axe-core violations
- Responsive: breakpoint screenshots

### 4. Critical Defect Review (10 min)

- Any score ≤ 3?
- Any Visual QA critical?
- Decision: Block / Conditional / Defer with plan

### 5. Synthesis (10 min)

- Calculate weighted average
- Assign action items with owner, date, verification
- Record decision

## Weighted Average Calculation

```
Weighted Average = Σ(score × weight) / Σ(weights)

Conceptual: (1×1.0 + 2×1.0 + 3×1.0 + 4×0.5) / 3.5
Technical:  (5×1.5 + 6×2.0 + 7×1.0) / 4.5
Total:      (conceptual×3.5 + technical×4.5) / 8.0
```

## Decision Thresholds

| Weighted Average | Decision             | Action                               |
| ---------------- | -------------------- | ------------------------------------ |
| ≥ 8.0            | **Pass**             | Ship, minor polish optional          |
| 7.0 - 7.9        | **Conditional Pass** | Fix action items, re-verify          |
| < 7.0            | **Block**            | Major revision, re-critique required |
| Any ≤ 3          | **Block**            | Fix critical defect first            |

## Evidence Requirements

### Conceptual Dimensions

- Screenshots with annotations
- Character alignment notes
- Competitor comparison
- Blur/grayscale test results

### Technical Dimensions (MUST reference Visual QA)

- `visual-qa-report.json` findings
- Token compliance mismatches
- axe-core violations with impact
- Responsive breakpoint screenshots
- Regression diffs

## Action Item Format

```markdown
- [ ] **Dimension 5**: Replace hardcoded `bg-blue-500` with `bg-accent-primary` in Button.vue
  - **Owner:** @frontend-lead
  - **Due:** 2024-01-22
  - **Verification:** Visual QA token compliance check
  - **Priority:** High
```

## Critique Report Template

```json
{
  "artifact": {
    "type": "implementation",
    "url": "http://localhost:3000/dashboard",
    "description": "Dashboard v2 redesign"
  },
  "date": "2024-01-15",
  "participants": [
    { "name": "Alex", "role": "facilitator" },
    { "name": "Sam", "role": "designer" },
    { "name": "Jordan", "role": "developer" },
    { "name": "Taylor", "role": "pm" }
  ],
  "scores": {
    "identity": 8,
    "hierarchy": 7,
    "typography": 9,
    "imagery": 7,
    "compliance": 6,
    "accessibility": 8,
    "responsive": 7,
    "weightedAverage": 7.4
  },
  "criticalDefects": [],
  "actionItems": [
    {
      "dimension": "compliance",
      "description": "Fix hardcoded colors in Card component",
      "owner": "Jordan",
      "due": "2024-01-22",
      "verification": "Visual QA token compliance",
      "priority": "high"
    }
  ],
  "decision": "conditional",
  "nextCritique": "2024-01-23"
}
```

## Anti-Patterns

| Anti-Pattern            | Problem                    | Correction                    |
| ----------------------- | -------------------------- | ----------------------------- |
| "I like it" feedback    | Subjective, not actionable | Use rubric dimensions         |
| Aesthetic-only critique | Misses technical debt      | Require Visual QA evidence    |
| No scores               | Can't track progress       | Score every dimension         |
| Compensating low scores | Masks critical issues      | Critical defects block        |
| Skipping technical dims | Ship inaccessible code     | Dimensions 5-7 mandatory      |
| No action items         | No accountability          | Every critique produces items |
| No follow-up            | Issues persist             | Schedule next critique        |

## Facilitator Guidelines

- **Neutral** — Doesn't advocate, ensures process
- **Time-boxed** — Respects schedule
- **Evidence-first** — "What did you see?" not "What do you think?"
- **Equal voice** — Round-robin for scoring
- **Decision capture** — Explicit pass/conditional/block
