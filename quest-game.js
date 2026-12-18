/* AFFAN QUEST — "Production Down": Affan guides the player through a broken release. */

const TILE = 32;
const MAP_W = 56;
const MAP_H = 36;
const T = {
  GRASS: 0, PATH: 1, TREE: 2, FLOWER: 4, STONE: 7, BUSH: 3,
  WATER: 5, LANTERN: 8, BRIDGE: 9, COBBLE: 10, SAND: 11, FLOWERBED: 12
};
const SOLID_TILES = new Set([T.TREE, T.WATER, T.LANTERN]);

// ===== MAP =====
const MAP = [];
(function buildCityMap() {
  for (let y = 0; y < MAP_H; y++) {
    MAP.push(Array.from({ length: MAP_W }, (_, x) =>
      x === 0 || y === 0 || x === MAP_W - 1 || y === MAP_H - 1 ? T.TREE : T.COBBLE));
  }
  // Roads form a loop around a pedestrian plaza. T.PATH is asphalt here.
  for (let x = 3; x <= 53; x++) {
    for (const y of [12,13,14,27,28,29]) MAP[y][x] = T.PATH;
  }
  for (let y = 12; y <= 29; y++) {
    for (const x of [3,4,5,51,52,53]) MAP[y][x] = T.PATH;
  }
  // Pocket gardens; the surrounding pavements stay open for pedestrians.
  for (const [x,y] of [[10,19],[11,19],[10,20],[11,20],[39,19],[40,19],[39,20],[40,20]]) MAP[y][x] = T.GRASS;
  for (const [x,y] of [[10,19],[40,19],[16,8],[29,8],[42,8],[20,31],[37,32]]) MAP[y][x] = T.TREE;
  for (const [x,y] of [[10,11],[22,11],[35,11],[48,11],[10,26],[22,26],[37,26],[49,26]]) MAP[y][x] = T.LANTERN;
})();

// ===== BUILDINGS — 4×3 minimalist, NPCs sit beside =====
const BUILDINGS = [
  { id: 'stockbit',   name: 'Stockbit',     tag: 'FINTECH',    x: 5,  y: 4,  w: 4, h: 3, color: '#1a8a4a', logo: 'S', pin: 1 },
  { id: 'telkom-uni', name: 'Telkom University', tag: 'EDUCATION',  x: 18, y: 4,  w: 4, h: 3, color: '#d94c3d', logo: 'T', pin: 2 },
  { id: 'telkom-id',  name: 'Telkom Indonesia', tag: 'TELCO',      x: 31, y: 4,  w: 4, h: 3, color: '#4a7090', logo: 'T', pin: 3 },
  { id: 'extra',      name: 'Production',   tag: 'PROD',       x: 44, y: 4,  w: 4, h: 3, color: '#8a7e68', logo: 'P', pin: 6 },
  { id: 'kb-bank',    name: 'KB Bukopin',   tag: 'BANKING',    x: 10, y: 30, w: 4, h: 3, color: '#c9962a', logo: 'B', pin: 4 },
  { id: 'mediarumu',  name: 'MEDIARūMU',    tag: 'CREATIVE',   x: 28, y: 30, w: 4, h: 3, color: '#a378c4', logo: 'M', pin: 5 },
  { id: 'cxo',        name: 'CXO – CT Corp', tag: 'PRODUCT',   x: 43, y: 30, w: 4, h: 3, color: '#2f5f86', logo: 'C', pin: 7 }
];

const buildingMask = {};
BUILDINGS.forEach(b => {
  for (let y = b.y; y < b.y + b.h; y++)
    for (let x = b.x; x < b.x + b.w; x++)
      buildingMask[`${x},${y}`] = b;
});


const SIGNPOST = { x: 28, y: 18 };

// ===== Release check =====
// A new build lands in the development environment and breaks the district. Affan
// walks the player through it: switch on his AI agents, fix the bug they find at
// each place he has worked (he tells his story there), run the regression, then
// deploy the release to production.
const SYSTEMS = [
  { id: 'ai',   x: 28, y: 21.6, color: '#7d8cff', title: 'AI AGENTS',  sub: 'TESTS WRITTEN BY AI', short: 'AI Agents' },
  { id: 'auto', x: 36, y: 20,   color: '#4fd1a5', title: 'REGRESSION', sub: 'PLAYWRIGHT · APPIUM', short: 'Regression' }
];
// One bug per building Affan worked or studied at, standing in front of its door.
const SITES = [
  { id: 'stockbit',   building: 'stockbit',   x: 10.4, y: 5.7 },
  { id: 'telkom-uni', building: 'telkom-uni', x: 23.4, y: 5.7 },
  { id: 'telkom-id',  building: 'telkom-id',  x: 36.4, y: 5.7 },
  { id: 'kb-bank',    building: 'kb-bank',    x: 15.4, y: 31.6 },
  { id: 'mediarumu',  building: 'mediarumu',  x: 33.4, y: 31.6 },
  { id: 'cxo',        building: 'cxo',        x: 48.4, y: 31.6 }
];
// The release gate in front of the Production building (the old construction site).
const DEPLOY = { id: 'deploy', x: 46.8, y: 8.5, color: '#4fd1a5' };
const SITE_LOGOS = { stockbit: 'assets/logos/stockbit.svg', 'telkom-uni': 'assets/logos/telkom-university.png',
  'telkom-id': 'assets/logos/telkom-indonesia.png', 'kb-bank': 'assets/logos/kb-bukopin-large.png', mediarumu: 'assets/logos/mediarumu.png', cxo: 'assets/logos/cxo-media.png' };
const HEAL = Object.fromEntries([
  ...SYSTEMS.map(s => [s.id, { x: s.x, y: s.y }]),
  ['deploy', { x: DEPLOY.x, y: DEPLOY.y }],
  ...SITES.map(s => ['site:' + s.id, { x: s.x, y: s.y }])
]);
const FIX_MS = 1300;
const START = { x: 24, y: 23 };

const particles = [];
function emitParticles(px, py, opts = {}) {
  const { count = 14, colors = ['#c97e8a', '#fff', '#a01030'], speed = 120, life = 0.6 } = opts;
  for (let i = 0; i < count; i++) {
    const ang = (Math.PI * 2 * i) / count + Math.random() * 0.5;
    const sp = speed * (0.4 + Math.random() * 0.6);
    particles.push({ x: px, y: py, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 30,
      life: life * (0.6 + Math.random() * 0.6), maxLife: life,
      color: colors[Math.floor(Math.random() * colors.length)], size: 2 + Math.random() * 2 });
  }
}

// ===== STATE =====
const game = {
  state: 'title',
  step: 'title',
  celebrationTime: 0,
  player: { x: START.x * TILE, y: START.y * TILE, dir: 'up', moving: false, frame: 0, animTime: 0 },
  keys: new Set(),
  near: null,
  joystick: { active: false, dx: 0, dy: 0 },
  chaosStart: 0,
  heal: new Map(),          // 'ai' | 'auto' | 'deploy' | 'site:<id>' → performance.now() when healed
  fixing: null,             // { id, start } while the tests run at a bug site
  target: null,             // the site Affan is heading to
  guide: { x: START.x + 1.6, y: START.y + 0.4, angle: 0, moving: false, wave: true, visible: false, path: [], hold: 0 },
  startTime: 0,
  finishedAt: 0,
  moveFrom: null
};
function healTime(key) { return game.heal.has(key) ? game.heal.get(key) : null; }
function fixedCount() { return SITES.filter(s => game.heal.has('site:' + s.id)).length; }
function siteCard(id) { return questText(`mission.sites.${id}`); }
function questText(key) { return window.QuestI18n.t(key); }
function isTouch() { return document.body.classList.contains('is-touch'); }

// ===== Collision =====
function isSolid(px, py) {
  if (window.QuestCity.blocksPlayer((px+10)/TILE,(py+19)/TILE)) return true;
  const corners = [[px + 3, py + 14], [px + 17, py + 14], [px + 3, py + 25], [px + 17, py + 25]];
  for (const [cx, cy] of corners) {
    const tx = Math.floor(cx / TILE), ty = Math.floor(cy / TILE);
    if (tx < 0 || ty < 0 || tx >= MAP_W || ty >= MAP_H) return true;
    if (SOLID_TILES.has(MAP[ty][tx])) return true;
    if (buildingMask[`${tx},${ty}`]) return true;
  }
  const sx = SIGNPOST.x * TILE + 12, sy = SIGNPOST.y * TILE + 14;
  if (Math.abs(sx - (px + 10)) < 45 && Math.abs(sy - (py + 19)) < 35) return true;
  for (const sys of SYSTEMS) {
    if (Math.abs(sys.x * TILE - (px + 10)) < 26 && Math.abs(sys.y * TILE - (py + 19)) < 18) return true;
  }
  return false;
}
const feet = () => ({ x: (game.player.x + 10) / TILE, y: (game.player.y + 19) / TILE });

