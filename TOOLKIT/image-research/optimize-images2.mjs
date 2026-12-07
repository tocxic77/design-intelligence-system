import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

async function optimize() {
  const images = [
    // Meridian - additional
    {
      input: '../../demo/editorial-consulting/images/article-reading.jpg',
      output: '../../demo/editorial-consulting/images/article-reading.webp',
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
