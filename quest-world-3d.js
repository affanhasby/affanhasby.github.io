/* A Journey in Pixels — low-poly diorama renderer.
 * The existing game owns movement, collisions, dialogue and quest progress.
 * This adapter renders that same world in Three.js, in tile coordinates.
 */
import * as THREE from './vendor/three.module.js';
import logos from './assets/logos/relief.js';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
// Per-frame constants: no colour parsing or object literals inside the render loop.
const LAMP_ON=new THREE.Color('#7ff0a6'), LAMP_ALARM=new THREE.Color('#ff5a4a'), LAMP_DIM=new THREE.Color('#5a1a1a');
const FACING={ down: 0, up: Math.PI, left: -Math.PI / 2, right: Math.PI / 2 };
const materials = new Map();
function material(color) {
  if (!materials.has(color)) materials.set(color, new THREE.MeshStandardMaterial({ color, roughness: 0.9, flatShading: true }));
  return materials.get(color);
}

function createWorld(data) {
  const { BUILDINGS, SIGNPOST, particles, SYSTEMS = [], SITES = [], HEAL = {}, DEPLOY = null, healTime } = data;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  // Resolution: always the screen's own pixel ratio (up to 2x), so buildings and
  // labels stay crisp; a scaled-down canvas is what makes edges look soft. Only
  // a device that stays clearly too slow steps down, and Retina never below 1.5x.
  const quality={max:1,min:1,ratio:1,frames:0,sum:0,good:0,slow:0,upAt:0,locked:false};
  function pickMaxRatio(){
    const dpr=window.devicePixelRatio||1;
    quality.max=Math.min(dpr,2);
    quality.min=Math.min(quality.max,dpr>=2?1.5:1);
    quality.ratio=Math.max(quality.min,Math.min(quality.ratio,quality.max));
  }
  quality.ratio=9;pickMaxRatio();
  renderer.setPixelRatio(quality.ratio);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.22;
  renderer.domElement.id = 'world-canvas';
  const maxAnisotropy = Math.min(8, renderer.capabilities?.getMaxAnisotropy?.() || 1);
  renderer.domElement.setAttribute('aria-hidden', 'true');
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#253f4c');
  scene.fog = new THREE.Fog('#253f4c', 85, 145);
  const camera = new THREE.OrthographicCamera(-20, 20, 14, -14, 0.1, 180);
  const focus = new THREE.Vector3(28, 0, 18);
  const offset = new THREE.Vector3(0, 31, 28);
  let aspect = innerWidth / innerHeight;
  let lastFrame = performance.now();
  let zoomHeight = 38;
  const ambient = new THREE.HemisphereLight('#e6f6ff', '#476b3c', 2.4); scene.add(ambient);
  const sun = new THREE.DirectionalLight('#fff1cb', 3.4);
  sun.position.set(-16, 42, 4);
  sun.target.position.set(26, 0, 19);
  sun.castShadow = true;
  const shadowSize=innerWidth<700?2048:4096;
  sun.shadow.mapSize.set(shadowSize,shadowSize);
  Object.assign(sun.shadow.camera, { left: -39, right: 39, top: 35, bottom: -35, near: 1, far: 110 });
  sun.shadow.normalBias = 0.045;
  sun.shadow.bias = -0.00025;
  sun.shadow.radius = 2;
  scene.add(sun, sun.target);

  function mesh(geometry, color, x = 0, y = 0, z = 0, parent = scene) {
    const object = new THREE.Mesh(geometry, material(color));
    object.position.set(x, y, z);
    object.castShadow = true;
    object.receiveShadow = true;
    parent.add(object);
    return object;
  }
  const cube = new THREE.BoxGeometry(1, 1, 1);
  const sphere = new THREE.IcosahedronGeometry(1, 1);
  function box(x, y, z, w, h, d, color, parent) {
    const object = mesh(cube, color, x, y, z, parent);
    object.scale.set(w, h, d);
    return object;
  }
  function rock(x, y, z, size, color = '#859788', parent) {
    const object = mesh(sphere, color, x, y, z, parent);
    object.scale.set(size, size * 0.75, size * 0.85);
    object.rotation.set(0.2, x * 3.71, 0.1);
    return object;
  }
  function labelTexture(text, subtext, glitch = false) {
    const c = document.createElement('canvas');
    c.width = 1536; c.height = 384;
    const cx = c.getContext('2d'); cx.scale(2, 2);
    cx.fillStyle = glitch ? '#4a1620' : '#173c39';
    cx.beginPath(); cx.roundRect(8, 8, 752, 176, 30); cx.fill();
    cx.strokeStyle = glitch ? '#ff6a5a' : '#ffffff33'; cx.lineWidth = 3; cx.stroke();
    cx.textAlign = 'center';
    cx.fillStyle = '#ffffff'; cx.font = glitch ? '600 44px "JetBrains Mono", monospace' : '600 49px Inter, sans-serif';
    cx.fillText(text, 384, 83);
    cx.fillStyle = glitch ? '#ff9b8f' : '#c5eb9c'; cx.font = glitch ? '500 26px "JetBrains Mono", monospace' : '500 28px Inter, sans-serif';
    cx.fillText(subtext, 384, 135);
    const texture = new THREE.CanvasTexture(c);
    texture.colorSpace = THREE.SRGBColorSpace; texture.anisotropy = maxAnisotropy;
    return texture;
  }
  function label(text, subtext, x, y, z, width = 4.8) {
    const texture = labelTexture(text, subtext);
    const object = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, depthTest: true, transparent: true }));
    object.position.set(x, y, z); object.scale.set(width, width / 4, 1);
    scene.add(object);
    return object;
  }

  // A compact business district: shared layout with the traffic simulation.
  const city = window.QuestCity;
  const outline = new THREE.Shape();
  outline.moveTo(1, 3); outline.lineTo(3, 1); outline.lineTo(53, 1);
  outline.lineTo(55, 3); outline.lineTo(55, 33); outline.lineTo(53, 35);
  outline.lineTo(3, 35); outline.lineTo(1, 33); outline.closePath();
  const base = new THREE.ExtrudeGeometry(outline, { depth: 1.1, bevelEnabled: true, bevelThickness: 0.3, bevelSize: 0.3, bevelSegments: 1, steps: 1 });
  base.rotateX(Math.PI / 2);
  mesh(base, '#c2c9c5', 0, -0.3, 0);
  box(28, -1.4, 18, 51, 0.6, 31, '#61777b');
  const asphalt = '#485b65', curb = '#e1e4da';
  for (const z of [13,28]) {
    box(28, 0.01, z, 51, 0.06, 3, asphalt);
    for (const side of [-1,1]) box(28, 0.055, z + side * 1.6, 51, 0.15, 0.2, curb);
    for (let x = 7; x < 50; x += 3) box(x, 0.052, z, 1.3, 0.014, 0.065, '#e9d99b');
    for (const x of [8,20,33,46]) {
      for (let stripe = 0; stripe < 6; stripe++) box(x, 0.06, z - 1.2 + stripe * 0.48, 1.35, 0.015, 0.22, '#f4f0df');
      for (const side of [-1,1]) box(x, 0.14, z + side * 1.85, 1.4, 0.03, 0.3, '#e4c578');
    }
  }
  for (const x of [4,52]) {
    box(x, 0.025, 20.5, 3, 0.06, 17.9, asphalt);
    for (let z = 16; z < 27; z += 2.8) box(x, 0.065, z, 0.065, 0.012, 1.2, '#e9d99b');
    for (const side of [-1,1]) box(x + side * 1.6, 0.05, 20.5, 0.2, 0.15, 11.4, curb);
  }
  // Paving joins, pocket gardens, benches and street lights give the plaza scale.
  // Flat strips, not thin boxes: a box this thin casts a hairline shadow and shows its
  // dark sides, which read as black cracks across the plaza.
  const joint = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  function paving(x, z, w, d) {
    const strip = mesh(joint, '#acb9b5', x, 0.022, z);
    strip.scale.set(w, 1, d); strip.castShadow = false;
  }
  for (let x = 7; x < 51; x += 4) paving(x, 20.4, 0.04, 10.8);
  for (const z of [17,21,24]) paving(28, z, 43, 0.04);
  function streetTree(x,z) {
    box(x, 0.13, z, 0.9, 0.26, 0.9, '#72887b');
    box(x, 0.29, z, 0.78, 0.07, 0.78, '#557344');
    box(x, 1.1, z, 0.15, 1.8, 0.15, '#80654d');
    rock(x, 2.1, z, 0.9, '#52885e');
    rock(x - 0.25, 2.6, z, 0.6, '#6b9c6d');
  }
  for (let z = 1; z < MAP.length - 1; z++) {
    for (let x = 1; x < MAP[z].length - 1; x++) {
      if (MAP[z][x] === T.TREE) streetTree(x + 0.5,z + 0.5);
      if (MAP[z][x] === T.GRASS) box(x + 0.5,0.04,z + 0.5,1,0.08,1,'#83a374');
      if (MAP[z][x] === T.LANTERN) {
        box(x + 0.5,1.55,z + 0.5,0.09,3.1,0.09,'#526a70');
        box(x + 0.75,3.1,z + 0.5,0.7,0.12,0.18,'#354f5d');
        box(x + 0.85,3.04,z + 0.5,0.38,0.035,0.14,'#fff0bd');
      }
    }
  }
  for (const [x,z] of [[12,20],[38,20],[23,19],[33,19]]) {
    box(x,0.42,z,1.45,0.13,0.5,'#a7835c');
    box(x,0.73,z-0.23,1.45,0.5,0.09,'#b4936c');
    for (const dx of [-0.55,0.55]) box(x+dx,0.2,z,0.08,0.4,0.4,'#53635e');
  }
  // Parking bays and a small bicycle rack, set off the walking routes.
  for (let i=0;i<5;i++) {
    box(35+i*1.8,0.025,3,0.055,0.025,2,'#eff0df');
    box(35.9+i*1.8,0.025,2,1.8,0.025,0.05,'#eff0df');
  }
  const buildings = [];
  let productionSite = null;
  const craneParts = [];
  for (const b of BUILDINGS) {
    const group = new THREE.Group(); group.position.set(b.x+b.w/2,0,b.y+b.h/2); scene.add(group);
    const height = {stockbit:7.7,'telkom-uni':5.4,'telkom-id':9.2,extra:6.4,'kb-bank':6,mediarumu:4.7,cxo:6.6}[b.id];
    const isSite = b.id === 'extra';
    let nameLabel = null;
    box(0,0.12,0,4.15,0.24,3.2,isSite?'#a9a494':'#e2e3d9',group);
    if (isSite) {
      // Exposed concrete floors, columns and scaffolding.
      for (const level of [0.4,2.4,4.4,6.4]) {
        box(0,level,0,3.7,0.18,2.7,'#aab3b0',group);
        if (level<6) for(const x of [-1.6,0,1.6]) for(const z of [-1.1,1.1]) box(x,level+1,z,0.17,2,0.17,'#d3d4c8',group);
      }
      box(-0.9,1.3,-1.22,1.8,1.6,0.2,'#b69b7d',group);
      for (const x of [-2,2]) {
        box(x,3.1,1.6,0.07,6.2,0.07,'#d4a453',group);
        for(const y of [1,3,5]) box(x,y,0,0.07,0.07,3.3,'#d4a453',group);
      }
      for(let i=0;i<7;i++) {
        box(-1.8+i*0.6,0.6,1.9,0.55,1.1,0.07,i%2?'#e8c779':'#465c61',group);
      }
      // Tower crane with a moving cable and suspended load.
      const crane = new THREE.Group(); crane.position.set(1.45,0,-0.65); group.add(crane);
      for(const x of [-0.22,0.22]) for(const z of [-0.22,0.22]) box(x,4.8,z,0.1,9.6,0.1,'#e6b34f',crane);
      for(let y=0.6;y<9.6;y+=0.7) {
        box(0,y,0,0.55,0.055,0.55,'#e6b34f',crane);
        const brace=box(0,y,0.22,0.06,0.8,0.05,'#c89538',crane); brace.rotation.z=0.65;
      }
      box(0,9.5,0,7.5,0.3,0.4,'#edbd5d',crane);
      box(-2.9,9.25,0,1,0.6,0.7,'#677878',crane);
      box(0.65,9,0,0.65,0.65,0.6,'#81b1b9',crane);
      const cable=box(2.7,7.2,0,0.025,4.4,0.025,'#56696b',crane);
      const load=box(2.7,4.9,0,0.65,0.35,0.7,'#ba9a72',crane);
      cable.userData.dynamic=true; load.userData.dynamic=true;
      craneParts.push({cable,load});
      nameLabel=label('PRODUCTION','AWAITING v5.0.0',b.x+2,7.5,b.y+1.5,4.6);
      // The scaffolding stays separate from the static batches so it can clear
      // away when the release lands; a finished tower then rises in its place.
      group.traverse(o=>{if(o.isMesh)o.userData.dynamic=true;});
      const tower=new THREE.Group();tower.position.copy(group.position);scene.add(tower);
      box(0,4,0,3.6,8,2.65,'#d8dfd7',tower);
      for(let level=1.1;level<7.6;level+=1.25){
        for(const x of [-1.22,-0.4,0.4,1.22]) box(x,level+0.36,1.355,0.68,0.88,0.045,'#6fbf9c',tower);
        for(const z of [-0.85,0,0.85]) box(1.815,level+0.36,z,0.035,0.88,0.7,'#6fbf9c',tower);
        box(0,level-0.19,1.4,3.8,0.13,0.14,'#edf0e4',tower);
      }
      box(-1.66,4,1.44,0.23,8,0.18,'#2fa877',tower);box(1.66,4,1.44,0.23,8,0.18,'#2fa877',tower);
      box(0,8.1,0,3.85,0.24,2.85,'#e4e7da',tower);
      const beacon=box(0,8.6,0,0.5,0.5,0.5,'#4fd1a5',tower);
      beacon.material=new THREE.MeshBasicMaterial({color:'#7ff0c0',toneMapped:false});
      tower.traverse(o=>{if(o.isMesh)o.userData.dynamic=true;});
      tower.visible=false;
      const liveLabel=label('PRODUCTION','v5.0.0 LIVE',b.x+2,9.4,b.y+1.5,4.6);liveLabel.visible=false;
      productionSite={scaffold:group,tower,beacon,liveLabel};
    } else {
      const glass = b.id==='stockbit'?'#65a69d':b.id==='telkom-id'?'#7aaaba':b.id==='kb-bank'?'#b5b598':'#91b6be';
      box(0,height/2,0,3.6,height,2.65,'#d8dfd7',group);
      box(0,0.7,1.37,3.55,1.2,0.06,'#3c6671',group);
      // Curtain-wall facade, vertical mullions and a matching side facade.
      for(let level=1.6;level<height-0.4;level+=1.25) {
        for(const x of [-1.22,-0.4,0.4,1.22]) box(x,level+0.36,1.355,0.68,0.88,0.045,glass,group);
        for(const z of [-0.85,0,0.85]) box(1.815,level+0.36,z,0.035,0.88,0.7,glass,group);
        box(0,level-0.19,1.4,3.8,0.13,0.14,'#edf0e4',group);
      }
      box(-1.66,height/2,1.44,0.23,height,0.18,b.color,group);
      box(1.66,height/2,1.44,0.23,height,0.18,b.color,group);
      box(0,height+0.1,0,3.85,0.24,2.85,'#e4e7da',group);
      box(0.65,height+0.38,-0.3,1,0.45,0.8,'#82948d',group);
      for(let i=0;i<4;i++) box(0.3+i*0.2,height+0.62,-0.3,0.055,0.02,0.66,'#596f70',group);
      box(0,0.74,1.41,0.9,1.45,0.07,'#85b7be',group);
      box(0,0.74,1.46,0.055,1.45,0.035,'#e7e5d7',group);
      box(0,1.65,1.72,1.8,0.13,0.75,b.color,group);
      box(0,0.06,1.75,1.7,0.16,0.6,'#e8e5d9',group);
      if(b.id==='telkom-id') {
        box(-0.7,height+1,-0.5,0.06,1.8,0.06,'#788888',group);
        box(-0.7,height+1.5,-0.5,0.8,0.05,0.05,'#bdcec7',group);
      }
      if(b.id==='mediarumu') {
        box(0,height-0.45,1.48,2.8,0.56,0.1,'#ac84b5',group);
      }
      nameLabel=label(b.name,b.tag,b.x+2,height+1.05,b.y+1.5,4.4);
    }
    // Dedicated building materials let foreground offices fade when they obscure
    // the player, even after their repeating parts are instanced.
    const ownMaterials=new Map();
    group.traverse(object=>{
      if(!object.isMesh || object.userData.dynamic) return;
      if(!ownMaterials.has(object.material.uuid)) {
        const copy=object.material.clone(); copy.transparent=true;
        copy.userData.window=['65a69d','7aaaba','b5b598','91b6be','3c6671','85b7be'].includes(copy.color.getHexString());
        ownMaterials.set(object.material.uuid,copy);
      }
      object.material=ownMaterials.get(object.material.uuid);
    });
    // Chaos-city look: an unrendered template where the company name should be.
    if(nameLabel){nameLabel.userData.cleanMap=nameLabel.material.map;nameLabel.userData.glitchMap=labelTexture('{{company.name}}','undefined',true);}
    buildings.push({bounds:b,height,materials:[...ownMaterials.values()],group,nameLabel});
    if(isSite&&productionSite)productionSite.name=nameLabel;
  }

  // Merge repeated static geometry into GPU instances. Trees, paths and cottage
  // parts share draw calls; animated characters and collectibles stay separate.
  scene.updateMatrixWorld(true);
  const batches = new Map();
  scene.traverse(object => {
    if (!object.isMesh || object.userData.dynamic) return;
    const key = `${object.geometry.uuid}:${object.material.uuid}:${object.castShadow}`;
    if (!batches.has(key)) batches.set(key, []);
    batches.get(key).push(object);
  });
  for (const objects of batches.values()) {
    if (objects.length < 3) continue;
    const first = objects[0];
    const batch = new THREE.InstancedMesh(first.geometry, first.material, objects.length);
    batch.castShadow = first.castShadow; batch.receiveShadow = true;
    objects.forEach((object, index) => {
      batch.setMatrixAt(index, object.matrixWorld);
      object.removeFromParent();
    });
    batch.instanceMatrix.needsUpdate = true;
    batch.computeBoundingSphere(); scene.add(batch);
  }

  function person(color, isPlayer = false, simple = false) {
    const root = new THREE.Group(); scene.add(root);
    const body = new THREE.Group(); root.add(body);
    const leftLeg = box(-0.12, 0.2, 0, 0.18, 0.4, 0.22, '#294951', body);
    const rightLeg = box(0.12, 0.2, 0, 0.18, 0.4, 0.22, '#294951', body);
    box(0, 0.64, 0, 0.52, 0.54, 0.32, color, body);
    rock(0, 1.1, 0, 0.3, '#efbc8d', body);
    if (!simple) rock(0, 1.29, -0.025, 0.3, isPlayer ? '#df714e' : '#554738', body);
    if (isPlayer) box(0, 1.22, 0.23, 0.37, 0.06, 0.26, '#df714e', body);
    const arms=[];
    for (const side of [-1, 1]) {
      arms.push(box(side * 0.33, 0.61, 0, 0.15, 0.45, 0.2, color, body));
      if (!simple) rock(side * 0.33, 0.36, 0.015, 0.095, '#efbc8d', body);
      if (!simple) box(side * 0.11, 1.1, 0.26, 0.045, 0.05, 0.025, '#23333b', body);
    }
    if (isPlayer) box(0, 0.7, -0.23, 0.39, 0.4, 0.2, '#c89954', body);
    root.userData = { body, leftLeg, rightLeg, arms };
    return root;
  }
  const player = person('#ffce63', true);
  const ring = mesh(new THREE.RingGeometry(0.45, 0.5, 40), '#e6f9ac', 0, 0.09, 0);
  ring.rotation.x = -Math.PI / 2; ring.castShadow = false;

  // A visible pavilion and an always-available About shortcut.
  const ix=SIGNPOST.x+0.38, iz=SIGNPOST.y+0.44;
  // Sculpted visitor pavilion: floating canopy, glass wall and a digital totem.
  box(ix,.09,iz,3.2,.18,2.35,'#dce4e3');
  box(ix-.9,1.35,iz-.6,.22,2.7,.5,'#26434d');
  box(ix,2.75,iz,3.25,.16,2.35,'#edf4f0');
  box(ix+.55,2.86,iz-.25,2.4,.08,1.85,'#344f58');
  const glass=box(ix+.48,1.35,iz-.74,1.9,2.5,.055,'#9bc9d1');
  glass.material=new THREE.MeshStandardMaterial({color:'#a6d3dd',transparent:true,opacity:.3,roughness:.18,metalness:.2,depthWrite:false});
  box(ix+.5,.6,iz+.15,1.5,1.05,.55,'#e8eeeb');
  box(ix+.5,1.16,iz+.15,1.6,.09,.64,'#32555e');
  box(ix-1,1.25,iz+.5,.52,2.35,.24,'#203a47');
  const screen=box(ix-1,1.47,iz+.64,.43,1.3,.025,'#91e9d9');
  screen.material=new THREE.MeshBasicMaterial({color:'#91e9d9'});
  label('i','ABOUT',ix-1,1.65,iz+.68,1.25);
  label('ABOUT AFFAN','PROFILE & CV',ix,3.45,iz,4.3);
  // Raised logo strokes are actual geometry, embedded in the offline bundle.
  const interiorPeople=[];
  for(const building of buildings) {
    const b=building.bounds, logo=logos[b.id];
    if(!logo) continue;
    const width=logo.ratio>1?1.1:2.65, height=width*logo.ratio;
    box(b.x+2,building.height-.45,b.y+3.02,width+.3,height+.25,.16,'#f6f3e8');
    const relief=new THREE.InstancedMesh(cube,new THREE.MeshStandardMaterial({roughness:.65}),logo.spans.length);
    const transform=new THREE.Object3D(), color=new THREE.Color();
    logo.spans.forEach(([x,y,w,h,c],i)=>{
      transform.position.set(b.x+2+x*width,building.height-.45+y*width,b.y+3.15);
      transform.scale.set(w*width,h*width,.13);transform.updateMatrix();
      relief.setMatrixAt(i,transform.matrix);relief.setColorAt(i,color.setHex(c));
    });
    relief.castShadow=true;scene.add(relief);
    const room=new THREE.Group();room.position.set(b.x+2,.08,b.y+1.5);scene.add(room);
    for(let floor=0;floor<building.height-.8;floor+=1.25) {
      box(0,floor,0,3.45,.065,2.5,'#cbd8d6',room);
      for(const x of [-1.1,0,1.1]) for(const z of [-.65,.2]) {
        box(x,floor+.32,z,.75,.05,.38,'#bda181',room);
        box(x,floor+.47,z+.12,.3,.22,.035,'#335665',room);
        box(x,floor+.47,z+.145,.25,.16,.015,'#b4e1d2',room);
        const employee=person(b.id==='telkom-uni'?'#bf685e':'#7392aa',false,true);
        employee.removeFromParent();room.add(employee);employee.position.set(x,floor,z-.28);employee.scale.setScalar(.42);
        employee.userData.arms.forEach(arm=>arm.rotation.x=-1);
        employee.userData.leftLeg.rotation.x=-1.2;employee.userData.rightLeg.rotation.x=-1.2;
      }
    }
    // Batch furniture and seated occupants together for a busy interior at low draw cost.
    room.updateWorldMatrix(true,true);
    const inverse=room.matrixWorld.clone().invert(), groups=new Map();
    room.traverse(o=>{if(!o.isMesh)return;const key=o.geometry.uuid+o.material.uuid;if(!groups.has(key))groups.set(key,[]);groups.get(key).push(o);});
    for(const objects of groups.values()){
      const first=objects[0],batch=new THREE.InstancedMesh(first.geometry,first.material,objects.length);
      objects.forEach((o,i)=>{batch.setMatrixAt(i,new THREE.Matrix4().multiplyMatrices(inverse,o.matrixWorld));o.removeFromParent();});room.add(batch);
    }
    for(let floor=0;floor<building.height-.8;floor+=1.25){
      const walker=person(b.id==='telkom-uni'?'#d59b64':'#9daec9',false,true);walker.removeFromParent();room.add(walker);walker.scale.setScalar(.43);
      walker.position.set(0,floor,.95);walker.userData.floor=floor;interiorPeople.push(walker);
    }
    room.visible=false;building.interior=room;
  }
  // A front-facing work surface makes hammer strikes visible from the street.
  box(45.42,.6,7.85,.9,1.2,.3,'#b89b7c');
  label('RELEASE GATE','ALL TESTS MUST PASS',49,3.25,9,4.8);
  // Street lamps glow with an emissive bulb and a painted pool of light on the
  // ground. Real point lights cost every pixel of every frame, so none are used.
  const nightLamps=[];
  const poolTexture=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const cx=c.getContext('2d');
    const g=cx.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,214,150,1)');g.addColorStop(.45,'rgba(255,200,130,.45)');g.addColorStop(1,'rgba(255,190,120,0)');
    cx.fillStyle=g;cx.fillRect(0,0,128,128);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;})();
  const poolMaterial=new THREE.MeshBasicMaterial({map:poolTexture,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false});
  const poolGeometry=new THREE.PlaneGeometry(7,7);
  for(const [x,z] of [[6.5,10.5],[23,10.5],[36,10.5],[49,10.5],[6.5,30],[23,26],[38,26],[49,30]]) {
    box(x,1.5,z,.09,3,.09,'#526269');
    const bulb=box(x,3,z,.4,.18,.4,'#fff1b4');
    bulb.material=new THREE.MeshStandardMaterial({color:'#fff2bd',emissive:'#ffd08a',emissiveIntensity:1});
    const pool=new THREE.Mesh(poolGeometry,poolMaterial);pool.rotation.x=-Math.PI/2;pool.position.set(x,.06,z);pool.renderOrder=1;pool.userData.dynamic=true;scene.add(pool);
    nightLamps.push({bulb,x,z});
  }
  const finale=new THREE.InstancedMesh(new THREE.OctahedronGeometry(1),new THREE.MeshBasicMaterial({transparent:true,opacity:.95,depthWrite:false,depthTest:false,blending:THREE.AdditiveBlending,toneMapped:false}),2400);
  finale.name='district-fireworks';finale.renderOrder=5;
  finale.count=0;finale.frustumCulled=false;scene.add(finale);
  const finaleTransform=new THREE.Object3D(), finaleColor=new THREE.Color();
  let lastMinute=-1;
  let currentDaylight=1;
  function canvasTexture(width,height,draw,pixelated=false) {
    const k=pixelated?1:2, c=document.createElement('canvas');c.width=width*k;c.height=height*k;
    const cx=c.getContext('2d');cx.scale(k,k);draw(cx,width,height);
    const texture=new THREE.CanvasTexture(c);texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=maxAnisotropy;
    if(pixelated){texture.magFilter=THREE.NearestFilter;texture.minFilter=THREE.NearestFilter;texture.generateMipmaps=false;}
    return texture;
  }
  function screenPlane(texture,w,h,x,y,z) {
    const object=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:texture,toneMapped:false}));
    object.position.set(x,y,z);scene.add(object);return object;
  }
  const reportedTexture=canvasTexture(128,128,(cx)=>{
    cx.fillStyle='#bce898';cx.beginPath();cx.arc(64,64,54,0,Math.PI*2);cx.fill();
    cx.strokeStyle='#1e4538';cx.lineWidth=14;cx.lineCap='round';cx.lineJoin='round';
    cx.beginPath();cx.moveTo(38,66);cx.lineTo(56,84);cx.lineTo(91,45);cx.stroke();
  });
  function textPlane(w,h,x,y,z,cw,ch,draw) {
    const c=document.createElement('canvas');c.width=cw*2;c.height=ch*2;
    const texture=new THREE.CanvasTexture(c);texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=maxAnisotropy;
    const redraw=(...args)=>{const cx=c.getContext('2d');cx.setTransform(2,0,0,2,0,0);cx.clearRect(0,0,cw,ch);draw(cx,cw,ch,...args);texture.needsUpdate=true;};
    redraw();
    const object=screenPlane(texture,w,h,x,y,z);object.userData.redraw=redraw;return object;
  }
  // ===== Production Down: a bad release broke the district. Affan guides the player:
  // AI agents scan for bugs, each fix heals a building and reveals Affan's story there,
  // and a final regression run heals the rest. Heal waves spread from where they start.
  const WAVE_SPEED=16, WAVE_EDGE=4;
  function healed(key,x,z,now) {
    const at=healTime?healTime(key):null;
    if(at==null) return 0;
    if(reducedMotion) return 1;
    const o=HEAL[key]||{x,y:z}, age=(now-at)/1000;
    const r=(age*WAVE_SPEED-Math.hypot(x-o.x,z-o.y))/WAVE_EDGE;
    return r<=0?0:r>=1?1:r*r*(3-2*r);
  }
  function glowMaterial(color,opacity=0) {
    return new THREE.MeshBasicMaterial({color,transparent:true,opacity,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false,side:THREE.DoubleSide});
  }
  const consoleScreen=(online,title)=>(cx,w,h)=>{
    cx.fillStyle=online?'#0f5f4a':'#5a1620';cx.fillRect(0,0,w,h);
    cx.fillStyle='#ffffff';cx.textAlign='center';cx.textBaseline='middle';
    cx.font='800 40px "JetBrains Mono", monospace';cx.fillText(online?'ONLINE ✓':'OFFLINE',w/2,h/2-18);
    cx.font='600 20px Inter, sans-serif';cx.fillStyle=online?'#bdf2cf':'#ffb3a8';cx.fillText(title,w/2,h/2+26);
  };
  const sysViews=[];
  for(const sys of SYSTEMS) {
    const {x,y:z}=sys;
    box(x,.08,z,1.7,.16,1.3,'#5f7479');
    box(x,.75,z-.2,1.2,1.2,.45,'#26434d');
    box(x,1.38,z-.2,1.28,.08,.52,sys.color);
    const off=textPlane(1.02,.62,x,.92,z+.03,256,156,consoleScreen(false,sys.short));
    const on=textPlane(1.02,.62,x,.92,z+.031,256,156,consoleScreen(true,sys.short));on.visible=false;
    const lamp=box(x,1.62,z-.2,.22,.22,.22,'#ff5a4a');
    lamp.material=new THREE.MeshBasicMaterial({color:'#ff5a4a',toneMapped:false});
    label(sys.title,sys.sub,x,2.2,z-.2,3.1);
    const ring=new THREE.Mesh(new THREE.RingGeometry(.92,1,64),glowMaterial(sys.color));
    ring.rotation.x=-Math.PI/2;ring.position.set(x,.2,z);ring.renderOrder=3;scene.add(ring);
    const beam=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,14,20,1,true),glowMaterial(sys.color));
    beam.position.set(x,7,z);scene.add(beam);
    sysViews.push({id:sys.id,x,z,off,on,lamp,ring,beam});
  }
  // Floating runtime errors over the district; the AI agents catch them.
  const errorPopups=[];
  for(let i=0;i<7;i++) {
    const text=['500','undefined','NaN','TIMEOUT','null','503','404'][i];
    const tex=canvasTexture(320,110,(cx,w,h)=>{
      cx.fillStyle='#d23b3b';cx.beginPath();cx.roundRect(4,4,w-8,h-8,20);cx.fill();
      cx.strokeStyle='#ffd0c8';cx.lineWidth=4;cx.stroke();
      cx.fillStyle='#ffffff';cx.textAlign='center';cx.textBaseline='middle';
      cx.font='800 '+(text.length>9?34:46)+'px "JetBrains Mono", monospace';cx.fillText('⚠ '+text,w/2,h/2+2);
    });
    const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthTest:false,toneMapped:false}));
    sprite.renderOrder=4;scene.add(sprite);
    errorPopups.push({sprite,x:[9,24,40,15,33,47,27][i],z:[7,12,9,21,19,22,29][i],y:3.4+(i%3)*.9,seed:i*1.7});
  }
  // The bank sprays banknotes into the street until its bug is fixed.
  const bank=BUILDINGS.find(b=>b.id==='kb-bank');
  const money=new THREE.InstancedMesh(new THREE.PlaneGeometry(.34,.17),new THREE.MeshBasicMaterial({color:'#8fd27a',side:THREE.DoubleSide,toneMapped:false}),48);
  money.frustumCulled=false;money.count=0;scene.add(money);
  const moneyT=new THREE.Object3D();
  const skyBase=new THREE.Color('#638b99'), chaosSky=new THREE.Color('#5c1a22');
  // Bug sites: a drone flies out from the AI console, marks the bug, and leaves once fixed.
  const aiSys=SYSTEMS.find(s=>s.id==='ai')||{x:28,y:21};
  const buildingById=Object.fromEntries(buildings.map(b=>[b.bounds.id,b]));
  function drone() {
    const g=new THREE.Group();scene.add(g);
    box(0,0,0,.46,.13,.46,'#2b3f47',g);
    box(0,.1,0,.22,.08,.22,'#3d5964',g);
    const eye=box(0,-.02,.24,.12,.06,.02,'#ff5a4a',g);eye.material=new THREE.MeshBasicMaterial({color:'#ff5a4a',toneMapped:false});
    const rotors=[];
    for(const [x,z] of [[-.3,-.3],[.3,-.3],[-.3,.3],[.3,.3]]){box(x,.05,z,.06,.1,.06,'#526269',g);const r=box(x,.12,z,.34,.015,.05,'#d8e3e0',g);rotors.push(r);}
    g.userData={eye,rotors};g.visible=false;return g;
  }
  const bugTag=(n)=>canvasTexture(300,100,(cx,w,h)=>{
    cx.fillStyle='#d23b3b';cx.beginPath();cx.roundRect(4,4,w-8,h-8,22);cx.fill();
    cx.strokeStyle='#fff0ec';cx.lineWidth=4;cx.stroke();
    cx.fillStyle='#fff';cx.textAlign='center';cx.textBaseline='middle';cx.font='800 42px "JetBrains Mono", monospace';
    cx.fillText('🐞 BUG-0'+n,w/2,h/2+2);
  });
  const siteViews=SITES.map((site,i)=>{
    const {x,y:z}=site;
    const ring=new THREE.Mesh(new THREE.RingGeometry(.66,.88,48),new THREE.MeshBasicMaterial({color:'#ff5a4a',transparent:true,opacity:.85,depthWrite:false,toneMapped:false,side:THREE.DoubleSide}));
    ring.rotation.x=-Math.PI/2;ring.position.set(x,.12,z);ring.renderOrder=3;ring.visible=false;scene.add(ring);
    const tag=new THREE.Sprite(new THREE.SpriteMaterial({map:bugTag(i+1),transparent:true,depthTest:false,toneMapped:false}));
    tag.renderOrder=5;tag.visible=false;tag.scale.set(1.9,.63,1);scene.add(tag);
    const beam=new THREE.Mesh(new THREE.CylinderGeometry(.08,.7,3,16,1,true),glowMaterial('#7ff0a6'));
    beam.visible=false;scene.add(beam);
    return {site,i,ring,tag,beam,drone:drone()};
  });
  // Regression: a green check pops over every building as the final wave reaches it.
  const checks=buildings.map(b=>{
    const s=new THREE.Sprite(new THREE.SpriteMaterial({map:reportedTexture,transparent:true,depthTest:false}));
    s.renderOrder=6;s.visible=false;s.position.set(b.bounds.x+4.2,b.height+1.1,b.bounds.y+1.5);scene.add(s);
    return {s,b};
  });
  // Affan himself walks the player through the incident.
  const guide=person('#7cc59a');
  box(0,.68,.165,.15,.19,.02,'#f6f3e8',guide.userData.body);
  box(0,.8,.165,.03,.1,.02,'#2f6f52',guide.userData.body);
  const guideRing=mesh(new THREE.RingGeometry(.42,.5,40),'#7cc59a',0,.09,0);
  guideRing.rotation.x=-Math.PI/2;guideRing.castShadow=false;guideRing.material=glowMaterial('#7cc59a',.7);
  guide.visible=false;guideRing.visible=false;
  function renderGuide(g,time) {
    guide.visible=guideRing.visible=!!g?.visible;
    if(!guide.visible)return;
    guide.position.set(g.x,.03,g.y);guideRing.position.set(g.x,.09,g.y);
    const body=guide.userData.body;body.rotation.y=g.angle;
    const step=g.moving&&!reducedMotion?Math.sin(time*13):0;
    guide.userData.leftLeg.rotation.x=step*.6;guide.userData.rightLeg.rotation.x=-step*.6;
    body.position.y=Math.abs(step)*.05;
    guide.userData.arms[0].rotation.x=-step*.4;
    guide.userData.arms[1].rotation.set(g.wave&&!g.moving?0:step*.4,0,g.wave&&!g.moving?2.6+(reducedMotion?0:Math.sin(time*7)*.35):0);
  }
  // Story dialog portrait: the same blocky Affan, lit like a character close-up and
  // drawn on its own transparent canvas that sits inside the dialog box.
  const portrait=(()=>{
    const host=document.getElementById('sd-figure');
    if(!host)return null;
    let r;
    try{r=new THREE.WebGLRenderer({antialias:true,alpha:true});}catch{return null;}
    r.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
    r.outputColorSpace=THREE.SRGBColorSpace;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.15;
    r.domElement.setAttribute('aria-hidden','true');host.appendChild(r.domElement);
    const ps=new THREE.Scene();
    ps.add(new THREE.HemisphereLight('#f4fbff','#35524a',2.2));
    const key=new THREE.DirectionalLight('#fff0d6',3.2);key.position.set(-2,3,4);ps.add(key);
    const rim=new THREE.DirectionalLight('#7ff0c0',3.5);rim.position.set(3,2,-3);ps.add(rim);
    const model=person('#7cc59a');model.removeFromParent();ps.add(model);
    const body=model.userData.body;
    box(0,.68,.165,.15,.19,.02,'#f6f3e8',body);
    box(0,.8,.165,.03,.1,.02,'#2f6f52',body);
    const mouth=box(0,.99,.235,.1,.028,.03,'#7a3428',body);
    const cam=new THREE.PerspectiveCamera(24,1,.1,20);
    cam.position.set(.18,1.02,3.15);cam.lookAt(.02,.86,0);
    model.rotation.y=.38;
    let w=0,h=0;
    return function(time){
      const box2=host.getBoundingClientRect();
      if(!box2.width||!box2.height)return;
      if(box2.width!==w||box2.height!==h){w=box2.width;h=box2.height;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();}
      const talking=document.getElementById('story-dialog')?.classList.contains('talking');
      const t=reducedMotion?0:time;
      body.position.y=Math.sin(t*2.2)*.012;
      body.rotation.z=Math.sin(t*1.1)*.015;
      body.rotation.y=Math.sin(t*.7)*.05;
      const arm=model.userData.arms[1];
      arm.rotation.set(talking?-.7+Math.sin(t*5)*.25:-.05,0,talking?.35:.05);
      model.userData.arms[0].rotation.set(Math.sin(t*2.2)*.03,0,-.05);
      mouth.scale.y=talking&&!reducedMotion?(Math.sin(t*22)>0?.028*3.2:.028):.028;
      r.render(ps,cam);
    };
  })();
  function renderChaos(game,now,time) {
    const startedAt=game.chaosStart||0;
    const intro=startedAt?Math.min(1,(now-startedAt)/900):0;
    const broken=intro*intro*(3-2*intro);
    for(const v of sysViews) {
      const at=healTime?healTime(v.id):null, online=at!=null;
      v.off.visible=!online;v.on.visible=online;
      v.lamp.material.color.copy(online?LAMP_ON:(Math.sin(time*6)>0?LAMP_ALARM:LAMP_DIM));
      const age=online?(now-at)/1000:99, radius=age*WAVE_SPEED;
      v.ring.visible=online&&!reducedMotion&&radius<70;
      if(v.ring.visible){v.ring.scale.setScalar(Math.max(.01,radius));v.ring.material.opacity=Math.max(0,1-radius/70)*.9;}
      v.beam.visible=online&&!reducedMotion&&age<2.5;
      if(v.beam.visible){v.beam.material.opacity=(1-age/2.5)*.55;v.beam.scale.set(1+age*.4,1,1+age*.4);}
    }
    // Buildings wobble and show an unrendered template until their own bug is fixed.
    buildings.forEach((b,i)=>{
      const cx=b.bounds.x+b.bounds.w/2, cz=b.bounds.y+b.bounds.h/2;
      const key=b.healKey||(b.healKey=SITES.some(s=>s.building===b.bounds.id)?'site:'+b.bounds.id:'auto');
      const k=broken*(1-healed(key,cx,cz,now));
      b.group.rotation.z=k*(Math.sin(time*2.3+i)*.07+.05*Math.sin(i*3));
      b.group.rotation.x=k*Math.sin(time*1.7+i*2)*.04;
      b.group.position.y=k*Math.abs(Math.sin(time*9+i))*.12;
      if(b.nameLabel){
        const glitch=k>.5&&Math.sin(time*13+i*5)>-.7;
        const map=glitch?b.nameLabel.userData.glitchMap:b.nameLabel.userData.cleanMap;
        if(b.nameLabel.material.map!==map){b.nameLabel.material.map=map;b.nameLabel.material.needsUpdate=true;}
        b.nameLabel.position.x=b.bounds.x+2+(k>.5&&!reducedMotion?Math.sin(time*31+i)*.08:0);
      }
    });
    for(const vehicle of city.traffic) {
      const model=vehicles.get(vehicle.id);
      const k=broken*(1-healed('auto',vehicle.x,vehicle.z,now));
      if(k>.001){
        model.position.y+=k*Math.max(0,Math.sin(time*5+vehicle.x))*.5;
        model.rotation.y+=k*Math.sin(time*7+vehicle.z)*.9;
        model.rotation.z=k*Math.sin(time*11+vehicle.x)*.25;
      } else model.rotation.z=0;
    }
    errorPopups.forEach(e=>{
      const k=broken*(1-healed('ai',e.x,e.z,now));
      e.sprite.visible=k>.02;
      if(!e.sprite.visible)return;
      const blink=reducedMotion||Math.sin(time*3+e.seed)>-.85;
      e.sprite.material.opacity=blink?k:k*.2;
      e.sprite.position.set(e.x+Math.sin(time*.6+e.seed)*.6,e.y+Math.sin(time*1.4+e.seed)*.35,e.z);
      e.sprite.scale.set(2.4*k,.82*k,1);
    });
    money.count=0;
    if(bank&&!reducedMotion){
      const ox=bank.x+2, oz=bank.y+1.5, k=broken*(1-healed('site:kb-bank',ox,oz,now));
      if(k>.02) for(let i=0;i<48;i++){
        const ph=(time*.55+i/48)%1, a=i*2.39996;
        moneyT.position.set(ox+Math.cos(a)*ph*4.2,6.6+ph*5-ph*ph*9.5,oz+1+Math.sin(a)*ph*4.2);
        moneyT.rotation.set(time*3+i,time*2+i*.7,0);moneyT.scale.setScalar(k);moneyT.updateMatrix();
        money.setMatrixAt(money.count++,moneyT.matrix);
      }
      money.instanceMatrix.needsUpdate=true;
    }
    const autoAt=healTime?healTime('auto'):null;
    const calm=autoAt==null?0:reducedMotion?1:Math.min(1,(now-autoAt)/2500);
    const red=broken*(1-calm)*(.55+(reducedMotion?0:Math.sin(time*2.2)*.08));
    scene.background.copy(skyBase).lerp(chaosSky,red);scene.fog.color.copy(scene.background);
    // Drones, bug tags, fix beams and the story cards.
    const aiAt=healTime?healTime('ai'):null;
    for(const v of siteViews){
      const {site}=v, fixedAt=healTime?healTime('site:'+site.id):null, fixed=fixedAt!=null;
      const launch=aiAt==null?null:aiAt+v.i*140, flight=launch==null?-1:Math.min(1,(now-launch)/1500);
      const arrived=flight>=1||(reducedMotion&&launch!=null);
      const d=v.drone;
      d.visible=launch!=null&&now>=launch&&(!fixed||now-fixedAt<1400);
      if(d.visible){
        const hx=site.x,hz=site.y,hy=3.1+(reducedMotion?0:Math.sin(time*2.5+v.i)*.12);
        if(!arrived){
          const e=flight*flight*(3-2*flight);
          d.position.set(THREE.MathUtils.lerp(aiSys.x,hx,e),THREE.MathUtils.lerp(1.8,hy,e)+Math.sin(e*Math.PI)*3,THREE.MathUtils.lerp(aiSys.y,hz,e));
        } else if(fixed){
          const up=(now-fixedAt)/1400;d.position.set(hx,hy+up*5,hz);d.scale.setScalar(Math.max(.01,1-up));
        } else {d.position.set(hx,hy,hz);d.scale.setScalar(1);}
        d.userData.rotors.forEach((r,j)=>{r.rotation.y=time*40+j;});
        d.userData.eye.material.color.set(fixed?'#7ff0a6':'#ff5a4a');
      }
      const fixing=game.fixing?.id===site.id;
      v.tag.visible=arrived&&!fixed&&game.state!=='title';
      if(v.tag.visible)v.tag.position.set(site.x,2.15+(reducedMotion?0:Math.sin(time*3+v.i)*.1),site.y);
      v.ring.visible=arrived&&(!fixed||now-fixedAt<1800);
      if(v.ring.visible){
        v.ring.material.color.set(fixed||fixing?'#7ff0a6':'#ff5a4a');
        const pulse=fixed?1+(now-fixedAt)/400:1+(reducedMotion?0:Math.sin(time*5)*.12);
        v.ring.scale.setScalar(pulse);v.ring.material.opacity=fixed?Math.max(0,1-(now-fixedAt)/1800):.85;
      }
      v.beam.visible=fixing&&!reducedMotion;
      if(v.beam.visible){v.beam.position.set(site.x,1.55,site.y);v.beam.material.opacity=.35+Math.sin(time*20)*.12;}
    }
    for(const c of checks){
      // A small check marks each building as soon as its own bug is fixed.
      const id=c.b.bounds.id, key=SITES.some(s=>s.building===id)?'site:'+id:'auto';
      const k=healed(key,c.b.bounds.x+2,c.b.bounds.y+1.5,now);
      c.s.visible=k>0;
      if(k>0){const pop=k<1?k*(1+Math.sin(k*Math.PI)*.4):1;c.s.scale.set(1.1*pop,1.1*pop,1);}
    }
    if(productionSite){
      const at=healTime?healTime('deploy'):null, p=at==null?0:Math.min(1,(now-at)/1800);
      const {scaffold,tower,beacon,liveLabel}=productionSite;
      scaffold.visible=p<.35; if(productionSite.name)productionSite.name.visible=p<.35;
      tower.visible=p>0;
      if(p>0){
        const e=p<1?1-Math.pow(1-p,3)*(1-Math.sin(p*Math.PI)*.15):1;
        tower.scale.set(1,Math.max(.01,e),1);
        beacon.visible=p>=1; beacon.scale.setScalar(.5+Math.abs(Math.sin(time*3))*.25);
      }
      liveLabel.visible=p>=1;
    }
    renderGuide(game.guide,time);
  }
  const citizenMeshes=new Map();
  const launchers=[];
  function addLauncher(model) {
    const tube=box(.34,.96,.14,.13,.4,.13,'#e8b951',model.userData.body);
    tube.visible=false;model.userData.launcher=tube;launchers.push(model);
  }
  for(const citizen of city.people) {
    const model=person(citizen.color,false,true);
    addLauncher(model);
    if(citizen.id.startsWith('worker')) {
      rock(0,1.34,0,0.32,'#ffd066',model.userData.body);
      box(0,0.68,0.18,0.5,0.12,0.04,'#edf2bb',model.userData.body);
      if(citizen.id==='worker-carry') box(0,0.55,0.46,0.55,0.42,0.42,'#b8a07d',model.userData.body);
      if(citizen.id==='worker-hammer') {
        const hammer=new THREE.Group();hammer.position.set(0.4,0.8,0.15);model.userData.body.add(hammer);
        box(0,0.15,0,0.05,0.4,0.05,'#927954',hammer);
        box(0,0.34,0,0.27,0.13,0.13,'#71838a',hammer);model.userData.hammer=hammer;
      }
    }
    citizenMeshes.set(citizen.id,model);
  }
  function wheel(x,y,z,r,parent) {
    const object=mesh(new THREE.CylinderGeometry(r,r,0.16,10),'#31464e',x,y,z,parent);
    object.rotation.z=Math.PI/2;return object;
  }
  const vehicles=new Map();
  const drivers=new Map();
  for(const v of city.traffic) {
    const model=new THREE.Group();scene.add(model);
    const rider=new THREE.Group();model.add(rider);model.userData.rider=rider;
    if(v.kind==='car') {
      box(0,0.44,0,1.05,0.46,1.95,v.color,model);
      box(0,0.85,-0.13,0.87,0.45,1.08,'#bbd8d8',model);
      box(0,1.1,-0.18,0.92,0.08,1.08,v.color,model);
      box(0,0.84,0.43,0.76,0.32,0.035,'#456c7d',model);
      for(const x of [-0.54,0.54]) for(const z of [-0.63,0.63]) wheel(x,0.25,z,0.24,model);
      for(const x of [-0.32,0.32]) {
        box(x,0.48,0.99,0.24,0.12,0.035,'#fff0bd',model);
        box(x,0.48,-0.99,0.2,0.1,0.035,'#d66e61',model);
      }
      const door=new THREE.Group();door.position.set(.55,.55,.42);model.add(door);
      box(0,0,-.42,.065,.45,.85,v.color,door);model.userData.door=door;
      rock(0,.99,-.07,.18,'#edbc91',rider);
    } else {
      for(const z of [-0.54,0.54]) wheel(0,0.29,z,0.28,model);
      box(0,0.5,0,0.26,0.25,0.85,v.color,model);
      box(0,0.7,-0.2,0.35,0.13,0.46,'#354d53',model);
      box(0,0.85,0.39,0.68,0.06,0.08,'#526970',model);
      box(0,1.01,-0.08,0.42,0.5,0.29,v.color,rider);
      rock(0,1.45,-0.02,0.25,'#f0dabb',rider);
      rock(0,1.59,-0.04,0.27,'#3d6473',rider);
      box(0,0.64,0.55,0.22,0.19,0.11,'#f9e6b3',model);
    }
    vehicles.set(v.id,model);
    const driver=person(v.color,false,true);driver.name='celebrating-driver-'+v.id;
    driver.visible=false;addLauncher(driver);drivers.set(v.id,driver);
  }
  const clouds = [];
  for (const [x, z, s] of [[7, -3, 1], [24, -5, 1.3], [51, 2, 1], [58, 22, 0.8]]) {
    const g = new THREE.Group(); g.position.set(x, 9.5, z); scene.add(g);
    for (let i = 0; i < 4; i++) {
      const puff = rock((i - 1.5) * 0.95, Math.sin(i * 2) * 0.2, 0, 0.95, '#e8f0df', g);
      puff.castShadow = false;
    }
    g.scale.setScalar(s); clouds.push({ object: g, x });
  }

  const beacon = mesh(new THREE.OctahedronGeometry(0.16), '#fff5bc', 0, 2, 0);
  const sparks = new THREE.InstancedMesh(new THREE.OctahedronGeometry(1), new THREE.MeshBasicMaterial({ color: '#ffffff' }), 128);
  sparks.count = 0; sparks.frustumCulled = false; scene.add(sparks);
  const sparkTransform = new THREE.Object3D();
  const sparkColor = new THREE.Color();
  // Title greeter: a guide walks out of the city toward the viewer, growing from
  // tiny to life-size, then the game shows the "play or resume" choice. It has
  // its own perspective camera, drawn over the orthographic city.
  const gScene = new THREE.Scene();
  gScene.add(new THREE.HemisphereLight('#f4fbff', '#5b6f4e', 2.5));
  const gSun = new THREE.DirectionalLight('#fff1cb', 2.4); gSun.position.set(-3, 6, 6); gScene.add(gSun);
  const gCamera = new THREE.PerspectiveCamera(30, 1, 0.1, 200);
  const greeter = new THREE.Group(); gScene.add(greeter);
  const gBody = new THREE.Group(); greeter.add(gBody);
  const gLegs = [-1, 1].map(side => {
    const hip = new THREE.Group(); hip.position.set(side * 0.12, 0.42, 0); gBody.add(hip);
    box(0, -0.2, 0, 0.18, 0.4, 0.22, '#294951', hip);
    box(0, -0.39, 0.05, 0.2, 0.07, 0.3, '#1d2b30', hip);
    return hip;
  });
  box(0, 0.66, 0, 0.54, 0.56, 0.32, '#7cc59a', gBody);
  box(0, 0.68, 0.165, 0.15, 0.19, 0.02, '#f6f3e8', gBody);   // name badge
  box(0, 0.8, 0.165, 0.03, 0.1, 0.02, '#2f6f52', gBody);     // lanyard
  rock(0, 1.12, 0, 0.3, '#efbc8d', gBody);
  rock(0, 1.3, -0.025, 0.31, '#3b2f26', gBody);
  for (const side of [-1, 1]) box(side * 0.11, 1.12, 0.26, 0.045, 0.06, 0.025, '#23333b', gBody);
  box(0, 1.01, 0.26, 0.12, 0.025, 0.02, '#a8574a', gBody);    // smile
  const gArms = [-1, 1].map(side => {
    const shoulder = new THREE.Group(); shoulder.position.set(side * 0.34, 0.86, 0); gBody.add(shoulder);
    box(0, -0.22, 0, 0.15, 0.45, 0.2, '#7cc59a', shoulder);
    rock(0, -0.48, 0.015, 0.095, '#efbc8d', shoulder);
    return shoulder;
  });
  const gShadow = new THREE.Mesh(new THREE.CircleGeometry(0.45, 28),
    new THREE.MeshBasicMaterial({ color: '#08161b', transparent: true, opacity: 0.3, depthWrite: false }));
  gShadow.rotation.x = -Math.PI / 2; gShadow.position.y = 0.004; greeter.add(gShadow);
  greeter.traverse(o => { o.castShadow = false; o.receiveShadow = false; });
  const WALK_MS = 3600, START_Z = -44, gTan = Math.tan(THREE.MathUtils.degToRad(15));
  const greet = { start: 0, arrived: false, done: false, anchor: null, frame: null };
  const gHead = new THREE.Vector3();
  const HAIR_TOP = 1.62;                       // top of the guide's hair, in world units
  function greeterLayout() {
    const narrow = aspect < 0.9;
    // Screen targets in NDC: where the feet land, where the hair ends, and x.
    let feet = narrow ? -0.7 : -0.86, head = narrow ? 0.02 : -0.06;
    const ndcX = narrow ? 0 : 0.5;
    let reach = 1.48;                        // world height that lands on the head target
    if (narrow && greet.frame) {
      reach = HAIR_TOP;
      // On phones the bubble sits above the guide: start the hair just below it,
      // so the face is never covered whatever the screen or browser toolbars.
      const toNdc = y => 1 - 2 * y / innerHeight;
      head = toNdc(greet.frame.headY);
      feet = Math.max(-1.08, Math.min(toNdc(greet.frame.feetY), head - 0.34));
    }
    const k = reach / (head - feet);      // half-height of the view at the final spot
    return { k, dist: k / gTan, height: -feet * k, x: ndcX * k * aspect };
  }
  function renderGreeter(now, time) {
    if (greet.done) return;
    if (!greet.start) greet.start = now;
    const L = greeterLayout();
    gCamera.aspect = aspect; gCamera.position.set(0, L.height, L.dist);
    gCamera.lookAt(0, L.height, 0); gCamera.updateProjectionMatrix();
    const p = reducedMotion ? 1 : Math.min((now - greet.start) / WALK_MS, 1);
    const e = 1 - Math.pow(1 - p, 2.2);
    const farX = 0.08 * (L.dist - START_Z) * gTan * aspect;
    greeter.position.set(farX + (L.x - farX) * e, 0, START_Z * (1 - e));
    const walking = p < 1;
    const stride = walking ? Math.sin(time * 9) : 0;
    gLegs[0].rotation.x = stride * 0.55; gLegs[1].rotation.x = -stride * 0.55;
    gArms[0].rotation.x = -stride * 0.45;
    gBody.position.y = walking ? Math.abs(stride) * 0.05 : 0;
    if (walking) { gArms[1].rotation.set(stride * 0.45, 0, 0); gBody.rotation.y = 0; }
    else {
      // Arrived: turn slightly toward the centre and wave.
      const since = (now - greet.start - WALK_MS) / 1000;
      gBody.rotation.y = aspect < 0.9 ? 0 : -0.22;
      gArms[1].rotation.set(0, 0, 2.5 + (reducedMotion ? 0 : Math.sin(since * 7) * 0.35));
      gBody.position.y = reducedMotion ? 0 : Math.max(0, Math.sin(since * 2.2)) * 0.02;
    }
    renderer.autoClear = false; renderer.clearDepth();
    renderer.render(gScene, gCamera);
    renderer.autoClear = true;
    gHead.set(greeter.position.x, HAIR_TOP, greeter.position.z).project(gCamera);
    const hx = (gHead.x * 0.5 + 0.5) * innerWidth, hy = (-gHead.y * 0.5 + 0.5) * innerHeight;
    gHead.set(greeter.position.x + 0.4, 1.12, greeter.position.z).project(gCamera);
    // r: the head's on-screen half-width, so the bubble can sit beside it.
    greet.anchor = { x: hx, y: hy, r: Math.abs((gHead.x * 0.5 + 0.5) * innerWidth - hx) };
    if (!walking && !greet.arrived) {
      greet.arrived = true;
      window.dispatchEvent(new CustomEvent('greeter:arrived'));
    }
  }


  // ===== Weather: the city's mood follows the build. A storm while it is broken
  // (rain, low light, lightning), sun breaking through over each fixed building,
  // and a rainbow once the regression is green.
  const weather={storm:0,flash:0,flashAt:0,nextFlash:0,rainbow:0,baseAmbient:ambient.intensity,baseSun:sun.intensity,windowBase:0};
  const stormSky=new THREE.Color('#2a3140'), flashSky=new THREE.Color('#dfe8ff');
  const RAIN=innerWidth<700?450:900;
  const rain=(()=>{
    const pos=new Float32Array(RAIN*6), seed=new Float32Array(RAIN*6);
    for(let i=0;i<RAIN;i++){
      const x=Math.random()*64-32, z=Math.random()*52-30, y=Math.random(), v=.8+Math.random()*.5;
      for(let e=0;e<2;e++){const k=(i*2+e)*3;pos[k]=x;pos[k+1]=e;pos[k+2]=z;seed[k]=y;seed[k+1]=v;}
    }
    const g=new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('seed',new THREE.BufferAttribute(seed,3));
    const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,
      uniforms:{uTime:{value:0},uCenter:{value:new THREE.Vector3()},uOpacity:{value:0}},
      vertexShader:'attribute vec3 seed;uniform float uTime;uniform vec3 uCenter;varying float vEnd;'+
        'void main(){float H=20.;float y=mod(seed.x*H-uTime*19.*seed.y,H);'+
        'vec3 p=vec3(uCenter.x+position.x+y*.1,y+position.y*1.25,uCenter.z+position.z);vEnd=position.y;'+
        'gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',
      fragmentShader:'uniform float uOpacity;varying float vEnd;void main(){gl_FragColor=vec4(.86,.92,1.,uOpacity*(.2+.8*vEnd));}'});
    const l=new THREE.LineSegments(g,m);l.frustumCulled=false;l.renderOrder=4;l.visible=false;scene.add(l);return l;
  })();
  // Soft light shafts, angled along the sun, that land on a building when its bug is fixed.
  const sunDir=sun.position.clone().sub(sun.target.position).normalize();
  const shaftGeometry=new THREE.CylinderGeometry(1.25,3.3,22,24,1,true);shaftGeometry.translate(0,11,0);
  const shaftShader={vertexShader:'varying vec2 vUv;varying float vEdge;void main(){vUv=uv;vec3 n=normalize(normalMatrix*normal);vEdge=abs(n.z);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'uniform float uOpacity;varying vec2 vUv;varying float vEdge;void main(){float a=uOpacity*smoothstep(0.,.12,vUv.y)*pow(1.-vUv.y,1.4)*pow(vEdge,1.6);gl_FragColor=vec4(1.,.9,.62,a);}'};
  const shafts=SITES.map(site=>{
    const b=BUILDINGS.find(x=>x.id===site.building);if(!b)return null;
    const m=new THREE.Mesh(shaftGeometry,new THREE.ShaderMaterial({...shaftShader,uniforms:{uOpacity:{value:0}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide}));
    m.position.set(b.x+b.w/2,0,b.y+b.h/2);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),sunDir);
    m.visible=false;m.renderOrder=3;scene.add(m);return {m,key:'site:'+site.id};
  }).filter(Boolean);
  // A rainbow standing over the district, fixed in the world: legs at the west and
  // east ends, the arc over the middle. It does not follow the player.
  const rainbowGeometry=new THREE.PlaneGeometry(2,1);rainbowGeometry.translate(0,.5,0);
  const rainbow=new THREE.Mesh(rainbowGeometry,new THREE.ShaderMaterial({transparent:true,depthWrite:false,depthTest:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,
    uniforms:{uOpacity:{value:0}},
    vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'uniform float uOpacity;varying vec2 vUv;vec3 hue(float h){return clamp(abs(mod(h*6.+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.);}'+
      'void main(){float r=length(vec2((vUv.x-.5)*2.,vUv.y));float b=(r-.85)/.11;if(b<0.||b>1.)discard;'+
      'float edge=smoothstep(0.,.2,b)*smoothstep(1.,.8,b);float fade=smoothstep(.05,.45,vUv.y);'+
      'gl_FragColor=vec4(hue((1.-b)*.76)*edge*fade*uOpacity,1.);}'}));
  // Drawn on its own after post effects, so bloom and tilt blur never smear it.
  const overlayScene=new THREE.Scene();
  rainbow.renderOrder=6;rainbow.frustumCulled=false;rainbow.visible=false;overlayScene.add(rainbow);
  // The storm vignette, drawn here rather than as a full-screen HTML layer: a DOM layer
  // over the canvas made the browser re-composite the whole Retina screen every frame.
  const vignette=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,
    uniforms:{uStrength:{value:0}},
    vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:'uniform float uStrength;varying vec2 vUv;void main(){float r=length((vUv-.5)*2.)*.7071;'+
      'vec4 c=mix(vec4(.07,.086,.157,.12),vec4(.275,.055,.118,.55),smoothstep(.3,1.,r));gl_FragColor=vec4(c.rgb,c.a*uStrength);}'}));
  vignette.frustumCulled=false;vignette.renderOrder=9;vignette.visible=false;overlayScene.add(vignette);
  {const view=new THREE.OrthographicCamera();view.position.copy(offset);view.lookAt(0,0,0);rainbow.quaternion.copy(view.quaternion);}
  rainbow.position.set(28,0,34);rainbow.scale.setScalar(27);
  // The production deploy's green wave across the ground.
  const deployRing=new THREE.Mesh(new THREE.RingGeometry(.93,1,128),glowMaterial('#7ff0a6'));
  deployRing.rotation.x=-Math.PI/2;deployRing.position.y=.12;deployRing.visible=false;scene.add(deployRing);
  function updateWeather(game,now,time,dt,zoom){
    const startedAt=game.chaosStart||0, intro=startedAt?Math.min(1,(now-startedAt)/900):0;
    const autoAt=healTime?healTime('auto'):null, calm=autoAt==null?0:Math.min(1,(now-autoAt)/2500);
    const fixed=SITES.filter(x=>healTime&&healTime('site:'+x.id)!=null).length;
    const alarm=game.state==='title'?0:intro*(1-calm)*(.35+.55*(1-fixed/Math.max(1,SITES.length)));
    vignette.visible=alarm>.01;
    if(vignette.visible)vignette.material.uniforms.uStrength.value=alarm*(reducedMotion?1:1+.12*Math.sin(time*3.93));
    const target=intro*(1-calm)*(1-.45*fixed/Math.max(1,SITES.length));
    weather.storm+=(target-weather.storm)*(reducedMotion?1:1-Math.exp(-dt*1.6));
    const storm=weather.storm;
    // Lightning, now and then, while the storm is heavy.
    if(!reducedMotion&&storm>.45&&now>weather.nextFlash){
      if(weather.nextFlash)weather.flashAt=now;
      weather.nextFlash=now+3800+Math.random()*5200;
      if(weather.flashAt===now)window.GameAudio?.thunder?.();
    }
    const ft=(now-weather.flashAt)/1000;
    weather.flash=storm<.2||ft>.7?0:ft<.06?1:ft<.13?.15:ft<.22?.75:Math.max(0,.75-(ft-.22)*1.6);
    ambient.intensity=weather.baseAmbient*(1-.5*storm)+weather.flash*2.4;
    sun.intensity=weather.baseSun*(1-.78*storm)+weather.flash*1.6;
    scene.background.lerp(stormSky,storm*.55).lerp(flashSky,weather.flash*.5);scene.fog.color.copy(scene.background);
    rain.visible=storm>.03&&!reducedMotion;
    if(rain.visible){const u=rain.material.uniforms;u.uTime.value=time;u.uOpacity.value=Math.min(1,storm*1.25);u.uCenter.value.set(focus.x,0,focus.z);}
    for(const sh of shafts){
      const at=healTime?healTime(sh.key):null, t=at==null?-1:(now-at)/1000;
      const o=t<0||t>4.5?0:t<.6?t/.6:t<2.2?1:1-(t-2.2)/2.3;
      sh.m.visible=o>0&&!reducedMotion;sh.m.material.uniforms.uOpacity.value=o*.38;
    }
    // Rainbow: fades in after the regression, steps aside for the deploy cinematic.
    // A brief moment after the regression, then again for the finale only.
    const want=autoAt==null||game.state==='deploying'?0:game.state==='celebration'?.2:now-autoAt<7000?.26:0;
    weather.rainbow+=(want*calm-weather.rainbow)*(1-Math.exp(-dt*(want?.8:3)));
    rainbow.visible=weather.rainbow>.01;
    if(rainbow.visible)rainbow.material.uniforms.uOpacity.value=weather.rainbow;
    // Deploy: a green wave rolls out from production and lights every window on its way.
    const deployAt=healTime?healTime('deploy'):null, dAge=deployAt==null?-1:(now-deployAt)/1000;
    deployRing.visible=dAge>=0&&dAge<4.5&&!reducedMotion;
    if(deployRing.visible){const o=HEAL.deploy||DEPLOY;deployRing.position.x=o.x;deployRing.position.z=o.y;deployRing.scale.setScalar(Math.max(.01,dAge*WAVE_SPEED));deployRing.material.opacity=Math.max(0,1-dAge/4.5)*.9;}
    buildings.forEach(b=>{
      const k=deployAt==null?0:healed('deploy',b.bounds.x+b.bounds.w/2,b.bounds.y+b.bounds.h/2,now);
      const glow=weather.windowBase+Math.sin(k*Math.PI)*1.5+k*.22;
      b.materials.forEach(mat=>{if(mat.userData.window){if(mat.emissiveIntensity!==glow)mat.emissiveIntensity=glow;}});
    });
  }
  // ===== Production deploy cinematic: the camera flies in and circles the tower
  // while a CI/CD pipeline ticks through its stages in the air.
  const cine={start:0,angle:0,stage:-1};
  const PIPE=[['BUILD',.35],['TEST',1.05],['SECURITY',1.75],['DEPLOY',2.6]];
  const pipeCanvas=document.createElement('canvas');pipeCanvas.width=1280;pipeCanvas.height=300;
  const pipeTexture=new THREE.CanvasTexture(pipeCanvas);pipeTexture.colorSpace=THREE.SRGBColorSpace;pipeTexture.anisotropy=maxAnisotropy;
  const pipe=new THREE.Sprite(new THREE.SpriteMaterial({map:pipeTexture,transparent:true,depthTest:false,toneMapped:false,opacity:0}));
  pipe.renderOrder=7;pipe.scale.set(8.4,8.4*300/1280,1);pipe.visible=false;scene.add(pipe);
  function drawPipeline(done){
    const cx=pipeCanvas.getContext('2d');if(!cx)return;
    cx.setTransform(2,0,0,2,0,0);cx.clearRect(0,0,640,150);
    cx.fillStyle='#0d2a2ef2';cx.strokeStyle=done>=PIPE.length?'#9ff0b8':'#9ff0b866';cx.lineWidth=2.5;
    cx.beginPath();cx.roundRect(4,4,632,142,22);cx.fill();cx.stroke();
    cx.textAlign='left';cx.fillStyle='#9ff0b8';cx.font='700 17px "JetBrains Mono", monospace';
    cx.fillText(done>=PIPE.length?'PIPELINE ✓ v5.0.0 → PRODUCTION':'PIPELINE · v5.0.0 → PRODUCTION',26,38);
    PIPE.forEach(([name],i)=>{
      const x=26+i*152, y=60, ok=i<done, run=i===done;
      cx.fillStyle=ok?'#1f7a55':run?'#6b5417':'#ffffff14';cx.beginPath();cx.roundRect(x,y,136,62,14);cx.fill();
      cx.fillStyle=ok?'#c9ffd9':run?'#ffe08a':'#ffffff66';cx.font='800 26px Inter, sans-serif';cx.textAlign='center';
      cx.fillText(ok?'✓':run?'●':'○',x+30,y+41);
      cx.font='700 15px "JetBrains Mono", monospace';cx.textAlign='left';cx.fillText(name,x+50,y+38);
      if(i<PIPE.length-1){cx.fillStyle='#ffffff40';cx.fillRect(x+136,y+30,16,3);}
    });
    pipeTexture.needsUpdate=true;
  }
  function updateCinematic(game,now,dt){
    const active=(game.state==='deploying'||game.state==='celebration')&&!!DEPLOY;
    if(game.state==='deploying'&&!cine.start){cine.start=now;cine.stage=-1;}
    if(!active)cine.start=0;
    const t=cine.start?(now-cine.start)/1000:-1;
    const flying=game.state==='deploying'&&!reducedMotion;
    const wantAngle=flying?-.55+t*.38:0;
    cine.angle+=(wantAngle-cine.angle)*(reducedMotion?1:1-Math.exp(-dt*(flying?2.6:1.4)));
    // Pipeline panel above the tower.
    const show=!!cine.start&&(game.state==='deploying'||now-(game.celebrationTime||0)<2500);
    const done=t<0?0:PIPE.filter(([,at])=>t>=at).length;
    if(show&&done!==cine.stage){cine.stage=done;drawPipeline(done);}
    const target=show&&t>.15?1:0;
    pipe.material.opacity+=(target-pipe.material.opacity)*(1-Math.exp(-dt*6));
    pipe.visible=pipe.material.opacity>.02;
    if(pipe.visible)pipe.position.set(DEPLOY.x,9.4,DEPLOY.y);
    return flying;
  }
  // ===== Post: tilt-shift (a miniature look) and a soft bloom, only where there is
  // headroom: WebGL2, a big screen with a mouse, and the device keeping up.
  const post=(()=>{
    if(!renderer.capabilities?.isWebGL2||typeof renderer.setRenderTarget!=='function')return null;
    // Flagged like an XR target so materials tone-map exactly as they do on screen
    // (labels that opt out stay exact); the final pass converts to sRGB.
    // Retina: an 8-bit target holding the final sRGB picture (half the bandwidth, and
    // 2x pixels need no MSAA). Other screens: half-float linear with MSAA, encoded last.
    const display=(window.devicePixelRatio||1)>=2;
    const sceneRT=display?new THREE.WebGLRenderTarget(1,1):new THREE.WebGLRenderTarget(1,1,{samples:4,type:THREE.HalfFloatType});
    sceneRT.isXRRenderTarget=true;sceneRT.texture.colorSpace=display?THREE.SRGBColorSpace:THREE.LinearSRGBColorSpace;
    const blurType=display?THREE.UnsignedByteType:THREE.HalfFloatType;
    const blurA=new THREE.WebGLRenderTarget(1,1,{depthBuffer:false,type:blurType}), blurB=new THREE.WebGLRenderTarget(1,1,{depthBuffer:false,type:blurType});
    const vs='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
    const blurMat=new THREE.ShaderMaterial({toneMapped:false,depthTest:false,depthWrite:false,
      uniforms:{tSrc:{value:null},uDir:{value:new THREE.Vector2()}},vertexShader:vs,
      fragmentShader:'uniform sampler2D tSrc;uniform vec2 uDir;varying vec2 vUv;void main(){'+
        'vec4 c=texture2D(tSrc,vUv)*.2270;'+
        'c+=(texture2D(tSrc,vUv+uDir*1.3846)+texture2D(tSrc,vUv-uDir*1.3846))*.3162;'+
        'c+=(texture2D(tSrc,vUv+uDir*3.2308)+texture2D(tSrc,vUv-uDir*3.2308))*.0703;gl_FragColor=c;}'});
    const compMat=new THREE.ShaderMaterial({toneMapped:false,depthTest:false,depthWrite:false,defines:display?{DISPLAY_SPACE:''}:{},
      uniforms:{tScene:{value:sceneRT.texture},tBlur:{value:blurB.texture},uTilt:{value:1},uBloom:{value:.32},uFocus:{value:.52},uBand:{value:.2},uThreshold:{value:display?.72:.5}},vertexShader:vs,
      fragmentShader:'uniform sampler2D tScene,tBlur;uniform float uTilt,uBloom,uFocus,uBand,uThreshold;varying vec2 vUv;void main(){'+
        'vec3 c=texture2D(tScene,vUv).rgb;vec3 b=texture2D(tBlur,vUv).rgb;'+
        'float t=smoothstep(uBand,uBand+.32,abs(vUv.y-uFocus))*uTilt;'+
        'vec3 col=mix(c,b,t*.92);'+
        'float sat=max(b.r,max(b.g,b.b))-min(b.r,min(b.g,b.b));'+
        'vec3 glow=max(b-vec3(uThreshold),0.)*smoothstep(.12,.35,sat);col+=glow*uBloom*2.4;'+
        'col*=1.+t*.06;gl_FragColor=vec4(col,1.);\n#ifndef DISPLAY_SPACE\n#include <colorspace_fragment>\n#endif\n}'});
    const quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2),compMat);quad.frustumCulled=false;
    const quadScene=new THREE.Scene();quadScene.add(quad);
    const quadCam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
    const buffer=new THREE.Vector2();
    let enabled=false;
    const allowed=()=>!reducedMotion&&innerWidth>=900&&!matchMedia('(pointer: coarse)').matches;
    function resizeTargets(){
      renderer.getDrawingBufferSize(buffer);
      sceneRT.setSize(buffer.x,buffer.y);
      const w=Math.max(1,Math.round(buffer.x/5)), h=Math.max(1,Math.round(buffer.y/5));
      blurA.setSize(w,h);blurB.setSize(w,h);
    }
    function pass(mat,target){quad.material=mat;renderer.setRenderTarget(target);renderer.render(quadScene,quadCam);}
    return {
      get enabled(){return enabled;},
      set enabled(v){enabled=v&&allowed();if(enabled)resizeTargets();},
      resize(){enabled=enabled&&allowed();if(enabled)resizeTargets();},
      render(){
        renderer.setRenderTarget(sceneRT);renderer.render(scene,camera);
        const w=blurA.width,h=blurA.height;
        blurMat.uniforms.tSrc.value=sceneRT.texture;blurMat.uniforms.uDir.value.set(1.6/w,0);pass(blurMat,blurA);
        blurMat.uniforms.tSrc.value=blurA.texture;blurMat.uniforms.uDir.value.set(0,1.6/h);pass(blurMat,blurB);
        blurMat.uniforms.tSrc.value=blurB.texture;blurMat.uniforms.uDir.value.set(2.4/w,0);pass(blurMat,blurA);
        blurMat.uniforms.tSrc.value=blurA.texture;blurMat.uniforms.uDir.value.set(0,2.4/h);pass(blurMat,blurB);
        pass(compMat,null);
      },
      setTilt(v){compMat.uniforms.uTilt.value=v;},
      // Builds every shader the effects use (for the target each draws into) ahead of time.
      async warm(){
        if(!renderer.compileAsync)return;
        if(enabled){renderer.setRenderTarget(sceneRT);await renderer.compileAsync(scene,camera);}
        quad.material=blurMat;renderer.setRenderTarget(blurA);await renderer.compileAsync(quadScene,quadCam);
        quad.material=compMat;renderer.setRenderTarget(null);await renderer.compileAsync(quadScene,quadCam);
      }
    };
  })();
  if(post)post.enabled=true;
  let tiltMix=1;

  let viewFrac = .5;
  const projected = new THREE.Vector3();
  const desiredFocus = new THREE.Vector3();
  const orbitOffset = new THREE.Vector3(), UP_AXIS = new THREE.Vector3(0, 1, 0);
  function project(px, py, height = 1.9) {
    projected.set(px / 32, height, py / 32).project(camera);
    return { x: (projected.x * 0.5 + 0.5) * innerWidth, y: (-projected.y * 0.5 + 0.5) * innerHeight, visible: projected.z < 1 };
  }
  const arrow = document.createElement('div');
  arrow.id = 'world-direction'; arrow.setAttribute('aria-hidden', 'true');
  arrow.innerHTML = '<span>➤</span>'; document.getElementById('game-root').appendChild(arrow);
  function resize() {
    aspect = innerWidth / innerHeight;
    pickMaxRatio();renderer.setPixelRatio(quality.ratio);
    renderer.setSize(innerWidth, innerHeight);
    post?.resize();
  }
  function adaptQuality(frameMs){
    if(frameMs>100)return; // hidden tab or a one-off hitch
    quality.frames++;quality.sum+=frameMs;
    if(quality.frames<(post?.enabled?45:90))return;
    const avg=quality.sum/quality.frames;quality.frames=0;quality.sum=0;
    let next=quality.ratio;
    // The post effects are the first thing to go if the device can't hold 60 fps.
    // Then resolution steps down after two slow stretches (under ~45 fps for ~3 s). A step
    // back up that proves too slow locks the level, so the canvas doesn't keep resizing
    // (every resize is a visible hitch).
    if(avg>19&&post?.enabled){post.enabled=false;quality.slow=0;quality.good=-4;}
    else if(avg>22&&quality.ratio>quality.min){if(++quality.slow>=2){next=Math.max(quality.min,quality.ratio-.25);quality.slow=0;quality.good=0;if(performance.now()-quality.upAt<12000)quality.locked=true;}}
    else{quality.slow=0;if(!quality.locked&&avg<17.6&&quality.ratio<quality.max&&++quality.good>=4){next=Math.min(quality.max,quality.ratio+.25);quality.good=0;quality.upAt=performance.now();}}
    if(next!==quality.ratio){quality.ratio=next;renderer.setPixelRatio(next);renderer.setSize(innerWidth,innerHeight);post?.resize();}
  }
  window.addEventListener('resize', resize); resize();
  function render(game, target) {
    const now = performance.now();
    adaptQuality(now-lastFrame);
    const dt = Math.min((now - lastFrame) / 1000, 0.05); lastFrame = now;
    const time = reducedMotion ? 0 : now / 1000;
    const celebrating=game.state==='celebration', crowdMix=city.celebrationMix;
    // The deploy intro and the finale show the whole district.
    const title = game.state === 'title' || game.state === 'celebration' || game.state === 'intro';
    const clock=new Date(), minute=clock.getHours()*60+clock.getMinutes();
    if(minute!==lastMinute){
      lastMinute=minute;const {daylight,phase}=city.getTimeOfDay(clock);currentDaylight=daylight;
      weather.baseAmbient=.85+daylight*1.55;weather.baseSun=.45+daylight*2.95;weather.windowBase=(1-daylight)*.55;
      sun.color.set(daylight<.9?'#b8ccff':'#fff1cb');
      skyBase.set('#101e38').lerp(new THREE.Color('#638b99'),daylight);scene.background.copy(skyBase);scene.fog.color.copy(scene.background);
      nightLamps.forEach(({bulb})=>{bulb.material.emissiveIntensity=1-daylight;});poolMaterial.opacity=(1-daylight)*.55;
      buildings.forEach(b=>b.materials.forEach(mat=>{if(mat.userData.window)mat.emissive.set('#efc986');}));
      const badge=document.getElementById('time-badge');if(badge)badge.textContent=({night:'☾ NIGHT',dawn:'☀ DAWN',day:'☀ DAY',dusk:'◐ DUSK'})[phase]+' · '+clock.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
    }
    const flying = updateCinematic(game, now, dt);
    const targetHeight = flying ? (aspect < 1 ? 20 : 15) : title ? (aspect < 1 ? 49 : 42) : (aspect < 1 ? 24 : 21);
    const blend = reducedMotion ? 1 : 1 - Math.exp(-dt * 4);
    zoomHeight += (targetHeight - zoomHeight) * blend;
    if (flying) desiredFocus.set(DEPLOY.x, 3.2, DEPLOY.y);
    // While chatting, the chat panel fills the lower screen: frame the walkers higher up.
    else desiredFocus.set(title ? 28 : game.player.x / 32 + 0.32, celebrating?3:0, title ? 17 : game.player.y / 32 + 0.4);
    // While chatting, the chat panel (and on phones the keyboard) covers the lower
    // screen: the chat reports where the open area's middle is, and the frame shifts so
    // the two walkers sit there.
    const wantFrac = game.state === 'chat' && window.QuestChatView ? window.QuestChatView.frac : .5;
    viewFrac += (wantFrac - viewFrac) * blend;
    focus.lerp(desiredFocus, flying && !reducedMotion ? 1 - Math.exp(-dt * 2.2) : blend);
    orbitOffset.copy(offset).applyAxisAngle(UP_AXIS, cine.angle);
    camera.position.copy(focus).add(orbitOffset); camera.lookAt(focus);
    camera.left = -zoomHeight * aspect / 2; camera.right = zoomHeight * aspect / 2;
    camera.top = zoomHeight * viewFrac; camera.bottom = camera.top - zoomHeight;
    camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    player.position.set(game.player.x / 32 + 0.32, 0.03, game.player.y / 32 + 0.4);
    const body = player.userData.body;
    body.rotation.y = FACING[game.player.dir];
    const stride = game.player.moving && (game.state === 'playing' || game.state === 'chat') ? Math.sin(time * 14) : 0;
    player.userData.leftLeg.rotation.x = stride * 0.6;
    player.userData.rightLeg.rotation.x = -stride * 0.6;
    body.position.y = Math.abs(stride) * 0.055;
    ring.position.set(player.position.x, 0.09, player.position.z);
    for(const citizen of city.people) {
      const model=citizenMeshes.get(citizen.id);
      model.position.set(citizen.x,0.06,citizen.z);
      model.userData.body.rotation.y=citizen.angle;
      model.userData.launcher.visible=celebrating;
      model.userData.arms[1].rotation.x=celebrating?-2.6:0;
      const step=citizen.moving?Math.sin(time*9+citizen.x)*0.5:0;
      model.userData.leftLeg.rotation.x=step;model.userData.rightLeg.rotation.x=-step;
      if(model.userData.hammer) {
        model.userData.hammer.visible=!celebrating;
        const strike=-.8+Math.sin(time*5)*1.1;
        model.userData.hammer.rotation.x=strike;
        if(!celebrating)model.userData.arms[1].rotation.x=strike;
      }
    }
    for(const vehicle of city.traffic) {
      const model=vehicles.get(vehicle.id);model.position.set(vehicle.x,0.08,vehicle.z);model.rotation.y=vehicle.angle;
      const driver=drivers.get(vehicle.id), outside=crowdMix>.02;
      driver.visible=outside;model.userData.rider.visible=!outside;
      const walkOut=crowdMix*crowdMix*(3-2*crowdMix);
      driver.position.set(vehicle.x+Math.cos(vehicle.angle)*1.55*walkOut,.08+(1-walkOut)*.25,vehicle.z-Math.sin(vehicle.angle)*1.55*walkOut);
      driver.userData.body.rotation.y=vehicle.angle;
      driver.userData.launcher.visible=celebrating && crowdMix>.8;
      driver.userData.arms[1].rotation.x=celebrating && crowdMix>.8?-2.6:0;
      const walking=!reducedMotion && crowdMix>0 && crowdMix<1 ? Math.sin(time*12)*.5:0;
      driver.userData.leftLeg.rotation.x=walking;driver.userData.rightLeg.rotation.x=-walking;
      if(model.userData.door)model.userData.door.rotation.y=-Math.sin(crowdMix*Math.PI)*1.35;
    }
    renderChaos(game,now,time);
    updateWeather(game,now,time,dt,zoomHeight);
    if(portrait&&document.body.classList.contains('dialog-open'))portrait(time);
    for(const {cable,load} of craneParts) {
      const lift=Math.sin(time*0.45)*0.65;
      load.position.y=4.9+lift;
      cable.scale.y=4.4-lift;cable.position.y=7.2+lift/2;
    }
    for(const building of buildings) {
      const b=building.bounds;
      const behind=!title && player.position.x>b.x-0.65 && player.position.x<b.x+b.w+0.65 &&
        player.position.z<b.y+b.h && player.position.z>b.y-building.height*1.05;
      if(building.interior) building.interior.visible=behind;
      for(const mat of building.materials) {
        mat.opacity+=((behind?0.2:1)-mat.opacity)*blend;
        mat.depthWrite=mat.opacity>0.95;
      }
    }
    interiorPeople.forEach((person,i)=>{
      const phase=time*.7+i, moving=!reducedMotion;
      person.position.x=Math.sin(phase)*1.3;person.userData.body.rotation.y=Math.cos(phase)>0?Math.PI/2:-Math.PI/2;
      person.userData.leftLeg.rotation.x=moving?Math.sin(time*8+i)*.45:0;person.userData.rightLeg.rotation.x=-person.userData.leftLeg.rotation.x;
    });
    const celebrationAge=(now-game.celebrationTime)/1000;
    // Staggered rockets originate at each participant, then burst across the sky.
    finale.count=0;
    if(celebrating && !reducedMotion) launchers.forEach((model,index)=>{
      if(!model.visible || !model.userData.launcher.visible)return;
      const elapsed=celebrationAge-1-index*.07;if(elapsed<0)return;
      const phase=elapsed%4.6, flight=1.25, burst=phase-flight;
      model.updateWorldMatrix(true,true);
      const origin=model.userData.launcher.getWorldPosition(model.userData.origin||(model.userData.origin=new THREE.Vector3()));
      const apex=(model.userData.apex||(model.userData.apex=new THREE.Vector3())).set(origin.x+(28-origin.x)*.24,10+(index%4)*1.3,origin.z+(16-origin.z)*.24);
      const hue=(index*.137+Math.floor(elapsed/4.6)*.17)%1;
      const count=phase<flight?8:48;
      for(let j=0;j<count;j++){
        let size;
        if(phase<flight){const t=Math.max(0,(phase-j*.023)/flight);finaleTransform.position.copy(origin).lerp(apex,t);size=(1-j/9)*.13;}
        else {
          const radius=burst*3.1, polar=Math.acos(1-2*(j+.5)/48),azimuth=j*2.39996;
          finaleTransform.position.set(apex.x+Math.sin(polar)*Math.cos(azimuth)*radius,apex.y+Math.cos(polar)*radius-burst*burst*.65,apex.z+Math.sin(polar)*Math.sin(azimuth)*radius);
          size=Math.max(0,1-burst/3.35)*(.12+(j%3)*.028);
        }
        finaleTransform.scale.setScalar(size);finaleTransform.updateMatrix();
        finale.setMatrixAt(finale.count,finaleTransform.matrix);finale.setColorAt(finale.count,finaleColor.setHSL(hue,.85,phase<flight?.78:.65));finale.count++;
      }
    });
    finale.instanceMatrix.needsUpdate=true;if(finale.instanceColor)finale.instanceColor.needsUpdate=true;
    clouds.forEach((c, i) => { c.object.position.x = c.x + Math.sin(time * 0.13 + i) * 1.2; });
    sparks.count = reducedMotion ? 0 : Math.min(particles.length, 128);
    for (let i = 0; i < sparks.count; i++) {
      const p = particles[i];
      const life = Math.max(0, p.life / p.maxLife);
      sparkTransform.position.set(p.x / 32, 0.3 + life * 0.7, p.y / 32);
      sparkTransform.scale.setScalar(p.size / 32 * life);
      sparkTransform.updateMatrix();
      sparks.setMatrixAt(i, sparkTransform.matrix);
      sparks.setColorAt(i, sparkColor.set(p.color));
    }
    sparks.instanceMatrix.needsUpdate = true;
    if (sparks.instanceColor) sparks.instanceColor.needsUpdate = true;
    beacon.visible = !!target && !title;
    if (target) {
      beacon.position.set(target.x / 32, 2.5 + Math.sin(time * 3) * 0.16, target.y / 32);
      beacon.rotation.y = time;
    }
    arrow.style.display = 'none';
    if (target && game.state === 'playing') {
      const p = project(target.x, target.y);
      const margin = 48;
      if (p.x < margin || p.x > innerWidth - margin || p.y < margin || p.y > innerHeight - margin) {
        const dx = p.x - innerWidth / 2, dy = p.y - innerHeight / 2;
        const limit = Math.min((innerWidth / 2 - margin) / Math.max(Math.abs(dx), 0.001), (innerHeight / 2 - margin) / Math.max(Math.abs(dy), 0.001));
        arrow.style.display = 'grid';
        arrow.style.left = (innerWidth / 2 + dx * limit) + 'px'; arrow.style.top = (innerHeight / 2 + dy * limit) + 'px';
        arrow.firstElementChild.style.transform = `rotate(${Math.atan2(dy, dx)}rad)`;
      }
    }
    // The miniature blur suits the overview on the title screen; while playing the camera
    // is close and the blur would smear the streets around the player, so it fades out.
    if (post?.enabled) { tiltMix += ((document.body.classList.contains('is-playing') ? 0 : 1) - tiltMix) * Math.min(1, dt * 3); post.setTilt(tiltMix); post.render(); }
    else renderer.render(scene, camera);
    if (rainbow.visible || vignette.visible) { renderer.autoClear = false; renderer.render(overlayScene, camera); renderer.autoClear = true; }
    // The greeter appears on the first visit to the title screen only.
    if (game.state !== 'title' && greet.start) greet.done = true;
    if (game.state === 'title' && typeof renderer.clearDepth === 'function') renderGreeter(now, time);
  }
  // Warm-up: compile every shader (also for objects that only appear later: rain,
  // sun shafts, rainbow, the storm vignette, the deploy ring, the finale) in parallel
  // and upload every texture before the first frame. Otherwise the browser does
  // that work inside the first frames that show them, which freezes the page.
  async function warm(){
    if(!renderer.compileAsync)return;
    const scenes=[scene,overlayScene,gScene], hidden=[], textures=new Set();
    for(const s of scenes)s.traverse(o=>{
      if(!o.visible){hidden.push(o);o.visible=true;}
      for(const m of o.material?[].concat(o.material):[]){
        for(const k in m)if(m[k]?.isTexture)textures.add(m[k]);
        if(m.uniforms)for(const u of Object.values(m.uniforms))if(u?.value?.isTexture)textures.add(u.value);
      }
    });
    try{
      renderer.setRenderTarget(null);
      await renderer.compileAsync(scene,camera);
      await renderer.compileAsync(overlayScene,camera);
      await renderer.compileAsync(gScene,gCamera);
      await post?.warm();
      renderer.setRenderTarget(null);
      // Upload textures a few per frame so the page stays responsive meanwhile.
      let n=0;
      for(const t of textures){renderer.initTexture(t);if(++n%8===0)await new Promise(r=>requestAnimationFrame(r));}
    }catch(error){console.warn('Shader warm-up skipped.',error);}
    finally{hidden.forEach(o=>{o.visible=false;});renderer.setRenderTarget(null);}
  }
  const ready=warm().then(()=>{document.getElementById('game-root').prepend(renderer.domElement);});
  renderer.domElement.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    delete window.QuestWorld3D;
    document.body.classList.remove('world-3d');
    arrow.style.display = 'none';
  });
  document.body.classList.add('world-3d');
  return {
    ready, render, project,
    greeterAnchor: () => (greet.arrived && !greet.done ? greet.anchor : null),
    setGreeterFrame: (frame) => { greet.frame = frame; },
    // Jump to the end of the walk (a tap or key press while the guide approaches).
    skipGreeter: () => { if (!greet.arrived && greet.start) greet.start = performance.now() - WALK_MS; },
    // Back on the title screen: the guide is already standing there.
    resetGreeter: () => { greet.done = false; greet.arrived = false; greet.start = performance.now() - WALK_MS; },
  };
}

async function initializeWorld() {
  try {
    if (document.fonts?.ready) await document.fonts.ready;
    const world = createWorld(window.QuestWorldData());
    await world.ready;
    window.QuestWorld3D = world;
  } catch (error) {
    // The game displays its WebGL help panel if initialization fails.
    console.warn('3D rendering unavailable.', error);
  }
}
window.QuestWorldReady = initializeWorld();
