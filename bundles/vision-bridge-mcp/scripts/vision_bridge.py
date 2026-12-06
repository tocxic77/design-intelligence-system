#!/usr/bin/env python3
"""Vision Bridge - Portable Image analysis bridge for agents/chat.

MCP Server providing analyze_image tool with multi-provider fallback:
  1. NVIDIA NIM (nemotron-3.5-super-vl-120b-a12b) - free tier, reasoning, best for UI
  2. Google Gemini (gemini-3.5-flash) - generous free tier, high quality
  3. Nous Portal (stepfun/step-3.7-flash:free) - free, fast
  4. Windows OCR (local, no network) - last resort

Capabilities:
  - Accepts image_path, image_data (base64), or image_uri (data:image/...;base64,...)
  - Defensive copy + deduplication by SHA-256 to controlled temp directory
  - Automatic temp cleanup (TTL) and cache limits (TTL + max size)
  - External instruction/context parameter for caller-defined focus
  - Retries with backoff, provider cooldown on rate limits, auto-fallback
  - No hardcoded design/art rules — caller provides prompt/context

USD 0 budget: all providers have free tiers; local OCR as ultimate fallback.
"""

from __future__ import annotations

import argparse
import base64
import hashlib
import json
import os
import shutil
import struct
import subprocess
import sys
import time
import traceback
import urllib.error
import urllib.request
from pathlib import Path
from typing import Any, Optional

# ---------------------------------------------------------------------------
# Configuration (portable, configurable via env vars)
# ---------------------------------------------------------------------------

# Base directory for cache/temp. Can be overridden via VISION_BRIDGE_BASE_DIR env var.
# Defaults to a local directory in the bundle or user cache dir.
_env_base = os.environ.get("VISION_BRIDGE_BASE_DIR", "")
if _env_base:
    BASE_DIR = Path(_env_base).expanduser().resolve()
else:
    # Try to use a local directory relative to the script, fallback to user cache
    script_dir = Path(__file__).parent.parent
    local_cache = script_dir / ".vision_bridge_cache"
    try:
        local_cache.mkdir(parents=True, exist_ok=True)
        BASE_DIR = local_cache
    except Exception:
        # Fallback to platform-appropriate user cache directory
        if sys.platform == "win32":
            BASE_DIR = Path(os.environ.get("LOCALAPPDATA", Path.home())) / "VisionBridge" / "cache"
        else:
            BASE_DIR = Path.home() / ".cache" / "vision-bridge"

# Credentials file location (can be overridden via VISION_BRIDGE_CREDS_FILE)
_creds_env = os.environ.get("VISION_BRIDGE_CREDS_FILE", "")
if _creds_env:
    CREDS_FILE = Path(_creds_env).expanduser().resolve()
else:
    CREDS_FILE = BASE_DIR / ".credentials.yaml"

# Environment variable names for API keys
ENV_GEMINI_KEY = "GOOGLE_API_KEY"
ENV_GEMINI_KEY_ALT = "GEMINI_API_KEY"
ENV_NVIDIA_KEY = "NVIDIA_API_KEY"
ENV_NOU_KEY = "NOUS_API_KEY"

NIM_BASE = "https://integrate.api.nvidia.com/v1/chat/completions"
NOUS_BASE = "https://inference-api.nousresearch.com/v1/chat/completions"

# Model defaults (verified 2026)
DEFAULT_NIM = "nvidia/nemotron-3.5-super-vl-120b-a12b"
NIM_CHAIN = ("nvidia/nemotron-3.5-super-vl-120b-a12b", "meta/muse-glimmer-30b")
NIM_MAX_TOKENS = 4000

DEFAULT_GEMINI = "gemini-3.5-flash"
GEMINI_CHAIN = ("gemini-3.5-flash", "gemini-3.1-flash-lite", "gemini-2.5-flash-lite")

DEFAULT_NOUS = "stepfun/step-3.7-flash:free"
NOUS_CHAIN = ("stepfun/step-3.7-flash:free",)
NOUS_MAX_TOKENS = 6000

# Models with verbose reasoning that need effort=low
_REASONING_TAGS = ("stepfun/", "nemotron")

# Cache & temp limits
CACHE_DIR = BASE_DIR / "analysis_cache"
TEMP_DIR = BASE_DIR / "tmp"
CACHE_MAX_ENTRIES = 1000
CACHE_MAX_SIZE_MB = 1024         # 1 GB
CACHE_TTL_DAYS = 7
TEMP_TTL_HOURS = 24

# Retry / resilience
MAX_RETRIES_PER_PROVIDER = 2
RETRY_BASE_DELAY_SEC = 2.0
PROVIDER_COOLDOWN_SEC = 600      # 10 minutes cooldown after repeated failures

# ---------------------------------------------------------------------------
# General-purpose prompt (no domain-specific rules)
# ---------------------------------------------------------------------------

