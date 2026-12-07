#!/usr/bin/env node
/**
 * Token Validation Script
 * Validates DTCG token files for schema compliance and reference resolution
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import yaml from 'yaml';
import chalk from 'chalk';
import Ajv from 'ajv';
import addFormats from 'ajv-formats';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const TOKENS_DIR = path.join(ROOT, 'TOOLKIT', 'design-tokens', 'tokens');
const DIST_DIR = path.join(ROOT, 'TOOLKIT', 'design-tokens', 'dist');
const PROJECTS_DIR = path.join(ROOT, 'PROJECT_SYSTEMS');

// DTCG token schema
const dtcgSchema = {
  type: 'object',
  properties: {
    $value: {},
    $type: {
      type: 'string',
      enum: [
        'color',
        'dimension',
        'fontFamily',
        'fontWeight',
        'number',
        'duration',
        'cubicBezier',
        'easing',
        'border',
        'shadow',
        'typography',
        'spacing',
        'borderRadius',
        'transition',
        'zIndex',
      ],
    },
    $description: { type: 'string' },
    $opacity: { type: 'number', minimum: 0, maximum: 1 },
    $fontFamily: { type: 'string' },
    $fontWeight: { type: ['number', 'string'] },
    $lineHeight: { type: ['number', 'string'] },
    $letterSpacing: { type: ['number', 'string'] },
    $weight: { type: ['number', 'string'] },
  },
  required: ['$value', '$type', '$description'],
};

const ajv = new Ajv({ allErrors: true, strict: false });
addFormats(ajv);
const validateToken = ajv.compile(dtcgSchema);

function walkTokens(dir, prefix = '') {
  const tokens = [];

  if (!fs.existsSync(dir)) return tokens;

  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    const key = prefix
      ? `${prefix}.${entry.name.replace('.dtcg.json', '').replace('.json', '')}`
      : entry.name.replace('.dtcg.json', '').replace('.json', '');

    if (entry.isDirectory()) {
      tokens.push(...walkTokens(fullPath, key));
    } else if (entry.name.endsWith('.dtcg.json')) {
      tokens.push({ path: fullPath, key, file: entry.name });
    }
  }

  return tokens;
}

function parseTokenFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  try {
    return JSON.parse(content);
  } catch (e) {
    throw new Error(`Invalid JSON in ${filePath}: ${e.message}`);
  }
}

function extractTokens(obj, prefix = '') {
  const tokens = [];

  for (const [key, value] of Object.entries(obj)) {
    const fullKey = prefix ? `${prefix}.${key}` : key;

    if (value && typeof value === 'object' && '$value' in value) {
      tokens.push({ key: fullKey, token: value, path: fullKey });
    } else if (value && typeof value === 'object') {
      tokens.push(...extractTokens(value, fullKey));
    }
  }

  return tokens;
}

function validateDTCGToken(token, tokenKey) {
  const errors = [];

  // Schema validation
  const valid = validateToken(token);
  if (!valid) {
    for (const error of validateToken.errors) {
      errors.push(`${tokenKey}: ${error.instancePath} ${error.message}`);
    }
  }

  // Check for reference format in $value
  if (typeof token.$value === 'string' && token.$value.includes('{')) {
    const refPattern = /\{([^}]+)\}/g;
    const matches = token.$value.matchAll(refPattern);
    for (const match of matches) {
      const ref = match[1];
      // Basic reference format validation
      if (!ref.match(/^[a-z]+(\.[a-z0-9-]+)+$/i)) {
        errors.push(`${tokenKey}: Invalid reference format "${ref}" in $value`);
      }
    }
  }

  return errors;
}

function checkCrossLevelReferences(allTokens) {
  const errors = [];
  const tokenMap = new Map();

  // Build token map by level
  for (const { key, token } of allTokens) {
    const level = key.split('.')[1]; // primitive, semantic, component
    if (!tokenMap.has(level)) tokenMap.set(level, new Set());
    tokenMap.get(level).add(key);
  }

  // Validate references
  for (const { key, token } of allTokens) {
    if (typeof token.$value === 'string' && token.$value.includes('{')) {
      const refPattern = /\{([^}]+)\}/g;
      const matches = token.$value.matchAll(refPattern);

      for (const match of matches) {
        const ref = match[1];
        const refLevel = ref.split('.')[1];
        const currentLevel = key.split('.')[1];

        // Check reference exists
        if (tokenMap.has(refLevel) && !tokenMap.get(refLevel).has(ref)) {
          errors.push(`${key}: References non-existent token "${ref}"`);
        }

        // Check level constraints
        // primitive: no refs allowed
        if (currentLevel === 'primitive') {
          errors.push(`${key}: Primitive tokens cannot have references`);
        }
        // semantic: can only reference primitive
        if (currentLevel === 'semantic' && refLevel !== 'primitive') {
          errors.push(`${key}: Semantic tokens can only reference primitive, got ${refLevel}`);
        }
        // component: can only reference semantic
        if (currentLevel === 'component' && refLevel !== 'semantic') {
          errors.push(`${key}: Component tokens can only reference semantic, got ${refLevel}`);
        }
      }
    }
  }

  return errors;
}

function findBuiltTokens() {
  // Check if any project has built tokens in dist/
  if (!fs.existsSync(DIST_DIR)) return null;

  const projects = fs
    .readdirSync(DIST_DIR, { withFileTypes: true })
    .filter(d => d.isDirectory())
    .map(d => d.name);

  for (const project of projects) {
    const tokensDir = path.join(DIST_DIR, project, 'tokens');
    if (fs.existsSync(tokensDir)) {
      const levels = ['primitive', 'semantic', 'component'];
      const allExist = levels.every(l => fs.existsSync(path.join(tokensDir, l)));
      if (allExist) {
        return path.join(DIST_DIR, project);
      }
    }
  }
  return null;
}

function validateLevelTokens(levelDir, level, label) {
  const errors = [];
  let tokenCount = 0;

  if (!fs.existsSync(levelDir)) {
    return { errors: [`${label}: REQUIRED directory not found: ${levelDir}`], tokens: 0 };
  }

  const tokenFiles = walkTokens(levelDir);

  if (tokenFiles.length === 0) {
    return { errors: [`${label}: No token files found in ${levelDir}`], tokens: 0 };
  }

  for (const { path: filePath, key } of tokenFiles) {
    try {
      const parsed = parseTokenFile(filePath);
      const tokens = extractTokens(parsed);

      let fileErrors = 0;

      for (const { key: tokenKey, token } of tokens) {
        tokenCount++;
        const tokenErrors = validateDTCGToken(token, `${level}.${tokenKey}`);

        for (const err of tokenErrors) {
          errors.push(`${label}: ${err}`);
          fileErrors++;
        }
      }

      if (fileErrors === 0) {
        console.log(chalk.green(`   ✅ ${path.basename(filePath)} (${tokens.length} tokens)`));
      }
    } catch (e) {
      errors.push(`${label}: ${path.basename(filePath)}: ${e.message}`);
    }
  }

  return { errors, tokens: tokenCount };
}

function main() {
  console.log(chalk.bold('\n🔍 Validating Design Tokens...\n'));

  let totalErrors = 0;
  let totalWarnings = 0;
  let totalTokens = 0;

  // Try to find built tokens first
  const builtTokensBase = findBuiltTokens();

  if (builtTokensBase) {
    console.log(chalk.cyan(`\n📦 Using built tokens from: ${builtTokensBase}`));

    // Validate core tokens from built output
    const levels = ['primitive', 'semantic', 'component'];

    for (const level of levels) {
      const levelDir = path.join(builtTokensBase, 'tokens', level);
      console.log(chalk.cyan(`\n📁 ${level}/`));

      const result = validateLevelTokens(levelDir, level, 'Built');
      totalErrors += result.errors.length;
      totalTokens += result.tokens;

      for (const err of result.errors) {
        console.log(chalk.red(`   ❌ ${err}`));
      }
    }

    // Cross-level reference validation from built tokens
    console.log(chalk.cyan('\n🔗 Cross-Level Reference Validation'));
    const allTokens = [];

    for (const level of levels) {
      const levelDir = path.join(builtTokensBase, 'tokens', level);
      if (fs.existsSync(levelDir)) {
        const tokenFiles = walkTokens(levelDir);
        for (const { path: filePath } of tokenFiles) {
          try {
            const parsed = parseTokenFile(filePath);
            const tokens = extractTokens(parsed);
            for (const { key, token } of tokens) {
              allTokens.push({ key: `${level}.${key}`, token });
            }
          } catch (e) {
            // Already reported
          }
        }
      }
    }

    const refErrors = checkCrossLevelReferences(allTokens);
    for (const err of refErrors) {
      console.log(chalk.red(`   ❌ ${err}`));
      totalErrors++;
    }

    if (refErrors.length === 0) {
      console.log(chalk.green(`   ✅ All cross-level references valid`));
    }
  } else {
    console.log(chalk.yellow('\n⚠ No built tokens found (run `pnpm run build:tokens:all` first)'));
    console.log(chalk.yellow('   Skipping core token validation (primitive/semantic/component)'));
    totalWarnings++;
  }

  // Validate project tokens (always present)
  console.log(chalk.cyan('\n📦 Project Systems'));
  if (fs.existsSync(PROJECTS_DIR)) {
    const projects = fs
      .readdirSync(PROJECTS_DIR, { withFileTypes: true })
      .filter(d => d.isDirectory())
      .map(d => d.name);

    for (const project of projects) {
      const tokenFile = path.join(PROJECTS_DIR, project, 'tokens.dtcg.json');
      if (fs.existsSync(tokenFile)) {
        try {
          const parsed = parseTokenFile(tokenFile);
          const tokens = extractTokens(parsed);

          let projErrors = 0;
          for (const { key, token } of tokens) {
            totalTokens++;
            const errors = validateDTCGToken(token, `project.${project}.${key}`);
            for (const err of errors) {
              console.log(chalk.red(`   ❌ ${err}`));
              projErrors++;
              totalErrors++;
            }
          }

          if (projErrors === 0) {
            console.log(chalk.green(`   ✅ ${project} (${tokens.length} tokens)`));
          }
        } catch (e) {
          console.log(chalk.red(`   ❌ ${project}: ${e.message}`));
          totalErrors++;
        }
      } else {
        console.log(chalk.yellow(`   ⚠ ${project}: tokens.dtcg.json not found`));
        totalWarnings++;
      }
    }
  }

  console.log(
    chalk.bold(
      `\n📊 Summary: ${totalTokens} tokens validated, ${totalErrors} errors, ${totalWarnings} warnings\n`
    )
  );

  if (totalErrors > 0) {
    process.exit(1);
  }
}

main();
