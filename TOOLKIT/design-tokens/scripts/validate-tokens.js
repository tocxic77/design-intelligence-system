#!/usr/bin/env node
/**
 * Validate Tokens CLI
 * Validates token structure and references for design-tokens toolkit
 */

import { Command } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import { validateTokens } from '../src/validate.js';

const program = new Command();

program
  .name('validate-tokens')
  .description('Validate design token structure and references')
  .version('1.0.0');

program
  .requiredOption('-p, --project <name>', 'Project name (e.g., example-fintech)')
  .option('--level <level>', 'Level to validate (primitive, semantic, component, all)', 'all')
  .option('--output <dir>', 'Token output directory', 'dist')
  .action(async (options) => {
    const spinner = ora('Validating tokens...').start();
    try {
      const result = await validateTokens({
        project: options.project,
        level: options.level,
        tokenDir: options.output
      });
      
      if (result.valid) {
        spinner.succeed(chalk.green('Token validation passed'));
      } else {
        spinner.fail(chalk.red('Token validation failed'));
      }
      
      console.log(chalk.gray(`Errors: ${result.errors.length}, Warnings: ${result.warnings.length}`));
      
      for (const err of result.errors) {
        console.error(chalk.red(`  ✗ ${err}`));
      }
      
      for (const warn of result.warnings) {
        console.warn(chalk.yellow(`  ⚠ ${warn}`));
      }
      
      if (!result.valid) {
        process.exit(1);
      }
    } catch (error) {
      spinner.fail('Validation failed');
      console.error(chalk.red(error.message));
      process.exit(1);
    }
  });

program.parse(process.argv);

if (!process.argv.slice(2).length) {
  program.outputHelp();
}