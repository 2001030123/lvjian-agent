const fs = require('fs');
const path = 'demo/data.js';
const overrides = JSON.parse(fs.readFileSync('demo/case-overrides.json', 'utf8'));
let src = fs.readFileSync(path, 'utf8');
const oldBlock = /const caseOverrides = \{[\s\S]*?\n\};\n/;
const overrideCode = `const caseOverrides = ${JSON.stringify(overrides, null, 2)};\n`;
src = src.replace(oldBlock, overrideCode);
if (!oldBlock.test(src)) {
  const marker = 'const projects = {';
  const index = src.indexOf(marker);
  if (index < 0) throw new Error('projects marker not found');
  src = src.slice(0, index) + overrideCode + src.slice(index);
}
const post = `\nObject.values(projects).flat().forEach(project => {\n  const patch = caseOverrides[project.id];\n  if (!patch) return;\n  Object.assign(project, patch);\n  [...(project.gallery || []), ...(project.drawings || [])].forEach(asset => {\n    asset.url = project.url;\n    asset.source = project.source;\n    asset.credit = project.credit || asset.credit;\n  });\n});\n`;
src = src.replace(/\nObject\.values\(projects\)\.flat\(\)\.forEach\(project => \{[\s\S]*?\n\}\);\n$/, '\n');
src = src.trimEnd() + post;
fs.writeFileSync(path, src, 'utf8');
console.log(`patched ${Object.keys(overrides).length} cases`);
