import * as THREE from 'three';
import { clamp, lerp } from './kit';

export const VIEWS = [
  { value: 'quarter', label: 'Quarter' },
  { value: 'alongside', label: 'Alongside' },
  { value: 'above', label: 'Above' },
  { value: 'bridge', label: 'Bridge' },
];

const FOV = 32, MOVE_MS = 650;
const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

/**
 * Four standing viewpoints on one ship. Each can be dragged around and zoomed from where it starts;
 * choosing another glides there from wherever the camera is now.
 */
export function createShipCamera(el, { reduced = () => false, rise = 0 } = {}) {
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.5, 2600);
  const s = { view: 'quarter', theta: 0, phi: 1.2, zoom: 1, yaw: 0, pitch: 0, fov: 58 };
  let side = 1, ship = null, move = null, shift = 0, free = 1;
  const from = { p: new THREE.Vector3(), q: new THREE.Quaternion(), fov: FOV };
  const m = new THREE.Matrix4(), up = new THREE.Vector3(0, 1, 0), pos = new THREE.Vector3(), at = new THREE.Vector3(), quat = new THREE.Quaternion();
  const look = new THREE.Quaternion(), euler = new THREE.Euler(0, 0, 0, 'YXZ');
  const wide = () => camera.aspect > 1.05;

  const stand = (view) => {
    Object.assign(s, { view, zoom: 1, yaw: 0, pitch: -0.13, fov: wide() ? 58 : 74 });
    if (view === 'quarter') Object.assign(s, { theta: 0.62 * side, phi: 1.33 - rise });
    if (view === 'alongside') Object.assign(s, { theta: (Math.PI / 2) * side, phi: 1.475 - rise * 0.4 });
    // Across the screen on a wide window, bow up on a phone
    if (view === 'above') Object.assign(s, { theta: wide() ? Math.PI / 2 : 0, phi: 0.02 });
  };

  /** Distance at which the whole ship fits, from the direction we are looking. */
  const fit = () => {
    const v = Math.tan((FOV * Math.PI) / 360), h = v * camera.aspect * free;
    const L = ship.L * ship.u, H = ship.height * ship.u, B = ship.B * ship.u;
    if (s.view === 'above') return Math.max((wide() ? L : B) * 0.58 / h, (wide() ? L * 0.82 : L * 0.6) / v) + H;
    const span = L * (s.view === 'quarter' ? 0.5 : 0.56);
    return Math.max(span / h + (s.view === 'quarter' ? L * 0.24 + B * 0.75 : B / 2), (H * 0.62 + L * 0.03) / v);
  };

  const pose = (bridgeWorld) => {
    if (s.view === 'bridge') {
      pos.set(...ship.eye).applyMatrix4(bridgeWorld);
      quat.setFromRotationMatrix(bridgeWorld).multiply(look.setFromEuler(euler.set(s.pitch, s.yaw, 0)));
      return s.fov;
    }
    const r = fit() * s.zoom;
    at.set(0, s.view === 'above' ? 0 : ship.height * ship.u * 0.4, 0);
    pos.set(Math.sin(s.phi) * Math.sin(s.theta), Math.cos(s.phi), Math.sin(s.phi) * Math.cos(s.theta)).multiplyScalar(r).add(at);
    pos.y = Math.max(0.55, pos.y);
    quat.setFromRotationMatrix(m.lookAt(pos, at, up));
    return FOV;
  };

  const go = (view, now = false) => {
    from.p.copy(camera.position);
    from.q.copy(camera.quaternion);
    from.fov = camera.fov;
    stand(view);
    move = now || reduced() ? null : performance.now();
  };

  const turn = (dx, dy) => {
    if (s.view === 'bridge') {
      s.yaw = clamp(s.yaw + dx * 0.0035 * (s.fov / 58), -1.9, 1.9);
      s.pitch = clamp(s.pitch + dy * 0.0035 * (s.fov / 58), -0.75, 0.5);
    } else {
      s.theta -= dx * 0.006;
      s.phi = clamp(s.phi - dy * 0.006, 0.02, 1.535);
    }
  };
  const zoom = (k) => {
    if (s.view === 'bridge') s.fov = clamp(s.fov * k, 14, 80);
    else s.zoom = clamp(s.zoom * k, 0.16, 7);
  };

  const held = new Map();
  let pinch = 0;
  const spread = () => {
    const [a, b] = [...held.values()];
    return Math.hypot(a.x - b.x, a.y - b.y);
  };
  const down = (e) => {
    if (e.button) return;
    el.setPointerCapture(e.pointerId);
    held.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (held.size === 2) pinch = spread();
  };
  const drag = (e) => {
    const p = held.get(e.pointerId);
    if (!p) return;
    const dx = e.clientX - p.x, dy = e.clientY - p.y;
    p.x = e.clientX;
    p.y = e.clientY;
    if (held.size === 1) turn(dx, dy);
    else if (held.size === 2) {
      const d = spread();
      if (d > 0 && pinch > 0) zoom(pinch / d);
      pinch = d;
    }
  };
  const lift = (e) => held.delete(e.pointerId);
  const wheel = (e) => {
    e.preventDefault();
    zoom(Math.exp(clamp(e.deltaY, -160, 160) * 0.0012));
  };
  const key = (e) => {
    const step = { ArrowLeft: [30, 0], ArrowRight: [-30, 0], ArrowUp: [0, 22], ArrowDown: [0, -22] }[e.key];
    if (step) turn(...step);
    else if (e.key === '+' || e.key === '=') zoom(0.88);
    else if (e.key === '-') zoom(1.14);
    else if (e.key === 'Home') go(s.view);
    else return;
    e.preventDefault();
  };
  const on = [['pointerdown', down], ['pointermove', drag], ['pointerup', lift], ['pointercancel', lift], ['wheel', wheel], ['keydown', key]];
  on.forEach(([n, f]) => el.addEventListener(n, f, n === 'wheel' ? { passive: false } : undefined));

  stand('quarter');
  return {
    camera,
    go,
    get view() { return s.view; },
    setShip(next) { ship = next; },
    /** 1 looks from starboard, -1 from port. */
    setSide(next) { side = next; },
    resize(w, h) {
      const was = wide();
      camera.aspect = w / h;
      if (was !== wide() && s.view === 'above') stand('above');
    },
    /** `inset` is the width in px covered by the details panel; the ship is centred in what remains. */
    update(bridgeWorld, w, h, inset, dt) {
      free = clamp(1 - shift / w, 0.4, 1);
      const fov = pose(bridgeWorld);
      const t = move === null ? 1 : Math.min(1, (performance.now() - move) / MOVE_MS), k = ease(t);
      if (t < 1) {
        camera.position.lerpVectors(from.p, pos, k);
        // Rise over the ship on the way, rather than cutting through it
        camera.position.y += Math.sin(Math.PI * k) * ship.height * ship.u * 0.9;
        camera.quaternion.slerpQuaternions(from.q, quat, k);
      } else {
        move = null;
        camera.position.copy(pos);
        camera.quaternion.copy(quat);
      }
      camera.fov = lerp(from.fov, fov, k);
      if (t === 1) from.fov = fov;
      // Only the bridge needs to see things at arm's length; elsewhere depth precision matters more
      camera.near = s.view === 'bridge' || t < 1 ? 0.03 : 0.5;
      shift += (inset - shift) * Math.min(1, dt * 9);
      const drop = s.view === 'bridge' ? 0 : h * 0.045;
      camera.setViewOffset(w, h, -shift / 2, drop, w, h);
    },
    dispose() { on.forEach(([n, f]) => el.removeEventListener(n, f)); },
  };
}
