# Component Generation — Reference Guide

## Overview

Automated generation of **Blade components from component tokens**. Ensures 1:1 mapping between token API and implementation.

## Generation Pipeline

```
Component Tokens (DTCG)
        ↓
Template Engine (Handlebars/ETA)
        ↓
Blade Components
        ↓
Validation
        ↓
Visual QA
```

## Template Structure

### Base Template (components/base.blade.php)

```blade
{{-- Base template for all components --}}
@props([
    'class' => '',
    'attributes' => [],
])

<?php
$attrs = $attributes->merge($attributes ?? []);
if ($class) $attrs = $attrs->class($class);
?>

<{{ $tag ?? 'div' }} {{ $attrs }}>
    {{ $slot }}
</{{ $tag ?? 'div' }}>
```

### Button Template

```blade
{{-- templates/button.blade.php --}}
@props([
    'variant' => 'default',
    'size' => 'md',
    'class' => '',
    'disabled' => false,
    'loading' => false,
    'type' => 'button',
    'tag' => 'button',
])

<?php
$variants = [
    'default' => 'bg-bg-primary text-text-primary border-border-default',
    'primary' => 'bg-accent-primary text-accent-on-primary',
    'secondary' => 'bg-bg-secondary text-text-primary border-border-default',
    'ghost' => 'bg-transparent text-text-primary hover:bg-bg-tertiary',
    'danger' => 'bg-status-error text-white',
    'success' => 'bg-status-success text-white',
    'outline' => 'bg-transparent border-border-default text-text-primary hover:bg-bg-tertiary',
];

$sizes = [
    'xs' => 'px-comp-xs py-comp-xs text-body-xs gap-comp-xs',
    'sm' => 'px-comp-sm py-comp-xs text-body-sm gap-comp-sm',
    'md' => 'px-comp-md py-comp-sm text-body-md gap-comp-md',
    'lg' => 'px-comp-lg py-comp-md text-body-lg gap-comp-lg',
    'xl' => 'px-comp-xl py-comp-lg text-body-xl gap-comp-xl',
];

$variantClass = $variants[$variant] ?? $variants['default'];
$sizeClass = $sizes[$size] ?? $sizes['md'];

$baseClasses = 'inline-flex items-center justify-center font-medium rounded-comp border transition-colors duration-fast focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent-primary disabled:opacity-50 disabled:cursor-not-allowed';
?>

<{{ $tag }}
    type="{{ $type }}"
    class="{{ $baseClasses }} {{ $variantClass }} {{ $sizeClass }} {{ $class }}"
    disabled="{{ $disabled || $loading }}"
    {{ $attributes }}
>
    @if($loading)
        <x-ui.spinner class="h-4 w-4" />
    @endif
    {{ $slot }}
</{{ $tag }}>
```

### Input Template

```blade
{{-- templates/input.blade.php --}}
@props([
    'type' => 'text',
    'label' => null,
    'placeholder' => '',
    'error' => null,
    'hint' => null,
    'class' => '',
    'disabled' => false,
    'required' => false,
    'id' => null,
    'name' => null,
    'value' => null,
])

<?php
$inputId = $id ?? 'input-' . uniqid();
$describedBy = [];
if ($error) $describedBy[] = "{$inputId}-error";
if ($hint) $describedBy[] = "{$inputId}-hint";
$ariaDescribedBy = $describedBy ? implode(' ', $describedBy) : null;
?>

<div class="w-full">
    @if($label)
        <label for="{{ $inputId }}" class="block text-body-sm font-medium text-text-primary mb-comp-xs">
            {{ $label }}
            @if($required)
                <span class="text-status-error ml-1" aria-hidden="true">*</span>
            @endif
        </label>
    @endif

    <input
        type="{{ $type }}"
        id="{{ $inputId }}"
        name="{{ $name }}"
        value="{{ old($name, $value) }}"
        placeholder="{{ $placeholder }}"
        disabled="{{ $disabled }}"
        required="{{ $required }}"
        aria-describedby="{{ $ariaDescribedBy }}"
        aria-invalid="{{ $error ? 'true' : 'false' }}"
        class="w-full px-comp-md py-comp-sm text-body-md bg-bg-primary border rounded-comp
            placeholder:text-text-muted
            focus:outline-none focus:ring-2 focus:ring-offset-0
            disabled:opacity-50 disabled:cursor-not-allowed
            transition-colors duration-fast
            {{ $error
                ? 'border-status-error focus:ring-status-error focus:border-status-error'
                : 'border-border-default focus:ring-accent-primary focus:border-accent-primary' }}
            {{ $class }}"
        {{ $attributes }}
    />

    @if($error)
        <p id="{{ $inputId }}-error" class="mt-comp-xs text-body-sm text-status-error" role="alert">
            {{ $error }}
        </p>
    @endif

    @if($hint && !$error)
        <p id="{{ $inputId }}-hint" class="mt-comp-xs text-body-sm text-text-muted">
            {{ $hint }}
        </p>
    @endif
</div>
```