// ===== Affan, the guide =====
// He plans a route around everything in the district (buildings, lamp posts, benches,
// trees, gardens, the pavilion and the consoles), keeping a clear margin from each,
// on a half-tile grid, then straightens it so he walks natural lines.
function corridor(y) { return y < 12 ? 9.8 : y > 27 ? 25.6 : y; }
const NAV = (() => {
  const R = 2, W = MAP_W * R, H = MAP_H * R, block = new Uint8Array(W * H);
  const mark = (x0, y0, x1, y1, pad) => {
    for (let gy = Math.max(0, Math.floor((y0 - pad) * R)); gy < Math.min(H, Math.ceil((y1 + pad) * R)); gy++)
      for (let gx = Math.max(0, Math.floor((x0 - pad) * R)); gx < Math.min(W, Math.ceil((x1 + pad) * R)); gx++) block[gy * W + gx] = 1;
  };
  mark(0, 0, MAP_W, 1.4, 0); mark(0, MAP_H - 1.4, MAP_W, MAP_H, 0); mark(0, 0, 1.4, MAP_H, 0); mark(MAP_W - 1.4, 0, MAP_W, MAP_H, 0);
  for (let y = 1; y < MAP_H - 1; y++) for (let x = 1; x < MAP_W - 1; x++) {
    const t = MAP[y][x];
    if (t === T.LANTERN) { mark(x + .4, y + .4, x + .6, y + .6, .8); mark(x + .5, y + .4, x + 1.2, y + .6, .4); }
    else if (t === T.TREE) mark(x + .05, y + .05, x + .95, y + .95, .55);
    else if (t === T.GRASS || t === T.WATER) mark(x, y, x + 1, y + 1, .35);
  }
  for (const b of BUILDINGS) mark(b.x, b.y, b.x + b.w, b.y + b.h, .5);
  for (const [x, y] of [[12,20],[38,20],[23,19],[33,19]]) mark(x - .73, y - .3, x + .73, y + .25, .6);
  mark(SIGNPOST.x + .38 - 1.6, SIGNPOST.y + .44 - 1.18, SIGNPOST.x + .38 + 1.6, SIGNPOST.y + .44 + 1.18, .5);
  for (const sys of SYSTEMS) mark(sys.x - .85, sys.y - .65, sys.x + .85, sys.y + .65, .5);
  const cell = (x, y) => [Math.max(0, Math.min(W - 1, Math.floor(x * R))), Math.max(0, Math.min(H - 1, Math.floor(y * R)))];
  const free = (gx, gy) => gx >= 0 && gy >= 0 && gx < W && gy < H && !block[gy * W + gx];
  // Nearest open cell, for a start or goal that sits inside a margin.
  function open(gx, gy) {
    if (free(gx, gy)) return [gx, gy];
    for (let r = 1; r < 12; r++) {
      let best = null, bd = Infinity;
      for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) !== r || !free(gx + dx, gy + dy)) continue;
        const d = dx * dx + dy * dy; if (d < bd) { bd = d; best = [gx + dx, gy + dy]; }
      }
      if (best) return best;
    }
    return null;
  }
  function clear(ax, ay, bx, by) {
    const n = Math.ceil(Math.hypot(bx - ax, by - ay) * R * 3);
    for (let i = 1; i < n; i++) { const [gx, gy] = cell(ax + (bx - ax) * i / n, ay + (by - ay) * i / n); if (!free(gx, gy)) return false; }
    return true;
  }
  function find(sx, sy, tx, ty) {
    const a = open(...cell(sx, sy)), b = open(...cell(tx, ty));
    if (!a || !b) return null;
    const start = a[1] * W + a[0], goal = b[1] * W + b[0];
    const g = new Float32Array(W * H).fill(Infinity), from = new Int32Array(W * H).fill(-1), done = new Uint8Array(W * H);
    const heap = [], push = (i, f) => { heap.push([f, i]); let k = heap.length - 1; while (k) { const p = (k - 1) >> 1; if (heap[p][0] <= heap[k][0]) break; [heap[p], heap[k]] = [heap[k], heap[p]]; k = p; } };
    const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; let k = 0; for (;;) { const l = 2 * k + 1, r = l + 1; let m = k; if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (r < heap.length && heap[r][0] < heap[m][0]) m = r; if (m === k) break; [heap[m], heap[k]] = [heap[k], heap[m]]; k = m; } } return top[1]; };
    const h = i => Math.hypot(i % W - b[0], ((i / W) | 0) - b[1]);
    g[start] = 0; push(start, h(start));
    while (heap.length) {
      const i = pop(); if (done[i]) continue; done[i] = 1; if (i === goal) break;
      const x = i % W, y = (i / W) | 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        if ((!dx && !dy) || !free(x + dx, y + dy)) continue;
        if (dx && dy && (!free(x + dx, y) || !free(x, y + dy))) continue;
        const j = (y + dy) * W + x + dx, cost = g[i] + (dx && dy ? Math.SQRT2 : 1);
        if (cost < g[j]) { g[j] = cost; from[j] = i; push(j, cost + h(j)); }
      }
    }
    if (from[goal] < 0 && goal !== start) return null;
    const cells = []; for (let i = goal; i >= 0; i = from[i]) cells.push({ x: (i % W + .5) / R, y: (((i / W) | 0) + .5) / R });
    cells.reverse();
    // String-pull: keep only the corners he cannot see past.
    const pts = [{ x: sx, y: sy }, ...cells, { x: tx, y: ty }], out = [];
    let k = 0;
    while (k < pts.length - 1) {
      let j = pts.length - 1;
      while (j > k + 1 && !clear(pts[k].x, pts[k].y, pts[j].x, pts[j].y)) j--;
      out.push(pts[j]); k = j;
    }
    return out;
  }
  return { find };
})();
function guideTo(x, y) {
  const g = game.guide;
  g.following = false;
  const path = NAV.find(g.x, g.y, x, y);
  if (path) { g.path = path; return; }
  const cy = corridor(g.y), fallback = [];
  if (Math.abs(cy - g.y) > 0.1) fallback.push({ x: g.x, y: cy });
  fallback.push({ x, y: cy }, { x, y });
  g.path = fallback;
}
function updateGuide(dt) {
  const g = game.guide, f = feet();
  const toPlayer = Math.hypot(f.x - g.x, f.y - g.y);
  if (game.step === 'free' && g.visible && !g.stay && !g.path.length && toPlayer > 5 && performance.now() > (g.followAt || 0)) {
    g.followAt = performance.now() + 1200;
    guideTo(f.x + (g.x < f.x ? -1.3 : 1.3), f.y);
    g.following = true;
  }
  if (g.path.length && performance.now() > g.hold) {
    // Wait when the player falls far behind; hurry when they are already ahead.
    const goal = g.path[g.path.length - 1];
    const playerAhead = Math.hypot(goal.x - f.x, goal.y - f.y) < Math.hypot(goal.x - g.x, goal.y - g.y);
    if (toPlayer > 8 && !playerAhead && !g.following) { g.moving = false; g.angle = Math.atan2(f.x - g.x, f.y - g.y); g.wave = true; return; }
    const p = g.path[0], dx = p.x - g.x, dy = p.y - g.y, d = Math.hypot(dx, dy), step = ((playerAhead || g.following) && toPlayer > 4 ? 7 : 4.3) * dt;
    if (d <= step) { g.x = p.x; g.y = p.y; g.path.shift(); if (!g.path.length) g.following = false; }
    else { g.x += dx / d * step; g.y += dy / d * step; }
    g.moving = true; g.wave = false; g.angle = Math.atan2(dx, dy);
  } else {
    g.moving = false;
    if (toPlayer > 0.5) g.angle = Math.atan2(f.x - g.x, f.y - g.y);
    g.wave = toPlayer > 3;
  }
}

