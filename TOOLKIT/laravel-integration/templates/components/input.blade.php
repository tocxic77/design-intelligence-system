{{-- Input Component --}}
@props([
    'type' => 'text',
    'label' => null,
    'error' => null,
    'hint' => null,
    'disabled' => false,
    'required' => false,
    'attributes' => []
])

<?php
$attributes = $attributes->merge(['class' => "w-full px-3 py-2 border border-border-primary rounded-lg bg-white text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-accent-primary focus:border-transparent disabled:bg-bg-secondary disabled:cursor-not-allowed transition-colors"]);
$errorClass = $error ? 'border-status-error focus:ring-status-error' : '';
?>

<div>
    @if ($label)
        <label class="block text-sm font-medium text-text-primary mb-1.5" {{ $attributes->wire('model') ? 'for="' . $attributes->wire('model') . '"' : '' }}>
            {{ $label }}
            @if ($required)
                <span class="text-status-error ml-1" aria-hidden="true">*</span>
            @endif
        </label>
    @endif

    <input 
        {{ $attributes->class([$attributes->get('class'), $errorClass]) }}
        type="{{ $type }}"
        {{ $disabled ? 'disabled' : '' }}
        {{ $required ? 'required' : '' }}
        aria-invalid="{{ $error ? 'true' : 'false' }}"
        aria-describedby="{{ $error ? 'error-' . $attributes->get('id') : ($hint ? 'hint-' . $attributes->get('id') : '') }}"
    >

    @if ($error)
        <p id="error-{{ $attributes->get('id') }}" class="mt-1.5 text-sm text-status-error" role="alert">{{ $error }}</p>
    @elseif ($hint)
        <p id="hint-{{ $attributes->get('id') }}" class="mt-1.5 text-sm text-text-muted">{{ $hint }}</p>
    @endif
</div>