### Card Template

```blade
{{-- templates/card.blade.php --}}
@props([
    'variant' => 'default',
    'padding' => 'md',
    'class' => '',
    'hover' => false,
    'interactive' => false,
])

<?php
$variants = [
    'default' => 'bg-bg-primary border-border-default shadow-elev-1',
    'elevated' => 'bg-bg-primary shadow-elev-3 border-none',
    'outlined' => 'bg-transparent border-border-default border-2 shadow-none',
    'filled' => 'bg-bg-secondary border-none shadow-none',
    'interactive' => 'bg-bg-primary border-border-default shadow-elev-1 hover:shadow-elev-2 transition-shadow duration-fast cursor-pointer',
];

$paddings = [
    'none' => '',
    'xs' => 'p-comp-xs',
    'sm' => 'p-comp-sm',
    'md' => 'p-comp-md',
    'lg' => 'p-comp-lg',
    'xl' => 'p-comp-xl',
];

$variantClass = $variants[$variant] ?? $variants['default'];
$paddingClass = $paddings[$padding] ?? $paddings['md'];

$interactiveClass = $interactive || $variant === 'interactive'
    ? 'hover:shadow-elev-2 transition-shadow duration-fast cursor-pointer'
    : '';
?>

<div
    class="rounded-comp-lg {{ $variantClass }} {{ $paddingClass }} {{ $interactiveClass }} {{ $class }}"
    {{ $attributes }}
>
    {{ $slot }}
</div>
```

## Generator Script

