---
name: "art-direction"
displayName: "Art Direction"
version: "1.0.0"
description: "Define visual character, neutral ramp, accent, typography, signature elements, moments, world, and differentiation validation"
category: "methodology"
tags:
  - "art-direction"
  - "visual-identity"
  - "brand-character"
  - "design-tokens"
  - "differentiation"
author: "Design Intelligence System"
license: "MIT"
repository: "https://github.com/design-intelligence-system/design-intelligence-system"
systemVersion: "1.0.0"
entryPoints:
  cli: "bin/art-direction.js"
  api: "src/index.js"
  workflow: "workflows/complete-art-direction.yaml"
configSchema:
  type: "object"
  properties:
    project:
      type: "string"
      description: "Project system name (e.g., example-fintech)"
    outputDir:
      type: "string"
      description: "Output directory for generated artifacts"
  required: ["project"]
capabilities:
  - "define:character"
  - "select:neutral-ramp"
  - "define:accent"
  - "define:typography"
  - "define:signatures"
  - "define:moments"
  - "define:world"
  - "validate:differentiation"
outputs:
  - "direction.md"
  - "tokens/project.dtcg.json"
inputs:
  - "project brief"
  - "stakeholder interviews"
  - "competitor analysis"
examples:
  - description: "Run complete art direction process"
    command: "art-direction run --project=example-fintech"
  - description: "Run single workflow"
    command: "art-direction workflow define-character --project=example-fintech"
  - description: "Validate differentiation"
    command: "art-direction validate --project=example-fintech"
references:
  - "SKILLS/art-direction/references/editorial-examples.md"
  - "SKILLS/art-direction/references/saas-examples.md"
  - "SKILLS/art-direction/references/corporate-examples.md"
  - "SKILLS/art-direction/references/technology-examples.md"
  - "STANDARDS/token-levels-and-structure.md"
changelog:
  - version: "1.0.0"
    date: "2026-12-04"
    changes: ["Initial release"]

---

# Art Direction Skill

Defines the **visual character and identity** of a project through a structured 8-step process. Outputs a complete `direction.md` that drives all downstream token generation and component design.

## Workflows

### 1. Define Character (`define-character.yaml`)
Establishes the project's personality archetype, voice, and emotional targets.
- **Inputs:** Project brief, stakeholder interviews, competitor analysis
- **Outputs:** Character archetype, personality traits, voice attributes, emotional goals

### 2. Select Neutral Ramp (`select-neutral-ramp.yaml`)
Chooses the foundational grayscale that underpins the entire system.
- **Options:** Graphite, Slate, Zinc, Neutral, Stone, custom
- **Criteria:** Warmth/coolness alignment with character, contrast range, accessibility

### 3. Define Accent (`define-accent.yaml`)
Selects the primary brand color and builds its harmonic relationships.
- **Process:** Hue selection → Saturation/luminance → Harmony generation → Accessibility validation
- **Outputs:** Accent primary, on-primary, hover, active, secondary, semantic mappings

### 4. Define Typography (`define-typography.yaml`)
Pairs heading and body fonts that reinforce character.
- **Criteria:** Character alignment, readability, language support, variable font availability
- **Outputs:** Font families, scale, weights, line heights, letter spacings

### 5. Define Signature Elements (`define-signature-elements.yaml`)
Establishes the 4 distinctive visual markers: corners, shadows, motion, focus.
- **Corners:** Radius scale with character
- **Shadows:** Elevation system with personality
- **Motion:** Duration/easing curves with character
- **Focus:** Ring style unique to brand

### 6. Define Moments (`define-moments.yaml`)
Identifies 3-5 signature visual moments that express the character.
- **Types:** Hero, Empty State, Error, Success, Onboarding, Data Visualization
- **Each moment:** Visual treatment, image query, component composition, motion choreography

### 7. Define World (`define-world.yaml`)
Creates the cohesive visual environment: materials, lighting, atmosphere, composition rules.
- **Materials:** Paper, glass, metal, fabric, etc.
- **Lighting:** Natural, studio, dramatic, ambient
- **Atmosphere:** Clean, warm, cool, textured
- **Composition:** Grid, asymmetry, density, whitespace philosophy

### 8. Validate Differentiation (`validate-differentiation.yaml`)
Ensures the direction is meaningfully distinct from competitors.
- **Methods:** Blur test, Grayscale test, Competitor matrix, Attribute mapping
- **Threshold:** Must score "distinct" on ≥3 of 5 differentiation attributes

### 9. Complete Art Direction (`complete-art-direction.yaml`)
End-to-end orchestration running all 8 workflows in sequence.
- **Duration:** 4-8 hours
- **Output:** Complete `direction.md` + `tokens/project.dtcg.json`

## CLI Usage
```bash
# Run complete art direction
art-direction run --project=my-project

# Run single workflow
art-direction workflow define-character --project=my-project

# Validate existing direction
art-direction validate --project=my-project
```

## API Usage
```javascript
import { runArtDirection, validateDirection } from 'art-direction';

const direction = await runArtDirection({ project: 'my-project' });
const validation = validateDirection(direction);
```

## Output: direction.md
```markdown
# Art Direction: Project Name

## Character
- Archetype: The Craftsman
- Traits: Precise, Warm, Trustworthy
- Voice: Clear, Encouraging, Expert

## Neutral Ramp: Graphite
- Selected for: Warmth, accessibility, timelessness

## Accent: Blue 600 (#2563eb)
- Harmony: Monochromatic + split-complementary
- Accessibility: 4.5:1 on white, 7:1 on dark

## Typography
- Heading: Geist (variable, geometric, technical warmth)
- Body: Inter (variable, readable, neutral)
- Mono: JetBrains Mono

## Signature Elements
- Corners: 8px base (approachable precision)
- Shadows: Soft, layered, warm undertones
- Motion: 200ms standard, decelerate easing
- Focus: 3px ring, accent color, 2px offset

## Moments
1. Hero: "Command Center" - Clean dashboard with subtle depth
2. Empty State: "Blank Canvas" - Encouraging illustration + action
3. Error: "Guardrail" - Clear, non-alarming, actionable

## World
- Materials: Matte paper, frosted glass, brushed aluminum
- Lighting: Top-left natural, soft shadows
- Atmosphere: Calm, focused, spacious
```

## Acceptance Criteria
- [ ] All 8 workflows complete
- [ ] Direction.md created with all sections
- [ ] Project token overrides generated
- [ ] Differentiation validated (passes blur/grayscale tests)
- [ ] Accessibility verified (accent contrast ≥ 4.5:1)
- [ ] Variable fonts confirmed available
- [ ] Stakeholder sign-off documented