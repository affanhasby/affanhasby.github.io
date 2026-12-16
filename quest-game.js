/* AFFAN QUEST — Business district gameplay and Canvas fallback. */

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
  { id: 'extra',      name: 'Coming Soon',  tag: 'WIP',        x: 44, y: 4,  w: 4, h: 3, color: '#8a7e68', logo: '?', pin: 6 },
  { id: 'kb-bank',    name: 'KB Bukopin',   tag: 'BANKING',    x: 10, y: 30, w: 4, h: 3, color: '#c9962a', logo: 'B', pin: 4 },
  { id: 'mediarumu',  name: 'MEDIARūMU',    tag: 'CREATIVE',   x: 28, y: 30, w: 4, h: 3, color: '#a378c4', logo: 'M', pin: 5 }
];

const buildingMask = {};
BUILDINGS.forEach(b => {
  for (let y = b.y; y < b.y + b.h; y++)
    for (let x = b.x; x < b.x + b.w; x++)
      buildingMask[`${x},${y}`] = b;
});

// ===== NPCs — adjacent to buildings =====
const NPCS = [
  { id: 'stockbit-lead', x: 10, y: 5, color: '#a3c97e', avatar: 'QA' },
  { id: 'telkom-prof',   x: 23, y: 5, color: '#e09b9b', avatar: 'PD' },
  { id: 'telkom-id-mgr', x: 36, y: 5, color: '#9bb3d8', avatar: 'M' },
  { id: 'kb-pm',         x: 15, y: 31, color: '#e6cc92', avatar: 'PL' },
  { id: 'media-creative',x: 33, y: 31, color: '#bda0d4', avatar: 'CD' },
  { id: 'construction-guide',x: 49, y: 9, color: '#efbe67', avatar: '+' }
];

// Citizens share the original nine facts through conversation.
const FACT_PEOPLE = window.QuestCity.stories;

// ===== Bug system =====
const BUG_CAGE = { x: 50, y: 26 };
const bugs = [];
let bugSpawnTimer = 0;
let bugCaughtCount = 0;

function spawnBug() {
  bugs.push({
    id: 'bug-' + Date.now(),
    px: (12 + Math.random() * 30) * TILE,
    py: 22.5 * TILE,
    targetTx: 16, targetTy: 22.5,
    targetTimer: 0,
    caught: false, cageIdx: null
  });
}
spawnBug();

// ===== Particles =====
const particles = [];
function emitParticles(px, py, opts = {}) {
  const { count = 14, colors = ['#c97e8a', '#fff', '#a01030'], speed = 120, life = 0.6 } = opts;
  for (let i = 0; i < count; i++) {
    const ang = (Math.PI * 2 * i) / count + Math.random() * 0.5;
    const sp = speed * (0.4 + Math.random() * 0.6);
    particles.push({
      x: px, y: py,
      vx: Math.cos(ang) * sp,
      vy: Math.sin(ang) * sp - 30,
      life: life * (0.6 + Math.random() * 0.6),
      maxLife: life,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: 2 + Math.random() * 2
    });
  }
}

// ===== Achievement popups =====
const achievementsShown = new Set();
let activeAchievement = null;

function showAchievement(id, title, desc) {
  if (achievementsShown.has(id)) return;
  achievementsShown.add(id);
  activeAchievement = { title, desc, t: 4 };
  const el = document.getElementById('achievement-toast');
  el.querySelector('.title').textContent = title;
  el.querySelector('.desc').textContent = desc;
  el.classList.add('show');
  clearTimeout(window._achTO);
  window._achTO = setTimeout(() => el.classList.remove('show'), 4000);
  if (window.GameAudio) window.GameAudio.questUpdate();
}

// ===== Signpost & Portal =====
const SIGNPOST = { x: 28, y: 18 };
const PORTAL = { x: 4, y: 33 };
const CONSTRUCTION = { x: 49, y: 9 };

// Exploratory-testing side quest: deliberate defects hidden around the district.
// Positions are tile coordinates; the 3D world draws each glitch at the same spot.
const DEFECTS = [
  { id: 'typo',    key: 'BUG-101', severity: 'trivial',  x: 16.5, y: 24.5 },
  { id: 'clock',   key: 'BUG-102', severity: 'major',    x: 27.5, y: 9.6 },
  { id: 'lamp',    key: 'BUG-103', severity: 'minor',    x: 36,   y: 10.5 },
  { id: 'atm',     key: 'BUG-104', severity: 'critical', x: 8.6,  y: 32.6 }
];
// After a report, a technician repairs the defect in real time.
const DEFECT_FIX_MS = 5 * 60 * 1000;

// ===== STATE =====
const game = {
  state: 'title',
  celebrationSeen: false,
  celebrationTime: 0,
  player: { x: 28 * TILE, y: 22 * TILE, dir: 'down', moving: false, frame: 0, animTime: 0 },
  camera: { x: 0, y: 0 },
  keys: new Set(),
  dialog: null,
  near: null,
  metNpcs: new Set(),
  defectsFound: new Map(),     // defect id → time it was reported (Date.now())
  defectsAnnounced: new Set(),  // fixes already shown as a toast
  lastFixToast: 0,
  factsCollected: 0,
  portalTime: 0,
  joystick: { active: false, dx: 0, dy: 0 },
  questLogAttention: true,  // pulse for first 5s
  steps: 0,
  startTime: 0,
  lastActiveQuestId: null,
  hintShown: new Set(),
  hintTime: 0,
  quests: [
    { id: 'q1', done: false },
    { id: 'q2', done: false, count: 0, target: 3 },
    { id: 'q3', done: false },
    { id: 'q4', done: false },
    { id: 'q6', done: false, count: 0, target: 3 },
    { id: 'q7', done: false }
  ]
};

