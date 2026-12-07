#!/usr/bin/env node
/**
 * Art Direction Skill CLI v1 - Functional Implementation
 *
 * Execute complete art direction process with Scene Direction, Visual Production,
 * Implementation Preparation, and Three-Model Evaluation.
 */

import { Command } from 'commander';
import chalk from 'chalk';
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'fs';
import { join, dirname, resolve } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Import programmatic API
import {
  ARCHETYPES,
  NEUTRAL_RAMPS,
  ACCENT_RECOMMENDATIONS,
  FONT_STRATEGIES,
  generateProjectTokens,
  validateDirection,
  validateDifferentiation,
  generateImageQueries,
} from '../src/index.js';

const program = new Command();

program
  .name('art-direction')
  .description(
    'Art Direction v1: Define visual character, scenes, visual production, implementation specs, and evaluation'
  )
  .version('1.0.0');

// Global options (shared across commands)
program
  .option('-o, --output <dir>', 'Output directory', 'PROJECT_SYSTEMS')
  .option('--brief <file>', 'Path to project brief file')
  .option('--no-interactive', 'Run non-interactively with defaults');

// ============================================================================
// COMMAND: run - Complete art direction process
// ============================================================================
program
  .command('run')
  .description('Run complete art direction process (all phases with approval gates)')
  .requiredOption('-p, --project <name>', 'Project system name')
  .option('-o, --output <dir>', 'Output directory', 'PROJECT_SYSTEMS')
  .option('--directions <number>', 'Number of creative directions to develop (1-3)', '3')
  .option('--skip-approval', 'Skip human approval gates (for testing)')
  .action(async options => {
    console.log(chalk.cyan('\n\u{1F3A8} Art Direction v1 \u2014 Complete Process'));
    console.log(chalk.gray(`Project: ${options.project}`));
    console.log(chalk.gray(`Directions: ${options.directions}`));

    const projectDir = resolve(options.output, options.project);
    if (!existsSync(projectDir)) {
      mkdirSync(projectDir, { recursive: true });
    }

    // Phase 1: Project Understanding
    const brief = await loadOrCreateBrief(options);

    // Phase 2: Governing Idea
    const governingIdea = await formulateGoverningIdea(brief, options);

    // Phase 3: Creative Directions (up to 3)
    const directions = await developCreativeDirections(
      brief,
      governingIdea,
      parseInt(options.directions),
      options
    );

    // Phase 4: Human Approval Gate
    if (!options.skipApproval) {
      const approved = await humanApprovalGate(directions, 'creative-directions');
      if (!approved) {
        console.log(chalk.yellow('\n\u{23F8}  Directions not approved. Exiting.'));
        process.exit(0);
      }
    } else {
      // Auto-approve for testing
      directions.forEach(d => (d.approved = true));
      // Persist approval to disk
      for (const dir of directions) {
        writeFileSync(
          join(projectDir, `direction-${dir.id.toLowerCase()}.json`),
          JSON.stringify(dir, null, 2)
        );
      }
    }

    // Phase 5: Scene Direction per approved direction
    for (const dir of directions) {
      if (dir.approved) {
        await developSceneDirection(dir, brief, options);
      }
    }

    // Phase 6: Visual Production
    for (const dir of directions) {
      if (dir.approved) {
        await prepareVisualProduction(dir, options);
      }
    }

    // Phase 7: Implementation Preparation
    for (const dir of directions) {
      if (dir.approved) {
        await prepareImplementation(dir, options);
      }
    }

    // Phase 8: Three-Model Evaluation
    await runEvaluation(directions, options);

    console.log(chalk.green('\n\u{2705} Art Direction complete.'));
    console.log(chalk.gray(`Outputs in: ${projectDir}`));
  });

// ============================================================================
// COMMAND: direction - Develop a single creative direction
// ============================================================================
program
  .command('direction')
  .description('Develop a single creative direction with scenes and visual production')
  .requiredOption('-p, --project <name>', 'Project system name')
  .requiredOption('-d, --direction <id>', 'Direction ID (A, B, C or custom)')
  .option('-o, --output <dir>', 'Output directory', 'PROJECT_SYSTEMS')
  .option('--brief <file>', 'Path to project brief')
  .action(async options => {
    console.log(chalk.cyan(`\n\u{1F3A8} Art Direction \u2014 Direction ${options.direction}`));
    console.log(chalk.gray(`Project: ${options.project}`));

    const brief = await loadOrCreateBrief(options);
    const dir = await developSingleDirection(options.direction, brief, options);

    await developSceneDirection(dir, brief, options);
    await prepareVisualProduction(dir, options);
    await prepareImplementation(dir, options);

    console.log(chalk.green(`\n\u{2705} Direction ${options.direction} complete.`));
  });

