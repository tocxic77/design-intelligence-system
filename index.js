/**
 * DSH Host bundle entry point for design-intelligence-system.
 *
 * Exposes the capabilities of the design-intelligence-system repository
 * (design-tokens, image-research, laravel-integration, design-critique,
 * visual-qa toolkits and their skills) as DSH tools and commands.
 *
 * Architecture:
 * - Repository original: fuente única de verdad (TOOLKIT/, SKILLS/)
 * - Bundle @local/design-intelligence-system: adaptador DSH
 * - Toolkits originales: módulos ejecutables importados dinámicamente
 *
 * Seguridad:
 * - Todos los argumentos validados con JSON Schema estricto
 * - Rutas de trabajo restringidas a directorios autorizados
 * - Sin ejecución arbitraria de comandos
 * - Separación de operaciones de lectura y escritura
 */

import { runCritique } from './TOOLKIT/design-critique/src/critique.js';
import { validateTokens } from './TOOLKIT/design-tokens/src/validate.js';
import { buildAllTokens } from './TOOLKIT/design-tokens/src/build.js';
import { generateAdapters } from './TOOLKIT/design-tokens/src/adapters.js';
import { runAudit } from './TOOLKIT/design-critique/src/audit.js';
import {
  DIMENSIONS,
  TOTAL_WEIGHT,
  SCORE_LABELS,
  DECISION_THRESHOLDS,
} from './TOOLKIT/design-critique/src/index.js';
import {
  calculateScore,
  determineDecision,
  checkCriticalDefects,
} from './TOOLKIT/design-critique/src/score.js';

export const inject = ['tools'];

const AUTHORIZED_OUTPUT_DIRS = ['critique-results', 'token-output', 'dist', 'output'];

function isSafeProjectName(name) {
  return (
    typeof name === 'string' &&
    name.length > 0 &&
    name.length <= 100 &&
    !name.includes('..') &&
    !name.includes('/') &&
    !name.includes('\\') &&
    !name.includes('\0') &&
    /^[a-zA-Z0-9_-]+$/.test(name)
  );
}

function isSafeOutputDir(dir) {
  if (typeof dir !== 'string' || dir.length === 0) return false;
  const normalized = dir.replace(/\\/g, '/').replace(/\/$/, '');
  return AUTHORIZED_OUTPUT_DIRS.includes(normalized);
}

function jsonOutput(schema) {
  return {
    schema,
    render: (_args, value) => [{ type: 'text', text: JSON.stringify(value, null, 2) }],
  };
}

/**
 * Bundle activation hook. DSH calls this when the bundle is enabled.
 * Registers all DSH tools from the design-intelligence-system toolkits.
 *
 * @param {Context} ctx - DSH Context object with injected services
 * @param {Object} _config - Plugin configuration
 */
