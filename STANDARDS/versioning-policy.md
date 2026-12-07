# Versioning Policy

**Version:** 1.0.0

## Overview

This policy governs versioning for the **Design Intelligence System** as a whole and its constituent parts (skills, toolkit packages, standards, templates).

## System Versioning (Monorepo)

The entire `design-intelligence-system` repository follows **Semantic Versioning 2.0.0** (SemVer).

### Version Format

```
MAJOR.MINOR.PATCH[-PRERELEASE][+BUILD]
```

Examples:

- `1.0.0` — First stable release
- `1.1.0` — New skill added, backward compatible
- `1.1.1` — Bug fix in visual-qa toolkit
- `2.0.0` — Breaking change: token structure reorganized
- `1.2.0-beta.1` — Pre-release for testing
- `1.2.0+20261204` — Build metadata

### Release Types

| Type            | Trigger                                                      | Version Bump                    | Example       |
| --------------- | ------------------------------------------------------------ | ------------------------------- | ------------- |
| **Major**       | Breaking changes to any public contract                      | MAJOR + 1, MINOR = 0, PATCH = 0 | 1.5.0 → 2.0.0 |
| **Minor**       | New features, new skills, new adapters (backward compatible) | MINOR + 1, PATCH = 0            | 1.5.0 → 1.6.0 |
| **Patch**       | Bug fixes, documentation, internal refactors                 | PATCH + 1                       | 1.5.0 → 1.5.1 |
| **Pre-release** | Release candidates, betas                                    | Append `-rc.1`, `-beta.2`, etc. | 2.0.0-rc.1    |

### Breaking Changes (Require Major)

- Token level structure changes (primitive/semantic/component)
- Reference resolution rules modified
- Skill interface changes (input/output contracts)
- Tailwind adapter output format changes
- Visual QA protocol finding schema changes
- Laravel contract component API changes
- CLI command signature changes
- File structure reorganization
- Minimum Node/pnpm version increase

### Non-Breaking (Minor or Patch)

- New skills added
- New token values added (no removals)
- New Tailwind utilities added
- New visual QA capabilities added
- New image research sources added
- Documentation improvements
- Bug fixes
- Performance improvements
- New templates added

## Package Versioning (Toolkit)

Each package in `TOOLKIT/*` is independently versioned but **released together** with the system.

### Package List

| Package                                    | Scope                            | Version Sync   |
| ------------------------------------------ | -------------------------------- | -------------- |
| `@design-intelligence/visual-qa`           | Visual QA toolkit                | System version |
| `@design-intelligence/design-tokens`       | Style Dictionary config + tokens | System version |
| `@design-intelligence/image-research`      | Image research toolkit           | System version |
| `@design-intelligence/laravel-integration` | Laravel generators + helpers     | System version |

### Version File Locations

```
design-intelligence-system/
├── package.json              # Root: system version
├── pnpm-lock.yaml            # Locked dependencies
├── TOOLKIT/
│   ├── visual-qa/
│   │   └── package.json      # Same as root
│   ├── design-tokens/
│   │   └── package.json      # Same as root
│   ├── image-research/
│   │   └── package.json      # Same as root
│   └── laravel-integration/
│       └── package.json      # Same as root
```

### Release Process

1. **Version bump** in root `package.json`
2. **Sync** to all toolkit `package.json` files (scripted)
3. **CHANGELOG.md** updated with release notes
4. **Git tag** created: `v{version}`
5. **GitHub Release** published with notes
6. **pnpm publish** for toolkit packages (if public registry)

## Standards & Templates Versioning

Standards (`STANDARDS/*.md`) and templates (`TEMPLATES/*/`) are **part of the system version** — they don't have independent versions.

### Change Tracking

- All changes tracked in `CHANGELOG.md`
- Standards reference system version in header:
  ```markdown
  # Token Levels and Structure Standard

  **Version:** 1.2.0 (part of design-intelligence-system v1.2.0)
  **Last Updated:** 2026-12-04
  ```

## Project Systems Versioning

Projects in `PROJECT_SYSTEMS/*` have **independent versioning** per project.

