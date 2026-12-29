import * as THREE from 'three';

// The surface of the water, shared by the open water and the patch around each ship so the two join without a seam:
// wind waves with real slopes, sky and hulls mirrored in them, deeper colour looking down, and foam that breaks into lace.

const SIZE = 256;
let maps = null;

/** A repeating patch of wind-blown water: slopes in red and green, height in blue. In alpha, a net of foam. */
function waveMap() {
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const set = [];
  while (set.length < 52) {
    // Whole numbers of waves across the patch, so it repeats; mostly running with the wind
    const kx = Math.round((rnd() * 2 - 1) * 22), kz = Math.round((rnd() * 2 - 1) * 22), k = Math.hypot(kx, kz);
    if (k < 2.5 || k > 22 || rnd() > (kx / k) ** 2 + 0.12) continue;
    set.push([kx, kz, k ** -1.55, rnd() * Math.PI * 2]);
  }
  const n = SIZE * SIZE, h = new Float32Array(n), sx = new Float32Array(n), sz = new Float32Array(n), turn = (Math.PI * 2) / SIZE;
  let most = 0, tall = 0;
  const sin = Float32Array.from({ length: 4096 }, (_, i) => Math.sin((i / 4096) * Math.PI * 2)), look = (a) => sin[((a / (Math.PI * 2)) * 4096) & 4095];
  for (let j = 0; j < SIZE; j += 1) for (let i = 0; i < SIZE; i += 1) {
    const o = j * SIZE + i;
    for (const [kx, kz, a, ph] of set) {
      const w = (kx * i + kz * j) * turn + ph + 400 * Math.PI, c = look(w + Math.PI / 2) * a;
      h[o] += look(w) * a; sx[o] += c * kx; sz[o] += c * kz;
    }
    most += sx[o] ** 2 + sz[o] ** 2; tall += h[o] ** 2;
  }
  most = Math.sqrt(most / n) * 3.2; tall = Math.sqrt(tall / n) * 3;
  // Foam: the walls between bubbles, large and small
  const cells = (g, s) => {
    const p = Array.from({ length: g * g }, () => [rnd(), rnd()]);
    return (i, j) => {
      const x = (i / SIZE) * g, y = (j / SIZE) * g, cx = Math.floor(x), cy = Math.floor(y);
      let a = 9, b = 9;
      for (let v = -1; v <= 1; v += 1) for (let u = -1; u <= 1; u += 1) {
        const q = p[((cy + v + g) % g) * g + ((cx + u + g) % g)], d = Math.hypot(cx + u + q[0] - x, cy + v + q[1] - y);
        if (d < a) { b = a; a = d; } else if (d < b) b = d;
      }
      return Math.max(0, 1 - (b - a) * s);
    };
  };
  const big = cells(9, 1.5), mid = cells(21, 1.4), out = new Uint8Array(n * 4), byte = (v) => Math.max(0, Math.min(255, Math.round((v * 0.5 + 0.5) * 255)));
  for (let j = 0; j < SIZE; j += 1) for (let i = 0; i < SIZE; i += 1) {
    const o = j * SIZE + i;
    out.set([byte(sx[o] / most), byte(sz[o] / most), byte(h[o] / tall), Math.min(255, 255 * (big(i, j) * 0.55 + mid(i, j) * 0.45))], o * 4);
  }
  const t = new THREE.DataTexture(out, SIZE, SIZE, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = 8;
  t.needsUpdate = true;
  return t;
}
export const waves = () => { maps = maps || waveMap(); return maps; };

/** `shade()` paints one point of water. `more` is a ship's own waves (slope x, slope z), `foam` 0–1, `calm` flattens the wind waves. */
export const SURFACE = `
  uniform float uTime, uHaze, uIce, uSea, uMirrorOn, uPlane;
  uniform vec3 uSheet, uCrack, uDeep, uShallow, uCrest, uFoam, uHorizon, uZenith, uSun, uGlint;
  uniform vec4 uBox, uLampBox;
  uniform vec2 uDrift; // how far the water has run past a ship that is held in place
  uniform sampler2D uShore, uLamps, uWaves, uMirror;
  uniform mat4 uMirrorAt;
  varying vec3 vP;
  vec2 hash(vec2 p) { p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3))); return fract(sin(p) * 43758.5453) * 2.0 - 1.0; }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
    return mix(mix(dot(hash(i), f), dot(hash(i + vec2(1, 0)), f - vec2(1, 0)), u.x),
               mix(dot(hash(i + vec2(0, 1)), f - vec2(0, 1)), dot(hash(i + vec2(1, 1)), f - vec2(1, 1)), u.x), u.y);
  }
  // Ice floes: distance to the edge of the nearest cell, and that cell's own number
  vec3 floes(vec2 p) {
    vec2 n = floor(p), f = fract(p); float a = 8.0, b = 8.0, id = 0.0;
    for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(i, j), h = hash(n + g) * 0.5 + 0.5; float d = length(g + h * 0.86 - f);
      if (d < a) { b = a; a = d; id = h.x; } else if (d < b) b = d;
    }
    return vec3(b - a, id, a);
  }
  // One train of waves: the patch laid down \`size\` metres across, turned, and running at the speed waves that long travel
  vec3 train(vec2 p, float size, float turn, float speed) {
    float c = cos(turn), s = sin(turn);
    vec2 q = vec2(c * p.x + s * p.y, -s * p.x + c * p.y);
    vec3 t = texture2D(uWaves, vec2(q.x - uTime * speed, q.y) / size).xyz * 2.0 - 1.0;
    return vec3(c * t.x - s * t.y, s * t.x + c * t.y, t.z);
  }
  float lace(vec2 p) { return texture2D(uWaves, p / 13.0).a * 0.6 + texture2D(uWaves, p.yx / 5.3 + 0.37).a * 0.4; }
  float froth(float amount, float net) { float t = mix(0.92, 0.06, amount); return smoothstep(t, t + 0.42, net) * smoothstep(0.0, 0.08, amount); }
  vec4 mirrored(vec2 o) {
    vec4 q = uMirrorAt * vec4(vP.x, uPlane, vP.z, 1.0);
    return texture2D(uMirror, q.xy / q.w + o);
  }
  vec3 shade(vec2 more, float foam, float calm, float dim, float cut, vec2 at_) {
    vec3 to = cameraPosition - vP;
    float d = length(to);
    vec3 V = to / d;
    vec2 p = vP.xz, w = p - uDrift, uv = (p - uBox.xy) / (uBox.zw - uBox.xy);
    bool inside_ = uv.x > 0.0 && uv.y > 0.0 && uv.x < 1.0 && uv.y < 1.0;
    float open = inside_ ? texture2D(uShore, uv).r : 1.0;
    // Gusts roughen the water in patches; quays and beaches shelter it
    float gust = noise(w / 620.0 + uTime * 0.004) + noise(w / 170.0 - uTime * 0.01) * 0.6;
    float sea = uSea * (0.82 + gust * 0.75) * mix(0.35, 1.0, smoothstep(0.5, 1.0, open));
    vec3 a = train(w, 173.0, 0.35, 4.6), b = train(w + 31.0, 61.0, -0.25, 2.8), c = train(w, 23.0, 0.7, 1.7), e = train(w - 17.0, 9.7, -0.6, 1.1);
    vec2 wind = (a.xy * 0.15 + b.xy * 0.19 * calm + c.xy * 0.21 * calm + e.xy * 0.15 * calm) * sea;
    float swell = (a.z * 0.5 + b.z * 0.35 + c.z * 0.15) * sea;
    vec2 slope = wind * mix(0.35, 1.0, calm) + more;
    vec3 N = normalize(vec3(-slope.x, 1.0, -slope.y));
    // Far off, only the faces turned towards you are seen, so water never quite becomes a mirror
    float face = max(dot(N, V), 0.0), lift = sea * 0.11 * smoothstep(60.0, 1500.0, d);
    float sheen = 0.025 + 0.975 * pow(1.0 - clamp(face + lift, 0.0, 1.0), 4.2);
    vec3 R = reflect(-V, N);
    R.y = abs(R.y) + lift;
    vec3 sky = mix(uHorizon, uZenith, pow(clamp(R.y, 0.0, 1.0), 0.5));
    if (uMirrorOn > 0.01 && abs(vP.y - uPlane) < 2.6) {
      // Ripples smear a reflection down towards you
      vec2 o = vec2(slope.x * V.z - slope.y * V.x, slope.x * V.x + slope.y * V.z) * vec2(0.10, 0.22) * clamp(70.0 / d + 0.12, 0.0, 1.0);
      float run = 0.006 + 0.02 * sea * clamp(120.0 / d, 0.0, 1.0);
      vec4 m = mirrored(o) * 0.4 + mirrored(o * 1.3 + vec2(0.0, run)) * 0.35 + mirrored(o * 0.7 + vec2(0.0, run * 2.2)) * 0.25;
      sky = mix(sky, m.rgb / max(m.a, 0.001), m.a * uMirrorOn);
      sheen = mix(sheen, max(sheen, 0.34), m.a * uMirrorOn);
    }
    float lit = dot(N, uSun);
    vec3 body = mix(uDeep, uShallow, 1.0 - smoothstep(0.55, 0.98, open));
    // Light comes through the thin tops of the waves
    body = mix(body, uCrest, clamp(0.16 + swell * 0.42 + (lit - uSun.y) * 1.3, 0.0, 1.0) * 0.62);
    vec3 col = mix(body, sky, sheen);
    float spark = pow(max(dot(R, uSun), 0.0), mix(260.0, 40.0, smoothstep(50.0, 1200.0, d)));
    col += uGlint * spark * (0.16 - 0.08 * smoothstep(50.0, 1500.0, d));
    col *= 1.0 - dim;
    float net = lace(at_ + slope * 1.5);
    // Whitecaps where a gust steepens the crests
    foam = max(foam, smoothstep(0.52, 0.95, swell + b.z * 0.25 * sea) * smoothstep(0.75, 1.15, sea) * 0.55 * calm);
    // Scattered small caps and flecks, near enough to see: what the eye follows as a ship sails past them
    float fleck = noise(w / vec2(6.0, 11.0) + uTime * 0.05) + noise(w / 41.0) * 0.55 + b.z * 0.12;
    foam = max(foam, smoothstep(0.29, 0.52, fleck) * 0.8 * calm * smoothstep(0.75, 1.0, open) * smoothstep(0.45, 0.85, sea) * exp(-d / 900.0));
    if (inside_) {
      float edge = 0.55 + 0.05 * sin(uTime * 0.7 + p.x * 0.05) + 0.12 * noise(p / 14.0 + uTime * 0.1);
      foam = max(foam, (1.0 - smoothstep(edge - 0.05, edge + 0.16, open)) * 0.72);
    }
    float white = froth(clamp(foam, 0.0, 1.0), net);
    col = mix(col, uCrest, clamp(foam, 0.0, 1.0) * 0.4);
    col = mix(col, uFoam * (0.72 + 0.16 * net + 0.16 * lit), white * 0.92);
    if (uIce > 0.01) {
      float shoreward = inside_ ? 1.0 - smoothstep(0.5, 1.0, open) : 0.0;
      // Freezes from the banks out; open leads follow a slow noise. A ship's track stays broken.
      float lead = noise(p / 420.0) * 0.8 + noise(p / 130.0) * 0.35, cover = uIce * 1.25 - 0.5 + shoreward * uIce * 1.1;
      float firm = smoothstep(-0.05, 0.12, cover - lead * 0.9) * (1.0 - cut);
      vec2 q = p + vec2(noise(p / 19.0), noise(p / 19.0 + 9.0)) * 7.0;
      vec3 big = floes(q / 46.0), small = floes(q / 13.0);
      float near = exp(-d / 2600.0), gap = mix(0.10, 0.02, firm);
      float plate = mix(1.0, smoothstep(gap, gap + 0.07, big.x), near) * mix(1.0, smoothstep(gap * 1.4, gap * 1.4 + 0.12, small.x) * 0.55 + 0.45, exp(-d / 900.0) * (1.0 - firm * 0.7));
      // Thinner cover breaks into separate floes
      plate *= mix(step(big.y, 0.25 + uIce * 0.9), 1.0, firm);
      vec3 sheet = mix(uSheet, uCrack, (0.10 + 0.22 * big.y) * 0.7 + noise(p / 38.0) * 0.12);
      float laid = smoothstep(-0.32, 0.0, cover - lead * 0.9) * (1.0 - cut * mix(1.0, 0.3, step(0.62, small.y)));
      col = mix(col, mix(uCrack, sheet, plate), laid * mix(0.92, 1.0, firm) * mix(plate, 1.0, firm));
    }
    #ifdef LAMPS
      vec2 away = normalize(p - cameraPosition.xz), lit_ = p + slope * 90.0;
      float lamp = 0.0;
      for (int i = 0; i < 5; i++) lamp += texture2D(uLamps, (lit_ + away * float(i) * 45.0 - uLampBox.xy) / (uLampBox.zw - uLampBox.xy)).r;
      col += vec3(1.0, 0.7, 0.38) * lamp * 0.035 * (0.7 + c.z * 0.5);
    #endif
    return mix(col, uHorizon, 1.0 - exp(-pow(d * uHaze, 2.0)));
  }`;

/** Ships, and what stands behind them, seen upside down in the water. Only what is on layer 1 is drawn. */
export function createMirror(renderer, scene, uniforms, { mobile }) {
  const target = new THREE.WebGLRenderTarget(2, 2, { type: THREE.HalfFloatType, samples: 0 }), cam = new THREE.PerspectiveCamera();
  const size = new THREE.Vector2(), flip = new THREE.Matrix4(), swap = new THREE.Matrix4().makeScale(-1, 1, 1), plane = new THREE.Plane(), rise = new THREE.Vector3(0, 1, 0), clip = new THREE.Vector4(), q = new THREE.Vector4(), old = new THREE.Color();
  const bias = new THREE.Matrix4().set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1);
  uniforms.uMirror.value = target.texture;
  cam.layers.set(1);
  cam.matrixAutoUpdate = false;
  cam.matrixWorldAutoUpdate = false;
  return {
    render(camera, y, strength) {
      uniforms.uMirrorOn.value = strength;
      uniforms.uPlane.value = y;
      if (strength < 0.01) return;
      renderer.getDrawingBufferSize(size).multiplyScalar(mobile ? 0.35 : 0.5).floor();
      if (target.width !== size.x || target.height !== size.y) target.setSize(size.x, size.y);
      // The camera's own view turned over at the waterline, then left for right so faces still wind the proper way
      flip.set(1, 0, 0, 0, 0, -1, 0, 2 * y, 0, 0, 1, 0, 0, 0, 0, 1);
      cam.matrixWorldInverse.copy(swap).multiply(camera.matrixWorldInverse).multiply(flip);
      cam.matrixWorld.copy(cam.matrixWorldInverse).invert();
      cam.projectionMatrix.copy(camera.projectionMatrix);
      cam.projectionMatrix.elements[8] *= -1;
      uniforms.uMirrorAt.value.copy(bias).multiply(cam.projectionMatrix).multiply(cam.matrixWorldInverse);
      // Nothing below the waterline may show: tilt the near plane onto it
      plane.set(rise, -y - 0.02).applyMatrix4(cam.matrixWorldInverse);
      clip.set(plane.normal.x, plane.normal.y, plane.normal.z, plane.constant);
      const e = cam.projectionMatrix.elements;
      q.set((Math.sign(clip.x) + e[8]) / e[0], (Math.sign(clip.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]);
      clip.multiplyScalar(2 / clip.dot(q));
      e[2] = clip.x; e[6] = clip.y; e[10] = clip.z + 1; e[14] = clip.w;
      cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
      const shadows = renderer.shadowMap.autoUpdate, alpha = renderer.getClearAlpha();
      renderer.getClearColor(old);
      renderer.shadowMap.autoUpdate = false;
      renderer.setClearColor(0, 0);
      renderer.setRenderTarget(target);
      renderer.clear();
      renderer.render(scene, cam);
      renderer.setRenderTarget(null);
      renderer.setClearColor(old, alpha);
      renderer.shadowMap.autoUpdate = shadows;
    },
    dispose() { target.dispose(); },
  };
}
