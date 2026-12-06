{{-- dataTable component --}}
@props([
    'variant' => 'default',
    'size' => 'md',
    'state' => 'default',
    'class' => '',
])

@php
$classes = ['dataTable'];

// Variant
match ($variant) {
    'default' => $classes[] = 'dataTable--default',
    'sortable' => $classes[] = 'dataTable--sortable',
    'selectable' => $classes[] = 'dataTable--selectable',
    'expandable' => $classes[] = 'dataTable--expandable',
    default => $classes[] = 'dataTable--default',
};

// State
match ($state) {
    'default' => $classes[] = 'dataTable--default',
    'loading' => $classes[] = 'dataTable--loading',
    'empty' => $classes[] = 'dataTable--empty',
    'error' => $classes[] = 'dataTable--error',
};

$classString = implode(' ', array_merge($classes, $attributes->get('class') ? explode(' ', $attributes->get('class')) : []));
@endphp

<div {{ $attributes->merge(['class' => $classString]) }}>
    {{ $slot }}
</div>