```javascript
// scripts/generate-components.js
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs';
import { glob } from 'glob';
import { compile } from 'eta';

const TOKENS_PATH = 'dist/example-saas/json/tokens.json';
const TEMPLATES_DIR = 'scripts/templates/components';
const OUTPUT_DIR = 'resources/views/components';

async function generateComponents() {
  // Load component tokens
  const tokens = JSON.parse(readFileSync(TOKENS_PATH, 'utf-8'));
  const componentTokens = tokens.component || {};

  // Load templates
  const templateFiles = await glob(`${TEMPLATES_DIR}/*.blade.php`);

  for (const templateFile of templateFiles) {
    const componentName = templateFile.split('/').pop().replace('.blade.php', '');
    const componentToken = componentTokens[componentName];

    if (!componentToken) {
      console.warn(`No tokens for ${componentName}, skipping`);
      continue;
    }

    // Read template
    const template = readFileSync(templateFile, 'utf-8');

    // Compile with token data
    const compiled = compile(template);
    const output = compiled({
      component: componentToken,
      tokens: tokens.semantic,
      project: tokens.project,
      // Helper functions
      variantClass: (variants, variant) => variants[variant] || variants.default,
      sizeClass: (sizes, size) => sizes[size] || sizes.md,
      tokenRef: path => `{${path}}`,
    });

    // Write output
    const outputPath = `${OUTPUT_DIR}/ui/${componentName}.blade.php`;
    mkdirSync(dirname(outputPath), { recursive: true });
    writeFileSync(outputPath, output);

    console.log(`Generated: ${outputPath}`);
  }

  console.log('Component generation complete');
}

generateComponents().catch(console.error);
```

## Token-Driven Template Helpers

### Color Helper

```php
{{-- helpers/color.blade.php --}}
@php
function tokenColor($path, $mode = 'light') {
    // Resolves {color.semantic.background.primary.light} to CSS variable
    return "var(--" . str_replace('.', '-', $path) . ")";
}
@endphp
```

### Spacing Helper

```php
{{-- helpers/spacing.blade.php --}}
@php
function tokenSpacing($category, $size) {
    return "var(--spacing-{$category}-{$size})";
}
@endphp
```

### Typography Helper

```php
{{-- helpers/typography.blade.php --}}
@php
function tokenType($role, $size) {
    return [
        'font-size' => "var(--font-size-{$role}-{$size})",
        'line-height' => "var(--font-line-height-{$role}-{$size})",
        'letter-spacing' => "var(--font-letter-spacing-{$role}-{$size})",
        'font-weight' => "var(--font-weight-{$role}-{$size})",
        'font-family' => "var(--font-family-{$role})",
    ];
}
@endphp
```

## Variant Generation from Tokens

```javascript
// scripts/generate-variants.js
function generateVariantClasses(componentToken) {
  const variants = {};

  for (const [variantName, variantToken] of Object.entries(componentToken.variants)) {
    const classes = [];

    // Background
    if (variantToken.backgroundColor) {
      classes.push(`bg-${tokenToUtility(variantToken.backgroundColor)}`);
    }

    // Text color
    if (variantToken.color) {
      classes.push(`text-${tokenToUtility(variantToken.color)}`);
    }

    // Border
    if (variantToken.borderColor) {
      classes.push(`border-${tokenToUtility(variantToken.borderColor)}`);
    }

    // States
    const stateClasses = {};
    for (const [stateName, stateToken] of Object.entries(variantToken.states || {})) {
      const stateCls = [];
      if (stateToken.backgroundColor)
        stateCls.push(`bg-${tokenToUtility(stateToken.backgroundColor)}`);
      if (stateToken.boxShadow) stateCls.push(`shadow-${tokenToUtility(stateToken.boxShadow)}`);
      if (stateCls.length) stateClasses[stateName] = stateCls.join(' ');
    }

    variants[variantName] = {
      base: classes.join(' '),
      states: stateClasses,
    };
  }

  return variants;
}

function tokenToUtility(tokenRef) {
  // {color.semantic.accent.primary} → accent-primary
  return tokenRef
    .replace('{color.semantic.', '')
    .replace('{color.', '')
    .replace('}', '')
    .replace(/\./g, '-');
}
```

## Output Organization

```
resources/views/components/
├── ui/              # Generated from tokens (atomic)
│   ├── button.blade.php
│   ├── input.blade.php
│   ├── badge.blade.php
│   ├── avatar.blade.php
│   ├── icon.blade.php
│   └── spinner.blade.php
├── layout/          # Generated from tokens (structural)
│   ├── container.blade.php
│   ├── grid.blade.php
│   ├── stack.blade.php
│   ├── section.blade.php
│   └── divider.blade.php
├── composite/       # Hand-crafted (composed patterns)
│   ├── card.blade.php
│   ├── form-field.blade.php
│   ├── data-table.blade.php
│   ├── navigation.blade.php
│   ├── modal.blade.php
│   └── toast.blade.php
└── forms/           # Hand-crafted (form-specific)
    ├── select.blade.php
    ├── checkbox.blade.php
    ├── radio.blade.php
    └── textarea.blade.php
```

## Regeneration Workflow

```bash
# 1. Update component tokens (from art direction or manual)
# 2. Regenerate components
pnpm generate:components --project=example-saas

# 3. Validate generated components
pnpm laravel-design validate --project=example-saas --layer=blade

# 4. Visual QA
pnpm visual-qa inspect --project=example-saas --url=http://localhost:3000

# 5. Design critique
pnpm design-intelligence critique --project=example-saas --url=http://localhost:3000
```

## Anti-Patterns

| Anti-Pattern                    | Problem                | Fix                                      |
| ------------------------------- | ---------------------- | ---------------------------------------- |
| Hand-editing generated files    | Lost on regeneration   | Extend via composition, not modification |
| Missing token references        | Hardcoded values       | Templates must use token helpers         |
| No validation after generation  | Broken components      | Always validate + Visual QA              |
| Generating composite components | Too complex for tokens | Hand-craft composites                    |
| No version control on templates | Can't track changes    | Templates in repo                        |