// ===== Walk and talk: the player and Affan stroll the district while chatting =====
// A loop along the open plaza; both walk it at a relaxed pace, Affan at the
// player's shoulder. The camera follows the player as usual.
const STROLL = [{ x: 9, y: 17.2 }, { x: 46, y: 17.2 }, { x: 46, y: 23.2 }, { x: 9, y: 23.2 }]; // clear of trees and benches
const stroll = { walking: false, leg: 0, back: 'playing' };
function enterChat() {
  // Only once the player is out in the district (not behind the title screen).
  const title = document.getElementById('title-screen');
  if (!['playing', 'celebration'].includes(game.state) || !window.QuestWorld3D || (title && !title.classList.contains('hide'))) return false;
  resetAllInput();
  stroll.back = 'playing'; stroll.walking = false;
  game.state = 'chat'; game.player.moving = false;
  const f = feet();
  Object.assign(game.guide, { x: f.x + 1.1, y: f.y + 0.1, visible: true, path: [], moving: false, wave: true, quiet: true });
  document.body.classList.add('talking');
  return true;
}
function startStroll() {
  if (game.state !== 'chat' || stroll.walking) return;
  // Join the loop at the nearest corner.
  const f = feet();
  let best = 1e9;
  STROLL.forEach((p, i) => { const d = Math.hypot(p.x - f.x, p.y - f.y); if (d < best) { best = d; stroll.leg = i; } });
  stroll.walking = true;
}
function exitChat() {
  stroll.walking = false;
  document.body.classList.remove('talking');
  if (game.state !== 'chat') return;
  game.state = stroll.back; game.player.moving = false;
  freePlayer();
  // After a chat Affan stays where they parted instead of tagging along.
  Object.assign(game.guide, { moving: false, wave: true, quiet: false, path: [], following: false, stay: true });
  game.step = 'free'; say('bye');
  resetAllInput();
}
// The stroll ignores obstacles, so it can end inside a tree or bench: step out to
// the nearest open spot.
function freePlayer() {
  const p = game.player;
  if (!isSolid(p.x, p.y)) return;
  for (let r = 4; r <= 96; r += 4) {
    for (let a = 0; a < 16; a++) {
      const x = p.x + Math.cos(a / 16 * Math.PI * 2) * r, y = p.y + Math.sin(a / 16 * Math.PI * 2) * r;
      if (!isSolid(x, y)) { p.x = x; p.y = y; return; }
    }
  }
}
function updateStroll(dt) {
  const g = game.guide, p = game.player, f = feet();
  if (!stroll.walking) {
    p.moving = false; g.moving = false; g.wave = true;
    g.angle = Math.atan2(f.x - g.x, f.y - g.y);
    return;
  }
  const goal = STROLL[stroll.leg], dx = goal.x - f.x, dy = goal.y - f.y, d = Math.hypot(dx, dy);
  if (d < 0.12) { stroll.leg = (stroll.leg + 1) % STROLL.length; return; }
  const ux = dx / d, uy = dy / d, step = Math.min(d, 1.9 * dt);
  p.x += ux * step * TILE; p.y += uy * step * TILE; p.moving = true;
  p.dir = Math.abs(ux) > Math.abs(uy) ? (ux < 0 ? 'left' : 'right') : (uy < 0 ? 'up' : 'down');
  // Affan walks beside the player, half a step back, on the side facing the camera
  // (south when walking east or west), so both stay visible.
  let sx = -uy, sy = ux;
  if (sy < -0.01 || (Math.abs(sy) <= 0.01 && sx < 0)) { sx = -sx; sy = -sy; }
  const tx = f.x + ux * (step - 0.45) + sx * 0.95, ty = f.y + uy * (step - 0.45) + sy * 0.95;
  const gx = tx - g.x, gy = ty - g.y, gd = Math.hypot(gx, gy), gs = Math.min(gd, (gd > 0.4 ? 3.2 : 2.1) * dt);
  if (gd > 0.001) { g.x += gx / gd * gs; g.y += gy / gd * gs; }
  g.moving = gd > 0.02; g.wave = false; g.angle = Math.atan2(ux, uy);
}
function chatPositions() {
  const f = feet();
  return { me: { x: f.x * TILE, y: f.y * TILE }, affan: { x: game.guide.x * TILE, y: game.guide.y * TILE } };
}

let sayTimer = null, sayKey = '', quietTimer = null, coachHint = null;
// Shows a line in Affan's speech bubble; `hint` adds a control coach (move | act).
function say(key, vars = {}, hint = null) {
  const bubble = document.getElementById('guide-bubble');
  if (!bubble) return;
  let html = questText(`mission.say.${key}`);
  for (const [k, v] of Object.entries(vars)) html = html.replaceAll(`{${k}}`, v);
  sayKey = key + JSON.stringify(vars);
  // The closing thank-you fades away so Affan's bubble doesn't trail the player forever.
  game.guide.quiet = false; clearTimeout(quietTimer);
  if (key === 'free' || key === 'bye') quietTimer = setTimeout(() => { game.guide.quiet = true; }, 6000);
  bubble.querySelector('.gb-name').innerHTML = `Affan <span>${questText('mission.role')}</span>`;
  const text = bubble.querySelector('.gb-text');
  const hintEl = bubble.querySelector('.gb-hint');
  hintEl.innerHTML = hint ? coachHTML(hint) : '';
  coachHint = hint;
  syncCoach();
  clearInterval(sayTimer);
  const plain = html.replace(/<[^>]+>/g, '');
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) { text.innerHTML = html; return; }
  let i = 0; text.textContent = '';
  sayTimer = setInterval(() => {
    i += 2;
    if (i >= plain.length) { clearInterval(sayTimer); text.innerHTML = html; return; }
    text.textContent = plain.slice(0, i);
    if (i % 6 === 0) window.GameAudio?.dialogTick?.();
  }, 18);
  if (window.GameAudio) window.GameAudio.dialogOpen?.();
}
function coachHTML(hint) {
  if (hint === 'move') return isTouch()
    ? `<span class="coach-ico">🕹</span>${questText('mission.coach.moveTouch')}`
    : `<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd><span class="or">/</span><kbd>↑</kbd><kbd>←</kbd><kbd>↓</kbd><kbd>→</kbd>${questText('mission.coach.move')}`;
  return isTouch()
    ? `<kbd>E</kbd>${questText('mission.coach.actTouch')}`
    : `<kbd>E</kbd>${questText('mission.coach.act')}`;
}
// The E coach only shows while there is actually something to act on.
function syncCoach() {
  const hintEl = document.querySelector('#guide-bubble .gb-hint');
  if (!hintEl) return;
  const show = coachHint === 'move' || (coachHint === 'act' && !!game.near);
  if (hintEl.hidden === show) hintEl.hidden = !show;
  document.body.classList.toggle('coach-move', coachHint === 'move');
  document.body.classList.toggle('coach-act', show && coachHint === 'act');
}
function clearCoach() {
  coachHint = null;
  syncCoach();
}

