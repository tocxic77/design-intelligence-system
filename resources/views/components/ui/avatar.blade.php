{{-- avatar component --}}
@props([
    'variant' => 'default',
    'size' => 'md',
    'state' => 'default',
    'class' => '',
])

@php
$classes = ['avatar'];

// Variant
match ($variant) {
    'image' => $classes[] = 'avatar--image',
    'initials' => $classes[] = 'avatar--initials',
    'fallback' => $classes[] = 'avatar--fallback',
    default => $classes[] = 'avatar--default',
};

// Size
match ($size) {
    'xs' => $classes[] = 'avatar--xs',
    'sm' => $classes[] = 'avatar--sm',
    'md' => $classes[] = 'avatar--md',
    'lg' => $classes[] = 'avatar--lg',
    'xl' => $classes[] = 'avatar--xl',
    default => $classes[] = 'avatar--md',
};

$classString = implode(' ', array_merge($classes, $attributes->get('class') ? explode(' ', $attributes->get('class')) : []));
@endphp

<div {{ $attributes->merge(['class' => $classString]) }}>
    {{ $slot }}
</div>
