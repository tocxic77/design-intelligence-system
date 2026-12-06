#!/usr/bin/env node
/**
 * Art Direction Skill CLI
 * 
 * Define visual character, neutral ramp, accent, typography, signatures, moments, world, differentiation
 */

import { Command } from 'commander';
import chalk from 'chalk';

const program = new Command();

program
  .name('art-direction')
  .description('Art Direction: Define visual character and identity')
  .version('1.0.0');

program
  .command('run')
  .description('Run complete art direction process (all 8 workflows)')
  .requiredOption('-p, --project <name>', 'Project system name')
  .action(async (options) => {
    console.log(chalk.cyan('🎨 Art Direction: Complete Process'));
    console.log(chalk.gray(`Project: ${options.project}`));
    
    const workflows = [
      '1. Define Character - Archetype, traits, voice, emotional targets',
      '2. Select Neutral Ramp - Graphite, Slate, Zinc, Neutral, Stone',
      '3. Define Accent - Hue, saturation, luminance, harmonics, accessibility',
      '4. Define Typography - Font pairing, fluid scale, readability',
      '5. Define Signature Elements - Corners, shadows, motion, focus',
      '6. Define Moments - Hero, Empty, Error, Success, Data Viz (3-5)',
      '7. Define World - Materials, lighting, atmosphere, composition',
      '8. Validate Differentiation - Blur test, grayscale, competitor matrix'
    ];
    
    console.log(chalk.yellow('\n📋 8 Workflows:'));
    workflows.forEach(w => console.log(`  ${w}`));
    
    console.log(chalk.yellow('\n📋 Outputs:'));
    console.log('  - direction.md (complete art direction)');
    console.log('  - tokens/project.dtcg.json (project token overrides)');
    console.log('  - Image queries for image-research');
    
    console.log(chalk.green('\n✅ Complete art direction loaded.'));
  });

program
  .command('workflow')
  .description('Run single workflow')
  .requiredOption('-p, --project <name>', 'Project system name')
  .requiredOption('-w, --workflow <name>', 'Workflow name (character, neutral, accent, typography, signatures, moments, world, differentiation)')
  .action(async (options) => {
    console.log(chalk.cyan(`🎨 Art Direction: ${options.workflow}`));
    console.log(chalk.gray(`Project: ${options.project}`));
    console.log(chalk.green('\n✅ Workflow loaded.'));
  });

program
  .command('validate')
  .description('Validate differentiation of existing direction')
  .requiredOption('-p, --project <name>', 'Project system name')
  .action(async (options) => {
    console.log(chalk.cyan('🔍 Art Direction: Validate Differentiation'));
    console.log(chalk.gray(`Project: ${options.project}`));
    
    console.log(chalk.yellow('\n📋 Validation Tests:'));
    console.log('  1. Blur Test (20px Gaussian) - Recognizable?');
    console.log('  2. Grayscale Test - Hierarchy + character visible?');
    console.log('  3. Competitor Matrix - ≥3 distinct attributes?');
    console.log('  4. Attribute Mapping - No exact matches?');
    
    console.log(chalk.green('\n✅ Validation loaded.'));
  });

program.parse(process.argv);

if (!process.argv.slice(2).length) {
  program.outputHelp();
}