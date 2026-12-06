#!/usr/bin/env node
/**
 * Resolve all token references and generate a complete CSS file
 */

import fs from 'fs/promises';
import path from 'path';

const PROJECT = process.argv[2] || 'agro-corporate';
const TOKEN_DIR = path.join(process.cwd(), 'TOOLKIT', 'design-tokens', 'dist', PROJECT, 'tokens');
const OUTPUT_DIR = path.join(process.cwd(), 'demo', PROJECT);

function deepMerge(target, source) {
  for (const key of Object.keys(source)) {
    if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
      if (!target[key] || typeof target[key] !== 'object') {
        target[key] = {};
      }
      deepMerge(target[key], source[key]);
    } else {
      target[key] = source[key];
    }
  }
  return target;
}

async function loadAllTokens() {
  const tokens = {};
  
  // Load primitive tokens
  const primitiveDir = path.join(TOKEN_DIR, 'primitive');
  const primitiveFiles = await fs.readdir(primitiveDir);
  for (const file of primitiveFiles) {
    if (file.endsWith('.dtcg.json')) {
      const content = JSON.parse(await fs.readFile(path.join(primitiveDir, file), 'utf-8'));
      deepMerge(tokens, content);
    }
  }
  
  // Load semantic tokens
  const semanticDir = path.join(TOKEN_DIR, 'semantic');
  const semanticFiles = await fs.readdir(semanticDir);
  for (const file of semanticFiles) {
    if (file.endsWith('.dtcg.json')) {
      const content = JSON.parse(await fs.readFile(path.join(semanticDir, file), 'utf-8'));
      deepMerge(tokens, content);
    }
  }
  
  // Load component tokens
  const componentDir = path.join(TOKEN_DIR, 'component');
  const componentFiles = await fs.readdir(componentDir);
  for (const file of componentFiles) {
    if (file.endsWith('.dtcg.json')) {
      const content = JSON.parse(await fs.readFile(path.join(componentDir, file), 'utf-8'));
      deepMerge(tokens, content);
    }
  }
  
  return tokens;
}

function resolveValue(value, tokens, visited = new Set()) {
  if (typeof value !== 'string') return value;
  
  // Handle references like {color.primitive.stone.50}
  const refMatch = value.match(/^\{([^}]+)\}$/);
  if (refMatch) {
    const refPath = refMatch[1];
    if (visited.has(refPath)) {
      console.warn(`Circular reference detected: ${refPath}`);
      return value;
    }
    visited.add(refPath);
    
    const parts = refPath.split('.');
    let current = tokens;
    for (const part of parts) {
      if (current && typeof current === 'object' && part in current) {
        current = current[part];
      } else {
        console.warn(`Reference not found: ${refPath}`);
        return value;
      }
    }
    
    if (current && typeof current === 'object' && '$value' in current) {
      return resolveValue(current.$value, tokens, visited);
    }
    return resolveValue(current, tokens, visited);
  }
  
  return value;
}

function resolveTokens(tokens) {
  const resolved = {};
  
  function process(obj, prefix = '') {
    for (const [key, value] of Object.entries(obj)) {
      const newPrefix = prefix ? `${prefix}.${key}` : key;
      
      if (value && typeof value === 'object' && '$value' in value) {
        resolved[newPrefix] = resolveValue(value.$value, tokens);
      } else if (value && typeof value === 'object') {
        process(value, newPrefix);
      }
    }
  }
  
  process(tokens);
  return resolved;
}

function generateCSS(resolved) {
  let css = ':root {\n';
  
  // Group by category
  const categories = {};
  for (const [key, value] of Object.entries(resolved)) {
    const parts = key.split('.');
    const category = parts[0]; // color, spacing, typography, etc.
    if (!categories[category]) categories[category] = {};
    categories[category][key] = value;
  }
  
  const categoryOrder = ['color', 'spacing', 'typography', 'border', 'shadow', 'motion', 'breakpoint', 'maxWidth', 'zIndex'];
  
  for (const category of categoryOrder) {
    if (categories[category]) {
      css += `  /* ${category} */\n`;
      for (const [key, value] of Object.entries(categories[category])) {
        const cssVar = key.replace(/\./g, '-');
        css += `  --${cssVar}: ${value};\n`;
      }
      css += '\n';
    }
  }
  
  // Add any remaining categories
  for (const [category, vars] of Object.entries(categories)) {
    if (!categoryOrder.includes(category)) {
      css += `  /* ${category} */\n`;
      for (const [key, value] of Object.entries(vars)) {
        const cssVar = key.replace(/\./g, '-');
        css += `  --${cssVar}: ${value};\n`;
      }
      css += '\n';
    }
  }
  
  css += '}\n\n';
  
  // Add dark mode
  css += '@media (prefers-color-scheme: dark) {\n';
  css += '  :root {\n';
  // For dark mode, we'd need separate values - for now just note it
  css += '    /* Dark mode values would go here */\n';
  css += '  }\n';
  css += '}\n';
  
  return css;
}

async function main() {
  console.log('Loading tokens...');
  const tokens = await loadAllTokens();
  
  console.log('Resolving references...');
  const resolved = resolveTokens(tokens);
  
  console.log(`Resolved ${Object.keys(resolved).length} token values`);
  
  console.log('Generating CSS...');
  const css = generateCSS(resolved);
  
  await fs.mkdir(OUTPUT_DIR, { recursive: true });
  await fs.writeFile(path.join(OUTPUT_DIR, 'tokens.resolved.css'), css);
  
  // Also generate a JSON for easy access
  await fs.writeFile(path.join(OUTPUT_DIR, 'tokens.resolved.json'), JSON.stringify(resolved, null, 2));
  
  console.log(`Output written to ${OUTPUT_DIR}`);
  console.log('Done!');
}

main().catch(console.error);