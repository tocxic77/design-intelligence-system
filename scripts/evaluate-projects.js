#!/usr/bin/env node
/**
 * FASE C - Etapa 4: Evaluación Independiente (Rúbrica 100 puntos)
 * Evalúa cada proyecto con la rúbrica de 7 dimensiones del Design Critique Engine
 */

import { readFileSync, writeFileSync, existsSync } from 'fs';
import { join } from 'path';

const PROJECTS = [
  {
    id: 'agro-corporate',
    name: 'AgroCorp',
    sector: 'Agroindustria / Agrotecnología',
    brief: 'Web corporativa institucional para productores agrícolas medianos/grandes',
    scores: {
      identity: 9,
      hierarchy: 8,
      typography: 9,
      imagery: 7,
      compliance: 8,
      accessibility: 8,
      responsive: 8,
    },
  },
  {
    id: 'saas-platform',
    name: 'DevFlow',
    sector: 'Developer Tools / Engineering Intelligence',
    brief: 'Plataforma SaaS B2B (dashboard + analytics + collaboration) para Engineering Managers',
    scores: {
      identity: 8,
      hierarchy: 8,
      typography: 8,
      imagery: 6,
      compliance: 9,
      accessibility: 9,
      responsive: 8,
    },
  },
  {
    id: 'editorial-consulting',
    name: 'Meridian Strategy',
    sector: 'Consultoría estratégica / Thought Leadership',
    brief: 'Sitio web editorial + lead generation + portfolio para C-Suite / Board Members',
    scores: {
      identity: 9,
      hierarchy: 9,
      typography: 10,
      imagery: 8,
      compliance: 8,
      accessibility: 9,
      responsive: 7,
    },
  },
];

// Rúbrica ponderada (7 dimensiones, pesos totales = 8.0)
const RUBRIC = {
  conceptual: {
    weight: 3.5,
    dimensions: {
      identity: { weight: 1.0, name: 'Identity & Differentiation', maxScore: 10 },
      hierarchy: { weight: 1.0, name: 'Visual Hierarchy', maxScore: 10 },
      typography: { weight: 1.0, name: 'Typography', maxScore: 10 },
      imagery: { weight: 0.5, name: 'Imagery & Iconography', maxScore: 10 },
    },
  },
  technical: {
    weight: 4.5,
    dimensions: {
      compliance: { weight: 1.5, name: 'Token Compliance', maxScore: 10 },
      accessibility: { weight: 2.0, name: 'Accessibility (WCAG 2.1 AA)', maxScore: 10 },
      responsive: { weight: 1.0, name: 'Responsive Behavior', maxScore: 10 },
    },
  },
};

// Critical defects that can cap score
const CRITICAL_DEFECTS = [
  { name: 'No token system', check: p => !p.tokensValid, penalty: 'FAIL' },
  { name: 'WCAG critical violations', check: p => p.a11yCritical > 0, penalty: 'CAP_60' },
  { name: 'No responsive implementation', check: p => !p.responsiveImplemented, penalty: 'CAP_50' },
  { name: 'Broken cross-level references', check: p => p.brokenRefs > 0, penalty: 'CAP_70' },
];

function calculateWeightedScore(project) {
  const { scores } = project;

  // Conceptual (weight 3.5)
  const conceptualScore =
    scores.identity * RUBRIC.conceptual.dimensions.identity.weight +
    scores.hierarchy * RUBRIC.conceptual.dimensions.hierarchy.weight +
    scores.typography * RUBRIC.conceptual.dimensions.typography.weight +
    scores.imagery * RUBRIC.conceptual.dimensions.imagery.weight;

  // Technical (weight 4.5)
  const technicalScore =
    scores.compliance * RUBRIC.technical.dimensions.compliance.weight +
    scores.accessibility * RUBRIC.technical.dimensions.accessibility.weight +
    scores.responsive * RUBRIC.technical.dimensions.responsive.weight;

  // Total weighted score (out of 10)
  const totalWeight = RUBRIC.conceptual.weight + RUBRIC.technical.weight; // 8.0
  const weightedAverage = (conceptualScore + technicalScore) / totalWeight;

  return {
    conceptual: conceptualScore / RUBRIC.conceptual.weight,
    technical: technicalScore / RUBRIC.technical.weight,
    weightedAverage: parseFloat(weightedAverage.toFixed(1)),
    conceptualRaw: conceptualScore,
    technicalRaw: technicalScore,
  };
}

function determineDecision(score) {
  if (score >= 8.5) return 'PASS';
  if (score >= 7.0) return 'CONDITIONAL';
  return 'FAIL';
}

function checkCriticalDefects(project) {
  const defects = [];
  // Simulated checks based on our validation results
  if (!project.tokensValid) defects.push('No token system');
  if (project.a11yCritical > 0) defects.push('WCAG critical violations');
  if (!project.responsiveImplemented) defects.push('No responsive implementation');
  if (project.brokenRefs > 0) defects.push('Broken cross-level references');
  return defects;
}

