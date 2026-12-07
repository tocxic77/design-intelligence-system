#!/usr/bin/env node
/**
 * Image Research Toolkit CLI
 * Free source search, license verification, assisted download
 */

import { Command } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import { searchAssets } from '../src/search.js';
import { optimizeAssets } from '../src/optimize.js';
import { generateAttributions } from '../src/attributions.js';
import { verifyLicenses } from '../src/verify.js';
import { runReviewCLI } from '../src/review.js';

const program = new Command();

program
  .name('image-research')
  .description('Image Research Toolkit: Search, verify, optimize, attribute')
  .version('1.0.0');

program
  .command('search')
  .description('Search and evaluate images for project moments')
  .requiredOption('-p, --project <name>', 'Project name')
  .option('--moment <name>', 'Specific moment to search for')
  .option(
    '--sources <list>',
    'Comma-separated sources (unsplash,pexels,pixabay,openverse,wikimedia,github)',
    'unsplash,pexels,pixabay,openverse,wikimedia,github'
  )
  .option('--limit <num>', 'Results per source', '20')
  .action(async options => {
    const spinner = ora('Searching image sources...').start();
    try {
      const result = await searchAssets({
        project: options.project,
        moment: options.moment,
        sources: options.sources.split(','),
        limit: parseInt(options.limit),
      });
      spinner.succeed('Search complete');
      console.log(chalk.green(`Evaluated: ${result.evaluated} assets`));
      console.log(chalk.gray(`Selected: ${result.selected.length} primary assets`));
      console.log(chalk.gray(`Metadata saved to: ${result.metadataDir}`));
    } catch (error) {
      spinner.fail('Search failed');
      console.error(chalk.red(error.message));
      process.exit(1);
    }
  });

program
  .command('optimize')
  .description('Optimize selected assets to WebP/AVIF/JPEG')
  .requiredOption('-p, --project <name>', 'Project name')
  .option(
    '--breakpoints <list>',
    'Comma-separated breakpoints (640,1024,1920,2560)',
    '640,1024,1920,2560'
  )
  .option('--quality <num>', 'WebP quality (1-100)', '80')
  .action(async options => {
    const spinner = ora('Optimizing assets...').start();
    try {
      const result = await optimizeAssets({
        project: options.project,
        breakpoints: options.breakpoints.split(',').map(Number),
        quality: parseInt(options.quality),
      });
      spinner.succeed('Optimization complete');
      console.log(chalk.green(`Optimized: ${result.optimized} assets`));
      console.log(chalk.gray(`Formats: WebP, AVIF, JPEG`));
      console.log(chalk.gray(`Manifest: ${result.manifestPath}`));
    } catch (error) {
      spinner.fail('Optimization failed');
      console.error(chalk.red(error.message));
      process.exit(1);
    }
  });

program
  .command('attributions')
  .description('Generate attribution and license files')
  .requiredOption('-p, --project <name>', 'Project name')
  .action(async options => {
    const spinner = ora('Generating attributions...').start();
    try {
      const result = await generateAttributions({ project: options.project });
      spinner.succeed('Attributions generated');
      console.log(chalk.green(`ATTRIBUTIONS.md: ${result.attributionsPath}`));
      console.log(chalk.green(`LICENSES.md: ${result.licensesPath}`));
    } catch (error) {
      spinner.fail('Attribution generation failed');
      console.error(chalk.red(error.message));
      process.exit(1);
    }
  });

program
  .command('verify')
  .description('Verify license compliance for all project assets')
  .requiredOption('-p, --project <name>', 'Project name')
  .action(async options => {
    const spinner = ora('Verifying licenses...').start();
    try {
      const result = await verifyLicenses({ project: options.project });
      spinner.succeed('License verification complete');
      console.log(chalk.green(`Compliant: ${result.compliant}/${result.total}`));
      if (result.violations.length > 0) {
        console.log(chalk.red(`Violations: ${result.violations.length}`));
        for (const v of result.violations) {
          console.log(chalk.red(`  ✗ ${v.asset}: ${v.reason}`));
        }
        process.exit(1);
      }
    } catch (error) {
      spinner.fail('Verification failed');
      console.error(chalk.red(error.message));
      process.exit(1);
    }
  });

program
  .command('review')
  .description('Semantic review of project images (relevance, quality, accessibility, provenance)')
  .requiredOption('-p, --project <name>', 'Project name')
  .option('--targets <list>', 'Comma-separated specific image paths to review')
  .action(async options => {
    const spinner = ora('Reviewing images...').start();
    try {
      const targets = options.targets ? options.targets.split(',') : undefined;
      await runReviewCLI({ project: options.project, targets });
      spinner.succeed('Semantic review complete');
    } catch (error) {
      spinner.fail('Review failed');
      console.error(chalk.red(error.message));
      process.exit(1);
    }
  });

program.parse(process.argv);

if (!process.argv.slice(2).length) {
  program.outputHelp();
}
