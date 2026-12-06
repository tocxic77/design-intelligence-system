# Portability — DSH & Hermes Installation

## Overview

This document defines the **installation, verification, and update procedures** for the Design Intelligence System in both DeepSeek Harness (DSH) and Hermes environments. **No assumptions** about commands, paths, or configurations — everything is discovered and validated at install time.

## Core Principles

1. **Idempotent Installers** — Safe to run multiple times
2. **Configuration Protection** — Never overwrite existing user config without explicit consent
3. **Rollback Capability** — Every install creates restore point
4. **Credential Isolation** — Zero credentials in repo; each agent manages own MCP/auth
5. **Dependency Locking** — pnpm lockfile committed; exact versions reproducible

---

## DSH Installation

### Discovery Phase (Run First)

```bash
#!/bin/bash
# TOOLKIT/install/dsh-discover.sh
# Run BEFORE install to detect actual DSH environment

set -euo pipefail

echo "=== DSH Environment Discovery ==="

# 1. Detect DSH installation
if command -v dsh &> /dev/null; then
    DSH_VERSION=$(dsh --version 2>/dev/null || echo "unknown")
    echo "✓ DSH found: $DSH_VERSION"
    DSH_BIN=$(which dsh)
    echo "  Binary: $DSH_BIN"
else
    echo "✗ DSH not in PATH"
    exit 1
fi

# 2. Detect active profile
ACTIVE_PROFILE=$(dsh profile current 2>/dev/null || echo "unknown")
echo "  Active profile: $ACTIVE_PROFILE"

# 3. Detect profile config directory
if [ "$ACTIVE_PROFILE" != "unknown" ]; then
    PROFILE_DIR=$(dsh profile path "$ACTIVE_PROFILE" 2>/dev/null || echo "$HOME/.dsh/profiles/$ACTIVE_PROFILE")
    echo "  Profile dir: $PROFILE_DIR"
    
    if [ -f "$PROFILE_DIR/cordis.patch.yml" ]; then
        echo "  ✓ cordis.patch.yml exists"
    elif [ -f "$PROFILE_DIR/profile.yml" ]; then
        echo "  ✓ profile.yml exists (legacy)"
    else
        echo "  ⚠ No profile config found"
    fi
fi

# 4. Detect skills directory
SKILLS_DIR=$(dsh skill path 2>/dev/null || echo "$HOME/.dsh/skills")
echo "  Skills dir: $SKILLS_DIR"

# 5. Check Node/pnpm
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo "✓ Node: $NODE_VERSION"
else
    echo "✗ Node not found"
fi

if command -v pnpm &> /dev/null; then
    PNPM_VERSION=$(pnpm --version)
    echo "✓ pnpm: $PNPM_VERSION"
else
    echo "⚠ pnpm not found (will install via corepack)"
fi

# 6. Check Playwright
if command -v npx &> /dev/null; then
    if npx playwright --version &> /dev/null; then
        PW_VERSION=$(npx playwright --version)
        echo "✓ Playwright: $PW_VERSION"
    else
        echo "⚠ Playwright not installed"
    fi
fi

# 7. Output discovery JSON for installer
cat > /tmp/dsh-discovery.json <<EOF
{
  "dshVersion": "$DSH_VERSION",
  "activeProfile": "$ACTIVE_PROFILE",
  "profileDir": "$PROFILE_DIR",
  "skillsDir": "$SKILLS_DIR",
  "nodeVersion": "${NODE_VERSION:-null}",
  "pnpmVersion": "${PNPM_VERSION:-null}",
  "playwrightVersion": "${PW_VERSION:-null}"
}
EOF

echo "Discovery complete: /tmp/dsh-discovery.json"
```

### Installer

