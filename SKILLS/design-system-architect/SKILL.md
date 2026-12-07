---
name: 'design-system-architect'
displayName: 'Design System Architect'
version: '1.0.0'
description: 'Build and manage design tokens at 3 levels (primitive, semantic, component) with multi-platform adapters (CSS, Tailwind 3/4, JS, JSON, SCSS)'
category: 'toolkit'
tags:
  - 'design-tokens'
  - 'style-dictionary'
  - 'dtcg'
  - 'tailwind'
  - 'platform-adapters'
  - 'token-versioning'
author: 'Design Intelligence System'
license: 'MIT'
repository: 'https://github.com/design-intelligence-system/design-intelligence-system'
systemVersion: '1.0.0'
entryPoints:
  cli: 'bin/design-system-architect.js'
  api: 'src/index.js'
  workflow: 'workflows/build-all-tokens.yaml'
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
  - 'build:primitive-tokens'
  - 'build:semantic-tokens'
  - 'build:component-tokens'
  - 'generate:platform-adapters'
  - 'validate:tokens'
  - 'migrate:tokens'
outputs:
  - 'tokens/primitive/*.dtcg.json'
  - 'tokens/semantic/*.dtcg.json'
  - 'tokens/component/*.dtcg.json'
  - 'dist/{project}/css/variables.css'
  - 'dist/{project}/tailwind-v3/tailwind.config.js'
  - 'dist/{project}/tailwind-v4/theme.css'
  - 'dist/{project}/js/tokens.js'
  - 'dist/{project}/json/tokens.json'
  - 'dist/{project}/scss/_tokens.scss'
  - 'version.json'
  - 'CHANGELOG.md'
inputs:
  - 'direction.md'
  - 'tokens/project.dtcg.json'
  - 'signature elements'
examples:
  - description: 'Build all tokens for project'
    command: 'design-system-architect build --project=example-fintech'
  - description: 'Build specific level'
    command: 'design-system-architect build:primitive --project=example-fintech'
  - description: 'Generate adapters'
    command: 'design-system-architect adapters --project=example-fintech --platforms=css,tailwind-v3,tailwind-v4'
  - description: 'Validate tokens'
    command: 'design-system-architect validate --project=example-fintech --level=all'
  - description: 'Migrate tokens'
    command: 'design-system-architect migrate --project=example-fintech --from=1.0.0 --to=2.0.0'
references:
  - 'SKILLS/design-system-architect/references/primitive-tokens.md'
  - 'SKILLS/design-system-architect/references/semantic-tokens.md'
  - 'SKILLS/design-system-architect/references/component-tokens.md'
  - 'SKILLS/design-system-architect/references/platform-adapters.md'
  - 'SKILLS/design-system-architect/references/migration-guides.md'
  - 'SKILLS/design-system-architect/references/versioning.md'
  - 'STANDARDS/token-levels-and-structure.md'
  - 'STANDARDS/tailwind-adapters.md'
changelog:
  - version: '1.0.0'
    date: '2026-12-04'
    changes: ['Initial release']
---

# Design System Architect Skill

Builds and manages the **complete token architecture** at three levels with multi-platform output. Uses Style Dictionary v4 with DTCG format tokens.

## Token Levels

### Level 1: Primitive Tokens (`primitive-tokens.md`)

Raw, indivisible values. No references.

- Color: 4 neutral ramps + 10 hue ramps (10 steps each)
- Typography: Font families, weights, sizes, line heights, letter spacings
- Spacing: 0-32 scale (4px base)
- Border: Radius + width scales
- Shadow: Elevation + focus ring
- Motion: Duration + easing
- Breakpoints: Mobile, tablet, desktop, wide
- Z-Index: Base through toast

### Level 2: Semantic Tokens (`semantic-tokens.md`)

Meaning assigned to primitives. Dark/light for colors. Reference primitives only.

- Color: Background, text, accent, border, status (all dark/light)
- Spacing: Component + layout
- Border: Component radius
- Shadow: Elevation + focus ring
- Typography: Semantic font families, weights, sizes, line heights, letter spacings
- Motion: Semantic duration + easing
- Breakpoints: Named breakpoints
- Z-Index: Semantic layers
- Max Width: Content width constraints

### Level 3: Component Tokens (`component-tokens.md`)

Component-specific APIs. Reference semantic only.

- Root styles, variants, sizes, states, slots
- Per component: button, input, badge, avatar, card, container, grid, stack, modal, toast, navigation, data-table, form-field, select, checkbox, radio, textarea

## Platform Adapters (`platform-adapters.md`)

