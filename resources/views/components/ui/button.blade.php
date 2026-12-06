{{-- button component --}}
@props([
    'variant' => 'default',
    'size' => 'md',
    'state' => 'default',
    'href' => null,
    'disabled' => false,
    'loading' => false,
    'class' => '',
])

@php
$classes = ['button'];

// Variant
match ($variant) {
    'primary' => $classes[] = 'button--primary',
    'secondary' => $classes[] = 'button--secondary',
    'ghost' => $classes[] = 'button--ghost',
    'danger' => $classes[] = 'button--danger',
    default => $classes[] = 'button--default',
};

// Size
match ($size) {
    'sm' => $classes[] = 'button--sm',
    'md' => $classes[] = 'button--md',
    'lg' => $classes[] = 'button--lg',
    default => $classes[] = 'button--md',
};

// State
match ($state) {
    'focus' => $classes[] = 'button--focus',
    'disabled' => $classes[] = 'button--disabled',
    'loading' => $classes[] = 'button--loading',
};

if ($disabled || $loading) $classes[] = 'button--disabled';
if ($loading) $classes[] = 'button--loading';
$classString = implode(' ', array_merge($classes, $attributes->get('class') ? explode(' ', $attributes->get('class')) : []));
@endphp

@if($href)
    <a {{ $attributes->merge(['class' => $classString, 'href' => $href, 'role' => 'button', 'aria-disabled' => $disabled || $loading ? 'true' : 'false']) }}>
@else
    <button {{ $attributes->merge(['class' => $classString, 'type' => 'button', 'disabled' => $disabled || $loading, 'aria-busy' => $loading ? 'true' : 'false']) }}>
@endif
        @if($loading)
            <x-icon name="spinner" class="w-4 h-4 animate-spin mr-2" />
        @endif
        {{ $slot }}
@if($href)</a>@else</button>@endif
