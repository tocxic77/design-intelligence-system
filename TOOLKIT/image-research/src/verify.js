/**
 * Image Research License Verification Module
 * Verifies license compliance for all project assets
 */

import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';
import { LICENSE_MATRIX } from './index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function verifyLicenses(options) {
  const { project } = options;
  
  const projectDir = path.join(process.cwd(), 'PROJECT_SYSTEMS', project);
  const metadataDir = path.join(projectDir, 'assets', 'metadata');
  
  const metadataFiles = await fs.readdir(metadataDir);
  let total = 0;
  let compliant = 0;
  const violations = [];
  
  for (const file of metadataFiles) {
    if (file.endsWith('.json')) {
      const metadata = await fs.readJson(path.join(metadataDir, file));
      if (metadata.usage?.selected) {
        total++;
        
        const license = metadata.license;
        let status = 'rejected';
        
        if (LICENSE_MATRIX.approved.some(l => license.includes(l))) {
          status = 'approved';
        } else if (LICENSE_MATRIX.approvedWithAttribution.some(l => license.includes(l))) {
          status = 'approved-with-attribution';
        }
        
        if (status === 'approved' || status === 'approved-with-attribution') {
          compliant++;
        } else {
          violations.push({
            asset: metadata.id,
            license,
            reason: `License "${license}" is not approved for commercial use`
          });
        }
        
        // Check attribution for CC BY/CC BY-SA
        if (status === 'approved-with-attribution' && !metadata.attribution?.required) {
          violations.push({
            asset: metadata.id,
            license,
            reason: 'Attribution required but not recorded'
          });
        }
      }
    }
  }
  
  return { total, compliant, violations };
}