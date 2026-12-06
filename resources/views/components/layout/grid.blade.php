{{-- grid component --}}
@props([
    'variant' => 'default',
    'size' => 'md',
    'state' => 'default',
    'class' => '',
])

@php
$classes = ['grid'];

// Variant
match ($variant) {
    'default' => $classes[] = 'grid--default',
    'autoFit' => $classes[] = 'grid--autoFit',
    'autoFill' => $classes[] = 'grid--autoFill',
    default => $classes[] = 'grid--default',
};

$classString = implode(' ', array_merge($classes, $attributes->get('class') ? explode(' ', $attributes->get('class')) : []));
@endphp

<div {{ $attributes->merge(['class' => $classString]) }}>
    {{ $slot }}
</div>
