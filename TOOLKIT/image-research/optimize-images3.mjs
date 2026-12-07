import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

async function optimize() {
  const images = [
    // DevFlow - additional
    {
      input: '../../demo/saas-platform/images/architecture.jpg',
      output: '../../demo/saas-platform/images/architecture.webp',
      width: 1200,
      quality: 80,
    },
    {
      input: '../../demo/saas-platform/images/analytics.jpg',
      output: '../../demo/saas-platform/images/analytics.webp',
      width: 1200,
      quality: 80,
    },
    {
      input: '../../demo/saas-platform/images/code-editor.jpg',
      output: '../../demo/saas-platform/images/code-editor.webp',
      width: 1200,
      quality: 80,
    },
    {
      input: '../../demo/saas-platform/images/collaboration.jpg',
      output: '../../demo/saas-platform/images/collaboration.webp',
      width: 1200,
      quality: 80,
    },
  ];

  for (const img of images) {
    try {
      await sharp(img.input)
        .resize({ width: img.width, withoutEnlargement: true })
        .webp({ quality: img.quality })
        .toFile(img.output);
      const stats = fs.statSync(img.output);
      console.log(
        `OK: ${img.input} -> ${img.output} (${stats.size} bytes, ${(stats.size / 1024).toFixed(1)} KB)`
      );
    } catch (e) {
      console.error(`ERROR: ${img.input}: ${e.message}`);
    }
  }
}
optimize();
