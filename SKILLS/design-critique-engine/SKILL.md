---
name: 'design-critique-engine'
displayName: 'Design Critique Engine'
version: '1.0.0'
description: 'Structured design critique with 7 weighted dimensions (4 conceptual + 3 technical) informed by Visual QA evidence. Automated technical audit + facilitated critique sessions.'
category: 'toolkit'
tags:
  - 'design-critique'
  - 'design-review'
  - 'visual-qa'
  - 'accessibility'
  - 'token-compliance'
  - 'rubric'
author: 'Design Intelligence System'
license: 'MIT'
repository: 'https://github.com/design-intelligence-system/design-intelligence-system'
systemVersion: '1.0.0'
entryPoints:
  cli: 'bin/design-critique.js'
  api: 'src/index.js'
  workflow: 'workflows/run-critique.yaml'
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
  - 'run:critique-session'
  - 'run:technical-audit'
  - 'calculate:score'
  - 'check:critical-defects'
outputs:
  - 'critique-report.json'
  - 'technical-audit-report.json'
  - 'action-items.md'
inputs:
  - 'Implementation deployed to test URL'
  - 'Visual QA report'
  - 'Art direction (direction.md)'
  - 'Participants: facilitator, designer, developer, PM'
examples:
  - description: 'Run facilitated critique session'
    command: 'design-critique run --project=example-fintech --url=http://localhost:3000 --qa-report=visual-qa-report.json'
  - description: 'Run automated technical audit'
    command: 'design-critique audit --project=example-fintech --url=http://localhost:3000 --qa-report=visual-qa-report.json'
  - description: 'Calculate weighted average from scores'
    command: 'design-critique score --identity=8 --hierarchy=7 --typography=9 --imagery=7 --compliance=6 --accessibility=8 --responsive=7'
references:
  - 'STANDARDS/design-critique-rubric.md'
  - 'SKILLS/visual-qa/references/inspection-capabilities.md'
  - 'SKILLS/art-direction/workflows/validate-differentiation.yaml'
changelog:
  - version: '1.0.0'
    date: '2026-12-04'
    changes: ['Initial release']
---

# Design Critique Engine Skill

Provides **structured, evidence-based design critique** combining conceptual evaluation with technical audit informed by Visual QA. Uses a 7-dimension weighted rubric.

## 7 Dimensions & Weights (Total: 8.0)

### Conceptual (Weight: 3.5)

| #   | Dimension                      | Weight | Focus                                                           |
| --- | ------------------------------ | ------ | --------------------------------------------------------------- |
| 1   | Identity & Differentiation     | 1.0    | Expresses character, distinct from competitors                  |
| 2   | Visual Hierarchy & Composition | 1.0    | Clear focal points, guides tasks, active whitespace             |
| 3   | Typography & Readability       | 1.0    | Pairing reinforces character, 45-75ch measure, line-height ≥1.5 |
| 4   | Imagery & Asset Quality        | 0.5    | Consistent with visual world, licenses verified                 |

### Technical (Weight: 4.5) — **Informed by Visual QA**

| #   | Dimension                        | Weight | Focus                                                        |
| --- | -------------------------------- | ------ | ------------------------------------------------------------ |
| 5   | Component & Token Compliance     | 1.5    | Zero hardcoded values, semantic tokens used correctly        |
| 6   | Accessibility & Inclusive Design | 2.0    | WCAG AA contrast, keyboard, focus visible, reduced motion    |
| 7   | Responsive & Cross-Device        | 1.0    | All breakpoints functional, touch targets ≥44px, no overflow |

## Scoring Scale (1-10)

| Score | Label            | Criteria                                |
| ----- | ---------------- | --------------------------------------- |
| 10    | Exemplary        | Sets new standard                       |
| 9     | Excellent        | Exceeds expectations                    |
| 8     | Strong           | Meets all, minor polish                 |
| 7     | Good             | Meets criteria, improvements identified |
| 6     | Adequate         | Meets minimum, notable gaps             |
| 5     | Below Bar        | Significant gaps                        |
| 4     | Poor             | Major issues                            |
| 3     | Critical Defect  | Fails dimension, blocks                 |
| 2     | Fundamental Flaw | Wrong approach                          |
| 1     | Unacceptable     | Complete rework                         |

