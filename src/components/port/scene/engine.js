import * as THREE from 'three';
import { MapControls } from 'three/examples/jsm/controls/MapControls.js';
import { createSkyEnvironment } from '../../viewport/ships/sea';
import { buildShip, rideHeight, shipDimensions, shipModelKey } from '../../viewport/ships';
import { createShipCamera } from '../../viewport/ships/camera';
import { getAntennaLocalXZ } from '../../viewport/ships/nearby';
import { getVesselTimestampMs, isGreatLakesVessel, isMooredVessel } from '../../../utils/vesselFilters';
import { headingOf, speedOf } from '../../../utils/ship';
import { flood, loadPlace, loadPort, shoreFinder } from './data';
import { QUAY, createGround, groundKinds, loadRelief } from './ground';
import { createInk } from './ink';
import { createTrees } from './trees';
import { createCompass } from './compass';
import { createSky, createHarbourWater } from './water';
import { LANDMARKS, buildStructures } from './structures';
import { buildCranes, quayYards } from './cranes';
import { createWakes } from './wakes';
import { createTowlines } from './towlines';
import { createMirror } from './surface';
import { loadWinter } from './winter';
import { onGreatLakes } from '../../../utils/ports';

const RAD = Math.PI / 180;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const ease = (t) => 1 - (1 - t) ** 3;
const OPEN_SEASON = { snow: 0, ice: 0, bare: false, depth: 0 }; // no snow lies on the sea, and nothing says there is ice out there
const REACH = 5200; // ships further than this from the middle of the port stay on the chart

/**
 * Where a ship's hull sits in the scene, moved off the quay if its reported position overlaps the land.
 * The ship being looked at always gets a place: `moved` metres off, on the nearest water its hull fits, or `ashore` if none is mapped near.
 */
export function berth(v, port, shoreAt, star = false) {
  const [px, pz] = port.toXZ(v.lat, v.lon);
  if (!star && Math.hypot(px, pz) > REACH) return null;
  const still = isMooredVessel(v), key = shipModelKey(v), drawn = shipDimensions(v, key), { L, B } = drawn;
  let heading = headingOf(v);
  if (heading === null) {
    // No compass reading: a ship tied up lies along its quay
    const s = still && shoreAt(px, pz);
    heading = s ? (Math.atan2(-s.nz, s.nx) / RAD + 360) % 360 : 0;
  }
  const rot = -heading * RAD, c = Math.cos(rot), s = Math.sin(rot);
  const { antX, antZ } = getAntennaLocalXZ(v, 1);
  let x = px - (antX * c + antZ * s), z = pz - (-antX * s + antZ * c), ashore = !still && port.isWater(x, z) === false;
  let moved = 0;
  const dry = (ox, oz) => {
    let n = 0;
    for (const l of [-0.48, -0.25, 0, 0.25, 0.48]) for (const w of [-0.5, 0, 0.5]) {
      const a = w * B, b = l * L;
      if (port.isWater(x + ox + a * c + b * s, z + oz - a * s + b * c) === false) n += 1;
    }
    return n;
  };
  if (still) {
    let best = dry(0, 0), at = [0, 0];
    if (best) {
      const far = Math.max(24, B * 1.6);
      for (let r = 3; r <= far && best; r += 3) for (let k = 0; k < 12; k += 1) {
        const o = [Math.cos((k * Math.PI) / 6) * r, Math.sin((k * Math.PI) / 6) * r], n = dry(...o);
        if (n < best) { best = n; at = o; }
      }
      // Reported well inland: a parked boat or a bad fix
      if (best > 8 && !star) return null;
      ashore = best > 8;
      if (!ashore) {
        x += at[0];
        z += at[1];
      }
    }
  }
  if (ashore && star) {
    search: for (let r = 6; r <= 260; r += 6) for (let k = 0; k < 24; k += 1) {
      const ox = Math.cos((k * Math.PI) / 12) * r, oz = Math.sin((k * Math.PI) / 12) * r;
      if (!dry(ox, oz)) { x += ox; z += oz; moved = r; ashore = false; break search; }
    }
  }
  return { v, x, z, rot, L, B, still, key, T: drawn.T, ashore, moved };
}