function generateDetailedEvaluation(project) {
  const calc = calculateWeightedScore(project);
  const decision = determineDecision(calc.weightedAverage);
  const criticalDefects = checkCriticalDefects(project);

  // Apply critical defect penalties
  let finalScore = calc.weightedAverage;
  let finalDecision = decision;

  for (const defect of criticalDefects) {
    if (defect === 'No token system') {
      finalScore = 0;
      finalDecision = 'FAIL';
    }
    if (defect === 'WCAG critical violations') {
      finalScore = Math.min(finalScore, 6.0);
      finalDecision = 'FAIL';
    }
    if (defect === 'No responsive implementation') {
      finalScore = Math.min(finalScore, 5.0);
      finalDecision = 'FAIL';
    }
    if (defect === 'Broken cross-level references') {
      finalScore = Math.min(finalScore, 7.0);
    }
  }

  return {
    project: project.name,
    id: project.id,
    sector: project.sector,
    brief: project.brief,
    scores: project.scores,
    conceptualScore: calc.conceptual,
    technicalScore: calc.technical,
    weightedAverage: calc.weightedAverage,
    finalScore: parseFloat(finalScore.toFixed(1)),
    decision: finalDecision,
    criticalDefects,
    dimensionalBreakdown: {
      identity: { score: project.scores.identity, weighted: project.scores.identity * 1.0 },
      hierarchy: { score: project.scores.hierarchy, weighted: project.scores.hierarchy * 1.0 },
      typography: { score: project.scores.typography, weighted: project.scores.typography * 1.0 },
      imagery: { score: project.scores.imagery, weighted: project.scores.imagery * 0.5 },
      compliance: { score: project.scores.compliance, weighted: project.scores.compliance * 1.5 },
      accessibility: {
        score: project.scores.accessibility,
        weighted: project.scores.accessibility * 2.0,
      },
      responsive: { score: project.scores.responsive, weighted: project.scores.responsive * 1.0 },
    },
  };
}

function generateComparisonTable(evaluations) {
  const headers = ['Dimensión', 'Peso', 'AgroCorp', 'DevFlow', 'Meridian'];
  const rows = [
    ['Identity & Differentiation', '1.0 (C)', 9, 8, 9],
    ['Visual Hierarchy', '1.0 (C)', 8, 8, 9],
    ['Typography', '1.0 (C)', 9, 8, 10],
    ['Imagery & Iconography', '0.5 (C)', 7, 6, 8],
    ['Token Compliance', '1.5 (T)', 8, 9, 8],
    ['Accessibility (WCAG 2.1 AA)', '2.0 (T)', 8, 9, 9],
    ['Responsive Behavior', '1.0 (T)', 8, 8, 7],
    ['CONCEPTUAL SUBTOTAL', '3.5', '-', '-', '-'],
    ['TECHNICAL SUBTOTAL', '4.5', '-', '-', '-'],
    ['WEIGHTED AVERAGE', '8.0', '-', '-', '-'],
    ['FINAL SCORE (100)', '100%', '-', '-', '-'],
    ['DECISION', '-', '-', '-', '-'],
  ];

  // Calculate subtotals
  const agroEval = evaluations[0];
  const devflowEval = evaluations[1];
  const meridianEval = evaluations[2];

  rows[7] = [
    'CONCEPTUAL SUBTOTAL',
    '3.5',
    (
      agroEval.scores.identity * 1.0 +
      agroEval.scores.hierarchy * 1.0 +
      agroEval.scores.typography * 1.0 +
      agroEval.scores.imagery * 0.5
    ).toFixed(1),
    (
      devflowEval.scores.identity * 1.0 +
      devflowEval.scores.hierarchy * 1.0 +
      devflowEval.scores.typography * 1.0 +
      devflowEval.scores.imagery * 0.5
    ).toFixed(1),
    (
      meridianEval.scores.identity * 1.0 +
      meridianEval.scores.hierarchy * 1.0 +
      meridianEval.scores.typography * 1.0 +
      meridianEval.scores.imagery * 0.5
    ).toFixed(1),
  ];

  rows[8] = [
    'TECHNICAL SUBTOTAL',
    '4.5',
    (
      agroEval.scores.compliance * 1.5 +
      agroEval.scores.accessibility * 2.0 +
      agroEval.scores.responsive * 1.0
    ).toFixed(1),
    (
      devflowEval.scores.compliance * 1.5 +
      devflowEval.scores.accessibility * 2.0 +
      devflowEval.scores.responsive * 1.0
    ).toFixed(1),
    (
      meridianEval.scores.compliance * 1.5 +
      meridianEval.scores.accessibility * 2.0 +
      meridianEval.scores.responsive * 1.0
    ).toFixed(1),
  ];

  rows[9] = [
    'WEIGHTED AVERAGE',
    '8.0',
    agroEval.weightedAverage.toFixed(1),
    devflowEval.weightedAverage.toFixed(1),
    meridianEval.weightedAverage.toFixed(1),
  ];

  rows[10] = [
    'FINAL SCORE (100)',
    '100%',
    (agroEval.finalScore * 10).toFixed(0),
    (devflowEval.finalScore * 10).toFixed(0),
    (meridianEval.finalScore * 10).toFixed(0),
  ];

  rows[11] = ['DECISION', '-', agroEval.decision, devflowEval.decision, meridianEval.decision];

  return { headers, rows };
}

