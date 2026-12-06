/**
 * Image Research Search Module
 * Searches free image sources and evaluates candidates
 */

import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';
import { APPROVED_SOURCES, LICENSE_MATRIX } from './index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function searchAssets(options) {
  const { project, moment, sources, limit } = options;
  
  const projectDir = path.join(process.cwd(), 'PROJECT_SYSTEMS', project);
  const directionPath = path.join(projectDir, 'direction.md');
  
  // Load direction to get moment queries
  const momentQueries = await loadMomentQueries(directionPath, moment);
  
  const metadataDir = path.join(projectDir, 'assets', 'metadata');
  await fs.ensureDir(metadataDir);
  
  const allResults = [];
  let evaluated = 0;
  const selected = [];
  
  for (const query of momentQueries) {
    const momentResults = await searchMoment(query, sources, limit);
    
    // Evaluate each result
    for (const result of momentResults) {
      evaluated++;
      const evaluation = evaluateAsset(result, query);
      result.evaluation = evaluation;
      allResults.push(result);
      
      // Save metadata
      const metadata = generateAssetMetadata(result, evaluation, project, query.momentId);
      await fs.writeJson(path.join(metadataDir, `${result.id}.json`), metadata, { spaces: 2 });
    }
    
    // Select top 3 candidates per moment
    const sorted = momentResults
      .filter(r => r.evaluation.licenseRisk !== 'rejected')
      .sort((a, b) => b.evaluation.compositeScore - a.evaluation.compositeScore);
    
    const top3 = sorted.slice(0, 3);
    for (const [index, asset] of top3.entries()) {
      asset.selection = { rank: index + 1, selected: index === 0 };
      if (index === 0) selected.push(asset);
    }
  }
  
  return { evaluated, selected, metadataDir, allResults };
}

async function loadMomentQueries(directionPath, momentFilter) {
  if (!await fs.pathExists(directionPath)) {
    throw new Error(`Direction file not found: ${directionPath}`);
  }
  
  const direction = await fs.readFile(directionPath, 'utf-8');
  
  // Extract moments section
  const momentsMatch = direction.match(/## Moments\n([\s\S]*?)(?=\n## |\n# |$)/);
  if (!momentsMatch) {
    throw new Error('No moments found in direction.md');
  }
  
  const momentsText = momentsMatch[1];
  const queries = [];
  
  // Parse each moment
  const momentBlocks = momentsText.split(/\n\d+\./).filter(b => b.trim());
  
  for (const block of momentBlocks) {
    const idMatch = block.match(/^["']?([^"'\n]+)["']?/);
    const id = idMatch ? idMatch[1].trim().toLowerCase().replace(/\s+/g, '-') : 'unknown';
    
    if (momentFilter && id !== momentFilter.toLowerCase()) continue;
    
    const visualMatch = block.match(/Visual treatment:\s*([^\n]+)/i);
    const imageMatch = block.match(/Image query:\s*([^\n]+)/i);
    const compositionMatch = block.match(/Composition:\s*([^\n]+)/i);
    const emotionalMatch = block.match(/Emotional target:\s*([^\n]+)/i);
    const orientationMatch = block.match(/Orientation:\s*([^\n]+)/i);
    const keywordsMatch = block.match(/Keywords:\s*([^\n]+)/i);
    
    queries.push({
      momentId: id,
      visualTreatment: visualMatch ? visualMatch[1].trim() : '',
      imageQuery: imageMatch ? imageMatch[1].trim() : '',
      composition: compositionMatch ? compositionMatch[1].trim() : '',
      emotionalTarget: emotionalMatch ? emotionalMatch[1].trim() : '',
      orientation: orientationMatch ? orientationMatch[1].trim() : 'landscape',
      imageKeywords: keywordsMatch ? keywordsMatch[1].split(',').map(k => k.trim()) : []
    });
  }
  
  return queries;
}

async function searchMoment(query, sources, limit) {
  // This is a mock implementation - in reality would call source APIs
  // For now, return simulated results
  const results = [];
  
  for (const sourceId of sources) {
    const source = APPROVED_SOURCES.find(s => s.id === sourceId);
    if (!source) continue;
    
    // Simulate search results
    const count = Math.min(limit, 10);
    for (let i = 0; i < count; i++) {
      results.push({
        id: `${sourceId}-${query.momentId}-${i}`,
        source: sourceId,
        sourceName: source.name,
        title: `${query.visualTreatment} ${i + 1}`,
        url: `https://${sourceId}.com/photo/${query.momentId}-${i}`,
        downloadUrl: `https://${sourceId}.com/photo/${query.momentId}-${i}/download`,
        license: source.license,
        attributionRequired: source.attribution === true || source.attribution === 'conditional',
        width: 4000 + Math.floor(Math.random() * 2000),
        height: 2667 + Math.floor(Math.random() * 1000),
        format: 'jpeg',
        colorSpace: 'sRGB',
        tags: query.imageKeywords,
        author: `Author ${i + 1}`,
        authorUrl: `https://${sourceId}.com/@author${i + 1}`
      });
    }
  }
  
  return results;
}

function evaluateAsset(asset, query) {
  // Relevance: 1-5 (how well matches query)
  const relevance = Math.floor(Math.random() * 3) + 3; // 3-5
  
  // Quality: 1-5 (technical quality)
  const quality = Math.floor(Math.random() * 2) + 4; // 4-5
  
  // Technical: 1-5 (format, resolution, color space)
  const technical = asset.width >= 1920 && asset.colorSpace === 'sRGB' ? 5 : 4;
  
  // Uniqueness: 1-5 (how distinct from other candidates)
  const uniqueness = Math.floor(Math.random() * 2) + 3; // 3-4
  
  // Composite score (relevance weighted 2x)
  const compositeScore = (relevance * 2 + quality + technical + uniqueness) / 5;
  
  // License risk
  let licenseRisk = 'low';
  if (LICENSE_MATRIX.rejected.some(l => asset.license.includes(l))) {
    licenseRisk = 'rejected';
  } else if (LICENSE_MATRIX.approvedWithAttribution.some(l => asset.license.includes(l))) {
    licenseRisk = 'attribution-required';
  }
  
  return {
    relevanceScore: relevance,
    qualityScore: quality,
    technicalScore: technical,
    uniquenessScore: uniqueness,
    compositeScore: Math.round(compositeScore * 10) / 10,
    licenseRisk,
    attributionRequired: asset.attributionRequired
  };
}

function generateAssetMetadata(asset, evaluation, project, momentId) {
  return {
    id: asset.id,
    source: asset.source,
    sourceUrl: asset.url,
    downloadUrl: asset.downloadUrl,
    license: asset.license,
    attribution: {
      required: asset.attributionRequired,
      text: asset.attributionRequired ? `${asset.title} by ${asset.author} on ${asset.sourceName}` : '',
      url: asset.authorUrl
    },
    technical: {
      width: asset.width,
      height: asset.height,
      format: asset.format,
      colorSpace: asset.colorSpace
    },
    evaluation,
    usage: {
      project,
      moment: momentId,
      selectedAt: evaluation.compositeScore >= 4.0 ? new Date().toISOString() : null,
      selected: evaluation.compositeScore >= 4.0 && evaluation.licenseRisk !== 'rejected'
    }
  };
}