import * as THREE from 'three';

/** How near the land is, softly: 0 on it, 1 well out, for foam and shallows along every quay and beach. */
function shoreMap(port) {
  const [x0, z0, x1, z1] = port.box, n = 1024, make = (k) => { const c = document.createElement('canvas'); c.width = c.height = k; return c; };
  const cv = make(n), c = cv.getContext('2d');
  c.fillStyle = '#000';
  c.fillRect(0, 0, n, n);
  c.setTransform(n / (x1 - x0), 0, 0, n / (z1 - z0), (-x0 * n) / (x1 - x0), (-z0 * n) / (z1 - z0));
  c.fillStyle = '#fff';
  port.water.forEach((p) => c.fill(p.path, 'evenodd'));
  c.fillStyle = '#000';
  port.piers.forEach((p) => { if (p.big) c.fill(p.path); });
  // Foam belongs to open water, not to ponds and settling tanks
  c.strokeStyle = '#fff';
  c.lineWidth = 60;
  port.water.forEach((p) => { const w = p.box[2] - p.box[0], h = p.box[3] - p.box[1]; if (Math.min(w, h) < 90 && Math.max(w, h) < 330) c.stroke(p.path); });
  const small = make(256);
  small.getContext('2d').drawImage(cv, 0, 0, 256, 256);
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.globalAlpha = 0.5;
  c.drawImage(small, 0, 0, n, n);
  const t = new THREE.CanvasTexture(cv);
  t.flipY = false;
  return t;
}

