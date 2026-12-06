{{-- toast component --}}
@props([
    'variant' => 'default',
    'size' => 'md',
    'state' => 'default',
    'message' => null,
    'onClose' => null,
    'class' => '',
])

@php
$classes = ['toast'];

// Variant
match ($variant) {
    'success' => $classes[] = 'toast--success',
    'error' => $classes[] = 'toast--error',
    'warning' => $classes[] = 'toast--warning',
    'info' => $classes[] = 'toast--info',
    'default' => $classes[] = 'toast--default',
    default => $classes[] = 'toast--default',
};

// Size
match ($size) {
    'sm' => $classes[] = 'toast--sm',
    'md' => $classes[] = 'toast--md',
    default => $classes[] = 'toast--md',
};

$classString = implode(' ', array_merge($classes, $attributes->get('class') ? explode(' ', $attributes->get('class')) : []));
@endphp

<div {{ $attributes->merge(['class' => $classString]) }}>
    {{ $slot }}
</div>
