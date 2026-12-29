import * as THREE from 'three';

/** A compass rose laid on the water round a ship: a ring ticked every ten degrees, with the four quarters named. */
export function createCompass(dark) {
  const root = new THREE.Group(), own = [], ink = dark ? 0xb9cbd6 : 0x24343b;
  const mat = new THREE.MeshBasicMaterial({ color: ink, side: THREE.DoubleSide, transparent: true, opacity: 0.85, depthWrite: false });
  own.push(mat);
  const flat = (g) => { own.push(g); const m = new THREE.Mesh(g, mat); m.rotation.x = -Math.PI / 2; m.renderOrder = 1; return m; };
  root.add(flat(new THREE.RingGeometry(0.994, 1, 180)));
  for (let d = 0; d < 360; d += 10) {
    const long = d % 30 === 0, g = new THREE.PlaneGeometry(long ? 0.008 : 0.005, long ? 0.06 : 0.032);
    g.translate(0, 1 - (long ? 0.03 : 0.016), 0);
    g.rotateZ((-d * Math.PI) / 180);
    root.add(flat(g));
  }
  ['N', 'E', 'S', 'W'].forEach((t, i) => {
    const cv = document.createElement('canvas');
    cv.width = cv.height = 128;
    const c = cv.getContext('2d');
    c.font = '800 104px Archivo, sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = `#${ink.toString(16).padStart(6, '0')}`;
    c.fillText(t, 64, 68);
    const map = new THREE.CanvasTexture(cv), g = new THREE.PlaneGeometry(0.11, 0.11), lm = new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, side: THREE.DoubleSide });
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 8;
    own.push(map, lm, g);
    const mesh = new THREE.Mesh(g, lm), a = (i * Math.PI) / 2;
    mesh.rotation.set(-Math.PI / 2, 0, -a);
    mesh.position.set(Math.sin(a) * 1.08, 0, -Math.cos(a) * 1.08);
    mesh.renderOrder = 1;
    root.add(mesh);
  });
  root.position.y = 0.9;
  root.visible = false;
  return {
    root,
    around(ship) {
      root.visible = Boolean(ship);
      if (!ship) return;
      root.position.x = ship.x;
      // Low over the water, so it doesn't cut across a small boat's deck
      root.position.y = Math.min(0.9, Math.max(0.15, ship.L * 0.012)) + (ship.y || 0);
      root.position.z = ship.z;
      // Always in proportion to the vessel, from a pilot boat to a thousand-footer
      const r = Math.max(5, ship.L * 0.85);
      root.scale.set(r, 1, r);
    },
    dispose() { own.forEach((o) => o.dispose()); },
  };
}