// ===== Collision =====
function isSolid(px, py) {
  if (window.QuestCity.blocksPlayer((px+10)/TILE,(py+19)/TILE)) return true;
  const corners = [[px + 3, py + 14], [px + 17, py + 14], [px + 3, py + 25], [px + 17, py + 25]];
  for (const [cx, cy] of corners) {
    const tx = Math.floor(cx / TILE);
    const ty = Math.floor(cy / TILE);
    if (tx < 0 || ty < 0 || tx >= MAP_W || ty >= MAP_H) return true;
    if (SOLID_TILES.has(MAP[ty][tx])) return true;
    if (buildingMask[`${tx},${ty}`]) return true;
  }
  for (const n of NPCS) {
    const dx = (n.x * TILE + 14) - (px + 10);
    const dy = (n.y * TILE + 18) - (py + 19);
    if (Math.abs(dx) < 14 && Math.abs(dy) < 12) return true;
  }
  const sx = SIGNPOST.x * TILE + 12;
  const sy = SIGNPOST.y * TILE + 14;
  if (Math.abs(sx - (px + 10)) < 45 && Math.abs(sy - (py + 19)) < 35) return true;
  const cx = BUG_CAGE.x * TILE + 16;
  const cy = BUG_CAGE.y * TILE + 16;
  if (Math.abs(cx - (px + 10)) < 18 && Math.abs(cy - (py + 19)) < 14) return true;
  return false;
}

// ===== Update =====
let bugTargetTimer = 0;
function update(dt) {
  if (game.state !== 'playing') return;

  // Auto-clear stuck movement keys (safety net for phantom keydown events
  // from OS gestures / accessibility features that fire arrow keys).
  const now = Date.now();
  for (const k of MOVE_KEYS) {
    if (game.keys.has(k)) {
      const t = keyTime.get(k) || 0;
      if (now - t > 800) { game.keys.delete(k); keyTime.delete(k); }
    }
  }

  let dx = 0, dy = 0;
  // Arrow keys + WASD. Auto-clear above mitigates phantom arrow events
  // from OS gestures (Chrome on Mac trackpad sometimes fires ArrowRight on click).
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

  const speed = 155;
  if (moving) {
    const nx = game.player.x + dx * speed * dt;
    const ny = game.player.y + dy * speed * dt;
    if (!isSolid(nx, game.player.y)) game.player.x = nx;
    if (!isSolid(game.player.x, ny)) game.player.y = ny;
    game.player.animTime += dt;
    if (game.player.animTime > 0.13) {
      game.player.animTime = 0;
      game.player.frame = (game.player.frame + 1) % 2;
      game.steps++;
      if (window.GameAudio) window.GameAudio.footstep();
    }
  } else game.player.frame = 0;

  // Malfunctioning delivery robots travel along the pedestrian service lane.
  bugTargetTimer -= dt;
  bugs.forEach(b => {
    if (b.caught) return;
    if (bugTargetTimer <= 0) {
      b.targetTx = 9 + Math.random() * 37;
      b.targetTy = 22.5;
    }
    const dx = b.targetTx * TILE - b.px, dy = b.targetTy * TILE - b.py;
    const distance = Math.hypot(dx, dy);
    if (distance > 4 && Math.hypot(b.px - game.player.x, b.py - game.player.y) > 42) {
      b.px += dx / distance * 30 * dt;
      b.py += dy / distance * 30 * dt;
    }
  });
  if (bugTargetTimer <= 0) bugTargetTimer = 4;

  bugSpawnTimer -= dt;
  const activeBugs = bugs.filter(b => !b.caught).length;
  if (activeBugs === 0 && bugSpawnTimer <= 0) {
    bugSpawnTimer = 12 + Math.random() * 8;
    spawnBug();
  }

  // Particles update
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.life -= dt;
    if (p.life <= 0) { particles.splice(i, 1); continue; }
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += 240 * dt; // gravity
    p.vx *= 0.96;
  }

  // Quest log attention timer
  if (game.questLogAttention) {
    if ((Date.now() - game.startTime) > 5000) {
      game.questLogAttention = false;
      const ql = document.querySelector('.quest-log');
      if (ql && !ql.classList.contains('user-toggled')) {
        ql.classList.add('minimized');
        ql.classList.remove('attention');
      }
    }
  }

  // Active quest change → show hint
  const active = getActiveQuest();
  if (active && active.id !== game.lastActiveQuestId) {
    game.lastActiveQuestId = active.id;
    // delay slightly so it doesn't pile on dialog close etc
    setTimeout(() => {
      if (game.state === 'playing' && getActiveQuest()?.id === active.id) showHintBanner(active.id);
    }, 600);
  }

  announceFixes();

  // Check all quests done
  if (game.quests.every(q => q.done) && !game.celebrationSeen) {
    finishJourney(); return;
  }

  // Find near
  game.near = null;
  let bd2 = 999;
  for (const n of NPCS) {
    const d = Math.hypot(n.x * TILE - game.player.x, n.y * TILE - game.player.y);
    if (d < 44 && d < bd2) { bd2 = d; game.near = { type: 'npc', target: n, label: questText('dialog.talk') }; }
  }
  for (const b of bugs) {
    if (b.caught) continue;
    const d = Math.hypot(b.px - game.player.x, b.py - game.player.y);
    if (d < 38 && d < bd2) { bd2 = d; game.near = { type: 'bug', target: b, label: questText('dialog.catch') }; }
  }
  for (const person of FACT_PEOPLE) {
    const distance = Math.hypot(person.x * TILE - game.player.x, person.z * TILE - game.player.y);
    if (distance < 48 && distance < bd2) {
      bd2 = distance; game.near = { type: 'fact-person', target: person, label: questText('dialog.talk') };
    }
  }
  for (const defect of DEFECTS) {
    if (game.defectsFound.has(defect.id)) continue;
    const distance = Math.hypot(defect.x * TILE - (game.player.x + 10), defect.y * TILE - (game.player.y + 19));
    if (distance < 58 && distance < bd2) {
      bd2 = distance; game.near = { type: 'defect', target: defect, label: questText('dialog.report') };
    }
  }
  const sd = Math.hypot(SIGNPOST.x * TILE - game.player.x, SIGNPOST.y * TILE - game.player.y);
  if (sd < 96 && sd < bd2) { bd2 = sd; game.near = { type: 'sign', label: questText('dialog.read') }; }
  const pd = Math.hypot((PORTAL.x * TILE + 16) - (game.player.x + 10), (PORTAL.y * TILE + 16) - (game.player.y + 12));
  if (pd < 32 && pd < bd2) { bd2 = pd; game.near = { type: 'portal', label: questText('dialog.enter') }; }
}

