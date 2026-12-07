/**
 * Visual Regression Baseline Module - D1.4
 * Captures, stores, and compares visual baselines for demos
 */

import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';
import { chromium } from 'playwright';
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';
import crypto from 'crypto';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const PROJECTS = ['agro-corporate', 'saas-platform', 'editorial-consulting'];
export const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900, deviceScaleFactor: 1 },
  { name: 'mobile', width: 390, height: 844, deviceScaleFactor: 2 },
];

const BASE_URL = 'http://127.0.0.1:7351/demo';

/**
 * Find project root
 */
async function findProjectRoot() {
  let current = process.cwd();
  while (current !== path.parse(current).root) {
    if (
      (await fs.pathExists(path.join(current, 'PROJECT_SYSTEMS'))) &&
      (await fs.pathExists(path.join(current, 'demo')))
    ) {
      return current;
    }
    current = path.dirname(current);
  }
  return process.cwd();
}

/**
 * Get baseline directory for a project
 */
function getBaselineDir(projectRoot, project) {
  return path.join(projectRoot, 'PROJECT_SYSTEMS', project, 'assets', 'visual-baseline');
}

/**
 * Compute SHA256 hash of file
 */
async function computeHash(filePath) {
  const buffer = await fs.readFile(filePath);
  return crypto.createHash('sha256').update(buffer).digest('hex');
}

/**
 * Get git commit hash (or version)
 */
async function getVersionInfo(projectRoot) {
  try {
    const { execSync } = await import('child_process');
    const commit = execSync('git rev-parse HEAD', { cwd: projectRoot, encoding: 'utf-8' }).trim();
    const shortCommit = execSync('git rev-parse --short HEAD', {
      cwd: projectRoot,
      encoding: 'utf-8',
    }).trim();
    return { commit, shortCommit };
  } catch {
    return { commit: 'unknown', shortCommit: 'unknown' };
  }
}

/**
 * Capture screenshot for a project at a viewport
 */
async function captureBaseline(project, viewport, options = {}) {
  const projectRoot = await findProjectRoot();
  const baselineDir = getBaselineDir(projectRoot, project);
  await fs.ensureDir(baselineDir);

  const versionInfo = await getVersionInfo(projectRoot);
  const timestamp = new Date().toISOString();

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: viewport.deviceScaleFactor,
    // Disable animations for deterministic captures
    reducedMotion: 'reduce',
  });

  const page = await context.newPage();

  try {
    const url = `${BASE_URL}/${project}/`;
    await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 });

    // Wait for fonts to load
    await page.waitForFunction(() => document.fonts.ready.then(() => true));

    // Scroll to trigger lazy-loaded images, then wait for them
    await page.evaluate(async () => {
      const height = document.documentElement.scrollHeight;
      const viewportHeight = window.innerHeight;
      for (let y = 0; y < height; y += viewportHeight / 2) {
        window.scrollTo(0, y);
        await new Promise(r => setTimeout(r, 100));
      }
      window.scrollTo(0, 0);
    });

    // Wait for images to load (including lazy-loaded ones now in view)
    await page
      .waitForFunction(
        () => {
          const images = Array.from(document.images);
          return images.every(img => img.complete);
        },
        { timeout: 30000 }
      )
      .catch(() => {
        // Some images may never load (e.g., missing src), continue anyway
        console.log('  ⚠️ Some images did not complete loading, continuing...');
      });

    // Additional wait for any remaining lazy-loaded content
    await page.waitForTimeout(1000);

    // Scroll to top to ensure consistent position
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);

    // Handle dynamic elements (animations, dates, etc.)
    await handleDynamicElements(page);

    // Capture full page screenshot
    const screenshotPath = path.join(baselineDir, `${project}-${viewport.name}.png`);
    await page.screenshot({
      path: screenshotPath,
      fullPage: true,
      animations: 'disabled',
    });

    // Capture viewport-only screenshot for comparison
    const viewportPath = path.join(baselineDir, `${project}-${viewport.name}-viewport.png`);
    await page.screenshot({
      path: viewportPath,
      fullPage: false,
      animations: 'disabled',
    });

    // Compute hash
    const hash = await computeHash(screenshotPath);
    const viewportHash = await computeHash(viewportPath);

    // Create metadata
    const metadata = {
      project,
      viewport: viewport.name,
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: viewport.deviceScaleFactor,
      capturedAt: timestamp,
      commit: versionInfo.commit,
      shortCommit: versionInfo.shortCommit,
      url,
      fullPageScreenshot: path.basename(screenshotPath),
      viewportScreenshot: path.basename(viewportPath),
      hash,
      viewportHash,
      options: {
        waitForFonts: true,
        waitForImages: true,
        animationsDisabled: true,
        reducedMotion: true,
        scrollToTop: true,
      },
    };

    const metadataPath = path.join(baselineDir, `${project}-${viewport.name}.json`);
    await fs.writeJson(metadataPath, metadata, { spaces: 2 });

    console.log(`  ✅ ${project}/${viewport.name}: ${screenshotPath} (${hash.slice(0, 16)})`);

    await browser.close();
    return { success: true, metadata, screenshotPath, viewportPath };
  } catch (error) {
    await browser.close();
    throw error;
  }
}

