# Migration Guides — Reference Guide

## Overview

Migration guides provide **automated, safe transitions** between design system versions. Each migration is a codemod that transforms tokens, components, and configs.

## Versioning Strategy

```
MAJOR.MINOR.PATCH

MAJOR: Breaking changes (token renames, structure changes, removed tokens)
MINOR: New tokens, new components, new platforms (backward compatible)
PATCH: Bug fixes, value adjustments, documentation
```

## Migration Types

### 1. Token Renames (Major)
```javascript
// migrations/v2.0.0/token-renames.js
export const tokenRenames = {
  // Old path → New path
  'color.brand.primary': 'color.accent.primary',
  'color.brand.secondary': 'color.accent.secondary',
  'spacing.ui': 'spacing.component',
  'spacing.layout': 'spacing.layout',
  'radius.sm': 'border.radius.component.sm',
  'radius.md': 'border.radius.component.md',
  'radius.lg': 'border.radius.component.lg',
  'shadow.sm': 'shadow.elevation.1',
  'shadow.md': 'shadow.elevation.2',
  'shadow.lg': 'shadow.elevation.3',
  'shadow.xl': 'shadow.elevation.4',
  'zIndex.modal': 'zIndex.modal',
  'zIndex.tooltip': 'zIndex.tooltip',
};

export function migrateTokenReferences(tokens) {
  // Deep traverse and replace
  return transform(tokens, (value, path) => {
    const oldPath = path.join('.');
    if (tokenRenames[oldPath]) {
      return { ...value, $value: tokenRenames[oldPath] };
    }
    return value;
  });
}
```

### 2. Token Structure Changes (Major)
```javascript
// migrations/v2.0.0/structure-changes.js
export function migrateColorStructure(v1Tokens) {
  // v1: flat color object
  // v2: semantic color with dark/light
  
  const v2 = {};
  
  // Background
  v2.color = {
    semantic: {
      background: {
        primary: {
          light: v1Tokens.color.backgroundPrimary,
          dark: v1Tokens.color.backgroundPrimaryDark || invert(v1Tokens.color.backgroundPrimary)
        },
        // ...
      },
      text: { /* ... */ },
      accent: { /* ... */ },
      border: { /* ... */ },
      status: { /* ... */ },
    }
  };
  
  return v2;
}
```

### 3. New Required Tokens (Minor)
```javascript
// migrations/v1.2.0/add-missing-tokens.js
export const requiredTokens = {
  'motion.duration.instant': { $value: '0ms', $type: 'duration' },
  'motion.easing.accelerate': { $value: 'cubic-bezier(0.4, 0, 1, 1)', $type: 'cubicBezier' },
  'zIndex.toast': { $value: 700, $type: 'number' },
  'maxWidth.narrow': { $value: '480px', $type: 'dimension' },
};

export function addMissingTokens(tokens) {
  for (const [path, token] of Object.entries(requiredTokens)) {
    if (!getPath(tokens, path)) {
      setPath(tokens, path, token);
    }
  }
  return tokens;
}
```

### 4. Platform Adapter Updates (Minor)
```javascript
// migrations/v1.3.0/tailwind-v4-support.js
export function addTailwindV4Adapter(tokens) {
  // Generate theme.css + globals.css
  const themeCSS = buildTailwindV4Theme(tokens);
  const globalsCSS = buildTailwindV4Globals(tokens);
  
  return {
    ...tokens,
    platforms: {
      ...tokens.platforms,
      tailwindV4: { themeCSS, globalsCSS }
    }
  };
}
```

## Running Migrations

### CLI
```bash
# Dry run
design-system-architect migrate --project=my-project --from=1.0.0 --to=2.0.0 --dry-run

# Execute
design-system-architect migrate --project=my-project --from=1.0.0 --to=2.0.0

# With backup
design-system-architect migrate --project=my-project --from=1.0.0 --to=2.0.0 --backup
```

### Programmatic
```javascript
import { migrate } from 'design-system-architect/migrations';

const result = await migrate({
  project: 'my-project',
  from: '1.0.0',
  to: '2.0.0',
  dryRun: false,
  backup: true,
});

console.log(result.applied);     // ['token-renames', 'structure-changes']
console.log(result.skipped);     // []
console.log(result.errors);      // []
console.log(result.backupPath);  // '/backups/my-project-1.0.0-20240115'
```

## Migration Pipeline

```
Source Tokens
      ↓
[Backup Current]
      ↓
[Validate Source]
      ↓
[Run Migrations in Order]
      ↓
[Validate Result]
      ↓
[Generate Platform Outputs]
      ↓
[Visual QA Regression Test]
      ↓
[Commit / Rollback]
```

## Validation Rules

Each migration must:
- [ ] Be idempotent (safe to run twice)
- [ ] Have inverse for rollback
- [ ] Include test fixtures
- [ ] Document breaking changes
- [ ] Update version.json

## Version.json Format
```json
{
  "version": "2.0.0",
  "systemVersion": "2.0.0",
  "description": "Example SaaS - Major redesign with new token structure",
  "migrations": [
    "token-renames",
    "color-structure",
    "spacing-restructure"
  ],
  "breakingChanges": [
    "color.brand.* → color.accent.*",
    "spacing.ui → spacing.component",
    "radius.* → border.radius.component.*"
  ],
  "deprecated": [
    "color.gray.* (use color.primitive.graphite.*)"
  ],
  "added": [
    "motion.duration.instant",
    "zIndex.toast",
    "maxWidth.narrow"
  ]
}
```

## Rollback Procedure

```bash
# Automatic rollback
design-system-architect rollback --project=my-project --to=1.0.0

# Manual rollback
# 1. Restore tokens from backup
cp backups/my-project-1.0.0/tokens.dtcg.json PROJECT_SYSTEMS/my-project/

# 2. Rebuild platforms
design-system-architect build --project=my-project

# 3. Run Visual QA
visual-qa inspect --project=my-project --url=http://localhost:3000
```

## Migration Testing

```javascript
// test/fixtures/v1-tokens.json
// test/fixtures/v2-expected.json

test('migrate v1 to v2', () => {
  const v1 = loadFixture('v1-tokens.json');
  const expected = loadFixture('v2-expected.json');
  const result = migrate(v1, '1.0.0', '2.0.0');
  expect(result).toEqual(expected);
});
```

## Changelog Format

```markdown
# Changelog

## [2.0.0] - 2024-01-15

### Breaking Changes
- Renamed `color.brand.*` to `color.accent.*`
- Restructured color tokens to semantic dark/light format
- Renamed `spacing.ui` to `spacing.component`

### Added
- `motion.duration.instant` token
- `zIndex.toast` token (700)
- `maxWidth.narrow` token (480px)
- Tailwind v4 platform adapter

### Fixed
- Contrast ratios for status colors in dark mode
- Focus ring token now uses accent color

### Migration
Run `design-system-architect migrate --from=1.0.0 --to=2.0.0`
```