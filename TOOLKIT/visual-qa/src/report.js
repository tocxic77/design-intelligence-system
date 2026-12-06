/**
 * Visual QA Report Module
 * Generates JSON and Markdown reports from findings
 */

import fs from 'fs-extra';
import path from 'path';

export async function generateReport(findings, runInfo, runDir) {
  const summary = calculateSummary(findings);
  
  const report = {
    meta: {
      generated: new Date().toISOString(),
      runInfo,
      summary
    },
    findings
  };
  
  const jsonPath = path.join(runDir, 'report.json');
  await fs.writeJson(jsonPath, report, { spaces: 2 });
  
  const mdPath = path.join(runDir, 'report.md');
  const markdown = generateMarkdown(report);
  await fs.writeFile(mdPath, markdown);
  
  const diagnosisPath = path.join(runDir, 'diagnosis-report.md');
  const diagnosisMd = generateDiagnosisMarkdown(report);
  await fs.writeFile(diagnosisPath, diagnosisMd);
  
  return { path: jsonPath, markdownPath: mdPath, diagnosisPath, summary };
}

function calculateSummary(findings) {
  const summary = {
    total: findings.length,
    bySeverity: { critical: 0, high: 0, medium: 0, low: 0 },
    byClassification: { defect: 0, intentional: 0, warning: 0 },
    byType: {},
    byBrowser: {},
    byBreakpoint: {},
    confidence: { high: 0, medium: 0, low: 0 }
  };
  
  for (const f of findings) {
    summary.bySeverity[f.severity] = (summary.bySeverity[f.severity] || 0) + 1;
    summary.byClassification[f.classification] = (summary.byClassification[f.classification] || 0) + 1;
    summary.byType[f.type] = (summary.byType[f.type] || 0) + 1;
    summary.byBrowser[f.browser] = (summary.byBrowser[f.browser] || 0) + 1;
    summary.byBreakpoint[f.breakpoint] = (summary.byBreakpoint[f.breakpoint] || 0) + 1;
    
    if (f.confidence >= 0.9) summary.confidence.high++;
    else if (f.confidence >= 0.7) summary.confidence.medium++;
    else summary.confidence.low++;
  }
  
  return summary;
}

function generateMarkdown(report) {
  const { meta, findings } = report;
  const { summary, runInfo } = meta;
  
  let md = `# Visual QA Report\n\n`;
  md += `**Project:** ${runInfo.project}\n`;
  md += `**URL:** ${runInfo.url || 'N/A'}\n`;
  md += `**Generated:** ${meta.generated}\n`;
  md += `**Browsers:** ${runInfo.browsers?.join(', ') || 'N/A'}\n`;
  md += `**Breakpoints:** ${runInfo.breakpoints?.join(', ') || 'N/A'}\n\n`;
  
  md += `## Summary\n\n`;
  md += `| Metric | Count |\n|--------|-------|\n`;
  md += `| Total Findings | ${summary.total} |\n`;
  md += `| Critical | ${summary.bySeverity.critical} |\n`;
  md += `| High | ${summary.bySeverity.high} |\n`;
  md += `| Medium | ${summary.bySeverity.medium} |\n`;
  md += `| Low | ${summary.bySeverity.low} |\n`;
  md += `| Defects | ${summary.byClassification.defect} |\n`;
  md += `| Intentional | ${summary.byClassification.intentional} |\n`;
  md += `| Warnings | ${summary.byClassification.warning} |\n\n`;
  
  md += `### By Type\n\n`;
  for (const [type, count] of Object.entries(summary.byType)) {
    md += `- **${type}:** ${count}\n`;
  }
  md += `\n`;
  
  md += `### By Browser\n\n`;
  for (const [browser, count] of Object.entries(summary.byBrowser)) {
    md += `- **${browser}:** ${count}\n`;
  }
  md += `\n`;
  
  md += `### By Breakpoint\n\n`;
  for (const [bp, count] of Object.entries(summary.byBreakpoint)) {
    md += `- **${bp}:** ${count}\n`;
  }
  md += `\n`;
  
  md += `## Findings\n\n`;
  
  // Group by severity
  const bySeverity = ['critical', 'high', 'medium', 'low'];
  for (const severity of bySeverity) {
    const items = findings.filter(f => f.severity === severity);
    if (items.length === 0) continue;
    
    md += `### ${severity.toUpperCase()} (${items.length})\n\n`;
    
    for (const f of items) {
      md += `#### ${f.id} - ${f.type}\n\n`;
      md += `- **Browser:** ${f.browser} | **Breakpoint:** ${f.breakpoint}\n`;
      md += `- **Classification:** ${f.classification} | **Confidence:** ${(f.confidence * 100).toFixed(0)}%\n`;
      md += `- **Element:** \`${f.element.selector}\` (\`${f.element.tagName}\`)\n\n`;
      
      md += `**Evidence:**\n`;
      md += `\`\`\`json\n${JSON.stringify(f.evidence, null, 2)}\n\`\`\`\n\n`;
      
      md += `**Diagnosis:**\n`;
      md += `- **Probable Cause:** ${f.diagnosis.probableCause}\n`;
      md += `- **Root Cause:** ${f.diagnosis.rootCause}\n`;
      md += `- **Token Gap:** ${f.diagnosis.tokenGap}\n\n`;
      
      md += `**Recommendation:**\n`;
      md += `- **Action:** ${f.recommendation.action}\n`;
      md += `- **Tokens:** ${f.recommendation.tokens.join(', ') || 'N/A'}\n`;
      md += `- **Effort:** ${f.recommendation.effort}\n\n`;
      
      md += `---\n\n`;
    }
  }
  
  return md;
}

