#!/usr/bin/env node
/**
 * Debug token loading
 */

import fs from 'fs/promises';
import path from 'path';

const PROJECT = 'agro-corporate';
const TOKEN_DIR = path.join(process.cwd(), 'TOOLKIT', 'design-tokens', 'dist', PROJECT, 'tokens');

async function loadAllTokens() {
  const tokens = {};
  
  // Load primitive tokens
  const primitiveDir = path.join(TOKEN_DIR, 'primitive');
  const primitiveFiles = await fs.readdir(primitiveDir);
  console.log('Primitive files:', primitiveFiles);
  for (const file of primitiveFiles) {
    if (file.endsWith('.dtcg.json')) {
      const content = JSON.parse(await fs.readFile(path.join(primitiveDir, file), 'utf-8'));
      console.log(`Loading ${file}, top-level keys:`, Object.keys(content));
      Object.assign(tokens, content);
    }
  }
  
  // Load semantic tokens
  const semanticDir = path.join(TOKEN_DIR, 'semantic');
  const semanticFiles = await fs.readdir(semanticDir);
  console.log('Semantic files:', semanticFiles);
  for (const file of semanticFiles) {
    if (file.endsWith('.dtcg.json')) {
      const content = JSON.parse(await fs.readFile(path.join(semanticDir, file), 'utf-8'));
      console.log(`Loading ${file}, top-level keys:`, Object.keys(content));
      Object.assign(tokens, content);
    }
  }
  
  return tokens;
}

async function main() {
  const tokens = await loadAllTokens();
  console.log('\nTop-level keys in tokens:', Object.keys(tokens));
  
  // Check color structure
  if (tokens.color) {
    console.log('\nColor keys:', Object.keys(tokens.color));
    if (tokens.color.primitive) {
      console.log('Color primitive keys:', Object.keys(tokens.color.primitive));
      if (tokens.color.primitive.stone) {
        console.log('Stone keys:', Object.keys(tokens.color.primitive.stone));
        console.log('Stone 50:', tokens.color.primitive.stone['50']);
      }
    }
  }
  
  // Test reference resolution
  const testRef = '{color.primitive.stone.50}';
  const refMatch = testRef.match(/^\{([^}]+)\}$/);
  if (refMatch) {
    const refPath = refMatch[1];
    const parts = refPath.split('.');
    let current = tokens;
    for (const part of parts) {
      console.log(`Looking for ${part} in`, current ? Object.keys(current) : 'null');
      if (current && typeof current === 'object' && part in current) {
        current = current[part];
      } else {
        console.log(`NOT FOUND: ${part}`);
        break;
      }
    }
    console.log('Final current:', current);
  }
}

main().catch(console.error);