/** Where the ground is lit at night: strongly round cranes and terminals, faintly round every building. */
function lampMap(port) {
  const [x0, z0, x1, z1] = port.box, cv = document.createElement('canvas'), n = 1024;
  cv.width = cv.height = n;
  const c = cv.getContext('2d'), sx = n / (x1 - x0), sz = n / (z1 - z0);
  c.fillStyle = '#000';
  c.fillRect(0, 0, n, n);
  c.globalCompositeOperation = 'lighter';
  const pool = (x, z, r, a) => {
    const g = c.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, `rgba(255,255,255,${a})`);
    g.addColorStop(0.5, `rgba(255,255,255,${a * 0.35})`);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    c.setTransform(r * sx, 0, 0, r * sz, (x - x0) * sx, (z - z0) * sz);
    c.fillStyle = g;
    c.fillRect(-1, -1, 2, 2);
  };
  port.cranes.forEach((k) => pool(k.x, k.z, 230, 0.3));
  port.terminals.forEach((t) => pool(t.x, t.z, Math.min(700, Math.max(180, t.span * 1.2)), 0.42));
  port.tanks.forEach((t) => pool(t.x, t.z, 70, 0.12));
  port.buildings.forEach((b) => pool((b.box[0] + b.box[2]) / 2, (b.box[1] + b.box[3]) / 2, 45 + Math.sqrt(b.area) * 0.9, b.area > 2500 ? 0.3 : 0.13));
  const texture = new THREE.CanvasTexture(cv);
  texture.flipY = false;
  return { texture, box: new THREE.Vector4(x0, z0, x1, z1) };
}

const corners = (s, pad = 0) => {
  const c = Math.cos(s.rot), n = Math.sin(s.rot), a = s.B / 2 + pad, b = s.L / 2 + pad;
  return [[-a, -b], [a, -b], [a, b], [-a, b]].map(([u, w]) => [s.x + u * c + w * n, s.z - u * n + w * c]);
};
function overlap(p, q) {
  const A = corners(p), B = corners(q, 1.5);
  return ![p.rot, p.rot + Math.PI / 2, q.rot, q.rot + Math.PI / 2].some((r) => {
    const x = Math.cos(r), z = -Math.sin(r), f = (l) => l.map((v) => v[0] * x + v[1] * z), a = f(A), b = f(B);
    return Math.max(...a) < Math.min(...b) || Math.max(...b) < Math.min(...a);
  });
}

/** Satellite positions wander by tens of metres: ease moored ships apart where their hulls would cross. Largest hold their place. */
export function separate(slots, port) {
  const set = [];
  slots.slice().sort((a, b) => b.L - a.L).forEach((s) => {
    if (s.still) {
      const clash = (t) => set.some((o) => o.still && Math.hypot(o.x - t.x, o.z - t.z) < (o.L + t.L) / 2 + 4 && overlap(t, o));
      if (clash(s)) {
        search: for (let r = 5; r <= 70; r += 5) for (let k = 0; k < 12; k += 1) {
          const t = { ...s, x: s.x + Math.cos((k * Math.PI) / 6) * r, z: s.z + Math.sin((k * Math.PI) / 6) * r };
          if (!corners(t).some(([x, z]) => port.isWater(x, z) === false) && !clash(t)) { s.x = t.x; s.z = t.z; break search; }
        }
      }
    }
    set.push(s);
  });
  return set;
}

