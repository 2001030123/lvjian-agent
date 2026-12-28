const fs = require('node:fs');
const path = require('node:path');

const dataFile = path.join(__dirname, 'data.js');
const overrides = JSON.parse(fs.readFileSync(path.join(__dirname, 'case-overrides.json'), 'utf8'));
const source = fs.readFileSync(dataFile, 'utf8');
const start = source.indexOf('const caseOverrides = ');
const end = source.indexOf('const projects = {');
if (start < 0 || end < start) throw new Error('Cannot locate case overrides in data.js');

const groups = ['gallery', 'drawings', 'maps', 'diagrams'];
for (const [id, project] of Object.entries(overrides)) {
  const assets = groups.flatMap(group => project[group] || []);
  if (project.photo && !project.gallery?.some(asset => asset.path === project.photo)) {
    throw new Error(`${id}: cover image must be listed in the gallery with its source`);
  }
  const seen = new Set();
  for (const asset of assets) {
    const file = asset.path;
    if (!file || !fs.statSync(path.join(__dirname, file), {throwIfNoEntry: false})?.isFile()) {
      throw new Error(`${id}: missing local image ${file || asset.title}`);
    }
    if (seen.has(file)) throw new Error(`${id}: duplicate image ${file}`);
    seen.add(file);
    if (!asset.title || !(asset.url || project.url) || !(asset.credit || project.credit) || !(asset.source || project.source)) {
      throw new Error(`${id}: missing title or attribution for ${file}`);
    }
  }
}

const block = `const caseOverrides = ${JSON.stringify(overrides, null, 2)};\n`;
const updated = source.slice(0, start) + block + source.slice(end);
if (updated !== source) fs.writeFileSync(dataFile, updated, 'utf8');
console.log(`Synced ${Object.keys(overrides).length} cases`);
