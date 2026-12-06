{{-- select component --}}
@props([
    'variant' => 'default',
    'size' => 'md',
    'state' => 'default',
    'class' => '',
])

@php
$classes = ['select'];

// Variant
match ($variant) {
    'default' => $classes[] = 'select--default',
    'searchable' => $classes[] = 'select--searchable',
    'multi' => $classes[] = 'select--multi',
    default => $classes[] = 'select--default',
};

// Size
match ($size) {
    'sm' => $classes[] = 'select--sm',
    'md' => $classes[] = 'select--md',
    'lg' => $classes[] = 'select--lg',
    default => $classes[] = 'select--md',
};

$classString = implode(' ', array_merge($classes, $attributes->get('class') ? explode(' ', $attributes->get('class')) : []));
@endphp

<div {{ $attributes->merge(['class' => $classString]) }}>
    {{ $slot }}
</div>
