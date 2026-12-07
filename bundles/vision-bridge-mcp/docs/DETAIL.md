# Vision Bridge - MCP Bundle

Local image analysis bridge for agents/chat. Provides the `analyze_image` tool via MCP (stdio transport).

## Features

- **Multi-input support**: `image_path` (absolute path), `image_data` (base64), `image_uri` (data URI: `data:image/...;base64,...`)
- **Defensive temp management**: Copies/normalizes inputs to controlled temp directory, deduplicates by SHA-256 content hash
- **Automatic cleanup**: Temp files TTL 24h, cache TTL 7 days, max 1000 entries / 1 GB
- **Multi-provider fallback (USD 0 budget)**: NVIDIA NIM (Nemotron 120B) → Gemini → Nous Portal → Local OCR (offline)
- **Resilience**: Retries with backoff (2s base), provider cooldown (10 min) on rate limits, auto-fallback
- **External instruction/context**: `instruction` parameter for caller-defined focus (no hardcoded design rules)
- **Two analysis modes**: `general` (description, text, elements, colors, layout), `ocr` (text only)
- **No API keys in config**: Uses credentials file (`GOOGLE_API_KEY`, `NVIDIA_API_KEY`, `NOUS_API_KEY`) or environment variables
- **Portable**: No DSH/Hermes coupling — works standalone with configurable cache/credentials locations

## Installation

```bash
# From repository root (generic, portable)
# Option 1: Direct Python usage (no DSH required)
cd <repo-root>/bundles/vision-bridge-mcp
pip install -r requirements.txt  # or use pyproject.toml
python scripts/vision_bridge.py --self-test

# Option 2: DSH plugin install (if using DSH)
dsh plugin --profile "$DSH_PROFILE" install-bundle "<repo-root>/bundles/vision-bridge-mcp"

# Option 3: Manual MCP config
# Add to your MCP client config:
# {
#   "command": "python",
#   "args": ["<repo-root>/bundles/vision-bridge-mcp/scripts/mcp_server.py", "--mcp"],
#   "transport": "stdio",
#   "env": {
#     "GOOGLE_API_KEY": "...",
#     "NVIDIA_API_KEY": "...",
#     "NOUS_API_KEY": "..."
#   }
# }
```

## Requirements

- Python 3.10+
- Dependencies: `mcp`, `google-genai`, `pyyaml`, `pillow`, `pytesseract` (optional, for local OCR)
- Windows OCR script included (no Tesseract install required on Windows if using PowerShell OCR)
- On Linux/macOS: `pytesseract` + system `tesseract` package required for local OCR

## Configuration

API keys can be provided via:

1. **Environment variables** (highest priority): `GOOGLE_API_KEY`, `GEMINI_API_KEY`, `NVIDIA_API_KEY`, `NOUS_API_KEY`
2. **Credentials file**: `~/.config/vision-bridge/.credentials.yaml` (or `$VISION_BRIDGE_BASE_DIR/.credentials.yaml`)
3. **`.env` file** in the same directory as the credentials file

Credentials file format (YAML):

```yaml
# ~/.config/vision-bridge/.credentials.yaml
refs:
  # Dict format
  NVIDIA_API_KEY: 'your-nvidia-nim-key'
  GOOGLE_API_KEY: 'your-gemini-key'
  NOUS_API_KEY: 'your-nous-key'
  # Or list format
  # refs:
  #   - name: NVIDIA_API_KEY
  #     value: "your-nvidia-nim-key"
  #   - name: GOOGLE_API_KEY
  #     value: "your-gemini-key"
```

Custom locations via environment variables:

- `VISION_BRIDGE_BASE_DIR` — Base directory for cache/temp/credentials (default: `~/.cache/vision-bridge` or local `.vision_bridge_cache`)
- `VISION_BRIDGE_CREDS_FILE` — Explicit credentials file path

## Usage

### As MCP Tool (from any MCP-compatible agent)

```json
{
  "tool": "mcp__vision-bridge__analyze_image",
  "arguments": {
    "image_data": "iVBORw0KGgoAAAANSUhEUgAA...", // base64 from chat paste/upload
    "provider": "auto",
    "mode": "general",
    "instruction": "Focus on navigation structure and CTA visibility"
  }
}
```

```json
{
  "tool": "mcp__vision-bridge__analyze_image",
  "arguments": {
    "image_uri": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA...",
    "provider": "auto",
    "mode": "ocr"
  }
}
```

```json
{
  "tool": "mcp__vision-bridge__analyze_image",
  "arguments": {
    "image_path": "/screenshots/landing-page.png",
    "provider": "nim",
    "model": "nvidia/nemotron-3.5-super-vl-120b-a12b",
    "mode": "general"
  }
}
```

### CLI (for testing)

