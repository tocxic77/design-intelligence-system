/**
 * Image Research Attributions Module
 * Generates ATTRIBUTIONS.md and LICENSES.md
 */

import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function generateAttributions(options) {
  const { project } = options;
  
  const projectDir = path.join(process.cwd(), 'PROJECT_SYSTEMS', project);
  const metadataDir = path.join(projectDir, 'assets', 'metadata');
  
  const metadataFiles = await fs.readdir(metadataDir);
  const assets = [];
  
  for (const file of metadataFiles) {
    if (file.endsWith('.json')) {
      const metadata = await fs.readJson(path.join(metadataDir, file));
      if (metadata.usage?.selected) {
        assets.push(metadata);
      }
    }
  }
  
  // Generate ATTRIBUTIONS.md
  let attributionsMd = '# Image Attributions\n\n';
  attributionsMd += `Project: ${project}\n`;
  attributionsMd += `Generated: ${new Date().toISOString()}\n\n`;
  attributionsMd += '| Asset | Source | Author | License | Attribution |\n';
  attributionsMd += '|-------|--------|--------|---------|-------------|\n';
  
  for (const asset of assets) {
    const attribution = asset.attribution.required ? asset.attribution.text : 'Not required';
    attributionsMd += `| ${asset.id} | ${asset.source} | ${asset.author} | ${asset.license} | ${attribution} |\n`;
  }
  
  const attributionsPath = path.join(projectDir, 'ATTRIBUTIONS.md');
  await fs.writeFile(attributionsPath, attributionsMd);
  
  // Generate LICENSES.md
  let licensesMd = '# License Summary\n\n';
  licensesMd += `Project: ${project}\n`;
  licensesMd += `Generated: ${new Date().toISOString()}\n\n`;
  
  const licenseGroups = {};
  for (const asset of assets) {
    if (!licenseGroups[asset.license]) {
      licenseGroups[asset.license] = [];
    }
    licenseGroups[asset.license].push(asset);
  }
  
  for (const [license, licenseAssets] of Object.entries(licenseGroups)) {
    licensesMd += `## ${license}\n\n`;
    licensesMd += `Assets: ${licenseAssets.length}\n\n`;
    licensesMd += '| Asset | Author | Attribution Required |\n';
    licensesMd += '|-------|--------|---------------------|\n';
    
    for (const asset of licenseAssets) {
      licensesMd += `| ${asset.id} | ${asset.author} | ${asset.attribution.required ? 'Yes' : 'No'} |\n`;
    }
    licensesMd += '\n';
  }
  
  const licensesPath = path.join(projectDir, 'LICENSES.md');
  await fs.writeFile(licensesPath, licensesMd);
  
  return { attributionsPath, licensesPath };
}