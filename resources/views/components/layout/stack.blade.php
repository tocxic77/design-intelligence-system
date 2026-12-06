{{-- stack component --}}
@props([
    'variant' => 'default',
    'size' => 'md',
    'state' => 'default',
    'class' => '',
])

@php
$classes = ['stack'];

// Variant
match ($variant) {
    'default' => $classes[] = 'stack--default',
    'inline' => $classes[] = 'stack--inline',
    'spaceBetween' => $classes[] = 'stack--spaceBetween',
    default => $classes[] = 'stack--default',
};

$classString = implode(' ', array_merge($classes, $attributes->get('class') ? explode(' ', $attributes->get('class')) : []));
@endphp

<div {{ $attributes->merge(['class' => $classString]) }}>
    {{ $slot }}
</div>
