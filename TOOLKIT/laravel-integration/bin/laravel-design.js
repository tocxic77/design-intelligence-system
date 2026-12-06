#!/usr/bin/env node
/**
 * Laravel Integration Toolkit CLI
 * Blade generators, Tailwind config, asset helpers
 */

import { Command } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import { generateComponents } from '../src/components.js';
import { generateTailwind } from '../src/tailwind.js';
import { syncAssets } from '../src/assets.js';
import { validateImplementation } from '../src/validate.js';
import { detectTailwindVersion } from '../src/detect.js';

const program = new Command();

program
  .name('laravel-design')
  .description('Laravel Integration Toolkit: Generate components, configs, sync assets')
  .version('1.0.0');

program
  .command('components')
  .description('Generate all Blade components from tokens')
  .requiredOption('-p, --project <name>', 'Project name')
  .option('--output <dir>', 'Output directory', 'resources/views/components')
  .action(async (options) => {
    const spinner = ora('Generating Blade components...').start();
    try {
      const result = await generateComponents({
        project: options.project,
        outputDir: options.output
      });
      spinner.succeed('Components generated');
      console.log(chalk.green(`Generated: ${result.count} components`));
      console.log(chalk.gray(`Output: ${result.outputDir}`));
    } catch (error) {
      spinner.fail('Component generation failed');
      console.error(chalk.red(error.message));
      process.exit(1);
    }
  });

program
  .command('tailwind')
  .description('Generate Tailwind config (v3 and/or v4)')
  .requiredOption('-p, --project <name>', 'Project name')
  .option('--version <ver>', 'Tailwind version (v3, v4, both)', 'both')
  .option('--output <dir>', 'Output directory', '')
  .action(async (options) => {
    const spinner = ora('Generating Tailwind config...').start();
    try {
      const result = await generateTailwind({
        project: options.project,
        version: options.version,
        outputDir: options.output
      });
      spinner.succeed('Tailwind config generated');
      console.log(chalk.green(`Version: ${result.version}`));
      console.log(chalk.gray(`Output: ${result.outputDir}`));
    } catch (error) {
      spinner.fail('Tailwind generation failed');
      console.error(chalk.red(error.message));
      process.exit(1);
    }
  });

program
  .command('assets')
  .description('Sync assets to Laravel public directory')
  .requiredOption('-p, --project <name>', 'Project name')
  .option('--laravel <path>', 'Laravel project root', '.')
  .action(async (options) => {
    const spinner = ora('Syncing assets...').start();
    try {
      const result = await syncAssets({
        project: options.project,
        laravelRoot: options.laravel
      });
      spinner.succeed('Assets synced');
      console.log(chalk.green(`Fonts: ${result.fonts} files`));
      console.log(chalk.green(`Icons: ${result.icons} files`));
      console.log(chalk.green(`Images: ${result.images} files`));
      console.log(chalk.green(`Tokens CSS: ${result.tokensCss ? 'yes' : 'no'}`));
    } catch (error) {
      spinner.fail('Asset sync failed');
      console.error(chalk.red(error.message));
      process.exit(1);
    }
  });

program
  .command('validate')
  .description('Validate Laravel implementation')
  .requiredOption('-p, --project <name>', 'Project name')
  .option('--layer <layer>', 'Layer to validate (blade, tailwind, assets, tokens, all)', 'all')
  .option('--url <url>', 'URL for token compliance check', '')
  .action(async (options) => {
    const spinner = ora('Validating implementation...').start();
    try {
      const result = await validateImplementation({
        project: options.project,
        layer: options.layer,
        url: options.url
      });
      spinner.succeed('Validation complete');
      console.log(chalk.green(`Errors: ${result.errors.length}`));
      console.log(chalk.gray(`Warnings: ${result.warnings.length}`));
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
  .command('detect')
  .description('Detect Tailwind version in Laravel project')
  .requiredOption('-p, --project <name>', 'Project name')
  .option('--laravel <path>', 'Laravel project root', '.')
  .action(async (options) => {
    const spinner = ora('Detecting Tailwind version...').start();
    try {
      const result = await detectTailwindVersion({
        project: options.project,
        laravelRoot: options.laravel
      });
      spinner.succeed('Detection complete');
      console.log(chalk.green(`Tailwind: ${result.version}`));
      console.log(chalk.gray(`Package: ${result.package}`));
    } catch (error) {
      spinner.fail('Detection failed');
      console.error(chalk.red(error.message));
      process.exit(1);
    }
  });

program.parse(process.argv);

if (!process.argv.slice(2).length) {
  program.outputHelp();
}