/**
 * Design Tokens Validation Module
 * Validates token structure, references, and cross-level consistency
 */

import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function validateTokens(options) {
  const { project, level, tokenDir } = options;
  
  const projectTokenDir = path.join(tokenDir, project, 'tokens');
  const errors = [];
  const warnings = [];
  
  const levelsToValidate = level === 'all' ? ['primitive', 'semantic', 'component'] : [level];
  
  for (const tokenLevel of levelsToValidate) {
    const levelDir = path.join(projectTokenDir, tokenLevel);
    
    if (await fs.pathExists(levelDir)) {
      await validateLevel(levelDir, tokenLevel, errors, warnings);
    } else {
      warnings.push(`Level directory not found: ${tokenLevel}`);
    }
  }
  
  // Cross-level reference validation
  if (level === 'all' || levelsToValidate.length > 1) {
    await validateCrossLevelReferences(projectTokenDir, errors, warnings);
  }
  
  return { valid: errors.length === 0, errors, warnings };
}

async function validateLevel(levelDir, level, errors, warnings) {
  const files = await fs.readdir(levelDir);
  const dtcgFiles = files.filter(f => f.endsWith('.dtcg.json'));
  
  if (dtcgFiles.length === 0) {
    warnings.push(`No DTCG files found in ${level}/`);
    return;
  }
  
  for (const file of dtcgFiles) {
    const filePath = path.join(levelDir, file);
    const tokens = await fs.readJson(filePath);
    
    await validateDTCGStructure(tokens, file, level, errors, warnings);
  }
}

async function validateDTCGStructure(tokens, file, level, errors, warnings) {
  // Check for required DTCG properties
  function checkNode(node, path = '') {
    for (const [key, value] of Object.entries(node)) {
      const currentPath = path ? `${path}.${key}` : key;
      
      if (value && typeof value === 'object') {
        if ('$value' in value) {
          // This is a token - validate DTCG format
          if (!('$type' in value)) {
            errors.push(`${file}: Token at ${currentPath} missing required $type`);
          }
          if (!('$description' in value)) {
            warnings.push(`${file}: Token at ${currentPath} missing $description`);
          }
          
          // Validate reference format
          if (typeof value.$value === 'string' && value.$value.includes('{')) {
            const refs = value.$value.match(/\{([^}]+)\}/g) || [];
            for (const ref of refs) {
              const refPath = ref.slice(1, -1);
              if (!isValidReferenceFormat(refPath, level)) {
                errors.push(`${file}: Invalid reference format "${refPath}" in ${currentPath}.${value.$type}`);
              }
            }
          }
        } else {
          // Nested object - recurse
          checkNode(value, currentPath);
        }
      }
    }
  }
  
  checkNode(tokens);
  
  // Level-specific validation
  if (level === 'primitive') {
    await validatePrimitiveRules(tokens, file, errors, warnings);
  } else if (level === 'semantic') {
    await validateSemanticRules(tokens, file, errors, warnings);
  } else if (level === 'component') {
    await validateComponentRules(tokens, file, errors, warnings);
  }
}

function isValidReferenceFormat(refPath, level) {
  const parts = refPath.split('.');
  
  if (level === 'primitive') {
    // Primitives should not reference other tokens
    return false;
  }
  
  if (level === 'semantic') {
    // Semantic should only reference primitive
    return parts[0] === 'color' && parts[1] === 'primitive' ||
           parts[0] === 'typography' && parts[1] === 'primitive' ||
           parts[0] === 'spacing' && parts[1] === 'primitive' ||
           parts[0] === 'border' && parts[1] === 'primitive' ||
           parts[0] === 'shadow' && parts[1] === 'primitive' ||
           parts[0] === 'motion' && parts[1] === 'primitive' ||
           parts[0] === 'breakpoint' && parts[1] === 'primitive' ||
           parts[0] === 'zIndex' && parts[1] === 'primitive' ||
           parts[0] === 'project'; // Project overrides
  }
  
  if (level === 'component') {
    // Component should only reference semantic
    return parts[0] === 'color' && parts[1] === 'semantic' ||
           parts[0] === 'typography' && parts[1] === 'semantic' ||
           parts[0] === 'spacing' && parts[1] === 'semantic' ||
           parts[0] === 'border' && parts[1] === 'semantic' ||
           parts[0] === 'shadow' && parts[1] === 'semantic' ||
           parts[0] === 'motion' && parts[1] === 'semantic' ||
           parts[0] === 'zIndex' && parts[1] === 'semantic' ||
           parts[0] === 'maxWidth' && parts[1] === 'semantic';
  }
  
  return true;
}

async function validatePrimitiveRules(tokens, file, errors, warnings) {
  // Primitive tokens should have complete scales
  // This is a simplified check
  
  const requiredCategories = ['color', 'typography', 'spacing', 'border', 'shadow', 'motion', 'breakpoint', 'zIndex'];
  
  for (const category of requiredCategories) {
    const catTokens = findCategory(tokens, category);
    if (!catTokens) {
      warnings.push(`${file}: Missing primitive category: ${category}`);
    }
  }
}

