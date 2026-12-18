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
    style: { display: 'none', setProperty() {} }, dataset: {}, children: [], textContent: '', innerHTML: '',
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
for (const file of ['quest-i18n.js', 'quest-city.js', 'quest-experience.js', 'quest-game.js']) {
  vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), context, { filename: file });
}
globals.GameAudio = new Proxy({}, { get: () => () => {} });
for (const callback of listeners.get('DOMContentLoaded') || []) callback();
// The mission: deploy intro → walk tutorial → AI scan → five fixes → regression → finale.
assert.equal(run('game.state'), 'title');
globals.QuestGame.startGame();
assert.equal(run('game.state'), 'intro', 'Play opens with the deploy intro');
assert(element('body').classList.contains('is-playing'));
run('endIntro()');
assert.equal(run('game.state'), 'dialog', 'Affan introduces the release on a full dialog screen');
assert.equal(run('story.key'), 'intro');
run('while (story) advanceStory()');
assert.equal(run('game.state'), 'playing');
assert.equal(run('game.step'), 'move');
assert(run('game.chaosStart > 0'), 'the release breaks the city');
assert(run('game.guide.visible'), 'Affan appears beside the player');
run("game.keys.add('w'); keyTime.set('w', Date.now()); for (let i = 0; i < 10; i++) update(0.05)");
assert(run('game.player.y < 23 * TILE'), 'movement still advances the player');
assert.equal(run('game.step'), 'to-ai', 'walking completes the movement tutorial');
run('resetAllInput()');
run('game.player.x = SITES[0].x*TILE-10; game.player.y = SITES[0].y*TILE-19+10; update(0.016)');
assert.notEqual(run('game.near?.type'), 'site', 'bugs stay hidden until the AI scan');
run('game.player.x = SYSTEMS[0].x*TILE-10; game.player.y = SYSTEMS[0].y*TILE-19+40; update(0.016)');
assert.equal(run('game.near?.target?.id'), 'ai');
run('interact()');
assert.equal(run('game.step'), 'scan');
assert.notEqual(run("healTime('ai')"), null);
run('game.guide.hold = 0; update(0.016)');
assert.equal(run('game.step'), 'hunt');
assert(run('SITES.includes(game.target)'), 'Affan heads to a bug');
assert(run('game.guide.path.length > 0'));
run('game.player.x = SYSTEMS[1].x*TILE-10; game.player.y = SYSTEMS[1].y*TILE-19+40; update(0.016)');
assert.equal(run('game.near'), null, 'regression waits for every bug');
run("SITES.forEach(site => { game.player.x = site.x*TILE-10; game.player.y = site.y*TILE-19+10; update(0.016); if (game.near?.type !== 'site') throw new Error('no fix prompt at ' + site.id); interact(); if (game.state !== 'fixing') throw new Error('tests did not start'); game.fixing.start -= FIX_MS; update(0.016); openStory(site.id, () => nextObjective(false)); if (game.state !== 'dialog') throw new Error('no story at ' + site.id); while (story) advanceStory(); })");
assert.equal(run('fixedCount()'), 6, 'every bug can be fixed');
assert.equal(run('game.step'), 'to-regress');
// Affan's routes never pass through a building.
run("globalThis.routeOk = true; for (const site of SITES) { game.guide.x = 28; game.guide.y = 22; guideTo(site.x + 1.3, site.y + 0.3); let prev = {x: game.guide.x, y: game.guide.y}; for (const p of game.guide.path) { for (let t = 0; t <= 1; t += 0.05) { const x = prev.x + (p.x - prev.x) * t, y = prev.y + (p.y - prev.y) * t; if (buildingMask[Math.floor(x) + ',' + Math.floor(y)]) routeOk = false; } prev = p; } }");
assert(run('routeOk'), 'guide routes avoid buildings');
run('game.player.x = SYSTEMS[1].x*TILE-10; game.player.y = SYSTEMS[1].y*TILE-19+40; update(0.016)');
assert.equal(run('game.near?.target?.id'), 'auto');
run('interact()');
assert.equal(run('game.step'), 'to-deploy', 'a green regression leads to the production deploy');
assert.notEqual(run("healTime('auto')"), null);
run('game.player.x = DEPLOY.x*TILE-10; game.player.y = DEPLOY.y*TILE-19+10; update(0.016)');
assert.equal(run('game.near?.type'), 'deploy');
run('interact()');
assert.equal(run('game.state'), 'deploying');
run("game.heal.set('deploy', performance.now()); game.state = 'celebration'; openStory('final', openFinale); while (story) advanceStory()");
assert(element('body').classList.contains('experience-open'), 'the finale report opens');
run('QuestExperience.close()');
assert.equal(run('game.state'), 'playing');
assert.equal(run('game.step'), 'free');
run('openInfoModal(); closeInfoModal()');
globals.QuestGame.setLanguage('id');
assert.equal(element('html').lang, 'id');
assert.match(run("questText('mission.dialog.stockbit.pages')[0]"), /Stockbit/);
assert.match(run("siteCard('kb-bank').role"), /IT Project Manager/);
assert.equal(run("questText('mission.role')"), 'Software Quality Assurance');
assert(run("SITES.every(s => questText('mission.dialog.' + s.id + '.pages').length >= 3)"), 'every company has a multi-page story');
globals.QuestGame.setLanguage('en');

// Citizens stop to talk, traffic yields and queues, and all routes stay on site.
run('globalThis.storyBefore = {x:QuestCity.stories[3].x,z:QuestCity.stories[3].z}; QuestCity.update(0.05, storyBefore, QuestCity.stories[3].id)');
assert.equal(run('QuestCity.stories[3].x'), run('storyBefore.x'));
assert.equal(run('QuestCity.stories[3].z'), run('storyBefore.z'));
assert.equal(run('QuestCity.stories[3].moving'), false);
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
    // The city scene has fog; overlays (storm vignette, rainbow) are drawn in a second pass.
    render(scene, camera) { if (scene.fog) { capturedScene = scene; capturedCamera = camera; frames++; } }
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
  console.log(`PASS: mission flow (intro dialog, tutorial, AI scan, 6 fixes with story dialogs, regression, production deploy, finale), guide routes, traffic yielding/queues, 3-minute city simulation, movement, language, real scene geometry and 3 viewport projections. ${meshCount} meshes; ${instances} batched objects. GPU/browser rendering was not tested.`);
})().catch(error => { console.error(error); process.exitCode = 1; });

