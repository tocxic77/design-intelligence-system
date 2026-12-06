# Visual QA Fixture Template

Test fixtures for the Visual QA toolkit. Each fixture is a standalone HTML page that exercises specific component states and responsive behaviors.

## Structure

```
visual-qa-fixture/
├── button/
│   ├── index.html              # All button variants + states
│   ├── variants.json           # Expected token values per variant
│   └── baseline/               # Committed baseline screenshots
│       ├── chromium-desktop.png
│       ├── firefox-desktop.png
│       └── webkit-desktop.png
├── card/
│   ├── index.html
│   ├── variants.json
│   └── baseline/
├── input/
│   ├── index.html
│   ├── variants.json
│   └── baseline/
├── navigation/
│   ├── index.html
│   ├── variants.json
│   └── baseline/
└── layout/
    ├── container.html
    ├── grid.html
    ├── stack.html
    └── baseline/
```

## Fixture HTML Template

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Component Fixture: Button</title>
    <!-- Design tokens CSS -->
    <link rel="stylesheet" href="../../../dist/example-saas/css/variables.css">
    <!-- Tailwind (built) -->
    <link rel="stylesheet" href="../../../dist/example-saas/tailwind/v3/tailwind.css">
</head>
<body class="bg-bg-primary text-text-primary p-layout-gutter">
    
    <section class="mb-layout-section">
        <h2 class="text-heading-md mb-comp-md">Default Variants</h2>
        <div class="flex flex-wrap gap-comp-md">
            <button class="btn btn-primary">Primary</button>
            <button class="btn btn-secondary">Secondary</button>
            <button class="btn btn-ghost">Ghost</button>
            <button class="btn btn-danger">Danger</button>
        </div>
    </section>

    <section class="mb-layout-section">
        <h2 class="text-heading-md mb-comp-md">Sizes</h2>
        <div class="flex items-center gap-comp-md">
            <button class="btn btn-primary btn-sm">Small</button>
            <button class="btn btn-primary btn-md">Medium</button>
            <button class="btn btn-primary btn-lg">Large</button>
        </div>
    </section>

    <section class="mb-layout-section">
        <h2 class="text-heading-md mb-comp-md">States</h2>
        <div class="flex flex-wrap gap-comp-md">
            <button class="btn btn-primary">Default</button>
            <button class="btn btn-primary" disabled>Disabled</button>
            <button class="btn btn-primary" aria-busy="true">Loading</button>
        </div>
    </section>

    <section class="mb-layout-section">
        <h2 class="text-heading-md mb-comp-md">Focus States</h2>
        <p class="text-text-muted mb-comp-sm">Tab to see focus rings</p>
        <div class="flex flex-wrap gap-comp-md">
            <button class="btn btn-primary">Focusable</button>
            <button class="btn btn-secondary">Focusable</button>
        </div>
    </section>

</body>
</html>
```

## Variants.json Schema

```json
{
  "component": "button",
  "variants": [
    {
      "name": "primary",
      "selectors": [".btn-primary"],
      "expected": {
        "backgroundColor": "var(--color-accent-primary)",
        "color": "var(--color-accent-on-primary)",
        "borderRadius": "var(--border-radius-component-md)",
        "padding": "var(--spacing-component-sm) var(--spacing-component-md)",
        "fontSize": "var(--font-size-body-md)",
        "fontWeight": "var(--font-weight-medium)"
      },
      "states": {
        "hover": { "backgroundColor": "var(--color-accent-primary-hover)" },
        "focus": { "boxShadow": "var(--shadow-focus-ring)" },
        "disabled": { "opacity": "0.5" }
      }
    }
  ],
  "breakpoints": {
    "mobile": { "width": 375 },
    "tablet": { "width": 768 },
    "desktop": { "width": 1024 },
    "wide": { "width": 1440 }
  }
}
```

## Running Fixtures

```bash
# Start test server
cd TEMPLATES/visual-qa-fixture && npx serve .

# Run visual QA against fixture
pnpm --filter visual-qa run inspect \
  --url=http://localhost:3000/button \
  --project=example-saas \
  --fixture=button
```

## Baseline Management

1. **Initial baseline**: Run once, commit `baseline/` screenshots
2. **Update baseline**: `pnpm --filter visual-qa run regress -- --update-baseline`
3. **CI**: Fails if current screenshots differ >0.1% from baseline

## Required Fixtures (Minimum)

- [ ] `button/` — All variants, sizes, states
- [ ] `input/` — Default, focus, error, disabled, with label
- [ ] `card/` — Default, elevated, outlined, interactive
- [ ] `badge/` — All variants, sizes
- [ ] `navigation/` — Mobile (hamburger), tablet, desktop
- [ ] `layout/container/` — All max-widths
- [ ] `layout/grid/` — 1-4 columns, responsive
- [ ] `layout/stack/` — All gap sizes