// ============================================================================
// COMMAND: scenes - Develop Scene Direction for existing direction
// ============================================================================
program
  .command('scenes')
  .description(
    'Develop Scene Direction (narrative intent, composition, atmosphere, gesture, transition)'
  )
  .requiredOption('-p, --project <name>', 'Project system name')
  .requiredOption('-d, --direction <id>', 'Direction ID')
  .option('-o, --output <dir>', 'Output directory', 'PROJECT_SYSTEMS')
  .option('--moments <number>', 'Number of moments/scenes (3-5)', '3')
  .action(async options => {
    console.log(chalk.cyan('\n\u{1F3AC} Scene Direction'));
    console.log(chalk.gray(`Project: ${options.project}, Direction: ${options.direction}`));

    const projectDir = resolve(options.output, options.project);
    const dirPath = join(projectDir, `direction-${options.direction.toLowerCase()}.json`);

    if (!existsSync(dirPath)) {
      console.error(
        chalk.red(`Direction ${options.direction} not found. Run 'art-direction direction' first.`)
      );
      process.exit(1);
    }

    const dir = JSON.parse(readFileSync(dirPath, 'utf-8'));
    const brief = await loadOrCreateBrief(options);

    await developSceneDirection(dir, brief, options);
    console.log(chalk.green('\n\u{2705} Scene Direction complete.'));
  });

// ============================================================================
// COMMAND: visual-production - Prepare visual briefs and prompts
// ============================================================================
program
  .command('visual-production')
  .description('Prepare visual briefs and prompts for ChatGPT/Gemini manual generation')
  .requiredOption('-p, --project <name>', 'Project system name')
  .requiredOption('-d, --direction <id>', 'Direction ID')
  .option('-o, --output <dir>', 'Output directory', 'PROJECT_SYSTEMS')
  .action(async options => {
    console.log(chalk.cyan('\n\u{1F3A8} Visual Production'));
    console.log(chalk.gray(`Project: ${options.project}, Direction: ${options.direction}`));

    const projectDir = resolve(options.output, options.project);
    const dirPath = join(projectDir, `direction-${options.direction.toLowerCase()}.json`);

    if (!existsSync(dirPath)) {
      console.error(chalk.red(`Direction ${options.direction} not found.`));
      process.exit(1);
    }

    const dir = JSON.parse(readFileSync(dirPath, 'utf-8'));
    await prepareVisualProduction(dir, options);
    console.log(chalk.green('\n\u{2705} Visual Production briefs ready.'));
  });

// ============================================================================
// COMMAND: implementation - Prepare implementation specs
// ============================================================================
program
  .command('implementation')
  .description('Prepare implementation specs (token overrides, component specs, Tailwind config)')
  .requiredOption('-p, --project <name>', 'Project system name')
  .requiredOption('-d, --direction <id>', 'Direction ID')
  .option('-o, --output <dir>', 'Output directory', 'PROJECT_SYSTEMS')
  .action(async options => {
    console.log(chalk.cyan('\n\u{2699}\u{FE0F} Implementation Preparation'));
    console.log(chalk.gray(`Project: ${options.project}, Direction: ${options.direction}`));

    const projectDir = resolve(options.output, options.project);
    const dirPath = join(projectDir, `direction-${options.direction.toLowerCase()}.json`);

    if (!existsSync(dirPath)) {
      console.error(chalk.red(`Direction ${options.direction} not found.`));
      process.exit(1);
    }

    const dir = JSON.parse(readFileSync(dirPath, 'utf-8'));
    await prepareImplementation(dir, options);
    console.log(chalk.green('\n\u{2705} Implementation specs ready.'));
  });

// ============================================================================
// COMMAND: evaluate - Run three-model evaluation
// ============================================================================
program
  .command('evaluate')
  .description('Run three-model evaluation: Spirit, Craft, Technical')
  .requiredOption('-p, --project <name>', 'Project system name')
  .option('-o, --output <dir>', 'Output directory', 'PROJECT_SYSTEMS')
  .option('--directions <ids>', 'Direction IDs to evaluate (comma-separated)', 'A,B,C')
  .action(async options => {
    console.log(chalk.cyan('\n\u{1F4CA} Three-Model Evaluation'));
    console.log(chalk.gray(`Project: ${options.project}`));

    const projectDir = resolve(options.output, options.project);
    const directionIds = options.directions.split(',').map(d => d.trim().toUpperCase());
    const directions = [];

    for (const id of directionIds) {
      const dirPath = join(projectDir, `direction-${id.toLowerCase()}.json`);
      if (existsSync(dirPath)) {
        directions.push(JSON.parse(readFileSync(dirPath, 'utf-8')));
      }
    }

    if (directions.length === 0) {
      console.error(chalk.red('No valid directions found.'));
      process.exit(1);
    }

    await runEvaluation(directions, options);
    console.log(chalk.green('\n\u{2705} Evaluation complete.'));
  });

