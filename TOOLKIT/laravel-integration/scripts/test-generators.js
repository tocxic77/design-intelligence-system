#!/usr/bin/env node
/**
 * Test Generators Script
 * Tests Laravel integration generators without full project setup
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import chalk from 'chalk';
import { generateComponents } from '../src/components.js';
import { generateTailwind } from '../src/tailwind.js';
import { detectTailwindVersion } from '../src/detect.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..', '..', '..');
const TEST_PROJECT = 'example-fintech';

async function runTests() {
  console.log(chalk.bold('\n🧪 Testing Laravel Integration Generators...\n'));

  const results = {
    passed: 0,
    failed: 0,
    tests: [],
  };

  function addTest(name, passed, details = '') {
    results.tests.push({ name, passed, details });
    if (passed) {
      results.passed++;
      console.log(chalk.green(`  ✅ ${name}`));
    } else {
      results.failed++;
      console.log(chalk.red(`  ❌ ${name}`));
      if (details) console.log(chalk.gray(`     ${details}`));
    }
  }

  // Test 1: Check template files exist
  const templateDirs = [
    { name: 'Blade components', dir: 'templates/components' },
    { name: 'Tailwind v3', dir: 'templates/tailwind-v3' },
    { name: 'Tailwind v4', dir: 'templates/tailwind-v4' },
    { name: 'CSS variables', dir: 'templates/css' },
    { name: 'Asset helpers', dir: 'templates/assets' },
  ];

  for (const t of templateDirs) {
    const dirPath = path.join(ROOT, 'TOOLKIT', 'laravel-integration', t.dir);
    if (fs.existsSync(dirPath)) {
      const files = fs.readdirSync(dirPath);
      addTest(`${t.name} templates exist`, files.length > 0, `${files.length} files`);
    } else {
      addTest(`${t.name} templates exist`, false, 'Directory not found');
    }
  }

  // Test 2: Verify component generator module
  try {
    const compPath = path.join(ROOT, 'TOOLKIT', 'laravel-integration', 'src', 'components.js');
    if (fs.existsSync(compPath)) {
      const content = fs.readFileSync(compPath, 'utf-8');
      const hasExport = content.includes('export async function generateComponents');
      const hasBladeGen =
        content.includes('generateBladeComponent') || content.includes('.blade.php');
      const hasTokens = content.includes('tokens') || content.includes('token');
      const hasCategories = content.includes('COMPONENT_CATEGORIES');
      addTest(
        'generateComponents module with Blade generation',
        hasExport && hasBladeGen && hasTokens && hasCategories
      );
    } else {
      addTest('components.js module exists', false, 'File not found');
    }
  } catch (e) {
    addTest('generateComponents module', false, e.message);
  }

  // Test 3: Verify Tailwind v3 generator
  try {
    const tw3Path = path.join(ROOT, 'TOOLKIT', 'laravel-integration', 'src', 'tailwind.js');
    if (fs.existsSync(tw3Path)) {
      const content = fs.readFileSync(tw3Path, 'utf-8');
      const hasExport = content.includes('export async function generateTailwind');
      const hasV3 = content.includes('v3') || content.includes('tailwind.config');
      const hasV4 =
        content.includes('v4') || content.includes('theme.css') || content.includes('@theme');
      addTest('generateTailwind module with v3 & v4 support', hasExport && hasV3 && hasV4);
    } else {
      addTest('tailwind.js module exists', false, 'File not found');
    }
  } catch (e) {
    addTest('generateTailwind module', false, e.message);
  }

  // Test 4: Verify asset sync module
  try {
    const assetsPath = path.join(ROOT, 'TOOLKIT', 'laravel-integration', 'src', 'assets.js');
    if (fs.existsSync(assetsPath)) {
      const content = fs.readFileSync(assetsPath, 'utf-8');
      const hasExport = content.includes('export async function syncAssets');
      const hasFonts = content.includes('font') || content.includes('Font');
      const hasIcons = content.includes('icon') || content.includes('Icon');
      const hasImages = content.includes('image') || content.includes('Image');
      addTest(
        'syncAssets module with fonts/icons/images',
        hasExport && hasFonts && hasIcons && hasImages
      );
    } else {
      addTest('assets.js module exists', false, 'File not found');
    }
  } catch (e) {
    addTest('syncAssets module', false, e.message);
  }

  // Test 5: Verify validation module
  try {
    const validatePath = path.join(ROOT, 'TOOLKIT', 'laravel-integration', 'src', 'validate.js');
    if (fs.existsSync(validatePath)) {
      const content = fs.readFileSync(validatePath, 'utf-8');
      const hasExport = content.includes('export async function validateImplementation');
      const hasLayers =
        content.includes('blade') &&
        content.includes('tailwind') &&
        content.includes('assets') &&
        content.includes('tokens');
      addTest('validateImplementation with all layers', hasExport && hasLayers);
    } else {
      addTest('validate.js module exists', false, 'File not found');
    }
  } catch (e) {
    addTest('validateImplementation module', false, e.message);
  }

  // Test 6: Verify Tailwind detection module
  try {
    const detectPath = path.join(ROOT, 'TOOLKIT', 'laravel-integration', 'src', 'detect.js');
    if (fs.existsSync(detectPath)) {
      const content = fs.readFileSync(detectPath, 'utf-8');
      const hasExport = content.includes('export async function detectTailwindVersion');
      const hasPackageCheck = content.includes('package.json') && content.includes('tailwindcss');
      addTest('detectTailwindVersion with package.json check', hasExport && hasPackageCheck);
    } else {
      addTest('detect.js module exists', false, 'File not found');
    }
  } catch (e) {
    addTest('detectTailwindVersion module', false, e.message);
  }

  // Test 7: Check test project structure
  try {
    const projectDir = path.join(
      ROOT,
      'TOOLKIT',
      'laravel-integration',
      'test-projects',
      TEST_PROJECT
    );
    if (fs.existsSync(projectDir)) {
      const hasTokens = fs.existsSync(path.join(projectDir, 'tokens'));
      const hasConfig = fs.existsSync(path.join(projectDir, 'config.yaml'));
      addTest(`Test project ${TEST_PROJECT} structure`, hasTokens && hasConfig);
    } else {
      addTest(`Test project ${TEST_PROJECT} exists`, false, 'Directory not found');
    }
  } catch (e) {
    addTest(`Test project ${TEST_PROJECT} structure`, false, e.message);
  }

  // Test 8: Functional test - generate components (dry run)
  try {
    const outputDir = path.join(__dirname, '..', 'test-output', 'components');
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    // This tests the function can be called without errors
    // We don't actually run it fully as it requires a full project setup
    // Just verify the function exists and has correct signature
    const compModule = await import('../src/components.js');
    const hasGenerateComponents = typeof compModule.generateComponents === 'function';
    addTest('generateComponents function importable', hasGenerateComponents);
  } catch (e) {
    addTest('generateComponents importable', false, e.message);
  }

  // Test 9: Functional test - generate tailwind (dry run)
  try {
    const twModule = await import('../src/tailwind.js');
    const hasGenerateTailwind = typeof twModule.generateTailwind === 'function';
    addTest('generateTailwind function importable', hasGenerateTailwind);
  } catch (e) {
    addTest('generateTailwind importable', false, e.message);
  }

  // Test 10: Functional test - detect tailwind version
  try {
    const detectModule = await import('../src/detect.js');
    const hasDetect = typeof detectModule.detectTailwindVersion === 'function';
    addTest('detectTailwindVersion function importable', hasDetect);
  } catch (e) {
    addTest('detectTailwindVersion importable', false, e.message);
  }

  // Summary
  console.log(
    chalk.bold(`\n📊 Test Results: ${results.passed} passed, ${results.failed} failed\n`)
  );

  if (results.failed > 0) {
    console.log(chalk.red('\nFailed tests:'));
    for (const test of results.tests) {
      if (!test.passed) {
        console.log(chalk.red(`  - ${test.name}`));
        if (test.details) console.log(chalk.gray(`    ${test.details}`));
      }
    }
    process.exit(1);
  }

  console.log(chalk.green('\n✅ All generator tests passed!\n'));
}

runTests().catch(err => {
  console.error(chalk.red('Test runner failed:'), err);
  process.exit(1);
});