function generateDiagnosisMarkdown(report) {
  const { meta, findings } = report;
  const { summary, runInfo } = meta;
  
  let md = `# Diagnosis Report\n\n`;
  md += `**Project:** ${runInfo.project}\n`;
  md += `**Generated:** ${meta.generated}\n\n`;
  
  md += `## Root Cause Analysis\n\n`;
  
  // Group by root cause
  const rootCauses = {};
  for (const f of findings) {
    const rc = f.diagnosis.rootCause;
    if (!rootCauses[rc]) rootCauses[rc] = [];
    rootCauses[rc].push(f);
  }
  
  for (const [cause, items] of Object.entries(rootCauses).sort((a, b) => b[1].length - a[1].length)) {
    md += `### ${cause} (${items.length} findings)\n\n`;
    
    const types = [...new Set(items.map(f => f.type))];
    md += `**Types:** ${types.join(', ')}\n\n`;
    
    for (const f of items.slice(0, 5)) {
      md += `- ${f.id}: ${f.diagnosis.probableCause} (${f.severity})\n`;
    }
    if (items.length > 5) md += `- ... and ${items.length - 5} more\n`;
    md += `\n`;
  }
  
  md += `## Token Gap Summary\n\n`;
  
  const tokenGaps = {};
  for (const f of findings) {
    const gap = f.diagnosis.tokenGap;
    if (gap && gap !== 'N/A') {
      if (!tokenGaps[gap]) tokenGaps[gap] = [];
      tokenGaps[gap].push(f);
    }
  }
  
  for (const [gap, items] of Object.entries(tokenGaps).sort((a, b) => b[1].length - a[1].length)) {
    md += `- **${gap}:** ${items.length} findings\n`;
  }
  md += `\n`;
  
  md += `## Action Items (Prioritized)\n\n`;
  
  // Sort by severity and effort
  const sorted = findings
    .filter(f => f.classification === 'defect')
    .sort((a, b) => {
      const sevOrder = { critical: 0, high: 1, medium: 2, low: 3 };
      const effortOrder = { high: 0, medium: 1, low: 2 };
      if (sevOrder[a.severity] !== sevOrder[b.severity]) {
        return sevOrder[a.severity] - sevOrder[b.severity];
      }
      return effortOrder[a.recommendation.effort] - effortOrder[b.recommendation.effort];
    });
  
  for (let i = 0; i < Math.min(20, sorted.length); i++) {
    const f = sorted[i];
    md += `### ${i + 1}. ${f.id} [${f.severity.toUpperCase()}]\n\n`;
    md += `- **Action:** ${f.recommendation.action}\n`;
    md += `- **Tokens:** ${f.recommendation.tokens.join(', ') || 'N/A'}\n`;
    md += `- **Effort:** ${f.recommendation.effort}\n`;
    md += `- **Type:** ${f.type} | **Browser:** ${f.browser} | **Breakpoint:** ${f.breakpoint}\n\n`;
  }
  
  return md;
}