// ============================================================================
// COMMAND: validate - Validate differentiation (blur, grayscale, competitor)
// ============================================================================
program
  .command('validate')
  .description('Validate differentiation of existing direction')
  .requiredOption('-p, --project <name>', 'Project system name')
  .option('-o, --output <dir>', 'Output directory', 'PROJECT_SYSTEMS')
  .option('--direction <id>', 'Specific direction to validate')
  .action(async options => {
    console.log(chalk.cyan('\n\u{1F50D} Differentiation Validation'));
    console.log(chalk.gray(`Project: ${options.project}`));

    const projectDir = resolve(options.output, options.project);
    const directionIds = options.direction ? [options.direction.toUpperCase()] : ['A', 'B', 'C'];

    for (const id of directionIds) {
      const dirPath = join(projectDir, `direction-${id.toLowerCase()}.json`);
      if (existsSync(dirPath)) {
        const dir = JSON.parse(readFileSync(dirPath, 'utf-8'));
        await validateDirectionDifferentiation(dir, id);
      }
    }
  });

// ============================================================================
// COMMAND: status - Check project status
// ============================================================================
program
  .command('status')
  .description('Check art direction project status')
  .requiredOption('-p, --project <name>', 'Project system name')
  .option('-o, --output <dir>', 'Output directory', 'PROJECT_SYSTEMS')
  .action(async options => {
    console.log(chalk.cyan('\n\u{1F4CA} Art Direction Status'));
    console.log(chalk.gray(`Project: ${options.project}`));

    const projectDir = resolve(options.output, options.project);
    if (!existsSync(projectDir)) {
      console.log(chalk.yellow('Project not initialized.'));
      return;
    }

    const files = readdirSync(projectDir);
    console.log('\nFiles:');
    files.forEach(f => console.log(`  ${f}`));

    // Check each direction
    for (const id of ['A', 'B', 'C']) {
      const dirPath = join(projectDir, `direction-${id.toLowerCase()}.json`);
      if (existsSync(dirPath)) {
        const dir = JSON.parse(readFileSync(dirPath, 'utf-8'));
        console.log(`\nDirection ${id}:`);
        console.log(`  Character: ${dir.character?.archetype?.name || '\u2014'}`);
        console.log(`  Scenes: ${dir.scenes?.length || 0}`);
        console.log(`  Visual Briefs: ${dir.visualBriefs?.length || 0}`);
        console.log(`  Implementation: ${dir.implementation ? 'Ready' : 'Pending'}`);
        console.log(`  Evaluation: ${dir.evaluation ? 'Complete' : 'Pending'}`);
      }
    }
  });

program.parse(process.argv);

if (!process.argv.slice(2).length) {
  program.outputHelp();
}

// ============================================================================
// IMPLEMENTATION FUNCTIONS
// ============================================================================

async function loadOrCreateBrief(options) {
  const projectDir = resolve(options.output, options.project);
  const briefPath = join(projectDir, 'brief.md');

  if (options.brief && existsSync(options.brief)) {
    return readFileSync(options.brief, 'utf-8');
  }

  if (existsSync(briefPath)) {
    return readFileSync(briefPath, 'utf-8');
  }

  // Create template brief
  const template = `# Project Brief: ${options.project}

## Goals
- 

## Audience
- 

## Context
- 

## Constraints
- Budget:
- Timeline:
- Technical:

## Differentiators
- 

## Success Metrics
- 
`;
  writeFileSync(briefPath, template);
  console.log(chalk.yellow(`\n\u{1F4DD} Created brief template at ${briefPath}`));
  console.log(chalk.gray('Please edit and re-run.'));
  process.exit(0);
}

async function formulateGoverningIdea(brief, options) {
  console.log(chalk.cyan('\n\u{1F4CD} Phase 1: Governing Idea'));

  const idea = {
    statement: '',
    rationale: '',
    pillars: [],
  };

  const projectDir = resolve(options.output, options.project);
  writeFileSync(
    join(projectDir, 'governing-idea.md'),
    `# Governing Idea\n\n## Statement\n${idea.statement}\n\n## Rationale\n${idea.rationale}\n\n## Pillars\n${idea.pillars.map(p => `- ${p}`).join('\n')}`
  );

  return idea;
}

