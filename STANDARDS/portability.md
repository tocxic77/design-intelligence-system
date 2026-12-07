# Portability — Portable Adapters & MCP Configuration

**Version:** 1.0.0

## Overview

This document defines the **portable configuration and integration patterns** for the Design Intelligence System. The system is designed to work **without vendor lock-in** — no mandatory DSH, Hermes, or any specific agent runtime. All components (skills, toolkits, MCP bundles) can be used independently in any compatible environment.

## Core Principles

1. **Zero Vendor Lock-in** — All skills, toolkits, and bundles are portable Node.js/Python packages
2. **Credential Isolation** — Zero credentials in repo; each environment manages its own MCP/auth via standard mechanisms
3. **Dependency Locking** — `pnpm-lock.yaml` committed; exact versions reproducible
4. **Explicit Configuration** — No hidden fallbacks to private paths; all config via env vars or explicit files
5. **Standards-Based Integration** — MCP (Model Context Protocol) for tool exposure; standard CLI for skills/toolkits

---

## Portable Usage (No DSH/Hermes Required)

### Skills (Node.js/ESM)

Each skill in `SKILLS/*` is a standalone ESM package with:

- `bin/*.js` — CLI entry point
- `src/index.js` — Programmatic API
- `workflows/*.yaml` — Declarative workflows (YAML)
- `references/*.md` — Reference documentation

```bash
# Run any skill directly via Node.js
node SKILLS/design-intelligence/bin/design-intelligence.js --help

# Or use pnpm from workspace root
pnpm --filter design-intelligence bin/design-intelligence.js --help
```

### Toolkits (Node.js/ESM)

Each toolkit in `TOOLKIT/*` is a standalone ESM package:

```bash
# Design Tokens
cd TOOLKIT/design-tokens
pnpm build-tokens build --project=example-fintech

# Visual QA
cd TOOLKIT/visual-qa
pnpm visual-qa inspect --help

# Image Research
cd TOOLKIT/image-research
pnpm image-research search --query="modern dashboard"

# Laravel Integration
cd TOOLKIT/laravel-integration
pnpm laravel-design generate:component --name=Button
```

### MCP Bundles (Python)

The Vision Bridge in `bundles/vision-bridge-mcp/` is a portable MCP server:

```bash
# Install Python dependencies
cd bundles/vision-bridge-mcp
pip install -r requirements.txt

# Run self-test
python scripts/vision_bridge.py --self-test

# Run as MCP server (stdio)
python scripts/mcp_server.py --mcp

# Use as CLI
python scripts/vision_bridge.py --image screenshot.png --json
```

---

## DSH Integration (Optional)

If using DeepSeek Harness, you can integrate the system as:

### Skills

```bash
# Install skills from local path
dsh skill install --from-file SKILLS/design-intelligence

# Or add to profile config (cordis.patch.yml)
# skills:
#   - name: design-intelligence
#     path: ./SKILLS/design-intelligence
```

### Toolkits

Toolkits are used as CLI tools or programmatic libraries from within DSH skills/workflows.

### MCP Bundles

```bash
# Install MCP bundle
dsh plugin install-bundle ./bundles/vision-bridge-mcp
```

**Configuration**: Vision Bridge reads credentials from:

- Environment variables: `NVIDIA_API_KEY`, `GOOGLE_API_KEY`, `NOUS_API_KEY`
- Credentials file: `$VISION_BRIDGE_BASE_DIR/.credentials.yaml` (default: `~/.cache/vision-bridge/.credentials.yaml`)
- Explicit override: `VISION_BRIDGE_CREDS_FILE`

---

## Hermes Integration (Optional)

If using Hermes, integrate as external skills:

```bash
# Add skills directory to Hermes config
# external_skills_path: ./design-intelligence-system/SKILLS
```

Toolkits and MCP bundles work the same as standalone (see above).

---

## MCP Configuration (Universal)

The Vision Bridge MCP bundle works with any MCP-compatible client:

### MCP Client Config (stdio)

```json
{
  "mcpServers": {
    "vision-bridge": {
      "command": "python",
      "args": ["./bundles/vision-bridge-mcp/scripts/mcp_server.py", "--mcp"],
      "cwd": "./design-intelligence-system",
      "env": {
        "NVIDIA_API_KEY": "your-nvidia-nim-key",
        "GOOGLE_API_KEY": "your-gemini-key",
        "NOUS_API_KEY": "your-nous-key"
      }
    }
  }
}
```

