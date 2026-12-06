#!/usr/bin/env node
/**
 * Standards Validation Script
 * Validates all STANDARDS/*.md files for required structure
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import chalk from 'chalk';
import markdownlint from 'markdownlint';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const STANDARDS_DIR = path.join(ROOT, 'STANDARDS');

// Required standards files
const REQUIRED_STANDARDS = [
  'token-levels-and-structure.md',
  'tailwind-adapters.md',
  'visual-qa-protocol.md',
  'image-research-protocol.md',
  'design-critique-rubric.md',
  'laravel-design-contract.md',
  'portability-dsh-hermes.md',
  'versioning-policy.md'
];

// Required sections per standard (by filename)
const REQUIRED_SECTIONS = {
  'token-levels-and-structure.md': [
    'Overview',
    'Three Token Levels',
    'Primitive Tokens',
    'Semantic Tokens',
    'Component Tokens',
    'File Organization',
    'Reference Resolution Rules',
    'Validation Rules',
    'Migration from Current Structure'
  ],
  'tailwind-adapters.md': [
    'Overview',
    'Architecture',
    'Shared Token Consumption',
    'Tailwind 3.x Adapter',
    'Tailwind 4.x Adapter',
    'Build Commands',
    'Output Structure',
    'Usage in Laravel Projects',
    'Validation',
    'Version Detection'
  ],
  'visual-qa-protocol.md': [
    'Overview',
    '13 Required Inspection Capabilities',
    'Diagnosis Report Format',
    'Classification Definitions',
    'Confidence Scoring',
    'Toolkit Implementation Requirements',
    'Integration with Design Critique Engine'
  ],
  'image-research-protocol.md': [
    'Overview',
    'Supported Sources',
    'Workflow: Research & Assisted Download',
    'License Verification Rules',
    'Project Asset Organization',
    'CLI Interface',
    'Integration with Art Direction',
    'Prohibited Behaviors',
    'Error Handling & Fallbacks',
    'Rate Limiting & Caching',
    'Security & Privacy'
  ],
  'design-critique-rubric.md': [
    'Overview',
    'Part A: Conceptual Evaluation Rubric',
    'Part B: Technical Verification Rubric',
    'Critique Session Format',
    'Separation of Concerns',
    'Integration with Visual QA Protocol'
  ],
  'laravel-design-contract.md': [
    'Overview',
    'Token Structure',
    'CSS Custom Properties Output',
    'Tailwind CSS 3.x Integration',
    'Tailwind CSS 4.x Integration',
    'Blade Component Conventions',
    'Separation: Tokens / Components / Layouts',
    'Font Management',
    'SVG Icon Management',
    'Image Management',
    'Responsive Design',
    'Accessibility Baseline',
    'Build & Deployment',
    'Validation Checklist',
    'Versioning & Updates'
  ],
  'portability-dsh-hermes.md': [
    'Overview',
    'DSH Installation',
    'Hermes Installation',
    'MCP & Credentials',
    'Update Procedure',
    'Version Locking',
    'CI Validation'
  ],
  'versioning-policy.md': [
    'Overview',
    'System Versioning',
    'Package Versioning',
    'Standards & Templates Versioning',
    'Project Systems Versioning',
    'Dependency Versioning',
    'Release Channels',
    'Changelog Format',
    'Git Tagging',
    'Backporting',
    'Deprecation Policy',
    'Compatibility Matrix'
  ]
};

function checkFileExists(filePath) {
  return fs.existsSync(filePath);
}

function readMarkdown(filePath) {
  return fs.readFileSync(filePath, 'utf-8');
}

function extractHeadings(content) {
  const headings = [];
  const lines = content.split('\n');
  for (const line of lines) {
    const match = line.match(/^(#{1,3})\s+(.+)$/);
    if (match) {
      headings.push({
        level: match[1].length,
        text: match[2].trim()
      });
    }
  }
  return headings;
}

function checkRequiredSections(content, required) {
  const headings = extractHeadings(content);
  const headingTexts = headings.map(h => h.text.toLowerCase());
  const missing = [];

  for (const req of required) {
    const found = headingTexts.some(h => h.includes(req.toLowerCase()));
    if (!found) {
      missing.push(req);
    }
  }
  return missing;
}

function runMarkdownLint(filePath) {
  return new Promise((resolve) => {
    markdownlint({
      files: [filePath],
      config: {
        'MD013': false, // Line length
        'MD033': false, // Inline HTML
        'MD041': false, // First line heading
        'MD024': false, // Duplicate headings
        'MD025': false, // Multiple top-level headings
      }
    }, (err, result) => {
      if (err) {
        resolve([{ line: 0, rule: 'error', description: err.message }]);
      } else {
        const violations = result[filePath] || [];
        resolve(violations);
      }
    });
  });
}

async function main() {
  console.log(chalk.bold('\n📋 Validating Standards...\n'));

  let totalErrors = 0;
  let totalWarnings = 0;

  for (const standard of REQUIRED_STANDARDS) {
    const filePath = path.join(STANDARDS_DIR, standard);
    let hasErrors = false;

    console.log(chalk.cyan(`\n📄 ${standard}`));

    // Check file exists
    if (!checkFileExists(filePath)) {
      console.log(chalk.red(`   ❌ File not found`));
      totalErrors++;
      hasErrors = true;
      continue;
    }

    const content = readMarkdown(filePath);

    // Check required sections
    const required = REQUIRED_SECTIONS[standard] || [];
    const missing = checkRequiredSections(content, required);
    
    if (missing.length > 0) {
      console.log(chalk.yellow(`   ⚠ Missing sections:`));
      for (const m of missing) {
        console.log(chalk.yellow(`      - ${m}`));
      }
      totalWarnings += missing.length;
    } else {
      console.log(chalk.green(`   ✅ All required sections present`));
    }

    // Run markdownlint
    const violations = await runMarkdownLint(filePath);
    if (violations.length > 0) {
      console.log(chalk.yellow(`   ⚠ Markdown lint (${violations.length} issues):`));
      for (const v of violations.slice(0, 5)) {
        console.log(chalk.yellow(`      Line ${v.line}: [${v.rule}] ${v.description}`));
      }
      if (violations.length > 5) {
        console.log(chalk.yellow(`      ... and ${violations.length - 5} more`));
      }
      totalWarnings += violations.length;
    } else {
      console.log(chalk.green(`   ✅ Markdown lint clean`));
    }

    // Check for version header
    const versionMatch = content.match(/^\*\*Version:\*\s*(.+)$/m);
    if (!versionMatch) {
      console.log(chalk.yellow(`   ⚠ Missing version header (e.g., **Version:** 1.0.0)`));
      totalWarnings++;
    } else {
      console.log(chalk.green(`   ✅ Version header: ${versionMatch[1]}`));
    }
  }

  console.log(chalk.bold(`\n📊 Summary: ${REQUIRED_STANDARDS.length} standards, ${totalErrors} errors, ${totalWarnings} warnings\n`));

  if (totalErrors > 0) {
    process.exit(1);
  }
}

main();