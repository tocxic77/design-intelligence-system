# Versioning — Reference Guide

## Overview

Versioning strategy for the design system: **semantic versioning for the system**, **independent versioning for projects**.

## System Versioning

The design system itself (primitive tokens, semantic tokens, component tokens, adapters) follows SemVer:

```
SYSTEM_VERSION = MAJOR.MINOR.PATCH
```

### MAJOR (Breaking)
- Token structure changes
- Token renames/removals
- Adapter API changes
- Platform support dropped
- Minimum DSH/Node version bump

### MINOR (Additions, Backward Compatible)
- New primitive tokens (hue ramps, font families)
- New semantic tokens
- New component tokens
- New platform adapters
- New utilities/helpers
- Performance improvements

### PATCH (Fixes)
- Token value corrections (contrast fixes)
- Adapter bug fixes
- Documentation updates
- Build script fixes

## Project Versioning

Each project system (`PROJECT_SYSTEMS/{project}/`) has its own version:

```
PROJECT_VERSION = MAJOR.MINOR.PATCH
```

Independent of system version. A project on system v1.5 can be at project v3.2.

## Version Files

### System version.json
```json
{
  "version": "2.1.0",
  "systemVersion": "2.1.0",
  "description": "Design Intelligence System v2.1",
  "released": "2024-01-15",
  "compatibility": {
    "dsh": ">=1.0.0",
    "node": ">=20.0.0",
    "pnpm": ">=9.0.0"
  },
  "tokens": {
    "primitive": "2.1.0",
    "semantic": "2.1.0",
    "component": "2.1.0"
  },
  "adapters": {
    "css": "2.1.0",
    "tailwind-v3": "2.1.0",
    "tailwind-v4": "2.0.0",
    "js": "2.1.0",
    "json": "2.1.0",
    "scss": "2.1.0"
  }
}
```

### Project version.json
```json
{
  "version": "3.2.0",
  "systemVersion": "2.1.0",
  "description": "Example SaaS - Dashboard redesign with new navigation",
  "released": "2024-02-20",
  "tokens": "3.2.0",
  "direction": "3.2.0",
  "components": {
    "button": "3.2.0",
    "input": "3.1.0",
    "card": "3.2.0",
    "navigation": "3.2.0"
  },
  "changelog": "CHANGELOG.md"
}
```

## Release Process

### System Release
```bash
# 1. Update version.json
# 2. Update CHANGELOG.md
# 3. Run full build + validation
pnpm build:system
pnpm validate:system
pnpm test:system

# 4. Tag
git tag -a v2.1.0 -m "Design System v2.1.0"

# 5. Publish (if registry)
npm publish
```

### Project Release
```bash
# 1. Update PROJECT_SYSTEMS/{project}/version.json
# 2. Update CHANGELOG.md
# 3. Run project build + validation
pnpm build:project --project=example-saas
pnpm validate:project --project=example-saas
visual-qa inspect --project=example-saas --url=http://localhost:3000

# 4. Tag (project-specific)
git tag -a example-saas-v3.2.0 -m "Example SaaS v3.2.0"
```

## Compatibility Matrix

| System | Tailwind v3 | Tailwind v4 | CSS | JS | JSON | SCSS | Laravel |
|--------|-------------|-------------|-----|-----|------|------|---------|
| 1.x    | ✅          | ❌          | ✅  | ✅  | ✅   | ✅   | ✅      |
| 2.x    | ✅          | ✅          | ✅  | ✅  | ✅   | ✅   | ✅      |

## Dependency Management

### System Dependencies (package.json)
```json
{
  "name": "@design-intelligence/system",
  "version": "2.1.0",
  "peerDependencies": {
    "tailwindcss": ">=3.4.0 || >=4.0.0",
    "postcss": ">=8.4.0"
  },
  "devDependencies": {
    "style-dictionary": "^4.0.0",
    "playwright": "^1.40.0",
    "axe-core": "^4.8.0"
  }
}
```

### Project Dependencies
```json
{
  "name": "@design-intelligence/example-saas",
  "version": "3.2.0",
  "peerDependencies": {
    "@design-intelligence/system": "^2.0.0"
  }
}
```

## Version Resolution

### At Build Time
```javascript
// build-tokens.js
import systemVersion from '@design-intelligence/system/version.json';
import projectVersion from './PROJECT_SYSTEMS/example-saas/version.json';

console.log(`Building with system ${systemVersion.version}, project ${projectVersion.version}`);

// Verify compatibility
if (!semver.satisfies(systemVersion.version, projectVersion.systemVersion)) {
  throw new Error(`System version ${systemVersion.version} incompatible with project requirement ${projectVersion.systemVersion}`);
}
```

### At Runtime (Laravel)
```php
// DesignSystemServiceProvider.php
public function boot(): void
{
    $systemVersion = json_decode(file_get_contents(base_path('vendor/design-intelligence/system/version.json')), true);
    $projectVersion = json_decode(file_get_contents(base_path('design-system/version.json')), true);
    
    if (!version_compare($systemVersion['version'], $projectVersion['systemVersion'], '>=')) {
        \Log::warning("Design system version mismatch", [
            'system' => $systemVersion['version'],
            'project_requires' => $projectVersion['systemVersion']
        ]);
    }
    
    // Share versions with Blade
    view()->share('designSystemVersion', $systemVersion['version']);
    view()->share('projectVersion', $projectVersion['version']);
}
```

## Version Drift Detection

```bash
# Check for drift
design-system-architect drift --project=example-saas

# Output:
# SYSTEM: 2.1.0
# PROJECT: 3.2.0 (requires system ^2.0.0) ✅
# 
# TOKENS:
#   primitive: 2.1.0 (project uses 2.1.0) ✅
#   semantic:  2.1.0 (project uses 2.1.0) ✅
#   component: 2.1.0 (project uses 2.0.0) ⚠️  OUTDATED
# 
# ADAPTERS:
#   tailwind-v3: 2.1.0 (project uses 2.1.0) ✅
#   css: 2.1.0 (project uses 2.1.0) ✅
```

## Lockfile Strategy

```json
// pnpm-lock.yaml (excerpt)
"@design-intelligence/system@^2.0.0":
  version "2.1.0"
  resolved "https://registry.npmjs.org/@design-intelligence/system/-/system-2.1.0.tgz"
  integrity sha512-...

"@design-intelligence/example-saas@^3.0.0":
  version "3.2.0"
  resolved "file:../PROJECT_SYSTEMS/example-saas"
  dependencies:
    "@design-intelligence/system" "^2.0.0"
```

## Breaking Change Communication

### Deprecation Notices
```markdown
# DEPRECATED: color.brand.primary

**Since:** v2.0.0
**Removed in:** v3.0.0
**Use instead:** color.accent.primary

```json
// Will work until v3.0.0
"color": {
  "brand": {
    "primary": { "$value": "{color.accent.primary}", "$type": "color", "$deprecated": true }
  }
}
```
```

### Migration Timeline
```
v2.0.0 ────────────────── v3.0.0
   │                        │
   ├─ Deprecation notice   ├─ Removal
   ├─ Migration guide      ├─ Codemod
   └─ 6 months             └─ 1 month notice
```

## Version Commands

```bash
# Show current versions
design-system-architect version --project=example-saas

# Check for updates
design-system-architect outdated --project=example-saas

# Bump project version
design-system-architect version:bump --project=example-saas --type=minor

# Generate changelog
design-system-architect changelog --project=example-saas --from=3.1.0 --to=3.2.0
```