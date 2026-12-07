# Blade Component Patterns — Reference Guide

## Overview

Blade components are the **building blocks** of the Laravel implementation. They consume design tokens exclusively via CSS custom properties or Tailwind utilities — never hardcoded values.

## Component Architecture

### Directory Structure

```
resources/views/components/
├── ui/              # Primitives (atomic)
│   ├── button.blade.php
│   ├── input.blade.php
│   ├── badge.blade.php
│   ├── avatar.blade.php
│   ├── icon.blade.php
│   └── spinner.blade.php
├── layout/          # Structural
│   ├── container.blade.php
│   ├── grid.blade.php
│   ├── stack.blade.php
│   ├── section.blade.php
│   └── divider.blade.php
├── composite/       # Composed patterns
│   ├── card.blade.php
│   ├── form-field.blade.php
│   ├── data-table.blade.php
│   ├── navigation.blade.php
│   ├── modal.blade.php
│   └── toast.blade.php
└── forms/           # Form-specific
    ├── select.blade.php
    ├── checkbox.blade.php
    ├── radio.blade.php
    └── textarea.blade.php
```

## Component Contract

Every component follows this contract:

### 1. Props Declaration

```blade
@props([
    'variant' => 'default',
    'size' => 'md',
    'class' => '',
    'disabled' => false,
    // ... component-specific props
])
```

### 2. Variant Configuration (Token-Driven)

```php
<?php
$variants = [
    'default' => 'bg-bg-primary text-text-primary border-border-default',
    'primary' => 'bg-accent-primary text-accent-on-primary',
    'secondary' => 'bg-bg-secondary text-text-primary border-border-default',
    'ghost' => 'bg-transparent text-text-primary hover:bg-bg-tertiary',
    'danger' => 'bg-status-error text-white',
    'success' => 'bg-status-success text-white',
];

$sizeClasses = [
    'xs' => 'px-comp-xs py-comp-xs text-body-xs',
    'sm' => 'px-comp-sm py-comp-xs text-body-sm',
    'md' => 'px-comp-md py-comp-sm text-body-md',
    'lg' => 'px-comp-lg py-comp-md text-body-lg',
    'xl' => 'px-comp-xl py-comp-lg text-body-xl',
];

$variantClass = $variants[$variant] ?? $variants['default'];
$sizeClass = $sizeClasses[$size] ?? $sizeClasses['md'];
?>
```

### 3. Root Element with Attributes

```blade
<button
    class="{{ $variantClass }} {{ $sizeClass }} rounded-comp border border-solid transition-colors duration-fast focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent-primary disabled:opacity-50 disabled:cursor-not-allowed {{ $class }}"
    {{ $attributes->merge(['disabled' => $disabled]) }}
>
    {{ $slot }}
</button>
```

## Token Consumption Patterns

### CSS Custom Properties (Tailwind v4 / No Tailwind)

```blade
<div class="card" style="
    --card-bg: var(--color-background-primary);
    --card-border: var(--color-border-default);
    --card-radius: var(--border-radius-component-md);
    --card-shadow: var(--shadow-elevation-1);
">
```

### Tailwind v3 Utilities (Mapped to Tokens)

```blade
<!-- Spacing -->
<p class="p-comp-md">     <!-- padding: var(--spacing-component-md) -->
<div class="gap-comp-lg"> <!-- gap: var(--spacing-component-lg) -->
<div class="m-layout-section"> <!-- margin: var(--spacing-layout-section) -->

<!-- Colors -->
<div class="bg-bg-primary text-text-primary border-border-default">
<button class="bg-accent-primary text-accent-on-primary hover:bg-accent-primary-hover">

<!-- Typography -->
<h1 class="text-heading-xl font-heading">
<p class="text-body-md text-text-secondary">

<!-- Borders -->
<div class="rounded-comp border border-border-default">

<!-- Shadows -->
<div class="shadow-elev-1">  <!-- var(--shadow-elevation-1) -->
<div class="shadow-elev-2">  <!-- var(--shadow-elevation-2) -->

<!-- Motion -->
<div class="duration-fast ease-standard">
```

### Tailwind v4 (@theme)

