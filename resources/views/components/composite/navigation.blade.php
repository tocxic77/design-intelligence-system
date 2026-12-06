{{-- navigation component --}}
@props([
    'variant' => 'default',
    'size' => 'md',
    'state' => 'default',
    'class' => '',
])

@php
$classes = ['navigation'];

// Variant
match ($variant) {
    'sidebar' => $classes[] = 'navigation--sidebar',
    'tabs' => $classes[] = 'navigation--tabs',
    'breadcrumbs' => $classes[] = 'navigation--breadcrumbs',
    'pagination' => $classes[] = 'navigation--pagination',
    default => $classes[] = 'navigation--default',
};

$classString = implode(' ', array_merge($classes, $attributes->get('class') ? explode(' ', $attributes->get('class')) : []));
@endphp

<div {{ $attributes->merge(['class' => $classString]) }}>
    {{ $slot }}
</div>