// ===== Mission flow =====
let introTimers = [];
function runIntro() {
  game.state = 'intro'; game.step = 'intro';
  const overlay = document.getElementById('deploy-overlay');
  overlay.innerHTML = `<div class="deploy-card"><div class="deploy-line">🛠 ${questText('mission.deploy')}</div><div class="deploy-bar"><i></i></div></div>`;
  overlay.className = 'deploy-overlay';
  introTimers = [
    setTimeout(() => overlay.classList.add('show', 'running'), 300),
    setTimeout(breakCity, 2300),
    setTimeout(endIntro, 4300)
  ];
}
function breakCity() {
  if (game.chaosStart) return;
  game.chaosStart = performance.now();
  const overlay = document.getElementById('deploy-overlay');
  overlay.classList.add('show', 'down');
  overlay.innerHTML = `<div class="deploy-card"><div class="deploy-alert">${questText('mission.alert')}</div><div class="deploy-sub">${questText('mission.down')}</div></div>`;
  window.GameAudio?.catchBug?.();
}
function endIntro() {
  if (game.state !== 'intro') return;
  introTimers.forEach(clearTimeout); introTimers = [];
  breakCity();
  document.getElementById('deploy-overlay').className = 'deploy-overlay';
  game.state = 'playing'; game.step = 'move';
  const f = feet();
  game.moveFrom = { ...f };
  Object.assign(game.guide, { x: f.x + 1.6, y: f.y + 0.2, visible: true, path: [], wave: true });
  document.body.classList.add('guide-on');
  // Affan introduces himself and the release on a full dialog screen first.
  openStory('intro', () => say('move', {}, 'move'));
}
function advanceMission() {
  const f = feet();
  if (game.step === 'move' && Math.hypot(f.x - game.moveFrom.x, f.y - game.moveFrom.y) > 1.4) {
    game.step = 'to-ai';
    const ai = SYSTEMS[0];
    guideTo(ai.x + 1.4, ai.y + 0.9);
    say('follow');
  }
  if (game.step === 'to-ai' && game.near?.target?.id === 'ai' && !game.aiPrompted) {
    game.aiPrompted = true;
    say('pressAi', {}, 'act');
  }
  if (game.step === 'scan' && performance.now() > game.guide.hold) nextObjective(true);
}
function nextObjective(first) {
  const f = feet();
  const open = SITES.filter(s => !game.heal.has('site:' + s.id));
  if (!open.length) {
    game.step = 'to-regress'; game.target = null;
    const auto = SYSTEMS[1];
    guideTo(auto.x + 1.4, auto.y + 0.9);
    say('regress', {}, 'act');
    return;
  }
  game.step = 'hunt';
  game.target = open.reduce((a, b) => Math.hypot(a.x - f.x, a.y - f.y) <= Math.hypot(b.x - f.x, b.y - f.y) ? a : b);
  guideTo(game.target.x + 1.3, game.target.y + 0.3);
  say(first ? 'firstBug' : 'nextBug', { company: siteCard(game.target.id).title }, first ? 'act' : null);
}
function installAI() {
  if (game.heal.has('ai')) return;
  game.heal.set('ai', performance.now());
  game.step = 'scan'; game.guide.hold = performance.now() + 5200;
  clearCoach();
  window.GameAudio?.questUpdate?.();
  emitParticles(SYSTEMS[0].x * TILE, SYSTEMS[0].y * TILE, { count: 30, colors: ['#7d8cff', '#ffffff'], speed: 170, life: 0.9 });
  say('scan');
}
function startFix(site) {
  game.state = 'fixing';
  game.fixing = { id: site.id, start: performance.now() };
  resetAllInput(); clearCoach();
  window.GameAudio?.dialogOpen?.();
}
function finishFix() {
  const site = SITES.find(s => s.id === game.fixing.id);
  game.fixing = null; game.state = 'playing';
  game.heal.set('site:' + site.id, performance.now());
  window.GameAudio?.questUpdate?.();
  emitParticles(site.x * TILE, site.y * TILE, { count: 26, colors: ['#7ff0a6', '#ffffff'], speed: 160, life: 0.8 });
  game.step = 'story';
  // Let the repaired building and its card pop first, then Affan tells the story.
  setTimeout(() => { if (game.step === 'story') openStory(site.id, () => nextObjective(false)); }, 1100);
}
function runRegression() {
  if (game.heal.has('auto')) return;
  game.heal.set('auto', performance.now());
  game.step = 'to-deploy';
  clearCoach();
  window.GameAudio?.questUpdate?.();
  emitParticles(SYSTEMS[1].x * TILE, SYSTEMS[1].y * TILE, { count: 34, colors: ['#4fd1a5', '#ffffff'], speed: 180, life: 1 });
  guideTo(DEPLOY.x + 1.3, DEPLOY.y + 0.3);
  say('toDeploy', {}, 'act');
}
// Everything is green in development: ship it, then celebrate in production.
function deployProduction() {
  if (game.heal.has('deploy') || game.state !== 'playing') return;
  game.state = 'deploying'; game.step = 'deploying';
  resetAllInput(); clearCoach();
  clearTimeout(reportTimer); document.querySelector('.quest-log')?.classList.add('minimized');
  const overlay = document.getElementById('deploy-overlay');
  overlay.innerHTML = `<div class="deploy-card"><div class="deploy-line">🚀 ${questText('mission.prodDeploy')}</div><div class="deploy-bar"><i></i></div></div>`;
  overlay.className = 'deploy-overlay prod';
  requestAnimationFrame(() => overlay.classList.add('show', 'running'));
  window.GameAudio?.dialogOpen?.();
  setTimeout(() => {
    game.heal.set('deploy', performance.now());
    game.finishedAt = Date.now(); game.step = 'done';
    overlay.classList.remove('running'); overlay.classList.add('live');
    overlay.innerHTML = `<div class="deploy-card"><div class="deploy-alert ok">${questText('mission.prodLive')}</div></div>`;
    emitParticles(DEPLOY.x * TILE, DEPLOY.y * TILE, { count: 40, colors: ['#4fd1a5', '#ffffff', '#ffd66b'], speed: 190, life: 1.1 });
    window.GameAudio?.questUpdate?.();
  }, 2600);
  setTimeout(() => {
    overlay.className = 'deploy-overlay';
    game.state = 'celebration'; game.celebrationTime = performance.now();
    window.GameAudio?.celebrate?.();
  }, 5200);
  setTimeout(() => openStory('final', openFinale), 8800);
}
function elapsedLabel() {
  const s = Math.max(1, Math.round((game.finishedAt - game.startTime) / 1000));
  return s < 60 ? s + 's' : Math.floor(s / 60) + 'm ' + String(s % 60).padStart(2, '0') + 's';
}
// ===== Story dialog =====
// A full-screen, old-school RPG dialog: Affan's portrait beside a text box that
// types each page out. E / Enter / Space / click continues, Esc skips.
let story = null;
function storyData(key) {
  const d = questText('mission.dialog.' + key);
  const card = SITES.some(s => s.id === key) ? siteCard(key) : null;
  return { pages: d.pages, title: card ? card.title : d.title, sub: card ? card.role : d.sub, logo: SITE_LOGOS[key] || '' };
}
function openStory(key, onDone) {
  const el = document.getElementById('story-dialog');
  if (!el) { onDone?.(); return; }
  story = { key, page: 0, onDone, typing: null, back: game.state === 'dialog' ? 'playing' : game.state };
  game.state = 'dialog';
  resetAllInput(); clearCoach();
  el.hidden = false;
  requestAnimationFrame(() => el.classList.add('show'));
  document.body.classList.add('dialog-open');
  window.GameAudio?.dialogOpen?.();
  renderStory();
  document.getElementById('sd-next')?.focus({ preventScroll: true });
}
function renderStory(retype = true) {
  if (!story) return;
  const d = storyData(story.key), el = document.getElementById('story-dialog');
  const logo = el.querySelector('#sd-logo');
  logo.hidden = !d.logo; if (d.logo) logo.src = d.logo;
  el.querySelector('#sd-title').textContent = d.title;
  el.querySelector('#sd-sub').textContent = d.sub;
  el.querySelector('#sd-role').textContent = questText('mission.role');
  el.querySelector('#sd-skip').textContent = questText('mission.dialogUi.skip');
  el.querySelector('#sd-skip').hidden = story.page >= d.pages.length - 1;
  const last = story.page >= d.pages.length - 1;
  el.querySelector('#sd-next').innerHTML = `${questText(last ? 'mission.dialogUi.done' : 'mission.dialogUi.next')} <span aria-hidden="true">▶</span>`;
  el.querySelector('#sd-hint').innerHTML = isTouch() ? '' : `<kbd>E</kbd> ${questText('mission.dialogUi.hint')}`;
  el.querySelector('#sd-dots').innerHTML = d.pages.map((_, i) => `<i class="${i === story.page ? 'on' : i < story.page ? 'seen' : ''}"></i>`).join('');
  const text = el.querySelector('#sd-text'), html = d.pages[story.page];
  clearInterval(story.typing); story.typing = null;
  el.classList.remove('talking');
  if (!retype || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) { text.innerHTML = html; return; }
  // Type the plain text, then swap in the formatted line.
  const plain = html.replace(/<[^>]+>/g, '');
  let i = 0; text.textContent = '';
  el.classList.add('talking');
  story.typing = setInterval(() => {
    i += 2;
    if (i >= plain.length) { finishTyping(); return; }
    text.textContent = plain.slice(0, i);
    if (i % 8 === 0) window.GameAudio?.dialogTick?.();
  }, 16);
}
function finishTyping() {
  if (!story) return;
  clearInterval(story.typing); story.typing = null;
  const el = document.getElementById('story-dialog');
  el.querySelector('#sd-text').innerHTML = storyData(story.key).pages[story.page];
  el.classList.remove('talking');
}
function advanceStory() {
  if (!story) return;
  if (story.typing) { finishTyping(); return; }
  story.page++;
  if (story.page >= storyData(story.key).pages.length) closeStory();
  else renderStory();
}
function closeStory() {
  if (!story) return;
  clearInterval(story.typing);
  const el = document.getElementById('story-dialog'), done = story.onDone, back = story.back;
  story = null;
  // Hand keyboard focus back to the game so the next E goes to the world.
  if (el.contains?.(document.activeElement)) document.activeElement.blur?.();
  el.classList.remove('show', 'talking');
  setTimeout(() => { if (!story) el.hidden = true; }, 250);
  document.body.classList.remove('dialog-open');
  game.state = back === 'celebration' || back === 'deploying' ? back : 'playing';
  resetAllInput();
  done?.();
}
document.getElementById('sd-next')?.addEventListener('click', e => { e.stopPropagation(); advanceStory(); });
document.getElementById('sd-skip')?.addEventListener('click', e => { e.stopPropagation(); closeStory(); });
document.getElementById('story-dialog')?.addEventListener('click', e => {
  if (!e.target.closest('button')) advanceStory();
});