async function validateSemanticRules(tokens, file, errors, warnings) {
  // Semantic tokens should have dark/light for colors
  const colorTokens = findCategory(tokens, 'color');
  
  if (colorTokens && colorTokens.semantic) {
    function checkDarkLight(node, path = '') {
      for (const [key, value] of Object.entries(node)) {
        const currentPath = path ? `${path}.${key}` : key;
        
        if (value && typeof value === 'object') {
          if ('$value' in value && value.$type === 'color') {
            // Check if parent has dark/light
            // This is a simplified check
          } else if (key === 'dark' || key === 'light') {
            // Good - has dark/light
          } else {
            checkDarkLight(value, currentPath);
          }
        }
      }
    }
    
    checkDarkLight(colorTokens.semantic);
  }
}

async function validateComponentRules(tokens, file, errors, warnings) {
  // Component tokens should have root, variants, sizes, states
  const componentName = file.replace('.component.dtcg.json', '');
  const component = tokens[componentName];
  
  if (!component) {
    errors.push(`${file}: Component root not found`);
    return;
  }
  
  if (!component.component) {
    errors.push(`${file}: Missing component wrapper`);
    return;
  }
  
  const comp = component.component;
  
  if (!comp.root) {
    warnings.push(`${file}: Missing root styles`);
  }
  
  if (!comp.variants) {
    warnings.push(`${file}: Missing variants`);
  }
  
  if (!comp.sizes) {
    warnings.push(`${file}: Missing sizes`);
  }
  
  if (!comp.states) {
    warnings.push(`${file}: Missing states`);
  }
}

function findCategory(tokens, category) {
  // Search for category at any level
  function search(node) {
    if (node && typeof node === 'object') {
      if (node[category]) return node[category];
      for (const value of Object.values(node)) {
        const found = search(value);
        if (found) return found;
      }
    }
    return null;
  }
  
  return search(tokens);
}

async function validateCrossLevelReferences(projectTokenDir, errors, warnings) {
  const primitiveDir = path.join(projectTokenDir, 'primitive');
  const semanticDir = path.join(projectTokenDir, 'semantic');
  const componentDir = path.join(projectTokenDir, 'component');
  
  // Load all tokens
  const primitiveTokens = await loadTokensFromDir(primitiveDir);
  const semanticTokens = await loadTokensFromDir(semanticDir);
  const componentTokens = await loadTokensFromDir(componentDir);
  
  // Extract all primitive references
  const primitiveRefs = extractAllReferences(primitiveTokens);
  const semanticRefs = extractAllReferences(semanticTokens);
  const componentRefs = extractAllReferences(componentTokens);
  
  // Check semantic references resolve to primitives
  for (const ref of semanticRefs) {
    if (ref.startsWith('color.primitive.') || 
        ref.startsWith('typography.primitive.') ||
        ref.startsWith('spacing.primitive.') ||
        ref.startsWith('border.primitive.') ||
        ref.startsWith('shadow.primitive.') ||
        ref.startsWith('motion.primitive.') ||
        ref.startsWith('breakpoint.primitive.') ||
        ref.startsWith('zIndex.primitive.')) {
      if (!referenceExists(primitiveTokens, ref)) {
        errors.push(`Semantic token references missing primitive: ${ref}`);
      }
    }
  }
  
  // Check component references resolve to semantic
  for (const ref of componentRefs) {
    if (ref.startsWith('color.semantic.') || 
        ref.startsWith('typography.semantic.') ||
        ref.startsWith('spacing.semantic.') ||
        ref.startsWith('border.semantic.') ||
        ref.startsWith('shadow.semantic.') ||
        ref.startsWith('motion.semantic.') ||
        ref.startsWith('zIndex.semantic.') ||
        ref.startsWith('maxWidth.semantic.')) {
      if (!referenceExists(semanticTokens, ref)) {
        errors.push(`Component token references missing semantic: ${ref}`);
      }
    }
  }
}

async function loadTokensFromDir(dir) {
  const tokens = {};
  
  if (!await fs.pathExists(dir)) return tokens;
  
  const files = await fs.readdir(dir);
  for (const file of files) {
    if (file.endsWith('.dtcg.json')) {
      const content = await fs.readJson(path.join(dir, file));
      Object.assign(tokens, content);
    }
  }
  
  return tokens;
}

function extractAllReferences(tokens) {
  const refs = new Set();
  
  function extract(node) {
    if (node && typeof node === 'object') {
      if ('$value' in node && typeof node.$value === 'string') {
        const matches = node.$value.match(/\{([^}]+)\}/g) || [];
        for (const match of matches) {
          refs.add(match.slice(1, -1));
        }
      } else {
        for (const value of Object.values(node)) {
          extract(value);
        }
      }
    }
  }
  
  extract(tokens);
  return Array.from(refs);
}

function referenceExists(tokens, ref) {
  const parts = ref.split('.');
  let current = tokens;
  
  for (const part of parts) {
    if (current && typeof current === 'object' && part in current) {
      current = current[part];
    } else {
      return false;
    }
  }
  
  return true;
}