// Not named I: the Crisp chat script leaks a global `I = true`, which used to
// overwrite this helper and crash the game loop a second after load.
function questText(key) { return window.QuestI18n.t(key); }

// ===== Sequential quest helpers =====
function getActiveQuest() { return game.quests.find(q => !q.done); }
function canProgress(questId) {
  const idx = game.quests.findIndex(q => q.id === questId);
  for (let i = 0; i < idx; i++) if (!game.quests[i].done) return false;
  return true;
}
function getQuestTarget(quest) {
  if (!quest) return null;
  switch (quest.id) {
    case 'q1': {
      const n = NPCS.find(n => n.id === 'stockbit-lead');
      return { x: n.x * TILE + 14, y: n.y * TILE + 14 };
    }
    case 'q2': {
      const visited = ['stockbit-lead','construction-guide'];
      const candidates = NPCS.filter(n => !visited.includes(n.id) && !game.metNpcs.has(n.id));
      if (!candidates.length) return null;
      let best, bd = Infinity;
      for (const n of candidates) {
        const d = Math.hypot(n.x * TILE - game.player.x, n.y * TILE - game.player.y);
        if (d < bd) { bd = d; best = n; }
      }
      return { x: best.x * TILE + 14, y: best.y * TILE + 14 };
    }
    case 'q3': {
      const b = bugs.find(b => !b.caught);
      if (!b) return null;
      return { x: b.px + 10, y: b.py + 14 };
    }
    case 'q4': return { x: SIGNPOST.x * TILE + 14, y: SIGNPOST.y * TILE + 14 };
    case 'q7': return { x: CONSTRUCTION.x*TILE+14, y: CONSTRUCTION.y*TILE+14 };
    case 'q5': return { x: PORTAL.x * TILE + 16, y: PORTAL.y * TILE + 16 };
    case 'q6': {
      const o = FACT_PEOPLE.find(o => !o.heard);
      if (!o) return null;
      return { x: o.x * TILE + 10, y: o.z * TILE + 12 };
    }
  }
  return null;
}

function showHintBanner(questId) {
  const data = window.QuestI18n.t(`hints.${questId}`);
  if (!data || data === `hints.${questId}`) return;
  const el = document.getElementById('hint-banner');
  el.querySelector('#hint-label').textContent = window.QuestI18n.t('hints.label') || 'HINT';
  el.querySelector('#hint-text').innerHTML = data;
  // On mobile, alternate with quest-log so they don't overlap
  const isMobile = window.matchMedia('(max-width: 900px)').matches;
  el.style.top = '';
  if (isMobile) {
    const ql = document.querySelector('.quest-log');
    if (ql && !ql.classList.contains('minimized')) {
      ql.classList.add('minimized');
      ql.classList.remove('attention');
    }
    // Sit the hint below the minimized quest button instead of covering it.
    // The quest log animates its size for 0.3s, so measure again once it settles.
    const placeBelowQuestLog = () => {
      if (!ql) return;
      const qlBottom = ql.getBoundingClientRect().bottom;
      if (qlBottom > 0) el.style.top = Math.round(qlBottom + 8) + 'px';
    };
    placeBelowQuestLog();
    setTimeout(placeBelowQuestLog, 350);
  }
  el.classList.add('show');
  clearTimeout(window._hintTO);
  window._hintTO = setTimeout(() => el.classList.remove('show'), 5000);
}

function showFactToast(id) {
  const data = window.QuestI18n.t(`facts.${id}`);
  const el = document.getElementById('fact-toast');
  el.querySelector('.label').textContent = data.label;
  el.querySelector('.text').innerHTML = data.text;
  el.classList.add('show');
  clearTimeout(window._factTO);
  window._factTO = setTimeout(() => el.classList.remove('show'), 3500);
}

