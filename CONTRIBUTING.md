# Contributing to Design Intelligence System

Thank you for contributing! This project follows a strict **USD 0 budget** and **zero credentials in repo** policy.

## Quick Start

```bash
# 1. Fork & clone
git clone https://github.com/tocxic77/design-intelligence-system
cd design-intelligence-system

# 2. Install
pnpm install --frozen-lockfile
cd TOOLKIT/visual-qa && pnpm exec playwright install --with-deps chromium

# 3. Validate before committing
pnpm run validate:all
```

## Development Workflow

1. **Create a feature branch** from `main`
2. **Follow standards** — all code/docs must pass `pnpm run validate:all`
3. **Update CHANGELOG.md** using [Keep a Changelog](https://keepachangelog.com/) format
4. **Run tests** — `pnpm run test:visual-qa` and `pnpm run test:tokens`
5. **Submit PR** with clear description and linked issues

## Code Standards

| Area         | Standard                                                               |
| ------------ | ---------------------------------------------------------------------- |
| Skills       | `SKILL.md` with valid metadata, `references/`, `workflows/`            |
| Standards    | Markdown, required sections, no broken links                           |
| Tokens       | DTCG schema (`$value`, `$type`, `$description`), reference resolution  |
| Visual QA    | Playwright + axe-core + pixelmatch, diagnosis reports                  |
| Tokens Build | Style Dictionary v4, all platforms (CSS, Tailwind 3/4, JS, JSON, SCSS) |

## What NOT to Commit

- ❌ Credentials, API keys, `.env*`, `.credentials.yaml`
- ❌ Generated assets: `captures/`, `dist/`, `PROJECT_SYSTEMS/`, `node_modules/`
- ❌ Audit reports: `PRE_D1_6_*`, `D1_6_*`, `FASE_C_*`, `audit-artifacts/`
- ❌ Debug scripts: `*-revalidation.mjs`, `*debug*.mjs`, `*investigate*.mjs`
- ❌ IDE configs: `.vscode/`, `.idea/`
- ❌ OS files: `.DS_Store`, `Thumbs.db`

## Vision Bridge

If modifying `bundles/vision-bridge-mcp/`:

- No hardcoded API keys — read from `~/.dsh/.credentials.yaml` refs
- Support all providers: NVIDIA NIM → Gemini → Nous → Windows OCR
- Maintain SHA-256 deduplication and cache TTL logic
- Test with `--provider auto --json` output format

## License

By contributing, you agree your contributions will be licensed under the MIT License.

---

**Questions?** Open an issue or discussion on GitHub.
