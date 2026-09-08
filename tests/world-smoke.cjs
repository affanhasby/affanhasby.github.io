/* Logic and real Three.js scene checks without a browser or GPU.
 * Run: node --experimental-vm-modules tests/world-smoke.cjs
 */
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const elements = new Map();
const listeners = new Map();
const ctx2d = new Proxy({}, {
  get: (_, key) => key === 'measureText' ? text => ({ width: text.length * 8 }) :
    key.startsWith('create') ? () => ({ addColorStop() {} }) : () => {},
  set: () => true,
});
function element(key) {
  if (elements.has(key)) return elements.get(key);
  const classes = new Set();
  const e = {
    style: { display: 'none' }, dataset: {}, children: [], textContent: '', innerHTML: '',
    classList: {
      add: (...names) => names.forEach(n => classes.add(n)),
      remove: (...names) => names.forEach(n => classes.delete(n)),
      contains: n => classes.has(n),
      toggle: (n, force = !classes.has(n)) => force ? classes.add(n) : classes.delete(n),
    },
    getContext: () => ctx2d,
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 1440, height: 900 }),
    querySelector: selector => element(selector),
    appendChild(child) { this.children.push(child); },
    prepend(child) { this.children.unshift(child); },
    addEventListener() {}, setAttribute() {}, focus() {}, remove() {}, querySelectorAll: () => [],
    get firstElementChild() { return element(key + ':first'); },
  };
  elements.set(key, e); return e;
}
const on = (key, callback) => {
  if (!listeners.has(key)) listeners.set(key, []);
  listeners.get(key).push(callback);
};
let created = 0, capturedScene, capturedCamera, frames = 0;
const globals = {
  console, performance, AbortController, TextDecoder, TextEncoder,
  innerWidth: 1440, innerHeight: 900, devicePixelRatio: 1,
  navigator: { maxTouchPoints: 0 },
  document: {
    body: element('body'), documentElement: element('html'),
    getElementById: element, querySelector: element, querySelectorAll: () => [],
    createElement: name => element(name + (++created)), addEventListener: on,
  },
  addEventListener: on, matchMedia: () => ({ matches: false }),
  requestAnimationFrame: () => 1, cancelAnimationFrame() {},
  setTimeout: () => 1, clearTimeout() {}, setInterval: () => 1, clearInterval() {},
};
globals.window = globals;
const context = vm.createContext(globals);
const run = source => vm.runInContext(source, context);
for (const file of ['quest-i18n.js', 'quest-stockbit-minigame.js', 'quest-city.js', 'quest-experience.js', 'quest-game.js']) {
  vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), context, { filename: file });
}
globals.GameAudio = new Proxy({}, { get: () => () => {} });
for (const callback of listeners.get('DOMContentLoaded') || []) callback();
assert.equal(run('game.quests.length'), 6);
globals.QuestGame.openHowToPlay();
for (const callback of listeners.get('keydown')) callback({ key: 'Escape', preventDefault() {} });
assert.equal(element('howto-modal').style.display, 'none', 'ESC closes help from the title');
globals.QuestGame.startGame();
assert.equal(run('game.state'), 'playing');
assert(element('body').classList.contains('is-playing'));
run("game.keys.add('w'); keyTime.set('w', Date.now()); update(0.05)");
assert(run('game.player.y < 22 * TILE'), 'movement still advances the player');
run('resetAllInput()');
run("startDialog('stockbit-lead')");
assert.equal(run('game.dialog.mode'), 'stockbit-choice');
run("handleStockbitChoice('direct')");
assert.equal(run('game.dialog.lines.length'), 7);
run("closeDialog(); ['telkom-prof', 'telkom-id-mgr', 'kb-pm'].forEach(startDialog); closeDialog()");
run("game.near = {type:'bug', target:bugs[0]}; interact(); closeDialog(); openInfoModal(); closeInfoModal()");
run('game.player.x=FACT_PEOPLE[0].x*TILE; game.player.y=FACT_PEOPLE[0].z*TILE; update(0.001)');
assert.equal(run('game.factsCollected'), 0, 'walking past a citizen never collects a fact');
assert.equal(run('game.near.type'), 'fact-person', 'a nearby citizen offers conversation');
run('interact(); closeDialog()');
assert.equal(run('game.factsCollected'), 0, 'abandoning a conversation does not count');
run('FACT_PEOPLE.slice(0,3).forEach(p => { startFactDialog(p); while(game.dialog) advanceDialog(); })');
assert.equal(run('game.factsCollected'), 3);
run('startFactDialog(FACT_PEOPLE[0]); while(game.dialog) advanceDialog()');
assert.equal(run('game.factsCollected'), 3, 'repeating a story does not add quest progress');
assert(!run('game.quests.find(q=>q.id==="q7").done'), 'construction stays unfinished until CV interaction');
run("startDialog('construction-guide'); closeDialog()");
assert(!run('game.quests.find(q=>q.id==="q7").done'), 'abandoning construction dialogue does not complete it');
run("startDialog('construction-guide'); while(game.dialog)advanceDialog()");
assert.equal(run('game.state'),'cv');
assert(element('body').classList.contains('experience-open'));
assert(run('game.quests.every(q => q.done)'), 'all six quests can complete');
run('QuestExperience.close(); update(.01)');
assert.equal(run('game.state'),'celebration');
assert(run('game.celebrationSeen'));
run('QuestExperience.close(); update(.01)');
assert.equal(run('game.state'),'playing','celebration only opens once');
globals.QuestGame.setLanguage('id');
assert.equal(element('html').lang, 'id');
run('returnToTitle()');
assert(!element('body').classList.contains('is-playing'));
assert(run('game.quests.every(q => q.done)'), 'portal preserves session progress');

