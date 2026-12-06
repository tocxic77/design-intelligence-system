/**
 * Design Tokens Migration Module
 * Runs versioned migrations between token versions
 */

import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function migrateTokens(options) {
  const { project, from, to, tokenDir } = options;
  
  const projectTokenDir = path.join(tokenDir, project, 'tokens');
  const changes = [];
  
  // Parse versions
  const fromVersion = parseVersion(from);
  const toVersion = parseVersion(to);
  
  if (fromVersion.major === toVersion.major && fromVersion.minor === toVersion.minor) {
    return { changes: ['No migration needed - same version'] };
  }
  
  // Run migrations in order
  const migrations = getMigrations();
  
  for (const migration of migrations) {
    if (shouldRunMigration(migration, fromVersion, toVersion)) {
      const migrationChanges = await runMigration(migration, projectTokenDir);
      changes.push(...migrationChanges);
    }
  }
  
  // Update version.json
  await updateVersionFile(path.join(tokenDir, project), to);
  
  // Update CHANGELOG.md
  await updateChangelog(path.join(tokenDir, project), from, to, changes);
  
  return { changes };
}

function parseVersion(version) {
  const parts = version.split('.').map(Number);
  return {
    major: parts[0] || 0,
    minor: parts[1] || 0,
    patch: parts[2] || 0
  };
}

function shouldRunMigration(migration, from, to) {
  const migrationVersion = parseVersion(migration.version);
  
  // Run if migration version is > from and <= to
  if (migrationVersion.major > from.major || 
      (migrationVersion.major === from.major && migrationVersion.minor > from.minor) ||
      (migrationVersion.major === from.major && migrationVersion.minor === from.minor && migrationVersion.patch > from.patch)) {
    if (migrationVersion.major < to.major || 
        (migrationVersion.major === to.major && migrationVersion.minor < to.minor) ||
        (migrationVersion.major === to.major && migrationVersion.minor === to.minor && migrationVersion.patch <= to.patch)) {
      return true;
    }
  }
  
  return false;
}

function getMigrations() {
  return [
    {
      version: '1.1.0',
      name: 'Add maxWidth semantic tokens',
      description: 'Adds maxWidth.semantic category for container width constraints',
      up: async (tokenDir) => {
        return await addMaxWidthSemantic(tokenDir);
      },
      down: async (tokenDir) => {
        return await removeMaxWidthSemantic(tokenDir);
      }
    },
    {
      version: '1.2.0',
      name: 'Rename spacing scale',
      description: 'Renames spacing scale from 0-32 to 0-40 for consistency',
      up: async (tokenDir) => {
        return await renameSpacingScale(tokenDir);
      },
      down: async (tokenDir) => {
        return await revertSpacingScale(tokenDir);
      }
    },
    {
      version: '2.0.0',
      name: 'Major restructure',
      description: 'Restructures token hierarchy for better organization',
      up: async (tokenDir) => {
        return await majorRestructure(tokenDir);
      },
      down: async (tokenDir) => {
        return await revertMajorRestructure(tokenDir);
      }
    }
  ];
}

async function addMaxWidthSemantic(tokenDir) {
  const changes = [];
  const semanticDir = path.join(tokenDir, 'semantic');
  
  if (await fs.pathExists(semanticDir)) {
    const maxWidthPath = path.join(semanticDir, 'maxWidth.semantic.dtcg.json');
    
    if (!await fs.pathExists(maxWidthPath)) {
      const maxWidthTokens = {
        maxWidth: {
          semantic: {
            narrow: { $value: '480px', $type: 'dimension', $description: 'Narrow content' },
            read: { $value: '720px', $type: 'dimension', $description: 'Reading content' },
            standard: { $value: '1024px', $type: 'dimension', $description: 'Standard layout' },
            wide: { $value: '1440px', $type: 'dimension', $description: 'Wide layout' },
            full: { $value: '100%', $type: 'dimension', $description: 'Full width' }
          }
        }
      };
      
      await fs.writeJson(maxWidthPath, maxWidthTokens, { spaces: 2 });
      changes.push('Added maxWidth.semantic.dtcg.json');
    }
  }
  
  return changes;
}

