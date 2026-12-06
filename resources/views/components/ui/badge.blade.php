{{-- badge component --}}
@props([
    'variant' => 'default',
    'size' => 'md',
    'state' => 'default',
    'class' => '',
])

@php
$classes = ['badge'];

// Variant
match ($variant) {
    'default' => $classes[] = 'badge--default',
    'success' => $classes[] = 'badge--success',
    'warning' => $classes[] = 'badge--warning',
    'error' => $classes[] = 'badge--error',
    'info' => $classes[] = 'badge--info',
    default => $classes[] = 'badge--default',
};

// Size
match ($size) {
    'sm' => $classes[] = 'badge--sm',
    'md' => $classes[] = 'badge--md',
    default => $classes[] = 'badge--md',
};

$classString = implode(' ', array_merge($classes, $attributes->get('class') ? explode(' ', $attributes->get('class')) : []));
@endphp

<div {{ $attributes->merge(['class' => $classString]) }}>
    {{ $slot }}
</div>
