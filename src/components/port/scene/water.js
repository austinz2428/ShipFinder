import * as THREE from 'three';
import { SURFACE, waves } from './surface';

const ZENITH = 0xb7d0e2;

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

/** The water of the whole harbour. Its uniforms are shared with the patch each ship makes round itself. */
export function createHarbourWater(port, { dark, horizon, haze, sunDir, glow, ice = 0 }) {
  const shore = shoreMap(port), c = (hex) => ({ value: new THREE.Color(hex) });
  const uniforms = {
    uTime: { value: 0 }, uDrift: { value: new THREE.Vector2() }, uSea: { value: port.open ? 1.15 : 0.8 }, uShore: { value: shore }, uBox: { value: new THREE.Vector4(...port.box) }, uHaze: { value: haze }, uHorizon: c(horizon), uZenith: c(dark ? 0x0a1626 : ZENITH),
    uDeep: c(dark ? 0x0a1c2b : 0x3f6a80), uShallow: c(dark ? 0x173449 : 0x86adb6), uCrest: c(dark ? 0x24506a : 0x8fbcc8), uFoam: c(dark ? 0x7f9cb2 : 0xfbfdfd),
    uSun: { value: sunDir }, uGlint: c(dark ? 0x2a3a4c : 0xfff0d2), uWaves: { value: waves() },
    uMirror: { value: null }, uMirrorAt: { value: new THREE.Matrix4() }, uMirrorOn: { value: 0 }, uPlane: { value: 0 },
    uIce: { value: ice }, uSheet: c(dark ? 0x6d8497 : 0xf1f5f6), uCrack: c(dark ? 0x2b455a : 0x9fb8c6),
    uLamps: { value: glow?.texture || null }, uLampBox: { value: glow?.box || new THREE.Vector4(0, 0, 1, 1) },
  };
  const defines = glow ? { LAMPS: 1 } : {};
  const mat = new THREE.ShaderMaterial({
    uniforms, defines,
    vertexShader: 'varying vec3 vP; void main() { vec4 p = modelMatrix * vec4(position, 1.0); vP = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }',
    fragmentShader: `${SURFACE}
      void main() {
        gl_FragColor = vec4(shade(vec2(0.0), 0.0, 1.0, 0.0, 0.0, vP.xz - uDrift), 1.0);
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
  return { mesh, upper, uniforms, defines, dispose() { shore.dispose(); raised?.dispose(); mesh.geometry.dispose(); mat.dispose(); } };
}

export function createSky(dark, sunDir, horizon) {
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, depthTest: false,
    uniforms: { uSun: { value: sunDir }, uH: { value: new THREE.Color(horizon) }, uZ: { value: new THREE.Color(dark ? 0x0a1626 : ZENITH) } },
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
