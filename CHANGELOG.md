# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-12-04

### Added

- **Architecture**: Complete portable design intelligence system structure
- **Skills (7)**: design-intelligence, art-direction, ui-ux-design, design-system-architect, visual-qa, laravel-design-implementation, image-research
- **Toolkit (4 packages)**: visual-qa, design-tokens, image-research, laravel-integration
- **Standards (7 docs)**: token-levels, tailwind-adapters, visual-qa-protocol, image-research-protocol, design-critique-rubric, laravel-design-contract, portability-dsh-hermes
- **Templates (4 types)**: project-template, component-template, visual-qa-fixture, skill-template
- **Project Systems (3)**: example-saas, example-fintech, project-template
- **Installers**: DSH (discover/install/verify/uninstall) and Hermes (discover/install/verify)
- **CI/CD**: GitHub Actions for validation across DSH and Hermes
- **Versioning**: SemVer policy, lockfile, tool-versions, changelog format
- **Documentation**: Comprehensive README with quick start guides

### Standards Established

- **Token Levels**: Primitive → Semantic → Component three-level architecture with DTCG format
- **Tailwind Dual Adapters**: v3 (JS config) + v4 (CSS-first @theme) from same semantic tokens
- **Visual QA Protocol**: 13 inspection capabilities with diagnosis reports (evidence, confidence, cause, fix)
- **Image Research Protocol**: 6 free sources, license verification, assisted download, attribution registry
- **Design Critique Rubric**: 7 conceptual dimensions (5-point scale) + technical verification (Pass/Fail)
- **Laravel Design Contract**: Blade components, CSS variables, Tailwind 3/4, font/SVG/image management
- **Portability**: Idempotent installers, config protection, rollback, credential isolation

### Integrated from Phase 1 Labs

- **visual-qa-lab**: 48 passing tests (8 browsers × 6 capabilities) → TOOLKIT/visual-qa
- **design-tokens-lab**: 4 projects × 5 platforms (CSS, Tailwind, JS, JSON, SCSS) → TOOLKIT/design-tokens
- **FIGMA_MCP_EVALUATION.md** → STANDARDS/ (referenced)
- **FASE_1_INFORME_EJECUCION.md** → CHANGELOG history

### Security & Compliance

- Zero credentials in repository
- USD 0 budget enforced (no paid services, no commercial APIs)
- All dependencies open source with permissive licenses
- pnpm-lock.yaml committed for reproducible builds
- .tool-versions for Node/pnpm pinning

---

## [Unreleased]

### Planned for 1.1.0

- Skill implementations (SKILL.md + workflows for all 7 skills)
- Toolkit package implementations:
  - visual-qa: diagnosis engine, confidence scoring, HTML/Markdown reporters
  - design-tokens: Tailwind v4 adapter completion, token validation transforms
  - image-research: source adapters (Unsplash, Pexels, Pixabay, Openverse, unDraw, SVG Repo)
  - laravel-integration: Blade component generators, Tailwind config generators
- Template implementations (project, component, visual-qa-fixture)
- CI: Visual regression baseline management
- Standards: MCP configuration guide

### Planned for 1.2.0

- Design Critique Engine: automated rubric scoring from Visual QA findings
- Image Research: batch optimization pipeline, CDN upload helpers
- Laravel Integration: component library starter kit (UI + Layout + Composite)
- Hermes: skill marketplace publishing workflow

---

## Migration Notes

### From Phase 1 Labs

If you were using the original labs directly:

| Old Path                                        | New Path                                                                      |
| ----------------------------------------------- | ----------------------------------------------------------------------------- |
| `visual-qa-lab/`                                | `design-intelligence-system/TOOLKIT/visual-qa/`                               |
| `design-tokens-lab/`                            | `design-intelligence-system/TOOLKIT/design-tokens/`                           |
| `visual-qa-lab/tests/utils/visual-qa.js`        | `TOOLKIT/visual-qa/src/inspector.js` (refactored)                             |
| `design-tokens-lab/style-dictionary.config.js`  | `TOOLKIT/design-tokens/style-dictionary.config.js`                            |
| `design-tokens-lab/tokens/core/*.dtcg.json`     | `TOOLKIT/design-tokens/tokens/primitive/*.dtcg.json` + `semantic/*.dtcg.json` |
| `design-tokens-lab/tokens/projects/*.dtcg.json` | `PROJECT_SYSTEMS/*/tokens.dtcg.json`                                          |

The original labs at `../visual-qa-lab/` and `../design-tokens-lab/` are **preserved unchanged** — this system integrates them as toolkit packages.