| Platform    | Format            | Output                                      |
| ----------- | ----------------- | ------------------------------------------- |
| CSS         | Custom Properties | `variables.css` (:root + .dark)             |
| Tailwind v3 | JS Config         | `tailwind.config.js` + `tailwind.preset.js` |
| Tailwind v4 | CSS @theme        | `theme.css` + `globals.css`                 |
| JavaScript  | ESM + CJS         | `tokens.js` + `tokens.cjs`                  |
| JSON        | Flat              | `tokens.json`                               |
| SCSS        | Sass Map          | `_tokens.scss` + helpers                    |

## Workflows

### Build All Tokens (`build-all-tokens.yaml`)

Orchestrates full token build pipeline.

1. Load project overrides (`tokens.dtcg.json`)
2. Build primitive tokens
3. Build semantic tokens (with project overrides)
4. Build component tokens
5. Generate all platform adapters
6. Validate all outputs
7. Write version.json + CHANGELOG.md

### Build Primitive Tokens (`build-primitive-tokens.yaml`)

Generates primitive tokens from art direction or defaults.

- Input: Neutral ramp selection, accent hue, font selections
- Output: `tokens/primitive/*.dtcg.json`

### Build Semantic Tokens (`build-semantic-tokens.yaml`)

Generates semantic tokens from primitives + project overrides.

- Input: Primitive tokens + `tokens.dtcg.json` (project)
- Output: `tokens/semantic/*.dtcg.json`

### Build Component Tokens (`build-component-tokens.yaml`)

Generates component token APIs from signature elements + character.

- Input: Semantic tokens + art direction (corners, shadows, motion, focus)
- Output: `tokens/component/*.dtcg.json`

### Generate Platform Adapters (`generate-platform-adapters.yaml`)

Transforms semantic + component tokens to all platforms.

- Input: Built tokens
- Output: `dist/{project}/{platform}/`

### Validate Tokens (`validate-tokens.yaml`)

Validates all token levels and cross-level references.

- Primitive: No references, complete scales
- Semantic: Only primitive refs, dark/light complete
- Component: Only semantic refs, variant/size/state complete
- Cross-level: All references resolve, no orphans

### Migrate Tokens (`migrate-tokens.yaml`)

Runs versioned migrations between token versions.

- Token renames, structure changes, new required tokens
- Idempotent, reversible, with backup
- Updates version.json + CHANGELOG.md

## CLI Usage

```bash
# Build all tokens for project
design-system-architect build --project=my-project

# Build specific level
design-system-architect build:primitive --project=my-project
design-system-architect build:semantic --project=my-project
design-system-architect build:component --project=my-project

# Generate adapters
design-system-architect adapters --project=my-project --platforms=css,tailwind-v3,tailwind-v4,js,json,scss

# Validate
design-system-architect validate --project=my-project --level=all

# Migrate
design-system-architect migrate --project=my-project --from=1.0.0 --to=2.0.0

# Check drift
design-system-architect drift --project=my-project
```

## API Usage

```javascript
import {
  buildTokens,
  generateAdapters,
  validateTokens,
  migrateTokens,
} from 'design-system-architect';

const tokens = await buildTokens({ project: 'my-project' });
const adapters = await generateAdapters({
  project: 'my-project',
  platforms: ['css', 'tailwind-v3', 'tailwind-v4'],
});
const validation = await validateTokens({ project: 'my-project' });
const migration = await migrateTokens({ project: 'my-project', from: '1.0.0', to: '2.0.0' });
```

## Output Structure

```
dist/my-project/
├── css/
│   └── variables.css
├── tailwind-v3/
│   ├── tailwind.config.js
│   └── tailwind.preset.js
├── tailwind-v4/
│   ├── theme.css
│   └── globals.css
├── js/
│   ├── tokens.js (ESM)
│   └── tokens.cjs (CJS)
├── json/
│   └── tokens.json
├── scss/
│   └── _tokens.scss
└── version.json
```

## Acceptance Criteria

- [ ] Primitive tokens: 8 categories, complete scales, no references
- [ ] Semantic tokens: 10 categories, dark/light complete, primitive refs only
- [ ] Component tokens: All components, variant/size/state complete, semantic refs only
- [ ] All 6 platform adapters generated correctly
- [ ] CSS: :root + .dark, all tokens as custom properties
- [ ] Tailwind v3: theme.extend with CSS var refs, darkMode: 'class', preset with content paths
- [ ] Tailwind v4: @theme with all tokens, @custom-variant dark, @utility definitions
- [ ] JS: ESM + CJS, flat structure, TypeScript types
- [ ] JSON: Flat keys, all tokens present
- [ ] SCSS: Map + helpers, all tokens accessible
- [ ] Validation passes all levels
- [ ] Version.json + CHANGELOG.md updated
