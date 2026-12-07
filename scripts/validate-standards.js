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
  'portability.md',
  'versioning-policy.md',
];

// Required sections per standard (by filename) - based on actual content
const REQUIRED_SECTIONS = {
  'token-levels-and-structure.md': [
    'Overview',
    'Level 1: Primitive Tokens',
    'Level 2: Semantic Tokens',
    'Level 3: Component Tokens',
    'Reference Flow',
    'Validation Rules',
    'DTCG Format Requirements',
    'Project Token Override',
    'Anti-Patterns',
    'Tooling',
  ],
  'tailwind-adapters.md': [
    'Overview',
    'Version Detection',
    'Tailwind v3 Adapter',
    'Tailwind v4 Adapter',
    'Shared Requirements',
    'Validation Rules',
    'Usage in Projects',
    'Anti-Patterns',
    'Migration v3 → v4',
    'Testing',
  ],
  'visual-qa-protocol.md': [
    'Overview',
    'Inspection Requirements',
    'Finding Classification',
    'Confidence Scoring',
    'Diagnosis Requirements',
    'Acceptance Gates',
    'Reporting',
    'CI Integration',
    'Anti-Patterns',
    'Tooling Requirements',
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
    'Security & Privacy',
  ],
  'design-critique-rubric.md': [
    'Overview',
    'Dimensions & Weights',
    'Scoring Scale (1-10 per dimension)',
    'Critical Defects (Automatic Block)',
    'Evaluation Process',
    'Weighted Average Calculation',
    'Decision Thresholds',
    'Evidence Requirements',
    'Action Item Format',
    'Critique Report Template',
    'Anti-Patterns',
    'Facilitator Guidelines',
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
    'Versioning & Updates',
  ],
  'portability.md': [
    'Overview',
    'Core Principles',
    'Portable Usage (No DSH/Hermes Required)',
    'DSH Integration (Optional)',
    'Hermes Integration (Optional)',
    'MCP Configuration (Universal)',
    'CI/CD Integration',
    'Environment Variables Summary',
    'Platform-Specific Notes',
    'Migration from DSH/Hermes-Specific Setup',
    'Verification Checklist',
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
    'Compatibility Matrix',
  ],
};

function checkFileExists(filePath) {
  return fs.existsSync(filePath);
}

function readMarkdown(filePath) {
  return fs.readFileSync(filePath, 'utf-8');
}

function extractHeadings(content) {
  const headings = [];
  // Handle both LF and CRLF line endings
  const lines = content.replace(/\r\n/g, '\n').split('\n');
  for (const line of lines) {
    const match = line.match(/^(#{1,3})\s+(.+)$/);
    if (match) {
      headings.push({
        level: match[1].length,
        text: match[2].trim(),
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
  return new Promise(resolve => {
    markdownlint(
      {
        files: [filePath],
        config: {
          MD013: false, // Line length
          MD033: false, // Inline HTML
          MD041: false, // First line heading
          MD024: false, // Duplicate headings
          MD025: false, // Multiple top-level headings
        },
      },
      (err, result) => {
        if (err) {
          resolve([{ line: 0, ruleNames: ['error'], description: err.message }]);
        } else {
          const violations = result[filePath] || [];
          resolve(
            violations.map(v => ({
              line: v.lineNumber || 0,
              ruleNames: v.ruleNames || ['unknown'],
              description: v.description || v.ruleDescription || 'Unknown violation',
            }))
          );
        }
      }
    );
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
      console.log(chalk.red(`   ❌ Missing required sections:`));
      for (const m of missing) {
        console.log(chalk.red(`      - ${m}`));
      }
      totalErrors += missing.length;
      hasErrors = true;
    } else {
      console.log(chalk.green(`   ✅ All required sections present`));
    }

    // Run markdownlint
    const violations = await runMarkdownLint(filePath);
    if (violations.length > 0) {
      console.log(chalk.yellow(`   ⚠ Markdown lint (${violations.length} issues):`));
      for (const v of violations.slice(0, 5)) {
        console.log(
          chalk.yellow(`      Line ${v.line}: [${v.ruleNames.join(', ')}] ${v.description}`)
        );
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
      console.log(chalk.red(`   ❌ Missing version header (e.g., **Version:** 1.0.0)`));
      totalErrors++;
      hasErrors = true;
    } else {
      console.log(chalk.green(`   ✅ Version header: ${versionMatch[1]}`));
    }
  }

  console.log(
    chalk.bold(
      `\n📊 Summary: ${REQUIRED_STANDARDS.length} standards, ${totalErrors} errors, ${totalWarnings} warnings\n`
    )
  );

  if (totalErrors > 0) {
    process.exit(1);
  }
}

main();