## Critical Defects (Automatic Block)

- Any dimension ≤ 3
- Any Visual QA critical finding
- Any WCAG AA contrast failure
- Any keyboard trap
- Any missing focus indicator
- Any horizontal overflow on mobile
- Hardcoded token values in production

## Decision Thresholds

| Weighted Average | Decision             | Action                      |
| ---------------- | -------------------- | --------------------------- |
| ≥ 8.0            | **Pass**             | Ship, minor polish optional |
| 7.0 - 7.9        | **Conditional Pass** | Fix action items, re-verify |
| < 7.0            | **Block**            | Major revision, re-critique |
| Any ≤ 3          | **Block**            | Fix critical defect first   |

## Workflows

### Run Critique Session (`run-critique.yaml`)

Facilitated 90-minute session with 5 phases:

1. **Silent Review (15 min)** - Independent scoring with evidence
2. **Conceptual Discussion (25 min)** - Dimensions 1-4 (blur test, grayscale test)
3. **Technical Discussion (25 min)** - Dimensions 5-7 (**must reference Visual QA report**)
4. **Critical Defect Review (10 min)** - Blockers identification
5. **Synthesis (10 min)** - Weighted average, action items, decision

### Technical Audit (`technical-audit.yaml`)

Automated audit running against deployed implementation:

1. **Token Compliance** - Visual QA token compliance capability
2. **Accessibility** - axe-core WCAG 2.1 AA
3. **Responsive** - 4 breakpoints, touch targets, container queries
4. **Component API** - Valid variants/sizes/states, slot composition
5. **Performance** - CWV (LCP, CLS, INP) + asset optimization

## CLI Usage

```bash
# Run facilitated critique session
design-critique run --project=my-project --url=http://localhost:3000 --qa-report=visual-qa-report.json

# Run automated technical audit
design-critique audit --project=my-project --url=http://localhost:3000 --qa-report=visual-qa-report.json

# Calculate weighted average from scores
design-critique score --identity=8 --hierarchy=7 --typography=9 --imagery=7 --compliance=6 --accessibility=8 --responsive=7
```

## API Usage

```javascript
import {
  calculateWeightedAverage,
  determineDecision,
  checkCriticalDefects,
  generateCritiqueReport,
  parseVisualQaForCritique,
} from 'design-critique-engine';

const avg = calculateWeightedAverage({
  identity: 8,
  hierarchy: 7,
  typography: 9,
  imagery: 7,
  compliance: 6,
  accessibility: 8,
  responsive: 7,
});
// avg = 7.4

const defects = checkCriticalDefects(scores, visualQaReport);
const decision = determineDecision(avg, defects);
const report = generateCritiqueReport({
  project: 'my-project',
  url,
  scores,
  visualQaReport,
  participants,
  actionItems,
});
const qaForCritique = parseVisualQaForCritique('visual-qa-report.json');
```

## Critique Report Output

```json
{
  "artifact": {
    "type": "implementation",
    "url": "http://localhost:3000",
    "description": "Dashboard v2"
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
  "reason": "Meets minimum with improvements needed",
  "nextCritique": "2024-01-23"
}
```

## Acceptance Criteria

- [ ] All 7 dimensions scored with specific evidence
- [ ] Technical dimensions (5-7) explicitly reference Visual QA report findings
- [ ] Weighted average calculated correctly (Σ(score×weight)/8.0)
- [ ] Critical defects identified (dimension ≤3, Visual QA critical, WCAG failures, etc.)
- [ ] Decision matches threshold rules
- [ ] Action items have: dimension, description, owner, due date, verification method, priority
- [ ] Follow-up critique scheduled if conditional or block
- [ ] Technical audit runs all 5 checks with pass/fail criteria
- [ ] No "I like it" feedback - all input tied to rubric dimensions
