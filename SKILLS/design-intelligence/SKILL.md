---
name: 'design-intelligence'
displayName: 'Design Intelligence'
version: '1.0.0'
description: 'Orchestrates the 5-phase design intelligence process: Direction → Tokens → Components → Implementation → Critique'
category: 'methodology'
tags:
  - 'design-process'
  - 'orchestration'
  - 'design-system'
  - 'design-critique'
  - 'visual-qa'
author: 'Design Intelligence System'
license: 'MIT'
repository: 'https://github.com/design-intelligence-system/design-intelligence-system'
systemVersion: '1.0.0'
entryPoints:
  cli: 'bin/design-intelligence.js'
  api: 'src/index.js'
  workflow: 'workflows/run-full-process.yaml'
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
  - 'orchestrate:full-process'
  - 'orchestrate:phase'
  - 'run:critique'
  - 'check:status'
outputs:
  - 'Complete project implementation with validated design system'
  - 'Critique reports at each phase'
inputs:
  - 'Project brief'
  - 'Stakeholder access'
  - 'All skills installed and configured'
examples:
  - description: 'Run complete 5-phase process'
    command: 'design-intelligence run --project=example-fintech'
  - description: 'Run specific phase'
    command: 'design-intelligence phase 1 --project=example-fintech'
  - description: 'Run critique session'
    command: 'design-intelligence critique --project=example-fintech --url=http://localhost:3000 --qa-report=visual-qa-report.json'
  - description: 'Check phase status'
    command: 'design-intelligence status --project=example-fintech'
references:
  - 'SKILLS/design-intelligence/references/process-overview.md'
  - 'SKILLS/art-direction/workflows/complete-art-direction.yaml'
  - 'SKILLS/design-system-architect/workflows/build-all-tokens.yaml'
  - 'SKILLS/ui-ux-design/workflows/design-ia-and-flows.yaml'
  - 'SKILLS/laravel-design-implementation/workflows/generate-all-components.yaml'
  - 'SKILLS/image-research/workflows/source-assets.yaml'
  - 'SKILLS/visual-qa/workflows/full-inspection.yaml'
  - 'SKILLS/design-critique-engine/workflows/run-critique.yaml'
changelog:
  - version: '1.0.0'
    date: '2026-12-04'
    changes: ['Initial release']
---

# Design Intelligence Skill

Orchestrates the **complete 5-phase design intelligence process** from initial direction through validated implementation. This is the meta-skill that coordinates all other skills.

## 5-Phase Process

### Phase 1: Direction (Art Direction)

- **Skill:** `art-direction`
- **Workflow:** `complete-art-direction.yaml`
- **Output:** `direction.md`, `tokens/project.dtcg.json`
- **Gate:** Stakeholder sign-off, differentiation validated

### Phase 2: Tokens (Design System Architect)

- **Skill:** `design-system-architect`
- **Workflow:** `build-all-tokens.yaml`
- **Output:** Primitive, Semantic, Component tokens + Platform adapters (CSS, TW3, TW4, JS, JSON, SCSS)
- **Gate:** Token validation passes, all references resolve

### Phase 3: Components (UI/UX Design + Design System Architect)

- **Skills:** `ui-ux-design`, `design-system-architect`
- **Workflows:** `design-ia-and-flows.yaml`, `build-all-tokens.yaml` (component tokens)
- **Output:** Component token APIs, IA maps, user flows, responsive specs
- **Gate:** Component token coverage complete

### Phase 4: Implementation (Laravel Design Implementation + Image Research)

- **Skills:** `laravel-design-implementation`, `image-research`
- **Workflows:** `generate-all-components.yaml`, `generate-tailwind-configs.yaml`, `sync-assets.yaml`, `source-assets.yaml`, `optimize-assets.yaml`
- **Output:** Blade components, Tailwind configs, optimized assets, design tokens CSS
- **Gate:** Validation passes (Blade, Tailwind, Assets, Token compliance)

### Phase 5: Critique (Visual QA + Design Critique Engine)

- **Skills:** `visual-qa`, `design-critique-engine`
- **Workflows:** `full-inspection.yaml`, `run-critique.yaml`, `technical-audit.yaml`
- **Output:** Visual QA report, Critique report, Action items
- **Gate:** Weighted average ≥ 7.0, no critical defects

## Workflows

### Run Full Process (`run-full-process.yaml`)

End-to-end orchestration of all 5 phases with gates between each.

- **Duration:** 1-2 weeks (depending on project scope)
- **Parallelization:** Phases 2-3 can overlap; Phase 4 starts after Phase 2 tokens ready
- **Rollback:** Any phase failure triggers rework of that phase only

### Design Critique Session (`design-critique-session.yaml`)

Structured critique at key milestones:

- **After Phase 1:** Direction critique (conceptual only)
- **After Phase 3:** Component/token critique (conceptual + technical)
- **After Phase 4:** Implementation critique (full rubric)
- **After Phase 5:** Release critique (final validation)

## CLI Usage

```bash
# Run complete process
design-intelligence run --project=my-project

# Run specific phase
design-intelligence phase 1 --project=my-project

# Run critique at current phase
design-intelligence critique --project=my-project --url=http://localhost:3000

# Check phase status
design-intelligence status --project=my-project
```

## API Usage

```javascript
import { runFullProcess, runPhase, runCritique } from 'design-intelligence';

// Full process
const result = await runFullProcess({ project: 'my-project' });

// Single phase
await runPhase({ project: 'my-project', phase: 2 });

// Critique
const critique = await runCritique({
  project: 'my-project',
  url: 'http://localhost:3000',
  qaReport: 'visual-qa-report.json',
});
```

## Phase Gates

| Phase            | Gate Criteria                            | Blocking |
| ---------------- | ---------------------------------------- | -------- |
| 1 Direction      | Sign-off + differentiation validated     | Yes      |
| 2 Tokens         | All validations pass, references resolve | Yes      |
| 3 Components     | Token coverage complete                  | Yes      |
| 4 Implementation | All 4 validations pass                   | Yes      |
| 5 Critique       | Weighted avg ≥ 7.0, no critical defects  | Yes      |

## Acceptance Criteria

- [ ] All 5 phases complete in order
- [ ] All phase gates passed
- [ ] Visual QA report with 0 critical findings
- [ ] Design critique weighted average ≥ 7.0
- [ ] No critical defects in final critique
- [ ] All action items from critiques resolved or tracked
- [ ] Implementation deployed and validated
