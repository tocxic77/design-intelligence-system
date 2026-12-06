{{-- radio component --}}
@props([
    'variant' => 'default',
    'size' => 'md',
    'state' => 'default',
    'class' => '',
])

@php
$classes = ['radio'];

// Variant
match ($variant) {
    'default' => $classes[] = 'radio--default',
    'inline' => $classes[] = 'radio--inline',
    default => $classes[] = 'radio--default',
};

// Size
match ($size) {
    'sm' => $classes[] = 'radio--sm',
    'md' => $classes[] = 'radio--md',
    default => $classes[] = 'radio--md',
};

$classString = implode(' ', array_merge($classes, $attributes->get('class') ? explode(' ', $attributes->get('class')) : []));
@endphp

<div {{ $attributes->merge(['class' => $classString]) }}>
    {{ $slot }}
</div>