/** Water laid on in washes: long brushed swells from deep blue to white, paling towards the horizon, with foam at the shore. */
export function createHarbourWater(port, dark, horizon, haze, glow, ice = 0) {
  const shore = shoreMap(port), c = (hex) => ({ value: new THREE.Color(hex) });
  const uniforms = {
    uTime: { value: 0 }, uShore: { value: shore }, uBox: { value: new THREE.Vector4(...port.box) }, uHaze: { value: haze }, uHorizon: c(horizon),
    uDeep: c(dark ? 0x10283d : 0x7f9db2), uMid: c(dark ? 0x173652 : 0xafc5d1), uPale: c(dark ? 0x234766 : 0xd3dfe5), uFoam: c(dark ? 0x55748c : 0xfbfdfd),
    uIce: { value: ice }, uSheet: c(dark ? 0x6d8497 : 0xf1f5f6), uCrack: c(dark ? 0x2b455a : 0x9fb8c6),
    uLamps: { value: glow?.texture || null }, uLampBox: { value: glow?.box || new THREE.Vector4(0, 0, 1, 1) },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: 'varying vec3 vP; void main() { vec4 p = modelMatrix * vec4(position, 1.0); vP = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }',
    fragmentShader: `
      uniform float uTime, uHaze, uIce;
      uniform vec3 uSheet, uCrack, uDeep, uMid, uPale, uFoam, uHorizon;
      uniform vec4 uBox, uLampBox;
      uniform sampler2D uShore, uLamps;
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
      // Brush strokes: noise drawn out along the crests, bent by a slower noise
      float strokes(vec2 p, float size, float t) {
        vec2 q = vec2(p.x * 0.94 + p.y * 0.34, -p.x * 0.34 + p.y * 0.94);
        q.y += noise(q / (size * 9.0) + t * 0.03) * size * 3.4;
        return noise(vec2(q.x / (size * 7.5), q.y / size + t * 0.16));
      }
      void main() {
        float d = length(cameraPosition - vP);
        vec2 p = vP.xz;
        float a = strokes(p, 15.0, uTime) * exp(-d / 5200.0), b = strokes(p + 71.0, 6.0, uTime * 1.5) * exp(-d / 1900.0), k = strokes(p - 33.0, 2.4, uTime * 2.2) * exp(-d / 600.0);
        float v = a * 0.95 + b * 0.75 + k * 0.5 + noise(p / 900.0) * 0.35;
        vec3 col = mix(uMid, uDeep, smoothstep(0.02, 0.42, v));
        col = mix(col, uPale, smoothstep(0.02, -0.26, v));
        col = mix(col, uFoam, smoothstep(-0.28, -0.46, v) * 0.9);
        vec2 uv = (p - uBox.xy) / (uBox.zw - uBox.xy);
        if (uv.x > 0.0 && uv.y > 0.0 && uv.x < 1.0 && uv.y < 1.0) {
          float open = texture2D(uShore, uv).r;
          col = mix(uPale, col, smoothstep(0.45, 0.95, open));
          float edge = 0.56 + 0.3 * noise(p / 11.0 + uTime * 0.12) + 0.05 * sin(uTime * 0.7 + p.x * 0.05);
          col = mix(uFoam, col, smoothstep(edge - 0.1, edge + 0.04, open));
        }
        if (uIce > 0.01) {
          float shoreward = 0.0;
          if (uv.x > 0.0 && uv.y > 0.0 && uv.x < 1.0 && uv.y < 1.0) shoreward = 1.0 - smoothstep(0.5, 1.0, texture2D(uShore, uv).r);
          // Freezes from the banks out; open leads follow a slow noise
          float lead = noise(p / 420.0) * 0.8 + noise(p / 130.0) * 0.35, cover = uIce * 1.25 - 0.5 + shoreward * uIce * 1.1;
          float firm = smoothstep(-0.05, 0.12, cover - lead * 0.9);
          vec2 q = p + vec2(noise(p / 19.0), noise(p / 19.0 + 9.0)) * 7.0;
          vec3 big = floes(q / 46.0), small = floes(q / 13.0);
          float near = exp(-d / 2600.0), gap = mix(0.10, 0.02, firm);
          float plate = mix(1.0, smoothstep(gap, gap + 0.07, big.x), near) * mix(1.0, smoothstep(gap * 1.4, gap * 1.4 + 0.12, small.x) * 0.55 + 0.45, exp(-d / 900.0) * (1.0 - firm * 0.7));
          // Thinner cover breaks into separate floes
          plate *= mix(step(big.y, 0.25 + uIce * 0.9), 1.0, firm);
          vec3 sheet = mix(uSheet, uCrack, (0.10 + 0.22 * big.y) * 0.7 + noise(p / 38.0) * 0.12);
          float laid = smoothstep(-0.32, 0.0, cover - lead * 0.9);
          col = mix(col, mix(uCrack, sheet, plate), laid * mix(0.92, 1.0, firm) * mix(plate, 1.0, firm));
        }
        ${glow ? `
        vec2 away = normalize(p - cameraPosition.xz), at = p + vec2(b, k) * 40.0;
        float lamp = 0.0;
        for (int i = 0; i < 5; i++) lamp += texture2D(uLamps, (at + away * float(i) * 45.0 - uLampBox.xy) / (uLampBox.zw - uLampBox.xy)).r;
        col += vec3(1.0, 0.7, 0.38) * lamp * 0.035 * (0.6 + b * 2.0);` : ''}
        gl_FragColor = vec4(mix(col, uHorizon, 1.0 - exp(-pow(d * uHaze, 2.0))), 1.0);
        #include <colorspace_fragment>
      }`,
  });
  // Rings that widen outwards from the camera: across one huge triangle, positions close by come out in visible steps
  const geo = new THREE.RingGeometry(0, 1, 48, 14), at = geo.attributes.position;
  for (let i = 0; i < at.count; i += 1) {
    const t = Math.hypot(at.getX(i), at.getY(i)), k = t ? (64000 * (4 ** (t * 7) - 1)) / (4 ** 7 - 1) / t : 0;
    at.setXY(i, at.getX(i) * k, at.getY(i) * k);
  }
  const mesh = new THREE.Mesh(geo.rotateX(-Math.PI / 2), mat);
  mesh.frustumCulled = false;
  const raised = port.levels.geometry(), upper = raised && new THREE.Mesh(raised, mat);
  if (upper) upper.frustumCulled = false;
  return { mesh, upper, uniforms, dispose() { shore.dispose(); raised?.dispose(); mesh.geometry.dispose(); mat.dispose(); } };
}

export function createSky(dark, sunDir, horizon) {
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, depthTest: false,
    uniforms: { uSun: { value: sunDir }, uH: { value: new THREE.Color(horizon) }, uZ: { value: new THREE.Color(dark ? 0x0a1626 : 0xb7d0e2) } },
    vertexShader: 'varying vec3 vD; void main() { vD = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0); gl_Position = p.xyww; }',
    fragmentShader: `
      uniform vec3 uSun, uH, uZ;
      varying vec3 vD;
      void main() {
        vec3 d = normalize(vD);
        vec3 c = mix(uH, uZ, pow(clamp(d.y, 0.0, 1.0), 0.55));
        c += vec3(1.0, 0.9, 0.7) * ${dark ? '0.0' : 'pow(max(dot(d, uSun), 0.0), 900.0) * 1.5 + vec3(1.0, 0.9, 0.75) * pow(max(dot(d, uSun), 0.0), 9.0) * 0.12'};
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(100, 32, 20), mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = -10;
  return { mesh, dispose() { mesh.geometry.dispose(); mat.dispose(); } };
}
