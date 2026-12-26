const fs = require('node:fs');
const path = require('node:path');

const projectDir = __dirname;
const outputDir = path.join(projectDir, 'dist');
fs.rmSync(outputDir, { recursive: true, force: true });
fs.mkdirSync(outputDir, { recursive: true });
for (const file of ['index.html', 'game.js', 'manifest.json']) {
  fs.copyFileSync(path.join(projectDir, file), path.join(outputDir, file));
}
console.log(`Built static game into ${outputDir}`);