function openFinale() {
  window.QuestExperience.finale({ time: elapsedLabel(), bugs: SITES.length },
    () => { game.step = 'free'; say('free'); openCareer(); }, () => { game.state = 'playing'; game.step = 'free'; say('free'); });
}
function openCareer() {
  if (game.state === 'info') closeInfoModal();
  resetAllInput(); const back = game.state === 'celebration' ? 'playing' : game.state; game.state = 'cv';
  window.QuestExperience.openCV(() => { game.state = back === 'cv' ? 'playing' : back; resetAllInput(); });
}

// ===== Update =====
function update(dt) {
  if (game.state === 'fixing' && performance.now() - game.fixing.start >= FIX_MS) finishFix();
  if (game.state === 'chat') { updateStroll(dt); return; }
  if (game.state !== 'playing') return;

  // Held keys stay held until their keyup. (A timeout here used to drop a key that was
  // still down: macOS only repeats the last key pressed, so W+D lost W after 0.8 s.)
  // Lost keyups are handled by blur, visibility and the Cmd/Ctrl/Alt rules below.
  let dx = 0, dy = 0;
  if (game.keys.has('arrowup') || game.keys.has('w')) dy -= 1;
  if (game.keys.has('arrowdown') || game.keys.has('s')) dy += 1;
  if (game.keys.has('arrowleft') || game.keys.has('a')) dx -= 1;
  if (game.keys.has('arrowright') || game.keys.has('d')) dx += 1;
  if (game.joystick.active) { dx = game.joystick.dx; dy = game.joystick.dy; }
  if (dx || dy) {
    if (Math.abs(dx) > Math.abs(dy)) game.player.dir = dx < 0 ? 'left' : 'right';
    else game.player.dir = dy < 0 ? 'up' : 'down';
  }
  if (dx && dy && !game.joystick.active) { dx *= 0.707; dy *= 0.707; }
  const moving = Math.abs(dx) > 0.05 || Math.abs(dy) > 0.05;
  game.player.moving = moving;
  if (moving) {
    const speed = 155;
    const nx = game.player.x + dx * speed * dt, ny = game.player.y + dy * speed * dt;
    // Standing inside something (a tree, a bench) must never trap the player.
    const stuck = isSolid(game.player.x, game.player.y);
    if (stuck || !isSolid(nx, game.player.y)) game.player.x = nx;
    if (stuck || !isSolid(game.player.x, ny)) game.player.y = ny;
    game.player.animTime += dt;
    if (game.player.animTime > 0.13) {
      game.player.animTime = 0; game.player.frame = (game.player.frame + 1) % 2;
      window.GameAudio?.footstep?.();
    }
  } else game.player.frame = 0;

  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.life -= dt;
    if (p.life <= 0) { particles.splice(i, 1); continue; }
    p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 240 * dt; p.vx *= 0.96;
  }

  // What the player can act on right now.
  const f = feet();
  game.near = null;
  let best = 1e9;
  const consider = (d, near) => { if (d < best) { best = d; game.near = near; } };
  const ai = SYSTEMS[0], auto = SYSTEMS[1];
  if (!game.heal.has('ai') && game.step !== 'intro') {
    const d = Math.hypot(ai.x - f.x, ai.y - f.y);
    if (d < 1.9) consider(d, { type: 'system', target: ai, label: questText('mission.prompt.ai') });
  }
  if (game.heal.has('ai')) for (const site of SITES) {
    if (game.heal.has('site:' + site.id)) continue;
    const d = Math.hypot(site.x - f.x, site.y - f.y);
    if (d < 1.6) consider(d, { type: 'site', target: site, label: questText('mission.prompt.fix') });
  }
  if (fixedCount() === SITES.length && !game.heal.has('auto')) {
    const d = Math.hypot(auto.x - f.x, auto.y - f.y);
    if (d < 1.9) consider(d, { type: 'system', target: auto, label: questText('mission.prompt.regress') });
  }
  if (game.heal.has('auto') && !game.heal.has('deploy')) {
    const d = Math.hypot(DEPLOY.x - f.x, DEPLOY.y - f.y);
    if (d < 1.9) consider(d, { type: 'deploy', target: DEPLOY, label: questText('mission.prompt.deploy') });
  }
  if (game.step === 'free' && game.guide.visible && window.QuestChat) {
    const g = game.guide, d = Math.hypot(g.x - f.x, g.y - f.y);
    if (d < 1.8) consider(d, { type: 'talk', target: { x: g.x, y: g.y - 0.6 }, label: questText('mission.prompt.talk') });
  }
  syncCoach();
  updateGuide(dt);
  advanceMission();
}

// ===== Render =====
let worldWasReady = false;
function currentTarget() {
  if (game.state !== 'playing') return null;
  let t = null;
  if (game.step === 'move') return null;
  if (game.step === 'to-ai') t = SYSTEMS[0];
  else if (game.step === 'hunt' || game.step === 'story') t = game.target;
  else if (game.step === 'to-regress') t = SYSTEMS[1];
  else if (game.step === 'to-deploy') t = DEPLOY;
  if (!t || (game.step === 'story' && game.heal.has('site:' + t.id))) return null;
  return { x: t.x * TILE, y: t.y * TILE };
}
function render() {
  if (window.QuestWorld3D) {
    worldWasReady = true;
    window.QuestWorld3D.render(game, currentTarget());
    return;
  }
  if (worldWasReady) { worldWasReady = false; showWorldUnavailable(); }
}
function showWorldUnavailable() {
  const el = document.getElementById('world-unavailable');
  if (!el || el.dataset.shown === 'true') return;
  el.dataset.shown = 'true';
  const id = window.QuestI18n.current === 'id';
  el.querySelector('.wu-title').textContent = id ? 'Dunia 3D tidak bisa dimuat' : 'The 3D world could not load';
  el.querySelector('.wu-text').innerHTML = id
    ? 'Halaman ini butuh <b>WebGL2</b>. Coba browser lain (Chrome, Edge, Firefox, atau Safari versi baru), atau nyalakan akselerasi hardware di pengaturan browser.'
    : 'This page needs <b>WebGL2</b>. Try a recent Chrome, Edge, Firefox, or Safari, or turn on hardware acceleration in your browser settings.';
  el.style.display = 'grid';
}

function interact() {
  const t = game.near;
  if (!t || game.state !== 'playing') return;
  if (t.type === 'system' && t.target.id === 'ai') installAI();
  else if (t.type === 'system' && t.target.id === 'auto') runRegression();
  else if (t.type === 'site') startFix(t.target);
  else if (t.type === 'deploy') deployProduction();
  else if (t.type === 'talk') window.openCrispChat?.();
}

