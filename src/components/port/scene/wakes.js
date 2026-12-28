import * as THREE from 'three';

// What a moving hull does to the water, brushed on: the bow wave opening out on both sides and the wash astern.
// In ice it leaves a dark, broken track instead.

export function createWakes(scene, { dark, ice }) {
  const geo = new THREE.PlaneGeometry(1, 1, 1, 1).rotateX(-Math.PI / 2).translate(0, 0, 0.5), live = new Map();
  const make = () => {
    const uniforms = {
      uTime: { value: 0 }, uShip: { value: new THREE.Vector4(1, 1, 0, 1) }, uIce: { value: ice },
      uFoam: { value: new THREE.Color(dark ? 0x7f9cb2 : 0xffffff) }, uDark: { value: new THREE.Color(dark ? 0x10283d : 0x6f8fa6) },
    };
    const mat = new THREE.ShaderMaterial({
      uniforms, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
      vertexShader: 'uniform vec4 uShip; varying vec2 vQ; void main() { vec4 p = modelMatrix * vec4(position, 1.0); vQ = vec2(position.x * uShip.w, position.z * uShip.w * 2.0); gl_Position = projectionMatrix * viewMatrix * p; }',
      fragmentShader: `
        uniform float uTime, uIce;
        uniform vec4 uShip; // length, beam, strength, plane width
        uniform vec3 uFoam, uDark;
        varying vec2 vQ;
        float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float noise(vec2 p) {
          vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
          return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
        }
        void main() {
          float L = uShip.x, B = uShip.y, k = uShip.z, x = abs(vQ.x), z = vQ.y, run = uTime * (2.0 + 6.0 * k);
          float brush = noise(vec2(vQ.x * 0.45, (z - run) * 0.07)) * 0.65 + noise(vec2(vQ.x * 1.3, (z - run) * 0.22)) * 0.35;
          float a = 0.0, trough = 0.0;
          // Bow wave, then a fainter one shed from the quarter
          for (int i = 0; i < 2; i++) {
            float q = float(i), s = z - q * L * 0.88;
            if (s > 0.0) {
              float line = B * (0.5 - 0.1 * q) * sqrt(min(1.0, s / (B * 0.7))) + s * 0.19, wide = 1.4 + B * 0.075 + s * 0.034;
              float d = (x - line + (brush - 0.5) * wide * 1.6) / wide;
              a = max(a, exp(-d * d) * exp(-s / (L * (0.5 + 0.9 * k) + 40.0)) * (0.95 - 0.35 * q) * smoothstep(0.22, 0.6, brush + 0.12));
              // The hollow behind each crest
              float h = (x - line + wide * 1.9) / (wide * 1.3);
              trough = max(trough, exp(-h * h) * exp(-s / (L * (0.5 + 0.9 * k) + 40.0)) * (0.5 - 0.15 * q));
            }
          }
          // Wash from the propeller
          float s = z - L * 0.95;
          float half_ = B * 0.4 + max(s, 0.0) * 0.045, trail = smoothstep(0.0, B * 0.4, s) * exp(-s / (L * (0.6 + 1.6 * k) + 60.0));
          float wash = trail * smoothstep(half_, half_ * 0.55, x + (brush - 0.5) * half_ * 0.7);
          a = max(a, wash * smoothstep(0.3, 0.72, brush) * 0.95);
          a *= smoothstep(0.0, 0.4, k) * 0.55 + 0.45 * k;
          float under = max(wash * 0.45, trough * smoothstep(0.0, 0.4, k));
          vec3 col = uFoam;
          if (uIce > 0.02) {
            float open = trail * smoothstep(half_ * 1.25, half_ * 1.05, x + (brush - 0.5) * 4.0) * uIce;
            float bits = step(0.6, noise(vQ * 0.32)) * 0.8;
            under = max(under, open * (1.0 - bits) * 0.95);
            a *= 1.0 - uIce * 0.5;
          }
          float edge = smoothstep(0.5, 0.42, abs(vQ.x) / uShip.w) * smoothstep(1.0, 0.8, z / (uShip.w * 2.0));
          float all = a + under * (1.0 - a);
          col = mix(uDark, uFoam, all > 0.001 ? a / all : 0.0);
          gl_FragColor = vec4(col, all * edge);
          #include <colorspace_fragment>
        }`,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.renderOrder = 1;
    scene.add(mesh);
    return { mesh, uniforms, k: 0 };
  };
  const drop = (id) => { const w = live.get(id); scene.remove(w.mesh); w.mesh.material.dispose(); live.delete(id); };
  return {
    count: () => live.size,
    /** `ships` are { id, x, z, rot, L, B, speed }; ships that are tied up or drifting leave the water alone. */
    update(ships, time, dt) {
      const seen = new Set();
      ships.forEach((s) => {
        const want = s.speed > 1.2 ? Math.min(1, s.speed / 13) : 0;
        if (!want && !live.has(s.id)) return;
        if (!live.has(s.id)) live.set(s.id, make());
        const w = live.get(s.id);
        w.k += (want - w.k) * Math.min(1, dt * 0.8);
        if (!want && w.k < 0.02) return;
        seen.add(s.id);
        // The plane starts at the stem and runs aft, twice as long as it is wide
        const width = Math.max(60, s.L * (1.3 + want) + 40);
        w.mesh.position.set(s.x - Math.sin(s.rot) * s.L * 0.5, (s.y || 0) + 0.12, s.z - Math.cos(s.rot) * s.L * 0.5);
        w.mesh.rotation.y = s.rot;
        w.mesh.scale.set(width, 1, width * 2);
        w.uniforms.uShip.value.set(s.L, s.B, w.k, width);
        w.uniforms.uTime.value = time;
      });
      [...live.keys()].forEach((id) => { if (!seen.has(id)) drop(id); });
    },
    dispose() { [...live.keys()].forEach(drop); geo.dispose(); },
  };
}
