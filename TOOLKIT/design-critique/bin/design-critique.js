#!/usr/bin/env node
/**
 * Design Critique Engine CLI
 * Facilitated critique sessions, technical audit, weighted scoring
 */

import { Command } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import { runCritique } from '../src/critique.js';
import { runAudit } from '../src/audit.js';
import { calculateScore, determineDecision, checkCriticalDefects } from '../src/score.js';

const program = new Command();

program
  .name('design-critique')
  .description('Design Critique Engine: Run critique, audit, calculate scores')
  .version('1.0.0');

program
  .command('run')
  .description('Run facilitated critique session')
  .requiredOption('-p, --project <name>', 'Project name')
  .requiredOption('-u, --url <url>', 'URL to critique')
  .requiredOption('--qa-report <path>', 'Visual QA report path')
  .option('--output <dir>', 'Output directory', 'critique-results')
  .option('--participants <list>', 'Comma-separated participant names')
  .action(async options => {
    const spinner = ora('Running critique session...').start();
    try {
      const result = await runCritique({
        project: options.project,
        url: options.url,
        qaReport: options.qaReport,
        outputDir: options.output,
        participants: options.participants?.split(',') || [],
      });
      spinner.succeed('Critique complete');
      console.log(chalk.green(`Report: ${result.reportPath}`));
      console.log(chalk.gray(`Weighted Average: ${result.weightedAverage}/10`));
      console.log(chalk.gray(`Decision: ${result.decision}`));
      console.log(chalk.gray(`Action Items: ${result.actionItems.length}`));
      if (result.decision === 'block') {
        process.exit(1);
      }
    } catch (error) {
      spinner.fail('Critique failed');
      console.error(chalk.red(error.message));
      process.exit(1);
    }
  });

program
  .command('audit')
  .description('Run automated technical audit')
  .requiredOption('-p, --project <name>', 'Project name')
  .requiredOption('-u, --url <url>', 'URL to audit')
  .requiredOption('--qa-report <path>', 'Visual QA report path')
  .option('--output <dir>', 'Output directory', 'critique-audit')
  .action(async options => {
    const spinner = ora('Running technical audit...').start();
    try {
      const result = await runAudit({
        project: options.project,
        url: options.url,
        qaReport: options.qaReport,
        outputDir: options.output,
      });
      spinner.succeed('Audit complete');
      console.log(chalk.green(`Report: ${result.reportPath}`));
      console.log(chalk.gray(`Passed: ${result.passed}/${result.total}`));
      if (result.failed > 0) {
        console.log(chalk.red(`Failed: ${result.failed}`));
        process.exit(1);
      }
    } catch (error) {
      spinner.fail('Audit failed');
      console.error(chalk.red(error.message));
      process.exit(1);
    }
  });

program
  .command('score')
  .description('Calculate weighted average from dimension scores')
  .option('--identity <num>', 'Identity & Differentiation (1-10)', '7')
  .option('--hierarchy <num>', 'Visual Hierarchy & Composition (1-10)', '7')
  .option('--typography <num>', 'Typography & Readability (1-10)', '7')
  .option('--imagery <num>', 'Imagery & Asset Quality (1-10)', '7')
  .option('--compliance <num>', 'Component & Token Compliance (1-10)', '7')
  .option('--accessibility <num>', 'Accessibility & Inclusive Design (1-10)', '7')
  .option('--responsive <num>', 'Responsive & Cross-Device (1-10)', '7')
  .action(async options => {
    const scores = {
      identity: parseInt(options.identity),
      hierarchy: parseInt(options.hierarchy),
      typography: parseInt(options.typography),
      imagery: parseInt(options.imagery),
      compliance: parseInt(options.compliance),
      accessibility: parseInt(options.accessibility),
      responsive: parseInt(options.responsive),
    };

    const scoreResult = calculateScore(scores);
    const criticalDefects = checkCriticalDefects(scores, null);
    const decision = determineDecision(scoreResult.weightedAverage, criticalDefects);

    console.log(chalk.bold('\n📊 Design Critique Score Calculation\n'));
    console.log(chalk.gray('Conceptual (weight: 3.5)'));
    console.log(
      `  Identity & Differentiation: ${scores.identity} × 1.0 = ${(scores.identity * 1.0).toFixed(1)}`
    );
    console.log(
      `  Visual Hierarchy:           ${scores.hierarchy} × 1.0 = ${(scores.hierarchy * 1.0).toFixed(1)}`
    );
    console.log(
      `  Typography:                 ${scores.typography} × 1.0 = ${(scores.typography * 1.0).toFixed(1)}`
    );
    console.log(
      `  Imagery:                    ${scores.imagery} × 0.5 = ${(scores.imagery * 0.5).toFixed(1)}`
    );
    console.log(chalk.gray('Technical (weight: 4.5)'));
    console.log(
      `  Token Compliance:           ${scores.compliance} × 1.5 = ${(scores.compliance * 1.5).toFixed(1)}`
    );
    console.log(
      `  Accessibility:              ${scores.accessibility} × 2.0 = ${(scores.accessibility * 2.0).toFixed(1)}`
    );
    console.log(
      `  Responsive:                 ${scores.responsive} × 1.0 = ${(scores.responsive * 1.0).toFixed(1)}`
    );
    console.log(chalk.bold(`\nWeighted Average: ${scoreResult.weightedAverage}/10`));
    console.log(chalk.bold(`Decision: ${decision.toUpperCase()}`));

    if (criticalDefects.length > 0) {
      console.log(chalk.red('\n⚠ Critical Defects:'));
      for (const d of criticalDefects) {
        console.log(chalk.red(`  - ${d}`));
      }
    }
  });

program.parse(process.argv);

if (!process.argv.slice(2).length) {
  program.outputHelp();
}
