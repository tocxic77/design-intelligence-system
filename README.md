# Design Intelligence System

> A portable, free, versionable design intelligence architecture for DSH, Hermes, and compatible agents.

[![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)](CHANGELOG.md)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%3E%3D20-brightgreen.svg)](.tool-versions)
[![pnpm](https://img.shields.io/badge/pnpm-%3E%3D9-orange.svg)](.tool-versions)
[![Cost](https://img.shields.io/badge/cost-USD%200-red.svg)](#-cost--dependencies)

---

## 🎯 Purpose

This system consolidates design intelligence capabilities into a **single, portable repository** that works across:

- **DeepSeek Harness (DSH)** — Skills + Toolkit
- **Hermes** — External skills directory + Toolkit
- **CI/CD** — Automated validation
- **Local development** — Zero-config setup

**No paid services. No vendor lock-in. No credentials in repo.**

---

## 🏗 Architecture

```
design-intelligence-system/
├── SKILLS/                    # A. Methodologies (8 skills)
│   ├── design-intelligence/           # Process orchestration
│   ├── art-direction/                 # Identity, character, differentiation
│   ├── ui-ux-design/                  # IA, composition, UX patterns
│   ├── design-system-architect/       # Tokens, components, platforms
│   ├── visual-qa/                     # Browser inspection, regression, a11y
│   ├── laravel-design-implementation/ # Blade, CSS, Tailwind 3/4
│   ├── image-research/                # Free asset sourcing, licensing
│   └── design-critique-engine/        # 7-dimension conceptual critique
├── TOOLKIT/                   # B. Executable tools (6 packages + 1 stub)
│   ├── visual-qa/                 # Playwright + axe-core + pixelmatch
│   ├── design-tokens/             # Style Dictionary v4 + DTCG
│   ├── image-research/            # Multi-source search + download
│   ├── laravel-integration/       # Blade generators, Tailwind config
│   ├── design-critique/           # Technical verification engine
│   ├── visual-regression/         # Pixelmatch baselines + reports
│   └── install/                   # [stub] DSH/Hermes installer (not in workspace)
├── STANDARDS/                 # C. Technical contracts (8 docs)
│   ├── token-levels-and-structure.md
│   ├── tailwind-adapters.md
│   ├── visual-qa-protocol.md
│   ├── image-research-protocol.md
│   ├── design-critique-rubric.md
│   ├── laravel-design-contract.md
│   ├── portability.md
│   └── versioning-policy.md
├── TEMPLATES/                 # D. Reusable starters
│   ├── project-template/
│   ├── component-template/
│   ├── visual-qa-fixture/
│   └── skill-template/
├── bundles/                   # E. MCP Bundles
│   └── vision-bridge-mcp/       # Vision Bridge (multi-provider image analysis)
├── .github/workflows/         # CI/CD validation
└── config/                    # Project identity configs
```

---

## ✨ Features

### Design Tokens (Style Dictionary v4 + DTCG)

- **Three-level architecture**: Primitive → Semantic → Component
- **Multi-platform output**: CSS, Tailwind 3, Tailwind 4, JS/TS, JSON, SCSS
- **Project-specific identities**: Select neutral ramp, define accent, inherit rest
- **Reference validation**: Build-time cross-level reference checking

### Visual QA (Playwright + axe-core + pixelmatch)

- **13 inspection capabilities**: Computed styles, geometry, DOM, typography, box model, positioning, scroll, overflow, off-viewport, overlaps, responsive, accessibility, regression
- **Real browser inspection** — not just screenshots
- **Diagnosis reports**: Evidence, confidence, probable cause, fix recommendations
- **Multi-browser**: Chromium, Firefox, WebKit × Desktop/Tablet/Mobile

### Vision Bridge (MCP Bundle)

- **Multi-provider fallback**: NVIDIA NIM → Google Gemini → Nous Portal → Local OCR
- **Input modes**: File path, base64 (`image_data`), data URI (`image_uri`)
- **Defensive copy + SHA-256 deduplication** to controlled temp directory
- **Cache with TTL + size limits**, auto-cleanup
- **External instruction/context** for caller-defined focus
- **USD 0 budget**: All providers have free tiers; local OCR as ultimate fallback
- **Platform notes**: Local OCR uses pytesseract (Linux/macOS: requires system `tesseract`; Windows: includes PowerShell OCR script)

### Image Research (Free Sources Only)

- **6 sources**: Unsplash, Pexels, Pixabay, Openverse, unDraw, SVG Repo
- **License verification**: Per-asset, automated checks
- **Assisted download**: Optimization (WebP/AVIF), LQIP, responsive widths
- **Attribution registry**: Metadata + ATTRIBUTIONS.md generation

### Laravel Integration (Blade + Tailwind 3/4)

- **Dual Tailwind adapters**: v3 (JS config) + v4 (CSS-first @theme)
- **Component library**: UI primitives, layout, composite, forms
- **Token-driven**: Zero hardcoded values in components
- **Font/SVG/Image management**: Self-hosted preferred, CDN fallback

### Design Critique Engine

- **7 conceptual dimensions**: Identity, Composition, Typography, Imagery, UX, Responsive, A11y Experience
- **Technical verification**: Token compliance, a11y, browser, performance, regression
- **Separation**: Conceptual (advisory) vs Technical (blocking)

---

## 🚀 Quick Start

### Prerequisites

- Node.js ≥ 20
- pnpm ≥ 9
- Git

```bash
# 1. Clone
git clone https://github.com/tocxic77/design-intelligence-system
cd design-intelligence-system

# 2. Install dependencies
pnpm install --frozen-lockfile

# 3. Install Playwright browsers
cd TOOLKIT/visual-qa && pnpm exec playwright install --with-deps chromium firefox webkit

# 4. Verify all validations pass
pnpm run validate:all
```

---

## 📦 Toolkit Usage

### Build Design Tokens

```bash
# All projects
cd TOOLKIT/design-tokens && pnpm run build:tokens -- --all

# Specific project
pnpm run build:tokens example-fintech

# Outputs: dist/{project}/{css,tailwind/v3,tailwind/v4,js,json,scss}/
```

### Run Visual QA

```bash
# Full inspection
cd TOOLKIT/visual-qa && pnpm run inspect -- --url=http://localhost:3000 --project=example-saas

# Specific capability
pnpm run inspect -- --capability=overflow --selector=.hero

# Regression
pnpm run regress -- --baseline=main --current=feature/login
```

### Vision Bridge (MCP)

```bash
# Analyze image by file path (primary mode)
python bundles/vision-bridge-mcp/scripts/vision_bridge.py \
  --image ./path/to/screenshot.png \
  --provider auto \
  --json

# Base64 input (image_data)
python bundles/vision-bridge-mcp/scripts/vision_bridge.py \
  --image-data "iVBORw0KGgoAAA..." \
  --json

# Data URI input (image_uri)
python bundles/vision-bridge-mcp/scripts/vision_bridge.py \
  --image-uri "data:image/png;base64,iVBORw0KGgoAAA..." \
  --json

# With custom instruction (e.g., rubric evaluation)
python bundles/vision-bridge-mcp/scripts/vision_bridge.py \
  --image ./path/to/screenshot.png \
  --instruction "Evaluate against 5-dimension rubric: Identity, Hierarchy, Typography, Images, Experience" \
  --json

# OCR only (local, no API key required)
python bundles/vision-bridge-mcp/scripts/vision_bridge.py \
  --image ./path/to/screenshot.png \
  --ocr-local \
  --text
```

**Configuration**: Set API keys via environment variables or credentials file (see `.credentials.example.yaml`):

- `NVIDIA_API_KEY` — NVIDIA NIM (nemotron-3.5-super-vl-120b-a12b)
- `GOOGLE_API_KEY` / `GEMINI_API_KEY` — Google Gemini (gemini-3.5-flash)
- `NOUS_API_KEY` — Nous Portal (stepfun/step-3.7-flash:free)

Credentials file location: `$VISION_BRIDGE_BASE_DIR/.credentials.yaml` (default: `~/.cache/vision-bridge/.credentials.yaml`) or set `VISION_BRIDGE_CREDS_FILE` explicitly.

### Research Images

```bash
# Search with context
cd TOOLKIT/image-research && pnpm run search -- --project=example-fintech --context=hero-moment-1

# Interactive review & download
pnpm run review -- --project=example-fintech

# Generate attributions
pnpm run attributions -- --project=example-fintech
```

### Laravel Integration

```bash
# Generate Blade component
cd TOOLKIT/laravel-integration && pnpm run generate:component -- --name=DataTable --type=composite

# Generate Tailwind config
pnpm run generate:tailwind -- --project=example-fintech --version=4
```

---

## 📚 Standards

| Document                                                 | Purpose                                          |
| -------------------------------------------------------- | ------------------------------------------------ |
| [Token Levels](STANDARDS/token-levels-and-structure.md)  | Primitive/Semantic/Component architecture        |
| [Tailwind Adapters](STANDARDS/tailwind-adapters.md)      | v3 (JS) + v4 (CSS-first) dual output             |
| [Visual QA Protocol](STANDARDS/visual-qa-protocol.md)    | 13 capabilities, diagnosis reports               |
| [Image Research](STANDARDS/image-research-protocol.md)   | Free sources, licensing, attribution             |
| [Design Critique](STANDARDS/design-critique-rubric.md)   | 7 conceptual + technical dimensions              |
| [Laravel Contract](STANDARDS/laravel-design-contract.md) | Blade, CSS, Tailwind 3/4 integration             |
| [Portability](STANDARDS/portability.md)                  | Portable adapters, MCP config, no vendor lock-in |

---

## 🎨 Project Systems

Project systems define **identity at semantic level** — inherits primitive tokens, overrides semantic selections.

| Project            | Character | Neutral Ramp | Accent         | Use Case                |
| ------------------ | --------- | ------------ | -------------- | ----------------------- |
| `example-saas`     | Precise   | Graphite     | Cobalt #2563eb | B2B Analytics Dashboard |
| `example-fintech`  | Warm      | Warm         | Coral #f97316  | Consumer Finance App    |
| `project-template` | —         | —            | Placeholder    | New project starter     |

> **Note**: Project system configurations are maintained in `config/project-identity.json` and generated via the design-tokens toolkit. The `PROJECT_SYSTEMS/` directory (generated assets) is not included in this repository.

---

## 🔧 Development

### Repository Structure

```
design-intelligence-system/
├── package.json              # Root workspace
├── pnpm-workspace.yaml       # TOOLKIT/* packages
├── .tool-versions            # asdf/mise: node 20.18.0, pnpm 9.12.0
├── .gitignore
├── .credentials.example.yaml # Template for credentials (see Vision Bridge)
├── eslint.config.js          # ESLint 9 flat config
├── .prettierrc               # Prettier config
├── LICENSE                   # MIT
├── CHANGELOG.md              # Keep a Changelog format
├── SKILLS/                   # 8 skills
├── TOOLKIT/                  # 6 packages (+ 1 stub)
├── STANDARDS/                # 8 technical docs
├── TEMPLATES/                # 4 template types
├── bundles/                  # MCP bundles (vision-bridge-mcp)
├── config/                   # Project identity configs
├── demo/                     # Demo HTML projects
├── resources/                # Laravel Blade components
├── scripts/                  # Utility scripts (validators, generators)
├── test/                     # Test fixtures
└── .github/workflows/        # CI validation
```

### Adding a New Skill

```bash
# 1. Copy template
cp -r TEMPLATES/skill-template SKILLS/my-new-skill

# 2. Edit SKILL.md with metadata
# 3. Add references in references/
# 4. Add workflows in workflows/
# 5. Run validation
pnpm run validate:skills
```

### Adding a New Toolkit Package

```bash
# 1. Create in TOOLKIT/
mkdir TOOLKIT/my-tool

# 2. Add package.json with workspace:* deps
# 3. Add to pnpm-workspace.yaml
# 4. Run pnpm install
# 5. Add install/verify scripts
```

---

## 🧪 Testing & Validation

```bash
# All validations
pnpm run validate:all

# Individual
pnpm run validate:skills      # SKILL.md format + structure
pnpm run validate:standards   # Markdown lint + required sections
pnpm run validate:tokens      # DTCG schema + reference resolution
pnpm run test:visual-qa       # Playwright test suite
pnpm run test:tokens          # Style Dictionary build all projects
```

### CI Pipeline (GitHub Actions)

- ✅ Dependency install (frozen lockfile)
- ✅ Skill structure validation
- ✅ Standards markdown lint + required sections
- ✅ Token build (all projects, all platforms)
- ✅ Token validation (strict: fails on missing dirs)
- ✅ Visual QA lint + format check + test
- ✅ Design tokens lint + format check + build + test
- ✅ Image research lint + format check + test
- ✅ Laravel integration lint + format check + test
- ✅ Design critique lint + format check + test
- ✅ Visual regression lint + format check + test
- ✅ Root format:check + lint

---

## 💰 Cost & Dependencies

**Budget: USD 0 — Hard Requirement**

| Category           | Tool                                                   | Cost | License         |
| ------------------ | ------------------------------------------------------ | ---- | --------------- |
| Runtime            | Node.js 20+                                            | $0   | MIT             |
| Package Manager    | pnpm 9+                                                | $0   | MIT             |
| Testing            | Playwright                                             | $0   | Apache-2.0      |
| Visual Regression  | pixelmatch + pngjs                                     | $0   | MIT             |
| Accessibility      | axe-core                                               | $0   | MPL-2.0         |
| Design Tokens      | Style Dictionary v4                                    | $0   | Apache-2.0      |
| Image Sources      | Unsplash, Pexels, Pixabay, Openverse, unDraw, SVG Repo | $0   | Various free    |
| Image Optimization | Sharp (libvips)                                        | $0   | Apache-2.0      |
| Fonts              | Google Fonts (self-host)                               | $0   | SIL OFL         |
| Icons              | Lucide, Heroicons, Tabler                              | $0   | MIT/CC0         |
| CI/CD              | GitHub Actions                                         | $0   | Free for public |

**Optional (Clearly Identified):**

- Figma MCP (Official) — Requires Figma account; read: free (6/mo Starter), write: Pro+
- 21st.dev Generative Blocks — Free tier: 1 fetch/day
- Stable Diffusion Local — Requires GPU (hardware cost)

---

## 🔒 Security

- **Zero credentials in repo** — `.env*` in `.gitignore`
- **MCP/OAuth per agent** — Each agent configures independently
- **Dependency locking** — `pnpm-lock.yaml` committed
- **Supply chain** — Renovate for patch/minor only; majors manual

---

## 📄 License

MIT License — see [LICENSE](LICENSE)

---

## 🤝 Contributing

1. Fork & clone
2. Create feature branch
3. Follow standards (run `pnpm run validate:all`)
4. Update CHANGELOG.md
5. Submit PR

See [CONTRIBUTING.md](CONTRIBUTING.md) for details.

---

## 📖 Related Work

- [Style Dictionary v4](https://styledictionary.com/)
- [Design Tokens Community Group](https://tr.designtokens.org/)
- [Playwright](https://playwright.dev/)
- [axe-core](https://github.com/dequelabs/axe-core)
- [Tailwind CSS](https://tailwindcss.com/)
- [Laravel](https://laravel.com/)

---

## 🗺 Roadmap

- [x] Skill: `art-direction` functional CLI v1 (8 commands, scene direction, visual production, evaluation)
- [x] Toolkit: `visual-regression` integrated into workspace
- [x] Toolkit: `design-critique` integrated into workspace
- [x] CI: Full validation pipeline green (validate:all, test:all, lint, format:check)
- [ ] Skill: `design-intelligence` orchestration workflows
- [ ] Skill: `art-direction` identity workshop templates
- [ ] Skill: `ui-ux-design` pattern library
- [ ] Skill: `design-system-architect` migration guides
- [ ] Toolkit: `visual-qa` diagnosis engine implementation
- [ ] Toolkit: `image-research` source adapters
- [ ] Toolkit: `laravel-integration` Blade generators
- [ ] Standards: MCP configuration guide
- [ ] Templates: Component library starter
- [ ] CI: Visual regression baseline management
- [ ] Vision Bridge: MCP server optimizations (connection pooling, streaming)

---

_Built with design intelligence — free, portable, professional._
