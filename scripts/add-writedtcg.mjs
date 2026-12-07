import fs from 'fs';
const content = fs.readFileSync('TOOLKIT/design-tokens/src/build.js', 'utf-8');

// Find the end of suggestAlternative function and add writeDTCGFile before writeVersionFile
const insertPoint = content.indexOf('async function writeVersionFile');
if (insertPoint !== -1) {
  const writeDTCGFile = `
async function writeDTCGFile(filePath, tokens) {
  await fs.writeJson(filePath, tokens, { spaces: 2 });
}


`;
  const newContent = content.slice(0, insertPoint) + writeDTCGFile + content.slice(insertPoint);
  fs.writeFileSync('TOOLKIT/design-tokens/src/build.js', newContent);
  console.log('Added writeDTCGFile function');
} else {
  console.log('writeVersionFile not found');
}
