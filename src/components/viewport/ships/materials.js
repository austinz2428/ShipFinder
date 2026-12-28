import * as THREE from 'three';

// Shared by every ship. Colour comes from vertex colours; textures only add wear and texture,
// so they are near-white and tile in metres.

function canvasTexture(w, h, draw, { metresX, metresY, srgb = true }) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(1 / metresX, 1 / metresY);
  t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function lcg(seed) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function speckle(ctx, w, h, n, alpha, rnd, size = 2) {
  for (let i = 0; i < n; i += 1) {
    ctx.fillStyle = rnd() > 0.5 ? `rgba(255,255,255,${alpha * rnd()})` : `rgba(0,0,0,${alpha * rnd()})`;
    ctx.fillRect(rnd() * w, rnd() * h, 1 + rnd() * size, 1 + rnd() * size);
  }
}

// 48 m x 12 m of welded shell plating: seams, slight panel tone, salt and rust runs
function plating(ctx, w, h) {
  const rnd = lcg(7);
  ctx.fillStyle = '#e6e6e4';
  ctx.fillRect(0, 0, w, h);
  const rows = 5, cols = 5;
  for (let r = 0; r < rows; r += 1) {
    for (let c = -1; c < cols; c += 1) {
      const x = ((c + (r % 2) * 0.5) * w) / cols, y = (r * h) / rows;
      ctx.fillStyle = rnd() > 0.5 ? `rgba(255,255,255,${rnd() * 0.1})` : `rgba(20,24,28,${rnd() * 0.055})`;
      ctx.fillRect(x, y, w / cols, h / rows);
      ctx.fillStyle = 'rgba(0,0,0,.13)';
      ctx.fillRect(x, y, 1.5, h / rows);
    }
    ctx.fillStyle = 'rgba(0,0,0,.17)';
    ctx.fillRect(0, (r * h) / rows, w, 1.5);
    ctx.fillStyle = 'rgba(255,255,255,.35)';
    ctx.fillRect(0, (r * h) / rows + 1.5, w, 1);
  }
  for (let i = 0; i < 46; i += 1) {
    const x = rnd() * w, y = rnd() * h * 0.8, len = 24 + rnd() * 130, rust = rnd() > 0.45;
    const g = ctx.createLinearGradient(0, y, 0, y + len);
    g.addColorStop(0, rust ? `rgba(122,58,24,${0.1 + rnd() * 0.24})` : `rgba(30,32,34,${0.05 + rnd() * 0.12})`);
    g.addColorStop(1, 'rgba(110,60,30,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x, y, 1 + rnd() * 3.5, len);
  }
  speckle(ctx, w, h, 5000, 0.09, rnd, 3);
}

function deckPaint(ctx, w, h) {
  const rnd = lcg(11);
  ctx.fillStyle = '#e2e2e0';
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 60; i += 1) {
    const r = 14 + rnd() * 70, x = rnd() * w, y = rnd() * h;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    const c = rnd() > 0.6 ? '110,70,45' : rnd() > 0.5 ? '20,22,24' : '255,255,255';
    g.addColorStop(0, `rgba(${c},${rnd() * 0.17})`);
    g.addColorStop(1, `rgba(${c},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  ctx.fillStyle = 'rgba(0,0,0,.12)';
  for (let i = 0; i < 4; i += 1) {
    ctx.fillRect((i * w) / 4, 0, 1.5, h);
    ctx.fillRect(0, (i * h) / 4, w, 1.5);
  }
  speckle(ctx, w, h, 7000, 0.12, rnd, 2);
}

function teak(ctx, w, h) {
  const rnd = lcg(5);
  for (let i = 0; i < 16; i += 1) {
    const l = 60 + rnd() * 9;
    ctx.fillStyle = `hsl(${30 + rnd() * 5},38%,${l}%)`;
    ctx.fillRect((i * w) / 16, 0, w / 16, h);
    ctx.fillStyle = 'rgba(38,26,16,.75)';
    ctx.fillRect((i * w) / 16, 0, 2.2, h);
    ctx.fillRect((i * w) / 16, rnd() * h, w / 16, 1.5);
  }
  speckle(ctx, w, h, 2500, 0.1, rnd, 2);
}

// Two container lengths of side panel: grimy steel with a door-end frame every 6.1 m
function corrugation(ctx, w, h) {
  ctx.fillStyle = '#ececea';
  ctx.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 16) {
    ctx.fillStyle = 'rgba(0,0,0,.26)';
    ctx.fillRect(x, 0, 5, h);
    ctx.fillStyle = 'rgba(255,255,255,.5)';
    ctx.fillRect(x + 6, 0, 4, h);
  }
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, 'rgba(0,0,0,.05)');
  g.addColorStop(1, 'rgba(40,26,16,.24)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

function railing(ctx, w, h) {
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, 5, h);
  ctx.fillRect(0, 0, w, 7);
  ctx.fillRect(0, h * 0.36, w, 4);
  ctx.fillRect(0, h * 0.68, w, 4);
}

function netting(ctx, w, h) {
  ctx.fillStyle = '#fff';
  speckle(ctx, w, h, 5000, 0.5, lcg(3), 5);
}

const sets = new Map();

export function shipMaterials(dark) {
  if (sets.has(dark)) return sets.get(dark);
  const std = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, ...o });
  const hullMap = canvasTexture(1024, 256, plating, { metresX: 48, metresY: 12 });
  const rail = canvasTexture(64, 64, railing, { metresX: 1, metresY: 1 });
  const deckMap = canvasTexture(512, 512, deckPaint, { metresX: 16, metresY: 16 });
  const m = {
    hull: std({ map: hullMap, bumpMap: hullMap, bumpScale: 0.6, roughness: 0.5, metalness: 0.05, side: THREE.DoubleSide }),
    gloss: std({ roughness: 0.16, metalness: 0, side: THREE.DoubleSide }),
    paint: std({ roughness: 0.52, metalness: 0.02 }),
    metal: std({ roughness: 0.3, metalness: 0.85 }),
    deck: std({ map: deckMap, roughness: 0.85, side: THREE.DoubleSide }),
    teak: std({ map: canvasTexture(512, 512, teak, { metresX: 1.6, metresY: 4 }), roughness: 0.75, side: THREE.DoubleSide }),
    box: std({ map: canvasTexture(256, 64, corrugation, { metresX: 4.4, metresY: 2.6 }), roughness: 0.6, metalness: 0.05 }),
    net: std({ map: canvasTexture(256, 256, netting, { metresX: 2, metresY: 2 }), roughness: 1 }),
    cloth: std({ roughness: 0.85, side: THREE.DoubleSide }),
    glass: std({ color: 0x1a262e, roughness: 0.06, metalness: 0.55, envMapIntensity: 1.5 }),
    glow: dark
      ? std({ color: 0x3a2c18, roughness: 0.3, emissive: 0xffc879, emissiveIntensity: 0.95 })
      : std({ color: 0x1f2c34, roughness: 0.08, metalness: 0.5, envMapIntensity: 1.5 }),
    rail: new THREE.MeshStandardMaterial({ vertexColors: true, map: rail, transparent: true, depthWrite: false, side: THREE.DoubleSide, roughness: 0.6 }),
    lamp: new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: !dark }),
    radar: new THREE.MeshStandardMaterial({ color: 0xeef1f3, roughness: 0.4 }),
  };
  Object.values(m).forEach((x) => { x.userData.shared = true; });
  sets.set(dark, m);
  return m;
}
