{{-- Card Component --}}
@props([
    'variant' => 'default',
    'padding' => 'md',
    'hover' => false,
    'attributes' => []
])

<?php
$variants = [
    'default' => 'bg-white border border-border-primary',
    'elevated' => 'bg-white shadow-elevation-1',
    'outlined' => 'bg-white border-2 border-border-primary',
    'filled' => 'bg-bg-secondary'
];

$paddings = [
    'none' => '',
    'sm' => 'p-4',
    'md' => 'p-6',
    'lg' => 'p-8',
    'xl' => 'p-10'
];

$variantClass = $variants[$variant] ?? $variants['default'];
$paddingClass = $paddings[$padding] ?? $paddings['md'];
$hoverClass = $hover ? 'transition-shadow hover:shadow-elevation-2' : '';

$attributes = $attributes->merge(['class' => "rounded-xl {$variantClass} {$paddingClass} {$hoverClass}"]);
?>

<div {{ $attributes->class($attributes->get('class')) }}>
    {{ $slot }}
</div>