```bash
#!/bin/bash
# TOOLKIT/install/dsh-install.sh
# Idempotent installer for DSH

set -euo pipefail

SYSTEM_REPO="${DESIGN_INTELLIGENCE_SYSTEM:-$HOME/design-intelligence-system}"
DISCOVERY_FILE="/tmp/dsh-discovery.json"

# Load discovery
if [ ! -f "$DISCOVERY_FILE" ]; then
    echo "Run dsh-discover.sh first"
    exit 1
fi

eval "$(jq -r '@sh "DSH_VERSION=\(.dshVersion) ACTIVE_PROFILE=\(.activeProfile) PROFILE_DIR=\(.profileDir) SKILLS_DIR=\(.skillsDir)"' "$DISCOVERY_FILE")"

echo "=== Installing Design Intelligence System into DSH ==="
echo "System repo: $SYSTEM_REPO"
echo "Profile: $ACTIVE_PROFILE"
echo "Skills dir: $SKILLS_DIR"

# 1. Ensure system repo exists and is current
if [ ! -d "$SYSTEM_REPO" ]; then
    echo "Cloning system repo..."
    git clone https://github.com/your-org/design-intelligence-system "$SYSTEM_REPO"
else
    echo "Updating system repo..."
    cd "$SYSTEM_REPO" && git pull --ff-only
fi

# 2. Install pnpm dependencies (workspace)
echo "Installing toolkit dependencies..."
cd "$SYSTEM_REPO" && pnpm install --frozen-lockfile

# 3. Install Playwright browsers (headless only for CI)
echo "Installing Playwright browsers..."
cd "$SYSTEM_REPO/TOOLKIT/visual-qa" && pnpm exec playwright install --with-deps chromium firefox webkit

# 4. Create skill symlinks in DSH skills directory
echo "Installing skills..."
mkdir -p "$SKILLS_DIR"

for skill in design-intelligence art-direction ui-ux-design design-system-architect visual-qa laravel-design-implementation image-research; do
    SOURCE="$SYSTEM_REPO/SKILLS/$skill"
    TARGET="$SKILLS_DIR/$skill"
    
    if [ -L "$TARGET" ]; then
        CURRENT=$(readlink "$TARGET")
        if [ "$CURRENT" = "$SOURCE" ]; then
            echo "  ✓ $skill already linked"
        else
            echo "  ⚠ $skill points elsewhere, updating..."
            ln -sfn "$SOURCE" "$TARGET"
        fi
    elif [ -e "$TARGET" ]; then
        echo "  ⚠ $skill exists as file/dir, backing up..."
        mv "$TARGET" "$TARGET.backup.$(date +%s)"
        ln -sfn "$SOURCE" "$TARGET"
    else
        ln -sfn "$SOURCE" "$TARGET"
        echo "  ✓ $skill linked"
    fi
done

# 5. Register skills with DSH (if command exists)
if dsh skill list &> /dev/null; then
    echo "Registering skills with DSH..."
    for skill in design-intelligence art-direction ui-ux-design design-system-architect visual-qa laravel-design-implementation image-research; do
        dsh skill enable "$skill" 2>/dev/null && echo "  ✓ $skill enabled" || echo "  ⚠ $skill enable failed (may already be enabled)"
    done
fi

# 6. Add toolkit binaries to PATH (shell config)
SHELL_RC=""
if [ -n "${ZSH_VERSION:-}" ]; then
    SHELL_RC="$HOME/.zshrc"
elif [ -n "${BASH_VERSION:-}" ]; then
    SHELL_RC="$HOME/.bashrc"
fi

if [ -n "$SHELL_RC" ]; then
    PATH_EXPORT="export PATH=\"$SYSTEM_REPO/TOOLKIT/visual-qa/bin:$SYSTEM_REPO/TOOLKIT/design-tokens/bin:$SYSTEM_REPO/TOOLKIT/image-research/bin:$SYSTEM_REPO/TOOLKIT/laravel-integration/bin:\$PATH\""
    if ! grep -q "design-intelligence-system" "$SHELL_RC" 2>/dev/null; then
        echo "" >> "$SHELL_RC"
        echo "# Design Intelligence System" >> "$SHELL_RC"
        echo "$PATH_EXPORT" >> "$SHELL_RC"
        echo "  ✓ PATH added to $SHELL_RC"
    else
        echo "  ✓ PATH already in $SHELL_RC"
    fi
fi

# 7. Verify installation
"$SYSTEM_REPO/TOOLKIT/install/dsh-verify.sh"

echo ""
echo "=== DSH Installation Complete ==="
echo "Restart your shell or run: source $SHELL_RC"
echo "Then run: dsh skill list"
```

### Verification

