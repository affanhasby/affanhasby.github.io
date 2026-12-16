/* A Journey in Pixels — low-poly diorama renderer.
 * The existing game owns movement, collisions, dialogue and quest progress.
 * This adapter renders that same world in Three.js, in tile coordinates.
 */
import * as THREE from './vendor/three.module.js';
import logos from './assets/logos/relief.js';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const materials = new Map();
function material(color) {
  if (!materials.has(color)) materials.set(color, new THREE.MeshStandardMaterial({ color, roughness: 0.9, flatShading: true }));
  return materials.get(color);
}

function createWorld(data) {
  const { MAP, T, BUILDINGS, NPCS, FACT_PEOPLE, SIGNPOST, PORTAL, BUG_CAGE, DEFECTS = [], defectState, particles } = data;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.22;
  renderer.domElement.id = 'world-canvas';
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
  const shadowSize=innerWidth<700?1024:2048;
  sun.shadow.mapSize.set(shadowSize,shadowSize);
  Object.assign(sun.shadow.camera, { left: -39, right: 39, top: 35, bottom: -35, near: 1, far: 110 });
  sun.shadow.normalBias = 0.045;
  sun.shadow.bias = -0.00025;
  sun.shadow.radius = 3;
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
  function label(text, subtext, x, y, z, width = 4.8) {
    const c = document.createElement('canvas');
    c.width = 768; c.height = 192;
    const cx = c.getContext('2d');
    cx.fillStyle = '#173c39';
    cx.beginPath(); cx.roundRect(8, 8, 752, 176, 30); cx.fill();
    cx.strokeStyle = '#ffffff33'; cx.lineWidth = 3; cx.stroke();
    cx.textAlign = 'center';
    cx.fillStyle = '#ffffff'; cx.font = '600 49px Inter, sans-serif';
    cx.fillText(text, 384, 83);
    cx.fillStyle = '#c5eb9c'; cx.font = '500 28px Inter, sans-serif';
    cx.fillText(subtext, 384, 135);
    const texture = new THREE.CanvasTexture(c);
    texture.colorSpace = THREE.SRGBColorSpace;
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
  for (let x = 7; x < 51; x += 4) box(x, 0.015, 20.4, 0.022, 0.012, 10.8, '#acb9b5');
  for (const z of [17,21,24]) box(28, 0.017, z, 43, 0.012, 0.022, '#acb9b5');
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
  const craneParts = [];
  for (const b of BUILDINGS) {
    const group = new THREE.Group(); group.position.set(b.x+b.w/2,0,b.y+b.h/2); scene.add(group);
    const height = {stockbit:7.7,'telkom-uni':5.4,'telkom-id':9.2,extra:6.4,'kb-bank':6,mediarumu:4.7}[b.id];
    const isSite = b.id === 'extra';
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
      label('Coming Soon','UNDER CONSTRUCTION',b.x+2,7.5,b.y+1.5,4.6);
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
      label(b.name,b.tag,b.x+2,height+1.05,b.y+1.5,4.4);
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
    buildings.push({bounds:b,height,materials:[...ownMaterials.values()]});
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
  NPCS.forEach(n => { const npc = person(n.color); npc.position.set(n.x + 0.4, 0, n.y + 0.4); });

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
  label('NEXT CHAPTER','OPEN TO OPPORTUNITIES',49,3.25,9,4.8);
  const nightLamps=[];
  for(const [x,z] of [[6.5,10.5],[23,10.5],[36,10.5],[49,10.5],[6.5,30],[23,26],[38,26],[49,30]]) {
    box(x,1.5,z,.09,3,.09,'#526269');
    const bulb=box(x,3,z,.4,.18,.4,'#fff1b4');
    bulb.material=new THREE.MeshStandardMaterial({color:'#fff2bd',emissive:'#ffd08a',emissiveIntensity:1});
    const light=new THREE.PointLight('#ffdaa2',5,7,2);light.position.set(x,2.8,z);scene.add(light);nightLamps.push({bulb,light,x,z});
  }
  const finale=new THREE.InstancedMesh(new THREE.OctahedronGeometry(1),new THREE.MeshBasicMaterial({transparent:true,opacity:.95,depthWrite:false,depthTest:false,blending:THREE.AdditiveBlending,toneMapped:false}),2400);
  finale.name='district-fireworks';finale.renderOrder=5;
  finale.count=0;finale.frustumCulled=false;scene.add(finale);
  const finaleTransform=new THREE.Object3D(), finaleColor=new THREE.Color();
  let lastMinute=-1;
  let currentDaylight=1;
  const portal = mesh(new THREE.TorusGeometry(0.64, 0.15, 6, 20), '#b1eab9', PORTAL.x + 0.5, 0.94, PORTAL.y + 0.5);
  const portalLight = mesh(new THREE.CircleGeometry(0.52, 32), '#5cbca0', PORTAL.x + 0.5, 0.94, PORTAL.y + 0.51);
  portalLight.material = new THREE.MeshBasicMaterial({ color: '#a2efbb', transparent: true, opacity: 0.6, side: THREE.DoubleSide });
  label('Portal', 'BACK TO START', PORTAL.x + 0.5, 2.6, PORTAL.y + 0.5, 3);
  // Service dock for delivery robots after their software has been repaired.
  box(BUG_CAGE.x+0.4,0.06,BUG_CAGE.y,1.6,0.12,1.05,'#708d88');
  box(BUG_CAGE.x+0.4,0.55,BUG_CAGE.y-0.5,1.6,1.1,0.2,'#476a70');
  for(let i=0;i<3;i++) box(BUG_CAGE.x-0.1+i*0.5,0.8,BUG_CAGE.y-0.38,0.25,0.11,0.025,'#b7e2a3');
  label('Service Hub','ROBOT SUPPORT',BUG_CAGE.x+0.4,2,BUG_CAGE.y,3.2);

  // Exploratory-testing defects: deliberate glitches a visitor can find and report.
  function canvasTexture(width,height,draw,pixelated=false) {
    const c=document.createElement('canvas');c.width=width;c.height=height;
    draw(c.getContext('2d'),width,height);
    const texture=new THREE.CanvasTexture(c);texture.colorSpace=THREE.SRGBColorSpace;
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
  // Each defect has a broken look and a repaired look. After a report a technician
  // walks over, works under a countdown, then the repaired look replaces the glitch.
  function textPlane(w,h,x,y,z,cw,ch,draw) {
    const c=document.createElement('canvas');c.width=cw;c.height=ch;
    const texture=new THREE.CanvasTexture(c);texture.colorSpace=THREE.SRGBColorSpace;
    const redraw=(...args)=>{const cx=c.getContext('2d');cx.clearRect(0,0,cw,ch);draw(cx,cw,ch,...args);texture.needsUpdate=true;};
    redraw();
    const object=screenPlane(texture,w,h,x,y,z);object.userData.redraw=redraw;return object;
  }
  function technician() {
    const model=person('#f08a3c',false,true);
    rock(0,1.34,0,0.32,'#ffd066',model.userData.body);
    box(0,0.68,0.18,0.5,0.12,0.04,'#edf2bb',model.userData.body);
    const tool=new THREE.Group();tool.position.set(0.4,0.8,0.15);model.userData.body.add(tool);
    box(0,0.16,0,0.06,0.42,0.06,'#71838a',tool);
    box(0,0.38,0,0.22,0.09,0.09,'#9aa8ad',tool);
    model.userData.tool=tool;model.visible=false;return model;
  }
  function countdownSprite() {
    const c=document.createElement('canvas');c.width=320;c.height=104;
    const texture=new THREE.CanvasTexture(c);texture.colorSpace=THREE.SRGBColorSpace;
    const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:texture,transparent:true,depthTest:false}));
    sprite.scale.set(2.9,.94,1);sprite.renderOrder=5;sprite.visible=false;scene.add(sprite);
    let shown='';
    sprite.userData.set=(text)=>{
      if(text===shown)return;shown=text;
      const cx=c.getContext('2d');cx.clearRect(0,0,320,104);
      cx.fillStyle='#173c39';cx.beginPath();cx.roundRect(4,4,312,96,24);cx.fill();
      cx.strokeStyle='#e8d28c';cx.lineWidth=4;cx.stroke();
      cx.textAlign='center';cx.fillStyle='#e8d28c';cx.font='700 23px Inter, sans-serif';cx.fillText('🔧 FIXING',160,40);
      cx.fillStyle='#ffffff';cx.font='700 38px "JetBrains Mono", monospace';cx.fillText(text,160,84);
      texture.needsUpdate=true;
    };
    return sprite;
  }
  const defectViews=[];
  let faultyLamp=null;
  for(const defect of DEFECTS) {
    const {x,y:z}=defect;let markerHeight=2.4;
    const broken=[],fixed=[];let onFixedFrame=null;
    if(defect.id==='typo') {
      // Wayfinding sign with a transposed letter.
      box(x,1.2,z,.12,2.4,.12,'#526269');
      box(x,2.4,z-.04,3.5,1.1,.08,'#173c39');
      const sign=(text)=>(cx,w,h)=>{
        cx.fillStyle='#173c39';cx.fillRect(0,0,w,h);
        cx.fillStyle='#ffffff';cx.font='700 76px Inter, sans-serif';cx.textAlign='center';cx.textBaseline='middle';
        cx.fillText(text,w/2,h/2+3);
      };
      broken.push(textPlane(3.4,1.04,x,2.4,z+.005,768,240,sign('Infromation Centre →')));
      fixed.push(textPlane(3.4,1.04,x,2.4,z+.006,768,240,sign('Information Centre →')));
      markerHeight=3.4;
    } else if(defect.id==='clock') {
      // Street clock whose time parsing received undefined; repaired, it shows local time.
      box(x,1.3,z,.14,2.6,.14,'#526269');
      box(x,3,z,2.1,.9,.32,'#26434d');
      const face=(color)=>(cx,w,h,text='NaN:NaN')=>{
        cx.fillStyle='#111a1d';cx.fillRect(0,0,w,h);
        cx.fillStyle=color;cx.font='700 92px "JetBrains Mono", monospace';cx.textAlign='center';cx.textBaseline='middle';
        cx.fillText(text,w/2,h/2+4);
      };
      broken.push(textPlane(1.92,.72,x,3,z+.165,384,144,face('#ff5a4a')));
      const good=textPlane(1.92,.72,x,3,z+.166,384,144,face('#9ff0b8'));fixed.push(good);
      let shownMinute='';
      onFixedFrame=()=>{
        const d=new Date(),text=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');
        if(text!==shownMinute){shownMinute=text;good.userData.redraw(text);}
      };
      markerHeight=4;
    } else if(defect.id==='lamp') {
      // Reuse the nearest street lamp: it flickers and ignores daylight until repaired.
      faultyLamp=nightLamps.reduce((best,lamp)=>!best||Math.hypot(lamp.x-x,lamp.z-z)<Math.hypot(best.x-x,best.z-z)?lamp:best,null);
      if(faultyLamp) {
        const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:canvasTexture(128,128,(cx)=>{
          const g=cx.createRadialGradient(64,64,4,64,64,62);g.addColorStop(0,'#fff6cfff');g.addColorStop(.35,'#ffd27a99');g.addColorStop(1,'#ffd27a00');
          cx.fillStyle=g;cx.fillRect(0,0,128,128);
        }),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false}));
        halo.scale.set(2.2,2.2,1);halo.position.set(faultyLamp.x,3,faultyLamp.z);scene.add(halo);faultyLamp.halo=halo;
      }
      markerHeight=4.1;
    } else if(defect.id==='atm') {
      // ATM that only returns a server error; repaired, it greets customers.
      box(x,1,z,1.05,2,.6,'#3a4f57');
      box(x,1.98,z+.02,1.08,.12,.64,'#c9962a');
      box(x,.88,z+.33,.66,.09,.14,'#22343a');
      box(x,.66,z+.32,.46,.18,.03,'#d9dccf');
      broken.push(textPlane(.84,.56,x,1.4,z+.305,256,170,(cx,w,h)=>{
        cx.fillStyle='#1d4ed8';cx.fillRect(0,0,w,h);
        cx.fillStyle='#ffffff';cx.textAlign='center';
        cx.font='800 72px Inter, sans-serif';cx.fillText('500',w/2,86);
        cx.font='600 22px Inter, sans-serif';cx.fillText('Internal Server Error',w/2,130);
      }));
      fixed.push(textPlane(.84,.56,x,1.4,z+.306,256,170,(cx,w,h)=>{
        cx.fillStyle='#0f5f4a';cx.fillRect(0,0,w,h);
        cx.fillStyle='#ffffff';cx.textAlign='center';
        cx.font='800 44px Inter, sans-serif';cx.fillText('WELCOME',w/2,80);
        cx.font='600 22px Inter, sans-serif';cx.fillText('Insert your card',w/2,124);
      }));
      markerHeight=2.6;
    }
    const marker=new THREE.Sprite(new THREE.SpriteMaterial({map:reportedTexture,transparent:true,depthTest:false}));
    marker.scale.set(.6,.6,1);marker.position.set(x,markerHeight,z);marker.visible=false;marker.renderOrder=4;scene.add(marker);
    const countdown=countdownSprite();countdown.position.set(x,markerHeight+.55,z);
    const tech=technician();
    fixed.forEach(object=>{object.visible=false;});
    defectViews.push({id:defect.id,x,z,marker,countdown,tech,broken,fixed,onFixedFrame,isLamp:defect.id==='lamp'});
  }

  function speechTexture(text,color) {
    const c=document.createElement('canvas'); c.width=128;c.height=128;
    const cx=c.getContext('2d'); cx.fillStyle=color;
    cx.beginPath();cx.roundRect(10,8,108,90,25);cx.fill();
    cx.beginPath();cx.moveTo(52,96);cx.lineTo(64,114);cx.lineTo(76,96);cx.fill();
    cx.fillStyle='#25414b';cx.font='bold 60px Inter, sans-serif';cx.textAlign='center';cx.fillText(text,64,73);
    const texture=new THREE.CanvasTexture(c);texture.colorSpace=THREE.SRGBColorSpace;return texture;
  }
  const unreadTexture=speechTexture('…','#fff4cb'), heardTexture=speechTexture('✓','#bde1c2');
  const citizenMeshes=new Map();
  const launchers=[];
  function addLauncher(model) {
    const tube=box(.34,.96,.14,.13,.4,.13,'#e8b951',model.userData.body);
    tube.visible=false;model.userData.launcher=tube;launchers.push(model);
  }
  for(const citizen of [...city.stories,...city.crowd,...city.workers]) {
    const model=person(citizen.color,false,true);
    addLauncher(model);
    if(citizen.id.startsWith('f')) {
      const bubble=new THREE.Sprite(new THREE.SpriteMaterial({map:unreadTexture,transparent:true,depthTest:false}));
      bubble.scale.set(0.65,0.65,1);bubble.position.y=1.95;model.add(bubble);model.userData.bubble=bubble;
    }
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
  const bugMeshes=new Map();
  function bugMesh() {
    const g=new THREE.Group();scene.add(g);
    box(0,0.39,0,0.65,0.53,0.78,'#e4e8d9',g);
    box(0,0.63,0,0.7,0.09,0.8,'#6f999d',g);
    box(0,0.4,0.4,0.43,0.19,0.03,'#385a69',g);
    for(const x of [-0.12,0.12]) box(x,0.42,0.43,0.075,0.045,0.025,'#d3ebec',g);
    for(const x of [-0.35,0.35]) for(const z of [-0.24,0.24]) wheel(x,0.17,z,0.15,g);
    box(0.2,0.83,-0.2,0.03,0.32,0.03,'#52676b',g);
    const status=rock(0.2,1,-0.2,0.11,'#ef9670',g);g.userData.status=status;
    const warning=label('⚠ ERROR','NAVIGATION FAULT',0,0,0,2.3);scene.remove(warning);g.add(warning);warning.position.y=2;g.userData.warning=warning;
    const smoke=[];for(let i=0;i<3;i++){const puff=rock(0,1+i*.3,0,.18,'#69747b',g);puff.material=puff.material.clone();puff.material.transparent=true;smoke.push(puff);}g.userData.smoke=smoke;
    const arc=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-.4,.8,0),new THREE.Vector3(-.7,1.05,0),new THREE.Vector3(-.48,1.1,0),new THREE.Vector3(-.65,1.35,0)]),new THREE.LineBasicMaterial({color:'#ffce64'}));g.add(arc);g.userData.arc=arc;
    return g;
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

  const projected = new THREE.Vector3();
  const desiredFocus = new THREE.Vector3();
  function project(px, py, height = 1.9) {
    projected.set(px / 32, height, py / 32).project(camera);
    return { x: (projected.x * 0.5 + 0.5) * innerWidth, y: (-projected.y * 0.5 + 0.5) * innerHeight, visible: projected.z < 1 };
  }
  const arrow = document.createElement('div');
  arrow.id = 'world-direction'; arrow.setAttribute('aria-hidden', 'true');
  arrow.innerHTML = '<span>➤</span>'; document.getElementById('game-root').appendChild(arrow);
  function resize() {
    aspect = innerWidth / innerHeight;
    renderer.setSize(innerWidth, innerHeight);
  }
  window.addEventListener('resize', resize); resize();
  function render(game, bugs, target) {
    const now = performance.now();
    const dt = Math.min((now - lastFrame) / 1000, 0.05); lastFrame = now;
    const time = reducedMotion ? 0 : now / 1000;
    const celebrating=game.state==='celebration', crowdMix=city.celebrationMix;
    const title = game.state === 'title' || game.state === 'celebration';
    const clock=new Date(), minute=clock.getHours()*60+clock.getMinutes();
    if(minute!==lastMinute){
      lastMinute=minute;const {daylight,phase}=city.getTimeOfDay(clock);currentDaylight=daylight;
      ambient.intensity=.85+daylight*1.55;sun.intensity=.45+daylight*2.95;
      sun.color.set(daylight<.9?'#b8ccff':'#fff1cb');
      scene.background.set('#101e38').lerp(new THREE.Color('#638b99'),daylight);scene.fog.color.copy(scene.background);
      nightLamps.forEach(({bulb,light})=>{light.intensity=(1-daylight)*8;bulb.material.emissiveIntensity=1-daylight;});
      buildings.forEach(b=>b.materials.forEach(mat=>{if(mat.userData.window){mat.emissive.set('#efc986');mat.emissiveIntensity=(1-daylight)*.55;}}));
      const badge=document.getElementById('time-badge');if(badge)badge.textContent=({night:'☾ NIGHT',dawn:'☀ DAWN',day:'☀ DAY',dusk:'◐ DUSK'})[phase]+' · '+clock.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
    }
    const targetHeight = title ? (aspect < 1 ? 49 : 42) : (aspect < 1 ? 24 : 21);
    const blend = reducedMotion ? 1 : 1 - Math.exp(-dt * 4);
    zoomHeight += (targetHeight - zoomHeight) * blend;
    desiredFocus.set(title ? 28 : game.player.x / 32 + 0.32, celebrating?3:0, title ? 17 : game.player.y / 32 + 0.4);
    focus.lerp(desiredFocus, blend);
    camera.position.copy(focus).add(offset); camera.lookAt(focus);
    camera.left = -zoomHeight * aspect / 2; camera.right = zoomHeight * aspect / 2;
    camera.top = zoomHeight / 2; camera.bottom = -zoomHeight / 2;
    camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    player.position.set(game.player.x / 32 + 0.32, 0.03, game.player.y / 32 + 0.4);
    const body = player.userData.body;
    body.rotation.y = { down: 0, up: Math.PI, left: -Math.PI / 2, right: Math.PI / 2 }[game.player.dir];
    const stride = game.player.moving && game.state === 'playing' ? Math.sin(time * 14) : 0;
    player.userData.leftLeg.rotation.x = stride * 0.6;
    player.userData.rightLeg.rotation.x = -stride * 0.6;
    body.position.y = Math.abs(stride) * 0.055;
    ring.position.set(player.position.x, 0.09, player.position.z);
    for(const citizen of [...city.stories,...city.crowd,...city.workers]) {
      const model=citizenMeshes.get(citizen.id);
      model.position.set(citizen.x,0.06,citizen.z);
      model.userData.body.rotation.y=citizen.angle;
      model.userData.launcher.visible=celebrating;
      model.userData.arms[1].rotation.x=celebrating?-2.6:0;
      const step=citizen.moving?Math.sin(time*9+citizen.x)*0.5:0;
      model.userData.leftLeg.rotation.x=step;model.userData.rightLeg.rotation.x=-step;
      if(model.userData.bubble) {model.userData.bubble.visible=!celebrating;model.userData.bubble.material.map=citizen.heard?heardTexture:unreadTexture;}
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
      const origin=model.userData.launcher.getWorldPosition(new THREE.Vector3());
      const apex=new THREE.Vector3(origin.x+(28-origin.x)*.24,10+(index%4)*1.3,origin.z+(16-origin.z)*.24);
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
    const caughtCount = bugs.reduce((count, b) => count + Number(b.caught), 0);
    for (const b of bugs) {
      if (!bugMeshes.has(b.id)) bugMeshes.set(b.id, bugMesh());
      const object = bugMeshes.get(b.id);
      object.userData.warning.visible=!b.caught;object.userData.arc.visible=!b.caught;
      object.userData.smoke.forEach((puff,i)=>{puff.visible=!b.caught;const age=(time*.5+i/3)%1;puff.position.set(Math.sin(i+time)*.12,1+age,.05);puff.scale.setScalar(.12+age*.3);puff.material.opacity=(1-age)*.6;});
      object.rotation.z=b.caught?0:Math.sin(time*7)*.06;
      if (b.caught) {
        // The pen displays the latest six catches; older catches stay in game state.
        object.visible = b.cageIdx >= caughtCount - 6;
        const travel=Math.max(0,Math.min(1,((now-(b.repairedAt||0))/1000-1)/7));
        const eased=travel*travel*(3-2*travel);
        const dockX=BUG_CAGE.x + .05 + (b.cageIdx%3)*.4, dockZ=BUG_CAGE.y-.05+(Math.floor(b.cageIdx/3)%2)*.35;
        object.position.set(THREE.MathUtils.lerp(b.px/32+.3,dockX,eased),.08,THREE.MathUtils.lerp(b.py/32+.4,dockZ,eased));
        object.rotation.y=travel<1?Math.atan2(dockX-b.px/32,dockZ-b.py/32):0;
        object.userData.status.material=material('#8fd3a1');
        object.scale.setScalar(1-eased*.35);
      } else {
        object.position.set(b.px / 32 + 0.3, 0.035 + Math.abs(Math.sin(time * 10)) * 0.035, b.py / 32 + 0.4);
        object.rotation.y = Math.atan2(b.targetTx - b.px / 32, b.targetTy - b.py / 32);
      }
    }
    for(const view of defectViews) {
      const state=defectState?defectState(view.id):{status:'open',remaining:0,elapsed:0};
      const repaired=state.status==='fixed', fixing=state.status==='fixing';
      view.broken.forEach(object=>{object.visible=!repaired;});
      view.fixed.forEach(object=>{object.visible=repaired;});
      if(repaired && view.onFixedFrame) view.onFixedFrame();
      if(view.isLamp && faultyLamp) {
        if(repaired) {
          faultyLamp.bulb.material.emissiveIntensity=1-currentDaylight;faultyLamp.light.intensity=(1-currentDaylight)*8;
          if(faultyLamp.halo) faultyLamp.halo.visible=false;
        } else {
          // Irregular flicker at every hour of the day; steady (but still on) with reduced motion.
          const wave=Math.sin(now/1000*23)+Math.sin(now/1000*7.3)+Math.sin(now/1000*1.7);
          const on=reducedMotion||wave>-.5;
          faultyLamp.bulb.material.emissiveIntensity=on?2.6:.04;
          faultyLamp.light.intensity=on?7:0;
          if(faultyLamp.halo) faultyLamp.halo.visible=on;
        }
      }
      view.marker.visible=!title && repaired;
      view.countdown.visible=!title && fixing;
      view.tech.visible=fixing;
      if(fixing) {
        const seconds=Math.ceil(state.remaining/1000);
        view.countdown.userData.set(Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0'));
        // Walk in from the side for the first 2.5 seconds, then work facing the defect.
        const walk=Math.min(1,state.elapsed/2500), eased=walk*walk*(3-2*walk);
        const workX=view.x+.95, workZ=view.z+.7, startX=view.x+4.5, startZ=view.z+2.2;
        view.tech.position.set(THREE.MathUtils.lerp(startX,workX,eased),.06,THREE.MathUtils.lerp(startZ,workZ,eased));
        const body=view.tech.userData.body, walking=walk<1;
        body.rotation.y=walking?Math.atan2(workX-startX,workZ-startZ):-Math.PI*.75;
        const step=walking&&!reducedMotion?Math.sin(time*12)*.5:0;
        view.tech.userData.leftLeg.rotation.x=step;view.tech.userData.rightLeg.rotation.x=-step;
        const swing=walking||reducedMotion?0:-.9+Math.sin(time*6)*.8;
        view.tech.userData.tool.rotation.x=swing;view.tech.userData.arms[1].rotation.x=swing;
      }
    }
    clouds.forEach((c, i) => { c.object.position.x = c.x + Math.sin(time * 0.13 + i) * 1.2; });
    portal.rotation.z = Math.sin(time * 0.6) * 0.05;
    portalLight.material.opacity = 0.5 + Math.sin(time * 2) * 0.12;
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
    renderer.render(scene, camera);
    // The greeter appears on the first visit to the title screen only.
    if (game.state !== 'title' && greet.start) greet.done = true;
    if (game.state === 'title' && typeof renderer.clearDepth === 'function') renderGreeter(now, time);
  }
  document.getElementById('game-root').prepend(renderer.domElement);
  renderer.domElement.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    delete window.QuestWorld3D;
    document.body.classList.remove('world-3d');
    arrow.style.display = 'none';
  });
  document.body.classList.add('world-3d');
  return {
    render, project,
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
    window.QuestWorld3D = createWorld(window.QuestWorldData());
  } catch (error) {
    // The game displays its WebGL help panel if initialization fails.
    console.warn('3D rendering unavailable.', error);
  }
}
window.QuestWorldReady = initializeWorld();
