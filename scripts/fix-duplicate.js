const fs = require('fs');
const content = fs.readFileSync('TOOLKIT/design-tokens/src/build.js', 'utf-8');

// Find the second occurrence of "TOKEN CONTRAST METADATA" and remove from there to before writeVersionFile
const firstMarker = '// ============================================================================\n// TOKEN CONTRAST METADATA (D1.2)';
const secondIdx = content.indexOf(firstMarker, content.indexOf(firstMarker) + 1);

if (secondIdx !== -1) {
  // Find the writeVersionFile function after the second marker
  const writeVersionIdx = content.indexOf('async function writeVersionFile', secondIdx);
  if (writeVersionIdx !== -1) {
    // Remove from second marker to writeVersionFile
    const newContent = content.slice(0, secondIdx) + content.slice(writeVersionIdx - 2); // -2 to include the newlines before
    fs.writeFileSync('TOOLKIT/design-tokens/src/build.js', newContent);
    console.log('Fixed duplicate functions');
  }
} else {
  console.log('Second marker not found');
}