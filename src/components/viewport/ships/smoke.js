import * as THREE from 'three';

// Exhaust as camera-facing puffs, moved entirely on the GPU. Each puff leaves a stack hot and fast,
// slows, swells and is carried aft by the ship's own speed. Units are the ship's metres.

const PUFFS = 90;

const vertexShader = `
  attribute vec4 aStack;
  attribute vec4 aSeed;
  uniform float uTime, uDrift, uRise, uLife;
  varying vec2 vUv;
  varying float vAge, vSpin, vTone;
  void main() {
    float age = fract(uTime / uLife + aSeed.x);
    float r = aStack.w;
    vec3 p = aStack.xyz;
    float lift = 1.0 - exp(-age * 3.2);
    p.y += uRise * lift * (0.82 + aSeed.y * 0.36);
    p.z += uDrift * (age * 0.35 + age * age * 0.65);
    float wander = age * r * 3.4;
    p.x += (sin(aSeed.z * 40.0 + uTime * 0.35 + age * 5.0) * 0.6 + (aSeed.w - 0.5)) * wander;
    p.y += sin(aSeed.w * 31.0 + age * 7.0) * wander * 0.5;
    float size = r * (1.7 + age * 11.0) * (0.75 + aSeed.y * 0.5);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    mv.xy += position.xy * size * length(modelMatrix[0].xyz);
    vUv = position.xy;
    vAge = age;
    vSpin = aSeed.z * 6.283 + age * (aSeed.w - 0.5) * 2.5;
    vTone = aSeed.w;
    gl_Position = projectionMatrix * mv;
  }
`;

const fragmentShader = `
  uniform sampler2D uPuff;
  uniform vec3 uHot, uCool;
  uniform float uDensity;
  varying vec2 vUv;
  varying float vAge, vSpin, vTone;
  void main() {
    float c = cos(vSpin), s = sin(vSpin);
    vec2 uv = mat2(c, -s, s, c) * vUv * 0.5 + 0.5;
    float d = texture2D(uPuff, uv).r;
    float fade = smoothstep(0.0, 0.035, vAge) * pow(1.0 - vAge, 1.7);
    float a = d * fade * uDensity;
    if (a < 0.004) discard;
    // Lit from above, so each puff is paler on its upper side
    vec3 col = mix(uHot, uCool, smoothstep(0.0, 0.5, vAge)) * (0.8 + 0.28 * vUv.y + 0.16 * vTone);
    gl_FragColor = vec4(col, a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

let puff;
function puffTexture() {
  if (puff) return puff;
  const n = 128, c = document.createElement('canvas');
  c.width = c.height = n;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, n, n);
  ctx.globalCompositeOperation = 'lighter';
  let s = 9;
  const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
  for (let i = 0; i < 46; i += 1) {
    const a = rnd() * 6.283, d = Math.sqrt(rnd()) * n * 0.27, r = n * (0.07 + rnd() * 0.15);
    const x = n / 2 + Math.cos(a) * d, y = n / 2 + Math.sin(a) * d;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(255,255,255,.27)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, n, n);
  }
  puff = new THREE.CanvasTexture(c);
  return puff;
}

export function createSmoke(stacks, { length, dark }) {
  const geo = new THREE.InstancedBufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
  geo.setIndex([0, 1, 2, 0, 2, 3]);
  const total = PUFFS * Math.min(2, stacks.length);
  const pos = new Float32Array(total * 4), seed = new Float32Array(total * 4);
  for (let i = 0; i < total; i += 1) {
    const s = stacks[i % stacks.length];
    pos.set([s.x, s.y, s.z, s.r], i * 4);
    seed.set([i / total, Math.random(), Math.random(), Math.random()], i * 4);
  }
  geo.setAttribute('aStack', new THREE.InstancedBufferAttribute(pos, 4));
  geo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seed, 4));
  const mat = new THREE.ShaderMaterial({
    vertexShader, fragmentShader, transparent: true, depthWrite: false,
    uniforms: {
      uTime: { value: 0 }, uDrift: { value: 0 }, uRise: { value: 0 }, uLife: { value: 9 }, uDensity: { value: 0 }, uPuff: { value: puffTexture() },
      uHot: { value: new THREE.Color(dark ? 0x23262a : 0x393c40) }, uCool: { value: new THREE.Color(dark ? 0x3a4149 : 0x99a0a6) },
    },
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = 6;
  const r = Math.max(...stacks.map((s) => s.r));
  /** Under way the plume streams aft; alongside, only a generator is running. */
  const update = (time, { underway, speed }) => {
    const u = mat.uniforms, pace = underway ? Math.min(1, 0.35 + (speed || 0) / 18) : 0;
    u.uTime.value = time;
    u.uDrift.value = underway ? Math.max(length * 0.75, r * 30) * (0.45 + pace * 0.75) : r * 13;
    u.uRise.value = underway ? r * (17 - pace * 6) : r * 24;
    u.uDensity.value = (underway ? 0.34 + pace * 0.2 : 0.17) * (dark ? 0.9 : 1);
  };
  return { mesh, update, dispose: () => { geo.dispose(); mat.dispose(); } };
}