```blade
<!-- Direct token usage via @theme -->
<div class="bg-bg-primary text-text-primary rounded-comp">
```

## Component Examples

### Button (UI Primitive)

```blade
{{-- resources/views/components/ui/button.blade.php --}}
@props([
    'variant' => 'default',
    'size' => 'md',
    'class' => '',
    'disabled' => false,
    'loading' => false,
    'type' => 'button',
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

<button
    type="{{ $type }}"
    class="{{ $baseClasses }} {{ $variantClass }} {{ $sizeClass }} {{ $class }}"
    disabled="{{ $disabled || $loading }}"
    {{ $attributes }}
>
    @if($loading)
        <x-ui.spinner class="h-4 w-4" />
    @endif
    {{ $slot }}
</button>
```

### Input (UI Primitive)

```blade
{{-- resources/views/components/ui/input.blade.php --}}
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

### Card (Composite)

```blade
{{-- resources/views/components/composite/card.blade.php --}}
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
    class="rounded-comp {{ $variantClass }} {{ $paddingClass }} {{ $interactiveClass }} {{ $class }}"
    {{ $attributes }}
>
    {{ $slot }}
</div>
```

### Container (Layout)

```blade
{{-- resources/views/components/layout/container.blade.php --}}
@props([
    'size' => 'standard',
    'class' => '',
])

<?php
$sizes = [
    'narrow' => 'max-w-narrow',      // 480px
    'read' => 'max-w-read',          // 720px
    'standard' => 'max-w-standard',  // 1024px
    'wide' => 'max-w-wide',          // 1440px
    'full' => 'max-w-full',
];

$sizeClass = $sizes[$size] ?? $sizes['standard'];
?>

<div class="mx-auto px-comp-gutter {{ $sizeClass }} {{ $class }}">
    {{ $slot }}
</div>
```

### Grid (Layout)

```blade
{{-- resources/views/components/layout/grid.blade.php --}}
@props([
    'cols' => 1,
    'gap' => 'md',
    'responsive' => true,
    'class' => '',
])

<?php
$gapClasses = [
    'xs' => 'gap-comp-xs',
    'sm' => 'gap-comp-sm',
    'md' => 'gap-comp-md',
    'lg' => 'gap-comp-lg',
    'xl' => 'gap-comp-xl',
    'layout' => 'gap-layout-gutter',
];

$gapClass = $gapClasses[$gap] ?? $gapClasses['md'];

$colClass = '';
if ($responsive) {
    // Mobile-first: 1 col → tablet 2 → desktop $cols
    $colClass = 'grid-cols-1';
    if ($cols >= 2) $colClass .= ' md:grid-cols-2';
    if ($cols >= 3) $colClass .= ' lg:grid-cols-3';
    if ($cols >= 4) $colClass .= ' xl:grid-cols-4';
} else {
    $colClass = "grid-cols-{$cols}";
}
?>

<div class="grid {{ $colClass }} {{ $gapClass }} {{ $class }}">
    {{ $slot }}
</div>
```

### Stack (Layout)

```blade
{{-- resources/views/components/layout/stack.blade.php --}}
@props([
    'direction' => 'vertical',
    'gap' => 'md',
    'align' => 'stretch',
    'class' => '',
])

<?php
$gapClasses = [
    'xs' => 'gap-comp-xs',
    'sm' => 'gap-comp-sm',
    'md' => 'gap-comp-md',
    'lg' => 'gap-comp-lg',
    'xl' => 'gap-comp-xl',
];

$directionClass = $direction === 'horizontal' ? 'flex-row' : 'flex-col';
$alignClasses = [
    'start' => 'items-start',
    'center' => 'items-center',
    'end' => 'items-end',
    'stretch' => 'items-stretch',
    'baseline' => 'items-baseline',
];

$gapClass = $gapClasses[$gap] ?? $gapClasses['md'];
$alignClass = $alignClasses[$align] ?? $alignClasses['stretch'];
?>

<div class="flex {{ $directionClass }} {{ $alignClass }} {{ $gapClass }} {{ $class }}">
    {{ $slot }}
