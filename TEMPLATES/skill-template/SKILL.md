---
# SKILL.md — Standard Frontmatter
# All fields required unless marked optional
# Place this file at SKILLS/{skill-name}/SKILL.md

name: "skill-name"                    # kebab-case, unique, matches directory name
displayName: "Skill Display Name"     # Human-readable
version: "1.0.0"                      # SemVer, independent of system version
description: "One-line description of what this skill does and when to use it."
category: "methodology"               # methodology | toolkit | integration
tags:                                 # For discovery/filtering
  - "design"
  - "tokens"
  - "visual-qa"
author: "Design Intelligence System"
license: "MIT"
repository: "https://github.com/your-org/design-intelligence-system"
systemVersion: "1.0.0"                # Minimum design-intelligence-system version required

# Dependencies on other skills (optional)
dependencies:
  - "design-system-architect"         # Required skill names
  - "visual-qa"

# Compatibility
compatibility:
  dsh: ">=1.0.0"                      # DSH version range
  hermes: ">=1.0.0"                   # Hermes version range
  node: ">=20.0.0"
  pnpm: ">=9.0.0"

# Entry points (how the skill is invoked)
entryPoints:
  cli: "bin/skill-name"               # Relative to skill directory
  api: "src/index.js"                 # For programmatic use
  workflow: "workflows/main.yaml"     # For orchestration

# Configuration schema (JSON Schema for skill config)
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

# Capabilities this skill provides
capabilities:
  - "generate:tokens"
  - "inspect:visual"
  - "research:images"

# What this skill produces
outputs:
  - "tokens.dtcg.json"
  - "visual-qa-report.json"
  - "asset-metadata.json"

# What this skill consumes
inputs:
  - "direction.md"
  - "tokens/semantic/*.dtcg.json"

# Examples of usage
examples:
  - description: "Build tokens for project"
    command: "skill-name build --project=example-fintech"
  - description: "Run visual inspection"
    command: "skill-name inspect --url=http://localhost:3000"

# Related documentation
references:
  - "STANDARDS/token-levels-and-structure.md"
  - "STANDARDS/visual-qa-protocol.md"

# Changelog for this skill
changelog:
  - version: "1.0.0"
    date: "2026-12-04"
    changes: ["Initial release"]

---

# Skill Name

> Brief description of the skill's purpose and scope.

## When to Use

- Use case 1
- Use case 2
- Use case 3

## Responsibilities

| Area | Responsibility | Not Responsible For |
|------|----------------|---------------------|
| Tokens | Define semantic aliases | Creating primitive values |
| Components | Specify component token APIs | Implementing Blade components |

## Workflows

### Workflow: [Name]

**Trigger**: When X happens
**Input**: [Input description]
**Output**: [Output description]
**Steps**:
1. Step one
2. Step two
3. Step three

## Configuration

Describe configuration options, environment variables, and defaults.

## Integration

How this skill works with other skills in the system.

## Testing

How to validate the skill works correctly.

## Troubleshooting

Common issues and solutions.