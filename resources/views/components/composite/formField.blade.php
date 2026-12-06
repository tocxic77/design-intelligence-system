{{-- formField component --}}
@props([
    'variant' => 'default',
    'size' => 'md',
    'state' => 'default',
    'class' => '',
])

@php
$classes = ['formField'];

// Variant
match ($variant) {
    'default' => $classes[] = 'formField--default',
    'required' => $classes[] = 'formField--required',
    'error' => $classes[] = 'formField--error',
    'success' => $classes[] = 'formField--success',
    default => $classes[] = 'formField--default',
};

$classString = implode(' ', array_merge($classes, $attributes->get('class') ? explode(' ', $attributes->get('class')) : []));
@endphp

<div {{ $attributes->merge(['class' => $classString]) }}>
    {{ $slot }}
</div>
