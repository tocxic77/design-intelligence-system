/**
 * Laravel Integration Components Module
 * Generates Blade components from design tokens
 */

import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const COMPONENT_CATEGORIES = {
  ui: ['button', 'input', 'badge', 'avatar', 'icon', 'spinner'],
  layout: ['container', 'grid', 'stack', 'section', 'divider'],
  composite: ['card', 'formField', 'dataTable', 'navigation', 'modal', 'toast'],
  forms: ['select', 'checkbox', 'radio', 'textarea']
};

export async function generateComponents(options) {
  const { project, outputDir } = options;
  
  const rootDir = path.join(__dirname, '..', '..', '..');
  const projectDir = path.join(rootDir, 'PROJECT_SYSTEMS', project);
  const tokenDir = path.join(rootDir, 'TOOLKIT', 'design-tokens', 'dist', project, 'tokens', 'component');
  const outputPath = path.join(rootDir, outputDir);
  
  await fs.ensureDir(outputPath);
  
  let count = 0;
  
  for (const [category, components] of Object.entries(COMPONENT_CATEGORIES)) {
    const categoryDir = path.join(outputPath, category);
    await fs.ensureDir(categoryDir);
    
    for (const component of components) {
      const tokenPath = path.join(tokenDir, `${component}.component.dtcg.json`);
      
      if (await fs.pathExists(tokenPath)) {
        const tokens = await fs.readJson(tokenPath);
        const blade = generateBladeComponent(component, tokens[component]?.component || {});
        
        await fs.writeFile(path.join(categoryDir, `${component}.blade.php`), blade);
        count++;
      }
    }
  }
  
  return { count, outputDir: outputPath };
}

