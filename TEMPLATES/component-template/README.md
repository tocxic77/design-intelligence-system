# Component Template

Starter template for new Blade components following the Laravel Design Contract.

## Usage

```bash
# Generate new component
pnpm --filter laravel-integration run generate:component -- --name=MyComponent --type=ui
```

## Component Types

| Type        | Directory                               | Examples                                               |
| ----------- | --------------------------------------- | ------------------------------------------------------ |
| `ui`        | `resources/views/components/ui/`        | button, input, badge, avatar, icon, spinner            |
| `layout`    | `resources/views/components/layout/`    | container, grid, stack, section, divider               |
| `composite` | `resources/views/components/composite/` | card, form-field, data-table, navigation, modal, toast |
| `forms`     | `resources/views/components/forms/`     | select, checkbox, radio, textarea                      |

## Template Structure

```blade
{{-- resources/views/components/{type}/{name}.blade.php --}}
@props([
    'variant' => 'default',
    'size' => 'md',
    'class' => '',
])

<?php
// Variant configurations using semantic tokens only
$variants = [
    'default' => 'bg-bg-primary text-text-primary border-border-default',
    'primary' => 'bg-accent-primary text-white',
    // ...
];

$sizeClasses = [
    'sm' => 'px-comp-sm py-comp-xs text-body-sm',
    'md' => 'px-comp-md py-comp-sm text-body-md',
    'lg' => 'px-comp-lg py-comp-md text-body-lg',
];

$variantClass = $variants[$variant] ?? $variants['default'];
$sizeClass = $sizeClasses[$size] ?? $sizeClasses['md'];
?>

<{tag} class="{{ $variantClass }} {{ $sizeClass }} {{ $class }}" {{ $attributes }}>
    {{ $slot }}
</{tag}>
```

## Rules

1. **Never hardcode values** — Use semantic tokens via Tailwind utilities or CSS variables
2. **Consume tokens** — Reference `--color-*`, `--spacing-*`, `--font-*`, `--radius-*`, `--shadow-*`, `--duration-*`
3. **Variants via tokens** — Each variant maps to semantic token combinations
4. **Sizes via tokens** — Size scales use component spacing tokens
5. **Accessibility** — Include focus-visible, ARIA, proper semantics
6. **Documentation** — Add `@props` with descriptions

## Token Reference Quick Map

| Need       | Token                          | Tailwind Utility        |
| ---------- | ------------------------------ | ----------------------- |
| Background | `--color-background-primary`   | `bg-bg-primary`         |
| Text       | `--color-text-primary`         | `text-text-primary`     |
| Accent     | `--color-accent-primary`       | `bg-accent-primary`     |
| Border     | `--color-border-default`       | `border-border-default` |
| Spacing    | `--spacing-component-md`       | `p-comp-md`             |
| Radius     | `--border-radius-component-md` | `rounded-comp`          |
| Shadow     | `--shadow-elevation-1`         | `shadow-elev-1`         |
| Duration   | `--motion-duration-fast`       | `duration-fast`         |

## Testing

```bash
# Render in browser and run visual QA
pnpm --filter visual-qa run inspect -- --url=http://localhost:3000/components/button --selector=.btn
```