// ===== Render =====
// The 3D diorama is the only renderer. When WebGL2 is missing — or the context
// is lost mid-session — we explain why instead of leaving a blank screen.
let worldWasReady = false;
function render() {
  if (window.QuestWorld3D) {
    worldWasReady = true;
    window.QuestWorld3D.render(game, bugs, getQuestTarget(getActiveQuest()));
    return;
  }
  if (worldWasReady) { worldWasReady = false; showWorldUnavailable(); }
}

function showWorldUnavailable() {
  const el = document.getElementById('world-unavailable');
  if (!el || el.dataset.shown === 'true') return;
  el.dataset.shown = 'true';
  const id = window.QuestI18n.current === 'id';
  el.querySelector('.wu-title').textContent = id
    ? 'Dunia 3D tidak bisa dimuat'
    : 'The 3D world could not load';
  el.querySelector('.wu-text').innerHTML = id
    ? 'Halaman ini butuh <b>WebGL2</b>. Coba browser lain (Chrome, Edge, Firefox, atau Safari versi baru), atau nyalakan akselerasi hardware di pengaturan browser.'
    : 'This page needs <b>WebGL2</b>. Try a recent Chrome, Edge, Firefox, or Safari, or turn on hardware acceleration in your browser settings.';
  el.style.display = 'grid';
}

// ===== Interactions =====
function interact() {
  if (!game.near) return;
  const t = game.near;
  if (t.type === 'npc') startDialog(t.target.id);
  else if (t.type === 'fact-person') startFactDialog(t.target);
  else if (t.type === 'bug') {
    t.target.caught = true;
    t.target.cageIdx = bugCaughtCount;
    bugCaughtCount++;
    bugSpawnTimer = 8 + Math.random() * 6;
    t.target.repairedAt = performance.now();
    if (window.GameAudio) window.GameAudio.catchBug();
    if (!game.metNpcs.has('bug')) startDialog('bug');
    const q3 = game.quests.find(q => q.id === 'q3');
    if (q3 && !q3.done) { q3.done = true; if (window.GameAudio) window.GameAudio.questUpdate(); }
  } else if (t.type === 'sign') openInfoModal();
  else if (t.type === 'portal') returnToTitle();
  else if (t.type === 'defect') reportDefect(t.target);
}

function defectState(id) {
  const reportedAt = game.defectsFound.get(id);
  if (reportedAt === undefined) return { status: 'open', remaining: DEFECT_FIX_MS, elapsed: 0 };
  const elapsed = Date.now() - reportedAt;
  if (elapsed >= DEFECT_FIX_MS) return { status: 'fixed', remaining: 0, elapsed };
  return { status: 'fixing', remaining: DEFECT_FIX_MS - elapsed, elapsed };
}

// One toast at a time, so fixes finishing together are each seen.
function announceFixes() {
  if (Date.now() - game.lastFixToast < 4500) return;
  for (const defect of DEFECTS) {
    if (game.defectsAnnounced.has(defect.id) || defectState(defect.id).status !== 'fixed') continue;
    game.defectsAnnounced.add(defect.id);
    game.lastFixToast = Date.now();
    showAchievement('fixed-' + defect.id, questText('defects.labels.fixedToast').replace('{key}', defect.key), questText(`defects.${defect.id}.fixed`));
    return;
  }
  if (game.defectsAnnounced.size === DEFECTS.length) showAchievement('zero-bugs', questText('defects.allFixed.title'), questText('defects.allFixed.desc'));
}

function reportDefect(defect) {
  if (game.defectsFound.has(defect.id)) return;
  game.defectsFound.set(defect.id, Date.now());
  game.near = null;
  resetAllInput();
  game.state = 'report';
  if (window.GameAudio) window.GameAudio.questUpdate();
  const copy = questText(`defects.${defect.id}`);
  const labels = questText('defects.labels');
  const found = game.defectsFound.size;
  window.QuestExperience.report({
    key: defect.key,
    severity: defect.severity,
    severityLabel: labels.severity[defect.severity],
    title: copy.title,
    steps: copy.steps,
    expected: copy.expected,
    actual: copy.actual,
    labels,
    note: labels.fixing,
    progress: labels.progress.replace('{n}', found).replace('{total}', DEFECTS.length)
  }, () => {
    game.state = 'playing';
    resetAllInput();
    if (found === DEFECTS.length) showAchievement('senior-qa', questText('defects.done.title'), questText('defects.done.desc'));
  });
}

function startFactDialog(person) {
  const id = window.QuestI18n.current === 'id';
  const fact = questText(`facts.${person.id}`);
  game.state = 'dialog';
  game.dialog = {
    npcId: person.id, factId: person.id,
    name: id ? 'Seseorang di Kawasan' : 'Someone in the District',
    role: id ? 'Cerita di kawasan kantor' : 'Stories around the district',
    color: person.color, avatar: '…',
    lines: [id ? 'Hai! Mau dengar satu cerita tentang Affan?' : 'Hey! Want to hear a story about Affan?', fact.text],
    idx: 0, charIdx: 0, lastChar: 0, complete: false, mode: 'normal',
  };
  if (window.GameAudio) window.GameAudio.dialogOpen();
}

