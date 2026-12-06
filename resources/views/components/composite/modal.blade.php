{{-- modal component --}}
@props([
    'variant' => 'default',
    'size' => 'md',
    'state' => 'default',
    'open' => false,
    'title' => null,
    'class' => '',
])

@php
$classes = ['modal'];

// Variant
match ($variant) {
    'default' => $classes[] = 'modal--default',
    'confirmation' => $classes[] = 'modal--confirmation',
    'form' => $classes[] = 'modal--form',
    'fullscreen' => $classes[] = 'modal--fullscreen',
    default => $classes[] = 'modal--default',
};

// Size
match ($size) {
    'sm' => $classes[] = 'modal--sm',
    'md' => $classes[] = 'modal--md',
    'lg' => $classes[] = 'modal--lg',
    'xl' => $classes[] = 'modal--xl',
    default => $classes[] = 'modal--md',
};

if (!$open) $classes[] = 'hidden';
$classString = implode(' ', array_merge($classes, $attributes->get('class') ? explode(' ', $attributes->get('class')) : []));
@endphp

<div {{ $attributes->merge(['class' => $classString, 'role' => 'dialog', 'aria-modal' => 'true', 'aria-labelledby' => $title ? 'modal-title' : null]) }}>
    <div class="fixed inset-0 bg-black/50 z-40" @click="$dispatch('close-modal')"></div>
    <div class="relative z-50 max-w-lg mx-auto mt-20 bg-white rounded-lg shadow-xl p-6">
        @if($title)
            <h2 id="modal-title" class="text-lg font-semibold mb-4">{{ $title }}</h2>
        @endif
        {{ $slot }}
    </div>
</div>
