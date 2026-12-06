{{-- textarea component --}}
@props([
    'variant' => 'default',
    'size' => 'md',
    'state' => 'default',
    'class' => '',
])

@php
$classes = ['textarea'];

// Variant
match ($variant) {
    'default' => $classes[] = 'textarea--default',
    'resizable' => $classes[] = 'textarea--resizable',
    'autoGrow' => $classes[] = 'textarea--autoGrow',
    default => $classes[] = 'textarea--default',
};

// Size
match ($size) {
    'sm' => $classes[] = 'textarea--sm',
    'md' => $classes[] = 'textarea--md',
    'lg' => $classes[] = 'textarea--lg',
    default => $classes[] = 'textarea--md',
};

$classString = implode(' ', array_merge($classes, $attributes->get('class') ? explode(' ', $attributes->get('class')) : []));
@endphp

<div {{ $attributes->merge(['class' => $classString]) }}>
    {{ $slot }}
</div>