```bash
# Base64 input
python scripts/vision_bridge.py --image-data "iVBORw0KGgoAAA..." --json

# Data URI input
python scripts/vision_bridge.py --image-uri "data:image/png;base64,iVBORw0KGgoAAA..." --json

# File path (copied to temp, deduplicated)
python scripts/vision_bridge.py --image screenshot.png --json

# OCR only
python scripts/vision_bridge.py --image photo.png --ocr-local --text

# With external instruction
python scripts/vision_bridge.py --image ui.png --instruction "Focus on button hierarchy and contrast" --json

# Self-test
python scripts/vision_bridge.py --self-test

# Purge cache
python scripts/vision_bridge.py --purge-cache
```

## Output Schema (mode: general)

```json
{
  "source": {
    "file": "path/to/temp/image.png",
    "size_bytes": 123456,
    "dimensions": [1920, 1080],
    "mime": "image/png",
    "file_hash": "sha256...",
    "is_temp": true
  },
  "provider": "nim",
  "model": "nvidia/nemotron-3.5-super-vl-120b-a12b",
  "mode": "general",
  "cached": false,
  "analysis": {
    "description": "Objective description of visible content",
    "text": "ALL visible text in reading order",
    "elements": [
      {"type": "button", "bbox": [x,y,w,h], "text": "Click me", "attributes": {"variant": "primary"}}
    ],
    "colors": {"dominant": ["#hex"], "background": ["#hex"], "text": ["#hex"], "accent": ["#hex"]},
    "layout": {"orientation": "landscape", "density": "balanced", "regions": [{"name": "header", "bbox": [...]}]},
    "metadata": {"has_text": true, "has_ui_elements": true, "estimated_type": "screenshot"}
  },
  "warnings": []
}
```

## Output Schema (mode: ocr)

```json
{
  "source": {...},
  "provider": "local",
  "model": "ocr-local",
  "mode": "ocr",
  "cached": false,
  "analysis": {
    "description": "Extracted text...",
    "text": "Extracted text...",
    "elements": [],
    "colors": {},
    "layout": {},
    "metadata": {"has_text": true}
  }
}
```

## Providers & Models

**Default (auto): NVIDIA Nemotron 3.5 Super VL 120B** — Best reasoning for UI analysis

| Provider                 | Default Model                            | Free Tier          | Best For                         |
| ------------------------ | ---------------------------------------- | ------------------ | -------------------------------- |
| **NVIDIA NIM** (primary) | `nvidia/nemotron-3.5-super-vl-120b-a12b` | Yes                | **UI understanding, reasoning**  |
| Gemini                   | `gemini-3.5-flash`                       | Yes (generous)     | Highest quality, complex layouts |
| Nous Portal              | `stepfun/step-3.7-flash:free`            | Yes (rate-limited) | Fast, good quality               |
| Local OCR                | Local (pytesseract/Windows OCR)          | Always free        | Offline, text-only               |

**Auto-fallback order**: NIM → Gemini → Nous → Local OCR

## Cache & Temp Management

- **Analysis cache**: `$VISION_BRIDGE_BASE_DIR/analysis_cache/`
  - Key: `SHA256(content)__provider__model__mode__instruction_hash`
  - Limits: 1000 entries, 1 GB, TTL 7 days (auto-enforced on each save)
  - Clear: `python scripts/vision_bridge.py --purge-cache`

- **Temp directory (chat images)**: `$VISION_BRIDGE_BASE_DIR/tmp/`
  - Files named by content hash (SHA-256) for deduplication
  - TTL: 24 hours (auto-cleaned on each run)
  - Same image pasted multiple times = single file on disk

## Resilience & Fallbacks

- **Retries**: Up to 2 retries per model with exponential backoff (2s, 4s)
- **Cooldown**: Provider cooled down for 10 min after 429/503 errors
- **Fallback**: Automatic skip to next provider in chain
- **Ultimate fallback**: Local OCR (no network, no API key)
- **No "model has no vision" errors**: Vision bridge handles all vision tasks

## Design-System Integration (External)

Vision bridge does **not** contain hardcoded design rules. For design audits, the caller (e.g., `/imagen-audit` command or `design-critique` skill) should:

1. Capture/upload image → get base64/data URI
2. Call `vision_bridge.analyze_image` with `instruction` containing the audit prompt
3. Receive structured JSON with description, text, elements, colors, layout
4. Apply domain-specific criteria (contrast, spacing, template risk, etc.) externally

This keeps vision bridge a clean, reusable primitive for any image interpretation task.

## Troubleshooting

- **Self-test fails**: Check Python deps and API keys in credentials file or environment
- **Local OCR missing**: On Linux/macOS, install `tesseract` system package and `pip install pytesseract`. On Windows, ensure `ocr_win.ps1` is next to `vision_bridge.py` or install Tesseract.
- **NIM 429/404**: Falls back to next provider automatically (cooldown 10 min)
- **Empty reasoning output**: Increase `NIM_MAX_TOKENS` (default 4000)
- **Cache growing**: `--purge-cache` or wait for auto-enforcement (TTL 7d, max 1GB/1000 entries)

## Credits

Based on internal vision bridge implementations, adapted as a portable, generic image interpretation bridge.