// ===== UI =====
function updateGuideBubble() {
  const bubble = document.getElementById('guide-bubble');
  if (!bubble) return;
  const show = game.guide.visible && !game.guide.quiet && game.state === 'playing' && game.step !== 'story' && !document.body.classList.contains('experience-open');
  bubble.classList.toggle('show', show);
  if (!show) return;
  const g = game.guide;
  const w = bubble.offsetWidth, h = bubble.offsetHeight, pad = 10;
  const top = (document.querySelector('.hud-top')?.getBoundingClientRect().bottom || 60) + 8;
  const place = (x, y, tail) => {
    bubble.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
    for (const t of ['down', 'left', 'right']) bubble.classList.toggle('tail-' + t, tail === t);
  };
  // Phones: the bubble docks under the HUD so it never hides the target.
  if (innerWidth < 700) {
    // While Affan tells a story its card sits up top, so he speaks from below.
    if (game.step === 'story') {
      place((innerWidth - w) / 2, innerHeight - 170 - h, null);
      return;
    }
    const log = document.querySelector('.quest-log')?.getBoundingClientRect();
    place((innerWidth - w) / 2, Math.max(top, log && log.height ? log.bottom + 8 : top), null);
    return;
  }
  const head = window.QuestWorld3D?.project(g.x * TILE, g.y * TILE, 1.5);
  if (!head) return;
  // Standing by the objective: talk from the side, so the console or bug stays visible.
  const target = currentTarget();
  const nearTarget = !g.moving && (game.step === 'story' || (target && Math.hypot(target.x / TILE - g.x, target.y / TILE - g.y) < 3.5));
  if (nearTarget) {
    const right = head.x + 28, left = head.x - 28 - w;
    const y = Math.max(top, Math.min(innerHeight - h - pad, head.y - h * 0.55));
    bubble.style.setProperty('--tail-y', Math.max(16, Math.min(h - 16, head.y - y)) + 'px');
    if (right + w < innerWidth - pad) return place(right, y, 'left');
    if (left > pad) return place(left, y, 'right');
  }
  const above = window.QuestWorld3D?.project(g.x * TILE, g.y * TILE, 2.15) || head;
  const x = Math.max(pad, Math.min(innerWidth - w - pad, above.x - w / 2));
  const y = above.y - h - 14;
  bubble.style.setProperty('--tail', Math.max(18, Math.min(w - 18, above.x - x)) + 'px');
  place(x, Math.max(top, Math.min(innerHeight - h - pad, y)), y >= top ? 'down' : null);
}
// The chaos tint fades as bugs get fixed; the talk button appears after the deploy.
function updateCityStatus() {
  const overlay = document.getElementById('chaos-overlay');
  if (overlay) {
    const started = !!game.chaosStart && game.state !== 'title', green = game.heal.has('auto');
    const opacity = started && !green ? String(0.35 + 0.55 * (1 - fixedCount() / SITES.length)) : '0';
    if (overlay.style.opacity !== opacity) overlay.style.opacity = opacity;
    overlay.classList.toggle('pulse', started && !green);
  }
  const talkBtn = document.getElementById('talk-btn');
  if (talkBtn) {
    const on = game.heal.has('deploy') && game.state === 'playing' && !!window.QuestChat;
    if (talkBtn.hidden === on) talkBtn.hidden = !on;
    const label = questText('hud.talk');
    if (talkBtn.dataset.label !== label) { talkBtn.dataset.label = label; talkBtn.querySelector('.talk-label').textContent = label; talkBtn.setAttribute('aria-label', questText('mission.prompt.talk')); }
  }
}


function updateReport() {
  const scanned = game.heal.has('ai'), live = game.heal.has('auto');
  // Rebuild only when something the list shows has changed, not every frame.
  const key = [window.QuestI18n.current, scanned, live, game.heal.has('deploy'), SITES.indexOf(game.target),
    ...SITES.map(site => game.heal.has('site:' + site.id))].join();
  if (key === lastReport) return;
  lastReport = key;
  const ql = document.getElementById('quest-list');
  // One tidy line per item: a status mark, a short label. Only the bug Affan is
  // heading to shows what is wrong, on a second muted line.
  const row = (state, check, text, detail = '') => `<div class="quest ${state}"><span class="check">${check}</span>`
    + `<span class="qt">${text}</span>${detail ? `<span class="qd">${detail}</span>` : ''}</div>`;
  const tag = i => `<span class="qtag">BUG-0${i + 1}</span>`;
  const rows = [];
  rows.push(scanned ? row('done', '✓', questText('mission.report.aiDone'))
    : row('active', '▸', questText('mission.report.ai')));
  SITES.forEach((site, i) => {
    const card = siteCard(site.id), fixed = game.heal.has('site:' + site.id);
    if (fixed) rows.push(row('done', '✓', `${tag(i)}${card.title}`));
    else if (scanned) {
      const current = game.target === site;
      rows.push(row(current ? 'active bug' : 'open bug', '<i></i>', `${tag(i)}${card.title}`, current ? card.bug : ''));
    }
    else if (i === 0) rows.push(row('locked', '○', questText('mission.report.unscanned').replace('{n}', SITES.length)));
  });
  rows.push(live ? row('done', '✓', questText('mission.report.regressDone'))
    : row(fixedCount() === SITES.length ? 'active' : 'locked', '○', questText('mission.report.regress')));
  rows.push(game.heal.has('deploy') ? row('done', '🚀', questText('mission.report.deployDone'))
    : row(live ? 'active' : 'locked', '○', questText('mission.report.deploy')));
  const html = rows.join('');
  if (ql.innerHTML !== html) { ql.innerHTML = html; flashReport(); }
  const title = document.getElementById('quest-title'), progress = document.getElementById('quest-progress');
  const tt = questText('mission.report.title'), pt = `${fixedCount()}/${SITES.length}`;
  if (title.textContent !== tt) title.textContent = tt;
  if (progress.textContent !== pt) progress.textContent = pt;
}
let lastReport = '';
// The test report opens for a few seconds whenever it changes, then tucks itself
// away. Phones keep the compact chip. Opening it by hand cancels the auto-close.
let reportTimer = null;
function flashReport() {
  const panel = document.querySelector('.quest-log');
  // The deploy cinematic and celebration keep the screen clear.
  if (!panel || innerWidth < 900 || ['deploying', 'celebration'].includes(game.state)) return;
  panel.classList.remove('minimized');
  clearTimeout(reportTimer);
  reportTimer = setTimeout(() => panel.classList.add('minimized'), 4500);
}
function updateUI() {
  updateCityStatus();
  updateGuideBubble();
  if (game.state !== 'title') updateReport();
  const promptEl = document.getElementById('interact-prompt');
  const fixing = game.state === 'fixing' && game.fixing;
  if ((game.state === 'playing' && game.near) || fixing) {
    const target = fixing ? SITES.find(s => s.id === game.fixing.id) : game.near.target;
    const p = window.QuestWorld3D?.project(target.x * TILE, target.y * TILE + 34, 0);
    if (p) {
      promptEl.style.display = 'block';
      promptEl.style.left = p.x + 'px'; promptEl.style.top = p.y + 'px';
      promptEl.style.transform = 'translateX(-50%)';
      if (fixing) {
        // Build the progress bar once per run, then only move its fill.
        if (promptEl.dataset.mode !== 'run' + game.fixing.start) {
          promptEl.dataset.mode = 'run' + game.fixing.start;
          promptEl.innerHTML = `${questText('mission.prompt.running')} <span class="run-bar"><i></i></span>`;
        }
        const k = Math.min(1, (performance.now() - game.fixing.start) / FIX_MS);
        promptEl.querySelector('.run-bar i').style.width = Math.round(k * 100) + '%';
      } else {
        const label = `[E] ${game.near.label}`;
        if (promptEl.dataset.mode !== label) { promptEl.dataset.mode = label; promptEl.textContent = label; }
      }
      promptEl.classList.toggle('coach', !fixing && document.body.classList.contains('coach-act'));
    } else promptEl.style.display = 'none';
  } else promptEl.style.display = 'none';
}


// ===== About Affan =====
function openInfoModal() {
  window.QuestExperience?.close();
  resetAllInput();
  game.state = 'info';
  document.getElementById('info-modal').style.display = 'flex';
  renderInfoModal();
}

function closeInfoModal() {
  game.state = 'playing';
  document.getElementById('info-modal').style.display = 'none';
}

function renderInfoModal() {
  const t = window.QuestI18n.t.bind(window.QuestI18n);
  document.getElementById('info-label').textContent = t('info.label');
  document.getElementById('info-summary').innerHTML = t('info.summary');
  document.getElementById('contact-email').textContent = t('info.contact.email');
  document.getElementById('contact-linkedin').textContent = t('info.contact.linkedin');
  document.getElementById('contact-origin').textContent = t('info.contact.origin');
  document.getElementById('contact-edu').textContent = t('info.contact.edu');
  document.getElementById('info-cta').textContent = t('info.contactBtn');
  document.getElementById('education-value').textContent = t('info.education');
  document.getElementById('info-skills-title').textContent = t('info.skillsTitle');
  const skills = t('info.skills');
  document.getElementById('info-skills').innerHTML = Array.isArray(skills)
    ? skills.map(([k, v]) => `<div class="skill-row"><span class="k">${k}</span><span class="v">${v}</span></div>`).join('') : '';
  document.getElementById('info-cv').textContent = window.QuestI18n.current==='id'?'Lihat CV Affan':'View Affan’s CV';
}

function renderTitleScreen() {
  const t = window.QuestI18n.t.bind(window.QuestI18n);
  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  const setHTML = (id, val) => { const el = document.getElementById(id); if (el) el.innerHTML = val; };
  set('title-subtitle', t('title.subtitle'));
  set('title-start', t('title.start'));
  set('title-resume', t('title.resume'));
  set('greeter-name', t('greeter.name'));
  set('greeter-role', t('greeter.role'));
  setHTML('greeter-text', t('greeter.text'));
  set('greeter-play-label', t('greeter.play'));
  set('greeter-play-sub', t('greeter.playSub'));
  set('greeter-resume-label', t('greeter.resume'));
  set('greeter-resume-sub', t('greeter.resumeSub'));
  reserveGreeterSpace();
  placeGreeterBubble();
  set('title-version', t('title.version'));


}

