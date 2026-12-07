#!/usr/bin/env node
/**
 * Visual QA Toolkit CLI
 * Real browser inspection, regression testing, accessibility auditing
 */

import { Command } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import { inspect } from '../src/inspect.js';
import { regress } from '../src/regress.js';
import { diagnose } from '../src/diagnose.js';

const program = new Command();

program
  .name('visual-qa')
  .description('Visual QA Toolkit: Inspect, regress, diagnose')
  .version('1.0.0');

program
  .command('inspect')
  .description('Run full visual inspection on a URL')
  .requiredOption('-u, --url <url>', 'URL to inspect')
  .option('-p, --project <name>', 'Project name for baseline storage', 'default')
  .option(
    '-b, --browsers <list>',
    'Comma-separated browsers (chromium,firefox,webkit)',
    'chromium,firefox,webkit'
  )
  .option(
    '--breakpoints <list>',
    'Comma-separated breakpoints (mobile,tablet,desktop,wide)',
    'mobile,tablet,desktop,wide'
  )
  .option('--output <dir>', 'Output directory', 'visual-qa-results')
  .option('--headless', 'Run in headless mode', true)
  .option('--threshold <num>', 'Pixelmatch threshold (0-1)', '0.1')
  .action(async options => {
    const spinner = ora('Starting visual inspection...').start();
    try {
      const result = await inspect({
        url: options.url,
        project: options.project,
        browsers: options.browsers.split(','),
        breakpoints: options.breakpoints.split(','),
        outputDir: options.output,
        headless: options.headless,
        threshold: parseFloat(options.threshold),
      });
      spinner.succeed('Inspection complete');
      console.log(chalk.green(`Report: ${result.reportPath}`));
      console.log(
        chalk.gray(
          `Findings: ${result.summary.total} (${result.summary.critical} critical, ${result.summary.high} high)`
        )
      );
    } catch (error) {
      spinner.fail('Inspection failed');
      console.error(chalk.red(error.message));
      process.exit(1);
    }
  });

program
  .command('regress')
  .description('Run visual regression against baseline')
  .requiredOption('-u, --url <url>', 'URL to test')
  .requiredOption('--baseline <dir>', 'Baseline directory')
  .option('-p, --project <name>', 'Project name', 'default')
  .option('-b, --browsers <list>', 'Comma-separated browsers', 'chromium,firefox,webkit')
  .option('--breakpoints <list>', 'Comma-separated breakpoints', 'mobile,tablet,desktop,wide')
  .option('--output <dir>', 'Output directory', 'visual-qa-regression')
  .option('--threshold <num>', 'Pixelmatch threshold', '0.1')
  .option('--update', 'Update baseline with current screenshots')
  .action(async options => {
    const spinner = ora('Running regression test...').start();
    try {
      const result = await regress({
        url: options.url,
        baselineDir: options.baseline,
        project: options.project,
        browsers: options.browsers.split(','),
        breakpoints: options.breakpoints.split(','),
        outputDir: options.output,
        threshold: parseFloat(options.threshold),
        update: options.update,
      });
      spinner.succeed('Regression test complete');
      console.log(chalk.green(`Report: ${result.reportPath}`));
      console.log(
        chalk.gray(
          `Diffs: ${result.summary.diffs} (${result.summary.passed} passed, ${result.summary.failed} failed)`
        )
      );
      if (result.summary.failed > 0) {
        console.log(chalk.yellow('Review diff images in output directory'));
        process.exit(1);
      }
    } catch (error) {
      spinner.fail('Regression test failed');
      console.error(chalk.red(error.message));
      process.exit(1);
    }
  });

program
  .command('diagnose')
  .description('Run accessibility and diagnostics on a URL')
  .requiredOption('-u, --url <url>', 'URL to diagnose')
  .option('-p, --project <name>', 'Project name', 'default')
  .option('--output <dir>', 'Output directory', 'visual-qa-diagnosis')
  .action(async options => {
    const spinner = ora('Running diagnostics...').start();
    try {
      const result = await diagnose({
        url: options.url,
        project: options.project,
        outputDir: options.output,
      });
      spinner.succeed('Diagnosis complete');
      console.log(chalk.green(`Report: ${result.reportPath}`));
      console.log(
        chalk.gray(
          `A11y violations: ${result.summary.violations} (${result.summary.critical} critical, ${result.summary.serious} serious)`
        )
      );
    } catch (error) {
      spinner.fail('Diagnosis failed');
      console.error(chalk.red(error.message));
      process.exit(1);
    }
  });

program.parse(process.argv);

if (!process.argv.slice(2).length) {
  program.outputHelp();
}
