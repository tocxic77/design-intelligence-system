{{-- card component --}}
@props([
    'variant' => 'default',
    'size' => 'md',
    'state' => 'default',
    'class' => '',
])

@php
$classes = ['card'];

// Variant
match ($variant) {
    'default' => $classes[] = 'card--default',
    'elevated' => $classes[] = 'card--elevated',
    'outlined' => $classes[] = 'card--outlined',
    'interactive' => $classes[] = 'card--interactive',
    default => $classes[] = 'card--default',
};

// Size
match ($size) {
    'sm' => $classes[] = 'card--sm',
    'md' => $classes[] = 'card--md',
    'lg' => $classes[] = 'card--lg',
    default => $classes[] = 'card--md',
};

$classString = implode(' ', array_merge($classes, $attributes->get('class') ? explode(' ', $attributes->get('class')) : []));
@endphp

<article {{ $attributes->merge(['class' => $classString]) }}>
    {{ $slot }}
</article>