```bash
#!/bin/bash
# TOOLKIT/install/dsh-verify.sh

set -euo pipefail

SYSTEM_REPO="${DESIGN_INTELLIGENCE_SYSTEM:-$HOME/design-intelligence-system}"

echo "=== DSH Design Intelligence Verification ==="

# 1. Skills
echo ""
echo "Skills:"
for skill in design-intelligence art-direction ui-ux-design design-system-architect visual-qa laravel-design-implementation image-research; do
    if [ -L "$HOME/.dsh/skills/$skill" ] && [ -f "$HOME/.dsh/skills/$skill/SKILL.md" ]; then
        echo "  ✅ $skill"
    else
        echo "  ❌ $skill (missing or not linked)"
    fi
done

# 2. DSH skill registration
if command -v dsh &> /dev/null; then
    echo ""
    echo "DSH Skill Registry:"
    dsh skill list 2>/dev/null | grep -E "(design-intelligence|art-direction|ui-ux|design-system|visual-qa|laravel-design|image-research)" | while read line; do
        echo "  ✅ $line"
    done
fi

# 3. Toolkit binaries
echo ""
echo "Toolkit Binaries:"
for tool in visual-qa build-tokens image-research laravel-design; do
    BIN_PATH="$SYSTEM_REPO/TOOLKIT/${tool%-*}/bin/${tool##*-}"
    if [ -f "$BIN_PATH" ] && [ -x "$BIN_PATH" ]; then
        echo "  ✅ $tool"
    else
        echo "  ⚠ $tool (not executable: $BIN_PATH)"
    fi
done

# 4. Playwright
echo ""
echo "Playwright:"
cd "$SYSTEM_REPO/TOOLKIT/visual-qa"
if pnpm exec playwright --version &> /dev/null; then
    echo "  ✅ $(pnpm exec playwright --version)"
    for browser in chromium firefox webkit; do
        if pnpm exec playwright install --dry-run "$browser" 2>&1 | grep -q "already installed"; then
            echo "    ✅ $browser"
        else
            echo "    ⚠ $browser (not installed)"
        fi
    done
else
    echo "  ❌ Playwright not working"
fi

# 5. Style Dictionary
echo ""
echo "Style Dictionary:"
cd "$SYSTEM_REPO/TOOLKIT/design-tokens"
if pnpm exec style-dictionary --version &> /dev/null; then
    echo "  ✅ $(pnpm exec style-dictionary --version)"
else
    echo "  ❌ Style Dictionary not working"
fi

# 6. pnpm workspace
echo ""
echo "Workspace:"
cd "$SYSTEM_REPO"
if pnpm --filter visual-qa --filter design-tokens --filter image-research --filter laravel-integration ls --depth=0 &> /dev/null; then
    echo "  ✅ All packages resolve"
else
    echo "  ❌ Workspace resolution failed"
fi

echo ""
echo "Verification complete."
```

### Uninstaller (Rollback)

```bash
#!/bin/bash
# TOOLKIT/install/dsh-uninstall.sh

set -euo pipefail

SYSTEM_REPO="${DESIGN_INTELLIGENCE_SYSTEM:-$HOME/design-intelligence-system}"
SKILLS_DIR="$HOME/.dsh/skills"

echo "=== Uninstalling Design Intelligence System from DSH ==="

# 1. Disable skills in DSH
if command -v dsh &> /dev/null; then
    for skill in design-intelligence art-direction ui-ux-design design-system-architect visual-qa laravel-design-implementation image-research; do
        dsh skill disable "$skill" 2>/dev/null && echo "  ✓ $skill disabled" || true
    done
fi

# 2. Remove symlinks (restore backups if exist)
for skill in design-intelligence art-direction ui-ux-design design-system-architect visual-qa laravel-design-implementation image-research; do
    TARGET="$SKILLS_DIR/$skill"
    if [ -L "$TARGET" ]; then
        rm "$TARGET"
        echo "  ✓ $skill symlink removed"
    fi
    
    # Restore latest backup
    BACKUP=$(ls -t "$TARGET.backup."* 2>/dev/null | head -1)
    if [ -n "$BACKUP" ]; then
        mv "$BACKUP" "$TARGET"
        echo "  ↩ $skill backup restored"
    fi
done

# 3. Remove PATH from shell config
SHELL_RC=""
if [ -n "${ZSH_VERSION:-}" ]; then
    SHELL_RC="$HOME/.zshrc"
elif [ -n "${BASH_VERSION:-}" ]; then
    SHELL_RC="$HOME/.bashrc"
fi

if [ -n "$SHELL_RC" ] && [ -f "$SHELL_RC" ]; then
    sed -i '/design-intelligence-system/d' "$SHELL_RC"
    sed -i '/TOOLKIT\/visual-qa\/bin/d' "$SHELL_RC"
    sed -i '/TOOLKIT\/design-tokens\/bin/d' "$SHELL_RC"
    sed -i '/TOOLKIT\/image-research\/bin/d' "$SHELL_RC"
    sed -i '/TOOLKIT\/laravel-integration\/bin/d' "$SHELL_RC"
    echo "  ✓ PATH cleaned from $SHELL_RC"
fi

echo ""
echo "Uninstall complete. Restart shell."
```