/**
 * Handle dynamic elements that cause non-deterministic captures
 */
async function handleDynamicElements(page) {
  // Disable CSS animations and transitions
  await page.addStyleTag({
    content: `
      *, *::before, *::after {
        animation-duration: 0s !important;
        animation-delay: 0s !important;
        transition-duration: 0s !important;
        transition-delay: 0s !important;
        scroll-behavior: auto !important;
      }
    `,
  });

  // Replace dynamic content with placeholders
  await page.evaluate(() => {
    // Replace dates/times
    const dateElements = document.querySelectorAll(
      '[data-dynamic="date"], [data-dynamic="time"], .current-date, .current-time, .timestamp'
    );
    dateElements.forEach(el => {
      el.textContent = 'DYNAMIC_DATE';
      el.setAttribute('data-visual-baseline-masked', 'true');
    });

    // Replace counters
    const counterElements = document.querySelectorAll('[data-dynamic="counter"], .counter, .count');
    counterElements.forEach(el => {
      el.textContent = '000';
      el.setAttribute('data-visual-baseline-masked', 'true');
    });

    // Replace random content
    const randomElements = document.querySelectorAll('[data-dynamic="random"], .random-content');
    randomElements.forEach(el => {
      el.textContent = 'DYNAMIC_CONTENT';
      el.setAttribute('data-visual-baseline-masked', 'true');
    });

    // Pause video/audio
    document.querySelectorAll('video, audio').forEach(media => {
      media.pause();
      media.currentTime = 0;
    });

    // Stop animated GIFs (not fully possible, but we can try)
    document.querySelectorAll('img[src$=".gif"]').forEach(img => {
      img.setAttribute('data-visual-baseline-gif', 'true');
    });
  });
}

/**
 * Compare two screenshots using pixelmatch
 */
async function compareImages(baselinePath, currentPath, diffPath, options = {}) {
  const {
    threshold = 0.1,
    includeAA = true,
    alpha = 0.3,
    aaColor = [255, 255, 0],
    diffColor = [255, 0, 0],
  } = options;

  const baselineBuffer = await fs.readFile(baselinePath);
  const currentBuffer = await fs.readFile(currentPath);

  const baselineImg = PNG.sync.read(baselineBuffer);
  const currentImg = PNG.sync.read(currentBuffer);

  // Ensure same dimensions
  if (baselineImg.width !== currentImg.width || baselineImg.height !== currentImg.height) {
    return {
      success: false,
      error: `Dimension mismatch: baseline ${baselineImg.width}x${baselineImg.height} vs current ${currentImg.width}x${currentImg.height}`,
      diffPixels: -1,
      totalPixels: baselineImg.width * baselineImg.height,
      percentDifferent: -1,
    };
  }

  const diffImg = new PNG({ width: baselineImg.width, height: baselineImg.height });

  const diffPixels = pixelmatch(
    baselineImg.data,
    currentImg.data,
    diffImg.data,
    baselineImg.width,
    baselineImg.height,
    { threshold, includeAA, alpha, aaColor, diffColor }
  );

  const totalPixels = baselineImg.width * baselineImg.height;
  const percentDifferent = (diffPixels / totalPixels) * 100;

  // Save diff image
  await fs.writeFile(diffPath, PNG.sync.write(diffImg));

  return {
    success: true,
    diffPixels,
    totalPixels,
    percentDifferent: parseFloat(percentDifferent.toFixed(4)),
    threshold,
    diffPath,
  };
}

/**
 * Identify affected regions in diff image
 */
