#!/usr/bin/env node
/**
 * Test Visual QA Script
 * Tests visual QA protocol and tooling
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import chalk from 'chalk';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..', '..', '..');

async function runTests() {
  console.log(chalk.bold('\n🧪 Testing Visual QA...\n'));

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

  // Test 1: Check protocol document exists
  try {
    const protocolPath = path.join(ROOT, 'STANDARDS', 'visual-qa-protocol.md');
    if (fs.existsSync(protocolPath)) {
      const content = fs.readFileSync(protocolPath, 'utf-8');
      const hasSections =
        content.includes('## Overview') &&
        content.includes('## Finding Classification') &&
        content.includes('## Inspection Requirements');
      addTest('visual-qa-protocol.md exists with required sections', hasSections);
    } else {
      addTest('visual-qa-protocol.md exists', false, 'File not found');
    }
  } catch (e) {
    addTest('visual-qa-protocol.md', false, e.message);
  }

  // Test 2: Check visual-qa-protocol.md has version header
  try {
    const protocolPath = path.join(ROOT, 'STANDARDS', 'visual-qa-protocol.md');
    if (fs.existsSync(protocolPath)) {
      const content = fs.readFileSync(protocolPath, 'utf-8');
      const hasVersion = content.includes('**Version:**');
      addTest('visual-qa-protocol.md has version header', hasVersion);
    } else {
      addTest('visual-qa-protocol.md version header', false, 'File not found');
    }
  } catch (e) {
    addTest('visual-qa-protocol.md version header', false, e.message);
  }

  // Test 2: Check demo integration
  try {
    const demoPath = path.join(ROOT, 'demo');
    if (fs.existsSync(demoPath)) {
      const dirs = fs
        .readdirSync(demoPath, { withFileTypes: true })
        .filter(d => d.isDirectory())
        .map(d => d.name);
      const hasDemos = dirs.length >= 3;
      addTest('Demo projects exist for visual QA', hasDemos, `${dirs.join(', ')}`);
    } else {
      addTest('demo/ directory exists', false, 'Directory not found');
    }
  } catch (e) {
    addTest('demo/ directory', false, e.message);
  }

  // Test 3: Check package.json test script
  try {
    const pkgPath = path.join(ROOT, 'TOOLKIT', 'visual-qa', 'package.json');
    if (fs.existsSync(pkgPath)) {
      const content = fs.readFileSync(pkgPath, 'utf-8');
      const hasTestScript = content.includes('"test"');
      addTest('package.json has test script', hasTestScript);
    } else {
      addTest('package.json exists', false, 'File not found');
    }
  } catch (e) {
    addTest('package.json', false, e.message);
  }

  // Test 4: Check bin/visual-qa.js exists
  try {
    const binPath = path.join(ROOT, 'TOOLKIT', 'visual-qa', 'bin', 'visual-qa.js');
    addTest('bin/visual-qa.js exists', fs.existsSync(binPath));
  } catch (e) {
    addTest('bin/visual-qa.js', false, e.message);
  }

  // Test 5: Check src/index.js exists
  try {
    const srcPath = path.join(ROOT, 'TOOLKIT', 'visual-qa', 'src', 'index.js');
    addTest('src/index.js exists', fs.existsSync(srcPath));
  } catch (e) {
    addTest('src/index.js', false, e.message);
  }

  // Test 6: Check src/fixtures.js exists
  try {
    const fixturesPath = path.join(ROOT, 'TOOLKIT', 'visual-qa', 'src', 'fixtures.js');
    addTest('src/fixtures.js exists', fs.existsSync(fixturesPath));
  } catch (e) {
    addTest('src/fixtures.js', false, e.message);
  }

  // Test 7: Check src/regress.js exists
  try {
    const regressionPath = path.join(ROOT, 'TOOLKIT', 'visual-qa', 'src', 'regress.js');
    addTest('src/regress.js exists', fs.existsSync(regressionPath));
  } catch (e) {
    addTest('src/regress.js', false, e.message);
  }

  // Test 8: Check src/inspect.js exists (handles accessibility)
  try {
    const inspectPath = path.join(ROOT, 'TOOLKIT', 'visual-qa', 'src', 'inspect.js');
    addTest('src/inspect.js exists', fs.existsSync(inspectPath));
  } catch (e) {
    addTest('src/inspect.js', false, e.message);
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

  console.log(chalk.green('\n✅ All Visual QA tests passed!\n'));
}

runTests().catch(err => {
  console.error(chalk.red('Test runner failed:'), err);
  process.exit(1);
});
