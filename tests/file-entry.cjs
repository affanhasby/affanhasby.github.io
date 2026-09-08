/* Verify that the shipped HTML can load its local scripts without ES modules. */
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
const localScripts = [];
for (const [, attributes, inline] of scripts) {
  assert(!/type\s*=\s*["']module["']/i.test(attributes), 'file entry must not require ES module loading');
  const src = attributes.match(/src\s*=\s*["']([^"']+)["']/i)?.[1];
  if (!src) { new vm.Script(inline); continue; }
  assert(!/^(https?:)?\/\//.test(src), 'game scripts must be available locally');
  const filename = src.split('?')[0];
  const source = fs.readFileSync(path.join(root, filename), 'utf8');
  new vm.Script(source, { filename });
  localScripts.push(filename);
}
assert(localScripts.includes('quest-world.bundle.js'), 'index must load the bundled 3D scene');
assert(localScripts.indexOf('quest-world.bundle.js') > localScripts.indexOf('quest-game.js'), 'game data must initialize before the 3D scene');
assert(localScripts.indexOf('quest-city.js') < localScripts.indexOf('quest-game.js'), 'city data must initialize before gameplay');
const bundle = fs.readFileSync(path.join(root, 'quest-world.bundle.js'), 'utf8');
assert(bundle.includes('WebGLRenderer'), 'bundle must include the Three.js renderer');
assert(bundle.includes('QuestWorldReady'), 'bundle must include scene initialization');
for (const asset of ['assets/Affan-Hasby-CV.pdf','assets/Affan-Hasby-CV.png','quest-experience.css']) {
  assert(fs.statSync(path.join(root,asset)).size>100,`${asset} must ship with the website`);
}
assert.equal(fs.readFileSync(path.join(root,'assets/Affan-Hasby-CV.pdf')).subarray(0,5).toString(),'%PDF-');
assert(localScripts.indexOf('quest-experience.js')<localScripts.indexOf('quest-game.js'),'career popup loads before gameplay');
console.log(`PASS: ${localScripts.length} local classic scripts parse, exist, and load in dependency order; 3D bundle includes its renderer. Browser/GPU behavior was not tested.`);