</div>
```

### Form Field (Composite)

```blade
{{-- resources/views/components/composite/form-field.blade.php --}}
@props([
    'label' => null,
    'error' => null,
    'hint' => null,
    'required' => false,
    'class' => '',
])

<div class="{{ $class }}">
    @if($label)
        <label class="block text-body-sm font-medium text-text-primary mb-comp-xs">
            {{ $label }}
            @if($required)
                <span class="text-status-error ml-1" aria-hidden="true">*</span>
            @endif
        </label>
    @endif

    <div class="relative">
        {{ $slot }}
    </div>

    @if($error)
        <p class="mt-comp-xs text-body-sm text-status-error" role="alert">
            {{ $error }}
        </p>
    @elseif($hint)
        <p class="mt-comp-xs text-body-sm text-text-muted">
            {{ $hint }}
        </p>
    @endif
</div>
```

### Modal (Composite)

```blade
{{-- resources/views/components/composite/modal.blade.php --}}
@props([
    'open' => false,
    'title' => null,
    'size' => 'md',
    'closeable' => true,
    'class' => '',
])

<?php
$sizes = [
    'sm' => 'max-w-sm',
    'md' => 'max-w-md',
    'lg' => 'max-w-lg',
    'xl' => 'max-w-xl',
    'full' => 'max-w-4xl',
];

$sizeClass = $sizes[$size] ?? $sizes['md'];
?>

@if($open)
    <div class="fixed inset-0 z-modal-backdrop flex items-center justify-center p-comp-md"
         role="dialog" aria-modal="true" aria-labelledby="{{ $title ? 'modal-title' : null }}">
        <!-- Backdrop -->
        <div class="absolute inset-0 bg-black/50 backdrop-blur-sm"
             wire:click="$dispatch('close-modal')"></div>

        <!-- Modal -->
        <div class="relative w-full {{ $sizeClass }} bg-bg-primary rounded-comp-lg shadow-elev-4
                    animate-in fade-in-0 zoom-in-95 duration-fast {{ $class }}">
            @if($title || $closeable)
                <div class="flex items-center justify-between p-comp-md border-b border-border-default">
                    @if($title)
                        <h2 id="modal-title" class="text-heading-md font-semibold text-text-primary">
                            {{ $title }}
                        </h2>
                    @endif
                    @if($closeable)
                        <button
                            wire:click="$dispatch('close-modal')"
                            class="p-comp-xs text-text-muted hover:text-text-primary
                                   rounded-comp hover:bg-bg-tertiary transition-colors duration-fast
                                   focus:outline-none focus:ring-2 focus:ring-accent-primary"
                            aria-label="Close modal"
                        >
                            <x-ui.icon name="x" class="h-5 w-5" />
                        </button>
                    @endif
                </div>
            @endif

            <div class="p-comp-md">
                {{ $slot }}
            </div>
        </div>
    </div>
@endif
```

## Anti-Patterns

| Anti-Pattern             | Problem                  | Fix                       |
| ------------------------ | ------------------------ | ------------------------- |
| Hardcoded colors         | `bg-blue-500`            | Use `bg-accent-primary`   |
| Hardcoded spacing        | `p-4`                    | Use `p-comp-md`           |
| Hardcoded radius         | `rounded-lg`             | Use `rounded-comp`        |
| Inline styles for tokens | `style="color: #2563eb"` | Use utility or CSS var    |
| Missing focus states     | No `:focus-visible`      | Always include focus ring |
| No disabled states       | Inaccessible             | Add `disabled:opacity-50` |
| Props without defaults   | Errors when omitted      | Always provide defaults   |
| Slot without fallback    | Empty components         | Design for empty slots    |

## Validation Rules

Run `laravel-design validate` to check:

- [ ] No hardcoded color values (hex, rgb, named colors)
- [ ] No hardcoded spacing values (px, rem without token)
- [ ] No hardcoded border radius
- [ ] No hardcoded shadows
- [ ] No hardcoded font sizes
- [ ] No hardcoded durations
- [ ] All components have `@props` with defaults
- [ ] All interactive elements have focus styles
- [ ] All form inputs have labels
- [ ] All images have alt text
- [ ] Color contrast verified (via Visual QA)
