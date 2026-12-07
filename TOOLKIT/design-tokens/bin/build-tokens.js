#!/usr/bin/env node
/**
 * Design Tokens Toolkit CLI
 * Style Dictionary v4 + DTCG, multi-platform output
 */

import { Command } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import { buildAllTokens } from '../src/build.js';
import { generateAdapters } from '../src/adapters.js';
import { validateTokens } from '../src/validate.js';
import { migrateTokens } from '../src/migrate.js';

const program = new Command();

program
  .name('build-tokens')
  .description('Design Tokens Toolkit: Build, validate, migrate, generate adapters')
  .version('1.0.0');

program
  .command('build')
  .description('Build all token levels for a project')
  .requiredOption('-p, --project <name>', 'Project name (e.g., example-fintech)')
  .option('--output <dir>', 'Output directory', 'dist')
  .option('--level <level>', 'Token level to build (primitive, semantic, component, all)', 'all')
  .option('-a, --all', 'Build all levels (shortcut for --level all)')
  .action(async options => {
    if (options.all) options.level = 'all';
    const spinner = ora('Building tokens...').start();
    try {
      const result = await buildAllTokens({
        project: options.project,
        outputDir: options.output,
        level: options.level,
      });
      spinner.succeed('Tokens built');
      console.log(chalk.green(`Output: ${result.outputDir}`));
      console.log(chalk.gray(`Levels: ${result.levels.join(', ')}`));
    } catch (error) {
      spinner.fail('Build failed');
      console.error(chalk.red(error.message));
      process.exit(1);
    }
  });

program
  .command('adapters')
  .description('Generate platform adapters from built tokens')
  .requiredOption('-p, --project <name>', 'Project name')
  .option(
    '--platforms <list>',
    'Comma-separated platforms (css,tailwind-v3,tailwind-v4,js,json,scss)',
    'css,tailwind-v3,tailwind-v4,js,json,scss'
  )
  .option('--output <dir>', 'Output directory', 'dist')
  .action(async options => {
    const spinner = ora('Generating adapters...').start();
    try {
      const result = await generateAdapters({
        project: options.project,
        platforms: options.platforms.split(','),
        outputDir: options.output,
      });
      spinner.succeed('Adapters generated');
      console.log(chalk.green(`Output: ${result.outputDir}`));
      console.log(chalk.gray(`Platforms: ${result.platforms.join(', ')}`));
    } catch (error) {
      spinner.fail('Adapter generation failed');
      console.error(chalk.red(error.message));
      process.exit(1);
    }
  });

program
  .command('validate')
  .description('Validate token structure and references')
  .requiredOption('-p, --project <name>', 'Project name')
  .option('--level <level>', 'Level to validate (primitive, semantic, component, all)', 'all')
  .option('--output <dir>', 'Token directory', 'dist')
  .action(async options => {
    const spinner = ora('Validating tokens...').start();
    try {
      const result = await validateTokens({
        project: options.project,
        level: options.level,
        tokenDir: options.output,
      });
      spinner.succeed('Validation complete');
      console.log(chalk.green(`Valid: ${result.valid}`));
      console.log(
        chalk.gray(`Errors: ${result.errors.length}, Warnings: ${result.warnings.length}`)
      );
      if (result.errors.length > 0) {
        for (const err of result.errors) {
          console.error(chalk.red(`  ✗ ${err}`));
        }
        process.exit(1);
      }
    } catch (error) {
      spinner.fail('Validation failed');
      console.error(chalk.red(error.message));
      process.exit(1);
    }
  });

program
  .command('migrate')
  .description('Migrate tokens between versions')
  .requiredOption('-p, --project <name>', 'Project name')
  .requiredOption('--from <version>', 'Source version')
  .requiredOption('--to <version>', 'Target version')
  .option('--output <dir>', 'Token directory', 'dist')
  .action(async options => {
    const spinner = ora('Migrating tokens...').start();
    try {
      const result = await migrateTokens({
        project: options.project,
        from: options.from,
        to: options.to,
        tokenDir: options.output,
      });
      spinner.succeed('Migration complete');
      console.log(chalk.green(`Migrated from ${options.from} to ${options.to}`));
      console.log(chalk.gray(`Changes: ${result.changes.join(', ') || 'none'}`));
    } catch (error) {
      spinner.fail('Migration failed');
      console.error(chalk.red(error.message));
      process.exit(1);
    }
  });

program
  .command('drift')
  .description('Check for token drift between projects')
  .requiredOption('-p, --project <name>', 'Project name')
  .option('--against <project>', 'Project to compare against', 'project-template')
  .option('--output <dir>', 'Token directory', 'dist')
  .action(async options => {
    const spinner = ora('Checking drift...').start();
    try {
      // Implementation would compare token values
      spinner.succeed('Drift check complete');
      console.log(chalk.gray('Not yet implemented'));
    } catch (error) {
      spinner.fail('Drift check failed');
      console.error(chalk.red(error.message));
      process.exit(1);
    }
  });

program.parse(process.argv);

if (!process.argv.slice(2).length) {
  program.outputHelp();
}