---

## Hermes Installation

### Discovery Phase

```bash
#!/bin/bash
# TOOLKIT/install/hermes-discover.sh

set -euo pipefail

echo "=== Hermes Environment Discovery ==="

# 1. Detect Hermes
if command -v hermes &> /dev/null; then
    HERMES_VERSION=$(hermes --version 2>/dev/null || echo "unknown")
    echo "✓ Hermes found: $HERMES_VERSION"
else
    echo "✗ Hermes not in PATH"
    exit 1
fi

# 2. Detect external skills directory mechanism
# Hermes typically uses: ~/.hermes/skills/ or config-defined external_dirs
HERMES_CONFIG_DIR="${HERMES_CONFIG_DIR:-$HOME/.hermes}"
EXTERNAL_DIRS_FILE="$HERMES_CONFIG_DIR/external_dirs"

if [ -f "$EXTERNAL_DIRS_FILE" ]; then
    echo "  External dirs config: $EXTERNAL_DIRS_FILE"
    cat "$EXTERNAL_DIRS_FILE"
else
    echo "  No external_dirs config found"
    echo "  Default skills dir: $HERMES_CONFIG_DIR/skills"
fi

# 3. Check Hermes skill command
if hermes skill list &> /dev/null; then
    echo "  ✓ hermes skill command works"
else
    echo "  ⚠ hermes skill command not available"
fi

# 4. Output discovery
cat > /tmp/hermes-discovery.json <<EOF
{
  "hermesVersion": "$HERMES_VERSION",
  "configDir": "$HERMES_CONFIG_DIR",
  "externalDirsFile": "$EXTERNAL_DIRS_FILE",
  "defaultSkillsDir": "$HERMES_CONFIG_DIR/skills"
}
EOF

echo "Discovery complete: /tmp/hermes-discovery.json"
```

### Installer (Uses `skills.external_dirs`)