function startDialog(npcId) {
  const data = window.QuestI18n.t(`npcs.${npcId}`);
  game.state = 'dialog';
  const npcMeta = NPCS.find(n => n.id === npcId);

  const lines = data.d;

  game.dialog = {
    npcId,
    name: data.name,
    role: data.role,
    color: npcMeta?.color || '#c97e8a',
    avatar: npcMeta?.avatar || '?',
    lines,
    idx: 0, charIdx: 0, lastChar: 0, complete: false,
  };
  if (!game.metNpcs.has(npcId)) {
    game.metNpcs.add(npcId);
    // q1: stockbit-lead
    if (npcId === 'stockbit-lead') { const q1 = game.quests.find(q => q.id === 'q1'); if (!q1.done) q1.done = true; }
    // q2: visit other experience buildings
    if (['telkom-prof','telkom-id-mgr','kb-pm','media-creative'].includes(npcId)) {
      const q2 = game.quests.find(q => q.id === 'q2');
      if (!q2.done) { q2.count = Math.min(q2.target, q2.count + 1); if (q2.count >= q2.target) q2.done = true; }
    }
    if (window.GameAudio) window.GameAudio.questUpdate();
  }
  if (window.GameAudio) window.GameAudio.dialogOpen();
}

function advanceDialog() {
  const d = game.dialog;
  if (!d) return;
  const cur = d.lines[d.idx];
  if (!d.complete) { d.charIdx = cur.length; d.complete = true; return; }
  d.idx++;
  if (d.idx >= d.lines.length) closeDialog();
  else { d.charIdx = 0; d.complete = false; d.lastChar = 0; }
}

function closeDialog() {
  const dialog = game.dialog;
  // A story counts when its last line has been read, never just by walking past.
  if (dialog?.factId && dialog.idx >= dialog.lines.length) {
    const person = FACT_PEOPLE.find(p => p.id === dialog.factId);
    if (person && !person.heard) {
      person.heard = true; game.factsCollected++;
      const quest = game.quests.find(q => q.id === 'q6');
      quest.count = Math.min(quest.target, game.factsCollected);
      quest.done = quest.count >= quest.target;
      if (window.GameAudio) window.GameAudio.questUpdate();
    }
  }
  game.state = 'playing'; game.dialog = null;
  if (dialog?.npcId === 'construction-guide' && dialog.idx >= dialog.lines.length) openCareer(true);
}

function openCareer(fromConstruction = false) {
  if (game.state === 'info') closeInfoModal();
  game.dialog=null;resetAllInput();game.state='cv';
  if (fromConstruction) game.quests.find(q=>q.id==='q7').done=true;
  window.QuestExperience.openCV(()=>{game.state='playing';resetAllInput();});
}
function finishJourney() {
  game.celebrationSeen=true;game.celebrationTime=performance.now();
  game.state='celebration';resetAllInput();
  window.GameAudio?.celebrate?.();
  window.QuestExperience.celebrate({missions:game.quests.length,stories:game.factsCollected},
    ()=>{game.state='playing';},()=>openCareer(false));
}

function openInfoModal() {
  window.QuestExperience?.close();
  resetAllInput();
  game.state = 'info';
  const q4 = game.quests.find(q => q.id === 'q4');
  if (q4 && !q4.done) { q4.done = true; if (window.GameAudio) window.GameAudio.questUpdate(); }
  document.getElementById('info-modal').style.display = 'flex';
  renderInfoModal();
}

function closeInfoModal() {
  game.state = 'playing';
  document.getElementById('info-modal').style.display = 'none';
  // Tutup juga chatbox Crisp kalau lagi terbuka (skip ini kalau lagi mau buka chat)
  if (window._suppressCrispHide) return;
  try {
    if (window.$crisp) {
      window.$crisp.push(['do', 'chat:close']);
      window.$crisp.push(['do', 'chat:hide']);
    }
  } catch (e) { /* no-op */ }
}

function returnToTitle() {
  if (window.GameAudio) window.GameAudio.dialogOpen();
  game.state = 'title';
  hideGreeter();
  if (window.QuestWorld3D?.resetGreeter) window.QuestWorld3D.resetGreeter();
  else setTimeout(showGreeter, 400);
  document.body.classList.remove('is-playing');
  const ts = document.getElementById('title-screen');
  ts.classList.remove('hide');
  ts.style.display = 'flex';
  game.player.x = 28 * TILE;
  game.player.y = 22 * TILE;
}