_PROMPT_GENERAL = """Analyze the image and respond ONLY with JSON:

{
  "description": "Objective, factual description of what is visible",
  "text": "ALL visible text in reading order, or empty string if none",
  "elements": [
    {"type": "text|button|input|image|icon|table|list|card|heading|link|other", "bbox": [x,y,w,h], "text": "...", "attributes": {...}}
  ],
  "colors": {"dominant": ["#hex"], "background": ["#hex"], "text": ["#hex"], "accent": ["#hex"]},
  "layout": {"orientation": "portrait|landscape|square", "density": "sparse|balanced|dense", "regions": [{"name": "...", "bbox": [x,y,w,h]}]},
  "metadata": {"has_text": true, "has_ui_elements": true, "estimated_type": "screenshot|photo|diagram|document|other"}
}

Rules:
- Respond ONLY with valid JSON, no markdown, no explanation.
- Be objective and factual. Do not infer intent, quality, or aesthetics.
- Bounding boxes are approximate [x, y, width, height] in pixels.
- If image is blank/unreadable: return empty arrays/strings with "blank_or_unreadable": true.
"""

_PROMPT_OCR = """Extract ALL visible text from this image. Return ONLY the text in reading order, no explanations, no markdown. If no text, return empty string.
"""

# ---------------------------------------------------------------------------
# Utility Functions
# ---------------------------------------------------------------------------

def _env(name: str) -> str:
    """Read env var or from credentials file (supports both list and dict formats for refs)."""
    v = os.environ.get(name, "")
    if v and len(v) > 15:
        return v
    if CREDS_FILE.is_file():
        try:
            import yaml
            data = yaml.safe_load(CREDS_FILE.read_text(encoding="utf-8"))
            refs = data.get("refs", {})
            # Handle dict format: refs: { KEY: "value" }
            if isinstance(refs, dict) and name in refs:
                val = refs[name]
                if isinstance(val, str) and len(val) > 15:
                    return val
            # Handle list format: refs: [{ name: "KEY", value: "value" }]
            if isinstance(refs, list):
                for ref in refs:
                    if isinstance(ref, dict) and ref.get("name") == name:
                        val = ref.get("value", "")
                        if isinstance(val, str) and len(val) > 15:
                            return val
        except Exception:
            pass
    # Also check for .env file in base dir
    envf = BASE_DIR / ".env"
    if envf.is_file():
        for line in envf.read_text(encoding="utf-8").splitlines():
            if line.startswith(f"{name}="):
                v = line.split("=", 1)[1].strip()
                if v and len(v) > 15:
                    return v
    return ""


def _gemini_key() -> str:
    return _env(ENV_GEMINI_KEY) or _env(ENV_GEMINI_KEY_ALT)


def _nvidia_key() -> str:
    return _env(ENV_NVIDIA_KEY)


def _nous_key() -> str:
    return _env(ENV_NOU_KEY)