// ===== Input =====
const MOVE_KEYS = ['arrowup','arrowdown','arrowleft','arrowright','w','a','s','d'];
function clearMovementKeys() {
  for (const k of MOVE_KEYS) game.keys.delete(k);
}
window.addEventListener('keydown', e => {
  // Ignore typing in inputs (the Crisp chat box, for example).
  const tgt = e.target;
  if (tgt && (tgt.tagName === 'INPUT' || tgt.tagName === 'TEXTAREA' || tgt.isContentEditable)) return;
  // The OS often swallows the keyup after Cmd/Ctrl/Alt shortcuts, which would leave a key stuck.
  if (e.metaKey || e.ctrlKey || e.altKey) { clearMovementKeys(); return; }
  if (['cv', 'celebration', 'fixing', 'deploying'].includes(game.state)) return;
  // Read the physical key for the action keys, so E still works with Caps Lock,
  // another keyboard layout or an input method switched on.
  const byCode = { KeyE: 'e', KeyW: 'w', KeyA: 'a', KeyS: 's', KeyD: 'd', Space: ' ', Enter: 'enter', NumpadEnter: 'enter' }[e.code];
  const k = byCode || e.key.toLowerCase();
  if (game.state === 'title') {
    // The bubble's own buttons handle Enter; before it appears, any key skips the walk.
    const bubble = document.getElementById('greeter-bubble');
    if (bubble?.hidden) window.QuestWorld3D?.skipGreeter?.();
    else if (k === '1') startGame();
    else if (k === '2') document.getElementById('greeter-resume')?.click();
    return;
  }
  if (game.state === 'intro') { if (['enter', ' ', 'e', 'escape'].includes(k)) endIntro(); return; }
  if (game.state === 'dialog') {
    if (['enter', ' ', 'e', 'arrowright'].includes(k)) { e.preventDefault(); if (!e.repeat) advanceStory(); }
    else if (k === 'escape') closeStory();
    return;
  }
  if (game.state === 'info') { if (k === 'escape' || k === 'e') closeInfoModal(); return; }
  if (['arrowup','arrowdown','arrowleft','arrowright',' '].includes(k)) e.preventDefault();
  game.keys.add(k);
  if (k === 'e' || k === 'enter' || k === ' ') interact();
});
window.addEventListener('keyup', e => {
  // macOS sends no keyup for keys released while Cmd was down.
  if (e.key === 'Meta' || e.key === 'Control' || e.key === 'Alt') { clearMovementKeys(); return; }
  const byCode = { KeyW: 'w', KeyA: 'a', KeyS: 's', KeyD: 'd' }[e.code];
  game.keys.delete(e.key.toLowerCase()); if (byCode) game.keys.delete(byCode);
});

// Reset input when focus leaves the page, so nothing walks by itself.
function resetAllInput() {
  game.keys.clear();
  game.joystick.active = false; game.joystick.dx = 0; game.joystick.dy = 0;
  const stick = document.querySelector('.dpad .stick');
  if (stick) stick.style.transform = 'translate(0, 0)';
}
window.addEventListener('blur', resetAllInput);
document.addEventListener('visibilitychange', () => { if (document.hidden) resetAllInput(); });
const inputSurface = document.getElementById('game-root');
inputSurface.addEventListener('click', () => {
  if (game.state === 'intro') endIntro();
  else if (game.state === 'playing' && game.near) interact();
});
inputSurface.addEventListener('mousedown', () => {
  game.joystick.active = false; game.joystick.dx = 0; game.joystick.dy = 0;
  clearMovementKeys();
});
document.getElementById('deploy-overlay')?.addEventListener('click', () => { if (game.state === 'intro') endIntro(); });

// ===== Joystick =====
function setupJoystick() {
  const dpad = document.querySelector('.dpad');
  const stick = document.querySelector('.dpad .stick');
  if (!dpad) return;
  let touchId = null;
  let cx, cy;
  function start(e) {
    const r = dpad.getBoundingClientRect();
    // Safety: if the dpad is hidden (display:none on desktop), its rect is all zeros.
    // Don't activate the joystick in that case — otherwise clicking anywhere computes
    // a positive dx/dy from (0,0) and the player walks to the bottom-right by itself.
    if (r.width === 0 || r.height === 0) return;
    const t = e.touches ? e.touches[0] : e;
    touchId = e.touches ? t.identifier : 'mouse';
    cx = r.left + r.width / 2;
    cy = r.top + r.height / 2;
    game.joystick.active = true;
    move(e);
    e.preventDefault();
  }
  function move(e) {
    let t;
    if (e.touches) {
      for (const tc of e.touches) if (tc.identifier === touchId) { t = tc; break; }
      if (!t) return;
    } else t = e;
    const dx = t.clientX - cx;
    const dy = t.clientY - cy;
    const d = Math.hypot(dx, dy);
    const max = 40;
    const nx = d > max ? dx / d * max : dx;
    const ny = d > max ? dy / d * max : dy;
    stick.style.transform = `translate(${nx}px, ${ny}px)`;
    game.joystick.dx = nx / max;
    game.joystick.dy = ny / max;
  }
  function end() {
    touchId = null;
    game.joystick.active = false;
    game.joystick.dx = 0;
    game.joystick.dy = 0;
    stick.style.transform = 'translate(0, 0)';
  }
  dpad.addEventListener('touchstart', start, { passive: false });
  dpad.addEventListener('touchmove', move, { passive: false });
  dpad.addEventListener('touchend', end);
  dpad.addEventListener('touchcancel', end);
  // Safety nets: if the touch ends or cancels anywhere (not just on the dpad),
  // make sure the joystick resets. Without this, the player can "walk by itself"
  // on mobile when the finger lifts off the dpad area.
  window.addEventListener('touchend', e => {
    if (touchId === null || touchId === 'mouse') return;
    let stillThere = false;
    for (const tc of e.touches) if (tc.identifier === touchId) { stillThere = true; break; }
    if (!stillThere) end();
  });
  window.addEventListener('touchcancel', () => { if (touchId !== null && touchId !== 'mouse') end(); });
  dpad.addEventListener('mousedown', start);
  window.addEventListener('mousemove', e => { if (game.joystick.active && touchId === 'mouse') move(e); });
  window.addEventListener('mouseup', () => { if (touchId === 'mouse') end(); });
}


// ===== Loop =====
let lastT = 0;
function loop(t) {
  // Schedule the next frame first, so one failing frame can't freeze the world.
  requestAnimationFrame(loop);
  const dt = Math.min(0.05, (t - lastT) / 1000);
  lastT = t;
  try {
    window.QuestCity.update(dt,
      game.state === 'title' ? null : { x: (game.player.x+10) / TILE, z: (game.player.y+19) / TILE },
      null, game.state === 'celebration');
    update(dt);
    render();
    updateUI();
  } catch (error) {
    if (!loop.reported) { loop.reported = true; console.error('Frame failed; continuing.', error); }
  }
}

// ===== Title greeter: the 3D guide walks up, then this bubble offers the choice =====
// Where the big title text actually is (text extents, not its full-width boxes).
function titleTextRects() {
  return [...document.querySelectorAll('#title-screen .world-eyebrow, #title-screen .title-3d-line, #title-screen .title-subtitle-3d')]
    .map(el => { const range = document.createRange(); range.selectNodeContents(el); return range.getBoundingClientRect(); })
    .filter(r => r.width && r.height);
}

// Places the bubble next to the guide without ever covering the title: above
// the head, else left or right of it. If no spot is free (short screens), the
// title fades out while the guide is talking.
// On phones the bubble sits above the guide. Measure it (even before it shows)
// and tell the 3D world where the guide's hair and feet must land.
function reserveGreeterSpace() {
  const bubble = document.getElementById('greeter-bubble');
  if (!bubble || !window.QuestWorld3D?.setGreeterFrame) return;
  if (innerWidth / innerHeight >= 0.9) { window.QuestWorld3D.setGreeterFrame(null); return; }
  const wasHidden = bubble.hidden;
  if (wasHidden) { bubble.style.visibility = 'hidden'; bubble.hidden = false; }
  const h = bubble.offsetHeight;
  if (wasHidden) { bubble.hidden = true; bubble.style.visibility = ''; }
  const header = [...document.querySelectorAll('#title-screen .world-brand, #title-screen .title-lang')]
    .map(el => el.getBoundingClientRect().bottom).filter(Number.isFinite);
  const top = Math.max(76, ...header.map(b => b + 16));
  const caption = document.querySelector('#title-screen .world-caption')?.getBoundingClientRect();
  const floor = caption && caption.top > innerHeight / 2 ? caption.top - 14 : innerHeight - 40;
  window.QuestWorld3D.setGreeterFrame({ headY: top + h + 22, feetY: floor });
}