export function apply(ctx, _config = {}) {
  const { tools } = ctx;

  // ------------------------------------------------------------------
  // Tool: design-critique__run
  // ------------------------------------------------------------------
  tools.register({
    name: 'design-critique__run',
    description:
      'Ejecuta una sesión crítica de diseño utilizando la rúbrica original ' +
      'de siete dimensiones (identidad, jerarquía, tipografía, imagen, ' +
      'cumplimiento, accesibilidad, responsive). Retorna puntuación ponderada, ' +
      'defectos críticos y decisión (pass/conditional/block).',
    parameters: {
      type: 'object',
      properties: {
        project: {
          type: 'string',
          description: 'Nombre del proyecto a evaluar',
        },
        url: {
          type: 'string',
          description: 'URL de la interfaz a criticar',
        },
        qaReport: {
          type: 'string',
          description: 'Ruta al informe de Visual QA (JSON)',
        },
        outputDir: {
          type: 'string',
          description: 'Directorio de salida para los resultados',
          default: 'critique-results',
        },
        participants: {
          type: 'string',
          description: 'Nombres de participantes separados por comas',
        },
      },
      required: ['project', 'url', 'qaReport', 'outputDir'],
      additionalProperties: false,
    },
    output: jsonOutput({ type: 'object' }),
    execute: async args => {
      if (!isSafeProjectName(args.project)) {
        throw new Error(
          `Nombre de proyecto no válido: "${args.project}". ` +
            'Solo se permiten letras, números, guiones y guiones bajos.'
        );
      }
      if (!isSafeOutputDir(args.outputDir)) {
        throw new Error(
          `Directorio de salida no autorizado: "${args.outputDir}". ` +
            `Directorios permitidos: ${AUTHORIZED_OUTPUT_DIRS.join(', ')}`
        );
      }
      if (!args.url.match(/^https?:\/\/.+/)) {
        throw new Error(`URL no válida: "${args.url}"`);
      }

      const participants = args.participants
        ? args.participants
            .split(',')
            .map(s => s.trim())
            .filter(Boolean)
        : [];

      return await runCritique({
        project: args.project,
        url: args.url,
        qaReport: args.qaReport,
        outputDir: args.outputDir,
        participants,
      });
    },
  });

  // ------------------------------------------------------------------
  // Tool: design-critique__audit
  // ------------------------------------------------------------------
  tools.register({
    name: 'design-critique__audit',
    description:
      'Ejecuta una auditoría técnica automatizada con 5 verificaciones: ' +
      'cumplimiento de tokens, accesibilidad, responsive, API de componentes ' +
      'y rendimiento.',
    parameters: {
      type: 'object',
      properties: {
        project: {
          type: 'string',
          description: 'Nombre del proyecto a auditar',
        },
        url: {
          type: 'string',
          description: 'URL de la interfaz a auditar',
        },
        qaReport: {
          type: 'string',
          description: 'Ruta al informe de Visual QA (JSON)',
        },
        outputDir: {
          type: 'string',
          description: 'Directorio de salida para el informe',
          default: 'critique-results',
        },
      },
      required: ['project', 'url', 'qaReport', 'outputDir'],
      additionalProperties: false,
    },
    output: jsonOutput({ type: 'object' }),
    execute: async args => {
      if (!isSafeProjectName(args.project)) {
        throw new Error(
          `Nombre de proyecto no válido: "${args.project}". ` +
            'Solo se permiten letras, números, guiones y guiones bajos.'
        );
      }
      if (!isSafeOutputDir(args.outputDir)) {
        throw new Error(
          `Directorio de salida no autorizado: "${args.outputDir}". ` +
            `Directorios permitidos: ${AUTHORIZED_OUTPUT_DIRS.join(', ')}`
        );
      }
      if (!args.url.match(/^https?:\/\/.+/)) {
        throw new Error(`URL no válida: "${args.url}"`);
      }

      return await runAudit({
        project: args.project,
        url: args.url,
        qaReport: args.qaReport,
        outputDir: args.outputDir,
      });
    },
  });

  // ------------------------------------------------------------------
  // Tool: design-critique__dimensions (solo lectura)
  // ------------------------------------------------------------------
  tools.register({
    name: 'design-critique__dimensions',
    description:
      'Retorna la definición de las 7 dimensiones de la rúbrica de crítica ' +
      'de diseño con sus pesos y umbrales de decisión. Operación de solo lectura.',
    parameters: { type: 'object', properties: {}, additionalProperties: false },
    output: jsonOutput({ type: 'object' }),
    execute: async () => ({
      dimensions: DIMENSIONS,
      totalWeight: TOTAL_WEIGHT,
      scoreLabels: SCORE_LABELS,
      decisionThresholds: DECISION_THRESHOLDS,
    }),
  });

  // ------------------------------------------------------------------
  // Tool: design-critique__score (solo lectura)
  // ------------------------------------------------------------------
  tools.register({
    name: 'design-critique__score',
    description:
      'Calcula la puntuación ponderada, detecta defectos críticos y determina ' +
      'la decisión (pass/conditional/block) a partir de scores por dimensión. ' +
      'Operación de solo lectura.',
    parameters: {
      type: 'object',
      properties: {
        scores: {
          type: 'object',
          description: 'Scores por dimensión (id: puntuación 1-10)',
          additionalProperties: false,
          properties: {
            identity: { type: 'number', minimum: 1, maximum: 10 },
            hierarchy: { type: 'number', minimum: 1, maximum: 10 },
            typography: { type: 'number', minimum: 1, maximum: 10 },
            imagery: { type: 'number', minimum: 1, maximum: 10 },
            compliance: { type: 'number', minimum: 1, maximum: 10 },
            accessibility: { type: 'number', minimum: 1, maximum: 10 },
            responsive: { type: 'number', minimum: 1, maximum: 10 },
          },
        },
        visualQaData: {
          type: 'object',
          description: 'Datos opcionales de Visual QA para detectar defectos críticos',
        },
      },
      required: ['scores'],
      additionalProperties: false,
    },
    output: jsonOutput({ type: 'object' }),
    execute: async args => {
      const scoreResult = calculateScore(args.scores);
      const criticalDefects = checkCriticalDefects(args.scores, args.visualQaData || null);
      const decision = determineDecision(scoreResult.weightedAverage, criticalDefects);

      return {
        weightedAverage: scoreResult.weightedAverage,
        breakdown: scoreResult.breakdown,
        totalWeight: scoreResult.totalWeight,
        criticalDefects,
        decision,
      };
    },
  });

  // ------------------------------------------------------------------
  // Tool: design-tokens__validate
  // ------------------------------------------------------------------
  tools.register({
    name: 'design-tokens__validate',
    description:
      'Valida tokens de diseño DTCG contra su schema y verifica ' +
      'referencias cruzadas entre niveles (primitive, semantic, component).',
    parameters: {
      type: 'object',
      properties: {
        project: {
          type: 'string',
          description: 'Nombre del proyecto (tokens en PROJECT_SYSTEMS/<project>/tokens.dtcg.json)',
        },
        level: {
          type: 'string',
          description: 'Nivel a validar',
          enum: ['primitive', 'semantic', 'component', 'all'],
          default: 'all',
        },
        tokenDir: {
          type: 'string',
          description: 'Directorio raíz de tokens para validar',
          default: 'TOOLKIT/design-tokens/dist',
        },
      },
      required: ['project'],
      additionalProperties: false,
    },
    output: jsonOutput({ type: 'object' }),
    execute: async args => {
      if (!isSafeProjectName(args.project)) {
        throw new Error(
          `Nombre de proyecto no válido: "${args.project}". ` +
            'Solo se permiten letras, números, guiones y guiones bajos.'
        );
      }

      return await validateTokens({
        project: args.project,
        level: args.level || 'all',
        tokenDir: args.tokenDir || 'TOOLKIT/design-tokens/dist',
      });
    },
  });

  // ------------------------------------------------------------------
  // Tool: design-tokens__build
  // ------------------------------------------------------------------
  tools.register({
    name: 'design-tokens__build',
    description:
      'Construye tokens de diseño (primitive, semantic, component) ' +
      'usando Style Dictionary v4 y genera adaptadores CSS/Tailwind/JS.',
    parameters: {
      type: 'object',
      properties: {
        project: {
          type: 'string',
          description: 'Nombre del proyecto (PROJECT_SYSTEMS/<project>/)',
        },
        outputDir: {
          type: 'string',
          description: 'Directorio de salida para los tokens construidos',
          default: 'dist',
        },
        level: {
          type: 'string',
          description: 'Nivel a construir',
          enum: ['primitive', 'semantic', 'component', 'all'],
          default: 'all',
        },
      },
      required: ['project'],
      additionalProperties: false,
    },
    output: jsonOutput({ type: 'object' }),
    execute: async args => {
      if (!isSafeProjectName(args.project)) {
        throw new Error(
          `Nombre de proyecto no válido: "${args.project}". ` +
            'Solo se permiten letras, números, guiones y guiones bajos.'
        );
      }
      if (!isSafeOutputDir(args.outputDir)) {
        throw new Error(
          `Directorio de salida no autorizado: "${args.outputDir}". ` +
            `Directorios permitidos: ${AUTHORIZED_OUTPUT_DIRS.join(', ')}`
        );
      }

      return await buildAllTokens({
        project: args.project,
        outputDir: args.outputDir,
        level: args.level || 'all',
      });
    },
  });

  // ------------------------------------------------------------------
  // Tool: design-tokens__adapters
  // ------------------------------------------------------------------
  tools.register({
    name: 'design-tokens__adapters',
    description:
      'Genera adaptadores de plataforma (css, tailwind-v3, tailwind-v4, js, json, scss, flat) ' +
      'a partir de tokens semánticos existentes.',
    parameters: {
      type: 'object',
      properties: {
        project: {
          type: 'string',
          description: 'Nombre del proyecto',
        },
        platforms: {
          type: 'array',
          description: 'Lista de plataformas para generar adaptadores',
          items: {
            type: 'string',
            enum: ['css', 'tailwind-v3', 'tailwind-v4', 'js', 'json', 'scss', 'flat'],
          },
          default: ['flat'],
        },
        outputDir: {
          type: 'string',
          description: 'Directorio de salida para los adaptadores',
          default: 'dist',
        },
      },
      required: ['project'],
      additionalProperties: false,
    },
    output: jsonOutput({ type: 'object' }),
    execute: async args => {
      if (!isSafeProjectName(args.project)) {
        throw new Error(
          `Nombre de proyecto no válido: "${args.project}". ` +
            'Solo se permiten letras, números, guiones y guiones bajos.'
        );
      }
      if (!isSafeOutputDir(args.outputDir)) {
        throw new Error(
          `Directorio de salida no autorizado: "${args.outputDir}". ` +
            `Directorios permitidos: ${AUTHORIZED_OUTPUT_DIRS.join(', ')}`
        );
      }

      return await generateAdapters({
        project: args.project,
        platforms: args.platforms || ['flat'],
        outputDir: args.outputDir,
      });
    },
  });
}

export const meta = {
  title: 'Design Intelligence System',
  description:
    'Portable Design Intelligence Architecture — design tokens, image research, ' +
    'Laravel integration, design critique, visual QA and visual regression ' +
    'toolkit for DSH, Hermes, and compatible agents.',
};