async function identifyRegions(diffPath, options = {}) {
  const { minRegionSize = 100, gridSize = 50 } = options;

  const diffBuffer = await fs.readFile(diffPath);
  const diffImg = PNG.sync.read(diffBuffer);

  const width = diffImg.width;
  const height = diffImg.height;
  const regions = [];
  const visited = new Set();

  function getPixelIndex(x, y) {
    return (y * width + x) * 4;
  }

  function isDiffPixel(x, y) {
    if (x < 0 || x >= width || y < 0 || y >= height) return false;
    const idx = getPixelIndex(x, y);
    // pixelmatch uses red (255,0,0) for differences
    return diffImg.data[idx] > 200 && diffImg.data[idx + 1] < 50 && diffImg.data[idx + 2] < 50;
  }

  function floodFill(startX, startY) {
    const queue = [[startX, startY]];
    const pixels = [];
    const key = `${startX},${startY}`;
    visited.add(key);

    let minX = startX,
      maxX = startX,
      minY = startY,
      maxY = startY;

    while (queue.length > 0) {
      const [x, y] = queue.shift();
      pixels.push({ x, y });
      minX = Math.min(minX, x);
      maxX = Math.max(maxX, x);
      minY = Math.min(minY, y);
      maxY = Math.max(maxY, y);

      // Check 4-connected neighbors
      for (const [nx, ny] of [
        [x + 1, y],
        [x - 1, y],
        [x, y + 1],
        [x, y - 1],
      ]) {
        const nkey = `${nx},${ny}`;
        if (!visited.has(nkey) && isDiffPixel(nx, ny)) {
          visited.add(nkey);
          queue.push([nx, ny]);
        }
      }
    }

    return { pixels, bounds: { minX, maxX, minY, maxY } };
  }

  // Scan for diff pixels
  for (let y = 0; y < height; y += gridSize) {
    for (let x = 0; x < width; x += gridSize) {
      if (isDiffPixel(x, y)) {
        const key = `${x},${y}`;
        if (!visited.has(key)) {
          const region = floodFill(x, y);
          const area =
            (region.bounds.maxX - region.bounds.minX + 1) *
            (region.bounds.maxY - region.bounds.minY + 1);
          if (area >= minRegionSize) {
            regions.push({
              bounds: region.bounds,
              area,
              pixelCount: region.pixels.length,
              centerX: Math.round((region.bounds.minX + region.bounds.maxX) / 2),
              centerY: Math.round((region.bounds.minY + region.bounds.maxY) / 2),
            });
          }
        }
      }
    }
  }

  return regions;
}

/**
 * Classify difference type
 */
function classifyDifference(diffResult, regions, baselineMeta, currentMeta) {
  const { percentDifferent, diffPixels, totalPixels } = diffResult;

  if (percentDifferent === 0) {
    return { type: 'no-change', severity: 'none', description: 'No visual differences detected' };
  }

  if (percentDifferent < 0.01) {
    return {
      type: 'negligible',
      severity: 'info',
      description: 'Negligible differences (likely rendering variance)',
    };
  }

  if (percentDifferent < 0.1) {
    return { type: 'minor', severity: 'low', description: 'Minor visual differences detected' };
  }

  if (percentDifferent < 1.0) {
    return {
      type: 'moderate',
      severity: 'medium',
      description: 'Moderate visual differences - review recommended',
    };
  }

  if (percentDifferent < 5.0) {
    return {
      type: 'significant',
      severity: 'high',
      description: 'Significant visual differences - likely regression',
    };
  }

  return {
    type: 'major',
    severity: 'critical',
    description: 'Major visual differences - probable breaking change',
  };
}

/**
 * Run visual regression comparison for a project
 */
