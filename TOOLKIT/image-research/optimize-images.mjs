import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

async function optimize() {
  const images = [
    // AgroCorp
    {
      input: '../../demo/agro-corporate/images/machinery.jpg',
      output: '../../demo/agro-corporate/images/machinery.webp',
      width: 1200,
      quality: 80,
    },
    {
      input: '../../demo/agro-corporate/images/soil-texture.jpg',
      output: '../../demo/agro-corporate/images/soil-texture.webp',
      width: 1200,
      quality: 80,
    },
    {
      input: '../../demo/agro-corporate/images/hands-soil.jpg',
      output: '../../demo/agro-corporate/images/hands-soil.webp',
      width: 1200,
      quality: 80,
    },

    // Meridian
    {
      input: '../../demo/editorial-consulting/images/consulting.jpg',
      output: '../../demo/editorial-consulting/images/consulting.webp',
      width: 1200,
      quality: 80,
    },
    {
      input: '../../demo/editorial-consulting/images/framework.jpg',
      output: '../../demo/editorial-consulting/images/framework.webp',
      width: 1200,
      quality: 80,
    },
    {
      input: '../../demo/editorial-consulting/images/typography.jpg',
      output: '../../demo/editorial-consulting/images/typography.webp',
      width: 1200,
      quality: 80,
    },
    {
      input: '../../demo/editorial-consulting/images/library.jpg',
      output: '../../demo/editorial-consulting/images/library.webp',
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
