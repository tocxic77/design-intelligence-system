#!/usr/bin/env node
/**
 * Validate Output Script
 * Validates generated design token outputs for correctness and completeness
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import chalk from 'chalk';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..', '..', '..');
const TOKENS_ROOT = path.join(ROOT, 'TOOLKIT', 'design-tokens');

// Expected platform output files (flat structure)
const EXPECTED_FILES = [
  'globals.css',
  'variables.css',
  'tailwind.config.js',
  'tailwind.preset.js',
  'theme.css',
  'contrast-metadata.json',
  'version.json',
];

// Expected token level directories
const EXPECTED_TOKEN_LEVELS = ['primitive', 'semantic', 'component'];

function validateProjectOutput(projectName, outputDir) {
  const projectOutputDir = path.join(outputDir, projectName);
  const results = {
    project: projectName,
    platforms: {},
    tokenLevels: {},
    errors: [],
    warnings: [],
    valid: true,
  };

  if (!fs.existsSync(projectOutputDir)) {
    results.errors.push(`Output directory not found: ${projectOutputDir}`);
    results.valid = false;
    return results;
  }

  // Check platform output files
  const platformResults = {
    found: true,
    files: [],
    missing: [],
    valid: true,
    errors: [],
  };

  for (const expectedFile of EXPECTED_FILES) {
    const filePath = path.join(projectOutputDir, expectedFile);
    if (fs.existsSync(filePath)) {
      platformResults.files.push(expectedFile);
    } else {
      platformResults.missing.push(expectedFile);
      platformResults.valid = false;
    }
  }

  if (!platformResults.valid) {
    results.valid = false;
  }
  results.platforms['flat'] = platformResults;

  // Check token level directories
  const tokensDir = path.join(projectOutputDir, 'tokens');
  if (fs.existsSync(tokensDir)) {
    for (const level of EXPECTED_TOKEN_LEVELS) {
      const levelDir = path.join(tokensDir, level);
      const levelResults = {
        found: fs.existsSync(levelDir),
        files: [],
        missing: [],
        valid: true,
        errors: [],
      };

      if (levelResults.found) {
        const files = fs
          .readdirSync(levelDir, { withFileTypes: true })
          .filter(f => f.isFile())
          .map(f => f.name);
        levelResults.files = files;
        if (files.length === 0) {
          levelResults.errors.push('No token files in level directory');
          levelResults.valid = false;
        }
      } else {
        levelResults.errors.push(`Token level directory not found: ${level}`);
        levelResults.valid = false;
      }

      if (!levelResults.valid) {
        results.valid = false;
      }
      results.tokenLevels[level] = levelResults;
    }
  } else {
    results.errors.push('Tokens directory not found');
    results.valid = false;
  }

  return results;
}

async function main() {
  console.log(chalk.bold('\n🔍 Validating Design Token Outputs...\n'));

  const args = process.argv.slice(2);
  const projectIndex = args.indexOf('--project');
  const outputIndex = args.indexOf('--output');

  const project = projectIndex !== -1 ? args[projectIndex + 1] : 'example-fintech';
  const outputDir = outputIndex !== -1 ? args[outputIndex + 1] : path.join(TOKENS_ROOT, 'dist');

  console.log(chalk.cyan(`Project: ${project}`));
  console.log(chalk.cyan(`Output Dir: ${outputDir}\n`));

  const results = validateProjectOutput(project, outputDir);

  // Report platforms
  console.log(chalk.bold('\n📦 Platform Outputs:'));
  for (const [platform, platformResults] of Object.entries(results.platforms)) {
    if (platformResults.valid) {
      console.log(chalk.green(`  ✅ ${platform}: ${platformResults.files.join(', ')}`));
    } else {
      console.log(chalk.red(`  ❌ ${platform}:`));
      for (const file of platformResults.files) {
        console.log(chalk.green(`    ✓ ${file}`));
      }
      for (const missing of platformResults.missing) {
        console.log(chalk.red(`    ✗ ${missing} (missing)`));
        results.errors.push(`${project}/${platform}/${missing} missing`);
      }
      for (const err of platformResults.errors) {
        console.log(chalk.red(`    ✗ ${err}`));
        results.errors.push(`${project}/${platform}: ${err}`);
      }
    }
  }

  // Report token levels
  console.log(chalk.bold('\n🔧 Token Levels:'));
  for (const [level, levelResults] of Object.entries(results.tokenLevels)) {
    if (levelResults.valid) {
      console.log(chalk.green(`  ✅ ${level}: ${levelResults.files.length} files`));
    } else {
      console.log(chalk.red(`  ❌ ${level}:`));
      for (const file of levelResults.files) {
        console.log(chalk.green(`    ✓ ${file}`));
      }
      for (const err of levelResults.errors) {
        console.log(chalk.red(`    ✗ ${err}`));
        results.errors.push(`${project}/tokens/${level}: ${err}`);
      }
    }
  }

  console.log(
    chalk.bold(
      `\n📊 Summary: ${results.valid ? 'PASS' : 'FAIL'} - ${results.errors.length} errors, ${results.warnings.length} warnings\n`
    )
  );

  if (!results.valid) {
    process.exit(1);
  }
}

main();