// ===== UI =====
function updateUI() {
  const dialogEl = document.getElementById('dialog-box');
  if (game.state === 'dialog' && game.dialog) {
    const d = game.dialog;
    const cur = d.lines[d.idx];
    if (!d.complete) {
      const now = performance.now();
      if (now - d.lastChar > 22) {
        d.charIdx++;
        d.lastChar = now;
        if (d.charIdx >= cur.length) d.complete = true;
        if (window.GameAudio && d.charIdx % 3 === 0) window.GameAudio.dialogTick();
      }
    }
    const visible = cur.slice(0, d.charIdx);
    document.getElementById('dialog-speaker').textContent = d.name;
    document.getElementById('dialog-role').textContent = d.role;
    const av = document.getElementById('dialog-avatar');
    av.textContent = d.avatar;
    av.style.background = d.color;
    document.getElementById('dialog-text').innerHTML = visible + (d.complete ? '' : '<span style="opacity:0.3">▌</span>');
    document.getElementById('dialog-progress').textContent = `${d.idx + 1}/${d.lines.length}`;
    document.getElementById('dialog-continue').textContent = questText('dialog.continue');

    dialogEl.style.display = 'block';
  } else dialogEl.style.display = 'none';

  const promptEl = document.getElementById('interact-prompt');
  if (game.state === 'playing' && game.near) {
    let wx = 0, wy = 0;
    const t = game.near;
    if (t.type === 'npc') { wx = t.target.x * TILE + 14; wy = t.target.y * TILE; }
    else if (t.type === 'fact-person') { wx = t.target.x * TILE + 10; wy = t.target.z * TILE; }
    else if (t.type === 'bug') { wx = t.target.px + 10; wy = t.target.py; }
    else if (t.type === 'sign') { wx = SIGNPOST.x * TILE + 16; wy = SIGNPOST.y * TILE - 4; }
    else if (t.type === 'portal') { wx = PORTAL.x * TILE + 16; wy = PORTAL.y * TILE - 8; }
    // Defect prompts sit at ground level in front of the glitch so they never cover it.
    let wh;
    if (t.type === 'defect') { wx = t.target.x * TILE; wy = t.target.y * TILE + 22; wh = 0; }
    const projected = window.QuestWorld3D?.project(wx, wy, wh);
    if (projected) {
      promptEl.style.display = 'block';
      promptEl.style.left = projected.x + 'px';
      promptEl.style.top = projected.y + 'px';
      promptEl.style.transform = 'translateX(-50%)';
      promptEl.textContent = `[E] ${t.label}`;
    } else promptEl.style.display = 'none';
  } else promptEl.style.display = 'none';

  const ql = document.getElementById('quest-list');
  const totalDone = game.quests.filter(q => q.done).length;
  document.getElementById('quest-progress').textContent = `${totalDone}/${game.quests.length}`;
  document.getElementById('quest-title').textContent = questText('quests.title');
  const activeQ = getActiveQuest();
  const questHTML = game.quests.map(q => {
    let txt = questText(`quests.${q.id}`);
    if (q.target) txt += ` (${q.count}/${q.target})`;
    let cls = q.done ? 'done' : (q === activeQ ? 'active' : 'locked');
    return `<div class="quest ${cls}"><span class="check">${q.done ? '✓' : (q === activeQ ? '▸' : '○')}</span>${txt}</div>`;
  }).join('') + (() => {
    const found = game.defectsFound.size, allFound = found === DEFECTS.length;
    const fixed = DEFECTS.filter(d => defectState(d.id).status === 'fixed').length;
    const fixedNote = found ? ` · ${questText('quests.fixed').replace('{n}', fixed)}` : '';
    return `<div class="quest-side-label">${questText('quests.sideLabel')}</div>` +
      `<div class="quest side ${allFound ? 'done' : ''}"><span class="check">${allFound ? '✓' : '◇'}</span>${questText('quests.defects')} (${found}/${DEFECTS.length})${fixedNote}</div>`;
  })();
  if (ql.dataset.rendered !== questHTML) {
    ql.innerHTML = questHTML;
    ql.dataset.rendered = questHTML;
  }

  let zone = window.QuestI18n.current === 'id' ? 'Kawasan Kantor' : 'Business District';
  for (const b of BUILDINGS) {
    const d = Math.hypot(b.x * TILE + b.w * TILE / 2 - game.player.x, b.y * TILE + b.h * TILE - game.player.y);
    if (d < 100) { zone = b.name; break; }
  }
  document.getElementById('zone-name').textContent = zone;
  document.getElementById('zone-label').textContent = questText('hud.zone');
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
  set('title-howto', t('title.howto') || 'HOW TO PLAY');
  set('title-resume', t('title.resume'));
  set('greeter-name', t('greeter.name'));
  set('greeter-role', t('greeter.role'));
  setHTML('greeter-text', t('greeter.text'));
  set('greeter-play-label', t('greeter.play'));
  set('greeter-play-sub', t('greeter.playSub'));
  set('greeter-resume-label', t('greeter.resume'));
  set('greeter-resume-sub', t('greeter.resumeSub'));
  set('greeter-howto', t('greeter.howto'));
  reserveGreeterSpace();
  placeGreeterBubble();
  set('title-version', t('title.version'));

  // Splash text — random pick from i18n splash array, rotates while on title
  const splashEl = document.getElementById('title-splash');
  if (splashEl) {
    const splashes = t('title.splash');
    if (Array.isArray(splashes) && splashes.length) {
      // initial pick
      let lastIdx = -1;
      const pick = () => {
        let i = Math.floor(Math.random() * splashes.length);
        if (splashes.length > 1 && i === lastIdx) i = (i + 1) % splashes.length;
        lastIdx = i;
        splashEl.textContent = splashes[i];
      };
      pick();
      // Rotate every 3.5s — only while title screen is visible
      if (window._splashRotateId) clearInterval(window._splashRotateId);
      window._splashRotateId = setInterval(() => {
        const ts = document.getElementById('title-screen');
        if (!ts || ts.classList.contains('hide')) return;
        // Quick fade transition
        splashEl.style.opacity = '0';
        setTimeout(() => { pick(); splashEl.style.opacity = ''; }, 180);
      }, 3500);
    }
  }

  // How to Play modal strings
  set('howto-title', t('howto.title'));
  set('howto-section-controls', t('howto.controls'));
  set('howto-section-tips', t('howto.tips'));
  setHTML('howto-move', t('howto.move'));
  setHTML('howto-talk', t('howto.talk'));
  setHTML('howto-quest', t('howto.quest'));
  const tipsEl = document.getElementById('howto-tips');
  if (tipsEl) {
    tipsEl.innerHTML = ['tip1','tip2','tip3','tip4','tip5']
      .map(k => `<p>● ${t('howto.' + k)}</p>`).join('');
  }
  set('howto-cta', t('howto.cta'));
}