async function runVisualRegression(project, options = {}) {
  const projectRoot = await findProjectRoot();
  const baselineDir = getBaselineDir(projectRoot, project);
  const currentDir = path.join(baselineDir, 'current');
  const diffDir = path.join(baselineDir, 'diff');

  await fs.ensureDir(currentDir);
  await fs.ensureDir(diffDir);

  const results = {
    project,
    comparedAt: new Date().toISOString(),
    viewports: {},
  };

  for (const viewport of VIEWPORTS) {
    console.log(`  🔍 Comparing ${project}/${viewport.name}...`);

    const baselinePath = path.join(baselineDir, `${project}-${viewport.name}-viewport.png`);
    const baselineMetaPath = path.join(baselineDir, `${project}-${viewport.name}.json`);

    if (!(await fs.pathExists(baselinePath))) {
      results.viewports[viewport.name] = {
        status: 'no-baseline',
        message: 'Baseline not found - run capture first',
      };
      continue;
    }

    // Capture current
    const currentPath = path.join(currentDir, `${project}-${viewport.name}-viewport.png`);
    const captureResult = await captureCurrentScreenshot(project, viewport, currentPath);

    if (!captureResult.success) {
      results.viewports[viewport.name] = {
        status: 'capture-failed',
        error: captureResult.error,
      };
      continue;
    }

    // Compare
    const diffPath = path.join(diffDir, `${project}-${viewport.name}-diff.png`);
    const diffResult = await compareImages(baselinePath, currentPath, diffPath, {
      threshold: options.threshold || 0.1,
    });

    if (!diffResult.success) {
      results.viewports[viewport.name] = {
        status: 'compare-failed',
        error: diffResult.error,
      };
      continue;
    }

    // Identify regions
    const regions = await identifyRegions(diffPath);

    // Load metadata
    const baselineMeta = await fs.readJson(baselineMetaPath);

    // Classify
    const classification = classifyDifference(diffResult, regions, baselineMeta, {});

    results.viewports[viewport.name] = {
      status: 'compared',
      baseline: path.basename(baselinePath),
      current: path.basename(currentPath),
      diff: path.basename(diffPath),
      diffPixels: diffResult.diffPixels,
      totalPixels: diffResult.totalPixels,
      percentDifferent: diffResult.percentDifferent,
      threshold: diffResult.threshold,
      classification: classification.type,
      severity: classification.severity,
      description: classification.description,
      regions: regions.map(r => ({
        bounds: r.bounds,
        area: r.area,
        pixelCount: r.pixelCount,
        center: { x: r.centerX, y: r.centerY },
      })),
      baselineMeta: {
        capturedAt: baselineMeta.capturedAt,
        commit: baselineMeta.shortCommit,
        hash: baselineMeta.viewportHash,
      },
    };

    console.log(
      `    ${classification.severity.toUpperCase()}: ${diffResult.percentDifferent}% different (${diffResult.diffPixels}/${diffResult.totalPixels} pixels)`
    );
    if (regions.length > 0) {
      console.log(`    Regions: ${regions.length} affected areas`);
    }
  }

  return results;
}

/**
 * Capture current screenshot (without saving as baseline)
 */
async function captureCurrentScreenshot(project, viewport, outputPath) {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: viewport.deviceScaleFactor,
    reducedMotion: 'reduce',
  });

  const page = await context.newPage();

  try {
    const url = `${BASE_URL}/${project}/`;
    await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForFunction(() => document.fonts.ready.then(() => true));

    // Scroll to trigger lazy-loaded images, then wait for them
    await page.evaluate(async () => {
      const height = document.documentElement.scrollHeight;
      const viewportHeight = window.innerHeight;
      for (let y = 0; y < height; y += viewportHeight / 2) {
        window.scrollTo(0, y);
        await new Promise(r => setTimeout(r, 100));
      }
      window.scrollTo(0, 0);
    });

    // Wait for images to load (including lazy-loaded ones now in view)
    await page
      .waitForFunction(
        () => {
          const images = Array.from(document.images);
          return images.every(img => img.complete);
        },
        { timeout: 30000 }
      )
      .catch(() => {
        // Some images may never load (e.g., missing src), continue anyway
        console.log('  ⚠️ Some images did not complete loading, continuing...');
      });

    // Additional wait for any remaining lazy-loaded content
    await page.waitForTimeout(1000);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);
    await handleDynamicElements(page);

    await page.screenshot({
      path: outputPath,
      fullPage: false,
      animations: 'disabled',
    });

    await browser.close();
    return { success: true };
  } catch (error) {
    await browser.close();
    return { success: false, error: error.message };
  }
}

/**
 * Capture all baselines for all projects
 */