export async function createPortScene({ info, canvas, dark, vessels, calm, mobile, signal, onReady, onLabels, hero = null, onMissing, onStray, focus = null, inset = () => 0 }) {
  let port = await (info.live ? loadPlace(info, signal) : loadPort(info.id, signal)), shoreAt = shoreFinder(port), ashore = false, moved = 0;
  if (hero) {
    const v = vessels().find((o) => String(o.mmsi) === hero.id()), s = v && berth(v, port, shoreAt, true);
    ashore = Boolean(s?.ashore);
    moved = s?.moved || 0;
    if (ashore) {
      port = flood(port, s);
      shoreAt = shoreFinder(port);
    }
  }
  const fresh = onGreatLakes(info) || isGreatLakesVessel(info);
  const [relief, winter] = await Promise.all([loadRelief(port), port.open ? OPEN_SEASON : loadWinter(info, fresh, signal)]);
  if (signal.aborted) return null;
  const scene = new THREE.Scene(), horizon = dark ? 0x22364a : 0xeaf0f0, haze = 1 / 9000;
  scene.fog = new THREE.FogExp2(horizon, haze);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.6 : 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const ink = createInk(renderer, { dark, samples: mobile ? 2 : 4 });
  const camera = new THREE.PerspectiveCamera(38, 1, 5, 42000);

  // Afternoon sun
  const north = info.lat >= 0 ? 1 : -1;
  const sunDir = new THREE.Vector3(0.5, 0.95, 0.62 * north).normalize();
  const env = createSkyEnvironment(renderer, dark);
  scene.environment = env.texture;
  const sun = new THREE.DirectionalLight(dark ? 0x9db8dd : 0xfff6e6, dark ? 0.9 : 1.6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(mobile ? 2048 : 4096, mobile ? 2048 : 4096);
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.6;
  scene.add(sun, sun.target, new THREE.HemisphereLight(dark ? 0x7d97b8 : 0xf4f8fc, dark ? 0x222e3c : 0xe2e4de, dark ? 1.6 : 1.95));

  const sky = createSky(dark, sunDir, horizon), glow = dark ? lampMap(port) : null, water = createHarbourWater(port, { dark, horizon, haze, sunDir, glow, ice: winter.ice });
  const mirror = createMirror(renderer, scene, water.uniforms, { mobile });
  scene.add(sky.mesh, water.mesh);
  if (water.upper) scene.add(water.upper);
  let ready = false;
  const cap = mobile ? 24 : 50;
  const slots = () => {
    const star = hero && hero.id(), all = vessels().map((v) => berth(v, port, shoreAt, String(v.mmsi) === star)).filter(Boolean).sort((a, b) => b.L - a.L);
    return separate(all.filter((s, i) => i < cap || String(s.v.mmsi) === star), port);
  };
  port.yards = quayYards(port, shoreAt, slots().filter((s) => s.still));
  const ground = createGround(port, relief, scene, {
    maxZoom: mobile ? 16 : 17, dark, glow, snow: winter.snow, onFirst: () => { ready = true; onReady(); },
  });
  const kindAt = groundKinds(port);
  const structures = buildStructures(port, relief, { dark, snow: winter.snow, water: water.mesh.material });
  const seaAt = (x, z) => structures.locks.level(x, z) ?? port.levels.water(x, z);
  const cranes = buildCranes(port, relief, shoreAt, slots().filter((s) => s.still && s.L > 90), { kindAt, dark });
  const trees = createTrees(port, relief, kindAt, { dark, limit: mobile ? 6000 : 16000, snow: winter.snow, bare: winter.bare }), compass = createCompass(dark);
  scene.add(structures.root, cranes.root, trees.root, compass.root);
  // What the water mirrors, and the lights that fall on it there
  const mirrored = (o) => o.traverse((c) => c.layers.enable(1));
  scene.traverse((o) => { if (o.isLight) o.layers.enable(1); });
  if (!mobile) [structures.root, cranes.root].forEach(mirrored);

  // Work lights: every crane at night, red obstruction lights on the tall things
  if (dark) {
    const pts = [...cranes.lamps.map((l) => [...l, 0]), ...structures.lamps], pos = [], col = [];
    pts.forEach(([x, y, z, k]) => { pos.push(x, y, z); col.push(...(k === 1 ? [1, 0.15, 0.1] : k === 2 ? [1, 1, 0.9] : [1, 0.82, 0.55])); });
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    const cv = document.createElement('canvas');
    cv.width = cv.height = 64;
    const c2 = cv.getContext('2d'), gr = c2.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, '#fff');
    gr.addColorStop(0.15, 'rgba(255,255,255,.75)');
    gr.addColorStop(0.45, 'rgba(255,255,255,.12)');
    gr.addColorStop(1, 'rgba(255,255,255,0)');
    c2.fillStyle = gr;
    c2.fillRect(0, 0, 64, 64);
    const lights = new THREE.Points(g, new THREE.PointsMaterial({ map: new THREE.CanvasTexture(cv), size: 46, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
    lights.frustumCulled = false;
    scene.add(lights);
  }

  /* ---- Ships ---- */
  const wakes = createWakes(scene, water, { mobile, levelAt: port.levels.drop ? seaAt : null });
  /** What a lake freighter alongside is doing, as far as her berth and draught suggest it. */
  const atWork = (s) => {
    s.swing = 0;
    s.loading = false;
    if (s.locked || !s.still || s.L < 130 || !/^laker|^tugBarge$/.test(s.key)) return;
    if (structures.ore.dockOf(s)) { s.loading = true; return; }
    // Nothing to unload if she is riding light
    if (s.key === 'lakerBulk' || rideHeight(s.v, s.key, s.T) > s.T * 0.2) return;
    const q = shoreAt(s.x, s.z);
    if (!q || Math.hypot(q.x - s.x, q.z - s.z) > s.B / 2 + 26) return;
    const side = q.nx * Math.cos(s.rot) - q.nz * Math.sin(s.rot) < 0 ? 1 : -1, a = side * 1.2, reach = s.L * 0.26, back = s.L * 0.36;
    const lx = Math.sin(a) * reach, lz = back - Math.cos(a) * reach, c = Math.cos(s.rot), n = Math.sin(s.rot);
    // Only over ground: a boom doesn't unload into the water
    if (port.isWater(s.x + lx * c + lz * n, s.z - lx * n + lz * c) === false) s.swing = a;
  };
  const fleet = new Map(), towlines = createTowlines(scene, port.isWater);
  let wanted = [], settled = false, star = null;
  const refresh = () => {
    wanted = slots();
    wanted.forEach(structures.locks.guide);
    wanted.forEach(atWork);
    structures.ore.set(wanted);
    structures.locks.set(wanted);
    const keep = new Set(wanted.map((s) => String(s.v.mmsi)));
    fleet.forEach((f, id) => {
      const now = wanted.find((s) => String(s.v.mmsi) === id);
      if (keep.has(id) && (f === star || now.swing === f.slot.swing)) return;
      scene.remove(f.ship.group);
      f.ship.dispose();
      fleet.delete(id);
    });
    wanted.forEach((s) => { const f = fleet.get(String(s.v.mmsi)); if (f) f.slot = s; });
  };
  refresh();
  const buildNext = (only) => {
    const s = wanted.find((w) => (only ? String(w.v.mmsi) === only : !fleet.has(String(w.v.mmsi))));
    if (!s) return;
    const ship = buildShip(s.v, { dark, lite: !only, swing: s.swing });
    ship.group.position.set(s.x, seaAt(s.x, s.z), s.z);
    ship.group.rotation.y = s.rot;
    fleet.set(String(s.v.mmsi), { ship, slot: s });
    mirrored(ship.group);
    scene.add(ship.group);
  };

  /**
   * Reports come minutes apart, so between them a ship under way holds her speed and heading, and a new one draws her
   * gently back into line. She stops short of land; the ship being looked at then has the water run past her instead.
   */
  const sail = (f, dt) => {
    const g = f.ship.group, s = f.slot, U = (speedOf(s.v) || 0) * 0.5144, a = -Math.sin(g.rotation.y), b = -Math.cos(g.rotation.y);
    const dx = s.x - g.position.x, dz = s.z - g.position.z, off = Math.hypot(dx, dz), lead = -(dx * a + dz * b);
    // Far out of place: a late report, so start again from it
    if (off > U * (f === star ? 720 : 300) + s.L + 200) { g.position.x = s.x; g.position.z = s.z; return; }
    if (n % 15 === 0 || f.clear === undefined) {
      const reach = s.L / 2 + 25 + U * 8, w = s.B / 2;
      f.clear = lead < U * (f === star ? 600 : 240) && Math.hypot(g.position.x, g.position.z) < 4800
        && [0.4, 0.7, 1].every((k) => [-w, 0, w].every((o) => port.isWater(g.position.x + a * reach * k - b * o, g.position.z + b * reach * k + a * o) !== false));
    }
    f.way = (f.way ?? 1) + ((f.clear ? 1 : 0) - (f.way ?? 1)) * Math.min(1, dt * 0.7);
    g.position.x += a * U * f.way * dt;
    g.position.z += b * U * f.way * dt;
    // The reported place keeps pace for two minutes after each report; later it stands still and is no guide
    if (off > 0.5 && (f.clear || lead > 0) && Date.now() - (getVesselTimestampMs(s.v) || 0) < 115000) {
      const pull = Math.min(off, Math.max(0.3, U * 0.25) * Math.min(1, off / 20) * dt) / off;
      g.position.x += dx * pull;
      g.position.z += dz * pull;
    }
    if (f === star) {
      water.uniforms.uDrift.value.x -= a * U * (1 - f.way) * dt;
      water.uniforms.uDrift.value.y -= b * U * (1 - f.way) * dt;
    }
  };

  /* ---- Camera ---- */
  const controls = new MapControls(camera, canvas);
  controls.enabled = !hero;
  Object.assign(controls, { enableDamping: true, dampingFactor: 0.09, minDistance: 90, maxDistance: 9000, maxPolarAngle: 1.5, zoomToCursor: true, screenSpacePanning: false, zoomSpeed: 1.6 });
  let flight = null;
  // Close up on one ship: the four standing views, worked out in the ship's own frame and carried along with it
  const rig = hero ? createShipCamera(hero.el, { reduced: () => calm, rise: 0.05 }) : null;
  const deck = new THREE.Matrix4();
  let starId = '';
  const setStar = () => {
    const id = hero.id(), old = fleet.get(id);
    const changed = id !== starId;
    if (!changed && old === star) return Boolean(star);
    if (old) { scene.remove(old.ship.group); old.ship.dispose(); fleet.delete(id); }
    refresh();
    buildNext(id);
    star = fleet.get(id) || null;
    if (!star) return false;
    // Moved on to a ship that needs its own patch of water
    if (starId && star.slot.ashore) onStray?.();
    starId = id;
    star.ship.u = 1;
    // Look from the open water, not from behind the sheds on the quay
    const s = star.slot, quay = shoreAt(s.x, s.z);
    rig.setSide(quay && quay.nx * Math.cos(s.rot) - quay.nz * Math.sin(s.rot) < 0 ? -1 : 1);
    rig.setShip(star.ship);
    rig.go(hero.view(), true);
    return true;
  };
  const pose = (x, z, dist, azimuth, tilt) => ({ x, z, dist, azimuth, tilt });
  const place = (p) => {
    const floor = QUAY + port.levels.land(p.x, p.z);
    controls.target.set(p.x, floor, p.z);
    camera.position.set(p.x + Math.sin(p.azimuth) * Math.cos(p.tilt) * p.dist, floor + Math.sin(p.tilt) * p.dist, p.z + Math.cos(p.azimuth) * Math.cos(p.tilt) * p.dist);
  };
  const current = () => {
    const d = camera.position.clone().sub(controls.target), dist = d.length();
    return pose(controls.target.x, controls.target.z, dist, Math.atan2(d.x, d.z), Math.asin(clamp(d.y / dist, 0, 1)));
  };
  const fly = (to, ms = 1300) => {
    if (calm) { place(to); controls.update(); return; }
    const from = current();
    const turn = ((to.azimuth - from.azimuth + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
    flight = { from, to: { ...to, azimuth: from.azimuth + turn }, t: 0, ms };
  };
  /** Stand off over the water, looking at the quay from its open side and a little along it. */
  const viewOf = (x, z, dist) => {
    const s = shoreAt(x, z);
    return pose(s ? s.x : x, s ? s.z : z, dist, (s ? Math.atan2(s.nx, s.nz) : Math.PI * 0.8) + 0.75, 0.31);
  };
  const opening = () => {
    // Open on the busiest quay: the crane, terminal or ship with most working things around it
    const things = [...cranes.berths.map((c) => [c.x, c.z, 1]), ...wanted.filter((s) => s.L > 40 && port.isWater(s.x, s.z) && shoreAt(s.x, s.z)).map((s) => [s.x, s.z, s.L / 110]), ...port.terminals.map((t) => [t.x, t.z, /container/i.test(t.name + t.kind) ? 1 : 0.3]),
      ...LANDMARKS.map(([lat, lon, name]) => [...port.toXZ(lat, lon), /Lift/.test(name) ? 1.4 : 0.5]).filter(([x, z]) => Math.hypot(x, z) < 4500),
      // Failing those, the longest docks
      ...port.piers.filter((p) => p.big && p.kind === 0 && p.area > 2500 && Math.hypot(p.box[2] - p.box[0], p.box[3] - p.box[1]) > 170).map((p) => [(p.box[0] + p.box[2]) / 2, (p.box[1] + p.box[3]) / 2, Math.min(0.45, Math.hypot(p.box[2] - p.box[0], p.box[3] - p.box[1]) / 900)])];
    let best = [0, 0], top = -1;
    things.forEach(([x, z]) => {
      const n = things.reduce((s, t) => s + t[2] * Math.exp(-((Math.hypot(t[0] - x, t[1] - z) / 420) ** 2)), 0) * Math.exp(-Math.hypot(x, z) / 6000);
      if (n > top) { top = n; best = [x, z]; }
    });
    // With nothing to look at, the nearest quay to the middle of the port
    if (top < 0) near: for (let r = 0; r < 3200; r += 80) for (let k = 0; k < 24; k += 1) {
      const s = shoreAt(Math.cos((k * Math.PI) / 12) * r, Math.sin((k * Math.PI) / 12) * r);
      if (s) { best = [s.x, s.z]; break near; }
    }
    return viewOf(...best, mobile ? 1500 : 1250);
  };
  const home = focus ? pose(...port.toXZ(focus.lat, focus.lon), focus.dist * (mobile ? 1.5 : 1), focus.azimuth, focus.tilt) : opening();
  if (calm || hero) place(home);
  else { place({ ...home, dist: 6200, tilt: 0.85, azimuth: home.azimuth - 0.5 }); }
  controls.update();
  // The rose starts on the largest ship in the opening view and moves to any ship you choose
  let ringed = null;
  const openOn = wanted.filter((s) => s.L > 60).map((s) => [Math.hypot(s.x - home.x, s.z - home.z) - s.L, s]).sort((a, b) => a[0] - b[0])[0];
  if (openOn) ringed = String(openOn[1].v.mmsi);
  const cancel = () => { flight = null; };
  canvas.addEventListener('pointerdown', cancel);
  canvas.addEventListener('wheel', cancel, { passive: true });

  const size = { w: 1, h: 1 };
  const resize = () => {
    const w = canvas.parentElement.clientWidth, h = canvas.parentElement.clientHeight;
    if (!w || !h) return;
    Object.assign(size, { w, h });
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    rig?.resize(w, h);
    camera.fov = w < h ? 52 : 38;
    // Centre the scene in what a panel leaves free
    if (!hero && inset()) camera.setViewOffset(w, h, -inset() / 2, 0, w, h);
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(canvas.parentElement);
  resize();

  /* ---- Loop ---- */
  const v3 = new THREE.Vector3(), right = new THREE.Vector3(), up = new THREE.Vector3();
  const pace = calm ? 0.3 : 1; // water barely moves for those who asked for less motion
  let raf = 0, last = performance.now(), n = 0, arrived = calm || Boolean(hero), lastRefresh = last;
  const project = (x, y, z) => {
    v3.set(x, y, z).project(camera);
    return v3.z > 1 ? null : { x: (v3.x + 1) * 0.5 * size.w, y: (1 - v3.y) * 0.5 * size.h };
  };
  const frame = (now) => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.1, (now - last) / 1000), time = now / 1000;
    last = now;
    n += 1;
    if (ready && !arrived) { arrived = true; fly(home, 2600); }
    if (flight) {
      flight.t = Math.min(1, flight.t + (dt * 1000) / flight.ms);
      const k = ease(flight.t), a = flight.from, b = flight.to, mix = (p, q) => p + (q - p) * k;
      place(pose(mix(a.x, b.x), mix(a.z, b.z), Math.exp(mix(Math.log(a.dist), Math.log(b.dist))), mix(a.azimuth, b.azimuth), mix(a.tilt, b.tilt)));
      if (flight.t >= 1) flight = null;
    }
    if (hero) {
      if (!setStar()) {
        cancelAnimationFrame(raf);
        onMissing?.();
        return;
      }
      const g = star.ship.group, view = hero.view();
      g.updateMatrixWorld();
      controls.target.copy(g.position);
      if (rig.view !== view) rig.go(view);
      rig.update(deck, size.w, size.h, hero.inset(), dt);
      camera.position.copy(rig.camera.position).applyMatrix4(g.matrixWorld);
      camera.quaternion.copy(g.quaternion).multiply(rig.camera.quaternion);
      camera.fov = rig.camera.fov;
      camera.view = rig.camera.view;
    } else controls.update();
    controls.target.x = clamp(controls.target.x, -7000, 7000);
    controls.target.z = clamp(controls.target.z, -7000, 7000);
    const { x: cx, z: cz } = camera.position;
    camera.position.y = Math.max(camera.position.y, hero && port.isWater(cx, cz) ? seaAt(cx, cz) + 1.6 : relief.height(cx, cz) + (hero ? 2 : 6));
    const dist = camera.position.distanceTo(controls.target);
    camera.near = hero ? (rig.view === 'bridge' ? 0.8 : clamp(dist * 0.02, 0.8, 60)) : clamp(dist * 0.02, 2, 60);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();

    // The shadow box follows the view, snapped to its own pixels so edges hold still
    const half = clamp(dist * 0.8, 260, 2600), texel = (half * 2) / sun.shadow.mapSize.x;
    right.crossVectors(sunDir, THREE.Object3D.DEFAULT_UP).normalize();
    up.crossVectors(right, sunDir);
    const t = controls.target, a = Math.round(t.dot(right) / texel) * texel, b = Math.round(t.dot(up) / texel) * texel, c = t.dot(sunDir);
    sun.target.position.set(0, 0, 0).addScaledVector(right, a).addScaledVector(up, b).addScaledVector(sunDir, c);
    sun.position.copy(sun.target.position).addScaledVector(sunDir, 3200);
    const sc = sun.shadow.camera;
    if (Math.abs(sc.right - half) > half * 0.02) {
      Object.assign(sc, { left: -half, right: half, top: half, bottom: -half, near: 100, far: 7000 });
      sc.updateProjectionMatrix();
    }

    if (now - lastRefresh > 2000) { lastRefresh = now; refresh(); towlines.pair(fleet); }
    if (n % 3 === 0) buildNext();
    fleet.forEach((f) => {
      const g = f.ship.group, k = 1 - Math.exp(-dt * 1.5), s = f.slot;
      if (!calm && !s.still && !s.locked && !s.ashore && (speedOf(s.v) || 0) > 1.2) sail(f, dt);
      else {
        g.position.x += (s.x - g.position.x) * k;
        g.position.z += (s.z - g.position.z) * k;
      }
      g.position.y = seaAt(g.position.x, g.position.z);
      g.rotation.y += (((s.rot - g.rotation.y + Math.PI * 3) % (Math.PI * 2)) - Math.PI) * k;
      f.ship.update(time, dt, { underway: !s.still, speed: speedOf(s.v) || 0, calm });
    });
    towlines.update(fleet, camera, dt);
    structures.spin(dt);
    structures.ore.update(dt, calm || !settled);
    structures.locks.update(dt, calm || !settled);
    settled = true;
    wakes.update([...fleet.entries()].map(([id, { ship, slot }]) => ({ id, x: ship.group.position.x, z: ship.group.position.z, y: ship.group.position.y, rot: ship.group.rotation.y, line: ship.waterline, L: ship.L, B: ship.B, speed: slot.still ? 0 : speedOf(slot.v) || 0 })), dt * pace, camera);
    const host = hero ? star : fleet.get(ringed);
    compass.around(host ? { x: host.ship.group.position.x, z: host.ship.group.position.z, y: host.ship.group.position.y, L: host.slot.L } : null);
    trees.update(camera);
    water.uniforms.uTime.value += dt * pace;
    water.mesh.position.set(camera.position.x, 0, camera.position.z);
    ground.update(camera, size.h * renderer.getPixelRatio());
    mirror.render(camera, hero ? star.ship.group.position.y : seaAt(controls.target.x, controls.target.z), hero ? 1 : 1 - clamp((dist - 2200) / 1400, 0, 1));
    ink.render(scene, camera);
    if (n % 2 === 0) {
      onLabels({
        size, bearing: Math.atan2(controls.target.x - camera.position.x, camera.position.z - controls.target.z) / RAD,
        ships: [...fleet.values()].map((f) => {
          const g = f.ship.group.position, d = camera.position.distanceTo(g);
          return { id: `s${f.slot.v.mmsi}`, v: f.slot.v, d, L: f.slot.L, p: project(g.x, g.y + f.ship.height + 4, g.z) };
        }),
        places: port.terminals.map((q, i) => ({ id: `t${i}`, d: camera.position.distanceTo(v3.set(q.x, QUAY, q.z)), p: project(q.x, QUAY + 48, q.z) })),
      });
    }
  };
  raf = requestAnimationFrame(frame);

  const caster = new THREE.Raycaster();
  return {
    port, ashore, moved, scene, camera, slots, winter, wakes, towlines, water, structures, controls, ground, cranes, renderer,
    pick(x, y) {
      caster.setFromCamera(new THREE.Vector2((x / size.w) * 2 - 1, 1 - (y / size.h) * 2), camera);
      let best = null, min = Infinity;
      fleet.forEach((f) => {
        // A generous box: thin masts and small hulls are hard to hit exactly
        const box = new THREE.Box3().setFromObject(f.ship.group).expandByScalar(4), at = caster.ray.intersectBox(box, v3);
        if (at && at.distanceTo(caster.ray.origin) < min) { min = at.distanceTo(caster.ray.origin); best = f.slot.v; }
      });
      return best;
    },
    goTo(x, z, span = 400) { fly(viewOf(x, z, clamp(span * 2.2, 550, 1700))); },
    goToShip(id) {
      const f = fleet.get(String(id));
      if (f) ringed = String(id);
      if (f) fly(pose(f.ship.group.position.x, f.ship.group.position.z, clamp(f.slot.L * 2.6, 130, 900), current().azimuth, 0.32));
    },
    home() { fly(home); },
    zoom(k) { const p = current(); fly({ ...p, dist: clamp(p.dist * k, 100, 9000) }, 420); },
    turn(rad) { const p = current(); fly({ ...p, azimuth: p.azimuth + rad }, 520); },
    pan(dx, dz) { const p = current(), s = Math.sin(p.azimuth), c = Math.cos(p.azimuth), k = p.dist * 0.22; fly({ ...p, x: p.x + (dx * c + dz * s) * k, z: p.z + (-dx * s + dz * c) * k }, 300); },
    north() { fly({ ...current(), azimuth: 0 }, 700); },
    dispose() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener('pointerdown', cancel);
      canvas.removeEventListener('wheel', cancel);
      controls.dispose();
      rig?.dispose();
      fleet.forEach((f) => f.ship.dispose());
      ground.dispose();
      structures.dispose();
      trees.dispose();
      compass.dispose();
      wakes.dispose();
      towlines.dispose();
      ink.dispose();
      cranes.dispose();
      mirror.dispose();
      water.dispose();
      glow?.texture.dispose();
      sky.dispose();
      env.dispose();
      sun.dispose();
      renderer.dispose();
    },
  };
}
