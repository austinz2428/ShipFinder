import * as THREE from 'three';
import { SURFACE } from './surface';

// What each hull does to the water around it. Under way she throws up a bow wave that curls into foam, draws a V of waves
// behind her and leaves a white, then glassy, track. Stopped, she only shelters the water, and ripples lap at her side.

const G = 9.81, REST = 1600; // ships lying still further off than this leave no mark you could see

const SHIP = `
  uniform float uHalf[24];
  uniform vec4 uShip;  // length on the waterline, beam, bow wave height, how far under way (0 to 1)
  uniform vec4 uFlow;  // waves per metre of the wake, water run past the hull, clock, ice
  // Half the hull's width so far aft of the stem
  float side(float z) {
    float t = clamp(z / uShip.x, 0.0, 1.0) * 23.0; int i = int(min(floor(t), 22.0));
    return mix(uHalf[i], uHalf[i + 1], t - float(i));
  }
  float off(vec2 q) {
    float x = abs(q.x), z = q.y;
    return z < 0.0 ? length(vec2(x, z)) : z > uShip.x ? length(vec2(max(x - side(z), 0.0), z - uShip.x)) : x - side(z);
  }
  // The line of the bow wave: pressed against the hull at the stem, then falling away from it
  float crest(float z) { float A = uShip.z; return side(min(z, uShip.x * 0.4)) + 0.25 + A * 0.5 + max(z - uShip.y * 0.35, 0.0) * 0.2; }
  float wide(float z) { return 0.7 + uShip.z * 1.2 + max(z, 0.0) * 0.045; }
  float rise(vec2 q, float px) {
    float x = abs(q.x), z = q.y, L = uShip.x, B = uShip.y, A = uShip.z, s = off(q);
    float y = 0.028 * (1.0 - uShip.w) * sin(s * 2.4 + uFlow.z * 1.7 + sin(q.y * 0.21) * 1.4) * exp(-max(s, 0.0) / 6.0) * (1.0 - smoothstep(0.6, 1.4, px));
    if (A < 0.01) return y;
    float w = wide(z), front = smoothstep(-1.6 - A * 1.5, 0.4 + A, z), d = (x - crest(z)) / w;
    y += A * front * exp(-max(z, 0.0) / (B * 1.1 + A * 16.0)) * exp(-d * d * (d > 0.0 ? 2.2 : 0.8));
    float h = (x - crest(z) + w * 2.1) / (w * 1.5);
    y -= A * 0.42 * front * smoothstep(0.0, B * 0.5, z) * exp(-max(z, 0.0) / (B * 2.0 + A * 24.0)) * exp(-h * h);
    // Waves fanning out from bow and stern, and those that follow her
    float k = uFlow.x, len = 6.2832 / k, fine = 1.0 - smoothstep(0.12, 0.3, px / len);
    if (fine > 0.0) for (int i = 0; i < 2; i++) {
      float zz = z - float(i) * L * 0.94, xx = max(x - B * 0.3, 0.0);
      if (zz <= 0.0) continue;
      float r = zz / len, e = (xx - zz * 0.325) / (zz * 0.075 + len * 0.3);
      float fade = exp(-zz / (L * 1.8 + len * 6.0)) * smoothstep(0.15, 0.9, r) / sqrt(1.0 + r * 0.7) * fine;
      y += A * (1.5 - 0.5 * float(i)) * fade * exp(-e * e) * sin(1.5 * k * (zz * 0.816 - xx * 0.577));
      if (i == 1) y += A * 0.42 * fade * (1.0 - smoothstep(0.2, 0.36, xx / zz)) * cos(k * zz);
    }
    return y;
  }`;