function placeGreeterBubble() {
  const bubble = document.getElementById('greeter-bubble');
  const screen = document.getElementById('title-screen');
  if (!bubble || bubble.hidden || !screen) return;
  const anchor = window.QuestWorld3D?.greeterAnchor?.();
  const narrow = innerWidth / innerHeight < 0.9;
  const header = [...document.querySelectorAll('#title-screen .world-brand, #title-screen .title-lang')]
    .map(el => el.getBoundingClientRect().bottom).filter(Number.isFinite);
  const w = bubble.offsetWidth, h = bubble.offsetHeight, pad = 12, gap = 18;
  const top = Math.max(76, ...header.map(b => b + 16));
  const clampX = x => Math.max(pad, Math.min(innerWidth - w - pad, x));
  const clampY = y => Math.max(top, Math.min(innerHeight - h - pad, y));
  const spots = [];
  if (anchor) {
    const r = anchor.r || 40;
    spots.push({ tail: 'down', x: clampX(anchor.x - w / 2), y: anchor.y - h - gap, ok: anchor.y - h - gap >= top });
    if (!narrow) {
      const left = anchor.x - r - gap - w, right = anchor.x + r + gap;
      spots.push({ tail: 'right', x: left, y: clampY(anchor.y - h * 0.4), ok: left >= pad });
      spots.push({ tail: 'left', x: right, y: clampY(anchor.y - h * 0.4), ok: right + w <= innerWidth - pad });
    }
  } else spots.push({ tail: '', x: clampX((innerWidth - w) / 2), y: clampY(innerHeight * 0.3), ok: true });
  const titles = narrow ? [] : titleTextRects();
  const hitsTitle = p => titles.some(t => p.x < t.right + 20 && p.x + w > t.left - 20 && p.y < t.bottom + 12 && p.y + h > t.top - 12);
  const spot = spots.find(p => p.ok && !hitsTitle(p)) || spots.find(p => p.ok) || { ...spots[0], y: clampY(spots[0].y) };
  screen.classList.toggle('title-yield', !narrow && hitsTitle(spot));
  bubble.style.left = spot.x + 'px'; bubble.style.top = spot.y + 'px';
  if (anchor) bubble.style.setProperty('--tail', (spot.tail === 'down' ? anchor.x - spot.x : anchor.y - spot.y) + 'px');
  for (const t of ['down', 'right', 'left']) bubble.classList.toggle('tail-' + t, spot.tail === t);
}

function showGreeter() {
  if (game.state !== 'title') return;
  const bubble = document.getElementById('greeter-bubble');
  if (!bubble) return;
  if (!bubble.hidden) { placeGreeterBubble(); return; }
  bubble.hidden = false;
  document.getElementById('title-screen').classList.add('greeting');
  placeGreeterBubble();
  requestAnimationFrame(() => bubble.classList.add('show'));
  typeGreeterText();
  if (window.GameAudio) window.GameAudio.dialogOpen?.();
  // Keyboard users land on the first choice; touch screens would only see a stray focus ring.
  const touch = window.matchMedia?.('(pointer: coarse)').matches;
  if (!touch && document.activeElement === document.body) document.getElementById('greeter-play')?.focus({ preventScroll: true });
}

// Types the greeting like the in-game dialog, then reveals the choices.
function typeGreeterText() {
  const el = document.getElementById('greeter-text');
  const bubble = document.getElementById('greeter-bubble');
  if (!el || !bubble) return;
  const html = window.QuestI18n.t('greeter.text');
  const plain = html.replace(/<[^>]+>/g, '');
  clearInterval(window._greeterType);
  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (reduce) { el.innerHTML = html; bubble.classList.add('typed'); return; }
  bubble.classList.remove('typed');
  el.style.minHeight = el.offsetHeight + 'px';
  let i = 0;
  el.textContent = '';
  window._greeterType = setInterval(() => {
    i += 2;
    if (i >= plain.length) {
      clearInterval(window._greeterType);
      el.innerHTML = html; el.style.minHeight = '';
      bubble.classList.add('typed');
      return;
    }
    el.textContent = plain.slice(0, i);
  }, 18);
}

function hideGreeter() {
  clearInterval(window._greeterType);
  const bubble = document.getElementById('greeter-bubble');
  if (bubble) { bubble.hidden = true; bubble.classList.remove('show'); }
  document.getElementById('title-screen')?.classList.remove('greeting', 'title-yield');
}


function startGame() {
  hideGreeter();
  document.body.classList.add('is-playing');
  game.startTime = Date.now();
  document.getElementById('title-screen').classList.add('hide');
  setTimeout(() => { document.getElementById('title-screen').style.display = 'none'; }, 500);
  const ql = document.querySelector('.quest-log');
  // The test report starts as a chip; it opens briefly whenever progress is made.
  if (ql) ql.classList.add('minimized');
  if (window.GameAudio) window.GameAudio.start();
  runIntro();
}

function setLanguage(lang) {
  window.QuestI18n.setLang(lang);
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-lang-btn]').forEach(b => b.classList.toggle('active', b.dataset.langBtn === lang));
  renderTitleScreen();
  if (document.getElementById('greeter-bubble')?.hidden === false) typeGreeterText();
  if (game.state === 'info') renderInfoModal();
  if (story) renderStory(false);
  // Affan repeats his current line in the new language.
  const current = document.querySelector('#guide-bubble .gb-text');
  if (game.guide.visible && current) {
    const step = { move: ['move', 'move'], 'to-ai': [game.aiPrompted ? 'pressAi' : 'follow', game.aiPrompted ? 'act' : null], scan: ['scan'],
      'to-regress': ['regress', 'act'], 'to-deploy': ['toDeploy', 'act'], free: [game.guide.stay ? 'bye' : 'free'] }[game.step];
    if (step) say(step[0], {}, step[1] || null);
    else if (game.target && game.step === 'hunt') say('nextBug', { company: siteCard(game.target.id).title });
  }
}

function toggleMute() { window.GameAudio?.toggle(); }
function toggleQuestLog() {
  const ql = document.querySelector('.quest-log');
  clearTimeout(reportTimer);
  ql.classList.toggle('minimized');
  ql.classList.add('user-toggled');
}

function setupActionBtn() {
  const btn = document.getElementById('action-btn');
  if (!btn) return;
  const act = e => {
    e.preventDefault();
    if (game.state === 'intro') endIntro();
    else if (game.state === 'playing' && game.near) interact();
  };
  btn.addEventListener('touchstart', act);
  btn.addEventListener('click', act);
}

window.QuestGame = { openCV: () => openCareer(), openInfoModal, startGame, closeInfoModal, setLanguage, toggleMute, toggleQuestLog,
  enterChat, startStroll, exitChat, chatPositions };
window.QuestWorldData = () => ({ BUILDINGS, SIGNPOST, particles, SYSTEMS, SITES, HEAL, DEPLOY, healTime, siteCard });

document.addEventListener('DOMContentLoaded', () => {
  // Touch controls only on small touch screens; maxTouchPoints alone misfires on laptops.
  function applyTouchMode() {
    const smallScreen = window.innerWidth < 900;
    const hasTouch = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
    const noHover = window.matchMedia && window.matchMedia('(hover: none)').matches;
    document.body.classList.toggle('is-touch', smallScreen && (hasTouch || noHover));
  }
  applyTouchMode();
  window.addEventListener('resize', applyTouchMode);

  Promise.resolve(window.QuestWorldReady).then(() => {
    if (!window.QuestWorld3D) { showWorldUnavailable(); showGreeter(); }
  });
  // Tapping skips the guide's walk, and a slow or hidden tab still gets the bubble.
  document.getElementById('title-screen')?.addEventListener('pointerdown', () => window.QuestWorld3D?.skipGreeter?.());
  setTimeout(showGreeter, 7000);

  // The resume page links back with ?lang=id so the language carries over.
  if (/[?&]lang=id(&|$)/.test(window.location?.search || '')) setLanguage('id');
  else renderTitleScreen();
  setupJoystick();
  window.addEventListener('greeter:arrived', showGreeter);
  window.QuestWorldReady?.then?.(reserveGreeterSpace);
  window.addEventListener('resize', () => { reserveGreeterSpace(); placeGreeterBubble(); });
  setupActionBtn();
});

requestAnimationFrame(loop);