// Citizens stop to talk, traffic yields and queues, and all routes stay on site.
run('globalThis.storyBefore = {x:FACT_PEOPLE[3].x,z:FACT_PEOPLE[3].z}; QuestCity.update(0.05, storyBefore, FACT_PEOPLE[3].id)');
assert.equal(run('FACT_PEOPLE[3].x'), run('storyBefore.x'));
assert.equal(run('FACT_PEOPLE[3].z'), run('storyBefore.z'));
assert.equal(run('FACT_PEOPLE[3].moving'), false);
run('globalThis.vehicle = QuestCity.traffic[1]; globalThis.yieldPoint = QuestCity.onRoad(vehicle.distance + vehicle.direction * 1.8, vehicle.direction * 0.62); QuestCity.update(0.05,yieldPoint)');
assert.equal(run('vehicle.velocity'), 0, 'vehicles yield before crossing the player');
for(const kind of ['car','motorbike']) {
  const collision=globals.QuestCity.intersectsVehicle;
  assert(collision(0,0,{x:0,z:0,angle:0,kind}));
  assert(!collision(3,3,{x:0,z:0,angle:0,kind}));
  assert(collision(.95,0,{x:0,z:0,angle:Math.PI/2,kind}),'rotated traffic blocks at its front');
}
assert(run('QuestCity.blocksPlayer(vehicle.x,vehicle.z)'),'a player cannot pass through traffic');
assert.equal(globals.QuestCity.getTimeOfDay(new Date(2026,8,7,12)).daylight,1);
assert.equal(globals.QuestCity.getTimeOfDay(new Date(2026,8,7,0)).daylight,0);
assert.equal(globals.QuestCity.getTimeOfDay(new Date(2026,8,7,18)).phase,'dusk');
run('QuestCity.traffic[3].distance=vehicle.distance+2; QuestCity.update(0.05)');
assert.equal(run('vehicle.velocity'), 0, 'following traffic queues behind a stopped vehicle');
run('for(let i=0;i<3600;i++) QuestCity.update(0.05)');
assert(run('QuestCity.traffic.every(v=>Number.isFinite(v.x)&&Number.isFinite(v.z)&&v.x>=3&&v.x<=53&&v.z>=12&&v.z<=29)'), 'traffic stays on its road loop over three simulated minutes');
assert(run('[...QuestCity.stories,...QuestCity.crowd].every(p=>p.progress>=0&&p.progress<=1)'), 'pedestrians stay on their sidewalks');
assert(run('QuestCity.stories.every(p=>[0,.25,.5,.75,1].every(t=>!isSolid((p.start[0]+(p.end[0]-p.start[0])*t)*TILE,(p.start[1]+(p.end[1]-p.start[1])*t)*TILE)))'), 'story routes avoid solid buildings and props');

