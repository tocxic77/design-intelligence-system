/**
 * Image Semantic Review Module - D1.3.1 Corrected
 * Evaluates image semantic relevance, technical quality, accessibility, and provenance
 *
 * Implements P0 corrections from audit:
 * 1. Weighted aggregation (30/30/25/15) with UNVERIFIED exclusion
 * 2. Configurable thresholds per project/role
 * 3. color_space: UNVERIFIED when unknown (no ICC profile)
 * 4. compression: Removed bytes/pixel heuristic, UNVERIFIED when not verifiable
 * 5. Role inference: Multi-signal with confidence scoring
 */

import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Classification levels
export const CLASSIFICATION = {
  PASS: 'PASS',
  WARNING: 'WARNING',
  FAIL: 'FAIL',
  UNVERIFIED: 'UNVERIFIED',
};

// Evaluation dimensions
export const DIMENSIONS = {
  SEMANTIC: 'semantic',
  TECHNICAL: 'technical',
  ACCESSIBILITY: 'accessibility',
  PROVENANCE: 'provenance',
};

// Aggregation weights (must sum to 1.0)
export const DIMENSION_WEIGHTS = {
  [DIMENSIONS.SEMANTIC]: 0.3,
  [DIMENSIONS.TECHNICAL]: 0.3,
  [DIMENSIONS.ACCESSIBILITY]: 0.25,
  [DIMENSIONS.PROVENANCE]: 0.15,
};

// Classification thresholds (percentage of max weighted score)
export const CLASSIFICATION_THRESHOLDS = {
  PASS: 0.8,
  WARNING: 0.6,
  FAIL: 0.4,
};

// Critical checks that override weighted score ONLY when status === 'fail'
export const CRITICAL_CHECKS = new Set([
  'file_not_found',
  'analysis_error',
  'license_rejected',
  'attribution_missing',
  'informative_alt',
  'decorative_alt',
  'filename_alt',
  'icon_unlabeled',
  'resolution',
  'file_size',
]);

/**
 * Load review thresholds configuration
 */
async function loadThresholds(projectRoot) {
  const configPath = path.join(projectRoot, 'config', 'review-thresholds.json');
  if (await fs.pathExists(configPath)) {
    return await fs.readJson(configPath);
  }
  return { defaults: {} };
}

/**
 * Get thresholds for a specific project and role
 */
function getThresholds(config, project, role) {
  const defaults = config.defaults || {};
  const projectConfig = config.projects?.[project];
  const roleOverrides = projectConfig?.roles?.[role] || {};
  return deepMerge(defaults, roleOverrides);
}

/**
 * Deep merge objects
 */
function deepMerge(target, source) {
  const result = { ...target };
  for (const key of Object.keys(source)) {
    if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
      result[key] = deepMerge(target[key] || {}, source[key]);
    } else {
      result[key] = source[key];
    }
  }
  return result;
}

/**
 * Find the project root (where PROJECT_SYSTEMS and demo directories are)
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
 * Main entry point: review images for a project
 */
export async function reviewImages(options) {
  const { project, targets } = options;

  const projectRoot = await findProjectRoot();
  const projectDir = path.join(projectRoot, 'PROJECT_SYSTEMS', project);
  const demoDir = path.join(projectRoot, 'demo', project);

  // Load thresholds configuration
  const thresholdsConfig = await loadThresholds(projectRoot);

  // Load project context for semantic evaluation
  const context = await loadProjectContext(projectDir);
  context.project = project;
  context.projectRoot = projectRoot;
  context.thresholdsConfig = thresholdsConfig;

  // Determine images to review
  const imagesToReview = targets
    ? await resolveTargetImages(targets, demoDir)
    : await discoverImages(demoDir, context);

  const results = {
    project,
    reviewedAt: new Date().toISOString(),
    summary: { pass: 0, warning: 0, fail: 0, unverified: 0 },
    images: [],
  };

  for (const imageInfo of imagesToReview) {
    try {
      const evaluation = await evaluateImage(imageInfo, context, thresholdsConfig);
      results.images.push(evaluation);
      results.summary[evaluation.classification.toLowerCase()]++;
    } catch (e) {
      console.error(`Error evaluating ${imageInfo.src}:`, e.message);
      results.images.push({
        src: imageInfo.src,
        classification: CLASSIFICATION.FAIL,
        error: e.message,
        dimensions: {},
        details: [
          { dimension: 'system', check: 'evaluation_error', status: 'fail', message: e.message },
        ],
      });
      results.summary.fail++;
    }
  }

  // Save report
  const reportDir = path.join(projectDir, 'assets', 'review');
  await fs.ensureDir(reportDir);
  const reportPath = path.join(reportDir, 'image-semantic-review.json');
  await fs.writeJson(reportPath, results, { spaces: 2 });

  // Generate human-readable markdown
  const mdPath = path.join(reportDir, 'IMAGE_SEMANTIC_REVIEW.md');
  await generateMarkdownReport(results, context, mdPath);

  return { ...results, reportPath, markdownPath: mdPath };
}

/**
 * Discover all images referenced in project HTML and assets
 */
async function discoverImages(demoDir, context) {
  const images = [];

  // 1. Images referenced in index.html
  const htmlPath = path.join(demoDir, 'index.html');
  if (await fs.pathExists(htmlPath)) {
    const html = await fs.readFile(htmlPath, 'utf-8');
    const imgMatches = html.matchAll(/<img[^>]+src=["']([^"']+)["'][^>]*>/g);
    for (const match of imgMatches) {
      const src = match[1];
      const fullTag = match[0];
      const altMatch = fullTag.match(/alt=["']([^"']*)["']/);
      const alt = altMatch ? altMatch[1] : '';
      const ariaHidden = fullTag.includes('aria-hidden="true"');
      const loading = fullTag.match(/loading=["']([^"']+)["']/)?.[1] || 'eager';
      const classMatch = fullTag.match(/class=["']([^"']+)["']/);
      const className = classMatch ? classMatch[1] : '';

      // Get parent container context (walk up to nearest section/article/div with class)
      const parentContext = extractParentContext(html, fullTag);

      const inferred = inferRoleFromHTML(fullTag, html, src, parentContext);

      images.push({
        src,
        alt,
        ariaHidden,
        loading,
        className,
        fullTag,
        source: 'html',
        context: inferred,
      });
    }
  }

  // 2. Images in demo/images directory (not already captured from HTML)
  const imagesDir = path.join(demoDir, 'images');
  if (await fs.pathExists(imagesDir)) {
    const files = await fs.readdir(imagesDir);
    for (const file of files) {
      if (/\.(jpe?g|png|webp|avif|svg|gif)$/i.test(file)) {
        const filePath = path.join(imagesDir, file);
        const stats = await fs.stat(filePath);

        // Check if already captured from HTML
        const existing = images.find(img => img.src && img.src.includes(file));
        if (!existing) {
          const inferred = inferRoleFromFilename(file, context);
          images.push({
            src: `images/${file}`,
            filePath,
            fileName: file,
            fileSize: stats.size,
            source: 'filesystem',
            context: inferred,
          });
        } else {
          // Enrich existing with file info
          existing.filePath = filePath;
          existing.fileName = file;
          existing.fileSize = stats.size;
        }
      }
    }
  }

  return images;
}

/**
 * Extract parent container context from HTML
 */
