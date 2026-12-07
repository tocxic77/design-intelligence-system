/**
 * Image Research Toolkit - Main Entry Point
 * Free source search, license verification, optimization pipeline, semantic review
 */

export { searchAssets } from './search.js';
export { optimizeAssets } from './optimize.js';
export { generateAttributions } from './attributions.js';
export { verifyLicenses } from './verify.js';
export { reviewImages, runReviewCLI, CLASSIFICATION, DIMENSIONS } from './review.js';

export const APPROVED_SOURCES = [
  {
    id: 'unsplash',
    name: 'Unsplash',
    license: 'Unsplash License',
    commercial: true,
    attribution: false,
  },
  { id: 'pexels', name: 'Pexels', license: 'Pexels License', commercial: true, attribution: false },
  {
    id: 'pixabay',
    name: 'Pixabay',
    license: 'Pixabay License',
    commercial: true,
    attribution: false,
  },
  {
    id: 'openverse',
    name: 'Openverse',
    license: 'CC0/CC BY/CC BY-SA',
    commercial: true,
    attribution: 'conditional',
  },
  {
    id: 'wikimedia',
    name: 'Wikimedia Commons',
    license: 'CC0/CC BY/CC BY-SA/PD',
    commercial: true,
    attribution: 'conditional',
  },
  {
    id: 'github',
    name: 'GitHub',
    license: 'Per repo (MIT/Apache/CC0)',
    commercial: true,
    attribution: 'conditional',
  },
];

export const LICENSE_MATRIX = {
  approved: ['Unsplash License', 'Pexels License', 'Pixabay License', 'CC0'],
  approvedWithAttribution: ['CC BY', 'CC BY-SA'],
  rejected: ['CC BY-NC', 'CC BY-ND', 'CC BY-NC-SA', 'CC BY-NC-ND', 'GPL', 'Custom'],
};

export const OPTIMIZATION_FORMATS = [
  { id: 'webp', name: 'WebP', quality: 80, extension: 'webp' },
  { id: 'avif', name: 'AVIF', quality: 50, extension: 'avif' },
  { id: 'jpeg', name: 'JPEG', quality: 80, extension: 'jpg' },
];

export const BREAKPOINTS = [640, 1024, 1920, 2560];
