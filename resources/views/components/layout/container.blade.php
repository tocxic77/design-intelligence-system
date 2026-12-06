{{-- container component --}}
@props([
    'variant' => 'default',
    'size' => 'md',
    'state' => 'default',
    'class' => '',
])

@php
$classes = ['container'];

// Variant
match ($variant) {
    'default' => $classes[] = 'container--default',
    'narrow' => $classes[] = 'container--narrow',
    'wide' => $classes[] = 'container--wide',
    'full' => $classes[] = 'container--full',
    default => $classes[] = 'container--default',
};

$classString = implode(' ', array_merge($classes, $attributes->get('class') ? explode(' ', $attributes->get('class')) : []));
@endphp

<div {{ $attributes->merge(['class' => $classString]) }}>
    {{ $slot }}
</div>