export async function captureAllBaselines() {
  const projectRoot = await findProjectRoot();
  console.log(`📸 Capturing Visual Regression Baselines`);
  console.log(`   Project root: ${projectRoot}`);
  console.log(`   Base URL: ${BASE_URL}`);
  console.log('');

  const allResults = {};

  for (const project of PROJECTS) {
    console.log(`📁 ${project}`);
    allResults[project] = {};

    for (const viewport of VIEWPORTS) {
      console.log(`  📱 ${viewport.name} (${viewport.width}x${viewport.height})`);
      try {
        const result = await captureBaseline(project, viewport);
        allResults[project][viewport.name] = result.metadata;
      } catch (error) {
        console.error(`  ❌ Failed: ${error.message}`);
        allResults[project][viewport.name] = { error: error.message };
      }
    }
    console.log('');
  }

  // Save summary
  const summaryPath = path.join(projectRoot, 'visual-baseline-summary.json');
  await fs.writeJson(
    summaryPath,
    {
      capturedAt: new Date().toISOString(),
      projects: allResults,
      viewports: VIEWPORTS.map(v => v.name),
    },
    { spaces: 2 }
  );

  console.log(`\n📄 Summary: ${summaryPath}`);
  return allResults;
}

/**
 * Compare all projects against baselines
 */
export async function compareAllBaselines(options = {}) {
  const projectRoot = await findProjectRoot();
  console.log(`🔍 Running Visual Regression Comparison`);
  console.log(`   Project root: ${projectRoot}`);
  console.log('');

  const allResults = {};

  for (const project of PROJECTS) {
    console.log(`📁 ${project}`);
    const result = await runVisualRegression(project, options);
    allResults[project] = result;
    console.log('');
  }

  // Save comparison report
  const reportPath = path.join(projectRoot, 'visual-regression-report.json');
  await fs.writeJson(
    reportPath,
    {
      comparedAt: new Date().toISOString(),
      projects: allResults,
      threshold: options.threshold || 0.1,
    },
    { spaces: 2 }
  );

  console.log(`\n📄 Report: ${reportPath}`);
  return allResults;
}

/**
 * Generate human-readable markdown report
 */
export async function generateMarkdownReport(report, outputPath) {
  const md = [];
  md.push(`# Visual Regression Baseline Report`);
  md.push(`\n**Generated:** ${new Date(report.comparedAt).toLocaleString()}`);
  md.push(`**Threshold:** ${report.threshold}`);
  md.push(`\n---\n`);

  for (const [project, result] of Object.entries(report.projects)) {
    md.push(`## ${project}\n`);

    for (const [viewport, vpResult] of Object.entries(result.viewports)) {
      const statusIcon =
        {
          compared: '🔍',
          'no-baseline': '⚠️',
          'capture-failed': '❌',
          'compare-failed': '❌',
        }[vpResult.status] || '❓';

      md.push(`### ${statusIcon} ${viewport}\n`);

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

        md.push(`**Status:** ${vpResult.classification} (${severityIcon} ${vpResult.severity})`);
        md.push(
          `**Difference:** ${vpResult.percentDifferent}% (${vpResult.diffPixels}/${vpResult.totalPixels} pixels)`
        );
        md.push(`**Threshold:** ${vpResult.threshold}`);
        md.push(
          `**Baseline:** ${vpResult.baseline} (${vpResult.baselineMeta.capturedAt}, ${vpResult.baselineMeta.commit})`
        );
        md.push(`**Current:** ${vpResult.current}`);
        md.push(`**Diff Image:** ${vpResult.diff}`);
        md.push(`**Description:** ${vpResult.description}`);

        if (vpResult.regions && vpResult.regions.length > 0) {
          md.push(`\n**Affected Regions (${vpResult.regions.length}):**`);
          md.push(`| Region | Bounds | Area | Pixels | Center |`);
          md.push(`|--------|--------|------|--------|--------|`);
          for (const region of vpResult.regions) {
            md.push(
              `| ${region.bounds.minX},${region.bounds.minY}-${region.bounds.maxX},${region.bounds.maxY} | ${region.bounds.minX}-${region.bounds.maxX} x ${region.bounds.minY}-${region.bounds.maxY} | ${region.area} | ${region.pixelCount} | ${region.center.x},${region.center.y} |`
            );
          }
        }
      } else {
        md.push(`**Status:** ${vpResult.status}`);
        md.push(`**Message:** ${vpResult.message || vpResult.error || 'Unknown'}`);
      }

      md.push(`\n---\n`);
    }
  }

  await fs.writeFile(outputPath, md.join('\n'));
  console.log(`📄 Markdown report: ${outputPath}`);
}

export { captureBaseline, runVisualRegression, compareImages, identifyRegions, classifyDifference };