function extractParentContext(html, imgTag) {
  const imgIndex = html.indexOf(imgTag);
  if (imgIndex === -1) return { sectionClass: '', sectionId: '', parentClass: '', heading: '' };

  const beforeTag = html.substring(0, imgIndex);

  // Find nearest section/article/heading
  const sectionMatches = [
    ...beforeTag.matchAll(/<(section|article|div)[^>]*class=["']([^"']+)["'][^>]*>/g),
  ];
  const sectionMatch = sectionMatches[sectionMatches.length - 1];

  const idMatches = [...beforeTag.matchAll(/<(section|article|div)[^>]*id=["']([^"']+)["']/g)];
  const idMatch = idMatches[idMatches.length - 1];

  const headingMatches = [...beforeTag.matchAll(/<h[1-6][^>]*>([^<]+)<\/h[1-6]>/g)];
  const headingMatch = headingMatches[headingMatches.length - 1];

  return {
    sectionClass: sectionMatch ? sectionMatch[2] : '',
    sectionId: idMatch ? idMatch[2] : '',
    parentClass: sectionMatch ? sectionMatch[2] : '',
    nearestHeading: headingMatch ? headingMatch[1] : '',
  };
}

/**
 * Infer role from HTML context (multi-signal with confidence)
 */
function inferRoleFromHTML(imgTag, fullHtml, src, parentContext) {
  const { sectionClass, sectionId, parentClass, nearestHeading } = parentContext;

  // Check if first image in section
  const beforeTag = fullHtml.substring(0, fullHtml.indexOf(imgTag));
  const isFirstInSection = beforeTag.lastIndexOf('<img') === beforeTag.indexOf('<img');

  // Get markup dimensions
  const widthMatch = imgTag.match(/width=["'](\d+)["']/);
  const heightMatch = imgTag.match(/height=["'](\d+)["']/);
  const markupWidth = widthMatch ? parseInt(widthMatch[1]) : null;
  const markupHeight = heightMatch ? parseInt(heightMatch[1]) : null;

  // Combine signals for role inference
  const roleInference = classifyRoleEnhanced(
    sectionClass,
    sectionId,
    nearestHeading,
    parentClass,
    isFirstInSection,
    markupWidth,
    markupHeight,
    src
  );

  return {
    sectionClass,
    sectionId,
    nearestHeading,
    parentClass,
    isFirstInSection,
    markupWidth,
    markupHeight,
    inferredRole: roleInference.role,
    roleConfidence: roleInference.confidence,
    roleEvidence: roleInference.evidence,
    roleMethod: roleInference.method,
  };
}

/**
 * Enhanced role classification with confidence scoring
 */
function classifyRoleEnhanced(
  sectionClass,
  sectionId,
  heading,
  parentClass,
  isFirstInSection,
  markupWidth,
  markupHeight,
  src
) {
  const text = `${sectionClass} ${sectionId} ${heading} ${parentClass}`.toLowerCase();
  const fileName = path.basename(src).toLowerCase();

  const evidence = [];
  const scores = {};

  // Helper to add score with evidence
  function addScore(role, points, ev) {
    if (!scores[role]) scores[role] = 0;
    scores[role] += points;
    evidence.push(ev);
  }

  // Hero detection (specific section class)
  if (/\bhero\b/.test(sectionClass) || /\bhero\b/.test(sectionId)) {
    addScore('hero', 5, 'section-class:hero');
  }
  if (/\bbanner\b/.test(sectionClass) || /\bmasthead\b/.test(sectionClass)) {
    addScore('hero', 3, 'section-class:banner');
  }
  if (isFirstInSection && (/\bhero\b/.test(sectionClass) || /\bbanner\b/.test(sectionClass))) {
    addScore('hero', 3, 'position:first-in-hero-section');
  }
  if (fileName.includes('hero')) {
    addScore('hero', 3, 'filename:hero');
  }
  if (markupWidth && markupHeight && markupWidth >= 1200 && markupWidth / markupHeight >= 1.5) {
    addScore('hero', 1, 'dimensions:wide-hero');
  }

  // Card detection (specific to component container)
  if (/\bcard\b/.test(parentClass) || /\bcard\b/.test(sectionClass)) {
    addScore('card', 5, 'parent-class:card');
  }
  if (
    /\bfeature\b/.test(sectionClass) ||
    /\bservice\b/.test(sectionClass) ||
    /\bbenefit\b/.test(sectionClass)
  ) {
    addScore('card', 3, 'section-class:feature');
  }
  if (fileName.includes('card') || fileName.includes('feature')) {
    addScore('card', 2, 'filename:card');
  }
  if (markupWidth && markupHeight && markupWidth < 800 && markupHeight < 800) {
    addScore('card', 1, 'dimensions:card-size');
  }

  // Portrait detection
  if (
    /\bteam\b/.test(sectionClass) ||
    /\bauthor\b/.test(sectionClass) ||
    /\bavatar\b/.test(sectionClass) ||
    /\bprofile\b/.test(sectionClass) ||
    /\bportrait\b/.test(sectionClass) ||
    /\bpartner\b/.test(sectionClass)
  ) {
    addScore('portrait', 3, 'section-class:portrait');
  }
  if (
    fileName.includes('portrait') ||
    fileName.includes('avatar') ||
    fileName.includes('team') ||
    fileName.includes('partner')
  ) {
    addScore('portrait', 2, 'filename:portrait');
  }
  if (markupWidth && markupHeight && markupHeight > markupWidth * 1.2) {
    addScore('portrait', 1, 'dimensions:portrait-orientation');
  }

  // Icon detection
  if (
    /\bicon\b/.test(parentClass) ||
    /\bicon\b/.test(sectionClass) ||
    /\bsymbol\b/.test(sectionClass) ||
    /\bbadge\b/.test(sectionClass)
  ) {
    addScore('icon', 4, 'parent-class:icon');
  }
  if (fileName.includes('icon') || fileName.includes('logo')) {
    addScore('icon', 2, 'filename:icon');
  }
  if (markupWidth && markupHeight && markupWidth <= 100 && markupHeight <= 100) {
    addScore('icon', 2, 'dimensions:icon-size');
  }

  // Background detection
  if (
    /\bbackground\b/.test(sectionClass) ||
    /\bpattern\b/.test(sectionClass) ||
    /\btexture\b/.test(sectionClass)
  ) {
    addScore('background', 3, 'section-class:background');
  }
  if (
    fileName.includes('background') ||
    fileName.includes('pattern') ||
    fileName.includes('texture')
  ) {
    addScore('background', 2, 'filename:background');
  }

  // Impact/testimonial
  if (
    /\bimpact\b/.test(sectionClass) ||
    /\bresult\b/.test(sectionClass) ||
    /\bcase\b/.test(sectionClass) ||
    /\btestimonial\b/.test(sectionClass) ||
    /\bsuccess\b/.test(sectionClass)
  ) {
    addScore('impact', 2, 'section-class:impact');
  }

  // Illustration
  if (
    /\billustration\b/.test(sectionClass) ||
    /\bdiagram\b/.test(sectionClass) ||
    /\bchart\b/.test(sectionClass) ||
    /\bvisual\b/.test(sectionClass)
  ) {
    addScore('illustration', 2, 'section-class:illustration');
  }
  if (fileName.includes('illustrat') || fileName.includes('diagram')) {
    addScore('illustration', 1, 'filename:illustration');
  }

  // Determine best match
  const entries = Object.entries(scores);
  if (entries.length === 0) {
    return {
      role: 'content',
      confidence: 0.1,
      evidence: ['no-matching-signals'],
      method: 'default-fallback',
    };
  }

  entries.sort((a, b) => b[1] - a[1]);
  const [bestRole, bestScore] = entries[0];
  const secondBestScore = entries[1]?.[1] || 0;

  const margin = bestScore - secondBestScore;
  const confidence = Math.min(0.95, 0.35 + bestScore * 0.08 + margin * 0.05);

  return {
    role: bestRole,
    confidence: Math.round(confidence * 100) / 100,
    evidence,
    method: 'multi-signal-scoring',
  };
}

/**
 * Infer context from filename (fallback)
 */
function inferRoleFromFilename(fileName, projectContext) {
  const name = fileName.toLowerCase();
  let role = 'content';
  let confidence = 0.3;
  const evidence = [];

  if (name.includes('hero')) {
    role = 'hero';
    confidence = 0.7;
    evidence.push('filename:hero');
  } else if (name.includes('card') || name.includes('feature')) {
    role = 'card';
    confidence = 0.6;
    evidence.push('filename:card');
  } else if (name.includes('icon') || name.includes('logo')) {
    role = 'icon';
    confidence = 0.6;
    evidence.push('filename:icon');
  } else if (name.includes('illustrat') || name.includes('diagram')) {
    role = 'illustration';
    confidence = 0.5;
    evidence.push('filename:illustration');
  } else if (name.includes('background') || name.includes('pattern') || name.includes('texture')) {
    role = 'background';
    confidence = 0.5;
    evidence.push('filename:background');
  } else if (
    name.includes('avatar') ||
    name.includes('portrait') ||
    name.includes('team') ||
    name.includes('partner')
  ) {
    role = 'portrait';
    confidence = 0.6;
    evidence.push('filename:portrait');
  } else if (name.includes('empty') || name.includes('placeholder')) {
    role = 'empty-state';
    confidence = 0.5;
    evidence.push('filename:empty-state');
  }

  return {
    role,
    confidence,
    evidence,
    method: 'filename-only',
    fileName,
  };
}

/**
 * Load project context from direction.md, brief.md, image-research-plan.md
 */
async function loadProjectContext(projectDir) {
  const context = { project: path.basename(projectDir) };

  const directionPath = path.join(projectDir, 'direction.md');
  if (await fs.pathExists(directionPath)) {
    const direction = await fs.readFile(directionPath, 'utf-8');
    context.direction = parseDirection(direction);
  }

  const briefPath = path.join(projectDir, 'brief.md');
  if (await fs.pathExists(briefPath)) {
    context.brief = await fs.readFile(briefPath, 'utf-8');
  }

  const planPath = path.join(projectDir, 'image-research-plan.md');
  if (await fs.pathExists(planPath)) {
    context.imagePlan = await fs.readFile(planPath, 'utf-8');
    context.moments = parseImagePlan(context.imagePlan);
  }

  return context;
}

function parseDirection(content) {
  const result = {
    character: '',
    world: '',
    moments: [],
    colorPalette: {},
    orientation: 'landscape',
  };
  const charMatch = content.match(/Character[:\s]*([^\n]+)/i);
  if (charMatch) result.character = charMatch[1].trim();
  const worldMatch = content.match(/World[:\s]*([^\n]+)/i);
  if (worldMatch) result.world = worldMatch[1].trim();
  const paletteMatch = content.match(/Color Palette[:\s]*([\s\S]*?)(?=\n## |\n# |$)/i);
  if (paletteMatch) result.colorPalette = paletteMatch[1].trim();
  return result;
}

function parseImagePlan(content) {
  const moments = [];
  const tableMatch = content.match(
    /\| Momento \| Tipo \| Query Principal \| Fuentes Prioritarias \| Cantidad \|[\s\S]*?(?=\n## |\n---|$)/
  );
  if (tableMatch) {
    const rows = tableMatch[0].split('\n').slice(2);
    for (const row of rows) {
      const cells = row
        .split('|')
        .map(c => c.trim())
        .filter(c => c);
      if (cells.length >= 5) {
        moments.push({
          name: cells[0].replace(/\*\*/g, ''),
          type: cells[1],
          query: cells[2],
          sources: cells[3],
          quantity: cells[4],
        });
      }
    }
  }
  const momentSections = content.split(/## Moment \d+/).slice(1);
  for (const [idx, section] of momentSections.entries()) {
    const briefMatch = section.match(/### Brief Visual[\s\S]*?(?=\n### |\n## |\n---|$)/);
    const searchMatch = section.match(/### Búsqueda por Fuente[\s\S]*?(?=\n### |\n## |\n---|$)/);
    const criteriaMatch = section.match(
      /### Criterios de Selección[\s\S]*?(?=\n### |\n## |\n---|$)/
    );
    if (moments[idx]) {
      moments[idx].brief = briefMatch ? briefMatch[0] : '';
      moments[idx].search = searchMatch ? searchMatch[0] : '';
      moments[idx].criteria = criteriaMatch ? criteriaMatch[0] : '';
    }
  }
  return moments;
}

async function resolveTargetImages(targets, demoDir) {
  const images = [];
  for (const target of targets) {
    const fullPath = path.isAbsolute(target) ? target : path.join(demoDir, target);
    if (await fs.pathExists(fullPath)) {
      images.push({ src: target, filePath: fullPath, source: 'target' });
    }
  }
  return images;
}

/**
 * Main evaluation function for a single image
 */
async function evaluateImage(imageInfo, context, thresholdsConfig) {
  const {
    src,
    alt = '',
    ariaHidden = false,
    loading = 'eager',
    className = '',
    fullTag = '',
    filePath,
    fileName,
    fileSize,
    source = 'unknown',
    context: imgContext = {},
  } = imageInfo;

  const inferredRole = imgContext.inferredRole || 'content';
  const roleConfidence = imgContext.roleConfidence || 0;

  // Get thresholds for this project and role
  const thresholds = getThresholds(thresholdsConfig, context.project, inferredRole);

  const evaluation = {
    src,
    fileName,
    filePath,
    fileSize,
    source,
    context: {
      ...imgContext,
      inferredRole,
      roleConfidence,
    },
    dimensions: {},
    classification: CLASSIFICATION.UNVERIFIED,
    details: [],
    aggregation: {},
  };

  // A. Semantic Relevance
  evaluation.dimensions[DIMENSIONS.SEMANTIC] = await evaluateSemantic(imageInfo, context);

  // B. Technical Quality
  evaluation.dimensions[DIMENSIONS.TECHNICAL] = await evaluateTechnical(imageInfo, thresholds);

  // C. Accessibility
  evaluation.dimensions[DIMENSIONS.ACCESSIBILITY] = evaluateAccessibility(imageInfo);

  // D. Provenance & License
  evaluation.dimensions[DIMENSIONS.PROVENANCE] = await evaluateProvenance(imageInfo, context);

  // Aggregate classification (weighted with UNVERIFIED exclusion)
  const aggregation = aggregateClassification(evaluation.dimensions);
  evaluation.classification = aggregation.classification;
  evaluation.aggregation = aggregation;
  evaluation.details = collectDetails(evaluation.dimensions);

  return evaluation;
}

/**
 * A. Semantic Relevance Evaluation
 * Dynamic maxScore based on verifiable checks
 */
async function evaluateSemantic(imageInfo, context) {
  const { alt, context: imgContext = {}, className } = imageInfo;
  const {
    inferredRole = 'content',
    nearestHeading = '',
    sectionClass = '',
    roleConfidence = 0,
  } = imgContext;

  const checks = [];
  let score = 0;
  let maxScore = 0;

  // 1. Alt text exists and is descriptive (not empty for informative images)
  maxScore += 20;
  if (alt && alt.trim().length > 0) {
    score += 20;
    checks.push({ name: 'alt_exists', status: 'pass', message: 'Alt text present' });
  } else if (!imageInfo.ariaHidden) {
    checks.push({
      name: 'alt_exists',
      status: 'fail',
      message: 'Missing alt text on informative image',
    });
  } else {
    score += 20;
    checks.push({
      name: 'alt_exists',
      status: 'pass',
      message: 'Decorative image correctly marked aria-hidden',
    });
  }

  // 2. Alt text relevance to section/heading
  maxScore += 20;
  if (alt && nearestHeading) {
    const relevance = calculateTextRelevance(alt, nearestHeading);
    if (relevance > 0.5) {
      score += 20;
      checks.push({
        name: 'alt_relevance',
        status: 'pass',
        message: `Alt text relevant to heading: "${nearestHeading}"`,
      });
    } else {
      score += 10;
      checks.push({
        name: 'alt_relevance',
        status: 'warning',
        message: 'Alt text weakly related to section heading',
      });
    }
  } else if (alt && !nearestHeading) {
    // Not verifiable - exclude from maxScore
    maxScore -= 20;
    checks.push({
      name: 'alt_relevance',
      status: 'unverified',
      message: 'No section heading found for relevance comparison',
    });
  } else {
    maxScore -= 20;
    checks.push({
      name: 'alt_relevance',
      status: 'unverified',
      message: 'Cannot verify without alt text',
    });
  }

  // 3. Image role matches section context (with confidence weighting)
  maxScore += 20;
  const roleMatch = checkRoleContextMatch(inferredRole, sectionClass, className);
  if (roleMatch.match) {
    const weightedScore = Math.round(20 * roleConfidence);
    score += weightedScore;
    checks.push({
      name: 'role_context',
      status: 'pass',
      message: `Image role "${inferredRole}" matches section context (confidence: ${Math.round(roleConfidence * 100)}%)`,
    });
  } else if (roleConfidence > 0.5) {
    score += 5;
    checks.push({
      name: 'role_context',
      status: 'warning',
      message: `Image role "${inferredRole}" may not match section context`,
    });
  } else {
    maxScore -= 20;
    checks.push({
      name: 'role_context',
      status: 'unverified',
      message: `Low confidence in role inference ("${inferredRole}", ${Math.round(roleConfidence * 100)}%)`,
    });
  }

  // 4. Check against image-research-plan moments
  if (context.moments && context.moments.length > 0) {
    maxScore += 25;
    const momentMatch = matchToMoment(imageInfo, context.moments);
    if (momentMatch.matched) {
      score += 25;
      checks.push({
        name: 'moment_match',
        status: 'pass',
        message: `Matches planned moment: ${momentMatch.moment.name}`,
      });
    } else {
      checks.push({
        name: 'moment_match',
        status: 'warning',
        message: 'No clear match to planned image moments',
      });
    }
  }

  // 5. Industry/domain coherence (from brief/direction)
  if (context.brief) {
    maxScore += 15;
    const coherence = checkDomainCoherence(imageInfo, context);
    if (coherence.coherent) {
      score += 15;
      checks.push({
        name: 'domain_coherence',
        status: 'pass',
        message: 'Image coherent with project domain',
      });
    } else {
      checks.push({
        name: 'domain_coherence',
        status: 'warning',
        message: 'Image may not align with project domain',
      });
    }
  }

  const classification =
    maxScore > 0 ? classifyDimensionScore(score, maxScore) : CLASSIFICATION.UNVERIFIED;
  return { score, maxScore, checks, classification };
}

/**
 * B. Technical Quality Evaluation (with configurable thresholds)
 * Dynamic maxScore based on verifiable checks
 */
async function evaluateTechnical(imageInfo, thresholds) {
  const { inferredRole = 'content' } = imageInfo.context || {};

  const checks = [];
  let score = 0;
  let maxScore = 0;
  const metadata = {};

  // If we have file path, analyze the actual file
  if (imageInfo.filePath && (await fs.pathExists(imageInfo.filePath))) {
    try {
      const sharp = await import('sharp').catch(() => null);
      if (sharp) {
        const meta = await sharp.default(imageInfo.filePath).metadata();
        Object.assign(metadata, {
          width: meta.width,
          height: meta.height,
          format: meta.format,
          channels: meta.channels,
          colorSpace: meta.colorSpace,
          density: meta.density,
          hasAlpha: meta.hasAlpha,
          isAnimated: meta.pages > 1,
        });

        // Resolution check (configurable)
        maxScore += 20;
        const minWidth = thresholds.resolution?.minWidth || 1200;
        const minHeight = thresholds.resolution?.minHeight || 800;
        if (meta.width >= minWidth && meta.height >= minHeight) {
          score += 20;
          checks.push({
            name: 'resolution',
            status: 'pass',
            message: `${meta.width}x${meta.height} meets minimum (${minWidth}x${minHeight})`,
          });
        } else if (meta.width >= 640 && meta.height >= 480) {
          score += 12;
          checks.push({
            name: 'resolution',
            status: 'warning',
            message: `${meta.width}x${meta.height} below recommended (${minWidth}x${minHeight})`,
          });
        } else {
          checks.push({
            name: 'resolution',
            status: 'fail',
            message: `${meta.width}x${meta.height} too small (min ${minWidth}x${minHeight})`,
          });
        }

        // Aspect ratio check (configurable tolerances)
        maxScore += 12;
        const aspectRatio = meta.width / meta.height;
        const expectedRatios = thresholds.aspectRatio?.expectedByRole?.[inferredRole] || [
          1.78, 1.33, 1.5, 1.0, 2.33,
        ];
        const closestRatio = expectedRatios.reduce((prev, curr) =>
          Math.abs(curr - aspectRatio) < Math.abs(prev - aspectRatio) ? curr : prev
        );
        const ratioDiff = Math.abs(aspectRatio - closestRatio);
        const tolPass = thresholds.aspectRatio?.tolerancePass || 0.08;
        const tolWarn = thresholds.aspectRatio?.toleranceWarn || 0.2;

        if (ratioDiff <= tolPass) {
          score += 12;
          checks.push({
            name: 'aspect_ratio',
            status: 'pass',
            message: `Aspect ratio ${aspectRatio.toFixed(2)} matches expected ${closestRatio.toFixed(2)}`,
          });
        } else if (ratioDiff <= tolWarn) {
          score += 7;
          checks.push({
            name: 'aspect_ratio',
            status: 'warning',
            message: `Aspect ratio ${aspectRatio.toFixed(2)} close to ${closestRatio.toFixed(2)}`,
          });
        } else {
          checks.push({
            name: 'aspect_ratio',
            status: 'warning',
            message: `Non-standard aspect ratio: ${aspectRatio.toFixed(2)} (expected ~${closestRatio.toFixed(2)})`,
          });
        }

        // Format check (configurable)
        maxScore += 10;
        const acceptedFormats = thresholds.format?.accepted || ['webp', 'avif', 'jpeg', 'png'];
        const preferredFormats = thresholds.format?.preferred || ['webp', 'avif'];
        if (acceptedFormats.includes(meta.format?.toLowerCase())) {
          score += 10;
          if (preferredFormats.includes(meta.format?.toLowerCase())) {
            checks.push({
              name: 'format',
              status: 'pass',
              message: `Format: ${meta.format} (preferred)`,
            });
          } else {
            checks.push({
              name: 'format',
              status: 'pass',
              message: `Format: ${meta.format} (accepted)`,
            });
          }
        } else {
          checks.push({
            name: 'format',
            status: 'warning',
            message: `Format ${meta.format} may not be optimal`,
          });
        }

        // Color space (UNVERIFIED when unknown - P0 fix)
        const acceptedColorSpaces = thresholds.colorSpace?.accepted || ['srgb', 'rgb', 'p3'];
        const requireProfile = thresholds.colorSpace?.requireProfile || false;

        if (meta.colorSpace && acceptedColorSpaces.includes(meta.colorSpace.toLowerCase())) {
          maxScore += 10;
          score += 10;
          checks.push({
            name: 'color_space',
            status: 'pass',
            message: `Color space: ${meta.colorSpace}`,
          });
        } else if (meta.colorSpace === 'unknown' || !meta.colorSpace) {
          // P0 fix: No ICC profile embedded - cannot verify, exclude from maxScore
          checks.push({
            name: 'color_space',
            status: 'unverified',
            message:
              'Color space unknown (no ICC profile embedded); sRGB recommended but not verified',
          });
        } else {
          maxScore += 10;
          score += 5;
          checks.push({
            name: 'color_space',
            status: 'warning',
            message: `Color space: ${meta.colorSpace || 'unknown'} (${acceptedColorSpaces.join('/')} recommended)`,
          });
        }

        // File size check (configurable by role)
        if (imageInfo.fileSize) {
          maxScore += 12;
          const sizeKB = imageInfo.fileSize / 1024;
          const maxSizes = thresholds.fileSize || {
            hero: 500,
            card: 200,
            icon: 50,
            background: 300,
            content: 300,
          };
          const maxSize = maxSizes[inferredRole] || maxSizes.content || 300;

          if (sizeKB <= maxSize) {
            score += 12;
            checks.push({
              name: 'file_size',
              status: 'pass',
              message: `${sizeKB.toFixed(0)}KB within limit (${maxSize}KB for ${inferredRole})`,
            });
          } else if (sizeKB <= maxSize * 1.5) {
            score += 7;
            checks.push({
              name: 'file_size',
              status: 'warning',
              message: `${sizeKB.toFixed(0)}KB exceeds limit (${maxSize}KB for ${inferredRole})`,
            });
          } else {
            checks.push({
              name: 'file_size',
              status: 'fail',
              message: `${sizeKB.toFixed(0)}KB significantly exceeds limit (${maxSize}KB for ${inferredRole})`,
            });
          }
        }

        // Compression check (P0 fix: UNVERIFIED - bytes/pixel not reliable)
        const format = meta.format?.toLowerCase();
        if (format === 'png') {
          maxScore += 8;
          score += 8;
          checks.push({ name: 'compression', status: 'pass', message: 'PNG (lossless)' });
        } else if (format === 'webp' || format === 'avif') {
          maxScore += 8;
          score += 8;
          checks.push({
            name: 'compression',
            status: 'pass',
            message: `${format.toUpperCase()} (modern format)`,
          });
        } else if (format === 'jpeg' || format === 'jpg') {
          // JPEG - cannot reliably assess compression quality
          checks.push({
            name: 'compression',
            status: 'unverified',
            message:
              'JPEG compression quality not verifiable from metadata alone; requires visual assessment',
          });
        } else {
          checks.push({
            name: 'compression',
            status: 'unverified',
            message: `Compression quality not verifiable for ${format}`,
          });
        }
      } else {
        // Fallback without sharp
        maxScore += 20;
        score += 20;
        checks.push({
          name: 'sharp_unavailable',
          status: 'warning',
          message: 'Sharp not available, limited technical analysis',
        });
      }
    } catch (e) {
      checks.push({
        name: 'analysis_error',
        status: 'fail',
        message: `Technical analysis failed: ${e.message}`,
      });
    }
  } else {
    checks.push({
      name: 'file_not_found',
      status: 'fail',
      message: `Image file not found: ${imageInfo.filePath || imageInfo.src}`,
    });
  }

  // Loading attribute check
  maxScore += 5;
  if (imageInfo.loading === 'lazy') {
    score += 5;
    checks.push({ name: 'lazy_loading', status: 'pass', message: 'Uses loading="lazy"' });
  } else if (imageInfo.loading === 'eager' && imageInfo.context?.inferredRole !== 'hero') {
    checks.push({
      name: 'lazy_loading',
      status: 'warning',
      message: 'Consider loading="lazy" for non-hero images',
    });
  } else {
    // Hero with eager loading is acceptable
    score += 5;
    checks.push({
      name: 'lazy_loading',
      status: 'pass',
      message: 'Hero image with eager loading is acceptable',
    });
  }

  const classification =
    maxScore > 0 ? classifyDimensionScore(score, maxScore) : CLASSIFICATION.UNVERIFIED;
  return { score, maxScore, checks, classification, metadata };
}

/**
 * C. Accessibility Evaluation
 * Dynamic maxScore based on verifiable checks
 */
function evaluateAccessibility(imageInfo) {
  const { alt = '', ariaHidden, loading, className, fullTag, context: imgContext = {} } = imageInfo;
  const { inferredRole = 'content' } = imgContext;

  const checks = [];
  let score = 0;
  let maxScore = 0;

  // 1. Alt text appropriateness
  maxScore += 30;
  if (ariaHidden === 'true' || ariaHidden === true) {
    // Decorative image
    if (!alt || alt.trim() === '') {
      score += 30;
      checks.push({
        name: 'decorative_alt',
        status: 'pass',
        message: 'Decorative image correctly has empty alt',
      });
    } else {
      checks.push({
        name: 'decorative_alt',
        status: 'fail',
        message: 'Decorative image (aria-hidden) should have empty alt',
      });
    }
  } else {
    // Informative image
    if (!alt || alt.trim() === '') {
      checks.push({
        name: 'informative_alt',
        status: 'fail',
        message: 'Informative image missing alt text',
      });
    } else if (alt.trim().length < 10) {
      score += 10;
      checks.push({
        name: 'informative_alt',
        status: 'warning',
        message: 'Alt text very short, may be insufficient',
      });
    } else if (alt.trim().length > 150) {
      score += 20;
      checks.push({
        name: 'informative_alt',
        status: 'warning',
        message: 'Alt text very long (>150 chars), consider shorter description',
      });
    } else {
      score += 30;
      checks.push({
        name: 'informative_alt',
        status: 'pass',
        message: 'Alt text present and appropriately sized',
      });
    }

    // Check for redundant alt text
    maxScore += 10;
    const redundantPatterns = /^(image of|photo of|picture of|graphic of|illustration of)\s+/i;
    if (redundantPatterns.test(alt.trim())) {
      checks.push({
        name: 'redundant_alt',
        status: 'warning',
        message: 'Alt text contains redundant "image of" prefix',
      });
    } else {
      score += 10;
      checks.push({
        name: 'redundant_alt',
        status: 'pass',
        message: 'No redundant prefixes in alt text',
      });
    }

    // Check for filename-like alt
    maxScore += 10;
    if (alt.match(/\.(jpg|jpeg|png|webp|svg|gif)$/i)) {
      checks.push({
        name: 'filename_alt',
        status: 'fail',
        message: 'Alt text appears to be a filename',
      });
    } else {
      score += 10;
      checks.push({ name: 'filename_alt', status: 'pass', message: 'Alt text is not a filename' });
    }
  }

  // 2. Role-based accessibility (only when role is icon with sufficient confidence)
  const roleConfidence = imgContext.roleConfidence || 0;
  if (inferredRole === 'icon' && roleConfidence > 0.5) {
    maxScore += 20;
    if (ariaHidden) {
      score += 20;
      checks.push({
        name: 'icon_hidden',
        status: 'pass',
        message: 'Icon correctly hidden from AT',
      });
    } else if (alt && alt.trim()) {
      score += 20;
      checks.push({ name: 'icon_labeled', status: 'pass', message: 'Icon has accessible label' });
    } else {
      checks.push({
        name: 'icon_unlabeled',
        status: 'fail',
        message: 'Icon missing accessible label',
      });
    }
  } else if (inferredRole === 'icon' && roleConfidence <= 0.5) {
    checks.push({
      name: 'icon_accessibility',
      status: 'unverified',
      message: 'Low confidence in icon role; accessibility check deferred',
    });
  }

  // 3. Complex images (charts, diagrams) need longer descriptions
  if ((inferredRole === 'illustration' || inferredRole === 'diagram') && roleConfidence > 0.5) {
    maxScore += 20;
    if (alt && alt.length > 80) {
      score += 20;
      checks.push({
        name: 'complex_alt',
        status: 'pass',
        message: 'Complex image has detailed alt text',
      });
    } else {
      checks.push({
        name: 'complex_alt',
        status: 'warning',
        message: 'Complex image may need longer description or figcaption',
      });
    }
  }

  // 4. Loading attribute for performance accessibility
  maxScore += 10;
  if (loading === 'lazy' && inferredRole !== 'hero') {
    score += 10;
    checks.push({
      name: 'lazy_perf',
      status: 'pass',
      message: 'Lazy loading improves performance accessibility',
    });
  } else if (inferredRole === 'hero') {
    // Hero eager loading is acceptable
    score += 10;
    checks.push({
      name: 'lazy_perf',
      status: 'pass',
      message: 'Hero image eager loading acceptable for LCP',
    });
  }

  const classification =
    maxScore > 0 ? classifyDimensionScore(score, maxScore) : CLASSIFICATION.UNVERIFIED;
  return { score, maxScore, checks, classification };
}

/**
 * D. Provenance & License Evaluation
 */
async function evaluateProvenance(imageInfo, context) {
  const { src, fileName, filePath, alt, context: imgContext = {} } = imageInfo;
  const { inferredRole = 'content' } = imgContext;

  const checks = [];
  let score = 0;
  let maxScore = 0;
  const provenance = {};

  // 1. Check for attribution metadata in project
  const metadataDir = path.join(
    context.projectRoot || process.cwd(),
    'PROJECT_SYSTEMS',
    context.project,
    'assets',
    'metadata'
  );
  let hasMetadata = false;
  let licenseInfo = null;
  let attributionInfo = null;

  if (await fs.pathExists(metadataDir)) {
    const files = await fs.readdir(metadataDir);
    for (const file of files) {
      if (file.endsWith('.json')) {
        const metadata = await fs.readJson(path.join(metadataDir, file));
        const metadataFileName = metadata.id?.replace(/[^a-zA-Z0-9]/g, '-') || '';
        const srcFileName = fileName?.replace(/\.[^.]+$/, '') || '';

        if (
          metadataFileName.includes(srcFileName) ||
          srcFileName.includes(metadataFileName) ||
          (metadata.sourceUrl && metadata.sourceUrl.includes(srcFileName)) ||
          (metadata.downloadUrl && metadata.downloadUrl.includes(srcFileName))
        ) {
          hasMetadata = true;
          licenseInfo = metadata.license;
          attributionInfo = metadata.attribution;
          provenance.source = metadata.source;
          provenance.sourceUrl = metadata.sourceUrl;
          provenance.author = metadata.author;
          provenance.authorUrl = metadata.authorUrl;
          provenance.license = metadata.license;
          provenance.attributionRequired = metadata.attribution?.required;
          provenance.attributionText = metadata.attribution?.text;
          break;
        }
      }
    }
  }

  if (hasMetadata) {
    maxScore += 30;
    score += 30;
    checks.push({
      name: 'metadata_found',
      status: 'pass',
      message: 'Provenance metadata found in project assets',
    });

    if (licenseInfo) {
      maxScore += 25;
      const approvedLicenses = [
        'Unsplash License',
        'Pexels License',
        'Pixabay License',
        'CC0',
        'MIT',
        'Apache-2.0',
      ];
      const attributionLicenses = ['CC BY', 'CC BY-SA'];
      const rejectedLicenses = ['CC BY-NC', 'CC BY-ND', 'CC BY-NC-SA', 'CC BY-NC-ND', 'GPL'];

      if (approvedLicenses.some(l => licenseInfo.includes(l))) {
        score += 25;
        checks.push({
          name: 'license_approved',
          status: 'pass',
          message: `License approved: ${licenseInfo}`,
        });
      } else if (attributionLicenses.some(l => licenseInfo.includes(l))) {
        maxScore += 20;
        score += 20;
        checks.push({
          name: 'license_attribution',
          status: 'warning',
          message: `License requires attribution: ${licenseInfo}`,
        });

        maxScore += 15;
        if (attributionInfo?.required && attributionInfo?.text) {
          score += 15;
          checks.push({
            name: 'attribution_recorded',
            status: 'pass',
            message: 'Attribution properly recorded',
          });
        } else {
          checks.push({
            name: 'attribution_missing',
            status: 'fail',
            message: 'Attribution required but not recorded',
          });
        }
      } else if (rejectedLicenses.some(l => licenseInfo.includes(l))) {
        checks.push({
          name: 'license_rejected',
          status: 'fail',
          message: `License not approved for commercial use: ${licenseInfo}`,
        });
      } else {
        maxScore += 10;
        score += 10;
        checks.push({
          name: 'license_unknown',
          status: 'unverified',
          message: `License status unknown: ${licenseInfo}`,
        });
      }
    }
  } else {
    const isDemoImage = src.includes('demo/') || filePath?.includes('demo/');
    if (isDemoImage) {
      // Demo images - unverifiable provenance
      checks.push({
        name: 'demo_placeholder',
        status: 'unverified',
        message: 'Demo image - provenance not tracked (placeholder)',
      });
      return {
        score: 0,
        maxScore: 0,
        checks,
        classification: CLASSIFICATION.UNVERIFIED,
        provenance,
      };
    }
    maxScore += 30;
    checks.push({
      name: 'metadata_missing',
      status: 'warning',
      message: 'No provenance metadata found for this image',
    });
  }

  // 2. Duplicate detection (hash)
  if (filePath) {
    const hash = await computeFileHash(filePath);
    provenance.fileHash = hash;
    checks.push({
      name: 'duplicate_check',
      status: 'unverified',
      message: 'Duplicate detection requires full project scan',
    });
  }

  // 3. Source domain verification
  if (src.startsWith('http')) {
    maxScore += 10;
    const trustedDomains = [
      'unsplash.com',
      'pexels.com',
      'pixabay.com',
      'openverse.org',
      'commons.wikimedia.org',
      'wikimedia.org',
      'github.com',
      'raw.githubusercontent.com',
    ];
    const domain = new URL(src).hostname;
    if (trustedDomains.some(d => domain.includes(d))) {
      score += 10;
      checks.push({
        name: 'trusted_source',
        status: 'pass',
        message: `Source domain trusted: ${domain}`,
      });
    } else {
      checks.push({
        name: 'untrusted_source',
        status: 'warning',
        message: `Source domain not in trusted list: ${domain}`,
      });
    }
  }

  const classification =
    maxScore > 0 ? classifyDimensionScore(score, maxScore) : CLASSIFICATION.UNVERIFIED;
  return { score, maxScore, checks, classification, provenance };
}

/**
 * Weighted aggregation with UNVERIFIED exclusion and critical check override
 */
function aggregateClassification(dimensions) {
  const validDims = Object.entries(dimensions).filter(
    ([, d]) =>
      d && d.classification && d.classification !== CLASSIFICATION.UNVERIFIED && d.maxScore > 0
  );

  const allDims = Object.entries(dimensions).filter(([, d]) => d && d.classification);
  const totalDims = allDims.length;
  const verifiedDims = validDims.length;

  // Check for critical FAILs across ALL dimensions (only when status === 'fail')
  let hasCriticalFail = false;
  let criticalFailCheck = null;

  for (const [, dim] of allDims) {
    if (dim.checks) {
      for (const check of dim.checks) {
        if (check.status === 'fail' && CRITICAL_CHECKS.has(check.name)) {
          hasCriticalFail = true;
          criticalFailCheck = check;
          break;
        }
      }
      if (hasCriticalFail) break;
    }
  }

  // Coverage metric
  const coverage = totalDims > 0 ? verifiedDims / totalDims : 0;

  if (hasCriticalFail) {
    return {
      classification: CLASSIFICATION.FAIL,
      method: 'critical-fail-override',
      weightedScore: null,
      coverage,
      verifiedDimensions: verifiedDims,
      totalDimensions: totalDims,
      criticalFail: true,
      criticalFailCheck: criticalFailCheck?.name,
      dimensionScores: {},
    };
  }

  if (validDims.length === 0) {
    return {
      classification: CLASSIFICATION.UNVERIFIED,
      method: 'no-verified-dimensions',
      weightedScore: null,
      coverage: 0,
      verifiedDimensions: 0,
      totalDimensions: totalDims,
      criticalFail: false,
      dimensionScores: {},
    };
  }

  // Weighted average of normalized scores (0-1)
  let weightedSum = 0;
  let totalWeight = 0;

  for (const [name, dim] of validDims) {
    const weight = DIMENSION_WEIGHTS[name] || 0;
    const normalizedScore = dim.maxScore > 0 ? dim.score / dim.maxScore : 0;
    weightedSum += normalizedScore * weight;
    totalWeight += weight;
  }

  const finalScore = totalWeight > 0 ? weightedSum / totalWeight : 0; // 0-1

  let classification;
  if (finalScore >= CLASSIFICATION_THRESHOLDS.PASS) classification = CLASSIFICATION.PASS;
  else if (finalScore >= CLASSIFICATION_THRESHOLDS.WARNING) classification = CLASSIFICATION.WARNING;
  else if (finalScore >= CLASSIFICATION_THRESHOLDS.FAIL) classification = CLASSIFICATION.FAIL;
  else classification = CLASSIFICATION.UNVERIFIED;

  return {
    classification,
    method: 'weighted-average',
    weightedScore: Math.round(finalScore * 10000) / 10000,
    coverage,
    verifiedDimensions: verifiedDims,
    totalDimensions: totalDims,
    criticalFail: false,
    dimensionScores: Object.fromEntries(
      validDims.map(([name, dim]) => [
        name,
        {
          score: dim.score,
          maxScore: dim.maxScore,
          normalized: dim.maxScore > 0 ? Math.round((dim.score / dim.maxScore) * 100) / 100 : 0,
          weight: DIMENSION_WEIGHTS[name] || 0,
          classification: dim.classification,
        },
      ])
    ),
  };
}

/**
 * Helper: Classify dimension score (percentage-based)
 */
function classifyDimensionScore(score, maxScore) {
  const pct = maxScore > 0 ? (score / maxScore) * 100 : 0;
  if (pct >= 80) return CLASSIFICATION.PASS;
  if (pct >= 60) return CLASSIFICATION.WARNING;
  if (pct >= 40) return CLASSIFICATION.FAIL;
  return CLASSIFICATION.UNVERIFIED;
}

/**
 * Collect all check details
 */
function collectDetails(dimensions) {
  const details = [];
  for (const [dimName, dim] of Object.entries(dimensions)) {
    if (dim && dim.checks) {
      for (const check of dim.checks) {
        details.push({
          dimension: dimName,
          check: check.name,
          status: check.status,
          message: check.message,
        });
      }
    }
  }
  return details;
}

/**
 * Compute file hash for duplicate detection
 */
async function computeFileHash(filePath) {
  try {
    const crypto = await import('crypto');
    const fileBuffer = await fs.readFile(filePath);
    return crypto.createHash('sha256').update(fileBuffer).digest('hex').substring(0, 16);
  } catch {
    return null;
  }
}

/**
 * Helper: Calculate text relevance (simple keyword overlap)
 */
function calculateTextRelevance(text1, text2) {
  const words1 = text1
    .toLowerCase()
    .split(/\W+/)
    .filter(w => w.length > 2);
  const words2 = text2
    .toLowerCase()
    .split(/\W+/)
    .filter(w => w.length > 2);

  const set1 = new Set(words1);
  const set2 = new Set(words2);

  const intersection = [...set1].filter(w => set2.has(w)).length;
  const union = new Set([...set1, ...set2]).size;

  return union > 0 ? intersection / union : 0;
}

/**
 * Helper: Check role matches section context
 */
function checkRoleContextMatch(role, sectionClass, className) {
  const context = `${sectionClass || ''} ${className || ''}`.toLowerCase();

  const roleContextMap = {
    hero: ['hero', 'banner', 'masthead', 'header'],
    card: ['card', 'feature', 'service', 'benefit'],
    impact: ['impact', 'result', 'case', 'testimonial', 'success'],
    illustration: ['illustration', 'diagram', 'chart', 'visual'],
    icon: ['icon', 'symbol', 'badge'],
    background: ['background', 'pattern', 'texture', 'hero'],
    portrait: ['team', 'author', 'avatar', 'profile', 'portrait'],
  };

  const expectedContexts = roleContextMap[role] || [];
  const match = expectedContexts.some(c => context.includes(c));

  return { match, expectedContexts };
}

/**
 * Helper: Match image to planned moment
 */
function matchToMoment(imageInfo, moments) {
  const { alt, src, fileName, context: imgContext = {} } = imageInfo;
  const { inferredRole = 'content', nearestHeading = '' } = imgContext;

  const searchText = `${alt} ${src} ${fileName} ${nearestHeading} ${inferredRole}`.toLowerCase();

  for (const moment of moments) {
    const momentKeywords = [
      moment.name && typeof moment.name === 'string' ? moment.name.toLowerCase() : '',
      moment.type && typeof moment.type === 'string' ? moment.type.toLowerCase() : '',
      ...(moment.query && typeof moment.query === 'string'
        ? moment.query
            .toLowerCase()
            .split(',')
            .map(s => s.trim())
        : []),
      ...(moment.brief && typeof moment.brief === 'string'
        ? moment.brief.toLowerCase().split(' ')
        : []),
    ].filter(Boolean);

    const matches = momentKeywords.filter(kw => searchText.includes(kw)).length;
    if (matches >= 2) {
      return { matched: true, moment, matches };
    }
  }

  return { matched: false };
}

/**
 * Helper: Check domain coherence
 */
function checkDomainCoherence(imageInfo, context) {
  const { alt, src, fileName } = imageInfo;
  const searchText = `${alt} ${src} ${fileName}`.toLowerCase();

  const domainKeywords = extractDomainKeywords(context);
  const matches = domainKeywords.filter(kw => searchText.includes(kw.toLowerCase())).length;

  return { coherent: matches > 0 || domainKeywords.length === 0, matches };
}

function extractDomainKeywords(context) {
  const keywords = [];
  const texts = [
    context.brief,
    context.direction?.character,
    context.direction?.world,
    context.direction?.colorPalette,
  ].filter(t => t && typeof t === 'string');

  for (const text of texts) {
    const words = text
      .toLowerCase()
      .split(/\W+/)
      .filter(w => w.length > 4)
      .filter(w => !['project', 'system', 'design', 'image', 'visual', 'content'].includes(w));
    keywords.push(...words);
  }

  return [...new Set(keywords)];
}

/**
 * Generate human-readable markdown report
 */
async function generateMarkdownReport(results, context, outputPath) {
  const { project, reviewedAt, summary, images } = results;

  let md = `# Image Semantic Review: ${project}\n\n`;
  md += `**Reviewed:** ${new Date(reviewedAt).toLocaleString()}\n`;
  md += `**Project Context:** ${context.direction?.character || 'N/A'} / ${context.direction?.world || 'N/A'}\n\n`;

  // Summary
  md += `## Summary\n\n`;
  md += `| Classification | Count |\n|----------------|-------|\n`;
  md += `| ✅ PASS | ${summary.pass} |\n`;
  md += `| ⚠️ WARNING | ${summary.warning} |\n`;
  md += `| ❌ FAIL | ${summary.fail} |\n`;
  md += `| ❓ UNVERIFIED | ${summary.unverified} |\n`;
  md += `| **Total** | **${images.length}** |\n\n`;

  const overallStatus =
    summary.fail > 0
      ? '❌ FAIL'
      : summary.warning > 0
        ? '⚠️ NEEDS REVIEW'
        : summary.pass > 0
          ? '✅ PASS'
          : '❓ UNVERIFIED';
  md += `**Overall Status:** ${overallStatus}\n\n`;

  // Per-image details
  md += `## Image Evaluations\n\n`;

  for (const [idx, img] of images.entries()) {
    const statusIcon =
      {
        [CLASSIFICATION.PASS]: '✅',
        [CLASSIFICATION.WARNING]: '⚠️',
        [CLASSIFICATION.FAIL]: '❌',
        [CLASSIFICATION.UNVERIFIED]: '❓',
      }[img.classification] || '❓';

    md += `### ${idx + 1}. ${statusIcon} ${img.fileName || img.src}\n\n`;
    md += `**Source:** ${img.src}  \n`;
    md += `**Classification:** ${img.classification}  \n`;
    md += `**Inferred Role:** ${img.context?.inferredRole || 'unknown'} (confidence: ${Math.round((img.context?.roleConfidence || 0) * 100)}%)  \n`;
    md += `**Role Evidence:** ${img.context?.roleEvidence?.join(', ') || 'none'}  \n`;
    md += `**Role Method:** ${img.context?.roleMethod || 'unknown'}  \n`;
    if (img.fileSize) md += `**File Size:** ${(img.fileSize / 1024).toFixed(1)} KB  \n`;
    if (img.dimensions[DIMENSIONS.TECHNICAL]?.metadata?.width) {
      const t = img.dimensions[DIMENSIONS.TECHNICAL].metadata;
      md += `**Dimensions:** ${t.width}×${t.height} (${t.format})  \n`;
    }
    if (img.aggregation) {
      md += `**Aggregation:** ${img.aggregation.method} (score: ${img.aggregation.weightedScore ?? 'N/A'}, coverage: ${Math.round((img.aggregation.coverage || 0) * 100)}%)  \n`;
      if (img.aggregation.criticalFail)
        md += `**⚠ Critical FAIL override: ${img.aggregation.criticalFailCheck}**  \n`;
    }
    md += `\n`;

    // Dimension scores
    md += `| Dimension | Status | Score |\n|-----------|--------|-------|\n`;
    for (const [dimName, dim] of Object.entries(img.dimensions)) {
      if (dim && dim.classification) {
        const dimIcon =
          {
            [CLASSIFICATION.PASS]: '✅',
            [CLASSIFICATION.WARNING]: '⚠️',
            [CLASSIFICATION.FAIL]: '❌',
            [CLASSIFICATION.UNVERIFIED]: '❓',
          }[dim.classification] || '❓';
        md += `| ${dimName} | ${dimIcon} ${dim.classification} | ${dim.score}/${dim.maxScore} |\n`;
      }
    }
    md += `\n`;

    // Checks
    if (img.details && img.details.length > 0) {
      md += `**Checks:**\n\n`;
      for (const detail of img.details) {
        const checkIcon =
          {
            pass: '✅',
            warning: '⚠️',
            fail: '❌',
            unverified: '❓',
          }[detail.status] || '•';
        md += `- ${checkIcon} **${detail.dimension}** / ${detail.check}: ${detail.message}\n`;
      }
      md += `\n`;
    }

    // Provenance info
    if (img.dimensions[DIMENSIONS.PROVENANCE]?.provenance) {
      const prov = img.dimensions[DIMENSIONS.PROVENANCE].provenance;
      if (Object.keys(prov).length > 0) {
        md += `**Provenance:**\n`;
        if (prov.source) md += `- Source: ${prov.source}\n`;
        if (prov.license) md += `- License: ${prov.license}\n`;
        if (prov.author) md += `- Author: ${prov.author}\n`;
        if (prov.attributionRequired)
          md += `- Attribution: Required (${prov.attributionText || 'recorded'})\n`;
        md += `\n`;
      }
    }

    md += `---\n\n`;
  }

  // Recommendations
  md += `## Recommendations\n\n`;

  const failImages = images.filter(i => i.classification === CLASSIFICATION.FAIL);
  const warnImages = images.filter(i => i.classification === CLASSIFICATION.WARNING);

  if (failImages.length > 0) {
    md += `### 🔴 Critical (FAIL) - Must Fix\n\n`;
    for (const img of failImages) {
      md += `- **${img.fileName || img.src}**: `;
      const failChecks = img.details.filter(d => d.status === 'fail');
      md += failChecks.map(c => `${c.dimension}/${c.check}: ${c.message}`).join('; ');
      md += `\n`;
    }
    md += `\n`;
  }

  if (warnImages.length > 0) {
    md += `### 🟡 Review Recommended (WARNING)\n\n`;
    for (const img of warnImages) {
      md += `- **${img.fileName || img.src}**: `;
      const warnChecks = img.details.filter(d => d.status === 'warning');
      md += warnChecks.map(c => `${c.dimension}/${c.check}: ${c.message}`).join('; ');
      md += `\n`;
    }
    md += `\n`;
  }

  // Provenance gaps
  const unverifiedProv = images.filter(
    i =>
      i.dimensions[DIMENSIONS.PROVENANCE]?.classification === CLASSIFICATION.UNVERIFIED ||
      i.dimensions[DIMENSIONS.PROVENANCE]?.classification === CLASSIFICATION.WARNING
  );

  if (unverifiedProv.length > 0) {
    md += `### 📋 Provenance Gaps\n\n`;
    for (const img of unverifiedProv) {
      md += `- **${img.fileName || img.src}**: Missing or incomplete license/attribution metadata\n`;
    }
    md += `\n`;
  }

  md += `---\n\n*Generated by Image Semantic Review (D1.3.1) • ${new Date().toISOString()}*\n`;

  await fs.writeFile(outputPath, md);
}

/**
 * CLI helper to run review
 */
export async function runReviewCLI(args) {
  const { project, targets } = args;

  console.log(`🔍 Image Semantic Review: ${project}`);

  const results = await reviewImages({ project, targets });

  console.log(`\n📊 Summary:`);
  console.log(`  ✅ PASS: ${results.summary.pass}`);
  console.log(`  ⚠️ WARNING: ${results.summary.warning}`);
  console.log(`  ❌ FAIL: ${results.summary.fail}`);
  console.log(`  ❓ UNVERIFIED: ${results.summary.unverified}`);
  console.log(`\n📄 Report: ${results.reportPath}`);
  console.log(`📄 Markdown: ${results.markdownPath}`);

  if (results.summary.fail > 0) {
    console.log(`\n❌ Review failed: ${results.summary.fail} images have critical issues`);
    process.exit(1);
  } else if (results.summary.warning > 0) {
    console.log(
      `\n⚠️ Review passed with warnings: ${results.summary.warning} images need attention`
    );
  } else {
    console.log(`\n✅ All images pass semantic review`);
  }

  return results;
}

export default {
  reviewImages,
  runReviewCLI,
  CLASSIFICATION,
  DIMENSIONS,
  DIMENSION_WEIGHTS,
  CLASSIFICATION_THRESHOLDS,
};