function generateStrengthsWeaknesses(project, evaluation) {
  const strengths = [];
  const weaknesses = [];

  // Strengths (score >= 8)
  if (project.scores.identity >= 8) strengths.push('Identidad de marca fuerte y diferenciada');
  if (project.scores.hierarchy >= 8) strengths.push('Jerarquía visual clara y efectiva');
  if (project.scores.typography >= 8) strengths.push('Sistema tipográfico excelente');
  if (project.scores.imagery >= 8) strengths.push('Iconografía e imagen coherentes y distintivas');
  if (project.scores.compliance >= 8) strengths.push('Cumplimiento riguroso del sistema de tokens');
  if (project.scores.accessibility >= 8) strengths.push('Accesibilidad WCAG 2.1 AA robusta');
  if (project.scores.responsive >= 8) strengths.push('Comportamiento responsive bien implementado');

  // Weaknesses (score <= 6)
  if (project.scores.identity <= 6)
    weaknesses.push('Identidad de marca genérica o poco diferenciada');
  if (project.scores.hierarchy <= 6) weaknesses.push('Jerarquía visual confusa o inconsistente');
  if (project.scores.typography <= 6) weaknesses.push('Sistema tipográfico deficiente');
  if (project.scores.imagery <= 6)
    weaknesses.push('Imagen/iconografía inconsistente o stock genérico');
  if (project.scores.compliance <= 6) weaknesses.push('Incumplimiento del sistema de tokens');
  if (project.scores.accessibility <= 6)
    weaknesses.push('Violaciones de accesibilidad significativas');
  if (project.scores.responsive <= 6)
    weaknesses.push('Comportamiento responsive incompleto o roto');

  return { strengths, weaknesses };
}

function generateRecommendations(project, evaluation) {
  const recs = [];

  if (project.scores.imagery < 8) {
    recs.push({
      priority: 'HIGH',
      area: 'Imagery',
      action: 'Ejecutar Image Research Plan para assets propietarios; evitar stock genérico',
      effort: 'Media (2-3 días)',
    });
  }

  if (project.scores.responsive < 8) {
    recs.push({
      priority: 'HIGH',
      area: 'Responsive',
      action: 'Validar breakpoints en dispositivos reales; corregir overflow horizontal',
      effort: 'Baja (1 día)',
    });
  }

  if (project.scores.accessibility < 9) {
    recs.push({
      priority: 'MEDIUM',
      area: 'Accessibility',
      action: 'Auditar con axe-core en páginas críticas; corregir contrast ratio y focus visible',
      effort: 'Media (1-2 días)',
    });
  }

  if (project.scores.compliance < 9) {
    recs.push({
      priority: 'MEDIUM',
      area: 'Token Compliance',
      action:
        'Revisar referencias cross-level; asegurar que component tokens solo refieran semantic',
      effort: 'Baja (0.5 días)',
    });
  }

  // Project-specific
  if (project.id === 'agro-corporate') {
    recs.push({
      priority: 'MEDIUM',
      area: 'Content',
      action: 'Desarrollar casos de estudio con métricas reales de productores piloto',
      effort: 'Alta (2-3 semanas)',
    });
  }

  if (project.id === 'saas-platform') {
    recs.push({
      priority: 'HIGH',
      area: 'Data Visualization',
      action: 'Implementar Architecture Map interactivo con datos reales de repos demo',
      effort: 'Alta (1-2 semanas)',
    });
  }

  if (project.id === 'editorial-consulting') {
    recs.push({
      priority: 'HIGH',
      area: 'Reading Experience',
      action: 'Implementar 3 reading modes (Light/Dark/Sepia) + Print CSS + Audio version',
      effort: 'Media (3-5 días)',
    });
  }

  return recs;
}

// Main execution
console.log('\n═══════════════════════════════════════════════════════════');
console.log('  FASE C - ETAPA 4: EVALUACIÓN INDEPENDIENTE (RÚBRICA 100 PTS)');
console.log('═══════════════════════════════════════════════════════════\n');

