/**
 * Laravel Integration Detect Module
 * Detects Tailwind version and configuration in Laravel project
 */

import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function detectTailwindVersion(options) {
  const { laravelRoot } = options;

  const laravelPath = path.resolve(laravelRoot);
  const packageJsonPath = path.join(laravelPath, 'package.json');

  if (!(await fs.pathExists(packageJsonPath))) {
    throw new Error('package.json not found in Laravel root');
  }

  const packageJson = await fs.readJson(packageJsonPath);
  const deps = { ...packageJson.dependencies, ...packageJson.devDependencies };

  let version = 'unknown';
  let pkgName = 'none';

  if (deps['tailwindcss']) {
    const twVersion = deps['tailwindcss'];
    pkgName = 'tailwindcss';

    if (twVersion.startsWith('^4') || twVersion.startsWith('4') || twVersion === 'latest') {
      version = 'v4';
    } else if (twVersion.startsWith('^3') || twVersion.startsWith('3')) {
      version = 'v3';
    } else {
      version = 'unknown';
    }
  }

  // Also check for config files
  const configV3 = path.join(laravelPath, 'tailwind.config.js');
  const configV4 = path.join(laravelPath, 'theme.css');

  if (version === 'unknown') {
    if (await fs.pathExists(configV4)) {
      version = 'v4';
    } else if (await fs.pathExists(configV3)) {
      version = 'v3';
    }
  }

  return {
    version,
    package: pkgName,
    configV3: await fs.pathExists(configV3),
    configV4: await fs.pathExists(configV4),
  };
}