```bash
#!/bin/bash
# TOOLKIT/install/hermes-install.sh
# Configures Hermes to use SKILLS directly from repo via external_dirs

set -euo pipefail

SYSTEM_REPO="${DESIGN_INTELLIGENCE_SYSTEM:-$HOME/design-intelligence-system}"
DISCOVERY_FILE="/tmp/hermes-discovery.json"

if [ ! -f "$DISCOVERY_FILE" ]; then
    echo "Run hermes-discover.sh first"
    exit 1
fi

eval "$(jq -r '@sh "CONFIG_DIR=\(.configDir) EXTERNAL_DIRS_FILE=\(.externalDirsFile) DEFAULT_SKILLS_DIR=\(.defaultSkillsDir)"' "$DISCOVERY_FILE")"

echo "=== Installing Design Intelligence System for Hermes ==="
echo "System repo: $SYSTEM_REPO"
echo "Hermes config: $CONFIG_DIR"

# 1. Ensure system repo exists
if [ ! -d "$SYSTEM_REPO" ]; then
    echo "Cloning system repo..."
    git clone https://github.com/your-org/design-intelligence-system "$SYSTEM_REPO"
else
    echo "Updating system repo..."
    cd "$SYSTEM_REPO" && git pull --ff-only
fi

# 2. Install toolkit dependencies
echo "Installing toolkit dependencies..."
cd "$SYSTEM_REPO" && pnpm install --frozen-lockfile

# 3. Install Playwright browsers
echo "Installing Playwright browsers..."
cd "$SYSTEM_REPO/TOOLKIT/visual-qa" && pnpm exec playwright install --with-deps chromium firefox webkit

# 4. Configure Hermes external_dirs (preferred method)
echo "Configuring Hermes external_dirs..."

# Create external_dirs config pointing to SKILLS directory
mkdir -p "$CONFIG_DIR"
EXTERNAL_DIRS_CONTENT="$SYSTEM_REPO/SKILLS"

# Check if external_dirs file exists
if [ -f "$EXTERNAL_DIRS_FILE" ]; then
    # Check if our path already there
    if grep -q "$SYSTEM_REPO/SKILLS" "$EXTERNAL_DIRS_FILE" 2>/dev/null; then
        echo "  ✓ external_dirs already configured"
    else
        echo "  ⚠ Adding to existing external_dirs..."
        echo "$EXTERNAL_DIRS_CONTENT" >> "$EXTERNAL_DIRS_FILE"
    fi
else
    echo "$EXTERNAL_DIRS_CONTENT" > "$EXTERNAL_DIRS_FILE"
    echo "  ✓ Created external_dirs config"
fi

# 5. Alternative: Symlink method (fallback if external_dirs not supported)
echo "Setting up fallback symlinks..."
mkdir -p "$DEFAULT_SKILLS_DIR"
for skill in design-intelligence art-direction ui-ux-design design-system-architect visual-qa laravel-design-implementation image-research; do
    SOURCE="$SYSTEM_REPO/SKILLS/$skill"
    TARGET="$DEFAULT_SKILLS_DIR/$skill"
    
    if [ -L "$TARGET" ]; then
        CURRENT=$(readlink "$TARGET")
        if [ "$CURRENT" = "$SOURCE" ]; then
            echo "  ✓ $skill already linked"
        else
            ln -sfn "$SOURCE" "$TARGET"
        fi
    elif [ -e "$TARGET" ]; then
        mv "$TARGET" "$TARGET.backup.$(date +%s)"
        ln -sfn "$SOURCE" "$TARGET"
    else
        ln -sfn "$SOURCE" "$TARGET"
    fi
done

# 6. Add toolkit to PATH
SHELL_RC=""
if [ -n "${ZSH_VERSION:-}" ]; then
    SHELL_RC="$HOME/.zshrc"
elif [ -n "${BASH_VERSION:-}" ]; then
    SHELL_RC="$HOME/.bashrc"
fi

if [ -n "$SHELL_RC" ]; then
    PATH_EXPORT="export PATH=\"$SYSTEM_REPO/TOOLKIT/visual-qa/bin:$SYSTEM_REPO/TOOLKIT/design-tokens/bin:$SYSTEM_REPO/TOOLKIT/image-research/bin:$SYSTEM_REPO/TOOLKIT/laravel-integration/bin:\$PATH\""
    if ! grep -q "design-intelligence-system" "$SHELL_RC" 2>/dev/null; then
        echo "" >> "$SHELL_RC"
        echo "# Design Intelligence System" >> "$SHELL_RC"
        echo "$PATH_EXPORT" >> "$SHELL_RC"
        echo "  ✓ PATH added to $SHELL_RC"
    fi
fi

# 7. Verify
"$SYSTEM_REPO/TOOLKIT/install/hermes-verify.sh"

echo ""
echo "=== Hermes Installation Complete ==="
echo "Restart shell: source $SHELL_RC"
echo "Then run: hermes skill list"
```

### Verification

```bash
#!/bin/bash
# TOOLKIT/install/hermes-verify.sh

set -euo pipefail

SYSTEM_REPO="${DESIGN_INTELLIGENCE_SYSTEM:-$HOME/design-intelligence-system}"

echo "=== Hermes Design Intelligence Verification ==="

# 1. external_dirs config
if [ -f "$HOME/.hermes/external_dirs" ]; then
    echo ""
    echo "external_dirs config:"
    cat "$HOME/.hermes/external_dirs"
    if grep -q "$SYSTEM_REPO/SKILLS" "$HOME/.hermes/external_dirs"; then
        echo "  ✅ System SKILLS in external_dirs"
    fi
fi

# 2. Skills detection
echo ""
echo "Skills:"
for skill in design-intelligence art-direction ui-ux-design design-system-architect visual-qa laravel-design-implementation image-research; do
    # Check both external_dirs and default skills dir
    FOUND=false
    if [ -d "$SYSTEM_REPO/SKILLS/$skill" ] && [ -f "$SYSTEM_REPO/SKILLS/$skill/SKILL.md" ]; then
        echo "  ✅ $skill (in repo)"
        FOUND=true
    fi
    if [ -L "$HOME/.hermes/skills/$skill" ]; then
        echo "  ✅ $skill (symlinked)"
        FOUND=true
    fi
    if [ "$FOUND" = false ]; then
        echo "  ❌ $skill"
    fi
done

# 3. Hermes skill registry
if command -v hermes &> /dev/null; then
    echo ""
    echo "Hermes Skill Registry:"
    hermes skill list 2>/dev/null | grep -E "(design-intelligence|art-direction|ui-ux|design-system|visual-qa|laravel-design|image-research)" | while read line; do
        echo "  ✅ $line"
    done
fi

# 4. Toolkit binaries
echo ""
echo "Toolkit Binaries:"
for tool in visual-qa build-tokens image-research laravel-design; do
    BIN_PATH="$SYSTEM_REPO/TOOLKIT/${tool%-*}/bin/${tool##*-}"
    if [ -f "$BIN_PATH" ] && [ -x "$BIN_PATH" ]; then
        echo "  ✅ $tool"
    else
        echo "  ⚠ $tool"
    fi
done

# 5. Playwright
echo ""
echo "Playwright:"
cd "$SYSTEM_REPO/TOOLKIT/visual-qa"
if pnpm exec playwright --version &> /dev/null; then
    echo "  ✅ $(pnpm exec playwright --version)"
else
    echo "  ❌ Playwright not working"
fi

echo ""
echo "Verification complete."
```

