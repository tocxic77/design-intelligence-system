#!/usr/bin/env node
/**
 * Design Intelligence Skill CLI
 *
 * Orchestrates the 5-phase design intelligence process
 */

import { Command } from 'commander';
import chalk from 'chalk';

const program = new Command();

program
  .name('design-intelligence')
  .description('Design Intelligence: 5-phase process orchestration')
  .version('1.0.0');

program
  .command('run')
  .description('Run complete 5-phase process')
  .requiredOption('-p, --project <name>', 'Project system name')
  .action(async options => {
    console.log(chalk.cyan('🧠 Design Intelligence: Full Process'));
    console.log(chalk.gray(`Project: ${options.project}`));

    const phases = [
      {
        num: 1,
        name: 'Direction',
        skill: 'art-direction',
        workflow: 'complete-art-direction',
        gate: 'Sign-off + differentiation',
      },
      {
        num: 2,
        name: 'Tokens',
        skill: 'design-system-architect',
        workflow: 'build-all-tokens',
        gate: 'All validations pass',
      },
      {
        num: 3,
        name: 'Components',
        skill: 'ui-ux-design + DSA',
        workflow: 'design-ia-and-flows + build-component-tokens',
        gate: 'Token coverage complete',
      },
      {
        num: 4,
        name: 'Implementation',
        skill: 'laravel-design + image-research',
        workflow:
          'generate-all-components + generate-tailwind-configs + sync-assets + source-assets + optimize-assets',
        gate: '4 validations pass',
      },
      {
        num: 5,
        name: 'Critique',
        skill: 'visual-qa + design-critique-engine',
        workflow: 'full-inspection + run-critique',
        gate: 'Weighted avg ≥ 7.0, no critical defects',
      },
    ];

    console.log(chalk.yellow('\n📋 5-Phase Process:'));
    phases.forEach(p => {
      console.log(`  Phase ${p.num}: ${p.name}`);
      console.log(`    Skill: ${p.skill}`);
      console.log(`    Workflow: ${p.workflow}`);
      console.log(`    Gate: ${p.gate}`);
    });

    console.log(chalk.green('\n✅ Full process loaded.'));
  });

program
  .command('phase')
  .description('Run specific phase')
  .requiredOption('-p, --project <name>', 'Project system name')
  .requiredOption('-n, --number <num>', 'Phase number (1-5)')
  .action(async options => {
    console.log(chalk.cyan(`🧠 Design Intelligence: Phase ${options.number}`));
    console.log(chalk.gray(`Project: ${options.project}`));

    const phaseDetails = {
      1: { name: 'Direction', skill: 'art-direction', workflow: 'complete-art-direction' },
      2: { name: 'Tokens', skill: 'design-system-architect', workflow: 'build-all-tokens' },
      3: { name: 'Components', skill: 'ui-ux-design', workflow: 'design-ia-and-flows' },
      4: {
        name: 'Implementation',
        skill: 'laravel-design-implementation',
        workflow: 'generate-all-components',
      },
      5: { name: 'Critique', skill: 'design-critique-engine', workflow: 'run-critique' },
    };

    const phase = phaseDetails[options.number];
    if (phase) {
      console.log(chalk.yellow(`\n📋 Phase ${options.number}: ${phase.name}`));
      console.log(`  Skill: ${phase.skill}`);
      console.log(`  Workflow: ${phase.workflow}`);
    }

    console.log(chalk.green('\n✅ Phase loaded.'));
  });

program
  .command('critique')
  .description('Run design critique session')
  .requiredOption('-p, --project <name>', 'Project system name')
  .requiredOption('-u, --url <url>', 'Test URL')
  .requiredOption('--qa-report <path>', 'Visual QA report path')
  .action(async options => {
    console.log(chalk.cyan('🎯 Design Intelligence: Critique Session'));
    console.log(chalk.gray(`Project: ${options.project}`));
    console.log(chalk.gray(`URL: ${options.url}`));
    console.log(chalk.gray(`QA Report: ${options.qaReport}`));

    console.log(chalk.yellow('\n📋 7 Dimensions (weights sum to 8.0):'));
    console.log('  Conceptual (3.5): Identity(1.0), Hierarchy(1.0), Typography(1.0), Imagery(0.5)');
    console.log('  Technical (4.5): Compliance(1.5), Accessibility(2.0), Responsive(1.0)');

    console.log(chalk.yellow('\n📋 Decision Thresholds:'));
    console.log('  ≥ 8.0 = PASS');
    console.log('  7.0-7.9 = CONDITIONAL PASS');
    console.log('  < 7.0 = BLOCK');
    console.log('  Any ≤ 3 = BLOCK');

    console.log(chalk.green('\n✅ Critique loaded.'));
  });

program
  .command('status')
  .description('Check phase status')
  .requiredOption('-p, --project <name>', 'Project system name')
  .action(async options => {
    console.log(chalk.cyan('📊 Design Intelligence: Status'));
    console.log(chalk.gray(`Project: ${options.project}`));
    console.log(chalk.green('\n✅ Status check loaded.'));
  });

program.parse(process.argv);

if (!process.argv.slice(2).length) {
  program.outputHelp();
}