### MCP Tool: `analyze_image`

```json
{
  "tool": "mcp__vision-bridge__analyze_image",
  "arguments": {
    "image_path": "./screenshot.png",
    "provider": "auto",
    "mode": "general",
    "instruction": "Focus on navigation structure and CTA visibility"
  }
}
```

### Input Modes

| Parameter    | Format                         | Example                                   |
| ------------ | ------------------------------ | ----------------------------------------- |
| `image_path` | Absolute or relative file path | `./screenshots/landing.png`               |
| `image_data` | Base64 encoded image           | `iVBORw0KGgoAAAANSUhEUgAA...`             |
| `image_uri`  | Data URI                       | `data:image/png;base64,iVBORw0KGgoAAA...` |

### Providers & Fallback Order

1. **NVIDIA NIM** — `nvidia/nemotron-3.5-super-vl-120b-a12b` (best UI reasoning)
2. **Google Gemini** — `gemini-3.5-flash` (generous free tier)
3. **Nous Portal** — `stepfun/step-3.7-flash:free` (fast)
4. **Local OCR** — pytesseract / Windows OCR (offline, no API key)

---

## CI/CD Integration

### GitHub Actions

```yaml
# .github/workflows/validate.yml
name: Validate
on: [push, pull_request]
jobs:
  validate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v3
      - uses: actions/setup-node@v4
        with: { node-version: '20', cache: 'pnpm' }
      - run: pnpm install --frozen-lockfile
      - run: pnpm run validate:all
```

### Local Validation

```bash
# Full validation suite
pnpm run validate:all

# Individual validations
pnpm run validate:skills
pnpm run validate:standards
pnpm run validate:tokens
```

---

## Environment Variables Summary

| Variable                            | Purpose                                      | Required                                  |
| ----------------------------------- | -------------------------------------------- | ----------------------------------------- |
| `VISION_BRIDGE_BASE_DIR`            | Base directory for Vision Bridge cache/creds | No (defaults to `~/.cache/vision-bridge`) |
| `VISION_BRIDGE_CREDS_FILE`          | Explicit credentials file path               | No                                        |
| `NVIDIA_API_KEY`                    | NVIDIA NIM API key                           | For NIM provider                          |
| `GOOGLE_API_KEY` / `GEMINI_API_KEY` | Google Gemini API key                        | For Gemini provider                       |
| `NOUS_API_KEY`                      | Nous Portal API key                          | For Nous provider                         |

---

## Platform-Specific Notes

### Local OCR

| Platform | Method         | Requirements                                                |
| -------- | -------------- | ----------------------------------------------------------- |
| Linux    | pytesseract    | `apt-get install tesseract-ocr` + `pip install pytesseract` |
| macOS    | pytesseract    | `brew install tesseract` + `pip install pytesseract`        |
| Windows  | PowerShell OCR | Included script `ocr_win.ps1` (no extra install)            |

### Path Conventions

- **No hardcoded `~/.dsh` or `~/.hermes` paths** — all configurable via env vars
- **No private OneDrive/Windows paths** — all paths relative to repo root or standard platform cache dirs
- **Cross-platform temp/cache** — uses `os.tmpdir()` / platform-appropriate cache dirs

---

## Migration from DSH/Hermes-Specific Setup

If you previously used DSH/Hermes-specific installers:

1. **Skills**: Use `dsh skill install` or add to Hermes `external_skills_path`
2. **Toolkits**: Run directly via `pnpm --filter <toolkit> <command>`
3. **Vision Bridge**: Configure via MCP client config (see above) or use as CLI
4. **Credentials**: Move from `~/.dsh/.credentials.yaml` to `$VISION_BRIDGE_BASE_DIR/.credentials.yaml` or environment variables

---

## Verification Checklist

- [ ] `pnpm install --frozen-lockfile` works in clean environment
- [ ] `pnpm run validate:all` passes
- [ ] `python bundles/vision-bridge-mcp/scripts/vision_bridge.py --self-test` passes
- [ ] No references to private paths (`C:\Users\...`, `~/OneDrive...`, `~/.dsh...`) in tracked files
- [ ] All skills/toolkits run via direct Node.js/Python invocation
- [ ] MCP bundle works with standard MCP client config

---

_This document replaces the former DSH/Hermes installer documentation. The installer scripts (`dsh-discover.sh`, `dsh-install.sh`, etc.) were never implemented and have been removed from the codebase. For agent-specific integration, use the patterns above._
