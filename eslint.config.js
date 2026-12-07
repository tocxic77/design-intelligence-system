// ESLint 9 Flat Config - Root Configuration
// Compatible with ESLint 9.x and pnpm workspaces

import js from '@eslint/js';
import json from 'eslint-plugin-json';

export default [
  // Ignore patterns
  {
    ignores: [
      'node_modules/**',
      'dist/**',
      'build/**',
      '*.tsbuildinfo',
      '.pnpm-store/**',
      'pnpm-lock.yaml',
      'coverage/**',
      '.nyc_output/**',
      '*.log',
      'npm-debug.log*',
      'pnpm-debug.log*',
      'TOOLKIT/visual-qa/test-results/**',
      'TOOLKIT/visual-qa/playwright-report/**',
      'TOOLKIT/visual-qa/screenshots/**',
      'TOOLKIT/visual-qa/diffs/**',
      'TOOLKIT/design-tokens/dist/**',
      'TOOLKIT/image-research/cache/**',
      'TOOLKIT/image-research/assets/**',
      'TOOLKIT/laravel-integration/output/**',
      'PROJECT_SYSTEMS/**',
      'logs/**',
      '*.tmp',
      '*.temp',
      '.cache/**',
      '.eslintcache',
      '.prettiercache',
      '.stylelintcache',
      'captures/**',
      '*.png',
      '*.jpg',
      '*.jpeg',
      '*.webp',
      '*.gif',
      'audit-artifacts/**',
      'audit-findings.*',
      'visual-regression-report.*',
      'FASE_C_*',
      'PRE_D1_6_*',
      'D1_6_*',
      '*_CIERRE*.md',
      'DSH_OPERATIONAL_RULES.md',
      '*.mjs',
      '*.cjs',
      // Ignore all non-JS files by default
      '**/*.md',
      '**/*.json',
      '**/*.yaml',
      '**/*.yml',
      '**/*.toml',
      '**/*.lock',
      '**/*.txt',
      '**/*.png',
      '**/*.jpg',
      '**/*.jpeg',
      '**/*.webp',
      '**/*.gif',
      '**/*.svg',
      'eslint.config.js',
    ],
  },

  // Base JavaScript/ESM recommended config
  js.configs.recommended,

  // JSON files - use json plugin
  {
    files: ['**/*.json'],
    plugins: {
      json,
    },
    language: 'json/json',
    rules: {
      'json/no-duplicate-keys': 'error',
      'json/no-trailing-commas': 'error',
      'json/no-comments': 'off',
    },
  },

  // Common rules for all JS/ESM files
  {
    files: ['**/*.js', '**/*.mjs', '**/*.cjs'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        node: true,
        browser: true,
        es2024: true,
        console: true,
        process: true,
        window: true,
        document: true,
        setTimeout: true,
        clearTimeout: true,
        PerformanceObserver: true,
        getComputedStyle: true,
      },
    },
    rules: {
      'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
      'no-console': 'off',
      'prefer-const': 'error',
      'no-var': 'error',
      'object-shorthand': 'error',
      'prefer-arrow-callback': 'error',
      'arrow-spacing': 'error',
      'no-duplicate-imports': 'error',
      'no-useless-rename': 'error',
      'no-undef': 'off',
    },
  },

  // Test files - more lenient
  {
    files: ['**/*.test.js', '**/*.spec.js', 'test/**/*.js'],
    rules: {
      'no-unused-vars': 'off',
      'no-console': 'off',
    },
  },

  // Config files - allow CommonJS
  {
    files: ['*.config.js', '*.config.mjs', '*.config.cjs', 'scripts/*.js'],
    languageOptions: {
      sourceType: 'commonjs',
    },
    rules: {
      'no-unused-vars': 'off',
    },
  },

  // Scripts directory - allow Node.js globals
  {
    files: ['scripts/**/*.js', 'scripts/**/*.mjs'],
    languageOptions: {
      sourceType: 'module',
      globals: {
        node: true,
        console: true,
        process: true,
      },
    },
    rules: {
      'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
      'no-console': 'off',
    },
  },

  // Bin files - CLI tools
  {
    files: ['**/bin/*.js'],
    languageOptions: {
      sourceType: 'module',
      globals: {
        node: true,
        console: true,
        process: true,
      },
    },
    rules: {
      'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
      'no-console': 'off',
    },
  },

  // Playwright test files - browser globals
  {
    files: ['**/*.spec.ts', '**/*.test.ts', 'tests/**/*.ts', 'TOOLKIT/visual-qa/**/*.js'],
    languageOptions: {
      sourceType: 'module',
      globals: {
        node: true,
        browser: true,
        console: true,
        process: true,
        window: true,
        document: true,
        setTimeout: true,
        clearTimeout: true,
        PerformanceObserver: true,
        getComputedStyle: true,
      },
    },
    rules: {
      'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
      'no-console': 'off',
      'no-undef': 'off',
    },
  },
];