const modules = new Map();
async function load(file) {
  if (modules.has(file)) return modules.get(file);
  const mod = new vm.SourceTextModule(fs.readFileSync(file, 'utf8'), { context, identifier: file });
  modules.set(file, mod);
  await mod.link(specifier => load(path.resolve(path.dirname(file), specifier)));
  return mod;
}
(async () => {
  const three = await load(path.join(root, 'vendor/three.module.js'));
  await three.evaluate();
  class MockRenderer {
    constructor() { this.domElement = element('3d-canvas'); this.shadowMap = {}; }
    setPixelRatio() {} setSize() {}
    render(scene, camera) { capturedScene = scene; capturedCamera = camera; frames++; }
  }
  globals.__THREE = { ...three.namespace, WebGLRenderer: MockRenderer };
  const source = fs.readFileSync(path.join(root, 'quest-world-3d.js'), 'utf8')
    .replace("import * as THREE from './vendor/three.module.js';", 'const THREE = globalThis.__THREE;')
    .replace("import logos from './assets/logos/relief.js';",'const logos = '+fs.readFileSync(path.join(root,'assets/logos/relief.js'),'utf8').replace('export default ',''));
  const world = new vm.SourceTextModule(source, { context });
  await world.link(() => { throw Error('Unexpected import'); });
  await world.evaluate();
  await globals.QuestWorldReady;
  assert(globals.QuestWorld3D, '3D world initializes with real Three.js geometry');
  run('render()');
  assert.equal(frames, 1);
  capturedScene.updateMatrixWorld(true);
  let meshCount = 0, instances = 0;
  capturedScene.traverse(object => {
    assert(object.matrixWorld.elements.every(Number.isFinite), 'world transforms must be finite');
    if (!object.isMesh) return;
    meshCount++;
    const positions = object.geometry.getAttribute('position');
    assert(Array.from(positions.array).every(Number.isFinite), 'geometry positions must be finite');
    if (object.isInstancedMesh) instances += object.count;
  });
  assert(instances > 300, 'repeated scenery is batched into GPU instances');
  assert(meshCount < 1100, 'multi-floor interiors batch seated occupants and furniture within the mesh budget');
  // Celebration freezes route progress, brings every driver outside and keeps
  // launching after the old nine-second cutoff; continuing restores the city.
  const trafficBefore=globals.QuestCity.traffic.map(v=>v.distance);
  const walkingBefore=globals.QuestCity.crowd.map(p=>p.progress);
  run("game.state='celebration'; game.celebrationTime=performance.now()-15000; for(let i=0;i<25;i++)QuestCity.update(.05,null,null,true); render()");
  assert.deepEqual(globals.QuestCity.traffic.map(v=>v.distance),trafficBefore);
  assert.deepEqual(globals.QuestCity.crowd.map(p=>p.progress),walkingBefore);
  assert.equal(globals.QuestCity.celebrationMix,1);
  const fireworks=capturedScene.getObjectByName('district-fireworks');
  assert(fireworks.count>500,'the whole district launches a sustained fireworks display');
  assert(fireworks.count<=fireworks.instanceMatrix.count,'fireworks stay inside allocated capacity');
  assert(Array.from(fireworks.instanceMatrix.array).every(Number.isFinite));
  const drivers=globals.QuestCity.traffic.map(v=>capturedScene.getObjectByName('celebrating-driver-'+v.id));
  assert(drivers.every(p=>p.visible && p.userData.launcher.visible),'car and motorcycle drivers join the celebration');
  run("game.state='playing'; QuestCity.update(.05); render()");
  assert.equal(fireworks.count,0,'continuing immediately ends fireworks');
  assert.deepEqual(globals.QuestCity.traffic.map(v=>v.distance),trafficBefore,'vehicles wait for drivers to reboard');
  run('for(let i=0;i<40;i++)QuestCity.update(.05); render()');
  assert.equal(globals.QuestCity.celebrationMix,0);
  assert(drivers.every(p=>!p.visible),'drivers return to their vehicles');
  assert(globals.QuestCity.traffic.some((v,i)=>v.distance!==trafficBefore[i]),'traffic resumes');
  assert(globals.QuestCity.crowd.some((p,i)=>p.progress!==walkingBefore[i]),'pedestrians resume their routes');
  for (const [width, height] of [[1440,900], [390,844], [844,390]]) {
    globals.innerWidth = width; globals.innerHeight = height;
    for (const callback of listeners.get('resize')) callback();
    globals.QuestGame.startGame();
    for (let i = 0; i < 3; i++) run('render(); updateUI()');
    const p = globals.QuestWorld3D.project(28 * 32, 18 * 32);
    assert(Number.isFinite(p.x) && Number.isFinite(p.y));
    const ratio = (capturedCamera.right - capturedCamera.left) / (capturedCamera.top - capturedCamera.bottom);
    assert(Math.abs(ratio - width / height) < 1e-9, 'camera matches viewport aspect ratio');
  }
  console.log(`PASS: quests, story completion/deduplication, traffic yielding/queues, 3-minute city simulation, movement, dialog, help, language, portal, real scene geometry and 3 viewport projections. ${meshCount} meshes; ${instances} batched objects. GPU/browser rendering was not tested.`);
})().catch(error => { console.error(error); process.exitCode = 1; });

