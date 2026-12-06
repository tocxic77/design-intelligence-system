#!/usr/bin/env node
/**
 * UI/UX Design Skill CLI
 * 
 * Information architecture, user flows, responsive behavior, micro-interactions
 */

import { Command } from 'commander';
import chalk from 'chalk';

const program = new Command();

program
  .name('ui-ux-design')
  .description('UI/UX Design: IA, flows, responsive behavior, interactions')
  .version('1.0.0');

program
  .command('ia')
  .description('Design information architecture and user flows')
  .requiredOption('-p, --project <name>', 'Project system name')
  .action(async (options) => {
    console.log(chalk.cyan('🗺️  UI/UX Design: Information Architecture & Flows'));
    console.log(chalk.gray(`Project: ${options.project}`));
    
    console.log(chalk.yellow('\n📋 IA & Flows Process:'));
    console.log('  1. Content inventory & audit');
    console.log('  2. Sitemap (hierarchy + navigation)');
    console.log('  3. User flows (primary + edge cases)');
    console.log('  4. Wireflows (wireframes + flow arrows)');
    console.log('  5. State matrix (empty, loading, error, partial, success)');
    
    console.log(chalk.yellow('\n📋 Outputs:'));
    console.log('  - ia-map.md (sitemap + content inventory)');
    console.log('  - user-flows.md (task flows + wireflows)');
    console.log('  - state-matrix.md (all component states)');
    
    console.log(chalk.green('\n✅ IA & Flows loaded.'));
  });

program
  .command('interactions')
  .description('Design micro-interactions and motion behavior')
  .requiredOption('-p, --project <name>', 'Project system name')
  .action(async (options) => {
    console.log(chalk.cyan('⚡ UI/UX Design: Micro-Interactions'));
    console.log(chalk.gray(`Project: ${options.project}`));
    
    console.log(chalk.yellow('\n📋 Interaction Design:'));
    console.log('  1. Interaction inventory per component');
    console.log('  2. Motion spec (duration, easing, properties)');
    console.log('  3. Feedback design (hover, active, focus, loading, success, error)');
    console.log('  4. Accessibility (keyboard, reduced-motion, touch targets)');
    
    console.log(chalk.yellow('\n📋 Motion Tokens:'));
    console.log('  - Instant (0ms): toggles, checkboxes');
    console.log('  - Fast (100ms): button hover, links');
    console.log('  - Normal (200ms): card hover, dropdowns');
    console.log('  - Slow (400ms): modals, page transitions');
    console.log('  - Easing: standard, decelerate, accelerate, spring');
    
    console.log(chalk.green('\n✅ Interactions loaded.'));
  });

program
  .command('responsive')
  .description('Generate responsive behavior specification')
  .requiredOption('-p, --project <name>', 'Project system name')
  .action(async (options) => {
    console.log(chalk.cyan('📱 UI/UX Design: Responsive Behavior'));
    console.log(chalk.gray(`Project: ${options.project}`));
    
    console.log(chalk.yellow('\n📋 Breakpoints:'));
    console.log('  - Mobile: < 640px (1 col, stacked)');
    console.log('  - Tablet: 640-1023px (2 col, sidebar collapsed)');
    console.log('  - Desktop: 1024-1535px (3 col, sidebar expanded)');
    console.log('  - Wide: ≥ 1536px (4 col, max-width container)');
    
    console.log(chalk.yellow('\n📋 Patterns:'));
    console.log('  - Container queries for component-level responsiveness');
    console.log('  - Fluid typography with clamp()');
    console.log('  - Layout adaptation (not just scaling)');
    console.log('  - Touch targets ≥ 44×44px');
    
    console.log(chalk.green('\n✅ Responsive spec loaded.'));
  });

program
  .command('validate')
  .description('Validate flows and interactions')
  .requiredOption('-p, --project <name>', 'Project system name')
  .action(async (options) => {
    console.log(chalk.cyan('✅ UI/UX Design: Validate'));
    console.log(chalk.gray(`Project: ${options.project}`));
    
    console.log(chalk.green('\n✅ Validation loaded.'));
  });

program.parse(process.argv);

if (!process.argv.slice(2).length) {
  program.outputHelp();
}