import * as THREE from 'three';

/** Soft sky reflections for hulls, glass and paintwork. Dispose the returned target with the scene. */
export function createSkyEnvironment(renderer, dark) {
  const scene = new THREE.Scene();
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    uniforms: { uGain: { value: dark ? 0.34 : 1 } },
    vertexShader: 'varying vec3 vDir; void main() { vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `
      varying vec3 vDir;
      uniform float uGain;
      void main() {
        float h = normalize(vDir).y;
        vec3 c = h > 0.0 ? mix(vec3(0.62, 0.76, 0.90), vec3(0.12, 0.27, 0.52), pow(h, 0.5)) : vec3(0.03, 0.09, 0.14);
        gl_FragColor = vec4(c * uGain, 1.0);
      }
    `,
  });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(100, 32, 16), mat);
  scene.add(dome);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const target = pmrem.fromScene(scene);
  pmrem.dispose();
  dome.geometry.dispose();
  mat.dispose();
  return target;
}