export function createWakes(scene, water, { mobile, levelAt }) {
  const live = new Map(), eye = new THREE.Vector3();
  // A sheet across (-1 to 1) and aft (0 to 1), stretched to fit in the shader
  const sheet = (nx, nz) => new THREE.PlaneGeometry(2, 1, nx, nz).rotateX(-Math.PI / 2).translate(0, 0, 0.5);
  const fine = mobile ? sheet(56, 110) : sheet(96, 220), coarse = sheet(24, 48);
  const make = () => {
    const own = {
      uHalf: { value: new Float32Array(24) }, uShip: { value: new THREE.Vector4(1, 1, 0, 0) }, uFlow: { value: new THREE.Vector4(1, 0, 0, 0) },
      uSpan: { value: new THREE.Vector4(1, 1, 1, 0) }, uCells: { value: new THREE.Vector2(1, 1) },
    };
    const mat = new THREE.ShaderMaterial({
      uniforms: { ...water.uniforms, ...own }, defines: water.defines, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
      vertexShader: `${SHIP}
        uniform vec4 uSpan; // metres ahead, whole length, half width at the stem, how it opens aft
        uniform vec2 uCells;
        varying vec3 vP; varying vec2 vQ, vE;
        void main() {
          float u = position.x, v = position.z, z = uSpan.y * pow(v, 1.6) - uSpan.x, half_ = uSpan.z + uSpan.w * max(z, 0.0);
          vQ = vec2(u * (0.45 + 0.55 * abs(u)) * half_, z);
          vE = vec2(u, v);
          // Where the sheet is too coarse to carry a wave it stays flat, and shading alone draws it
          float cell = max(uSpan.y * 1.6 * pow(max(v, 0.001), 0.6) / uCells.y, half_ * 2.0 / uCells.x);
          float y = rise(vQ, cell * 0.8) * (1.0 - smoothstep(0.7, 1.0, max(abs(u), v)));
          vec4 p = modelMatrix * vec4(vQ.x, max(y, 0.0) + 0.03, vQ.y, 1.0);
          vP = p.xyz;
          gl_Position = projectionMatrix * viewMatrix * p;
        }`,
      fragmentShader: `${SURFACE}${SHIP}
        uniform mat4 modelMatrix;
        varying vec2 vQ, vE;
        void main() {
          vec2 q = vQ;
          float x = abs(q.x), z = q.y, L = uShip.x, B = uShip.y, A = uShip.z, go = uShip.w, s = off(q);
          float px = max(length(dFdx(q)), length(dFdy(q))), e = clamp(px, 0.12, 1.5);
          float y = rise(q, px);
          vec2 g = (vec2(rise(q + vec2(e, 0.0), px), rise(q + vec2(0.0, e), px)) - y) / e;
          vec2 more = (mat3(modelMatrix) * vec3(g.x, 0.0, g.y)).xz;
          vec2 past = vec2(q.x, z - uFlow.y); // a point fixed in the water as she runs through it
          float rough = noise(past / vec2(3.1, 5.5)) + 0.6 * noise(past / 1.3 + 7.0), slow = noise(past / vec2(9.0, 26.0));

          // Lying still: a thin broken line of foam where the ripples meet the plating
          float near = exp(-max(s, 0.0) / (0.5 + B * 0.012));
          float foam = (1.0 - go) * 0.5 * smoothstep(0.75 + 0.2 * sin(uFlow.z * 1.1 + z * 0.13), 0.2, s + rough * 0.35);
          float calm = 1.0 - (1.0 - go) * 0.55 * exp(-max(s, 0.0) / (B * 0.5 + 3.0));
          float dim = 0.42 * near * (1.0 - go * 0.5), cut = 0.0;

          if (go > 0.01) {
            float w = wide(z), front = smoothstep(-1.2 - A, 0.3 + A * 0.5, z), power = smoothstep(0.06, 0.6, A);
            // The bow wave breaks along its top and spills outwards
            float c = (x - crest(z) - 0.15 * w + rough * w * 0.45) / (w * 0.85);
            float curl = front * exp(-c * c) * exp(-max(z, 0.0) / (B * 2.6 + A * 30.0)) * (0.35 + 0.65 * power);
            // Churned water sliding aft along her side
            float skin = 0.5 + A * 0.7 + max(z, 0.0) * 0.009, run = step(0.0, z) * smoothstep(L * 1.06, L * 0.96, z) * smoothstep(skin * 2.4, 0.0, s + (rough + slow) * skin) * (0.58 + 0.3 * power) * (0.45 + 0.55 * exp(-max(z, 0.0) / (L * 0.4))) * (0.85 + slow * 0.9);
            // Spilled foam thinning between the crest and the hull
            float inner = front * smoothstep(L * 2.4, L * 0.7, z) * smoothstep(crest(z) + w * 0.4, crest(z) - w * 0.6, x) * exp(-max(z, 0.0) / (B * 3.0 + 20.0)) * 0.42;
            // The propeller's wash: white and boiling, then lace, then only a smooth road
            float t = z - L * 0.985, spread = B * 0.36 + max(t, 0.0) * 0.035, body = smoothstep(-1.0, B * 0.25, t) * smoothstep(spread * 1.12, spread * 0.72, x + (rough * 0.12 + slow * 0.3) * spread);
            float wash = body * ((0.62 + 0.4 * rough) * exp(-max(t, 0.0) / (L * 0.4 + 30.0)) + (0.34 + 0.3 * slow) * exp(-max(t, 0.0) / (L * 1.5 + 90.0)));
            float rim = (x - spread) / (spread * 0.16 + 0.8);
            wash = max(wash, smoothstep(0.0, B, t) * exp(-rim * rim) * 0.5 * exp(-max(t, 0.0) / (L * 1.1 + 70.0)) * (0.8 + slow));
            foam = max(foam, go * max(max(curl, run), max(inner, wash)));
            float road = body * go * exp(-max(t, 0.0) / (L * 3.0 + 200.0));
            calm = min(calm, 1.0 - road * 0.75);
            more *= 1.0 - road * 0.5;
            cut = go * step(0.0, z) * smoothstep(max(spread, B * 0.5) * 1.35, max(spread, B * 0.5) * 1.1, x + rough * 1.5);
          }
          float ice = 1.0 - uFlow.w * 0.75;
          more *= ice;
          foam *= ice;
          float edge = smoothstep(1.0, 0.8, abs(vE.x)) * smoothstep(1.0, 0.72, vE.y) * smoothstep(0.0, 0.02, vE.y);
          float a = edge * smoothstep(0.0, 0.05, foam + length(more) * 1.5 + dim + (1.0 - calm) * 0.6 + cut * uFlow.w);
          if (a < 0.004) discard;
          // Foam near her is drawn out along the flow
          vec2 net = vec2(past.x, past.y * mix(1.0, 0.45, go));
          gl_FragColor = vec4(shade(more, foam, calm, dim, cut, net), a);
          #include <colorspace_fragment>
        }`,
    });
    const mesh = new THREE.Mesh(coarse, mat);
    mesh.renderOrder = 1;
    mesh.frustumCulled = false;
    scene.add(mesh);
    return { mesh, own, go: 0, U: 0, run: 0, tail: 0 };
  };
  const drop = (id) => { const w = live.get(id); scene.remove(w.mesh); w.mesh.material.dispose(); live.delete(id); };
  return {
    count: () => live.size,
    /** `ships` are { id, x, y, z, rot, L, B, line, speed }, speed in knots; `line` is the shape of the hull at the waterline. */
    update(ships, dt, camera) {
      const seen = new Set();
      camera.getWorldPosition(eye);
      ships.forEach((s) => {
        const moving = s.speed > 1.2, far = Math.hypot(s.x - eye.x, s.z - eye.z, eye.y - s.y), old = live.get(s.id);
        if (!moving && far > REST && !(old?.go > 0.02)) return;
        if (!old) live.set(s.id, make());
        const w = live.get(s.id), { own, mesh } = w, ease = old ? Math.min(1, dt * 0.8) : 1;
        seen.add(s.id);
        w.go += ((moving ? Math.min(1, 0.35 + s.speed / 14) : 0) - w.go) * ease;
        w.U += ((moving ? s.speed * 0.5144 : 0) - w.U) * ease;
        w.run = (w.run + w.U * dt) % 2700;
        const { z0, z1, half } = s.line, L = z1 - z0, B = s.B, U = w.U, c = Math.cos(s.rot), n = Math.sin(s.rot);
        const A = Math.min((0.45 * U * U) / (2 * G), 0.3 + L * 0.006, 2), ahead = 5 + B * 0.6 + A * 4;
        const x = s.x + n * z0, z = s.z + c * z0;
        let tail = L * (0.12 + w.go * 3) + 8 + w.go * 110;
        if (levelAt && w.go > 0.02) {
          // A wake can't cross to water that stands higher or lower
          for (let k = 0; k <= 16; k += 1) { const d = L + (tail * k) / 16; if (Math.abs(levelAt(x + n * d, z + c * d) - s.y) > 0.05) { tail = Math.max(4, (tail * (k - 1)) / 16); break; } }
        }
        mesh.geometry = far < 700 + L * 2 ? fine : coarse;
        const g = mesh.geometry.parameters || {};
        own.uCells.value.set(g.widthSegments || 24, g.heightSegments || 48);
        mesh.position.set(x, s.y, z);
        mesh.rotation.y = s.rot;
        own.uHalf.value = half;
        own.uShip.value.set(L, B, A, w.go);
        // Slow ships make short waves: too short to draw below a metre or two
        own.uFlow.value.set(G / Math.max(U * U, 2.5), w.run, water.uniforms.uTime.value, water.uniforms.uIce.value);
        own.uSpan.value.set(ahead, ahead + L + tail, B * 0.5 + 6 + B * 0.7 + A * 6, w.go > 0.02 ? 0.42 * Math.min(1, w.go * 2) : 0);
      });
      [...live.keys()].forEach((id) => { if (!seen.has(id)) drop(id); });
    },
    dispose() { [...live.keys()].forEach(drop); fine.dispose(); coarse.dispose(); },
  };
}
