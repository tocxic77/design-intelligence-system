#!/usr/bin/env node
/**
 * Visual Regression Baseline CLI
 */

import { program } from 'commander';
import { compareAllBaselines, generateMarkdownReport } from '../src/baseline.js';
import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

program
  .name('visual-regression')
  .description('Visual Regression Baseline Toolkit for DIS')
  .version('1.0.0');

program
  .command('capture')
  .description('Capture baseline screenshots for all projects')
  .option('--project <name>', 'Capture specific project only')
  .option('--viewport <name>', 'Capture specific viewport only (desktop|mobile)')
  .action(async options => {
    console.log('📸 Visual Regression Baseline - Capture\n');

    // Use the main capture function with filtering
    const PROJECTS = ['agro-corporate', 'saas-platform', 'editorial-consulting'];
    const VIEWPORTS = [
      { name: 'desktop', width: 1440, height: 900, deviceScaleFactor: 1 },
      { name: 'mobile', width: 390, height: 844, deviceScaleFactor: 2 },
    ];

    // Temporarily override the global constants for filtering
    const originalProjects = PROJECTS;
    const originalViewports = VIEWPORTS;

    const projects = options.project ? [options.project] : PROJECTS;
    const viewports = options.viewport
      ? VIEWPORTS.filter(v => v.name === options.viewport)
      : VIEWPORTS;

    if (projects.some(p => !PROJECTS.includes(p))) {
      console.error(`❌ Invalid project: ${options.project}`);
      process.exit(1);
    }

    if (viewports.length === 0 && options.viewport) {
      console.error(`❌ Invalid viewport: ${options.viewport}`);
      process.exit(1);
    }

    // Import and run with filtering
    const {
      captureBaseline,
      PROJECTS: BASE_PROJECTS,
      VIEWPORTS: BASE_VIEWPORTS,
    } = await import('../src/baseline.js');

    for (const project of projects) {
      console.log(`\n📁 ${project}`);
      for (const viewport of viewports) {
        console.log(`  📱 ${viewport.name} (${viewport.width}x${viewport.height})`);
        try {
          const result = await captureBaseline(project, viewport);
          console.log(`    ✅ Saved: ${result.metadata.fullPageScreenshot}`);
        } catch (error) {
          console.error(`    ❌ Failed: ${error.message}`);
        }
      }
    }

    console.log('\n✅ Baseline capture complete');
  });

program
  .command('compare')
  .description('Compare current screenshots against baselines')
  .option('--project <name>', 'Compare specific project only')
  .option('--viewport <name>', 'Compare specific viewport only (desktop|mobile)')
  .option('--threshold <value>', 'Pixelmatch threshold (0-1)', '0.1')
  .action(async options => {
    console.log('🔍 Visual Regression Baseline - Compare\n');

    const threshold = parseFloat(options.threshold);
    if (isNaN(threshold) || threshold < 0 || threshold > 1) {
      console.error(`❌ Invalid threshold: ${options.threshold}`);
      process.exit(1);
    }

    const allResults = await compareAllBaselines({ threshold });

    // allResults is { [project]: result }
    for (const [project, result] of Object.entries(allResults)) {
      console.log(`\n📁 ${project}`);
      for (const [viewport, vpResult] of Object.entries(result.viewports)) {
        const statusIcon =
          {
            compared: '🔍',
            'no-baseline': '⚠️',
            'capture-failed': '❌',
            'compare-failed': '❌',
          }[vpResult.status] || '❓';

        if (vpResult.status === 'compared') {
          const severityIcon =
            {
              none: '✅',
              info: 'ℹ️',
              low: '🟢',
              medium: '🟡',
              high: '🟠',
              critical: '🔴',
            }[vpResult.severity] || '❓';

          console.log(
            `  ${statusIcon} ${viewport}: ${vpResult.percentDifferent}% ${severityIcon} ${vpResult.severity}`
          );
          if (vpResult.regions && vpResult.regions.length > 0) {
            console.log(`      Regions: ${vpResult.regions.length} affected areas`);
          }
        } else {
          console.log(`  ${statusIcon} ${viewport}: ${vpResult.message || vpResult.error}`);
        }
      }
    }

    console.log('\n✅ Comparison complete');
  });

program
  .command('report')
  .description('Generate markdown report from last comparison')
  .option('--input <path>', 'Input JSON report path', 'visual-regression-report.json')
  .option('--output <path>', 'Output markdown path', 'visual-regression-report.md')
  .action(async options => {
    try {
      const report = await fs.readJson(options.input);
      await generateMarkdownReport(report, options.output);
      console.log(`✅ Report generated: ${options.output}`);
    } catch (error) {
      console.error(`❌ Failed to generate report: ${error.message}`);
      process.exit(1);
    }
  });

program.parse();