function openHowToPlay() {
  const el = document.getElementById('howto-modal');
  if (el) el.style.display = 'flex';
}
function closeHowToPlay() {
  const el = document.getElementById('howto-modal');
  if (el) el.style.display = 'none';
}

// ===== 3D Title parallax — tilt logo following cursor / device =====
function setupTitle3D() {
  const wrap = document.getElementById('title-3d-wrap');
  const stage = document.querySelector('.title-stage');
  if (!wrap || !stage) return;
  let rafPending = false;
  let targetRX = 0, targetRY = 0;
  let curRX = 0, curRY = 0;

  function applyTransform() {
    rafPending = false;
    // Ease toward target
    curRX += (targetRX - curRX) * 0.12;
    curRY += (targetRY - curRY) * 0.12;
    wrap.style.transform = `rotateX(${curRX.toFixed(2)}deg) rotateY(${curRY.toFixed(2)}deg)`;
    if (Math.abs(targetRX - curRX) > 0.05 || Math.abs(targetRY - curRY) > 0.05) {
      rafPending = true;
      requestAnimationFrame(applyTransform);
    }
  }
  function schedule() {
    if (!rafPending) { rafPending = true; requestAnimationFrame(applyTransform); }
  }
  function updateFromPointer(clientX, clientY) {
    const r = stage.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const dx = (clientX - cx) / (r.width / 2);
    const dy = (clientY - cy) / (r.height / 2);
    targetRY = Math.max(-1, Math.min(1, dx)) * 12;
    targetRX = -Math.max(-1, Math.min(1, dy)) * 8;
    schedule();
  }
  document.addEventListener('mousemove', (e) => {
    const titleEl = document.getElementById('title-screen');
    if (!titleEl || titleEl.classList.contains('hide')) return;
    updateFromPointer(e.clientX, e.clientY);
  });
  document.addEventListener('touchmove', (e) => {
    const titleEl = document.getElementById('title-screen');
    if (!titleEl || titleEl.classList.contains('hide')) return;
    if (!e.touches[0]) return;
    updateFromPointer(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });
  // Recenter when leaving
  document.addEventListener('mouseleave', () => { targetRX = 0; targetRY = 0; schedule(); });
}



// ===== Input =====
const MOVE_KEYS = ['arrowup','arrowdown','arrowleft','arrowright','w','a','s','d'];
const keyTime = new Map(); // last keydown time per key, used to detect stuck keys
function clearMovementKeys() {
  for (const k of MOVE_KEYS) { game.keys.delete(k); keyTime.delete(k); }
}

window.addEventListener('keydown', e => {
  // Abaikan kalau user lagi ngetik di input/textarea/contenteditable (misal: chatbox Crisp)
  const tgt = e.target;
  if (tgt && (tgt.tagName === 'INPUT' || tgt.tagName === 'TEXTAREA' || tgt.isContentEditable)) return;
  // Modifier shortcut (Cmd/Ctrl/Alt + key) — OS often swallows the matching keyup,
  // which would leave the arrow/WASD key "stuck" and walk the player by itself.
  // Skip adding to game.keys AND clear any movement keys that may already be stuck.
  if (e.metaKey || e.ctrlKey || e.altKey) {
    clearMovementKeys();
    return;
  }
  if (game.state==='cv' || game.state==='celebration' || game.state==='report') return;
  const k = e.key.toLowerCase();
  keyTime.set(k, Date.now());
  const howto = document.getElementById('howto-modal');
  if (howto && howto.style.display !== 'none') {
    if (k === 'escape') closeHowToPlay();
    return;
  }
  if (game.state === 'title') {
    // The bubble's own buttons handle Enter; before it appears, any key skips the walk.
    const bubble = document.getElementById('greeter-bubble');
    if (bubble?.hidden) window.QuestWorld3D?.skipGreeter?.();
    else if (k === '1') startGame();
    else if (k === '2') document.getElementById('greeter-resume')?.click();
    return;
  }
  if (game.state === 'info') { if (k === 'escape' || k === 'e') closeInfoModal(); return; }
  // ESC closes how-to-play modal if open
  if (k === 'escape') {
    const ht = document.getElementById('howto-modal');
    if (ht && ht.style.display !== 'none') { closeHowToPlay(); return; }
  }
  if (game.state === 'dialog') {
    if (k === 'enter' || k === ' ' || k === 'e') { advanceDialog(); e.preventDefault(); }
    if (k === 'escape') closeDialog();
    return;
  }
  if (['arrowup','arrowdown','arrowleft','arrowright',' '].includes(k)) e.preventDefault();
  game.keys.add(k);
  if (k === 'e' || k === 'enter' || k === ' ') interact();
});
window.addEventListener('keyup', e => {
  // Always clear the key from the game's pressed set, even if focus is in an input.
  // Otherwise the key stays "stuck" and the player walks by itself.
  game.keys.delete(e.key.toLowerCase());
});

// Reset all input state when the window loses focus or becomes hidden.
// Prevents "phantom walking" caused by keys/touches that release outside the page.
function resetAllInput() {
  game.keys.clear();
  if (game.joystick) {
    game.joystick.active = false;
    game.joystick.dx = 0;
    game.joystick.dy = 0;
  }
  const stick = document.querySelector('.dpad .stick');
  if (stick) stick.style.transform = 'translate(0, 0)';
}
window.addEventListener('blur', resetAllInput);
document.addEventListener('visibilitychange', () => { if (document.hidden) resetAllInput(); });
const inputSurface = document.getElementById('game-root');
inputSurface.addEventListener('click', () => {
  if (game.state === 'dialog') { advanceDialog(); return; }
  if (game.state === 'playing' && game.near) interact();
});
// Safety: clicking/touching the world (NOT the dpad) should never activate
// the joystick. Also clear any stuck movement keys, since the click is a fresh
// user action and any "held" key from before is almost certainly a phantom.
inputSurface.addEventListener('mousedown', () => {
  game.joystick.active = false;
  game.joystick.dx = 0;
  game.joystick.dy = 0;
  clearMovementKeys();
});
inputSurface.addEventListener('touchstart', () => {
  // Only reset if no joystick touch is currently active on the dpad
  const dpad = document.querySelector('.dpad');
  if (!dpad) return;
  const r = dpad.getBoundingClientRect();
  if (r.width === 0 || r.height === 0) {
    game.joystick.active = false;
    game.joystick.dx = 0;
    game.joystick.dy = 0;
  }
}, { passive: true });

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
      game.dialog?.factId, game.state === 'celebration');
    update(dt);
    render();
    updateUI();
  } catch (error) {
    if (!loop.reported) { loop.reported = true; console.error('Frame failed; continuing.', error); }
  }
}

