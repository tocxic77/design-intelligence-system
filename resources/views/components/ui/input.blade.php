{{-- input component --}}
@props([
    'variant' => 'default',
    'size' => 'md',
    'state' => 'default',
    'type' => 'text',
    'name' => null,
    'id' => null,
    'value' => null,
    'placeholder' => null,
    'label' => null,
    'error' => null,
    'required' => false,
    'class' => '',
])

@php
$classes = ['input'];

// Variant
match ($variant) {
    'error' => $classes[] = 'input--error',
    'success' => $classes[] = 'input--success',
    default => $classes[] = 'input--default',
};

// Size
match ($size) {
    'sm' => $classes[] = 'input--sm',
    'md' => $classes[] = 'input--md',
    'lg' => $classes[] = 'input--lg',
    default => $classes[] = 'input--md',
};

if ($error) $classes[] = 'input--error';
$classString = implode(' ', array_merge($classes, $attributes->get('class') ? explode(' ', $attributes->get('class')) : []));
@endphp

@if($label)
    <label {{ $attributes->only('for') }} class="block text-sm font-medium text-gray-700 mb-1">
        {{ $label }}
        @if($required)<span class="text-red-500 ml-1" aria-hidden="true">*</span>@endif
    </label>
@endif
<input
    {{ $attributes->merge(['class' => $classString, 'type' => $type, 'name' => $name, 'id' => $id, 'value' => $value, 'placeholder' => $placeholder, 'required' => $required, 'aria-invalid' => $error ? 'true' : 'false', 'aria-describedby' => $error ? $id . '-error' : null]) }}
/>
@if($error)
    <p id="{{ $id }}-error" class="mt-1 text-sm text-red-600" role="alert">{{ $error }}</p>
@endif
