---
name: 'ui-ux-design'
displayName: 'UI/UX Design'
version: '1.0.0'
description: 'Design information architecture, user flows, responsive behavior, and micro-interactions'
category: 'methodology'
tags:
  - 'information-architecture'
  - 'user-flows'
  - 'responsive-design'
  - 'micro-interactions'
  - 'accessibility'
author: 'Design Intelligence System'
license: 'MIT'
repository: 'https://github.com/design-intelligence-system/design-intelligence-system'
systemVersion: '1.0.0'
entryPoints:
  cli: 'bin/ui-ux-design.js'
  api: 'src/index.js'
  workflow: 'workflows/design-ia-and-flows.yaml'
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
  - 'design:ia'
  - 'design:flows'
  - 'design:responsive'
  - 'design:interactions'
outputs:
  - 'ia-map.md'
  - 'user-flows.md'
  - 'responsive-spec.md'
  - 'interaction-specs.md'
inputs:
  - 'direction.md'
  - 'component tokens'
  - 'project requirements'
examples:
  - description: 'Design IA and flows'
    command: 'ui-ux-design ia --project=example-fintech'
  - description: 'Design interactions'
    command: 'ui-ux-design interactions --project=example-fintech'
  - description: 'Generate responsive spec'
    command: 'ui-ux-design responsive --project=example-fintech'
  - description: 'Validate flows'
    command: 'ui-ux-design validate --project=example-fintech'
references:
  - 'SKILLS/ui-ux-design/references/flow-design.md'
  - 'SKILLS/ui-ux-design/references/responsive-behavior.md'
  - 'STANDARDS/visual-qa-protocol.md'
  - 'SKILLS/art-direction/references/corporate-examples.md'
  - 'SKILLS/art-direction/references/technology-examples.md'
changelog:
  - version: '1.0.0'
    date: '2026-12-04'
    changes: ['Initial release']
---

# UI/UX Design Skill

Designs the **structural and behavioral layer** of the product: information architecture, user flows, responsive behavior, and micro-interactions. Works from art direction to create usable, accessible interfaces.

## Workflows

### Design IA and Flows (`design-ia-and-flows.yaml`)

Creates the information architecture and user flows.

- **Inputs:** Art direction (character, moments), project requirements, user research
- **Process:**
  1. Content inventory & audit
  2. Sitemap (hierarchy + navigation)
  3. User flows (primary + edge cases)
  4. Wireflows (wireframes + flow arrows)
  5. State matrix (empty, loading, error, partial, success)
- **Outputs:** `ia-map.md`, `user-flows.md`, `wireflows/`, `state-matrix.md`

### Design Interactions (`design-interactions.yaml`)

Specifies micro-interactions and motion behavior for all components.

- **Inputs:** Component tokens, signature moments, motion tokens
- **Process:**
  1. Interaction inventory per component
  2. Motion specification (duration, easing, properties)
  3. Feedback design (hover, active, focus, loading, success, error)
  4. Accessibility compliance (keyboard, reduced-motion, touch targets)
- **Outputs:** `interaction-specs.md`, `motion-tokens.yaml`, `reduced-motion.yaml`

## References

### Flow Design (`references/flow-design.md`)

- Task flow notation and conventions
- Wireflow standards
- State matrix template
- Edge case handling patterns

### Responsive Behavior (`references/responsive-behavior.md`)

- Breakpoint strategy (mobile, tablet, desktop, wide)
- Container query patterns
- Fluid typography (clamp)
- Layout adaptation vs scaling
- Touch target requirements (44×44px minimum)

## CLI Usage

```bash
# Design IA and flows
ui-ux-design ia --project=my-project

# Design interactions
ui-ux-design interactions --project=my-project

# Generate responsive spec
ui-ux-design responsive --project=my-project

# Validate flows
ui-ux-design validate --project=my-project
```

## API Usage

```javascript
import { designIA, designInteractions, validateFlows } from 'ui-ux-design';

const ia = await designIA({ project: 'my-project', direction: directionMd });
const interactions = await designInteractions({ project: 'my-project', tokens });
const validation = validateFlows({ project: 'my-project' });
```

## Output Artifacts

### IA Map (`ia-map.md`)

```markdown
# Information Architecture: Project Name

## Sitemap

- Dashboard
  - Overview
  - Analytics
  - Reports
- Projects
  - List
  - Detail
    - Tasks
    - Timeline
    - Team
- Settings
  - Profile
  - Team
  - Billing

## Navigation

- Primary: Sidebar (collapsible)
- Secondary: Tabs within sections
- Tertiary: Breadcrumbs + actions

## Content Inventory

[Page] [Content Types] [Priority] [Notes]
```

### User Flows (`user-flows.md`)

```markdown
# User Flows: Project Name

## Primary: Create Project

1. Dashboard → Click "New Project"
2. Modal: Name, Template, Team
3. Validate → Create
4. Redirect to Project Detail
5. Empty State: "Add your first task"

## Edge: Invite Team Member

1. Settings → Team → Invite
2. Email sent → Pending state
3. Accept → Active member
4. Notification to inviter
```

### Responsive Spec (`responsive-spec.md`)

```markdown
# Responsive Behavior: Project Name

## Breakpoints

- Mobile: < 640px (1 col, stacked)
- Tablet: 640-1023px (2 col, sidebar collapsed)
- Desktop: 1024-1535px (3 col, sidebar expanded)
- Wide: ≥ 1536px (4 col, max-width container)

## Container Queries

- Card grid: @container (min-width: 300px) 2-col
- Data table: @container (min-width: 800px) horizontal scroll

## Fluid Typography

- Heading XL: clamp(2rem, 5vw, 3.75rem)
- Body: clamp(0.875rem, 1vw, 1rem)

## Touch Targets

- All interactive: min 44×44px
- Spacing between: min 8px
```

## Acceptance Criteria

- [ ] IA map complete with sitemap, navigation, content inventory
- [ ] Primary user flows documented (happy path + 2 edge cases each)
- [ ] Wireflows for complex flows
- [ ] State matrix covers all component states
- [ ] Responsive spec defines all 4 breakpoints
- [ ] Container queries specified where applicable
- [ ] Fluid typography with clamp()
- [ ] Touch targets ≥ 44px verified
- [ ] Interaction specs for all components
- [ ] Motion tokens referenced (no hardcoded values)
- [ ] Reduced-motion equivalents defined
- [ ] Accessibility compliance documented