// ===== Public API =====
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
  game.state = 'playing';
  document.body.classList.add('is-playing');
  game.startTime = Date.now();
  document.getElementById('title-screen').classList.add('hide');
  setTimeout(() => { document.getElementById('title-screen').style.display = 'none'; }, 500);
  // attention pulse on quest log for 5s
  const ql = document.querySelector('.quest-log');
  if (ql) {
    ql.classList.remove('minimized', 'user-toggled');
    ql.classList.add('attention');
  }
  if (window.GameAudio) window.GameAudio.start();
}

function setLanguage(lang) {
  window.QuestI18n.setLang(lang);
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-lang-btn]').forEach(b => b.classList.toggle('active', b.dataset.langBtn === lang));
  renderTitleScreen();
  if (document.getElementById('greeter-bubble')?.hidden === false) typeGreeterText();
  if (game.state === 'info') renderInfoModal();
}

function toggleMute() {
  window.GameAudio?.toggle();
}

function toggleQuestLog() {
  const ql = document.querySelector('.quest-log');
  ql.classList.toggle('minimized');
  ql.classList.add('user-toggled');
  ql.classList.remove('attention');
  game.questLogAttention = false;
  // On mobile, hide hint banner when quest log is expanded
  if (!ql.classList.contains('minimized')) {
    const hb = document.getElementById('hint-banner');
    if (hb) hb.classList.remove('show');
    clearTimeout(window._hintTO);
  }
}

function setupActionBtn() {
  const btn = document.getElementById('action-btn');
  if (!btn) return;
  btn.addEventListener('touchstart', e => {
    e.preventDefault();
    if (game.state === 'dialog') advanceDialog();
    else if (game.state === 'playing' && game.near) interact();
  });
  btn.addEventListener('click', e => {
    if (game.state === 'dialog') advanceDialog();
    else if (game.state === 'playing' && game.near) interact();
  });
}

window.QuestGame = { openCV: () => openCareer(false), openInfoModal, startGame, closeInfoModal, setLanguage, toggleMute, toggleQuestLog, openHowToPlay, closeHowToPlay };
window.QuestWorldData = () => ({ MAP, T, BUILDINGS, NPCS, FACT_PEOPLE, SIGNPOST, PORTAL, CONSTRUCTION, BUG_CAGE, DEFECTS, defectState, particles });

document.addEventListener('DOMContentLoaded', () => {
  // Detect real touch device — only then show mobile controls.
  // Use screen size as primary signal because navigator.maxTouchPoints
  // often false-positives on Windows laptops, hybrid devices, and fullscreen mode.
  // Only treat as touch device if screen is small enough to BE a phone/tablet.
  function applyTouchMode() {
    const smallScreen = window.innerWidth < 900;
    const hasTouch = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
    const noHover = window.matchMedia && window.matchMedia('(hover: none)').matches;
    // Only enable touch UI when BOTH small screen AND (touch OR no-hover)
    const isTouch = smallScreen && (hasTouch || noHover);
    document.body.classList.toggle('is-touch', isTouch);
  }
  applyTouchMode();
  window.addEventListener('resize', applyTouchMode);

  Promise.resolve(window.QuestWorldReady).then(() => {
    if (!window.QuestWorld3D) { showWorldUnavailable(); showGreeter(); }
  });
  // The title buttons are gone, so the choice must always appear: tapping skips
  // the guide's walk, and a slow or hidden tab still gets the bubble.
  document.getElementById('title-screen')?.addEventListener('pointerdown', () => window.QuestWorld3D?.skipGreeter?.());
  setTimeout(showGreeter, 7000);

  // The resume page links back with ?lang=id so the language carries over.
  if (/[?&]lang=id(&|$)/.test(window.location?.search || '')) setLanguage('id');
  else renderTitleScreen();
  setupJoystick();
  window.addEventListener('greeter:arrived', showGreeter);
  // The 3D world starts after fonts load; reserve the bubble's space before the walk ends.
  window.QuestWorldReady?.then?.(reserveGreeterSpace);
  window.addEventListener('resize', () => { reserveGreeterSpace(); placeGreeterBubble(); });
  setupActionBtn();
});

requestAnimationFrame(loop);