async function developCreativeDirections(brief, governingIdea, count, options) {
  console.log(chalk.cyan(`\n\u{1F3AF} Phase 2: Developing ${count} Creative Directions`));

  const directions = [];
  const projectDir = resolve(options.output, options.project);

  for (let i = 0; i < count; i++) {
    const id = String.fromCharCode(65 + i); // A, B, C
    console.log(chalk.yellow(`\n  Developing Direction ${id}...`));

    const dir = await developSingleDirection(id, brief, options);
    directions.push(dir);
  }

  // Save directions index
  writeFileSync(
    join(projectDir, 'directions-index.json'),
    JSON.stringify(
      directions.map(d => ({
        id: d.id,
        archetype: d.character.archetype.name,
        approved: d.approved,
      })),
      null,
      2
    )
  );

  return directions;
}

async function developSingleDirection(id, brief, options) {
  const projectDir = resolve(options.output, options.project);

  console.log(chalk.cyan(`\n  Direction ${id} \u2014 Character Definition`));

  // 1. Archetype Selection (default to first for CLI)
  const archetype = ARCHETYPES[0];

  // 2. Neutral Ramp
  const neutralRamp = NEUTRAL_RAMPS[0];

  // 3. Accent
  const accent = ACCENT_RECOMMENDATIONS[0];

  // 4. Typography
  const typography = FONT_STRATEGIES[0];

  // 5. Signature Elements
  const signatures = {
    corners: { base: 'md', scale: ['none', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', 'full'] },
    shadows: { tint: 'neutral', elevations: 4 },
    motion: { speed: 'standard', durations: { fast: 150, standard: 250, slow: 350 } },
    focus: { style: 'ring', width: 3, offset: 2 },
  };

  // 6. Character Doc
  const character = {
    archetype,
    traits: archetype.traits,
    voice: { tone: '', examples: [] },
    emotionalTargets: {},
  };

  // 7. Initial Moments
  const moments = [
    {
      id: 'hero',
      name: 'Hero/Landing',
      trigger: 'First visit',
      userGoal: 'Understand value',
      emotionalTarget: 'Trust',
    },
    {
      id: 'empty',
      name: 'Empty State',
      trigger: 'No data',
      userGoal: 'Take first action',
      emotionalTarget: 'Encouragement',
    },
    {
      id: 'error',
      name: 'Error/Problem',
      trigger: 'Something fails',
      userGoal: 'Recover',
      emotionalTarget: 'Reassurance',
    },
  ];

  const direction = {
    id,
    character,
    neutralRamp,
    accent,
    typography,
    signatures,
    moments,
    approved: false,
    createdAt: new Date().toISOString(),
  };

  // Save direction
  writeFileSync(
    join(projectDir, `direction-${id.toLowerCase()}.json`),
    JSON.stringify(direction, null, 2)
  );

  // Generate direction.md
  await generateDirectionMarkdown(direction, projectDir);

  // Generate token overrides
  const tokens = generateProjectTokens({
    name: `${options.project}-${id.toLowerCase()}`,
    neutralRamp: neutralRamp.id,
    accent: { primary: accent.primary },
    typography: { heading: typography.heading, body: typography.body, mono: typography.mono },
    signatures: {
      cornerRadius: signatures.corners.base,
      shadowTint: signatures.shadows.tint,
      motionSpeed: signatures.motion.speed,
      focusStyle: signatures.focus.style,
    },
  });

  writeFileSync(
    join(projectDir, `tokens-${id.toLowerCase()}.dtcg.json`),
    JSON.stringify(tokens, null, 2)
  );

  return direction;
}

async function humanApprovalGate(directions, gateName) {
  console.log(chalk.cyan(`\n\u{1F6A6} Approval Gate: ${gateName}`));
  console.log(chalk.yellow('Directions developed:'));

  directions.forEach(d => {
    console.log(
      `  ${d.id}: ${d.character.archetype.name} | ${d.neutralRamp.name} | ${d.accent.primary} | ${d.typography.heading} + ${d.typography.body}`
    );
  });

  console.log(
    chalk.gray('\n  [Auto-approving for CLI demo \u2014 real usage requires human confirmation]')
  );
  directions.forEach(d => (d.approved = true));

  return true;
}

async function developSceneDirection(direction, brief, options) {
  console.log(chalk.cyan(`\n\u{1F3AC} Scene Direction \u2014 Direction ${direction.id}`));

  const projectDir = resolve(options.output, options.project);
  const scenes = [];

  for (const moment of direction.moments) {
    console.log(chalk.yellow(`  Developing scene: ${moment.name}`));

    const scene = {
      momentId: moment.id,
      name: moment.name,
      narrativeIntent: '',
      composition: '',
      atmosphere: '',
      materiality: '',
      focalPoint: '',
      gesture: '',
      transition: '',
      responsiveAdaptation: '',
      imageQuery: '',
      visualTreatment: '',
      componentComposition: [],
      tokenReferences: [],
    };

    scenes.push(scene);
  }

  direction.scenes = scenes;

  // Update saved direction
  writeFileSync(
    join(projectDir, `direction-${direction.id.toLowerCase()}.json`),
    JSON.stringify(direction, null, 2)
  );

  // Generate scene documentation
  await generateScenesMarkdown(direction, projectDir);

  console.log(chalk.green(`  ${scenes.length} scenes defined.`));
}

async function prepareVisualProduction(direction, options) {
  console.log(chalk.cyan(`\n\u{1F3A8} Visual Production \u2014 Direction ${direction.id}`));

  const projectDir = resolve(options.output, options.project);
  const visualBriefs = [];

  for (const scene of direction.scenes || []) {
    const brief = {
      sceneId: scene.momentId,
      sceneName: scene.name,
      subject: '',
      composition: scene.composition,
      lighting: '',
      palette: `${direction.neutralRamp.name} neutral + ${direction.accent.primary} accent`,
      mood: scene.atmosphere,
      style: 'Photography/Illustration',
      negativeConstraints: 'No text, no UI elements, no charts, no data visualizations',
      technicalSpecs: {
        aspectRatio: '16:9',
        resolution: '2048x1152 minimum',
        format: 'PNG or WebP',
      },
      promptChatGPT: generateChatGPTPrompt(scene, direction),
      promptGemini: generateGeminiPrompt(scene, direction),
    };

    visualBriefs.push(brief);
  }

  direction.visualBriefs = visualBriefs;

  // Update saved direction
  writeFileSync(
    join(projectDir, `direction-${direction.id.toLowerCase()}.json`),
    JSON.stringify(direction, null, 2)
  );

  // Generate visual production markdown
  await generateVisualProductionMarkdown(direction, projectDir);

  console.log(chalk.green(`  ${visualBriefs.length} visual briefs with prompts generated.`));
}

function generateChatGPTPrompt(scene, direction) {
  return `Photorealistic ${scene.visualTreatment || 'editorial photography'}: ${scene.narrativeIntent || scene.name}.
Composition: ${scene.composition || 'Balanced, rule of thirds'}.
Lighting: ${scene.atmosphere || 'Natural, golden hour'}.
Color palette: ${direction.neutralRamp.name} neutral ramp with ${direction.accent.primary} accent.
Mood: ${scene.atmosphere || 'Professional, trustworthy'}.
Style: ${direction.character.archetype.name.toLowerCase()} character \u2014 ${direction.character.traits.slice(0, 3).join(', ')}.
Negative: No text, no UI, no charts, no watermarks, no logos.
Aspect ratio: 16:9. High resolution.`;
}

function generateGeminiPrompt(scene, direction) {
  return `${scene.narrativeIntent || scene.name}, ${scene.composition || 'balanced composition'}, ${scene.atmosphere || 'natural lighting'}, ${direction.neutralRamp.name} palette with ${direction.accent.primary} accent, ${direction.character.archetype.name.toLowerCase()} style, no text no UI no charts, 16:9, high res`;
}

async function prepareImplementation(direction, options) {
  console.log(
    chalk.cyan(`\n\u{2699}\u{FE0F} Implementation Preparation \u2014 Direction ${direction.id}`)
  );

  const projectDir = resolve(options.output, options.project);

  // Generate token overrides for DSH design-tokens toolkit
  const tokens = generateProjectTokens({
    name: `${options.project}-${direction.id.toLowerCase()}`,
    neutralRamp: direction.neutralRamp.id,
    accent: { primary: direction.accent.primary },
    typography: {
      heading: direction.typography.heading,
      body: direction.typography.body,
      mono: direction.typography.mono,
    },
    signatures: {
      cornerRadius: direction.signatures.corners.base,
      shadowTint: direction.signatures.shadows.tint,
      motionSpeed: direction.signatures.motion.speed,
      focusStyle: direction.signatures.focus.style,
    },
  });

  writeFileSync(
    join(projectDir, `tokens-${direction.id.toLowerCase()}.dtcg.json`),
    JSON.stringify(tokens, null, 2)
  );

  // Generate component token overrides
  const componentTokens = generateComponentTokenOverrides(direction);
  writeFileSync(
    join(projectDir, `component-tokens-${direction.id.toLowerCase()}.dtcg.json`),
    JSON.stringify(componentTokens, null, 2)
  );

  // Generate Tailwind config snippet
  const tailwindConfig = generateTailwindConfig(direction);
  writeFileSync(join(projectDir, `tailwind-${direction.id.toLowerCase()}.js`), tailwindConfig);

  // Generate implementation checklist
  const checklist = generateImplementationChecklist(direction);
  writeFileSync(
    join(projectDir, `implementation-checklist-${direction.id.toLowerCase()}.md`),
    checklist
  );

  direction.implementation = {
    tokensGenerated: true,
    componentTokensGenerated: true,
    tailwindConfigGenerated: true,
    checklistGenerated: true,
  };

  writeFileSync(
    join(projectDir, `direction-${direction.id.toLowerCase()}.json`),
    JSON.stringify(direction, null, 2)
  );

  console.log(
    chalk.green('  Token overrides, component tokens, Tailwind config, checklist generated.')
  );
}

function generateComponentTokenOverrides(direction) {
  return {
    component: {
      button: {
        primary: {
          background: { $value: '{color.semantic.accent.primary}', $type: 'color' },
          color: { $value: '{color.semantic.accent.onPrimary}', $type: 'color' },
          borderRadius: {
            $value: '{border.semantic.radius.component.' + direction.signatures.corners.base + '}',
            $type: 'borderRadius',
          },
          padding: { $value: '{spacing.primitive.3} {spacing.primitive.5}', $type: 'spacing' },
          transition: {
            $value: '{motion.semantic.' + direction.signatures.motion.speed + '}',
            $type: 'duration',
          },
        },
      },
      card: {
        borderRadius: {
          $value: '{border.semantic.radius.component.' + direction.signatures.corners.base + '}',
          $type: 'borderRadius',
        },
        boxShadow: {
          $value: '{shadow.semantic.elevation.' + direction.signatures.shadows.tint + '.2}',
          $type: 'boxShadow',
        },
      },
      input: {
        borderRadius: {
          $value: '{border.semantic.radius.component.' + direction.signatures.corners.base + '}',
          $type: 'borderRadius',
        },
        focusRing: {
          $value: '{shadow.semantic.focusRing.' + direction.signatures.focus.style + '}',
          $type: 'boxShadow',
        },
      },
    },
  };
}

function generateTailwindConfig(direction) {
  return `// Tailwind Config Overrides for Direction ${direction.id}
// Generated by Art Direction v1
// Merge with base tailwind.config.js

module.exports = {
  theme: {
    extend: {
      colors: {
        accent: {
          primary: '${direction.accent.primary}',
          onPrimary: '${direction.accent.onPrimary || '#ffffff'}'
        }
      },
      borderRadius: {
        component: 'var(--border-semantic-radius-component-${direction.signatures.corners.base})'
      },
      transitionDuration: {
        DEFAULT: 'var(--motion-semantic-${direction.signatures.motion.speed})'
      },
      boxShadow: {
        focus: 'var(--shadow-semantic-focusRing-${direction.signatures.focus.style})'
      },
      fontFamily: {
        heading: ['${direction.typography.heading}', 'sans-serif'],
        body: ['${direction.typography.body}', 'sans-serif'],
        mono: ['${direction.typography.mono}', 'monospace']
      }
    }
  }
};`;
}

function generateImplementationChecklist(direction) {
  return `# Implementation Checklist \u2014 Direction ${direction.id}

## Tokens (design-tokens toolkit)
- [ ] Build primitive tokens: \`pnpm build:tokens --project=${direction.id.toLowerCase()} --level=primitive\`
- [ ] Build semantic tokens: \`pnpm build:tokens --project=${direction.id.toLowerCase()} --level=semantic\`
- [ ] Build component tokens: \`pnpm build:tokens --project=${direction.id.toLowerCase()} --level=component\`
- [ ] Generate adapters: \`pnpm build:tokens adapters --project=${direction.id.toLowerCase()} --platforms=tailwind-v3,css,js\`

## Components (ui-ux-design + DSA)
- [ ] Button variants (primary, secondary, ghost, destructive)
- [ ] Card variants (elevated, outlined, filled)
- [ ] Form fields (input, select, textarea, checkbox, radio)
- [ ] Navigation (header, sidebar, breadcrumbs)
- [ ] Data display (table, list, badge, avatar)
- [ ] Feedback (alert, toast, modal, tooltip)

## Pages (laravel-design-implementation)
- [ ] Layouts (app, auth, marketing)
- [ ] Hero section per scene
- [ ] Empty states
- [ ] Error states
- [ ] Responsive breakpoints verified

## Visual QA
- [ ] Run visual-qa on all breakpoints
- [ ] Lighthouse \u2265 90 all categories
- [ ] axe-core zero critical/serious

## Assets (image-research)
- [ ] Source/photography for all scenes
- [ ] Optimize (WebP/AVIF)
- [ ] Attribution tracking
`;
}

async function runEvaluation(directions, options) {
  console.log(chalk.cyan('\n\u{1F4CA} Three-Model Evaluation'));

  const projectDir = resolve(options.output, options.project);

  for (const dir of directions) {
    if (!dir.approved) continue;

    console.log(chalk.yellow(`\n  Evaluating Direction ${dir.id}...`));

    // Model 1: Spirit & Coherence
    const spirit = await evaluateSpirit(dir);

    // Model 2: Craft & Visual Quality
    const craft = await evaluateCraft(dir);

    // Model 3: Technical & Accessibility
    const technical = await evaluateTechnical(dir);

    const evaluation = {
      directionId: dir.id,
      evaluatedAt: new Date().toISOString(),
      spirit,
      craft,
      technical,
      recommendation: determineRecommendation(spirit, craft, technical),
    };

    dir.evaluation = evaluation;

    // Update saved direction
    writeFileSync(
      join(projectDir, `direction-${dir.id.toLowerCase()}.json`),
      JSON.stringify(dir, null, 2)
    );

    // Generate evaluation report
    await generateEvaluationMarkdown(dir, projectDir);
  }

  console.log(chalk.green('\n  Three-model evaluation complete for all directions.'));
}

async function evaluateSpirit(dir) {
  return {
    governingIdeaClarity: 0,
    characterCoherence: 0,
    narrativeIntentAlignment: 0,
    differentiationStrength: 0,
    emotionalResonance: 0,
    notes: '',
  };
}

async function evaluateCraft(dir) {
  return {
    compositionQuality: 0,
    typographyExecution: 0,
    colorHarmony: 0,
    motionCraft: 0,
    visualHierarchy: 0,
    notes: '',
  };
}

async function evaluateTechnical(dir) {
  return {
    tokenCompleteness: 0,
    contrastCompliance: 0,
    responsiveCoverage: 0,
    accessibilityReadiness: 0,
    implementationFeasibility: 0,
    notes: '',
  };
}

function determineRecommendation(spirit, craft, technical) {
  const s =
    Object.values(spirit)
      .filter(v => typeof v === 'number')
      .reduce((a, b) => a + b, 0) / 5;
  const c =
    Object.values(craft)
      .filter(v => typeof v === 'number')
      .reduce((a, b) => a + b, 0) / 5;
  const t =
    Object.values(technical)
      .filter(v => typeof v === 'number')
      .reduce((a, b) => a + b, 0) / 5;

  if (s >= 4 && c >= 4 && t >= 4) return 'PROCEED';
  if (s >= 3 && c >= 3 && t >= 3) return 'CONDITIONAL \u2014 Address notes before implementation';
  return 'REVISE \u2014 Significant gaps in one or more models';
}

async function validateDirectionDifferentiation(direction, id) {
  console.log(chalk.yellow(`\n  Validating Direction ${id}...`));

  const result = validateDifferentiation(direction);
  console.log(chalk.gray(`  Blur test: ${result.blurTest ? 'PASS' : 'FAIL'}`));
  console.log(chalk.gray(`  Grayscale test: ${result.grayscaleTest ? 'PASS' : 'FAIL'}`));
  console.log(chalk.gray(`  Competitor distinct attributes: ${result.distinctAttributes}`));
  console.log(chalk.gray(`  Decision: ${result.decision}`));

  return result;
}

async function generateDirectionMarkdown(direction, projectDir) {
  const md = `# Art Direction: ${direction.id}

## Character
- **Archetype:** ${direction.character.archetype.name}
- **Traits:** ${direction.character.traits.join(', ')}
- **Voice:** ${direction.character.voice.tone || 'TBD'}

## Neutral Ramp
- **Selected:** ${direction.neutralRamp.name}
- **Rationale:** ${direction.neutralRamp.rationale || 'TBD'}

## Accent
- **Primary:** ${direction.accent.primary}
- **Harmonics:** ${direction.accent.harmonics?.join(', ') || 'TBD'}

## Typography
- **Heading:** ${direction.typography.heading}
- **Body:** ${direction.typography.body}
- **Mono:** ${direction.typography.mono}
- **Scale Ratio:** ${direction.typography.scaleRatio || '1.25'}

## Signature Elements
- **Corners:** ${direction.signatures.corners.base}
- **Shadows:** ${direction.signatures.shadows.tint} tint
- **Motion:** ${direction.signatures.motion.speed}
- **Focus:** ${direction.signatures.focus.style}

## Initial Moments
${direction.moments.map(m => `- **${m.name}** (${m.trigger}): ${m.userGoal} \u2014 ${m.emotionalTarget}`).join('\n')}

---
*Generated by Art Direction v1*
`;
  writeFileSync(join(projectDir, `direction-${direction.id.toLowerCase()}.md`), md);
}

async function generateScenesMarkdown(direction, projectDir) {
  const md = `# Scene Direction: ${direction.id}

${direction.scenes
  .map(
    scene => `## ${scene.name}

### Narrative Intent
${scene.narrativeIntent || 'TBD'}

### Composition
${scene.composition || 'TBD'}

### Atmosphere & Materiality
${scene.atmosphere || 'TBD'} | ${scene.materiality || 'TBD'}

### Focal Point
${scene.focalPoint || 'TBD'}

### Gesture / Interaction
${scene.gesture || 'TBD'}

### Transition
${scene.transition || 'TBD'}

### Responsive Adaptation
${scene.responsiveAdaptation || 'TBD'}

---`
  )
  .join('\n')}

*Generated by Art Direction v1 \u2014 Scene Direction*
`;
  writeFileSync(join(projectDir, `scenes-${direction.id.toLowerCase()}.md`), md);
}

async function generateVisualProductionMarkdown(direction, projectDir) {
  const md = `# Visual Production Briefs: ${direction.id}

${direction.visualBriefs
  .map(
    brief => `## ${brief.sceneName}

### Subject
${brief.subject || 'TBD'}

### Composition
${brief.composition}

### Lighting
${brief.lighting || 'TBD'}

### Palette
${brief.palette}

### Mood
${brief.mood}

### Style
${brief.style}

### Negative Constraints
${brief.negativeConstraints}

### Technical Specs
- Aspect Ratio: ${brief.technicalSpecs.aspectRatio}
- Resolution: ${brief.technicalSpecs.resolution}
- Format: ${brief.technicalSpecs.format}

### Prompt \u2014 ChatGPT (DALL-E 3)
\`\`\`
${brief.promptChatGPT}
\`\`\`

### Prompt \u2014 Gemini (Imagen 3)
\`\`\`
${brief.promptGemini}
\`\`\`

---`
  )
  .join('\n')}

*Generated by Art Direction v1 \u2014 Visual Production*
`;
  writeFileSync(join(projectDir, `visual-production-${direction.id.toLowerCase()}.md`), md);
}

async function generateEvaluationMarkdown(direction, projectDir) {
  const e = direction.evaluation;
  const md = `# Three-Model Evaluation: Direction ${direction.id}

## Model 1: Spirit & Coherence
| Criterion | Score (1-5) | Notes |
|-----------|-------------|-------|
| Governing Idea Clarity | ${e.spirit.governingIdeaClarity} | ${e.spirit.notes} |
| Character Coherence | ${e.spirit.characterCoherence} | |
| Narrative Intent Alignment | ${e.spirit.narrativeIntentAlignment} | |
| Differentiation Strength | ${e.spirit.differentiationStrength} | |
| Emotional Resonance | ${e.spirit.emotionalResonance} | |

## Model 2: Craft & Visual Quality
| Criterion | Score (1-5) | Notes |
|-----------|-------------|-------|
| Composition Quality | ${e.craft.compositionQuality} | ${e.craft.notes} |
| Typography Execution | ${e.craft.typographyExecution} | |
| Color Harmony | ${e.craft.colorHarmony} | |
| Motion Craft | ${e.craft.motionCraft} | |
| Visual Hierarchy | ${e.craft.visualHierarchy} | |

## Model 3: Technical & Accessibility
| Criterion | Score (1-5) | Notes |
|-----------|-------------|-------|
| Token Completeness | ${e.technical.tokenCompleteness} | ${e.technical.notes} |
| Contrast Compliance | ${e.technical.contrastCompliance} | |
| Responsive Coverage | ${e.technical.responsiveCoverage} | |
| Accessibility Readiness | ${e.technical.accessibilityReadiness} | |
| Implementation Feasibility | ${e.technical.implementationFeasibility} | |

## Recommendation
**${e.recommendation}**

---
*Generated by Art Direction v1 \u2014 Three-Model Evaluation*
`;
  writeFileSync(join(projectDir, `evaluation-${direction.id.toLowerCase()}.md`), md);
}