async function removeMaxWidthSemantic(tokenDir) {
  const changes = [];
  const maxWidthPath = path.join(tokenDir, 'semantic', 'maxWidth.semantic.dtcg.json');
  
  if (await fs.pathExists(maxWidthPath)) {
    await fs.remove(maxWidthPath);
    changes.push('Removed maxWidth.semantic.dtcg.json');
  }
  
  return changes;
}

async function renameSpacingScale(tokenDir) {
  const changes = [];
  const primitiveDir = path.join(tokenDir, 'primitive');
  const spacingPath = path.join(primitiveDir, 'spacing.primitive.dtcg.json');
  
  if (await fs.pathExists(spacingPath)) {
    const tokens = await fs.readJson(spacingPath);
    
    // Add new scale values
    if (tokens.spacing && tokens.spacing.primitive) {
      const newScale = {
        ...tokens.spacing.primitive,
        '40': { $value: '10rem', $type: 'dimension', $description: '160px' },
        '48': { $value: '12rem', $type: 'dimension', $description: '192px' },
        '56': { $value: '14rem', $type: 'dimension', $description: '224px' },
        '64': { $value: '16rem', $type: 'dimension', $description: '256px' }
      };
      
      tokens.spacing.primitive = newScale;
      await fs.writeJson(spacingPath, tokens, { spaces: 2 });
      changes.push('Extended spacing.primitive scale to 64');
    }
  }
  
  return changes;
}

async function revertSpacingScale(tokenDir) {
  const changes = [];
  const primitiveDir = path.join(tokenDir, 'primitive');
  const spacingPath = path.join(primitiveDir, 'spacing.primitive.dtcg.json');
  
  if (await fs.pathExists(spacingPath)) {
    const tokens = await fs.readJson(spacingPath);
    
    if (tokens.spacing && tokens.spacing.primitive) {
      // Remove extended scale
      const keysToRemove = ['40', '48', '56', '64'];
      for (const key of keysToRemove) {
        delete tokens.spacing.primitive[key];
      }
      
      await fs.writeJson(spacingPath, tokens, { spaces: 2 });
      changes.push('Reverted spacing.primitive scale to 32');
    }
  }
  
  return changes;
}

async function majorRestructure(tokenDir) {
  const changes = [];
  
  // This would be a major restructuring
  // For now, just document what would change
  changes.push('Major restructure v2.0.0 - would restructure token hierarchy');
  
  return changes;
}

async function revertMajorRestructure(tokenDir) {
  const changes = [];
  changes.push('Revert major restructure v2.0.0');
  return changes;
}

async function runMigration(migration, tokenDir) {
  console.log(`  Running migration: ${migration.name} (${migration.version})`);
  return await migration.up(tokenDir);
}

async function updateVersionFile(projectDir, version) {
  const versionPath = path.join(projectDir, 'version.json');
  
  let versionData = { project: path.basename(projectDir), version: '1.0.0', builtAt: new Date().toISOString(), levels: [], platforms: [] };
  
  if (await fs.pathExists(versionPath)) {
    versionData = await fs.readJson(versionPath);
  }
  
  versionData.version = version;
  versionData.builtAt = new Date().toISOString();
  
  await fs.writeJson(versionPath, versionData, { spaces: 2 });
}

async function updateChangelog(projectDir, from, to, changes) {
  const changelogPath = path.join(projectDir, 'CHANGELOG.md');
  
  let changelog = '# Changelog\n\nAll notable changes to this project\'s tokens will be documented in this file.\n\n';
  
  if (await fs.pathExists(changelogPath)) {
    changelog = await fs.readFile(changelogPath, 'utf-8');
  }
  
  const date = new Date().toISOString().split('T')[0];
  const newEntry = `## [${to}] - ${date}\n\n`;
  const changeList = changes.map(c => `- ${c}`).join('\n');
  
  // Insert after first heading
  const lines = changelog.split('\n');
  const insertIndex = lines.findIndex(l => l.startsWith('## [')) || 2;
  
  lines.splice(insertIndex, 0, '', newEntry, changeList, '');
  
  await fs.writeFile(changelogPath, lines.join('\n'));
}