{{-- Button Component --}}
@props([
    'variant' => 'primary',
    'size' => 'md',
    'disabled' => false,
    'loading' => false,
    'icon' => null,
    'iconPosition' => 'left',
    'type' => 'button',
    'attributes' => []
])

<?php
$variants = [
    'primary' => 'bg-accent-primary text-white hover:bg-accent-primary-hover',
    'secondary' => 'bg-bg-secondary text-text-primary hover:bg-bg-tertiary',
    'outline' => 'border border-border-primary text-text-primary hover:bg-bg-secondary',
    'ghost' => 'text-text-primary hover:bg-bg-secondary',
    'danger' => 'bg-status-error text-white hover:bg-status-error-hover'
];

$sizes = [
    'xs' => 'px-2 py-1 text-xs',
    'sm' => 'px-3 py-1.5 text-sm',
    'md' => 'px-4 py-2 text-base',
    'lg' => 'px-6 py-3 text-lg',
    'xl' => 'px-8 py-4 text-xl'
];

$variantClass = $variants[$variant] ?? $variants['primary'];
$sizeClass = $sizes[$size] ?? $sizes['md'];
$attributes = $attributes->merge(['class' => "inline-flex items-center justify-center font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed {$variantClass} {$sizeClass}"]);
?>

<button {{ $attributes->class($attributes->get('class')) }} type="{{ $type }}" {{ $disabled || $loading ? 'disabled' : '' }}>
    @if ($loading)
        <svg class="animate-spin -ml-1 mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
    @elseif ($icon && $iconPosition === 'left')
        <span class="mr-2">{{ $icon }}</span>
    @endif

    {{ $slot }}

    @if ($icon && $iconPosition === 'right')
        <span class="ml-2">{{ $icon }}</span>
    @endif
</button>