### Project Version Format

```
PROJECT_SYSTEMS/example-saas/
├── version.json              # {"version": "1.0.0", "systemVersion": "1.2.0"}
├── tokens.dtcg.json
├── direction.md
└── assets/
```

### Project Version Rules

- Projects track which system version they were built against
- Project minor/patch for design iterations
- Project major for rebranding/identity change
- System version compatibility noted

## Dependency Versioning

### Lockfile Policy

- `pnpm-lock.yaml` **always committed**
- `packageManager` field in root `package.json` pins pnpm version
- `.tool-versions` (asdf/mise) pins Node/pnpm for developers
- Renovate/Dependabot configured for **patch/minor only** — majors require manual review

### Allowed Dependency Ranges

| Dependency Type    | Range              | Example                                           |
| ------------------ | ------------------ | ------------------------------------------------- |
| Runtime (prod)     | Exact or tilde     | `"style-dictionary": "~4.0.0"`                    |
| Dev tools          | Exact or caret     | `"playwright": "^1.48.0"`                         |
| Peer deps          | Caret              | `"tailwindcss": "^3.4.0"`                         |
| Internal workspace | Workspace protocol | `"@design-intelligence/visual-qa": "workspace:*"` |

### Prohibited

- `*` or `latest` ranges
- Git dependencies without commit hash
- File dependencies outside workspace
- Unpinned GitHub Actions (`uses: actions/checkout@main` → `uses: actions/checkout@v4`)

## Release Channels

| Channel    | Branch      | Version Suffix  | Use Case            |
| ---------- | ----------- | --------------- | ------------------- |
| **Stable** | `main`      | None            | Production          |
| **Beta**   | `beta/*`    | `-beta.N`       | Pre-release testing |
| **RC**     | `release/*` | `-rc.N`         | Release candidates  |
| **Canary** | `canary`    | `-canary.{sha}` | Nightly/edge        |

## Changelog Format

Follows [Keep a Changelog](https://keepachangelog.com/) format:

```markdown
# Changelog

## [1.2.0] - 2026-12-04

### Added

- New `image-research` skill with Unsplash/Pexels adapters
- Tailwind 4.x CSS-first adapter (`platforms/tailwind/v4/`)
- Visual QA protocol: overlap detection, off-viewport detection

### Changed

- Token structure: formalized primitive/semantic/component levels
- Visual QA report format: added `confidence` and `classification` fields
- Laravel contract: added Tailwind 4 integration guide

### Fixed

- Style Dictionary v4 reference resolution for DTCG tokens
- Playwright browser install in CI environments
- pnpm workspace hoisting for sharp (libvips)

### Removed

- Legacy token format (single-level) — migrated to three-level

### Security

- Updated all dependencies to latest patched versions
```

## Git Tagging

```bash
# Tag format
git tag -a v1.2.0 -m "Release v1.2.0"

# Push tags
git push origin --tags

# Annotated tag message includes:
# - Version
# - Date
# - Link to CHANGELOG
# - Notable changes summary
```

## Backporting

- Critical fixes to `main` may be backported to latest stable branch
- Backport branch: `backport/v{MAJOR}.{MINOR}.{PATCH+1}`
- Version: `{MAJOR}.{MINOR}.{PATCH+1}`
- Only for: security fixes, data loss bugs, CI breakages

## Deprecation Policy

1. **Announce** in CHANGELOG and release notes
2. **Mark** in code with `@deprecated` JSDoc
3. **Wait** one minor release cycle (minimum 2 weeks)
4. **Remove** in next major release
5. **Document** migration path in CHANGELOG

## Compatibility Matrix

| System Version | Node | pnpm | Style Dictionary | Playwright | Tailwind   |
| -------------- | ---- | ---- | ---------------- | ---------- | ---------- |
| 1.x            | >=20 | >=9  | ^4.0             | ^1.48      | ^3.4, ^4.0 |
| 2.x            | >=22 | >=10 | ^5.0             | ^1.50      | ^4.0       |

Documented in `package.json` `engines` field and `.tool-versions`.
