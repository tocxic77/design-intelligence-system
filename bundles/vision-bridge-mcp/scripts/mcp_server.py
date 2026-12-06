#!/usr/bin/env python3
"""MCP Server entry point for Vision Bridge.

This is the stdio server that launches the MCP server from vision_bridge.py.
No DSH/Hermes coupling - fully portable.
"""
from __future__ import annotations

import sys
from pathlib import Path

# Ensure bundle scripts directory is in path
BUNDLE_DIR = Path(__file__).parent.parent
SCRIPTS_DIR = BUNDLE_DIR / "scripts"
sys.path.insert(0, str(SCRIPTS_DIR))

from vision_bridge import run_mcp_server

if __name__ == "__main__":
    try:
        run_mcp_server()
    except Exception as e:
        print(f"ERROR MCP vision-bridge: {e}", file=sys.stderr)
        import traceback
        traceback.print_exc()
        sys.exit(1)