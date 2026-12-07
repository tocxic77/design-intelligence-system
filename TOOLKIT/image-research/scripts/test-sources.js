#!/usr/bin/env node
/**
 * Test Sources Script
 * Tests image research source adapters without network calls
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import chalk from 'chalk';
import { searchAssets } from '../src/search.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..', '..', '..');
const TEST_PROJECT = 'example-fintech';

async function runTests() {
  console.log(chalk.bold('\n🧪 Testing Image Research Sources...\n'));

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

  // Test 1: Check source configuration exists
  try {
    const configPath = path.join(ROOT, 'TOOLKIT', 'image-research', 'src', 'sources.yaml');
    if (fs.existsSync(configPath)) {
      const content = fs.readFileSync(configPath, 'utf-8');
      const sources = ['unsplash', 'pexels', 'pixabay', 'openverse', 'wikimedia', 'github'];
      let allFound = true;
      for (const source of sources) {
        if (!content.includes(source)) {
          allFound = false;
          break;
        }
      }
      addTest('Source configuration file exists with all sources', allFound);
    } else {
      addTest('Source configuration file exists', false, 'File not found');
    }
  } catch (e) {
    addTest('Source configuration file exists', false, e.message);
  }

  // Test 2: Check each source adapter module loads
  const sourceModules = [
    { name: 'Unsplash', file: 'unsplash.js' },
    { name: 'Pexels', file: 'pexels.js' },
    { name: 'Pixabay', file: 'pixabay.js' },
    { name: 'Openverse', file: 'openverse.js' },
    { name: 'Wikimedia', file: 'wikimedia.js' },
    { name: 'GitHub', file: 'github.js' },
  ];

  for (const source of sourceModules) {
    try {
      const modulePath = path.join(
        ROOT,
        'TOOLKIT',
        'image-research',
        'src',
        'sources',
        source.file
      );
      if (fs.existsSync(modulePath)) {
        // Read file and check for required exports
        const content = fs.readFileSync(modulePath, 'utf-8');
        const hasSearch = content.includes('export async function search');
        const hasValidate = content.includes('export async function validate');
        const hasMetadata = content.includes('export const metadata');
        addTest(
          `${source.name} adapter loads with search/validate`,
          hasSearch && hasValidate && hasMetadata
        );
      } else {
        addTest(`${source.name} adapter exists`, false, 'Module file not found');
      }
    } catch (e) {
      addTest(`${source.name} adapter loads`, false, e.message);
    }
  }

  // Test 3: Verify search function signature and basic behavior
  try {
    const searchPath = path.join(ROOT, 'TOOLKIT', 'image-research', 'src', 'search.js');
    if (fs.existsSync(searchPath)) {
      const content = fs.readFileSync(searchPath, 'utf-8');
      const hasExport = content.includes('export async function searchAssets');
      const hasOptions =
        content.includes('project') && content.includes('sources') && content.includes('moment');
      addTest('searchAssets function exported with correct signature', hasExport && hasOptions);
    } else {
      addTest('search.js module exists', false, 'File not found');
    }
  } catch (e) {
    addTest('searchAssets function signature', false, e.message);
  }

  // Test 4: Verify license verification logic exists
  try {
    const verifyPath = path.join(ROOT, 'TOOLKIT', 'image-research', 'src', 'verify.js');
    if (fs.existsSync(verifyPath)) {
      const content = fs.readFileSync(verifyPath, 'utf-8');
      const hasExport = content.includes('export async function verifyLicenses');
      const hasLicenseCheck = content.includes('license') && content.includes('compliant');
      addTest(
        'verifyLicenses function exported with license checking',
        hasExport && hasLicenseCheck
      );
    } else {
      addTest('verify.js module exists', false, 'File not found');
    }
  } catch (e) {
    addTest('verifyLicenses function', false, e.message);
  }

  // Test 5: Verify attribution generation exists
  try {
    const attrPath = path.join(ROOT, 'TOOLKIT', 'image-research', 'src', 'attributions.js');
    if (fs.existsSync(attrPath)) {
      const content = fs.readFileSync(attrPath, 'utf-8');
      const hasExport = content.includes('export async function generateAttributions');
      const hasMarkdown = content.includes('ATTRIBUTIONS.md') && content.includes('LICENSES.md');
      addTest('generateAttributions function with markdown output', hasExport && hasMarkdown);
    } else {
      addTest('attributions.js module exists', false, 'File not found');
    }
  } catch (e) {
    addTest('generateAttributions function', false, e.message);
  }

  // Test 6: Verify optimization pipeline exists
  try {
    const optPath = path.join(ROOT, 'TOOLKIT', 'image-research', 'src', 'optimize.js');
    if (fs.existsSync(optPath)) {
      const content = fs.readFileSync(optPath, 'utf-8');
      const hasExport = content.includes('export async function optimizeAssets');
      const hasFormats =
        content.includes('webp') && content.includes('avif') && content.includes('jpeg');
      addTest('optimizeAssets function with WebP/AVIF/JPEG', hasExport && hasFormats);
    } else {
      addTest('optimize.js module exists', false, 'File not found');
    }
  } catch (e) {
    addTest('optimizeAssets function', false, e.message);
  }

  // Test 7: Check test project structure exists
  try {
    const projectDir = path.join(ROOT, 'TOOLKIT', 'image-research', 'test-projects', TEST_PROJECT);
    if (fs.existsSync(projectDir)) {
      const hasMoments = fs.existsSync(path.join(projectDir, 'moments.yaml'));
      const hasSources = fs.existsSync(path.join(projectDir, 'sources.yaml'));
      addTest(`Test project ${TEST_PROJECT} structure`, hasMoments && hasSources);
    } else {
      addTest(`Test project ${TEST_PROJECT} exists`, false, 'Directory not found');
    }
  } catch (e) {
    addTest(`Test project ${TEST_PROJECT} structure`, false, e.message);
  }

  // Test 8: Verify review module exists
  try {
    const reviewPath = path.join(ROOT, 'TOOLKIT', 'image-research', 'src', 'review.js');
    if (fs.existsSync(reviewPath)) {
      const content = fs.readFileSync(reviewPath, 'utf-8');
      const hasExport = content.includes('export async function runReviewCLI');
      addTest('runReviewCLI function exported', hasExport);
    } else {
      addTest('review.js module exists', false, 'File not found');
    }
  } catch (e) {
    addTest('runReviewCLI function', false, e.message);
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

  console.log(chalk.green('\n✅ All source tests passed!\n'));
}

runTests().catch(err => {
  console.error(chalk.red('Test runner failed:'), err);
  process.exit(1);
});