function generateBladeComponent(name, tokens) {
  const variants = tokens.variants ? Object.keys(tokens.variants) : [];
  const sizes = tokens.sizes ? Object.keys(tokens.sizes) : [];
  const states = tokens.states ? Object.keys(tokens.states) : [];
  
  let blade = `{{-- ${name} component --}}\n`;
  blade += `@props([\n`;
  blade += `    'variant' => 'default',\n`;
  blade += `    'size' => 'md',\n`;
  blade += `    'state' => 'default',\n`;
  
  // Add component-specific props
  if (name === 'button') {
    blade += `    'href' => null,\n`;
    blade += `    'disabled' => false,\n`;
    blade += `    'loading' => false,\n`;
  } else if (name === 'input') {
    blade += `    'type' => 'text',\n`;
    blade += `    'name' => null,\n`;
    blade += `    'id' => null,\n`;
    blade += `    'value' => null,\n`;
    blade += `    'placeholder' => null,\n`;
    blade += `    'label' => null,\n`;
    blade += `    'error' => null,\n`;
    blade += `    'required' => false,\n`;
  } else if (name === 'modal') {
    blade += `    'open' => false,\n`;
    blade += `    'title' => null,\n`;
  } else if (name === 'toast') {
    blade += `    'message' => null,\n`;
    blade += `    'onClose' => null,\n`;
  }
  
  blade += `    'class' => '',\n`;
  blade += `])\n\n`;
  
  // Build classes
  blade += `@php\n`;
  blade += `$classes = ['${name}'];\n\n`;
  
  // Variant classes
  if (variants.length > 0) {
    blade += `// Variant\n`;
    blade += `match ($variant) {\n`;
    for (const variant of variants) {
      blade += `    '${variant}' => $classes[] = '${name}--${variant}',\n`;
    }
    blade += `    default => $classes[] = '${name}--default',\n`;
    blade += `};\n\n`;
  }
  
  // Size classes
  if (sizes.length > 0) {
    blade += `// Size\n`;
    blade += `match ($size) {\n`;
    for (const size of sizes) {
      blade += `    '${size}' => $classes[] = '${name}--${size}',\n`;
    }
    blade += `    default => $classes[] = '${name}--md',\n`;
    blade += `};\n\n`;
  }
  
  // State classes
  if (states.length > 0) {
    blade += `// State\n`;
    blade += `match ($state) {\n`;
    for (const state of states) {
      blade += `    '${state}' => $classes[] = '${name}--${state}',\n`;
    }
    blade += `};\n\n`;
  }
  
  // Component-specific logic
  if (name === 'button') {
    blade += `if ($disabled || $loading) $classes[] = '${name}--disabled';\n`;
    blade += `if ($loading) $classes[] = '${name}--loading';\n`;
  } else if (name === 'input') {
    blade += `if ($error) $classes[] = '${name}--error';\n`;
  } else if (name === 'modal') {
    blade += `if (!$open) $classes[] = 'hidden';\n`;
  }
  
  blade += `$classString = implode(' ', array_merge($classes, $attributes->get('class') ? explode(' ', $attributes->get('class')) : []));\n`;
  blade += `@endphp\n\n`;
  
  // Render
  if (name === 'button') {
    blade += `@if($href)\n`;
    blade += `    <a {{ $attributes->merge(['class' => $classString, 'href' => $href, 'role' => 'button', 'aria-disabled' => $disabled || $loading ? 'true' : 'false']) }}>\n`;
    blade += `@else\n`;
    blade += `    <button {{ $attributes->merge(['class' => $classString, 'type' => 'button', 'disabled' => $disabled || $loading, 'aria-busy' => $loading ? 'true' : 'false']) }}>\n`;
    blade += `@endif\n`;
    blade += `        @if($loading)\n`;
    blade += `            <x-icon name="spinner" class="w-4 h-4 animate-spin mr-2" />\n`;
    blade += `        @endif\n`;
    blade += `        {{ $slot }}\n`;
    blade += `@if($href)</a>@else</button>@endif\n`;
  } else if (name === 'input') {
    blade += `@if($label)\n`;
    blade += `    <label {{ $attributes->only('for') }} class="block text-sm font-medium text-gray-700 mb-1">\n`;
    blade += `        {{ $label }}\n`;
    blade += `        @if($required)<span class="text-red-500 ml-1" aria-hidden="true">*</span>@endif\n`;
    blade += `    </label>\n`;
    blade += `@endif\n`;
    blade += `<input\n`;
    blade += `    {{ $attributes->merge(['class' => $classString, 'type' => $type, 'name' => $name, 'id' => $id, 'value' => $value, 'placeholder' => $placeholder, 'required' => $required, 'aria-invalid' => $error ? 'true' : 'false', 'aria-describedby' => $error ? $id . '-error' : null]) }}\n`;
    blade += `/>\n`;
    blade += `@if($error)\n`;
    blade += `    <p id="{{ $id }}-error" class="mt-1 text-sm text-red-600" role="alert">{{ $error }}</p>\n`;
    blade += `@endif\n`;
  } else if (name === 'modal') {
    blade += `<div {{ $attributes->merge(['class' => $classString, 'role' => 'dialog', 'aria-modal' => 'true', 'aria-labelledby' => $title ? 'modal-title' : null]) }}>\n`;
    blade += `    <div class="fixed inset-0 bg-black/50 z-40" @click="$dispatch('close-modal')"></div>\n`;
    blade += `    <div class="relative z-50 max-w-lg mx-auto mt-20 bg-white rounded-lg shadow-xl p-6">\n`;
    blade += `        @if($title)\n`;
    blade += `            <h2 id="modal-title" class="text-lg font-semibold mb-4">{{ $title }}</h2>\n`;
    blade += `        @endif\n`;
    blade += `        {{ $slot }}\n`;
    blade += `    </div>\n`;
    blade += `</div>\n`;
  } else if (name === 'card') {
    blade += `<article {{ $attributes->merge(['class' => $classString]) }}>\n`;
    blade += `    {{ $slot }}\n`;
    blade += `</article>\n`;
  } else {
    // Generic component
    blade += `<div {{ $attributes->merge(['class' => $classString]) }}>\n`;
    blade += `    {{ $slot }}\n`;
    blade += `</div>\n`;
  }
  
  return blade;
}