#!/usr/bin/env python3
"""MCP Server entry point for DSH Vision Bridge.

This is the stdio server that DSH launches. It imports and runs
the MCP server from vision_bridge.py.
"""
from __future__ import annotations

import os
import sys
from pathlib import Path

# Ensure bundle scripts directory is in path
BUNDLE_DIR = Path(__file__).parent.parent
SCRIPTS_DIR = BUNDLE_DIR / "scripts"
sys.path.insert(0, str(SCRIPTS_DIR))

# Set DSH_PROFILE if not set (for cache/credentials)
if "DSH_PROFILE" not in os.environ:
    os.environ["DSH_PROFILE"] = str(Path.home() / ".dsh")

from vision_bridge import run_mcp_server

if __name__ == "__main__":
    try:
        run_mcp_server()
    except Exception as e:
        print(f"ERROR MCP vision-bridge: {e}", file=sys.stderr)
        import traceback
        traceback.print_exc()
        sys.exit(1)