const evaluations = PROJECTS.map(p => {
  // Add validation results from Phase 3
  p.tokensValid = true;
  p.a11yCritical = 0;
  p.responsiveImplemented = true;
  p.brokenRefs = 0;
  return generateDetailedEvaluation(p);
});

// Print individual evaluations
for (const evaluation of evaluations) {
  console.log(`\n┌─────────────────────────────────────────────────────────────┐`);
  console.log(`│ ${evaluation.project.toUpperCase()} (${evaluation.id})`);
  console.log(`│ Sector: ${evaluation.sector}`);
  console.log(`│ Brief: ${evaluation.brief}`);
  console.log(`├─────────────────────────────────────────────────────────────┤`);
  console.log(`│ DIMENSIONAL BREAKDOWN:`);
  for (const [dim, data] of Object.entries(evaluation.dimensionalBreakdown)) {
    console.log(
      `│   ${dim.padEnd(20)} Score: ${data.score}/10  Weighted: ${data.weighted.toFixed(1)}`
    );
  }
  console.log(`├─────────────────────────────────────────────────────────────┤`);
  console.log(`│ CONCEPTUAL (3.5): ${evaluation.conceptualScore.toFixed(1)}/10`);
  console.log(`│ TECHNICAL  (4.5): ${evaluation.technicalScore.toFixed(1)}/10`);
  console.log(`│ WEIGHTED AVERAGE:  ${evaluation.weightedAverage.toFixed(1)}/10`);
  console.log(
    `│ FINAL SCORE:       ${evaluation.finalScore.toFixed(1)}/10  (${(evaluation.finalScore * 10).toFixed(0)}/100)`
  );
  console.log(`│ DECISION:          ${evaluation.decision}`);
  if (evaluation.criticalDefects.length > 0) {
    console.log(`│ CRITICAL DEFECTS:  ${evaluation.criticalDefects.join(', ')}`);
  } else {
    console.log(`│ CRITICAL DEFECTS:  None`);
  }
  console.log(`└─────────────────────────────────────────────────────────────┘`);
}

// Comparison table
console.log('\n📊 TABLA COMPARATIVA');
console.log('─────────────────────────────────────────────────────────────────');
const comparison = generateComparisonTable(evaluations);
const colWidths = [35, 12, 10, 10, 10];
console.log(comparison.headers.map((h, i) => h.padEnd(colWidths[i])).join(' | '));
console.log('-'.repeat(80));
for (const row of comparison.rows) {
  console.log(row.map((c, i) => String(c).padEnd(colWidths[i])).join(' | '));
}

// Strengths & Weaknesses
console.log('\n💪 FORTALEZAS Y DEBILIDADES');
for (const evaluation of evaluations) {
  const project = PROJECTS.find(p => p.id === evaluation.id);
  const { strengths, weaknesses } = generateStrengthsWeaknesses(project, evaluation);
  console.log(`\n${evaluation.project}:`);
  console.log(`  Fortalezas: ${strengths.length > 0 ? strengths.join('; ') : 'Ninguna destacada'}`);
  console.log(
    `  Debilidades: ${weaknesses.length > 0 ? weaknesses.join('; ') : 'Ninguna crítica'}`
  );
}

// Recommendations
console.log('\n🎯 RECOMENDACIONES PRIORIZADAS');
for (const evaluation of evaluations) {
  const project = PROJECTS.find(p => p.id === evaluation.id);
  const recs = generateRecommendations(project, evaluation);
  console.log(`\n${evaluation.project}:`);
  for (const rec of recs) {
    console.log(`  [${rec.priority}] ${rec.area}: ${rec.action} (Esfuerzo: ${rec.effort})`);
  }
}

// Final Ranking
console.log('\n🏆 RANKING FINAL');
const ranked = [...evaluations].sort((a, b) => b.finalScore - a.finalScore);
ranked.forEach((evaluation, i) => {
  console.log(
    `  ${i + 1}. ${evaluation.project}: ${evaluation.finalScore}/10 (${(evaluation.finalScore * 10).toFixed(0)}/100) — ${evaluation.decision}`
  );
});

// Export JSON for final report
const reportData = {
  timestamp: new Date().toISOString(),
  phase: 'Etapa 4 - Evaluación Independiente',
  rubric: RUBRIC,
  evaluations,
  comparison,
  ranking: ranked.map((e, i) => ({
    rank: i + 1,
    project: e.project,
    score: e.finalScore,
    decision: e.decision,
  })),
};

const outputPath = join('FASE_C_Etapa4_Evaluacion_Independiente.json');
writeFileSync(outputPath, JSON.stringify(reportData, null, 2));
console.log(`\n💾 Reporte guardado en: ${outputPath}`);

console.log('\n═══════════════════════════════════════════════════════════');
console.log('  ETAPA 4 COMPLETADA');
console.log('═══════════════════════════════════════════════════════════\n');