def _sha256_bytes(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def _sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def _mime_from_suffix(suffix: str) -> str:
    return {
        ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
        ".webp": "image/webp", ".gif": "image/gif", ".bmp": "image/bmp",
        ".tif": "image/tiff", ".tiff": "image/tiff", ".heic": "image/heic",
        ".heif": "image/heif",
    }.get(suffix.lower(), "image/png")


def _mime(path: Path) -> str:
    return _mime_from_suffix(path.suffix)


def _png_dimensions(data: bytes) -> tuple[int, int] | None:
    if len(data) < 24 or data[:8] != b"\x89PNG\r\n\x1a\n":
        return None
    try:
        return (struct.unpack(">I", data[16:20])[0], struct.unpack(">I", data[20:24])[0])
    except Exception:
        return None


def _jpg_dimensions(data: bytes) -> tuple[int, int] | None:
    if len(data) < 2 or data[:2] != b"\xff\xd8":
        return None
    i = 2
    while i < len(data) - 1:
        if data[i] != 0xFF:
            i += 1
            continue
        marker = data[i + 1]
        if marker in (0xD8, 0xD9):
            break
        if marker in (0xC0, 0xC1, 0xC2):
            try:
                return (struct.unpack(">H", data[i + 7:i + 9])[0], struct.unpack(">H", data[i + 5:i + 7])[0])
            except Exception:
                return None
        i += 2 + struct.unpack(">H", data[i + 2:i + 4])[0]
    return None


def dimensions(path: Path) -> tuple[int, int] | None:
    d = path.read_bytes()[:32]
    for fn in (_png_dimensions, _jpg_dimensions):
        out = fn(d)
        if out is not None:
            return out
    return None

# ---------------------------------------------------------------------------
# Temp Directory Management (chat images)
# ---------------------------------------------------------------------------

def _ensure_dirs() -> None:
    CACHE_DIR.mkdir(parents=True, exist_ok=True)
    TEMP_DIR.mkdir(parents=True, exist_ok=True)


def _cleanup_temp() -> int:
    """Remove temp files older than TEMP_TTL_HOURS. Returns count removed."""
    if not TEMP_DIR.is_dir():
        return 0
    removed = 0
    now = time.time()
    cutoff = now - (TEMP_TTL_HOURS * 3600)
    for p in TEMP_DIR.glob("*"):
        try:
            if p.stat().st_mtime < cutoff:
                p.unlink()
                removed += 1
        except Exception:
            pass
    return removed


def _cleanup_cache() -> int:
    """Enforce cache limits: TTL, max entries, max size. Returns bytes freed."""
    if not CACHE_DIR.is_dir():
        return 0
    entries = []
    now = time.time()
    cutoff = now - (CACHE_TTL_DAYS * 86400)
    total_size = 0
    for p in CACHE_DIR.glob("*.json"):
        if p.parent == TEMP_DIR:
            continue
        try:
            st = p.stat()
            entries.append((st.st_mtime, st.st_size, p))
            total_size += st.st_size
        except Exception:
            pass
    # Remove expired by TTL
    removed_bytes = 0
    for mtime, size, p in entries:
        if mtime < cutoff:
            try:
                p.unlink()
                removed_bytes += size
                total_size -= size
            except Exception:
                pass
    # Sort by mtime (oldest first) for LRU eviction
    entries.sort(key=lambda x: x[0])
    # Evict by count
    while len(entries) > CACHE_MAX_ENTRIES:
        _, size, p = entries.pop(0)
        try:
            p.unlink()
            removed_bytes += size
            total_size -= size
        except Exception:
            pass
    # Evict by size
    max_bytes = CACHE_MAX_SIZE_MB * 1024 * 1024
    while total_size > max_bytes and entries:
        _, size, p = entries.pop(0)
        try:
            p.unlink()
            removed_bytes += size
            total_size -= size
        except Exception:
            pass
    return removed_bytes


def _save_temp_image(image_bytes: bytes, suffix: str = ".png") -> Path:
    """Save image bytes to temp dir with content-hash filename. Returns path."""
    _ensure_dirs()
    content_hash = _sha256_bytes(image_bytes)
    filename = f"{content_hash}{suffix}"
    path = TEMP_DIR / filename
    if not path.is_file():
        path.write_bytes(image_bytes)
    return path


def _decode_base64_image(data: str) -> tuple[bytes, str]:
    """Decode base64 or data URI. Returns (bytes, mime_suffix)."""
    if data.startswith("data:"):
        # data:image/png;base64,...
        header, b64 = data.split(",", 1)
        mime = header.split(";")[0].split(":")[1] if ":" in header else "image/png"
        suffix = "." + mime.split("/")[-1]
        if suffix == ".jpeg":
            suffix = ".jpg"
    else:
        b64 = data
        suffix = ".png"
    return base64.b64decode(b64), suffix


def normalize_image_input(
    image_path: str | None = None,
    image_data: str | None = None,
    image_uri: str | None = None,
) -> tuple[Path, bool]:
    """
    Normalize any supported image input to a stable file path.
    Returns (canonical_path, is_temp).
    Priority: image_data/image_uri (copied to temp) > image_path (used directly if exists, else copied).
    """
    _ensure_dirs()
    _cleanup_temp()  # opportunistic cleanup

    # 1. Base64 or data URI provided
    if image_data:
        img_bytes, suffix = _decode_base64_image(image_data)
        return _save_temp_image(img_bytes, suffix), True
    if image_uri:
        img_bytes, suffix = _decode_base64_image(image_uri)
        return _save_temp_image(img_bytes, suffix), True

    # 2. File path provided
    if image_path:
        p = Path(image_path).expanduser().resolve()
        if p.is_file():
            # Copy to temp with content-hash name to deduplicate and stabilize
            img_bytes = p.read_bytes()
            suffix = p.suffix or ".png"
            return _save_temp_image(img_bytes, suffix), True
        else:
            raise FileNotFoundError(f"Image not found: {image_path}")

    raise ValueError("No image input provided. Use image_path, image_data (base64), or image_uri (data URI).")


# ---------------------------------------------------------------------------
# Cache (analysis results)
# ---------------------------------------------------------------------------

def _sanitize(name: str) -> str:
    for ch in '\\/:*?"<>|':
        name = name.replace(ch, "-")
    return name


def _cache_key(file_hash: str, provider: str, model: str, mode: str, instruction_hash: str = "") -> str:
    parts = [file_hash, _sanitize(provider), _sanitize(model), mode]
    if instruction_hash:
        parts.append(instruction_hash[:16])
    return "__".join(parts)


def _cache_path(key: str) -> Path:
    CACHE_DIR.mkdir(parents=True, exist_ok=True)
    return CACHE_DIR / f"{key}.json"


def load_cache(file_hash: str, provider: str, model: str, mode: str, instruction_hash: str = "") -> dict[str, Any] | None:
    key = _cache_key(file_hash, provider, model, mode, instruction_hash)
    cp = _cache_path(key)
    if cp.is_file():
        try:
            data = json.loads(cp.read_text(encoding="utf-8"))
            if data.get("cache_key") == key:
                return data
        except Exception:
            pass
    return None


def save_cache(
    file_hash: str,
    analysis: dict[str, Any],
    provider: str,
    model: str,
    mode: str,
    instruction_hash: str = "",
    file_path: str = "",
    size_bytes: int = 0,
    dims: tuple[int, int] | None = None,
) -> None:
    key = _cache_key(file_hash, provider, model, mode, instruction_hash)
    entry = {
        "file": file_path,
        "cache_key": key,
        "provider": provider,
        "model": model,
        "mode": mode,
        "instruction_hash": instruction_hash[:16] if instruction_hash else "",
        "size_bytes": size_bytes,
        "dimensions": dims,
        "cached": True,
        "analysis": analysis,
    }
    _cache_path(key).write_text(json.dumps(entry, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    _cleanup_cache()  # opportunistic enforcement


def purge_cache() -> int:
    CACHE_DIR.mkdir(parents=True, exist_ok=True)
    removed = 0
    for p in CACHE_DIR.glob("*.json"):
        try:
            p.unlink()
            removed += 1
        except Exception:
            pass
    return removed


# ---------------------------------------------------------------------------
# Local OCR (Windows + pytesseract fallback)
# ---------------------------------------------------------------------------

OCR_SCRIPT = Path(__file__).with_name("ocr_win.ps1")

# Configure pytesseract path for Windows
_TESSERACT_PATHS = [
    r"C:\Program Files\Tesseract-OCR\tesseract.exe",
    r"C:\Program Files (x86)\Tesseract-OCR\tesseract.exe",
    Path(os.environ.get("LOCALAPPDATA", "")) / "Tesseract-OCR" / "tesseract.exe",
]

_TESSERACT_CONFIGURED = False


def _configure_pytesseract() -> bool:
    """Configure pytesseract.tesseract_cmd if tesseract.exe is found."""
    global _TESSERACT_CONFIGURED
    if _TESSERACT_CONFIGURED:
        return True
    try:
        import pytesseract
        # Check if already configured and working
        if hasattr(pytesseract, 'tesseract_cmd') and pytesseract.tesseract_cmd:
            _TESSERACT_CONFIGURED = True
            return True
        for p in _TESSERACT_PATHS:
            if p and Path(p).is_file():
                pytesseract.tesseract_cmd = str(p)
                # Also add the directory to PATH for the current process
                tesseract_dir = str(Path(p).parent)
                if tesseract_dir not in os.environ.get("PATH", ""):
                    os.environ["PATH"] = tesseract_dir + os.pathsep + os.environ.get("PATH", "")
                _TESSERACT_CONFIGURED = True
                return True
    except Exception:
        pass
    return False


def ocr_local(path: Path) -> str:
    """Local OCR using pytesseract (primary) or Windows OCR PowerShell (fallback).
    
    Note: On non-Windows systems, pytesseract + system tesseract is required.
    The Windows OCR PowerShell script is Windows-only.
    """
    # Try pytesseract first (more reliable in constrained environments, cross-platform)
    if _configure_pytesseract():
        try:
            from PIL import Image
            import pytesseract
            txt = pytesseract.image_to_string(Image.open(path), lang="spa+eng").strip()
            if txt:
                return txt
            return "(Local OCR returned empty text)"
        except Exception as e:
            return f"(pytesseract failed: {e})"

    # Fallback to Windows OCR via PowerShell (Windows only)
    if sys.platform == "win32" and OCR_SCRIPT.is_file():
        try:
            out = subprocess.run(
                ["powershell", "-NoProfile", "-ExecutionPolicy", "Bypass", "-File", str(OCR_SCRIPT), "-Path", str(path)],
                capture_output=True, text=True, timeout=180, encoding="utf-8", errors="replace",
            )
            lines = [ln for ln in (out.stdout or "").splitlines() if ln.strip() and not ln.startswith("# motor OCR:")]
            txt = "\n".join(lines).strip()
            if txt:
                return txt
            detail = (out.stderr or out.stdout or "").strip().replace("\n", " ")[:200]
            return f"(Windows OCR returned no text: {detail or 'no output'})"
        except Exception as e:
            return f"(Windows OCR failed: {e})"

    return "(Local OCR unavailable: install pytesseract + tesseract, or on Windows ensure ocr_win.ps1 is present)"


# ---------------------------------------------------------------------------
# JSON Parsing
# ---------------------------------------------------------------------------

def _parse_json_analysis(raw: str) -> dict[str, Any]:
    raw = (raw or "").strip()
    if raw.startswith("```"):
        raw = raw.split("\n", 1)[-1]
        if raw.rstrip().endswith("```"):
            raw = raw.rstrip()[:-3].strip()
    try:
        data = json.loads(raw)
    except Exception:
        data = {"description": raw, "text": "", "elements": [], "colors": {}, "layout": {}, "metadata": {}}
    if not isinstance(data, dict):
        data = {"description": str(data), "text": "", "elements": [], "colors": {}, "layout": {}, "metadata": {}}
    defaults = {
        "description": "",
        "text": "",
        "elements": [],
        "colors": {"dominant": [], "background": [], "text": [], "accent": []},
        "layout": {"orientation": "unknown", "density": "unknown", "regions": []},
        "metadata": {"has_text": False, "has_ui_elements": False, "estimated_type": "unknown"},
    }
    for k, v in defaults.items():
        if k not in data:
            data[k] = v
    return data


# ---------------------------------------------------------------------------
# Provider: Gemini
# ---------------------------------------------------------------------------

_GEMINI_CLIENT = None


def _gemini_client():
    global _GEMINI_CLIENT
    if _GEMINI_CLIENT is not None:
        return _GEMINI_CLIENT
    from google import genai
    _GEMINI_CLIENT = genai.Client(api_key=_gemini_key())
    return _GEMINI_CLIENT


def call_gemini(path: Path, model: str, prompt: str, img_bytes: bytes, mime: str) -> dict[str, Any]:
    client = _gemini_client()
    from google.genai import types as gt
    resp = client.models.generate_content(
        model=model,
        contents=[
            prompt,
            gt.Part(inline_data=gt.Blob(mime_type=mime, data=img_bytes)),
        ],
    )
    raw = (resp.text or "").strip()
    return _parse_json_analysis(raw)


# ---------------------------------------------------------------------------
# Provider: OpenAI-compatible (NIM, Nous)
# ---------------------------------------------------------------------------

def _is_reasoning(model: str) -> bool:
    return any(tag in model.lower() for tag in _REASONING_TAGS)


def _openai_vision(url: str, key: str, model: str, img_bytes: bytes, mime: str, prompt: str, max_tokens: int) -> str:
    b64 = base64.b64encode(img_bytes).decode()
    body: dict[str, Any] = {
        "model": model,
        "messages": [{
            "role": "user",
            "content": [
                {"type": "text", "text": prompt},
                {"type": "image_url", "image_url": {"url": f"data:{mime};base64,{b64}"}},
            ],
        }],
        "max_tokens": max_tokens,
        "temperature": 0,
    }
    if _is_reasoning(model):
        body["reasoning"] = {"effort": "low"}
    req = urllib.request.Request(
        url, data=json.dumps(body).encode(),
        headers={"Authorization": f"Bearer {key}", "Content-Type": "application/json"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=180) as r:
        payload = json.loads(r.read())
    msg = payload["choices"][0]["message"]
    content = msg.get("content") or ""
    if not content.strip() and msg.get("reasoning"):
        raise RuntimeError(f"{model}: empty content (all budget in reasoning); increase max_tokens above {max_tokens}")
    return content


def _wrap(raw: str, provider: str) -> dict[str, Any]:
    if raw:
        return _parse_json_analysis(raw)
    return _parse_json_analysis(f"({provider} returned no content)")


def call_nim(path: Path, model: str, prompt: str, img_bytes: bytes, mime: str) -> dict[str, Any]:
    key = _nvidia_key()
    if not key:
        raise RuntimeError("NVIDIA_API_KEY not found in environment or credentials file")
    raw = _openai_vision(NIM_BASE, key, model, img_bytes, mime, prompt, NIM_MAX_TOKENS)
    return _wrap(raw, "NIM")


def call_nous(path: Path, model: str, prompt: str, img_bytes: bytes, mime: str) -> dict[str, Any]:
    key = _nous_key()
    if not key:
        raise RuntimeError("NOUS_API_KEY not found. Set in credentials file or environment")
    raw = _openai_vision(NOUS_BASE, key, model, img_bytes, mime, prompt, NOUS_MAX_TOKENS)
    return _wrap(raw, "Nous")


# ---------------------------------------------------------------------------
# Error Handling & Provider State
# ---------------------------------------------------------------------------

_provider_cooldown: dict[str, float] = {}  # provider -> unix time when cooldown ends


def _is_in_cooldown(provider: str) -> bool:
    return time.time() < _provider_cooldown.get(provider, 0)


def _set_cooldown(provider: str) -> None:
    _provider_cooldown[provider] = time.time() + PROVIDER_COOLDOWN_SEC


def _error_info(exc: Exception, provider: str, model: str) -> dict[str, Any]:
    code = getattr(exc, "code", None)
    if code is None and isinstance(exc, urllib.error.HTTPError):
        code = exc.code
    detail = str(exc)[:300].replace("\n", " ")
    advice = {
        404: "Model not available. Trying next provider.",
        429: "Rate limited. Cooling down provider and trying next.",
        503: "Service temporarily unavailable. Trying next provider.",
    }.get(code, "Trying next provider.")
    return {"error": f"[{provider}/{model}] {code or type(exc).__name__}: {detail}", "advice": advice, "provider": provider, "model": model, "http_code": code}


# ---------------------------------------------------------------------------
# Orchestration with Retries, Cooldown, Fallback
# ---------------------------------------------------------------------------

def _providers_for(provider: str) -> list[tuple[str, tuple[str, ...]]]:
    if provider == "gemini":
        return [("gemini", GEMINI_CHAIN)]
    if provider == "nim":
        return [("nim", NIM_CHAIN)]
    if provider == "nous":
        return [("nous", NOUS_CHAIN)]
    if provider == "local":
        return [("local", ("ocr-local",))]
    # auto — NIM first (best reasoning for UI), then Gemini, Nous, local OCR
    return [("nim", NIM_CHAIN), ("gemini", GEMINI_CHAIN), ("nous", NOUS_CHAIN), ("local", ("ocr-local",))]


def _chain_for_model(model: str, provider: str) -> list[tuple[str, tuple[str, ...]]]:
    if provider == "nous" or model in NOUS_CHAIN or model.startswith("stepfun/"):
        return [("nous", (model,))]
    if provider == "nim" or "/" in model:
        return [("nim", (model,))]
    return [("gemini", (model,))]


def _try_provider_with_retries(
    name: str,
    models: tuple[str, ...],
    path: Path,
    prompt: str,
    img_bytes: bytes,
    mime: str,
) -> tuple[dict[str, Any] | None, list[dict[str, Any]], str | None]:
    errors: list[dict[str, Any]] = []
    for model in models:
        for attempt in range(MAX_RETRIES_PER_PROVIDER + 1):
            try:
                if name == "gemini":
                    return call_gemini(path, model, prompt, img_bytes, mime), errors, model
                if name == "nim":
                    return call_nim(path, model, prompt, img_bytes, mime), errors, model
                if name == "nous":
                    return call_nous(path, model, prompt, img_bytes, mime), errors, model
                if name == "local":
                    txt = ocr_local(path)
                    return ({"description": txt, "text": txt, "elements": [], "colors": {}, "layout": {}, "metadata": {"has_text": bool(txt)}}), errors, "ocr-local"
            except Exception as exc:
                err = _error_info(exc, name, model)
                errors.append(err)
                http_code = err.get("http_code")
                if http_code in (429, 503) and attempt < MAX_RETRIES_PER_PROVIDER:
                    delay = RETRY_BASE_DELAY_SEC * (attempt + 1)
                    time.sleep(delay)
                    continue
                if http_code == 429:
                    _set_cooldown(name)
                break  # next model or next provider
    return None, errors, None


def analyze(
    image_path: str | None = None,
    image_data: str | None = None,
    image_uri: str | None = None,
    provider: str = "auto",
    model: str | None = None,
    mode: str = "general",           # "general" | "ocr"
    instruction: str = "",           # external instruction/context from caller
) -> dict[str, Any]:
    """
    Main analysis function. Accepts image via path, base64, or data URI.
    Normalizes to temp file, checks cache, runs multi-provider analysis with retries/fallback.
    """
    # Normalize input to stable temp file
    canonical_path, is_temp = normalize_image_input(image_path, image_data, image_uri)

    # Read bytes once for hashing and sending
    img_bytes = canonical_path.read_bytes()
    file_hash = _sha256_bytes(img_bytes)
    mime = _mime(canonical_path)
    dims = dimensions(canonical_path)
    size = len(img_bytes)

    # Instruction hash for cache separation (truncated)
    instruction_hash = _sha256_bytes(instruction.encode()) if instruction else ""

    # Select prompt
    if mode == "ocr":
        prompt = _PROMPT_OCR
    else:
        # Compose prompt: base + optional instruction
        prompt = _PROMPT_GENERAL
        if instruction:
            prompt += f"\n\nAdditional instruction/context from caller:\n{instruction}\n"

    # Provider chain
    chain = _providers_for(provider)
    if model:
        chain = _chain_for_model(model, provider)
        if provider == "auto":
            rest = [p for p in _providers_for("auto") if p[0] != chain[0][0]]
            chain = chain + rest

    # Cache lookup
    if provider != "local":
        for pname, models in chain[:1]:
            for m in models:
                cached = load_cache(file_hash, pname, m, mode, instruction_hash)
                if cached is not None:
                    print(f"[cache] {pname}/{m} ({mode}) for {canonical_path.name}", file=sys.stderr)
                    return dict(cached)

    errors: list[dict[str, Any]] = []
    for pname, models in chain:
        if _is_in_cooldown(pname):
            errors.append({"provider": pname, "skipped": True, "reason": "cooldown"})
            continue
        result, errs, used_model = _try_provider_with_retries(pname, models, canonical_path, prompt, img_bytes, mime)
        errors.extend(errs)
        if result is not None:
            entry = {
                "source": {
                    "file": str(canonical_path),
                    "size_bytes": size,
                    "dimensions": dims,
                    "mime": mime,
                    "file_hash": file_hash,
                    "is_temp": is_temp,
                },
                "provider": pname,
                "model": used_model,
                "mode": mode,
                "cached": False,
                "analysis": result,
                "warnings": errors if errors else [],
            }
            if pname != "local":
                save_cache(file_hash, result, pname, used_model, mode, instruction_hash,
                           str(canonical_path), size, dims)
            return entry

    # All failed
    return {
        "source": {"file": str(canonical_path), "size_bytes": size, "dimensions": dims, "mime": mime, "file_hash": file_hash, "is_temp": is_temp},
        "provider": "none",
        "model": None,
        "mode": mode,
        "cached": False,
        "analysis": {
            "error": "No provider could analyze the image.",
            "advice": "Check API keys/quotas for NVIDIA NIM, Gemini, Nous. Local OCR may work for text.",
            "errors": errors,
        },
        "warnings": errors,
    }


# ---------------------------------------------------------------------------
# MCP Server
# ---------------------------------------------------------------------------

def run_mcp_server() -> None:
    """Run as MCP server (stdio transport)."""
    try:
        from mcp.server import MCPServer
    except ImportError:
        print("ERROR: mcp package not installed. Install with: pip install mcp", file=sys.stderr)
        sys.exit(1)

    server = MCPServer(
        name="vision_bridge",
        instructions=(
            "Image analysis bridge for agents. Accepts image_path, image_data (base64), or image_uri (data URI). "
            "Normalizes to temp file, deduplicates by content hash, caches results. "
            "Multi-provider fallback: NVIDIA NIM (Nemotron 120B) → Gemini → Nous → Windows OCR. "
            "Modes: general (description, text, elements, colors, layout), ocr (text only). "
            "External instruction/context parameter for caller-defined focus. No hardcoded design rules. "
            "USD 0 budget: all providers have free tiers; local OCR as ultimate fallback."
        ),
    )

    @server.tool(
        name="analyze_image",
        description=(
            "Analyze an image and return structured data. "
            "Inputs: image_path (absolute path), image_data (base64), or image_uri (data:image/...;base64,...). "
            "Modes: general (description, text, elements, colors, layout), ocr (text only). "
            "Provider: auto (fallback NIM→Gemini→Nous→Local), nim, gemini, nous, local. "
            "Instruction: optional external instruction/context to guide analysis focus."
        ),
    )
    def analyze_image(
        image_path: str | None = None,
        image_data: str | None = None,
        image_uri: str | None = None,
        provider: str = "auto",
        model: str | None = None,
        mode: str = "general",
        instruction: str = "",
    ) -> str:
        if provider not in ("auto", "gemini", "nim", "nous", "local"):
            provider = "auto"
        if mode not in ("general", "ocr"):
            mode = "general"
        try:
            entry = analyze(
                image_path=image_path,
                image_data=image_data,
                image_uri=image_uri,
                provider=provider,
                model=model,
                mode=mode,
                instruction=instruction,
            )
            return json.dumps(entry, ensure_ascii=False, indent=2)
        except Exception as e:
            return json.dumps({"error": str(e), "traceback": traceback.format_exc()}, ensure_ascii=False)

    server.run("stdio")


# ---------------------------------------------------------------------------
# CLI
# ---------------------------------------------------------------------------

def cli() -> None:
    ap = argparse.ArgumentParser(description="Vision Bridge - Image analysis bridge for agents")
    ap.add_argument("--image", "-i", type=str, help="Image path to analyze")
    ap.add_argument("--image-data", type=str, help="Base64 image data")
    ap.add_argument("--image-uri", type=str, help="Data URI (data:image/...;base64,...)")
    ap.add_argument("--json", action="store_true", help="Full JSON output")
    ap.add_argument("--text", action="store_true", help="Text only (OCR mode)")
    ap.add_argument("--provider", "-p", choices=["auto", "gemini", "nim", "nous", "local"], default="auto")
    ap.add_argument("--model", "-m", type=str, default=None, help=f"Specific model. Default (auto): {DEFAULT_NIM}; NIM: {DEFAULT_NIM}; Gemini: {DEFAULT_GEMINI}; Nous: {DEFAULT_NOUS}")
    ap.add_argument("--ocr-local", action="store_true", help="Alias for --provider local")
    ap.add_argument("--instruction", type=str, default="", help="External instruction/context for analysis focus")
    ap.add_argument("--mcp", action="store_true", help="Run as MCP server (stdio)")
    ap.add_argument("--self-test", action="store_true", help="Verify installation without network")
    ap.add_argument("--purge-cache", action="store_true", help="Clear cache")
    args = ap.parse_args()

    if args.mcp:
        run_mcp_server()
        return

    if args.purge_cache:
        print(f"Cache cleared: {purge_cache()} files in {CACHE_DIR}")
        return

    if args.self_test:
        gk, nk = _gemini_key(), _nvidia_key()
        nt = _nous_key()
        print("Vision Bridge - Self Test")
        print(f"  Config dir: {BASE_DIR}")
        print(f"  Credentials file: {CREDS_FILE} ({'present' if CREDS_FILE.is_file() else 'NOT FOUND'})")
        print(f"  Gemini key: {'present' if gk else 'MISSING'} (len={len(gk)})")
        print(f"  NVIDIA key: {'present' if nk else 'MISSING'} (len={len(nk)})")
        print(f"  Nous key:   {'present' if nt else 'MISSING'} (len={len(nt)})")
        print(f"  Default model: {DEFAULT_NIM} (NVIDIA Nemotron 3.5 Super VL 120B)")
        print(f"  Fallback chain: NIM ({DEFAULT_NIM}, {NIM_MAX_TOKENS} tok) -> Gemini ({DEFAULT_GEMINI}) -> Nous ({DEFAULT_NOUS}, {NOUS_MAX_TOKENS} tok) -> Local OCR")
        print(f"  Cache: {CACHE_DIR} (max {CACHE_MAX_ENTRIES} entries, {CACHE_MAX_SIZE_MB} MB, TTL {CACHE_TTL_DAYS}d)")
        print(f"  Temp dir: {TEMP_DIR} (TTL {TEMP_TTL_HOURS}h)")
        print(f"  Windows OCR: {OCR_SCRIPT.name} {'present' if OCR_SCRIPT.is_file() else 'MISSING'}")
        try:
            CACHE_DIR.mkdir(parents=True, exist_ok=True)
        except Exception as e:
            print(f"    cache error: {e}")
        for mod in ("PIL", "pytesseract", "google.genai", "yaml"):
            try:
                if mod == "PIL":
                    from PIL import Image  # noqa: F401
                elif mod == "pytesseract":
                    import pytesseract  # noqa: F401
                elif mod == "google.genai":
                    from google import genai  # noqa: F401
                else:
                    import yaml  # noqa: F401
                print(f"  {mod}: available")
            except Exception as e:
                print(f"  {mod}: NOT available ({e})")
        print("  Self-test OK (no network calls)")
        return

    if not (args.image or args.image_data or args.image_uri):
        ap.print_help()
        sys.exit(2)

    provider = "local" if args.ocr_local else args.provider
    mode = "ocr" if args.text else "general"
    entry = analyze(
        image_path=args.image,
        image_data=args.image_data,
        image_uri=args.image_uri,
        provider=provider,
        model=args.model,
        mode=mode,
        instruction=args.instruction,
    )

    if args.json:
        print(json.dumps(entry, ensure_ascii=False, indent=2))
        return

    if args.text:
        a = entry.get("analysis", {})
        print(a.get("text") or a.get("error") or "")
        return

    # Human-readable output
    a = entry.get("analysis", {})
    src = entry.get("source", {})
    if "error" in a:
        print(f"[ERROR] {src.get('file', 'unknown')}")
        print(f"   {a['error']}")
        if a.get("advice"):
            print(f"   advice: {a['advice']}")
        return

    print(f"[FILE] {Path(src.get('file', '')).name}  [{entry.get('provider')}/{entry.get('model')}] ({entry.get('mode')})")
    print(f"   bytes: {src.get('size_bytes')} | dims: {src.get('dimensions')} | cache: {entry.get('cached')} | temp: {src.get('is_temp')}")
    if entry.get("warnings"):
        print(f"   [WARN] {len(entry['warnings'])} provider(s) failed/skipped before success")

    print(f"\nDESCRIPTION:\n{a.get('description', '(none)')}")
    if a.get("text"):
        print(f"\nTEXT:\n{a['text']}")
    if a.get("elements"):
        print(f"\nELEMENTS ({len(a['elements'])}):")
        for el in a["elements"][:10]:
            print(f"  - {el.get('type')}: {el.get('text','')[:60]} @ {el.get('bbox')}")
    if a.get("colors"):
        print(f"\nCOLORS: {a['colors']}")
    if a.get("layout"):
        print(f"\nLAYOUT: {a['layout']}")


if __name__ == "__main__":
    try:
        cli()
    except Exception as e:
        print(f"ERROR: {e}", file=sys.stderr)
        traceback.print_exc()
        sys.exit(1)