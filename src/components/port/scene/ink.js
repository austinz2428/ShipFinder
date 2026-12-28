import * as THREE from 'three';

/** Draws the scene, then inks every crease and silhouette from its depth, like a pen-and-wash harbour plan. */
export function createInk(renderer, { dark, samples }) {
  const target = new THREE.WebGLRenderTarget(2, 2, { samples, type: THREE.HalfFloatType, depthTexture: new THREE.DepthTexture(2, 2, THREE.UnsignedIntType) });
  const mat = new THREE.ShaderMaterial({
    depthTest: false, depthWrite: false,
    uniforms: {
      tColor: { value: target.texture }, tDepth: { value: target.depthTexture }, uPx: { value: new THREE.Vector2() }, uWide: { value: 1 },
      uNear: { value: 1 }, uFar: { value: 2 }, uAngle: { value: 1 }, uInk: { value: new THREE.Color(dark ? 0x050c13 : 0x2a3a40) },
    },
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `
      uniform sampler2D tColor, tDepth;
      uniform vec2 uPx;
      uniform float uNear, uFar, uAngle, uWide;
      uniform vec3 uInk;
      varying vec2 vUv;
      // One over distance is linear across any flat surface on screen, so its second difference is zero except at an edge
      float inv(vec2 o) { return mix(1.0 / uNear, 1.0 / uFar, texture2D(tDepth, vUv + o * uPx).x); }
      void main() {
        vec4 col = texture2D(tColor, vUv);
        float w = uWide, c = inv(vec2(0.0));
        vec4 k = 2.0 * c - vec4(inv(vec2(w, 0.0)) + inv(vec2(-w, 0.0)), inv(vec2(0.0, w)) + inv(vec2(0.0, -w)), inv(vec2(w)) + inv(vec2(-w)), inv(vec2(w, -w)) + inv(vec2(-w, w)));
        // Full ink on the near side of an edge and only a little on the far side keeps the line one pen-stroke wide
        k = max(k, -0.3 * k) * vec4(1.0, 1.0, 0.7, 0.7);
        float e = max(max(k.x, k.y), max(k.z, k.w));
        float d = 1.0 / c;
        float line = smoothstep(0.7, 2.6, e * d / (uAngle * w)) * mix(0.78, 0.0, smoothstep(250.0, 4200.0, d));
        gl_FragColor = vec4(mix(col.rgb, uInk, line), 1.0);
        #include <colorspace_fragment>
      }`,
  });
  const scene = new THREE.Scene(), camera = new THREE.Camera(), quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat);
  quad.frustumCulled = false;
  scene.add(quad);
  const size = new THREE.Vector2();
  return {
    render(world, cam) {
      renderer.getDrawingBufferSize(size);
      if (target.width !== size.x || target.height !== size.y) target.setSize(size.x, size.y);
      const u = mat.uniforms;
      u.uPx.value.set(1 / size.x, 1 / size.y);
      u.uWide.value = Math.max(1, renderer.getPixelRatio() * 0.75);
      u.uNear.value = cam.near;
      u.uFar.value = cam.far;
      u.uAngle.value = (2 * Math.tan((cam.fov * Math.PI) / 360)) / size.y;
      renderer.setRenderTarget(target);
      renderer.render(world, cam);
      renderer.setRenderTarget(null);
      renderer.render(scene, camera);
    },
    dispose() { target.depthTexture.dispose(); target.dispose(); mat.dispose(); quad.geometry.dispose(); },
  };
}