---

## MCP & Credentials — Agent-Local

```
# NEVER in repo:
# - .env files with API keys
# - OAuth tokens
# - PATs
# - Service account keys

# Each agent configures independently:

# DSH: cordis.patch.yml or profile web
# - figma-mcp: streamable-http to https://mcp.figma.com/mcp (OAuth via browser)
# - 21st-mcp: already in profile web
# - unsplash-mcp: if used, API key in DSH secure config

# Hermes: ~/.hermes/mcp.json or equivalent
# - Same servers, separate auth flows

# Documentation: STANDARDS/mcp-configuration.md
```

---

## Update Procedure

```bash
#!/bin/bash
# TOOLKIT/install/update.sh

set -euo pipefail

SYSTEM_REPO="${DESIGN_INTELLIGENCE_SYSTEM:-$HOME/design-intelligence-system}"

echo "=== Updating Design Intelligence System ==="

cd "$SYSTEM_REPO"

# 1. Git pull
echo "Pulling latest..."
git pull --ff-only

# 2. Update dependencies
echo "Updating dependencies..."
pnpm install --frozen-lockfile

# 3. Update Playwright browsers
echo "Updating Playwright..."
cd TOOLKIT/visual-qa && pnpm exec playwright install --with-deps chromium firefox webkit

# 4. Rebuild toolkit binaries (if any compilation)
echo "Rebuilding..."
cd "$SYSTEM_REPO"
pnpm --filter visual-qa --filter design-tokens --filter image-research --filter laravel-integration run build 2>/dev/null || true

# 5. Verify
./TOOLKIT/install/dsh-verify.sh
./TOOLKIT/install/hermes-verify.sh

echo ""
echo "Update complete."
```

---

## Version Locking

```yaml
# pnpm-workspace.yaml
packages:
  - TOOLKIT/*
  
# pnpm-lock.yaml (committed)
# .tool-versions (for asdf/mise)
nodejs 20.18.0
pnpm 9.12.0

# package.json (root)
{
  "packageManager": "pnpm@9.12.0",
  "engines": {
    "node": ">=20.0.0",
    "pnpm": ">=9.0.0"
  }
}
```

---

## CI Validation (GitHub Actions)

```yaml
# .github/workflows/portability.yml
name: Portability Check
on: [push, pull_request]

jobs:
  dsh-install:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v3
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'pnpm'
      - run: pnpm install --frozen-lockfile
        working-directory: ./design-intelligence-system
      - run: ./TOOLKIT/install/dsh-discover.sh
        working-directory: ./design-intelligence-system
      - run: ./TOOLKIT/install/dsh-install.sh
        working-directory: ./design-intelligence-system
        env:
          DESIGN_INTELLIGENCE_SYSTEM: ${{ github.workspace }}/design-intelligence-system
      - run: ./TOOLKIT/install/dsh-verify.sh
        working-directory: ./design-intelligence-system
        env:
          DESIGN_INTELLIGENCE_SYSTEM: ${{ github.workspace }}/design-intelligence-system

  hermes-install:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v3
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'pnpm'
      - run: pnpm install --frozen-lockfile
        working-directory: ./design-intelligence-system
      - run: ./TOOLKIT/install/hermes-discover.sh
        working-directory: ./design-intelligence-system
      - run: ./TOOLKIT/install/hermes-install.sh
        working-directory: ./design-intelligence-system
        env:
          DESIGN_INTELLIGENCE_SYSTEM: ${{ github.workspace }}/design-intelligence-system
      - run: ./TOOLKIT/install/hermes-verify.sh
        working-directory: ./design-intelligence-system
        env:
          DESIGN_INTELLIGENCE_SYSTEM: ${{ github.workspace }}/design-intelligence-system
```