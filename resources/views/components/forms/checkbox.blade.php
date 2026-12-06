{{-- checkbox component --}}
@props([
    'variant' => 'default',
    'size' => 'md',
    'state' => 'default',
    'class' => '',
])

@php
$classes = ['checkbox'];

// Variant
match ($variant) {
    'default' => $classes[] = 'checkbox--default',
    'indeterminate' => $classes[] = 'checkbox--indeterminate',
    default => $classes[] = 'checkbox--default',
};

// Size
match ($size) {
    'sm' => $classes[] = 'checkbox--sm',
    'md' => $classes[] = 'checkbox--md',
    default => $classes[] = 'checkbox--md',
};

$classString = implode(' ', array_merge($classes, $attributes->get('class') ? explode(' ', $attributes->get('class')) : []));
@endphp

<div {{ $attributes->merge(['class' => $classString]) }}>
    {{ $slot }}
</div>
