/* Shared city layout and simulation. All coordinates are in world tiles. */
(function () {
  const route = [[4, 13], [52, 13], [52, 28], [4, 28]];
  const perimeter = 126;
  function onRoad(distance, lane = 0) {
    let remaining = ((distance % perimeter) + perimeter) % perimeter;
    for (let i = 0; i < route.length; i++) {
      const a = route[i], b = route[(i + 1) % route.length];
      const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (remaining <= length) {
        const dx = (b[0] - a[0]) / length, dz = (b[1] - a[1]) / length;
        return { x: a[0] + dx * remaining - dz * lane, z: a[1] + dz * remaining + dx * lane, angle: Math.atan2(dx, dz) };
      }
      remaining -= length;
    }
    return { x: 4, z: 13, angle: Math.PI / 2 };
  }
  function walker(id, start, end, color, speed = 0.5, phase = 0) {
    return { id, start, end, color, speed, progress: phase, direction: 1,
      x: start[0] + (end[0] - start[0]) * phase,
      z: start[1] + (end[1] - start[1]) * phase,
      angle: Math.atan2(end[0] - start[0], end[1] - start[1]), moving: true, heard: false };
  }
  const stories = [
    [[9,16], [14,16]], [[18,16], [23,16]], [[22,9], [27,9]],
    [[35,16], [41,16]], [[43,25], [48,25]], [[10,25], [16,25]],
    [[28,25], [33,25]], [[48.5,18], [48.5,23]], [[36,30], [41,30]],
  ].map(([a,b], i) => walker('f' + (i + 1), a, b,
    ['#de9567','#688da5','#c4b56d','#947eaf','#58a795','#c87878','#738cbd','#b8986d','#82a06e'][i], 0.38, (i % 3) / 3));
  const pedestrianRoutes = [
    [[7,10],[16,10]], [[30,10],[40,10]],
    [[24,15.5],[33,15.5]], [[7,24.7],[20,24.7]],
    [[36,24.7],[49,24.7]], [[49.7,17],[49.7,24]],
  ];
  const crowd = pedestrianRoutes.map(([a,b], i) => walker('p' + i, a, b,
    ['#607986','#e0a377','#b8bfac','#879eae','#ac7e8e','#588c86'][i % 6], 0.55 + (i % 3) * 0.12, (i % 4) / 4));
  const traffic = Array.from({ length: 6 }, (_, i) => ({
    id: i, kind: i % 3 === 0 ? 'motorbike' : 'car', color: ['#e4bd67','#587e95','#e2e7de','#bf7466','#5c9f92'][i % 5],
    distance: i * perimeter / 6, direction: i % 2 ? 1 : -1,
    speed: i % 3 === 0 ? 3.3 : 2.6, velocity: 0, x: 0, z: 0, angle: 0,
  }));
  const workers = [walker('worker-carry', [43,8.2], [48,8.2], '#efb254', 0.5),
    walker('worker-hammer', [45.8,8.3], [45.8,8.3], '#ed965a', 0),
    walker('worker-plan', [48.8,6.6], [48.8,6.6], '#eac266', 0)];
  // Everyone on foot, built once instead of spread into a new array every frame.
  const people = [...stories, ...crowd, ...workers];
  // Scratch vehicle for the next-step collision test, reused every frame.
  const probe = { kind: 'car', x: 0, z: 0, angle: 0 };
  function walk(person, dt, player, talkingId) {
    const length = Math.hypot(person.end[0] - person.start[0], person.end[1] - person.start[1]);
    const near = player && Math.hypot(person.x - player.x, person.z - player.z) < 1.8;
    person.moving = length > 0 && !near && person.id !== talkingId;
    if (!person.moving) {
      if (person.id === 'worker-hammer') person.angle = Math.PI;
      else if (near) person.angle = Math.atan2(player.x - person.x, player.z - person.z);
      return;
    }
    person.progress += person.direction * person.speed * dt / length;
    if (person.progress >= 1) { person.progress = 1; person.direction = -1; }
    if (person.progress <= 0) { person.progress = 0; person.direction = 1; }
    person.x = person.start[0] + (person.end[0] - person.start[0]) * person.progress;
    person.z = person.start[1] + (person.end[1] - person.start[1]) * person.progress;
    person.angle = Math.atan2((person.end[0] - person.start[0]) * person.direction, (person.end[1] - person.start[1]) * person.direction);
  }
  let elapsed = 0, celebrationMix = 0;
  // Circle vs oriented vehicle rectangle; used by both player and traffic.
  function intersectsVehicle(x, z, vehicle, radius = 0.34) {
    const dx = x - vehicle.x, dz = z - vehicle.z;
    const sin = Math.sin(vehicle.angle), cos = Math.cos(vehicle.angle);
    const localX = dx * cos - dz * sin;
    const localZ = dx * sin + dz * cos;
    const halfWidth = vehicle.kind === 'car' ? 0.64 : 0.4;
    const halfLength = vehicle.kind === 'car' ? 1.05 : 0.86;
    const nearX = Math.max(-halfWidth, Math.min(halfWidth, localX));
    const nearZ = Math.max(-halfLength, Math.min(halfLength, localZ));
    return (localX-nearX)**2 + (localZ-nearZ)**2 < radius**2;
  }
  function blocksPlayer(x,z) { return traffic.some(v => intersectsVehicle(x,z,v)); }
  function getTimeOfDay(date = new Date()) {
    const hour = date.getHours() + date.getMinutes()/60;
    const smooth = t => { t=Math.max(0,Math.min(1,t)); return t*t*(3-2*t); };
    const daylight = smooth((hour-5)/3) * (1-smooth((hour-16)/3));
    const phase = hour<5 || hour>=19 ? 'night' : hour<8 ? 'dawn' : hour<16 ? 'day' : 'dusk';
    return {hour,daylight,phase};
  }
  function update(dt, player = null, talkingId = null, celebrating = false) {
    dt = Math.max(0, Math.min(dt, 0.05)); elapsed += dt;
    celebrationMix=Math.max(0,Math.min(1,celebrationMix+(celebrating?1:-1)*dt*1.25));
    // Hold route progress while everyone celebrates, including time to reboard.
    if(celebrating || celebrationMix>0) {
      people.forEach(p=>{p.moving=false;});
      traffic.forEach(v=>{v.velocity=0;});
      return;
    }
    people.forEach(person => walk(person, dt, player, talkingId));
    for (const vehicle of traffic) {
      const lane = vehicle.direction * 0.62;
      const ahead = onRoad(vehicle.distance + vehicle.direction * 1.8, lane);
      const yieldToPlayer = player && Math.hypot(player.x - ahead.x, player.z - ahead.z) < 2.4;
      const queueAhead = traffic.some(other => {
        if (other === vehicle || other.direction !== vehicle.direction) return false;
        const gap = ((other.distance - vehicle.distance) * vehicle.direction % perimeter + perimeter) % perimeter;
        return gap < 3.5;
      });
      vehicle.velocity = yieldToPlayer || queueAhead ? 0 : Math.min(vehicle.speed, vehicle.velocity + dt * 2);
      const nextDistance = vehicle.distance + vehicle.direction * vehicle.velocity * dt;
      const next = onRoad(nextDistance,lane);
      probe.kind = vehicle.kind; probe.x = next.x; probe.z = next.z; probe.angle = next.angle + (vehicle.direction < 0 ? Math.PI : 0);
      if (player && intersectsVehicle(player.x,player.z,probe,0.42)) vehicle.velocity=0;
      else vehicle.distance=nextDistance;
      const point = onRoad(vehicle.distance, lane);
      vehicle.x = point.x; vehicle.z = point.z;
      vehicle.angle = point.angle + (vehicle.direction < 0 ? Math.PI : 0);
    }
  }
  update(0);
  window.QuestCity = { stories, crowd, traffic, workers, people, update, onRoad, blocksPlayer, intersectsVehicle, getTimeOfDay, get celebrationMix(){return celebrationMix;}, get time() { return elapsed; } };
})();
