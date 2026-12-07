/**
 * Image Research Skill - Programmatic API
 *
 * Free image sourcing, license verification, optimization pipeline, attribution tracking
 */

import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const SKILL_ROOT = join(__dirname, '..');

/**
 * License verification matrix
 */
export const LICENSE_MATRIX = {
  approved: ['Unsplash License', 'Pexels License', 'Pixabay License', 'CC0'],
  approvedWithAttribution: ['CC BY', 'CC BY-SA'],
  rejected: ['CC BY-NC', 'CC BY-ND', 'GPL', 'AGPL', 'Custom (unverified)'],
  requiresAttribution: ['CC BY', 'CC BY-SA'],
  shareAlike: ['CC BY-SA', 'GPL'],
  nonCommercial: ['CC BY-NC'],
  noDerivatives: ['CC BY-ND'],
};

/**
 * Verify license for commercial use
 */
export function verifyLicense(license) {
  const lower = license.toLowerCase();

  if (LICENSE_MATRIX.approved.some(l => lower.includes(l.toLowerCase()))) {
    return { status: 'approved', attributionRequired: false, shareAlike: false };
  }

  if (LICENSE_MATRIX.approvedWithAttribution.some(l => lower.includes(l.toLowerCase()))) {
    const shareAlike = lower.includes('sa') || lower.includes('sharealike');
    return { status: 'approved', attributionRequired: true, shareAlike };
  }

  if (LICENSE_MATRIX.rejected.some(l => lower.includes(l.toLowerCase()))) {
    return { status: 'rejected', reason: `License ${license} not permitted for commercial use` };
  }

  return {
    status: 'manual-review',
    reason: `License ${license} not recognized, manual review required`,
  };
}

/**
 * Calculate relevance score for asset
 */
export function calculateRelevanceScore(criteria) {
  const { relevance, quality, technical, uniqueness, negativeSpace } = criteria;

  // Weighted: relevance 2x, others 1x
  const composite = (relevance * 2 + quality + technical + uniqueness + (negativeSpace || 0)) / 6;

  return Math.round(composite * 10) / 10;
}

/**
 * Generate asset metadata
 */
export function generateAssetMetadata(asset, evaluation, project) {
  return {
    id: asset.id,
    source: asset.source,
    sourceUrl: asset.sourceUrl,
    downloadUrl: asset.downloadUrl,
    license: asset.license,
    licenseUrl: asset.licenseUrl,
    attribution: {
      required: evaluation.attributionRequired || false,
      text: asset.attributionText,
      url: asset.attributionUrl,
    },
    creator: asset.creator,
    technical: {
      width: asset.width,
      height: asset.height,
      format: asset.format,
      sizeBytes: asset.sizeBytes,
      colorSpace: asset.colorSpace || 'sRGB',
    },
    search: {
      query: asset.searchQuery,
      page: asset.searchPage,
      position: asset.searchPosition,
    },
    evaluation: {
      relevanceScore: evaluation.relevance,
      qualityScore: evaluation.quality,
      technicalScore: evaluation.technical,
      uniquenessScore: evaluation.uniqueness,
      compositeScore: evaluation.composite,
      licenseRisk: evaluation.licenseStatus,
      notes: evaluation.notes,
    },
    usage: {
      project,
      moment: asset.moment,
      variant: asset.variant,
      selectedAt: new Date().toISOString(),
    },
  };
}

/**
 * Generate attribution entry
 */
export function generateAttributionEntry(metadata) {
  return `- **${metadata.id}**: ${metadata.attribution.text} (${metadata.attribution.url})`;
}

/**
 * Generate license table row
 */
export function generateLicenseRow(metadata) {
  return `| ${metadata.id} | ${metadata.source} | ${metadata.license} | ✅ | ${metadata.attribution.required ? '✅' : '❌'} | ${metadata.evaluation.shareAlike ? '✅' : '❌'} |`;
}

/**
 * Optimization settings per format
 */
export const OPTIMIZATION_SETTINGS = {
  webp: {
    photographic: { quality: 80, flags: '-mt -sharp_yuv' },
    nearLossless: { quality: 95, flags: '-mt -sharp_yuv -near_lossless 50' },
    lossless: { flags: '-lossless -mt' },
  },
  avif: {
    photographic: { quality: 50, speed: 6, yuv: '420' },
    highQuality: { quality: 60, speed: 4, yuv: '444' },
    lossless: { lossless: true, speed: 8 },
  },
  jpeg: {
    standard: { quality: 80, flags: '-optimize -progressive' },
    high: { quality: 85, flags: '-optimize -progressive' },
  },
  breakpoints: [640, 1024, 1920, 2560],
};

/**
 * Build manifest from optimized assets
 */
export function buildManifest(assets) {
  const manifest = {
    version: '1.0',
    generated: new Date().toISOString(),
    images: {},
  };

  for (const asset of assets) {
    const srcsets = {};
    for (const format of ['webp', 'avif', 'jpeg']) {
      srcsets[format] = OPTIMIZATION_SETTINGS.breakpoints
        .map(w => `/assets/optimized/${asset.id}-${w}.${format} ${w}w`)
        .join(', ');
    }

    manifest.images[asset.id] = {
      webp: srcsets.webp,
      avif: srcsets.avif,
      jpeg: srcsets.jpeg,
      alt: asset.alt,
      license: asset.license,
      attribution: asset.attribution.text,
      attributionUrl: asset.attribution.url,
    };
  }

  return manifest;
}

export default {
  verifyLicense,
  calculateRelevanceScore,
  generateAssetMetadata,
  generateAttributionEntry,
  generateLicenseRow,
  OPTIMIZATION_SETTINGS,
  buildManifest,
};
