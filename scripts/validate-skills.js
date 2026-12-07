#!/usr/bin/env node
/**
 * Skill Validation Script
 * Validates all SKILL.md files for required structure and format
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

const SKILLS_DIR = path.join(ROOT, 'SKILLS');

// Skill frontmatter schema
const skillSchema = {
  type: 'object',
  required: [
    'name',
    'displayName',
    'version',
    'description',
    'category',
    'tags',
    'author',
    'license',
    'repository',
    'systemVersion',
    'entryPoints',
    'configSchema',
    'capabilities',
    'outputs',
    'inputs',
    'examples',
    'references',
    'changelog',
  ],
  properties: {
    name: { type: 'string', pattern: '^[a-z][a-z0-9-]*$' },
    displayName: { type: 'string', minLength: 1 },
    version: { type: 'string', pattern: '^\\d+\\.\\d+\\.\\d+(-[a-z]+\\.\\d+)?$' },
    description: { type: 'string', minLength: 10 },
    category: { type: 'string', enum: ['methodology', 'toolkit', 'integration'] },
    tags: { type: 'array', items: { type: 'string' }, minItems: 1 },
    author: { type: 'string' },
    license: { type: 'string' },
    repository: { type: 'string', format: 'uri' },
    systemVersion: { type: 'string', pattern: '^\\d+\\.\\d+\\.\\d+$' },
    entryPoints: {
      type: 'object',
      required: ['cli', 'api', 'workflow'],
      properties: {
        cli: { type: 'string' },
        api: { type: 'string' },
        workflow: { type: 'string' },
      },
    },
    configSchema: { type: 'object' },
    capabilities: { type: 'array', items: { type: 'string' }, minItems: 1 },
    outputs: { type: 'array', items: { type: 'string' }, minItems: 1 },
    inputs: { type: 'array', items: { type: 'string' }, minItems: 1 },
    examples: {
      type: 'array',
      items: {
        type: 'object',
        required: ['description', 'command'],
        properties: {
          description: { type: 'string' },
          command: { type: 'string' },
        },
      },
    },
    references: { type: 'array', items: { type: 'string' } },
    changelog: {
      type: 'array',
      items: {
        type: 'object',
        required: ['version', 'date', 'changes'],
        properties: {
          version: { type: 'string' },
          date: { type: 'string', format: 'date' },
          changes: { type: 'array', items: { type: 'string' } },
        },
      },
    },
  },
};

const ajv = new Ajv({ allErrors: true, strict: false });
addFormats(ajv);
const validate = ajv.compile(skillSchema);

const REQUIRED_DIRS = ['references', 'workflows'];

function validateSkillDir(skillName) {
  const skillPath = path.join(SKILLS_DIR, skillName);
  const skillMdPath = path.join(skillPath, 'SKILL.md');
  const errors = [];
  const warnings = [];

  // Check directory exists
  if (!fs.existsSync(skillPath)) {
    errors.push(`Skill directory not found: ${skillName}`);
    return { errors, warnings };
  }

  // Check SKILL.md exists
  if (!fs.existsSync(skillMdPath)) {
    errors.push(`SKILL.md not found in ${skillName}`);
    return { errors, warnings };
  }

  // Read and parse SKILL.md
  const content = fs.readFileSync(skillMdPath, 'utf-8');

  // Extract frontmatter
  const frontmatterMatch = content.match(/^---\n([\s\S]*?)\n---/);
  if (!frontmatterMatch) {
    errors.push('Missing YAML frontmatter (--- delimiters)');
    return { errors, warnings };
  }

  let frontmatter;
  try {
    frontmatter = yaml.parse(frontmatterMatch[1]);
  } catch (e) {
    errors.push(`Invalid YAML frontmatter: ${e.message}`);
    return { errors, warnings };
  }

  // Validate against schema
  const valid = validate(frontmatter);
  if (!valid) {
    for (const error of validate.errors) {
      const field = error.instancePath || error.schemaPath;
      errors.push(`${field}: ${error.message}`);
    }
  }

  // Check name matches directory
  if (frontmatter.name !== skillName) {
    errors.push(`name field "${frontmatter.name}" does not match directory "${skillName}"`);
  }

  // Check required subdirectories
  for (const dir of REQUIRED_DIRS) {
    const dirPath = path.join(skillPath, dir);
    if (!fs.existsSync(dirPath)) {
      warnings.push(`Missing recommended directory: ${dir}/`);
    } else {
      const files = fs.readdirSync(dirPath);
      if (files.length === 0) {
        warnings.push(`Empty directory: ${dir}/`);
      }
    }
  }

  // Check for content after frontmatter
  const afterFrontmatter = content.slice(frontmatterMatch[0].length).trim();
  if (!afterFrontmatter) {
    warnings.push('No documentation content after frontmatter');
  }

  // Check references exist
  if (frontmatter.references) {
    for (const ref of frontmatter.references) {
      const refPath = path.join(ROOT, ref);
      if (!fs.existsSync(refPath)) {
        warnings.push(`Reference not found: ${ref}`);
      }
    }
  }

  // Check entry points exist
  if (frontmatter.entryPoints) {
    for (const [key, entryPath] of Object.entries(frontmatter.entryPoints)) {
      const fullPath = path.join(skillPath, entryPath);
      if (!fs.existsSync(fullPath)) {
        warnings.push(`Entry point not found: ${key} -> ${entryPath}`);
      }
    }
  }

  return { errors, warnings };
}

function main() {
  console.log(chalk.bold('\n🔍 Validating Skills...\n'));

  const skillDirs = fs
    .readdirSync(SKILLS_DIR, { withFileTypes: true })
    .filter(d => d.isDirectory())
    .map(d => d.name);

  if (skillDirs.length === 0) {
    console.log(chalk.yellow('No skills found in SKILLS/'));
    process.exit(0);
  }

  let totalErrors = 0;
  let totalWarnings = 0;

  for (const skillName of skillDirs.sort()) {
    const { errors, warnings } = validateSkillDir(skillName);

    if (errors.length > 0) {
      console.log(chalk.red(`❌ ${skillName}`));
      for (const err of errors) {
        console.log(chalk.red(`   ✗ ${err}`));
      }
      totalErrors += errors.length;
    } else {
      console.log(chalk.green(`✅ ${skillName}`));
    }

    for (const warn of warnings) {
      console.log(chalk.yellow(`   ⚠ ${warn}`));
    }
    totalWarnings += warnings.length;
  }

  console.log(
    chalk.bold(
      `\n📊 Summary: ${skillDirs.length} skills, ${totalErrors} errors, ${totalWarnings} warnings\n`
    )
  );

  if (totalErrors > 0) {
    process.exit(1);
  }
}

main();
