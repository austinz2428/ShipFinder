import * as THREE from 'three';

// ============================================================================
// PROCEDURAL PBR TEXTURE CACHE (Zero external assets, instant ship switching)
// ============================================================================
const textureCache = new Map();

function makeCanvasTexture(key, width, height, drawFn, { repeatX = 1, repeatY = 1, srgb = true } = {}) {
  const cacheKey = `${key}_${width}_${height}_${repeatX}_${repeatY}_${srgb ? 's' : 'l'}`;
  if (textureCache.has(cacheKey)) return textureCache.get(cacheKey);

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  drawFn(ctx, width, height);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 4;
  if (srgb) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.userData.shared = true;
  textureCache.set(cacheKey, tex);
  return tex;
}

function getHullTextures(hexColor, { weathering = 0.25, repeatX = 3, portholes = false } = {}) {
  const colorStr = `#${hexColor.toString(16).padStart(6, '0')}`;
  const map = makeCanvasTexture(`hull_map_${colorStr}_${weathering}_${portholes}`, 512, 256, (ctx, w, h) => {
    ctx.fillStyle = colorStr;
    ctx.fillRect(0, 0, w, h);

    // Subtle salt-spray, upper sheen & waterline grime gradient
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, 'rgba(255,255,255,0.09)');
    grad.addColorStop(0.22, 'rgba(255,255,255,0.02)');
    grad.addColorStop(0.62, 'rgba(0,0,0,0.0)');
    grad.addColorStop(0.88, `rgba(18,22,26,${weathering * 0.85})`);
    grad.addColorStop(1, `rgba(12,14,18,${weathering * 1.25})`);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle steel plate tonal variation (authentic welded hull oil-canning)
    for (let py = 0; py < h; py += 42) {
      for (let px = 0; px < w; px += 64) {
        const hash = ((px * 19 + py * 37) % 17) - 8;
        ctx.fillStyle = hash > 0
          ? `rgba(255,255,255,${hash * 0.004})`
          : `rgba(0,0,0,${-hash * 0.005})`;
        ctx.fillRect(px, py, 64, 42);
      }
    }

    // Welded steel plate seams with crisp highlight lip
    for (let y = 32; y < h; y += 42) {
      ctx.strokeStyle = 'rgba(0,0,0,0.22)';
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.07)';
      ctx.lineWidth = 1.0;
      ctx.beginPath(); ctx.moveTo(0, y + 1.4); ctx.lineTo(w, y + 1.4); ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(0,0,0,0.14)';
    ctx.lineWidth = 1.1;
    for (let x = 0; x < w; x += 64) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }

    // Subtle vertical rust/drainage streaks near scuppers + waterline algae haze
    if (weathering > 0.12) {
      for (let i = 0; i < 24; i++) {
        const sx = ((i * 73) % w) + 8;
        const sh = 42 + ((i * 37) % 110);
        const sGrad = ctx.createLinearGradient(0, 8, 0, 8 + sh);
        sGrad.addColorStop(0, `rgba(98,44,18,${weathering * 0.52})`);
        sGrad.addColorStop(0.55, `rgba(82,36,16,${weathering * 0.24})`);
        sGrad.addColorStop(1, 'rgba(92,42,18,0)');
        ctx.fillStyle = sGrad;
        ctx.fillRect(sx, 8, 2 + (i % 3), sh);
      }
      // Subtle salt-crust scuffing near lower hull edge
      for (let i = 0; i < 36; i++) {
        const lx = (i * 59) % w;
        ctx.fillStyle = `rgba(210,220,225,${weathering * 0.14})`;
        ctx.fillRect(lx, h - 18 - (i % 10), 14 + (i % 18), 3);
      }
    }

    // Plimsoll load-line / subtle draft scale markings on commercial hulls
    if (weathering > 0.18 && !portholes) {
      ctx.fillStyle = 'rgba(248,250,252,0.42)';
      for (let m = 0; m < 6; m++) {
        const my = h - 18 - m * 13;
        ctx.fillRect(14, my, m % 2 === 0 ? 11 : 7, 2.2);
      }
    }

    // Hull glazing / portholes (optional for yachts & deckhouses)
    if (portholes) {
      for (let x = 44; x < w; x += 96) {
        ctx.fillStyle = '#0c1622';
        ctx.beginPath();
        ctx.roundRect(x, h * 0.28, 38, 18, 5);
        ctx.fill();
        ctx.fillStyle = 'rgba(125,211,252,0.22)';
        ctx.fillRect(x + 3, h * 0.28 + 2, 16, 6);
        ctx.strokeStyle = 'rgba(255,255,255,0.34)';
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
    }
  }, { repeatX, repeatY: 1, srgb: true });

  const bumpMap = makeCanvasTexture(`hull_bump_${repeatX}`, 256, 128, (ctx, w, h) => {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#555555';
    ctx.lineWidth = 1.5;
    for (let y = 16; y < h; y += 21) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    for (let x = 0; x < w; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
  }, { repeatX, repeatY: 1, srgb: false });

  return { map, bumpMap };
}

function getContainerTextures(hexColor) {
  const colorStr = `#${hexColor.toString(16).padStart(6, '0')}`;
  const map = makeCanvasTexture(`cnt_map_${colorStr}`, 256, 128, (ctx, w, h) => {
    ctx.fillStyle = colorStr;
    ctx.fillRect(0, 0, w, h);

    // Corrugated steel vertical rib shading
    for (let x = 0; x < w; x += 8) {
      ctx.fillStyle = x % 16 === 0 ? 'rgba(0,0,0,0.2)' : 'rgba(255,255,255,0.1)';
      ctx.fillRect(x, 6, 4, h - 12);
    }

    // Bottom weathering grime gradient
    const grime = ctx.createLinearGradient(0, h * 0.65, 0, h);
    grime.addColorStop(0, 'rgba(0,0,0,0)');
    grime.addColorStop(1, 'rgba(15,23,42,0.24)');
    ctx.fillStyle = grime;
    ctx.fillRect(0, h * 0.65, w, h * 0.35);

    // Perimeter frame & ISO corner twist-lock castings
    ctx.strokeStyle = 'rgba(0,0,0,0.34)';
    ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, w - 6, h - 6);
    [[0, 0], [w - 14, 0], [0, h - 14], [w - 14, h - 14]].forEach(([cx, cy]) => {
      ctx.fillStyle = 'rgba(255,255,255,0.24)';
      ctx.fillRect(cx, cy, 14, 14);
      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      ctx.fillRect(cx + 4, cy + 4, 6, 6);
    });

    // Subtle shipping line stripe + unit ID stencil
    ctx.fillStyle = 'rgba(255,255,255,0.28)';
    ctx.fillRect(28, h * 0.41, w * 0.48, 16);
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    ctx.fillRect(w - 58, 16, 36, 6);
    ctx.fillRect(w - 58, 25, 22, 4);
  }, { srgb: true });

  const bumpMap = makeCanvasTexture('cnt_bump', 256, 64, (ctx, w, h) => {
    ctx.fillStyle = '#686868';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#d4d4d4';
    for (let x = 4; x < w; x += 8) {
      ctx.fillRect(x, 4, 4, h - 8);
    }
  }, { srgb: false });

  return { map, bumpMap };
}

function getReeferContainerTexture() {
  return makeCanvasTexture('cnt_reefer', 256, 128, (ctx, w, h) => {
    ctx.fillStyle = '#eef2f6';
    ctx.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 12) {
      ctx.fillStyle = x % 24 === 0 ? 'rgba(15,23,42,0.06)' : 'rgba(255,255,255,0.4)';
      ctx.fillRect(x, 6, 6, h - 12);
    }
    ctx.strokeStyle = 'rgba(51,65,85,0.32)';
    ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, w - 6, h - 6);
    // Blue temperature stripe & refrigeration vent louver
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(20, 18, 56, 10);
    ctx.fillStyle = '#334155';
    ctx.fillRect(w - 42, 22, 24, 52);
    ctx.fillStyle = '#64748b';
    for (let y = 26; y < 70; y += 8) ctx.fillRect(w - 39, y, 18, 4);
  }, { srgb: true });
}

function getSolarPanelTexture() {
  return makeCanvasTexture('solar_panel', 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#0a254d';
    ctx.fillRect(0, 0, w, h);
    // Aluminum frame
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 8;
    ctx.strokeRect(4, 4, w - 8, h - 8);
    // Crisp monocrystalline cells & silver busbars
    const cells = 6;
    const step = (w - 16) / cells;
    ctx.strokeStyle = 'rgba(186,230,253,0.42)';
    ctx.lineWidth = 2;
    for (let i = 1; i < cells; i++) {
      const p = 8 + i * step;
      ctx.beginPath(); ctx.moveTo(p, 8); ctx.lineTo(p, h - 8); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(8, p); ctx.lineTo(w - 8, p); ctx.stroke();
    }
    // Subtle diagonal glass specular glare
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, 'rgba(125,211,252,0.18)');
    g.addColorStop(0.5, 'rgba(255,255,255,0.0)');
    g.addColorStop(1, 'rgba(125,211,252,0.1)');
    ctx.fillStyle = g;
    ctx.fillRect(8, 8, w - 16, h - 16);
  }, { srgb: true });
}

function getTeakDeckTexture(repeatX = 2, repeatY = 6) {
  return makeCanvasTexture('teak_deck', 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#a87038';
    ctx.fillRect(0, 0, w, h);
    const plankW = 16;
    for (let x = 0; x < w; x += plankW) {
      const shade = ((x * 13) % 24) - 12;
      const r = Math.min(255, Math.max(0, 184 + shade));
      const g = Math.min(255, Math.max(0, 126 + Math.round(shade * 0.8)));
      const b = Math.min(255, Math.max(0, 66 + Math.round(shade * 0.5)));
      ctx.fillStyle = `rgb(${r},${g},${b})`;
      ctx.fillRect(x + 1, 0, plankW - 2, h);

      // Dark caulking seam
      ctx.fillStyle = '#2d1c0e';
      ctx.fillRect(x, 0, 2, h);

      // Butt joint across plank
      const jointY = ((x * 37) % h);
      ctx.fillRect(x, jointY, plankW, 1.5);
    }
  }, { repeatX, repeatY, srgb: true });
}

function getWorkDeckTexture(hexColor = 0x333c4a, repeatX = 2, repeatY = 5) {
  const colorStr = `#${hexColor.toString(16).padStart(6, '0')}`;
  return makeCanvasTexture(`workdeck_${colorStr}`, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = colorStr;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(0,0,0,0.09)';
    for (let y = 8; y < h; y += 16) {
      for (let x = 8; x < w; x += 16) {
        ctx.fillRect(x, y, 3, 2);
      }
    }
  }, { repeatX, repeatY, srgb: true });
}

function getAccomTexture(rows = 3, cols = 6, baseHex = 0xf4f6f9) {
  const colorStr = `#${baseHex.toString(16).padStart(6, '0')}`;
  return makeCanvasTexture(`accom_${colorStr}_${rows}x${cols}`, 256, 128, (ctx, w, h) => {
    ctx.fillStyle = colorStr;
    ctx.fillRect(0, 0, w, h);

    // Subtle deck tier shadow seams
    const rowH = h / rows;
    for (let r = 0; r < rows; r++) {
      ctx.fillStyle = 'rgba(15,23,42,0.08)';
      ctx.fillRect(0, r * rowH, w, 4);

      const colW = w / cols;
      for (let c = 0; c < cols; c++) {
        const wx = c * colW + colW * 0.24;
        const wy = r * rowH + rowH * 0.34;
        const ww = colW * 0.52;
        const wh = rowH * 0.34;
        // Occasional warmly lit cabin window
        const lit = ((r * 7 + c * 11) % 5 === 0);
        ctx.fillStyle = lit ? '#fde68a' : '#162235';
        ctx.fillRect(wx, wy, ww, wh);
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 1.4;
        ctx.strokeRect(wx, wy, ww, wh);
      }
    }
  }, { srgb: true });
}

function getBridgeGlassTexture(panes = 7) {
  return makeCanvasTexture(`bridge_glass_${panes}`, 256, 64, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#22416b');
    g.addColorStop(0.45, '#0b1628');
    g.addColorStop(0.86, '#060c16');
    g.addColorStop(1, '#1e293b');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Subtle warm interior chart-table instrument glow along lower sill
    ctx.fillStyle = 'rgba(251,191,36,0.16)';
    ctx.fillRect(0, h * 0.72, w, h * 0.16);

    // Specular sky reflection band
    ctx.fillStyle = 'rgba(186,230,253,0.2)';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(w, 0);
    ctx.lineTo(w, h * 0.34);
    ctx.lineTo(0, h * 0.18);
    ctx.closePath();
    ctx.fill();

    // Window mullions + crisp dark windshield wipers
    const step = w / panes;
    for (let i = 0; i < panes; i++) {
      const cx = i * step + step * 0.5;
      if (i % 2 === 0) {
        ctx.strokeStyle = 'rgba(15,23,42,0.75)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx, 2);
        ctx.lineTo(cx - 4, h * 0.56);
        ctx.stroke();
      }
      if (i > 0) {
        ctx.fillStyle = '#d8e0eb';
        ctx.fillRect(i * step - 2.2, 0, 4.4, h);
      }
    }
  }, { srgb: true });
}

// ============================================================================
// NAVAL ARCHITECTURE LOFTED HULL & DETAIL HELPERS
// ============================================================================

/**
 * Legacy helper retained for compatibility.
 */
export function createTaperedBowGeometry(widthHalf, yBottom, yTop, zBack, zFront, yTopFront = yTop) {
  return createLoftedHullGeometry(
    [
      { z: zBack, wb: widthHalf * 0.9, wm: widthHalf, wt: widthHalf, yb: yBottom, yt: yTop },
      { z: zBack + (zFront - zBack) * 0.55, wb: widthHalf * 0.45, wm: widthHalf * 0.62, wt: widthHalf * 0.72, yb: yBottom, yt: (yTop + yTopFront) * 0.5 },
      { z: zFront, wb: 0.02, wm: 0.03, wt: 0.04, yb: yBottom, yt: yTopFront },
    ]
  );
}

/**
 * Generates a smooth, curved 3D lofted hull mesh from longitudinal cross-section stations.
 * Each station: { z, wb (bottom half-width), wm (mid half-width), wt (deck half-width), yb, yt }.
 * Stations ordered from aft (largest z) to bow (smallest z) or vice versa.
 */
export function createLoftedHullGeometry(rawStations, { capDeck = true, capBottom = true } = {}) {
  const stations = [...rawStations].sort((a, b) => b.z - a.z);
  const n = stations.length;
  const totalLen = Math.max(1e-4, Math.abs(stations[0].z - stations[n - 1].z));

  const positions = [];
  const uvs = [];
  const indices = [];

  const pushVert = (x, y, z, u, v) => {
    positions.push(x, y, z);
    uvs.push(u, v);
    return (positions.length / 3) - 1;
  };

  // Ring profile per station: 0=stbd-top, 1=stbd-mid, 2=stbd-bot, 3=port-bot, 4=port-mid, 5=port-top
  const rings = stations.map((s) => {
    const u = Math.abs(stations[0].z - s.z) / totalLen;
    const ym = s.ym !== undefined ? s.ym : s.yb + (s.yt - s.yb) * 0.48;
    const wb = Math.max(0.015, s.wb);
    const wm = Math.max(0.015, s.wm !== undefined ? s.wm : (s.wb + s.wt) * 0.52);
    const wt = Math.max(0.02, s.wt);
    return [
      pushVert(wt, s.yt, s.z, u, 0.0),
      pushVert(wm, ym, s.z, u, 0.5),
      pushVert(wb, s.yb, s.z, u, 1.0),
      pushVert(-wb, s.yb, s.z, u, 1.0),
      pushVert(-wm, ym, s.z, u, 0.5),
      pushVert(-wt, s.yt, s.z, u, 0.0),
    ];
  });

  const addQuad = (a, b, c, d) => {
    indices.push(a, b, c, a, c, d);
  };

  for (let i = 0; i < n - 1; i++) {
    const r0 = rings[i];
    const r1 = rings[i + 1];
    // Starboard upper & lower sides (normal +X)
    addQuad(r0[0], r0[1], r1[1], r1[0]);
    addQuad(r0[1], r0[2], r1[2], r1[1]);
    // Port upper & lower sides (normal -X)
    addQuad(r0[5], r1[5], r1[4], r0[4]);
    addQuad(r0[4], r1[4], r1[3], r0[3]);
    // Deck cap (normal +Y)
    if (capDeck) {
      addQuad(r0[5], r0[0], r1[0], r1[5]);
    }
    // Keel bottom cap (normal -Y)
    if (capBottom) {
      addQuad(r0[2], r0[3], r1[3], r1[2]);
    }
  }

  // Stern transom cap (normal +Z)
  const aft = rings[0];
  addQuad(aft[0], aft[5], aft[4], aft[1]);
  addQuad(aft[1], aft[4], aft[3], aft[2]);

  // Bow stem cap (normal -Z)
  const bow = rings[n - 1];
  addQuad(bow[5], bow[0], bow[1], bow[4]);
  addQuad(bow[4], bow[1], bow[2], bow[3]);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function addMesh(parent, geo, mat, x = 0, y = 0, z = 0, { rx = 0, ry = 0, rz = 0, cast = true, receive = true } = {}) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  if (rx || ry || rz) m.rotation.set(rx, ry, rz);
  m.castShadow = cast;
  m.receiveShadow = receive;
  parent.add(m);
  return m;
}

function addRailings(group, points, height = 0.24, mat, stanchionStep = 1.2) {
  if (!points || points.length < 2) return;
  const railRadius = 0.016;
  for (let i = 0; i < points.length - 1; i++) {
    const a = new THREE.Vector3(...points[i]);
    const b = new THREE.Vector3(...points[i + 1]);
    const dist = a.distanceTo(b);
    if (dist < 0.05) continue;

    const mid = a.clone().add(b).multiplyScalar(0.5);
    const dir = b.clone().sub(a).normalize();
    const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);

    [height, height * 0.52].forEach((h) => {
      const rail = new THREE.Mesh(new THREE.CylinderGeometry(railRadius, railRadius, dist, 6), mat);
      rail.position.set(mid.x, mid.y + h, mid.z);
      rail.quaternion.copy(quat);
      group.add(rail);
    });

    const steps = Math.max(1, Math.round(dist / stanchionStep));
    for (let s = 0; s <= steps; s++) {
      if (i > 0 && s === 0) continue;
      const p = a.clone().lerp(b, s / steps);
      addMesh(group, new THREE.CylinderGeometry(railRadius * 0.9, railRadius * 0.9, height, 6), mat, p.x, p.y + height / 2, p.z, { cast: false });
    }
  }
}

function addBulbousBow(group, zBow, yCenter, width, height, length, mat) {
  const geo = new THREE.SphereGeometry(1, 18, 12);
  geo.scale(width, height, length);
  addMesh(group, geo, mat, 0, yCenter, zBow, { receive: true });
}

function addBowerAnchors(group, xOffset, y, z, mat) {
  [-1, 1].forEach((side) => {
    const x = side * xOffset;
    // Recessed hawsepipe collar
    addMesh(group, new THREE.TorusGeometry(0.11, 0.03, 6, 12), mat, x, y + 0.15, z, { ry: side * Math.PI * 0.42, cast: false });
    // Anchor shank
    addMesh(group, new THREE.BoxGeometry(0.06, 0.34, 0.06), mat, x + side * 0.04, y - 0.05, z, { rz: side * 0.12 });
    // Anchor fluke crown
    addMesh(group, new THREE.BoxGeometry(0.06, 0.12, 0.28), mat, x + side * 0.05, y - 0.22, z, { rx: 0.2 });
  });
}

function addBollards(group, coords, mat) {
  coords.forEach(([x, y, z]) => {
    addMesh(group, new THREE.BoxGeometry(0.28, 0.05, 0.14), mat, x, y + 0.025, z, { cast: false });
    [-0.07, 0.07].forEach((dx) => {
      addMesh(group, new THREE.CylinderGeometry(0.036, 0.042, 0.14, 8), mat, x + dx, y + 0.11, z, { cast: false });
    });
  });
}

function addNavLights(group, portPos, stbdPos, mastPos, sternPos) {
  const HOUSING = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.6 });
  const addLamp = (pos, colorHex) => {
    if (!pos) return;
    addMesh(group, new THREE.BoxGeometry(0.12, 0.14, 0.12), HOUSING, pos[0], pos[1], pos[2], { cast: false, receive: false });
    addMesh(
      group,
      new THREE.SphereGeometry(0.065, 8, 8),
      new THREE.MeshBasicMaterial({ color: colorHex }),
      pos[0], pos[1], pos[2],
      { cast: false, receive: false }
    );
  };
  addLamp(portPos, 0xff2b2b);
  addLamp(stbdPos, 0x22e564);
  addLamp(mastPos, 0xfff8dc);
  addLamp(sternPos, 0xffffff);
}

function addRotatingRadar(group, x, y, z, width, mat, spinSpeed = 2.6) {
  addMesh(group, new THREE.CylinderGeometry(0.07, 0.11, 0.26, 10), mat, x, y, z);
  const scanner = new THREE.Group();
  scanner.position.set(x, y + 0.17, z);
  scanner.userData.spinSpeed = spinSpeed;
  addMesh(scanner, new THREE.BoxGeometry(width, 0.08, 0.12), mat, 0, 0, 0);
  addMesh(scanner, new THREE.BoxGeometry(width * 0.22, 0.1, 0.16), new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 }), 0, 0.01, 0);
  group.add(scanner);
  return scanner;
}

function addSatcomDome(group, x, y, z, radius = 0.22) {
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.2 });
  const baseMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5 });
  addMesh(group, new THREE.CylinderGeometry(radius * 0.45, radius * 0.6, radius * 0.6, 10), baseMat, x, y, z);
  addMesh(group, new THREE.SphereGeometry(radius, 14, 12), whiteMat, x, y + radius * 0.9, z);
}

function addEnclosedLifeboat(group, x, y, z, side = 1, scale = 1.0) {
  const boatMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.28, metalness: 0.05 });
  const canopyMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.2 });
  const davitMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.4, metalness: 0.4 });

  const boatGroup = new THREE.Group();
  boatGroup.position.set(x, y, z);
  boatGroup.scale.setScalar(scale);

  // Tapered hull capsule
  const hull = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 0.85, 8, 12), boatMat);
  hull.rotation.x = Math.PI / 2;
  hull.castShadow = true;
  boatGroup.add(hull);
  addMesh(boatGroup, new THREE.BoxGeometry(0.32, 0.1, 0.55), canopyMat, 0, 0.2, 0);

  // Steel cradle davit arms
  [-0.45, 0.45].forEach((dz) => {
    addMesh(boatGroup, new THREE.BoxGeometry(0.45, 0.07, 0.08), davitMat, -side * 0.18, -0.05, dz);
    addMesh(boatGroup, new THREE.BoxGeometry(0.08, 0.55, 0.08), davitMat, -side * 0.36, -0.25, dz);
  });

  group.add(boatGroup);
}

function addTireFenders(group, sideX, zList, y, mat) {
  const geo = new THREE.TorusGeometry(0.22, 0.085, 8, 14);
  zList.forEach((z) => {
    addMesh(group, geo, mat, sideX, y, z, { ry: Math.PI / 2, cast: false });
  });
}

/**
 * Builds a coaxially aligned, streamlined oval marine funnel seated at baseY.
 * All trim bands, caps, and exhaust flues share one raked group so nothing floats or drifts off-axis.
 */
function addFunnelAssembly(
  group,
  {
    x = 0,
    baseY = 0,
    z = 0,
    bottomRadius = 0.56,
    topRadius = 0.44,
    height = 1.9,
    bodyMat,
    stripeMat = null,
    capMat,
    exhaustMat,
    pipes = 2,
    rake = 0.09,
    scaleZ = 1.35,
  }
) {
  const fg = new THREE.Group();
  fg.position.set(x, baseY, z);
  fg.rotation.x = rake;

  // Main streamlined funnel casing (elongated front-to-back)
  const bodyGeo = new THREE.CylinderGeometry(topRadius, bottomRadius, height, 20);
  bodyGeo.scale(1, 1, scaleZ);
  addMesh(fg, bodyGeo, bodyMat, 0, height / 2, 0);

  // Optional company livery band hugging exact taper slope
  if (stripeMat) {
    const bandBotY = height * 0.46;
    const bandTopY = height * 0.68;
    const rAt = (t) => bottomRadius + (topRadius - bottomRadius) * t;
    const bandGeo = new THREE.CylinderGeometry(rAt(0.68) * 1.015, rAt(0.46) * 1.015, bandTopY - bandBotY, 20);
    bandGeo.scale(1, 1, scaleZ);
    addMesh(fg, bandGeo, stripeMat, 0, (bandBotY + bandTopY) / 2, 0, { cast: false });
  }

  // Flush dark soot cap seamlessly seated atop the funnel body
  const capH = height * 0.17;
  const capTopR = Math.max(0.08, topRadius - (bottomRadius - topRadius) * 0.17);
  const capGeo = new THREE.CylinderGeometry(capTopR, topRadius, capH, 20);
  capGeo.scale(1, 1, scaleZ);
  addMesh(fg, capGeo, capMat, 0, height + capH / 2 - 0.01, 0);

  // Recessed inner soot plate
  const flueDeckGeo = new THREE.CylinderGeometry(capTopR * 0.86, capTopR * 0.86, 0.04, 18);
  flueDeckGeo.scale(1, 1, scaleZ);
  addMesh(fg, flueDeckGeo, exhaustMat, 0, height + capH - 0.02, 0, { cast: false });

  // Coaxial steel exhaust pipes rising cleanly out of the funnel top
  const pipeR = Math.max(0.055, capTopR * 0.22);
  const pipeH = Math.max(0.22, height * 0.16);
  const offsets = pipes === 1 ? [0] : [-capTopR * 0.34, capTopR * 0.34];
  offsets.forEach((px) => {
    addMesh(fg, new THREE.CylinderGeometry(pipeR, pipeR * 1.05, pipeH, 10), exhaustMat, px, height + capH + pipeH / 2 - 0.05, 0);
  });

  group.add(fg);
  return fg;
}

function addCasingDetails(group, width, height, depth, x, y, z, louverMat, trimMat) {
  // Coping edge trim around top of machinery casing
  addMesh(group, new THREE.BoxGeometry(width + 0.08, 0.07, depth + 0.08), trimMat, x, y + height / 2 + 0.02, z);

  // Port & starboard engine-room intake louver grilles
  const sideW = depth * 0.56;
  const sideH = height * 0.42;
  const louverY = y + height * 0.08;
  [-1, 1].forEach((side) => {
    addMesh(group, new THREE.BoxGeometry(0.05, sideH, sideW), louverMat, x + side * (width / 2 + 0.01), louverY, z, { cast: false });
    for (let i = -1; i <= 1; i++) {
      addMesh(group, new THREE.BoxGeometry(0.06, 0.04, sideW * 0.9), trimMat, x + side * (width / 2 + 0.02), louverY + i * (sideH * 0.28), z, { cast: false });
    }
  });

  // Aft casing ventilation grille & recessed service door
  const aftW = width * 0.58;
  const aftH = height * 0.28;
  addMesh(group, new THREE.BoxGeometry(aftW, aftH, 0.05), louverMat, x, y + height * 0.14, z + depth / 2 + 0.01, { cast: false });
  addMesh(group, new THREE.BoxGeometry(Math.min(0.46, width * 0.24), Math.min(0.74, height * 0.36), 0.05), trimMat, x, y - height * 0.26, z + depth / 2 + 0.01, { cast: false });
}

function addSternLightPole(group, x, deckY, topY, z, mat) {
  const h = Math.max(0.18, topY - deckY);
  addMesh(group, new THREE.CylinderGeometry(0.026, 0.036, h, 8), mat, x, deckY + h / 2, z, { cast: false });
}

// --- Shared high-detail nautical fitting cache & helpers ---
const _sharedMats = {};
function sharedMat(key, factory) {
  if (!_sharedMats[key]) {
    const mat = factory();
    mat.userData.shared = true;
    _sharedMats[key] = mat;
  }
  return _sharedMats[key];
}

function addLiferaftCanister(group, x, y, z, rotY = 0) {
  const whiteMat = sharedMat('raft_white', () => new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25 }));
  const strapMat = sharedMat('raft_strap', () => new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.55, metalness: 0.5 }));
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = rotY;
  addMesh(g, new THREE.BoxGeometry(0.32, 0.08, 0.56), strapMat, 0, 0.04, 0, { cast: false });
  const drum = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.34, 6, 10), whiteMat);
  drum.rotation.x = Math.PI / 2;
  drum.position.set(0, 0.21, 0);
  drum.castShadow = true;
  g.add(drum);
  [-0.14, 0.14].forEach((sz) => {
    addMesh(g, new THREE.TorusGeometry(0.145, 0.015, 6, 10), strapMat, 0, 0.21, sz, { cast: false });
  });
  group.add(g);
}

function addLifeRing(group, x, y, z, rotY = 0) {
  const orangeMat = sharedMat('ring_orange', () => new THREE.MeshStandardMaterial({ color: 0xff4d15, roughness: 0.35 }));
  const whiteMat = sharedMat('ring_white', () => new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 }));
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = rotY;
  addMesh(g, new THREE.TorusGeometry(0.14, 0.04, 8, 14), orangeMat, 0, 0, 0, { cast: false });
  [0, Math.PI / 2, Math.PI, Math.PI * 1.5].forEach((a) => {
    addMesh(g, new THREE.BoxGeometry(0.055, 0.085, 0.09), whiteMat, Math.cos(a) * 0.14, Math.sin(a) * 0.14, 0, { rz: a, cast: false });
  });
  group.add(g);
}

function addExteriorStaircase(group, x, y1, z1, y2, z2, stepMat, railMat) {
  const dy = y2 - y1;
  const dz = z2 - z1;
  const len = Math.hypot(dy, dz);
  if (len < 0.2) return;
  const midY = (y1 + y2) / 2;
  const midZ = (z1 + z2) / 2;
  const angle = Math.atan2(dy, dz);
  const g = new THREE.Group();
  g.position.set(x, midY, midZ);
  g.rotation.x = -angle;
  addMesh(g, new THREE.BoxGeometry(0.24, 0.045, len), stepMat, 0, 0, 0, { cast: false });
  [-0.12, 0.12].forEach((sx) => {
    addMesh(g, new THREE.BoxGeometry(0.025, 0.03, len), railMat, sx, 0.24, 0, { cast: false });
    addMesh(g, new THREE.BoxGeometry(0.025, 0.24, 0.025), railMat, sx, 0.12, -len * 0.42, { cast: false });
    addMesh(g, new THREE.BoxGeometry(0.025, 0.24, 0.025), railMat, sx, 0.12, len * 0.42, { cast: false });
  });
  group.add(g);
}

function addMooringWinch(group, x, y, z, steelMat, ropeMat) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  addMesh(g, new THREE.BoxGeometry(0.76, 0.12, 0.52), steelMat, 0, 0.06, 0, { cast: false });
  [-0.24, 0.24].forEach((dx) => {
    addMesh(g, new THREE.CylinderGeometry(0.14, 0.14, 0.24, 12), ropeMat, dx, 0.24, 0, { rz: Math.PI / 2, cast: false });
    addMesh(g, new THREE.CylinderGeometry(0.19, 0.19, 0.04, 12), steelMat, dx - 0.13, 0.24, 0, { rz: Math.PI / 2, cast: false });
    addMesh(g, new THREE.CylinderGeometry(0.19, 0.19, 0.04, 12), steelMat, dx + 0.13, 0.24, 0, { rz: Math.PI / 2, cast: false });
  });
  addMesh(g, new THREE.BoxGeometry(0.18, 0.28, 0.34), steelMat, 0, 0.24, 0, { cast: false });
  group.add(g);
}

function addDeckDoor(group, x, y, z, rotY = 0, frameMat, doorMat) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = rotY;
  addMesh(g, new THREE.BoxGeometry(0.32, 0.56, 0.05), frameMat, 0, 0, 0, { cast: false });
  addMesh(g, new THREE.BoxGeometry(0.24, 0.48, 0.06), doorMat, 0, 0, 0.01, { cast: false });
  addMesh(g, new THREE.CylinderGeometry(0.045, 0.045, 0.07, 8), sharedMat('door_port', () => new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.15, metalness: 0.8 })), 0, 0.11, 0.02, { rx: Math.PI / 2, cast: false });
  group.add(g);
}

function addDeckVentCowl(group, x, y, z, rotY = 0, mat) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = rotY;
  addMesh(g, new THREE.CylinderGeometry(0.08, 0.09, 0.34, 8), mat, 0, 0.17, 0, { cast: false });
  addMesh(g, new THREE.SphereGeometry(0.11, 10, 8), mat, 0, 0.35, 0.02, { cast: false });
  addMesh(g, new THREE.CylinderGeometry(0.1, 0.08, 0.1, 10), sharedMat('vent_mouth', () => new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.8 })), 0, 0.35, 0.09, { rx: Math.PI / 2, cast: false });
  group.add(g);
}

function addFunnelLadder(group, x, y1, y2, z, mat) {
  const h = Math.max(0.4, y2 - y1);
  const my = (y1 + y2) / 2;
  [-0.1, 0.1].forEach((dx) => {
    addMesh(group, new THREE.CylinderGeometry(0.014, 0.014, h, 5), mat, x + dx, my, z, { cast: false });
  });
  const rungs = Math.max(3, Math.floor(h / 0.24));
  for (let i = 1; i < rungs; i++) {
    addMesh(group, new THREE.BoxGeometry(0.22, 0.02, 0.02), mat, x, y1 + (h * i) / rungs, z, { cast: false });
  }
}

function addWhipAntenna(group, x, y, z, height = 2.0, mat) {
  addMesh(group, new THREE.CylinderGeometry(0.009, 0.024, height, 6), mat, x, y + height / 2, z, { cast: false });
}

function addFloodlightBar(group, x, y, z, yaw = 0, mat) {
  const glowMat = sharedMat('flood_glow', () => new THREE.MeshBasicMaterial({ color: 0xfef9c3 }));
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = yaw;
  addMesh(g, new THREE.BoxGeometry(0.48, 0.08, 0.1), mat, 0, 0, 0, { cast: false });
  [-0.16, 0.16].forEach((dx) => {
    addMesh(g, new THREE.BoxGeometry(0.12, 0.1, 0.12), mat, dx, -0.05, 0.04, { rx: 0.35, cast: false });
    addMesh(g, new THREE.BoxGeometry(0.1, 0.07, 0.02), glowMat, dx, -0.06, 0.1, { rx: 0.35, cast: false });
  });
  group.add(g);
}

function addFiFiMonitor(group, x, y, z, yaw = 0) {
  const redMat = sharedMat('fifi_red', () => new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.3, metalness: 0.25 }));
  const chromeMat = sharedMat('fifi_chrome', () => new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.2, metalness: 0.85 }));
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = yaw;
  addMesh(g, new THREE.CylinderGeometry(0.08, 0.11, 0.28, 10), redMat, 0, 0.14, 0, { cast: false });
  addMesh(g, new THREE.CylinderGeometry(0.05, 0.065, 0.42, 8), redMat, 0, 0.34, -0.14, { rx: Math.PI / 2 - 0.32, cast: false });
  addMesh(g, new THREE.CylinderGeometry(0.038, 0.045, 0.12, 8), chromeMat, 0, 0.41, -0.35, { rx: Math.PI / 2 - 0.32, cast: false });
  group.add(g);
}

function addBridgeWingDetail(group, sideX, y, z, whiteMat, darkMat, railMat) {
  const side = Math.sign(sideX);
  // Pelorus gyro-compass repeater pedestal
  addMesh(group, new THREE.CylinderGeometry(0.06, 0.08, 0.42, 8), whiteMat, sideX, y + 0.21, z - 0.2, { cast: false });
  addMesh(group, new THREE.CylinderGeometry(0.09, 0.09, 0.06, 10), darkMat, sideX, y + 0.44, z - 0.2, { cast: false });
  // Wing searchlight
  addMesh(group, new THREE.CylinderGeometry(0.08, 0.09, 0.2, 10), darkMat, sideX - side * 0.22, y + 0.38, z - 0.42, { rx: Math.PI / 2, cast: false });
  // Orange SOLAS life ring clipped to bridge wing rail
  addLifeRing(group, sideX + side * 0.06, y + 0.22, z + 0.25, Math.PI / 2);
  // Short safety rail around cantilevered wing
  addRailings(group, [[sideX, y, z - 0.56], [sideX, y, z + 0.56]], 0.3, railMat, 0.8);
}

function addCiwsMount(group, x, y, z) {
  const whiteMat = sharedMat('ciws_white', () => new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.28, metalness: 0.12 }));
  const darkMat = sharedMat('ciws_dark', () => new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.6 }));
  const g = new THREE.Group();
  g.position.set(x, y, z);
  addMesh(g, new THREE.CylinderGeometry(0.24, 0.28, 0.22, 12), darkMat, 0, 0.11, 0, { cast: false });
  addMesh(g, new THREE.CapsuleGeometry(0.18, 0.32, 8, 12), whiteMat, 0, 0.44, 0);
  addMesh(g, new THREE.CylinderGeometry(0.036, 0.042, 0.52, 8), darkMat, 0, 0.36, -0.32, { rx: Math.PI / 2 - 0.2 });
  group.add(g);
}

function addDetailedRibTender(group, x, y, z, yaw = 0, scale = 1.0) {
  const hullMat = sharedMat('rib_white', () => new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25 }));
  const tubeMat = sharedMat('rib_tube', () => new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.65 }));
  const seatMat = sharedMat('rib_seat', () => new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.68 }));
  const motorMat = sharedMat('rib_motor', () => new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.55 }));
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = yaw;
  g.scale.setScalar(scale);
  // Inflatable perimeter sponsons
  [-0.22, 0.22].forEach((tx) => {
    const tube = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.85, 6, 10), tubeMat);
    tube.rotation.x = Math.PI / 2;
    tube.position.set(tx, 0.1, 0);
    g.add(tube);
  });
  addMesh(g, new THREE.BoxGeometry(0.4, 0.14, 0.96), hullMat, 0, 0.08, 0.02, { cast: false });
  addMesh(g, new THREE.BoxGeometry(0.24, 0.22, 0.22), hullMat, 0, 0.24, -0.04, { cast: false });
  addMesh(g, new THREE.BoxGeometry(0.26, 0.12, 0.24), seatMat, 0, 0.18, 0.24, { cast: false });
  // Outboard motor
  addMesh(g, new THREE.BoxGeometry(0.14, 0.26, 0.16), motorMat, 0, 0.22, 0.56, { cast: false });
  group.add(g);
}

function addNavalHelicopter(group, x, y, z, yaw = 0) {
  const heliMat = sharedMat('heli_gray', () => new THREE.MeshStandardMaterial({ color: 0x4b5563, roughness: 0.45, metalness: 0.32 }));
  const glassMat = sharedMat('heli_glass', () => new THREE.MeshStandardMaterial({ color: 0x0b1628, roughness: 0.08, metalness: 0.88 }));
  const bladeMat = sharedMat('heli_blade', () => new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.5, metalness: 0.4 }));
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = yaw;
  // Fuselage + cockpit bubble
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 0.92, 8, 12), heliMat);
  body.rotation.x = Math.PI / 2;
  body.position.set(0, 0.42, -0.15);
  body.castShadow = true;
  g.add(body);
  addMesh(g, new THREE.BoxGeometry(0.46, 0.26, 0.36), glassMat, 0, 0.44, -0.68, { rx: 0.22, cast: false });
  // Twin turbine nacelles
  [-0.14, 0.14].forEach((nx) => {
    addMesh(g, new THREE.CylinderGeometry(0.1, 0.1, 0.56, 8), heliMat, nx, 0.68, -0.08, { rx: Math.PI / 2, cast: false });
  });
  // Tail boom, vertical stabilizer & horizontal tailplane
  addMesh(g, new THREE.BoxGeometry(0.14, 0.16, 1.32), heliMat, 0, 0.48, 1.0, { rx: -0.05 });
  addMesh(g, new THREE.BoxGeometry(0.08, 0.52, 0.32), heliMat, 0, 0.72, 1.56, { rx: -0.22 });
  addMesh(g, new THREE.BoxGeometry(0.68, 0.05, 0.18), heliMat, 0, 0.44, 1.48, { cast: false });
  // Tail rotor
  addMesh(g, new THREE.BoxGeometry(0.03, 0.48, 0.06), bladeMat, 0.08, 0.78, 1.62, { rx: 0.5, cast: false });
  // Main rotor mast + 4 folded/ready blades
  addMesh(g, new THREE.CylinderGeometry(0.05, 0.07, 0.26, 8), bladeMat, 0, 0.84, -0.18);
  const rotor = new THREE.Group();
  rotor.position.set(0, 0.96, -0.18);
  rotor.rotation.y = 0.52;
  addMesh(rotor, new THREE.BoxGeometry(2.65, 0.025, 0.11), bladeMat, 0, 0, 0);
  addMesh(rotor, new THREE.BoxGeometry(0.11, 0.025, 2.65), bladeMat, 0, 0, 0);
  g.add(rotor);
  // Landing wheels / sponsons
  [[-0.36, -0.28], [0.36, -0.28], [0, 1.32]].forEach(([wx, wz]) => {
    addMesh(g, new THREE.CylinderGeometry(0.09, 0.09, 0.08, 10), bladeMat, wx, 0.1, wz, { rz: Math.PI / 2, cast: false });
  });
  group.add(g);
}

function getCruiseBalconyTexture(decks = 5, cols = 12, baseHex = 0xf8fafc) {
  const colorStr = `#${baseHex.toString(16).padStart(6, '0')}`;
  return makeCanvasTexture(`cruise_balcony_${colorStr}_${decks}x${cols}`, 512, 256, (ctx, w, h) => {
    ctx.fillStyle = colorStr;
    ctx.fillRect(0, 0, w, h);

    const rowH = h / decks;
    const colW = w / cols;
    for (let r = 0; r < decks; r++) {
      const y0 = r * rowH;
      // Crisp horizontal balcony deck shadow overhang
      ctx.fillStyle = 'rgba(15, 23, 42, 0.22)';
      ctx.fillRect(0, y0, w, rowH * 0.14);

      for (let c = 0; c < cols; c++) {
        const x0 = c * colW;
        // Recessed stateroom sliding glass door
        const lit = ((r * 13 + c * 7) % 4 === 0);
        ctx.fillStyle = lit ? '#fde68a' : '#0f1f36';
        ctx.fillRect(x0 + colW * 0.08, y0 + rowH * 0.18, colW * 0.84, rowH * 0.56);

        // Glass balcony balustrade
        ctx.fillStyle = 'rgba(125, 211, 252, 0.34)';
        ctx.fillRect(x0 + colW * 0.06, y0 + rowH * 0.56, colW * 0.88, rowH * 0.32);

        // Balcony divider wall
        ctx.fillStyle = '#e2e8f0';
        ctx.fillRect(x0, y0 + rowH * 0.14, colW * 0.08, rowH * 0.86);

        // Top handrail
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(x0 + colW * 0.06, y0 + rowH * 0.54, colW * 0.88, 2);
      }

      // Crisp deck fascia lip
      ctx.fillStyle = colorStr;
      ctx.fillRect(0, y0 + rowH * 0.88, w, rowH * 0.12);
    }
  }, { repeatX: 2, repeatY: 1, srgb: true });
}

function getHelipadTexture() {
  return makeCanvasTexture('naval_helipad', 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#323942';
    ctx.fillRect(0, 0, w, h);

    // Subtle non-skid grit speckle & rotor-wash wear ring
    for (let i = 0; i < 650; i++) {
      const px = (i * 83) % w;
      const py = (i * 47) % h;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.045)' : 'rgba(0,0,0,0.08)';
      ctx.fillRect(px, py, 2, 2);
    }
    ctx.strokeStyle = 'rgba(15,23,42,0.28)';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, 54, 0, Math.PI * 2);
    ctx.stroke();

    // Perimeter deck edge markings & landing corner lights
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 6;
    ctx.strokeRect(18, 18, w - 36, h - 36);
    [[26, 26], [w - 26, 26], [26, h - 26], [w - 26, h - 26], [w / 2, 24], [w / 2, h - 24]].forEach(([lx, ly]) => {
      ctx.fillStyle = '#fde047';
      ctx.beginPath(); ctx.arc(lx, ly, 4.5, 0, Math.PI * 2); ctx.fill();
    });

    // Yellow landing circle + white approach lineup stripe
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, 74, 0, Math.PI * 2);
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 8;
    ctx.stroke();
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(w / 2 - 4, 24, 8, 28);

    // Crisp white landing 'H' + tie-down padeyes
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(w / 2 - 32, h / 2 - 44, 15, 88);
    ctx.fillRect(w / 2 + 17, h / 2 - 44, 15, 88);
    ctx.fillRect(w / 2 - 32, h / 2 - 8, 64, 16);
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx.fillStyle = '#64748b';
      ctx.beginPath(); ctx.arc(w / 2 + Math.cos(a) * 90, h / 2 + Math.sin(a) * 90, 3.2, 0, Math.PI * 2); ctx.fill();
    }
  }, { srgb: true });
}

function getSailTexture(isDark = false) {
  return makeCanvasTexture(`modern_sail_${isDark ? 'd' : 'l'}`, 256, 512, (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, isDark ? '#e8edf3' : '#ffffff');
    grad.addColorStop(0.6, isDark ? '#cbd5e1' : '#f1f5f9');
    grad.addColorStop(1, isDark ? '#94a3b8' : '#dde5ee');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Diagonal radial laminate load lines
    ctx.strokeStyle = 'rgba(71, 85, 105, 0.14)';
    ctx.lineWidth = 1.4;
    for (let i = 0; i < 10; i++) {
      ctx.beginPath(); ctx.moveTo(0, h); ctx.lineTo(w, (h * i) / 9); ctx.stroke();
    }

    // Crisp full-length horizontal carbon battens
    for (let i = 1; i <= 5; i++) {
      const y = (h * i) / 6;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(15, 23, 42, 0.65)' : 'rgba(51, 65, 85, 0.35)';
      ctx.fillRect(0, y - 2, w, 4);
    }

    // High-visibility camber draft stripes + modern racing insignia near foot/head
    ctx.fillStyle = 'rgba(255, 77, 21, 0.8)';
    ctx.fillRect(0, h * 0.78, w, h * 0.022);
    ctx.fillRect(w * 0.08, h * 0.36, w * 0.82, h * 0.01);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.65)';
    ctx.fillRect(0, h * 0.815, w, h * 0.014);
    ctx.fillRect(w * 0.16, h * 0.18, w * 0.32, h * 0.014);
  }, { srgb: true });
}

/**
 * Generates a smooth cambered 3D triangular sail (DoubleSide) from tack, clew, and head points.
 */
function createCurvedSailGeometry(tack, clew, head, camber = 0.65, segsU = 8, segsV = 16) {
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let iv = 0; iv <= segsV; iv++) {
    const v = iv / segsV; // 0 = foot, 1 = head
    const luffPt = tack.clone().lerp(head, v);
    const leechPt = clew.clone().lerp(head, v);
    // Realistic roach fullness along mid-sail
    const roach = Math.sin(v * Math.PI) * 0.42;
    leechPt.z += roach;

    for (let iu = 0; iu <= segsU; iu++) {
      const u = iu / segsU; // 0 = luff, 1 = leech
      const pt = luffPt.clone().lerp(leechPt, u);
      const belly = Math.sin(u * Math.PI) * Math.sin(v * Math.PI * 0.92 + 0.08) * camber;
      pt.x += belly;
      positions.push(pt.x, pt.y, pt.z);
      uvs.push(u, 1 - v);
    }
  }

  const row = segsU + 1;
  for (let iv = 0; iv < segsV; iv++) {
    for (let iu = 0; iu < segsU; iu++) {
      const a = iv * row + iu;
      const b = a + 1;
      const c = a + row;
      const d = c + 1;
      indices.push(a, b, d, a, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function addRiggingCable(group, p1, p2, radius, mat) {
  const a = p1 instanceof THREE.Vector3 ? p1 : new THREE.Vector3(...p1);
  const b = p2 instanceof THREE.Vector3 ? p2 : new THREE.Vector3(...p2);
  const dist = a.distanceTo(b);
  if (dist < 0.05) return;
  const mid = a.clone().add(b).multiplyScalar(0.5);
  const dir = b.clone().sub(a).normalize();
  const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, dist, 5), mat);
  mesh.position.copy(mid);
  mesh.quaternion.copy(quat);
  group.add(mesh);
}

// ============================================================================
// VESSEL CATEGORY DETECTION & METADATA
// ============================================================================
export function getShipCategory(type, vessel = null) {
  const t = (type || '').toLowerCase();
  const n = (vessel?.name || '').toLowerCase();
  const combined = `${t} ${n}`;

  if (
    t.includes('military') ||
    t.includes('navy') ||
    t.includes('warship') ||
    t.includes('coast guard') ||
    t.includes('destroyer') ||
    t.includes('frigate') ||
    t.includes('corvette') ||
    t.includes('patrol') ||
    /\b(uss|hms|hmcs|uscg|uscgc|hnlms|fgs|hmas|hnzms)\b/.test(n)
  ) {
    return 'military';
  }
  if (
    t.includes('tanker') ||
    t.includes('crude') ||
    t.includes('oil') ||
    t.includes('chemical') ||
    t.includes('gas') ||
    t.includes('lng') ||
    t.includes('lpg')
  ) {
    return 'tanker';
  }
  if (
    combined.includes('catamaran') ||
    combined.includes('trimaran') ||
    combined.includes('windcat') ||
    combined.includes('fastcat') ||
    combined.includes('seacat') ||
    /\b(s\/c|m\/c|cat)\b/.test(n)
  ) {
    return 'catamaran';
  }
  if (
    t.includes('sail') ||
    combined.includes('sailboat') ||
    combined.includes('schooner') ||
    combined.includes('ketch') ||
    combined.includes('sloop') ||
    /\b(s\/v|sv)\b/.test(n)
  ) {
    return 'sailboat';
  }
  if (
    t.includes('passenger') ||
    t.includes('cruise') ||
    t.includes('ferry') ||
    combined.includes('liner') ||
    combined.includes('ro-pax') ||
    combined.includes('ropax')
  ) {
    return 'passenger';
  }
  if (
    t.includes('pleasure') ||
    t.includes('yacht')
  ) {
    return 'pleasure';
  }
  if (
    t.includes('tug') ||
    t.includes('tow') ||
    t.includes('pilot') ||
    t.includes('dredg') ||
    t.includes('special') ||
    t.includes('work') ||
    t.includes('supply') ||
    t.includes('barge')
  ) {
    return 'tug';
  }
  if (t.includes('fish') || t.includes('trawl')) {
    return 'fishing';
  }
  // Great Lakes self-unloading freighters / bulk ore carriers get an authentic laker hull
  if (
    t.includes('bulk') ||
    t.includes('laker') ||
    t.includes('ore') ||
    (vessel && (vessel.is_great_lakes || vessel.lake) && (vessel.length || 0) >= 120)
  ) {
    return 'laker';
  }
  return 'cargo';
}

export const SHIP_CATEGORY_META = {
  laker: {
    label: 'Bulk · Self-Unloading Freighter',
    shortLabel: 'Great Lakes Freighter',
    badgeClass: 'border-amber-400/80 text-amber-800 bg-amber-100',
    dotColor: 'bg-amber-600'
  },
  cargo: {
    label: 'Cargo · Container Freighter',
    shortLabel: 'Container Freighter',
    badgeClass: 'border-amber-400/80 text-amber-800 bg-amber-100',
    dotColor: 'bg-amber-500'
  },
  tanker: {
    label: 'Tanker · Crude & Chemical',
    shortLabel: 'Crude Tanker',
    badgeClass: 'border-orange-400/80 text-orange-800 bg-orange-100',
    dotColor: 'bg-orange-500'
  },
  passenger: {
    label: 'Passenger · Modern Cruise Liner',
    shortLabel: 'Passenger Ship',
    badgeClass: 'border-indigo-400/80 text-indigo-800 bg-indigo-100',
    dotColor: 'bg-indigo-500'
  },
  sailboat: {
    label: 'Sail · Modern Performance Sloop',
    shortLabel: 'Modern Sailboat',
    badgeClass: 'border-fuchsia-400/80 text-fuchsia-800 bg-fuchsia-100',
    dotColor: 'bg-fuchsia-500'
  },
  catamaran: {
    label: 'Multihull · Luxury Catamaran',
    shortLabel: 'Modern Catamaran',
    badgeClass: 'border-teal-400/80 text-teal-800 bg-teal-100',
    dotColor: 'bg-teal-500'
  },
  pleasure: {
    label: 'Yacht · Motor Superyacht',
    shortLabel: 'Luxury Superyacht',
    badgeClass: 'border-cyan-400/80 text-cyan-800 bg-cyan-100',
    dotColor: 'bg-cyan-500'
  },
  tug: {
    label: 'Tug · Harbor & Towing',
    shortLabel: 'Harbor Escort Tug',
    badgeClass: 'border-blue-400/80 text-blue-800 bg-blue-100',
    dotColor: 'bg-blue-500'
  },
  fishing: {
    label: 'Fishing · Commercial Trawler',
    shortLabel: 'Oceanic Trawler',
    badgeClass: 'border-emerald-400/80 text-emerald-800 bg-emerald-100',
    dotColor: 'bg-emerald-500'
  },
  military: {
    label: 'Military · Naval Destroyer / Frigate',
    shortLabel: 'Military Vessel',
    badgeClass: 'border-red-400/80 text-red-800 bg-red-100',
    dotColor: 'bg-red-500'
  }
};

// ============================================================================
// 1. MODERN CONTAINER SHIP
// ============================================================================
export function buildCargoModel(group, isDark) {
  const hullTex = getHullTextures(isDark ? 0x1c2533 : 0x17202e, { weathering: 0.3, repeatX: 4 });
  const redTex = getHullTextures(isDark ? 0x6b1d17 : 0x8f2419, { weathering: 0.35, repeatX: 4 });
  const hullMat = new THREE.MeshStandardMaterial({ map: hullTex.map, bumpMap: hullTex.bumpMap, bumpScale: 0.03, roughness: 0.46, metalness: 0.22 });
  const bottomMat = new THREE.MeshStandardMaterial({ map: redTex.map, bumpMap: redTex.bumpMap, bumpScale: 0.02, roughness: 0.55, metalness: 0.12 });
  const bootStripeMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.4 });
  const deckMat = new THREE.MeshStandardMaterial({ map: getWorkDeckTexture(0x2e3746, 2, 7), roughness: 0.72, metalness: 0.15 });
  const accomTex = getAccomTexture(3, 7, 0xf6f8fb);
  const accomMat = new THREE.MeshStandardMaterial({ map: accomTex, roughness: 0.35 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 });
  const bridgeGlassMat = new THREE.MeshStandardMaterial({ map: getBridgeGlassTexture(9), roughness: 0.09, metalness: 0.8 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.42, metalness: 0.5 });
  const darkSteelMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.55, metalness: 0.45 });
  const funnelMat = new THREE.MeshStandardMaterial({ color: 0xea580c, roughness: 0.34, metalness: 0.15 });

  const containerColors = [0x0284c7, 0xf59e0b, 0x059669, 0xdc2626, 0x4f46e5, 0x0f766e];
  const containerMats = containerColors.map((hex) => {
    const t = getContainerTextures(hex);
    return new THREE.MeshStandardMaterial({ map: t.map, bumpMap: t.bumpMap, bumpScale: 0.05, roughness: 0.44, metalness: 0.18 });
  });
  const reeferMat = new THREE.MeshStandardMaterial({ map: getReeferContainerTexture(), roughness: 0.34, metalness: 0.14 });
  const ropeMat = new THREE.MeshStandardMaterial({ color: 0xd6cfc2, roughness: 0.85 });

  // Curved lower anti-fouling hull + bulbous bow
  const lowerStations = [
    { z: 11.4, wb: 0.85, wm: 1.35, wt: 1.55, yb: 0.05, yt: 0.72 },
    { z: 9.0, wb: 1.55, wm: 1.82, wt: 1.9, yb: 0.0, yt: 0.72 },
    { z: 4.0, wb: 1.78, wm: 1.95, wt: 2.0, yb: 0.0, yt: 0.72 },
    { z: -4.0, wb: 1.78, wm: 1.95, wt: 2.0, yb: 0.0, yt: 0.72 },
    { z: -8.6, wb: 1.45, wm: 1.72, wt: 1.86, yb: 0.0, yt: 0.72 },
    { z: -11.4, wb: 0.55, wm: 0.92, wt: 1.12, yb: 0.04, yt: 0.74 },
    { z: -13.2, wb: 0.05, wm: 0.08, wt: 0.12, yb: 0.12, yt: 0.78 },
  ];
  addMesh(group, createLoftedHullGeometry(lowerStations), bottomMat);
  addBulbousBow(group, -13.45, 0.34, 0.38, 0.3, 0.95, bottomMat);

  // Crisp waterline boot stripe
  const stripeStations = lowerStations.map((s) => ({
    ...s,
    wb: s.wt * 0.99,
    wm: s.wt * 1.005,
    wt: s.wt * 1.01,
    yb: s.yt - 0.02,
    yt: s.yt + 0.11,
  }));
  addMesh(group, createLoftedHullGeometry(stripeStations, { capDeck: false, capBottom: false }), bootStripeMat, 0, 0, 0, { cast: false });

  // Curved flared upper topsides
  const upperStations = [
    { z: 11.4, wb: 1.55, wm: 1.68, wt: 1.72, yb: 0.81, yt: 2.08 },
    { z: 9.0, wb: 1.9, wm: 1.98, wt: 2.02, yb: 0.81, yt: 2.08 },
    { z: 4.0, wb: 2.0, wm: 2.06, wt: 2.1, yb: 0.81, yt: 2.08 },
    { z: -4.0, wb: 2.0, wm: 2.06, wt: 2.1, yb: 0.81, yt: 2.08 },
    { z: -8.6, wb: 1.86, wm: 1.96, wt: 2.06, yb: 0.81, yt: 2.08 },
    { z: -11.4, wb: 1.12, wm: 1.38, wt: 1.62, yb: 0.83, yt: 2.38 },
    { z: -13.2, wb: 0.12, wm: 0.24, wt: 0.34, yb: 0.86, yt: 2.68 },
  ];
  addMesh(group, createLoftedHullGeometry(upperStations), hullMat);

  // Main deck + forecastle breakwater
  addMesh(group, new THREE.BoxGeometry(3.86, 0.1, 17.4), deckMat, 0, 2.11, -0.4, { cast: false });
  addMesh(group, new THREE.BoxGeometry(3.0, 0.65, 0.16), hullMat, 0, 2.52, -9.85, { rx: 0.25 });
  addMesh(group, new THREE.BoxGeometry(0.18, 0.55, 0.7), whiteMat, -1.2, 2.48, -9.55, { ry: 0.45 });
  addMesh(group, new THREE.BoxGeometry(0.18, 0.55, 0.7), whiteMat, 1.2, 2.48, -9.55, { ry: -0.45 });

  // Bow jackstaff, anchors, mooring winches, cowl vents & bitts
  addMesh(group, new THREE.CylinderGeometry(0.035, 0.055, 1.7, 8), steelMat, 0, 3.45, -12.6);
  addBowerAnchors(group, 1.12, 1.82, -11.8, darkSteelMat);
  addMooringWinch(group, -0.78, 2.38, -10.85, darkSteelMat, ropeMat);
  addMooringWinch(group, 0.78, 2.38, -10.85, darkSteelMat, ropeMat);
  addMooringWinch(group, 0, 2.11, 10.45, darkSteelMat, ropeMat);
  addDeckVentCowl(group, -1.45, 2.12, 6.2, 0.4, whiteMat);
  addDeckVentCowl(group, 1.45, 2.12, 6.2, -0.4, whiteMat);
  addBollards(group, [[-1.3, 2.25, -10.8], [1.3, 2.25, -10.8], [-1.3, 2.15, 10.6], [1.3, 2.15, 10.6]], darkSteelMat);
  addRailings(group, [[-1.95, 2.15, 10.8], [-1.95, 2.15, -8.5], [-1.52, 2.38, -11.2], [0, 2.68, -13.0], [1.52, 2.38, -11.2], [1.95, 2.15, -8.5], [1.95, 2.15, 10.8]], 0.24, steelMat, 2.0);

  // Corrugated container stacks (6 bays, 3 columns wide, white reefer units on aft bay)
  const bayZs = [-8.2, -5.6, -3.0, -0.4, 2.2, 4.8];
  let idx = 0;
  bayZs.forEach((bz, bayIdx) => {
    // Inter-bay steel lashing bridge & corner walkway stanchions
    addMesh(group, new THREE.BoxGeometry(3.88, 0.65, 0.1), steelMat, 0, 2.52, bz - 1.22, { cast: false });
    [-1.22, 0, 1.22].forEach((bx, colIdx) => {
      const tiers = bayIdx === 0 ? 2 : (bayIdx === 5 ? 3 : ((colIdx === 1 && bayIdx % 2 === 0) ? 4 : 3));
      for (let t = 0; t < tiers; t++) {
        const mat = bayIdx === 4 && t === 0 ? reeferMat : containerMats[(idx++) % containerMats.length];
        addMesh(group, new THREE.BoxGeometry(1.12, 0.66, 2.24), mat, bx, 2.48 + t * 0.69, bz);
      }
    });
  });

  // Multi-tier sculpted aft superstructure + exterior companionway stairs & watertight doors
  addMesh(group, new THREE.BoxGeometry(3.65, 1.25, 3.0), accomMat, 0, 2.75, 7.6);
  addMesh(group, new THREE.BoxGeometry(3.45, 1.1, 2.55), accomMat, 0, 3.92, 7.55);
  addMesh(group, new THREE.BoxGeometry(3.2, 0.85, 2.25), accomMat, 0, 4.88, 7.5);
  addExteriorStaircase(group, -1.86, 2.12, 6.7, 3.36, 8.2, darkSteelMat, steelMat);
  addExteriorStaircase(group, 1.86, 2.12, 6.7, 3.36, 8.2, darkSteelMat, steelMat);
  addExteriorStaircase(group, -1.76, 3.36, 8.15, 4.46, 6.95, darkSteelMat, steelMat);
  addExteriorStaircase(group, 1.76, 3.36, 8.15, 4.46, 6.95, darkSteelMat, steelMat);
  addDeckDoor(group, -0.95, 2.46, 6.09, Math.PI, darkSteelMat, whiteMat);
  addDeckDoor(group, 0.95, 2.46, 6.09, Math.PI, darkSteelMat, whiteMat);
  addLiferaftCanister(group, -1.78, 4.48, 8.55, 0);
  addLiferaftCanister(group, 1.78, 4.48, 8.55, 0);

  // Full-beam cantilevered bridge wings with diagonal support struts, pelorus & life rings
  addMesh(group, new THREE.BoxGeometry(4.75, 0.26, 1.3), whiteMat, 0, 5.42, 7.15);
  [-1.85, 1.85].forEach((wx) => {
    addMesh(group, new THREE.BoxGeometry(0.12, 1.15, 0.12), steelMat, wx, 4.88, 7.15, { rz: wx < 0 ? 0.42 : -0.42 });
  });
  addBridgeWingDetail(group, -2.28, 5.56, 7.15, whiteMat, darkSteelMat, steelMat);
  addBridgeWingDetail(group, 2.28, 5.56, 7.15, whiteMat, darkSteelMat, steelMat);
  addMesh(group, new THREE.BoxGeometry(3.25, 0.85, 1.8), whiteMat, 0, 5.82, 7.18);
  // Crisp glare visor overhang above bridge glazing
  addMesh(group, new THREE.BoxGeometry(3.38, 0.08, 0.34), whiteMat, 0, 6.22, 6.24, { cast: false });
  addMesh(group, new THREE.BoxGeometry(3.05, 0.36, 0.08), bridgeGlassMat, 0, 5.95, 6.26, { cast: false });
  [-1.63, 1.63].forEach((gx) => {
    addMesh(group, new THREE.BoxGeometry(0.08, 0.36, 1.35), bridgeGlassMat, gx, 5.95, 6.95, { cast: false });
  });

  // Bridge roof: radar mast, dual rotating scanners, satcoms & VHF whips
  addMesh(group, new THREE.CylinderGeometry(0.08, 0.14, 1.9, 10), whiteMat, 0, 7.18, 7.35);
  addMesh(group, new THREE.BoxGeometry(1.5, 0.07, 0.08), steelMat, 0, 7.45, 7.35);
  addRotatingRadar(group, 0, 7.98, 7.35, 1.35, whiteMat, 2.8);
  addRotatingRadar(group, -0.58, 6.38, 7.15, 0.9, steelMat, 3.6);
  addWhipAntenna(group, -1.35, 6.24, 7.75, 2.15, steelMat);
  addWhipAntenna(group, 1.35, 6.24, 7.75, 1.9, steelMat);
  addFloodlightBar(group, 0, 6.3, 6.32, Math.PI, darkSteelMat);
  addSatcomDome(group, 0.82, 6.26, 6.85, 0.24);
  addSatcomDome(group, 0.82, 6.26, 7.65, 0.18);

  // Solid machinery casing supporting streamlined coaxial funnel + safety ladder
  addMesh(group, new THREE.BoxGeometry(2.15, 2.35, 2.05), whiteMat, 0, 3.3, 8.92);
  addCasingDetails(group, 2.15, 2.35, 2.05, 0, 3.3, 8.92, darkSteelMat, steelMat);
  addFunnelLadder(group, 0, 2.12, 4.46, 9.98, steelMat);
  addFunnelAssembly(group, {
    x: 0,
    baseY: 4.44,
    z: 8.95,
    bottomRadius: 0.56,
    topRadius: 0.44,
    height: 1.9,
    bodyMat: funnelMat,
    stripeMat: whiteMat,
    capMat: darkSteelMat,
    exhaustMat: steelMat,
    pipes: 2,
    rake: 0.09,
    scaleZ: 1.38,
  });

  // Enclosed SOLAS lifeboats + stern mooring deck + grounded stern light pole
  addEnclosedLifeboat(group, -2.02, 3.65, 7.9, -1, 1.0);
  addEnclosedLifeboat(group, 2.02, 3.65, 7.9, 1, 1.0);
  addSternLightPole(group, 0, 2.08, 3.25, 11.2, steelMat);
  addNavLights(group, [-2.35, 5.55, 6.6], [2.35, 5.55, 6.6], [0, 3.85, -12.6], [0, 3.25, 11.2]);
}

// ============================================================================
// 2. GREAT LAKES SELF-UNLOADING BULK FREIGHTER ("LAKER")
// Iconic rust-red / ore-black hull, long row of ribbed steel hatch covers,
// traveling hatch gantry crane, towering aft pilothouse & hinged unloading boom.
// ============================================================================
export function buildLakerModel(group, isDark) {
  const hullTex = getHullTextures(isDark ? 0x262930 : 0x20252d, { weathering: 0.38, repeatX: 5 });
  const redTex = getHullTextures(isDark ? 0x6e1d16 : 0x9b2c20, { weathering: 0.4, repeatX: 5 });
  const hullMat = new THREE.MeshStandardMaterial({ map: hullTex.map, bumpMap: hullTex.bumpMap, bumpScale: 0.03, roughness: 0.48, metalness: 0.24 });
  const redHullMat = new THREE.MeshStandardMaterial({ map: redTex.map, bumpMap: redTex.bumpMap, bumpScale: 0.025, roughness: 0.52, metalness: 0.12 });
  const sparDeckMat = new THREE.MeshStandardMaterial({ map: getWorkDeckTexture(0x6b2f28, 2, 10), roughness: 0.68, metalness: 0.15 });
  const hatchMat = new THREE.MeshStandardMaterial({ color: 0x3b4252, roughness: 0.52, metalness: 0.35 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.32 });
  const accomMat = new THREE.MeshStandardMaterial({ map: getAccomTexture(4, 6, 0xf5f7fa), roughness: 0.34 });
  const bridgeGlassMat = new THREE.MeshStandardMaterial({ map: getBridgeGlassTexture(10), roughness: 0.09, metalness: 0.8 });
  const craneBlueMat = new THREE.MeshStandardMaterial({ color: 0x0369a1, roughness: 0.38, metalness: 0.35 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.4, metalness: 0.55 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.55 });
  const ropeMat = new THREE.MeshStandardMaterial({ color: 0xd6cfc2, roughness: 0.85 });

  // Classic full-form Great Lakes blunt bow + long parallel midbody
  const lowerStations = [
    { z: 12.6, wb: 1.0, wm: 1.45, wt: 1.65, yb: 0.06, yt: 0.66 },
    { z: 10.6, wb: 1.72, wm: 1.88, wt: 1.94, yb: 0.0, yt: 0.66 },
    { z: 0.0, wb: 1.85, wm: 1.96, wt: 2.0, yb: 0.0, yt: 0.66 },
    { z: -9.8, wb: 1.82, wm: 1.94, wt: 1.98, yb: 0.0, yt: 0.66 },
    { z: -12.0, wb: 1.25, wm: 1.5, wt: 1.65, yb: 0.02, yt: 0.68 },
    { z: -13.3, wb: 0.14, wm: 0.24, wt: 0.3, yb: 0.08, yt: 0.72 },
  ];
  addMesh(group, createLoftedHullGeometry(lowerStations), redHullMat);

  // White waterline stripe
  const stripeStations = lowerStations.map((s) => ({
    ...s,
    wb: s.wt * 0.99,
    wm: s.wt * 1.006,
    wt: s.wt * 1.012,
    yb: s.yt - 0.01,
    yt: s.yt + 0.1,
  }));
  addMesh(group, createLoftedHullGeometry(stripeStations, { capDeck: false, capBottom: false }), whiteMat, 0, 0, 0, { cast: false });

  // Upper topsides
  const upperStations = [
    { z: 12.6, wb: 1.65, wm: 1.72, wt: 1.76, yb: 0.75, yt: 2.05 },
    { z: 10.6, wb: 1.94, wm: 2.0, wt: 2.02, yb: 0.75, yt: 2.02 },
    { z: 0.0, wb: 2.0, wm: 2.02, wt: 2.04, yb: 0.75, yt: 2.0 },
    { z: -9.8, wb: 1.98, wm: 2.0, wt: 2.04, yb: 0.75, yt: 2.04 },
    { z: -12.0, wb: 1.65, wm: 1.78, wt: 1.88, yb: 0.77, yt: 2.2 },
    { z: -13.3, wb: 0.3, wm: 0.38, wt: 0.45, yb: 0.8, yt: 2.38 },
  ];
  addMesh(group, createLoftedHullGeometry(upperStations), hullMat);

  // Spar deck (classic iron-oxide red Great Lakes working deck) + winches + deck rails + floodlights
  addMesh(group, new THREE.BoxGeometry(3.85, 0.1, 20.6), sparDeckMat, 0, 2.0, -0.5, { cast: false });
  addBowerAnchors(group, 1.38, 1.72, -12.2, darkMat);
  addMooringWinch(group, -0.82, 2.06, -11.45, darkMat, ropeMat);
  addMooringWinch(group, 0.82, 2.06, -11.45, darkMat, ropeMat);
  addMooringWinch(group, 0, 2.05, 11.75, darkMat, ropeMat);
  addBollards(group, [[-1.4, 2.12, -11.4], [1.4, 2.12, -11.4], [-1.4, 2.05, 11.8], [1.4, 2.05, 11.8]], darkMat);
  addMesh(group, new THREE.CylinderGeometry(0.035, 0.05, 1.5, 8), whiteMat, 0, 3.1, -12.9);
  [-1.62, 1.62].forEach((rx) => {
    addMesh(group, new THREE.BoxGeometry(0.07, 0.07, 19.2), steelMat, rx, 2.06, -0.6, { cast: false });
    [-6.5, -1.0, 4.5].forEach((lz) => {
      addMesh(group, new THREE.CylinderGeometry(0.025, 0.03, 1.05, 6), whiteMat, rx + Math.sign(rx) * 0.22, 2.52, lz, { cast: false });
      addFloodlightBar(group, rx + Math.sign(rx) * 0.22, 3.06, lz, rx < 0 ? Math.PI / 2 : -Math.PI / 2, darkMat);
    });
  });

  // Row of 13 ribbed Great Lakes steel hatch covers + coamings + dog clamps
  for (let i = 0; i < 13; i++) {
    const hz = -9.4 + i * 1.4;
    addMesh(group, new THREE.BoxGeometry(2.85, 0.24, 1.1), hatchMat, 0, 2.15, hz);
    addMesh(group, new THREE.BoxGeometry(2.92, 0.05, 0.14), whiteMat, 0, 2.28, hz - 0.35, { cast: false });
    addMesh(group, new THREE.BoxGeometry(2.92, 0.05, 0.14), whiteMat, 0, 2.28, hz + 0.35, { cast: false });
    [-1.46, 1.46].forEach((cx) => {
      addMesh(group, new THREE.BoxGeometry(0.06, 0.14, 0.08), whiteMat, cx, 2.14, hz, { cast: false });
    });
  }

  // Traveling hatch crane ("Iron Deckhand") riding rails beside hatches + operator cab + spreader hooks
  const craneZ = -4.2;
  [-1.62, 1.62].forEach((cx) => {
    addMesh(group, new THREE.BoxGeometry(0.18, 1.25, 0.24), craneBlueMat, cx, 2.65, craneZ);
    addMesh(group, new THREE.BoxGeometry(0.24, 0.16, 0.56), darkMat, cx, 2.1, craneZ, { cast: false });
  });
  addMesh(group, new THREE.BoxGeometry(3.45, 0.24, 0.42), craneBlueMat, 0, 3.3, craneZ);
  addMesh(group, new THREE.BoxGeometry(0.46, 0.42, 0.46), whiteMat, 0.62, 3.58, craneZ);
  addMesh(group, new THREE.BoxGeometry(0.32, 0.22, 0.05), bridgeGlassMat, 0.62, 3.62, craneZ - 0.24, { cast: false });
  addMesh(group, new THREE.CylinderGeometry(0.018, 0.018, 0.65, 6), darkMat, 0, 2.9, craneZ, { cast: false });
  addMesh(group, new THREE.BoxGeometry(1.4, 0.08, 0.16), craneBlueMat, 0, 2.58, craneZ, { cast: false });

  // Iconic Aft Self-Unloading A-Frame Tower & Hinged Conveyor Boom
  [-0.95, 0.95].forEach((ax) => {
    addMesh(group, new THREE.CylinderGeometry(0.11, 0.16, 4.4, 8), whiteMat, ax, 4.15, 8.2, { rz: ax < 0 ? -0.18 : 0.18 });
  });
  addMesh(group, new THREE.BoxGeometry(1.4, 0.22, 0.35), whiteMat, 0, 6.25, 8.2);

  // Hinged tubular lattice unloading boom angled slightly upward forward over the hatches
  const boomGroup = new THREE.Group();
  boomGroup.position.set(0, 3.45, 8.1);
  boomGroup.rotation.x = 0.09; // angled gently upward forward
  boomGroup.rotation.y = 0.04; // slight realistic offset off centerline
  const boomLen = 14.8;
  // Conveyor trough belt + tip discharge chute hood
  addMesh(boomGroup, new THREE.BoxGeometry(0.68, 0.24, boomLen), whiteMat, 0, 0, -boomLen / 2);
  addMesh(boomGroup, new THREE.BoxGeometry(0.46, 0.1, boomLen - 0.3), darkMat, 0, 0.15, -boomLen / 2, { cast: false });
  addMesh(boomGroup, new THREE.BoxGeometry(0.84, 0.56, 0.64), craneBlueMat, 0, 0.08, -boomLen + 0.18);
  addMesh(boomGroup, new THREE.CylinderGeometry(0.24, 0.3, 0.65, 10), darkMat, 0, -0.32, -boomLen + 0.18);
  // Lattice side trusses
  [-0.36, 0.36].forEach((tx) => {
    addMesh(boomGroup, new THREE.BoxGeometry(0.06, 0.06, boomLen), steelMat, tx, 0.46, -boomLen / 2);
    for (let s = 0; s < 10; s++) {
      const sz = -0.8 - s * 1.38;
      addMesh(boomGroup, new THREE.BoxGeometry(0.05, 0.5, 0.05), steelMat, tx, 0.24, sz);
      addMesh(boomGroup, new THREE.BoxGeometry(0.04, 0.85, 0.04), steelMat, tx, 0.24, sz - 0.65, { rx: 0.9 });
    }
  });
  // Topping lift wire cables from A-frame peak down to boom tip
  [-0.34, 0.34].forEach((cx) => {
    const start = new THREE.Vector3(cx, 6.25, 8.2);
    const end = new THREE.Vector3(cx + 0.55, 4.9, -6.1);
    const mid = start.clone().add(end).multiplyScalar(0.5);
    const dist = start.distanceTo(end);
    const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), end.clone().sub(start).normalize());
    const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, dist, 6), steelMat);
    cable.position.copy(mid);
    cable.quaternion.copy(quat);
    group.add(cable);
  });
  group.add(boomGroup);

  // Towering Great Lakes Aft Accommodation House & Pilothouse + stairs, wings & liferafts
  addMesh(group, new THREE.BoxGeometry(3.6, 1.3, 3.0), accomMat, 0, 2.7, 9.8);
  addMesh(group, new THREE.BoxGeometry(3.35, 1.25, 2.5), accomMat, 0, 3.95, 9.95);
  addExteriorStaircase(group, -1.84, 2.04, 8.95, 3.36, 10.35, darkMat, steelMat);
  addExteriorStaircase(group, 1.84, 2.04, 8.95, 3.36, 10.35, darkMat, steelMat);
  addLiferaftCanister(group, -1.78, 3.38, 11.2, 0);
  addLiferaftCanister(group, 1.78, 3.38, 11.2, 0);
  addDeckDoor(group, 0.9, 2.42, 8.29, Math.PI, darkMat, whiteMat);
  addMesh(group, new THREE.BoxGeometry(4.5, 0.26, 1.25), whiteMat, 0, 4.7, 9.55);
  addBridgeWingDetail(group, -2.14, 4.84, 9.55, whiteMat, darkMat, steelMat);
  addBridgeWingDetail(group, 2.14, 4.84, 9.55, whiteMat, darkMat, steelMat);
  addMesh(group, new THREE.BoxGeometry(3.2, 0.85, 1.7), whiteMat, 0, 5.15, 9.6);
  addMesh(group, new THREE.BoxGeometry(3.32, 0.07, 0.3), whiteMat, 0, 5.56, 8.72, { cast: false });
  addMesh(group, new THREE.BoxGeometry(3.0, 0.36, 0.08), bridgeGlassMat, 0, 5.28, 8.74, { cast: false });
  [-1.61, 1.61].forEach((gx) => {
    addMesh(group, new THREE.BoxGeometry(0.08, 0.36, 1.25), bridgeGlassMat, gx, 5.28, 9.35, { cast: false });
  });

  // Radar mast, rotating scanners, whips & classic swept laker smokestack
  addMesh(group, new THREE.CylinderGeometry(0.07, 0.12, 1.85, 10), whiteMat, 0, 6.48, 9.75);
  addRotatingRadar(group, 0, 7.25, 9.75, 1.35, whiteMat, 2.6);
  addWhipAntenna(group, -1.2, 5.58, 10.15, 2.0, steelMat);
  addWhipAntenna(group, 1.2, 5.58, 10.15, 1.7, steelMat);
  addSatcomDome(group, 0.82, 5.62, 9.3, 0.22);

  // Solid aft engine casing + grounded streamlined laker smokestack + ladder
  addMesh(group, new THREE.BoxGeometry(2.3, 2.3, 1.9), whiteMat, 0, 3.16, 11.15);
  addCasingDetails(group, 2.3, 2.3, 1.9, 0, 3.16, 11.15, darkMat, steelMat);
  addFunnelLadder(group, 0, 2.05, 4.3, 12.14, steelMat);
  addFunnelAssembly(group, {
    x: 0,
    baseY: 4.28,
    z: 11.2,
    bottomRadius: 0.56,
    topRadius: 0.44,
    height: 1.85,
    bodyMat: redHullMat,
    stripeMat: whiteMat,
    capMat: darkMat,
    exhaustMat: steelMat,
    pipes: 2,
    rake: 0.1,
    scaleZ: 1.38,
  });

  addEnclosedLifeboat(group, -2.02, 3.6, 10.6, -1, 0.95);
  addEnclosedLifeboat(group, 2.02, 3.6, 10.6, 1, 0.95);
  addRailings(group, [[-1.95, 2.05, 12.2], [-1.95, 2.05, -9.8], [-1.62, 2.18, -11.9], [0, 2.38, -13.1], [1.62, 2.18, -11.9], [1.95, 2.05, -9.8], [1.95, 2.05, 12.2]], 0.22, steelMat, 2.2);
  addSternLightPole(group, 0, 2.05, 3.1, 12.4, steelMat);
  addNavLights(group, [-2.22, 4.82, 9.0], [2.22, 4.82, 9.0], [0, 3.85, -12.9], [0, 3.1, 12.4]);
}

// ============================================================================
// 3. TANKER (CRUDE OIL & CHEMICAL)
// ============================================================================
export function buildTankerModel(group, isDark) {
  const orangeTex = getHullTextures(isDark ? 0xb53c0c : 0xe0530b, { weathering: 0.3, repeatX: 4 });
  const redTex = getHullTextures(isDark ? 0x5c1711 : 0x7f1d1d, { weathering: 0.35, repeatX: 4 });
  const hullMat = new THREE.MeshStandardMaterial({ map: orangeTex.map, bumpMap: orangeTex.bumpMap, bumpScale: 0.03, roughness: 0.42, metalness: 0.18 });
  const bottomMat = new THREE.MeshStandardMaterial({ map: redTex.map, roughness: 0.55, metalness: 0.1 });
  const deckMat = new THREE.MeshStandardMaterial({ map: getWorkDeckTexture(0x2d3748, 2, 7), roughness: 0.68, metalness: 0.15 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 });
  const accomMat = new THREE.MeshStandardMaterial({ map: getAccomTexture(3, 6, 0xf6f8fb), roughness: 0.34 });
  const bridgeGlassMat = new THREE.MeshStandardMaterial({ map: getBridgeGlassTexture(8), roughness: 0.09, metalness: 0.8 });
  const pipeMat = new THREE.MeshStandardMaterial({ color: 0xb6c2d2, roughness: 0.3, metalness: 0.62 });
  const yellowMat = new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.36, metalness: 0.25 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.45, metalness: 0.45 });
  const blackMat = new THREE.MeshStandardMaterial({ color: 0x111317, roughness: 0.55 });
  const ropeMat = new THREE.MeshStandardMaterial({ color: 0xd6cfc2, roughness: 0.85 });

  const lowerStations = [
    { z: 11.4, wb: 0.9, wm: 1.5, wt: 1.72, yb: 0.06, yt: 0.72 },
    { z: 8.6, wb: 1.8, wm: 2.0, wt: 2.08, yb: 0.0, yt: 0.72 },
    { z: 0.0, wb: 1.98, wm: 2.15, wt: 2.2, yb: 0.0, yt: 0.72 },
    { z: -8.6, wb: 1.65, wm: 1.88, wt: 2.02, yb: 0.0, yt: 0.72 },
    { z: -11.5, wb: 0.65, wm: 1.0, wt: 1.24, yb: 0.04, yt: 0.75 },
    { z: -13.2, wb: 0.05, wm: 0.09, wt: 0.14, yb: 0.12, yt: 0.78 },
  ];
  addMesh(group, createLoftedHullGeometry(lowerStations), bottomMat);
  addBulbousBow(group, -13.5, 0.35, 0.42, 0.32, 1.0, bottomMat);

  const stripeStations = lowerStations.map((s) => ({ ...s, wb: s.wt * 0.99, wm: s.wt * 1.005, wt: s.wt * 1.01, yb: s.yt - 0.02, yt: s.yt + 0.11 }));
  addMesh(group, createLoftedHullGeometry(stripeStations, { capDeck: false, capBottom: false }), whiteMat, 0, 0, 0, { cast: false });

  const upperStations = [
    { z: 11.4, wb: 1.72, wm: 1.82, wt: 1.86, yb: 0.81, yt: 2.08 },
    { z: 8.6, wb: 2.08, wm: 2.16, wt: 2.18, yb: 0.81, yt: 2.08 },
    { z: 0.0, wb: 2.2, wm: 2.25, wt: 2.28, yb: 0.81, yt: 2.08 },
    { z: -8.6, wb: 2.02, wm: 2.12, wt: 2.18, yb: 0.81, yt: 2.08 },
    { z: -11.5, wb: 1.24, wm: 1.48, wt: 1.72, yb: 0.84, yt: 2.38 },
    { z: -13.2, wb: 0.14, wm: 0.28, wt: 0.38, yb: 0.86, yt: 2.66 },
  ];
  addMesh(group, createLoftedHullGeometry(upperStations), hullMat);
  addMesh(group, new THREE.BoxGeometry(3.98, 0.1, 17.0), deckMat, 0, 2.11, -0.35, { cast: false });
  // Raised crisp dark cargo tank deck edge coamings
  [-1.95, 1.95].forEach((cx) => {
    addMesh(group, new THREE.BoxGeometry(0.1, 0.14, 16.4), hullMat, cx, 2.18, -0.4);
  });

  // Elevated centerline grated catwalk + safety railings + red fire-fighting foam monitors
  addMesh(group, new THREE.BoxGeometry(0.62, 0.12, 14.4), whiteMat, 0, 2.38, -1.6);
  addRailings(group, [[-0.29, 2.44, 5.4], [-0.29, 2.44, -8.6]], 0.28, steelMat, 1.5);
  addRailings(group, [[0.29, 2.44, 5.4], [0.29, 2.44, -8.6]], 0.28, steelMat, 1.5);
  [-5.6, -1.4, 2.8].forEach((mz) => {
    addFiFiMonitor(group, 0, 2.44, mz, 0);
  });
  // Pressure-vacuum vapor recovery mast (PV mast) midships
  addMesh(group, new THREE.CylinderGeometry(0.09, 0.12, 2.85, 8), yellowMat, 0, 3.55, -5.2);
  addMesh(group, new THREE.BoxGeometry(0.55, 0.1, 0.12), whiteMat, 0, 4.92, -5.2, { cast: false });

  // Parallel product pipelines + cross-manifold station
  [-1.25, -0.92, 0.92, 1.25].forEach((px, i) => {
    const r = i === 0 || i === 3 ? 0.11 : 0.07;
    addMesh(group, new THREE.CylinderGeometry(r, r, 14.2, 10), i % 2 === 0 ? pipeMat : steelMat, px, 2.24, -1.6, { rx: Math.PI / 2 });
  });
  addMesh(group, new THREE.BoxGeometry(4.0, 0.18, 1.9), whiteMat, 0, 2.18, -1.4);
  [-0.5, 0, 0.5].forEach((dz) => {
    addMesh(group, new THREE.CylinderGeometry(0.11, 0.11, 3.85, 10), pipeMat, 0, 2.42, -1.4 + dz, { rz: Math.PI / 2 });
  });

  // Expansion domes & valve hatches
  [-6.8, -4.4, 1.4, 3.8].forEach((z) => {
    [-1.65, 1.65].forEach((x) => {
      addMesh(group, new THREE.CylinderGeometry(0.24, 0.27, 0.24, 12), whiteMat, x, 2.2, z);
      addMesh(group, new THREE.CylinderGeometry(0.06, 0.06, 0.35, 8), yellowMat, x, 2.42, z);
    });
  });

  // Articulated yellow knuckle-boom hose handling cranes
  [-1.75, 1.75].forEach((x, i) => {
    const s = i === 0 ? -1 : 1;
    addMesh(group, new THREE.CylinderGeometry(0.2, 0.26, 1.6, 12), yellowMat, x, 2.9, -1.4);
    addMesh(group, new THREE.BoxGeometry(0.45, 0.42, 0.55), yellowMat, x, 3.8, -1.4);
    addMesh(group, new THREE.BoxGeometry(0.15, 0.18, 2.2), yellowMat, x + s * 0.25, 4.15, -2.35, { rx: 0.32, rz: s * 0.12 });
    addMesh(group, new THREE.BoxGeometry(0.11, 0.13, 1.5), yellowMat, x + s * 0.35, 3.9, -3.75, { rx: -0.45 });
  });

  // Bow anchors, mooring winches, jackstaff & railings
  addBowerAnchors(group, 1.24, 1.85, -11.9, blackMat);
  addMooringWinch(group, -0.85, 2.35, -10.85, blackMat, ropeMat);
  addMooringWinch(group, 0.85, 2.35, -10.85, blackMat, ropeMat);
  addMooringWinch(group, -0.95, 2.11, 10.25, blackMat, ropeMat);
  addMooringWinch(group, 0.95, 2.11, 10.25, blackMat, ropeMat);
  addMesh(group, new THREE.CylinderGeometry(0.035, 0.055, 1.65, 8), steelMat, 0, 3.45, -12.7);
  addBollards(group, [[-1.3, 2.25, -10.8], [1.3, 2.25, -10.8], [-1.45, 2.15, 10.6], [1.45, 2.15, 10.6]], blackMat);
  addRailings(group, [[-2.12, 2.12, 10.8], [-2.12, 2.12, -8.6], [-1.65, 2.4, -11.4], [0, 2.66, -13.0], [1.65, 2.4, -11.4], [2.12, 2.12, -8.6], [2.12, 2.12, 10.8]], 0.24, steelMat, 2.0);

  // Aft tower with full-beam bridge wings, exterior stairs, liferafts, pelorus & visor
  addMesh(group, new THREE.BoxGeometry(3.85, 1.3, 3.0), accomMat, 0, 2.75, 7.6);
  addMesh(group, new THREE.BoxGeometry(3.6, 1.05, 2.55), accomMat, 0, 3.92, 7.5);
  addExteriorStaircase(group, -1.96, 2.12, 6.75, 3.38, 8.2, blackMat, steelMat);
  addExteriorStaircase(group, 1.96, 2.12, 6.75, 3.38, 8.2, blackMat, steelMat);
  addLiferaftCanister(group, -1.85, 3.4, 8.5, 0);
  addLiferaftCanister(group, 1.85, 3.4, 8.5, 0);
  addDeckDoor(group, -1.0, 2.46, 6.09, Math.PI, blackMat, whiteMat);
  addDeckDoor(group, 1.0, 2.46, 6.09, Math.PI, blackMat, whiteMat);
  addMesh(group, new THREE.BoxGeometry(4.95, 0.26, 1.35), whiteMat, 0, 4.55, 7.1);
  [-1.95, 1.95].forEach((wx) => {
    addMesh(group, new THREE.BoxGeometry(0.12, 1.15, 0.12), steelMat, wx, 4.02, 7.1, { rz: wx < 0 ? 0.44 : -0.44 });
  });
  addBridgeWingDetail(group, -2.38, 4.68, 7.1, whiteMat, blackMat, steelMat);
  addBridgeWingDetail(group, 2.38, 4.68, 7.1, whiteMat, blackMat, steelMat);
  addMesh(group, new THREE.BoxGeometry(3.4, 0.85, 1.85), whiteMat, 0, 5.05, 7.15);
  addMesh(group, new THREE.BoxGeometry(3.52, 0.08, 0.32), whiteMat, 0, 5.46, 6.2, { cast: false });
  addMesh(group, new THREE.BoxGeometry(3.15, 0.36, 0.08), bridgeGlassMat, 0, 5.18, 6.21, { cast: false });
  [-1.71, 1.71].forEach((gx) => {
    addMesh(group, new THREE.BoxGeometry(0.08, 0.36, 1.35), bridgeGlassMat, gx, 5.18, 6.9, { cast: false });
  });

  // Mast, rotating radar, whips, twin funnels & freefall lifeboat
  addMesh(group, new THREE.CylinderGeometry(0.08, 0.13, 1.8, 10), whiteMat, 0, 6.38, 7.3);
  addRotatingRadar(group, 0, 7.12, 7.3, 1.35, whiteMat, 2.5);
  addWhipAntenna(group, -1.42, 5.48, 7.65, 2.1, steelMat);
  addWhipAntenna(group, 1.42, 5.48, 7.65, 1.85, steelMat);
  addSatcomDome(group, 0.88, 5.48, 6.85, 0.24);
  addSatcomDome(group, -0.88, 5.48, 6.85, 0.22);

  // Solid aft machinery casing supporting twin grounded streamlined funnels + ladder
  addMesh(group, new THREE.BoxGeometry(3.2, 2.05, 1.8), whiteMat, 0, 3.12, 8.92);
  addCasingDetails(group, 3.2, 2.05, 1.8, 0, 3.12, 8.92, blackMat, steelMat);
  addFunnelLadder(group, 0, 2.12, 4.14, 9.86, steelMat);
  [-1.02, 1.02].forEach((fx) => {
    addFunnelAssembly(group, {
      x: fx,
      baseY: 4.12,
      z: 8.95,
      bottomRadius: 0.42,
      topRadius: 0.33,
      height: 1.75,
      bodyMat: hullMat,
      stripeMat: whiteMat,
      capMat: blackMat,
      exhaustMat: steelMat,
      pipes: 1,
      rake: 0.1,
      scaleZ: 1.38,
    });
  });

  // Inclined stern freefall lifeboat + grounded stern light pole
  addMesh(group, new THREE.BoxGeometry(0.75, 0.16, 2.1), steelMat, 0, 3.35, 10.65, { rx: 0.42 });
  addMesh(group, new THREE.CapsuleGeometry(0.28, 1.0, 8, 12), new THREE.MeshStandardMaterial({ color: 0xff5a1f, roughness: 0.28 }), 0, 3.72, 10.65, { rx: Math.PI / 2 + 0.42 });
  addSternLightPole(group, 0, 2.08, 3.2, 11.25, steelMat);
  addNavLights(group, [-2.45, 4.68, 6.55], [2.45, 4.68, 6.55], [0, 3.85, -12.7], [0, 3.2, 11.25]);
}

// ============================================================================
// 4. LUXURY DISPLACEMENT SUPERYACHT
// ============================================================================
export function buildYachtModel(group, isDark) {
  const hullTex = getHullTextures(0xfbfcfe, { weathering: 0.04, repeatX: 2, portholes: true });
  const pearlMat = new THREE.MeshStandardMaterial({ map: hullTex.map, roughness: 0.14, metalness: 0.08 });
  const solidPearlMat = new THREE.MeshStandardMaterial({ color: 0xfbfcfe, roughness: 0.14, metalness: 0.08 });
  const navyBottomMat = new THREE.MeshStandardMaterial({ color: isDark ? 0x0b1220 : 0x172554, roughness: 0.36 });
  const cyanStripeMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.22, metalness: 0.35 });
  const teakMat = new THREE.MeshStandardMaterial({ map: getTeakDeckTexture(2, 6), roughness: 0.58, metalness: 0.04 });
  const glassMat = new THREE.MeshStandardMaterial({ map: getBridgeGlassTexture(8), roughness: 0.07, metalness: 0.85 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.18, metalness: 0.92 });
  const cushionMat = new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.72 });
  const creamMat = new THREE.MeshStandardMaterial({ color: 0xf3efe6, roughness: 0.65 });
  const jacuzziMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.12, emissive: 0x0284c7, emissiveIntensity: 0.25 });

  // Curved anti-fouling lower hull
  const lowerStations = [
    { z: 8.6, wb: 1.35, wm: 1.62, wt: 1.72, yb: 0.04, yt: 0.55 },
    { z: 4.0, wb: 1.5, wm: 1.78, wt: 1.88, yb: 0.0, yt: 0.55 },
    { z: -2.5, wb: 1.4, wm: 1.7, wt: 1.84, yb: 0.0, yt: 0.55 },
    { z: -7.0, wb: 0.72, wm: 1.05, wt: 1.25, yb: 0.02, yt: 0.58 },
    { z: -11.0, wb: 0.03, wm: 0.06, wt: 0.1, yb: 0.05, yt: 0.64 },
  ];
  addMesh(group, createLoftedHullGeometry(lowerStations), navyBottomMat);

  // Metallic cyan waterline stripe
  const stripeStations = lowerStations.map((s) => ({ ...s, wb: s.wt * 0.99, wm: s.wt * 1.006, wt: s.wt * 1.01, yb: s.yt - 0.01, yt: s.yt + 0.11 }));
  addMesh(group, createLoftedHullGeometry(stripeStations, { capDeck: false, capBottom: false }), cyanStripeMat, 0, 0, 0, { cast: false });

  // Sleek flared pearl-white axe-bow hull with portholes
  const upperStations = [
    { z: 8.6, wb: 1.72, wm: 1.78, wt: 1.82, yb: 0.66, yt: 1.98 },
    { z: 4.0, wb: 1.88, wm: 1.94, wt: 2.0, yb: 0.66, yt: 2.04 },
    { z: -2.5, wb: 1.84, wm: 1.94, wt: 2.04, yb: 0.66, yt: 2.15 },
    { z: -7.0, wb: 1.25, wm: 1.5, wt: 1.72, yb: 0.69, yt: 2.34 },
    { z: -11.2, wb: 0.1, wm: 0.18, wt: 0.28, yb: 0.74, yt: 2.58 },
  ];
  addMesh(group, createLoftedHullGeometry(upperStations), pearlMat);

  // Planked teak foredeck + stainless wraparound pulpit & rails
  const deckStations = upperStations.map((s) => ({ ...s, wb: s.wt * 0.92, wm: s.wt * 0.92, wt: s.wt * 0.92, yb: s.yt - 0.04, yt: s.yt + 0.04 }));
  addMesh(group, createLoftedHullGeometry(deckStations), teakMat, 0, 0, 0, { cast: false });
  addRailings(group, [[-1.75, 2.04, 8.2], [-1.92, 2.1, -2.5], [-1.58, 2.36, -7.0], [-0.26, 2.58, -10.9], [0.26, 2.58, -10.9], [1.58, 2.36, -7.0], [1.92, 2.1, -2.5], [1.75, 2.04, 8.2]], 0.26, chromeMat, 1.5);
  addBowerAnchors(group, 0.92, 1.95, -9.9, chromeMat);

  // Foredeck sunken glowing jacuzzi + sunpad lounges
  addMesh(group, new THREE.CylinderGeometry(0.62, 0.62, 0.14, 24), jacuzziMat, 0, 2.26, -7.2);
  addMesh(group, new THREE.TorusGeometry(0.66, 0.07, 10, 28), solidPearlMat, 0, 2.32, -7.2, { rx: Math.PI / 2 });
  addMesh(group, new THREE.BoxGeometry(1.75, 0.15, 1.4), cushionMat, 0, 2.24, -5.3);
  addMesh(group, new THREE.BoxGeometry(1.55, 0.14, 0.35), creamMat, 0, 2.34, -4.75);

  // Tier 1: Main salon superstructure + panoramic ribbon glass
  addMesh(group, new THREE.BoxGeometry(3.3, 1.15, 9.6), solidPearlMat, 0, 2.66, 1.2);
  [-1.66, 1.66].forEach((x) => {
    addMesh(group, new THREE.BoxGeometry(0.06, 0.58, 8.2), glassMat, x, 2.72, 1.15, { cast: false });
  });

  // Tier 2: Upper bridge deck (teak) + sculpted cabin + raked windshield
  addMesh(group, new THREE.BoxGeometry(3.15, 0.08, 8.2), teakMat, 0, 3.26, 0.9, { cast: false });
  addMesh(group, new THREE.BoxGeometry(2.85, 0.98, 6.6), solidPearlMat, 0, 3.78, 0.35);
  addMesh(group, new THREE.BoxGeometry(2.65, 0.5, 0.07), glassMat, 0, 3.92, -2.98, { rx: -0.26, cast: false });
  [-1.43, 1.43].forEach((x) => {
    addMesh(group, new THREE.BoxGeometry(0.06, 0.48, 4.9), glassMat, x, 3.88, -0.05, { cast: false });
  });

  // Tier 3: Flybridge teak sundeck, hardtop canopy & sculpted radar arch
  addMesh(group, new THREE.BoxGeometry(2.65, 0.08, 5.4), teakMat, 0, 4.3, 0.65, { cast: false });
  addMesh(group, new THREE.BoxGeometry(2.8, 0.16, 4.0), solidPearlMat, 0, 5.05, 0.4);
  [-1.2, 1.2].forEach((x) => {
    [-1.1, 1.2].forEach((z) => {
      addMesh(group, new THREE.CylinderGeometry(0.04, 0.045, 0.78, 8), solidPearlMat, x, 4.68, z);
    });
  });
  addMesh(group, new THREE.BoxGeometry(2.55, 0.28, 0.65), solidPearlMat, 0, 5.26, 1.45, { rx: -0.18 });
  addSatcomDome(group, -0.72, 5.4, 1.45, 0.23);
  addSatcomDome(group, 0.72, 5.4, 1.45, 0.23);
  addRotatingRadar(group, 0, 5.52, 1.42, 1.05, solidPearlMat, 3.2);
  addMesh(group, new THREE.CylinderGeometry(0.025, 0.05, 1.15, 8), chromeMat, 0, 6.08, 1.65, { rx: -0.14 });

  // Aft cockpit lounge + teak beach club steps + swim platform + tender boat
  addMesh(group, new THREE.BoxGeometry(3.25, 0.1, 2.5), teakMat, 0, 2.08, 7.25, { cast: false });
  addMesh(group, new THREE.BoxGeometry(1.4, 0.1, 0.8), solidPearlMat, 0, 2.26, 7.15);
  addMesh(group, new THREE.BoxGeometry(2.1, 0.18, 0.85), creamMat, 0, 2.2, 7.9);
  [-1.32, 1.32].forEach((sx) => {
    addMesh(group, new THREE.BoxGeometry(0.58, 0.26, 0.65), teakMat, sx, 1.62, 8.9);
    addMesh(group, new THREE.BoxGeometry(0.58, 0.26, 0.65), teakMat, sx, 1.14, 9.45);
  });
  addMesh(group, new THREE.BoxGeometry(3.45, 0.18, 1.85), teakMat, 0, 0.66, 9.85, { cast: false });
  addRailings(group, [[-1.65, 0.75, 9.6], [-1.65, 0.75, 10.65], [1.65, 0.75, 10.65], [1.65, 0.75, 9.6]], 0.22, chromeMat, 1.2);

  // Detailed inflatable RIB tender parked on beach club swim platform + liferafts
  addDetailedRibTender(group, 0, 0.78, 10.0, Math.PI / 2, 1.05);
  addLiferaftCanister(group, -1.4, 3.3, 4.35, 0);
  addLiferaftCanister(group, 1.4, 3.3, 4.35, 0);
  addExteriorStaircase(group, 1.56, 2.1, 6.3, 3.28, 4.5, teakMat, chromeMat);
  addExteriorStaircase(group, -1.48, 3.28, 3.4, 4.32, 1.8, teakMat, chromeMat);
  addWhipAntenna(group, -1.05, 5.12, 1.7, 1.85, chromeMat);
  addWhipAntenna(group, 1.05, 5.12, 1.7, 1.85, chromeMat);
  addSternLightPole(group, 0, 0.75, 1.25, 10.65, chromeMat);
  addNavLights(group, [-1.56, 4.35, -2.5], [1.56, 4.35, -2.5], [0, 6.65, 1.72], [0, 1.25, 10.65]);
}

// ============================================================================
// 5. HARBOR ESCORT & OCEAN TOWING TUG
// ============================================================================
export function buildTugModel(group, isDark) {
  const blueTex = getHullTextures(isDark ? 0x0369a1 : 0x0284c7, { weathering: 0.28, repeatX: 2 });
  const redTex = getHullTextures(isDark ? 0x5c1711 : 0x822419, { weathering: 0.35, repeatX: 2 });
  const hullMat = new THREE.MeshStandardMaterial({ map: blueTex.map, bumpMap: blueTex.bumpMap, bumpScale: 0.025, roughness: 0.42, metalness: 0.18 });
  const bottomMat = new THREE.MeshStandardMaterial({ map: redTex.map, roughness: 0.55 });
  const yellowMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.36, metalness: 0.2 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x151517, roughness: 0.88, metalness: 0.04 });
  const deckMat = new THREE.MeshStandardMaterial({ map: getWorkDeckTexture(0x374151, 2, 3), roughness: 0.72 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 });
  const glassMat = new THREE.MeshStandardMaterial({ map: getBridgeGlassTexture(6), roughness: 0.09, metalness: 0.82 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.42, metalness: 0.5 });
  const wireMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.42, metalness: 0.65 });

  // Muscular wide curved hull + rounded cruiser stern
  const lowerStations = [
    { z: 6.4, wb: 0.95, wm: 1.55, wt: 1.78, yb: 0.04, yt: 0.68 },
    { z: 3.0, wb: 1.85, wm: 2.02, wt: 2.08, yb: 0.0, yt: 0.68 },
    { z: -3.2, wb: 1.8, wm: 2.0, wt: 2.08, yb: 0.0, yt: 0.7 },
    { z: -6.8, wb: 1.05, wm: 1.38, wt: 1.62, yb: 0.04, yt: 0.74 },
    { z: -8.7, wb: 0.22, wm: 0.34, wt: 0.44, yb: 0.1, yt: 0.8 },
  ];
  addMesh(group, createLoftedHullGeometry(lowerStations), bottomMat);

  const upperStations = [
    { z: 6.4, wb: 1.78, wm: 1.88, wt: 1.92, yb: 0.68, yt: 2.0 },
    { z: 3.0, wb: 2.08, wm: 2.16, wt: 2.2, yb: 0.68, yt: 2.0 },
    { z: -0.8, wb: 2.08, wm: 2.16, wt: 2.22, yb: 0.69, yt: 2.0 },
    { z: -3.8, wb: 2.02, wm: 2.12, wt: 2.18, yb: 0.7, yt: 2.18 },
    { z: -6.8, wb: 1.62, wm: 1.82, wt: 1.96, yb: 0.74, yt: 2.45 },
    { z: -8.7, wb: 0.44, wm: 0.56, wt: 0.66, yb: 0.8, yt: 2.75 },
  ];
  addMesh(group, createLoftedHullGeometry(upperStations), hullMat);

  // High-visibility safety yellow sheer bulwark cap
  const sheerStations = upperStations.map((s) => ({ ...s, wb: s.wt * 0.99, wm: s.wt * 1.01, wt: s.wt * 1.02, yb: s.yt - 0.06, yt: s.yt + 0.18 }));
  addMesh(group, createLoftedHullGeometry(sheerStations, { capDeck: false, capBottom: false }), yellowMat);

  // Heavy ribbed cylindrical rubber bow push-fender + real stacked tire fenders on sides
  addMesh(group, new THREE.CylinderGeometry(0.42, 0.4, 2.35, 16), rubberMat, 0, 1.85, -8.92, { rx: -0.14 });
  addMesh(group, new THREE.SphereGeometry(0.42, 14, 12), rubberMat, 0, 2.95, -9.08);
  [-0.52, 0.52].forEach((bx) => {
    addMesh(group, new THREE.CylinderGeometry(0.28, 0.28, 1.5, 12), rubberMat, bx, 1.92, -8.72, { rx: -0.14 });
  });
  [-2.24, 2.24].forEach((sx) => {
    addMesh(group, new THREE.BoxGeometry(0.14, 0.28, 9.8), rubberMat, sx, 1.72, -0.1);
    addTireFenders(group, sx + Math.sign(sx) * 0.08, [-2.6, -1.3, 0.0, 1.3, 2.6, 3.9], 1.25, rubberMat);
  });

  // Working aft deck + twin-drum towing winch + curved yellow gob-eye arch + stern roller
  addMesh(group, new THREE.BoxGeometry(3.85, 0.12, 6.8), deckMat, 0, 2.02, 2.6, { cast: false });
  addMesh(group, new THREE.BoxGeometry(2.35, 0.36, 1.45), steelMat, 0, 2.22, 1.25);
  addMesh(group, new THREE.CylinderGeometry(0.56, 0.56, 1.5, 18), wireMat, 0, 2.75, 1.25, { rz: Math.PI / 2 });
  [-0.82, 0.0, 0.82].forEach((fx) => {
    addMesh(group, new THREE.CylinderGeometry(0.76, 0.76, 0.09, 18), yellowMat, fx, 2.75, 1.25, { rz: Math.PI / 2 });
  });
  addMesh(group, new THREE.TorusGeometry(1.75, 0.1, 10, 24, Math.PI), yellowMat, 0, 2.48, 4.15, { rx: Math.PI / 2 });
  addMesh(group, new THREE.CylinderGeometry(0.22, 0.22, 2.45, 14), steelMat, 0, 2.1, 6.45, { rz: Math.PI / 2 });

  // Superstructure + 360° panoramic elevated wheelhouse + liferaft canisters
  addMesh(group, new THREE.BoxGeometry(3.25, 1.05, 4.35), whiteMat, 0, 2.6, -2.25);
  [-1.68, 1.68].forEach((lx) => {
    addMesh(group, new THREE.CylinderGeometry(0.22, 0.22, 0.52, 12), whiteMat, lx, 3.3, -1.65, { rx: Math.PI / 2 });
  });
  addMesh(group, new THREE.BoxGeometry(2.85, 1.18, 2.65), whiteMat, 0, 3.7, -2.3);
  addMesh(group, new THREE.BoxGeometry(2.65, 0.65, 0.08), glassMat, 0, 3.82, -3.64, { rx: 0.12, cast: false });
  addMesh(group, new THREE.BoxGeometry(2.65, 0.65, 0.08), glassMat, 0, 3.82, -0.96, { cast: false });
  [-1.44, 1.44].forEach((gx) => {
    addMesh(group, new THREE.BoxGeometry(0.08, 0.65, 2.4), glassMat, gx, 3.82, -2.3, { cast: false });
  });

  // Roof mast, rotating radar, FiFi fire-fighting water cannons, searchlights, liferafts & twin stacks
  addMesh(group, new THREE.BoxGeometry(3.05, 0.12, 2.85), whiteMat, 0, 4.32, -2.3);
  addRailings(group, [[-1.45, 4.38, -3.6], [1.45, 4.38, -3.6], [1.45, 4.38, -1.0], [-1.45, 4.38, -1.0], [-1.45, 4.38, -3.6]], 0.2, steelMat, 1.4);
  addFiFiMonitor(group, -1.15, 4.38, -3.2, 0);
  addFiFiMonitor(group, 1.15, 4.38, -3.2, 0);
  addLiferaftCanister(group, -1.78, 3.12, -2.6, Math.PI / 2);
  addLiferaftCanister(group, 1.78, 3.12, -2.6, -Math.PI / 2);
  addLifeRing(group, -1.66, 2.75, -1.05, Math.PI / 2);
  addLifeRing(group, 1.66, 2.75, -1.05, Math.PI / 2);
  addDeckDoor(group, -1.65, 2.42, -3.2, Math.PI / 2, steelMat, whiteMat);
  addDeckDoor(group, 1.65, 2.42, -3.2, -Math.PI / 2, steelMat, whiteMat);
  addWhipAntenna(group, -1.15, 4.38, -1.35, 1.7, steelMat);
  addWhipAntenna(group, 1.15, 4.38, -1.35, 1.5, steelMat);
  addMesh(group, new THREE.CylinderGeometry(0.06, 0.1, 1.75, 10), steelMat, 0, 5.18, -2.3);
  addRotatingRadar(group, 0, 5.95, -2.3, 1.15, whiteMat, 3.1);
  [-0.85, 0.85].forEach((sx) => {
    addMesh(group, new THREE.CylinderGeometry(0.13, 0.13, 0.24, 12), yellowMat, sx, 4.5, -3.45, { rx: Math.PI / 2 });
  });

  // Solid engine exhaust plinth firmly seated on aft deck + twin coaxial tug stacks
  addMesh(group, new THREE.BoxGeometry(2.85, 1.15, 1.25), whiteMat, 0, 2.6, -0.05);
  addCasingDetails(group, 2.85, 1.15, 1.25, 0, 2.6, -0.05, rubberMat, steelMat);
  [-1.02, 1.02].forEach((fx) => {
    addFunnelAssembly(group, {
      x: fx,
      baseY: 3.14,
      z: -0.08,
      bottomRadius: 0.31,
      topRadius: 0.25,
      height: 2.05,
      bodyMat: yellowMat,
      stripeMat: hullMat,
      capMat: rubberMat,
      exhaustMat: steelMat,
      pipes: 1,
      rake: 0.06,
      scaleZ: 1.28,
    });
  });

  // Grounded stern light pedestal mounted atop the yellow gob-eye towing arch
  addSternLightPole(group, 0, 2.48, 2.78, 5.9, steelMat);
  addNavLights(group, [-1.52, 4.42, -3.55], [1.52, 4.42, -3.55], [0, 5.45, -2.3], [0, 2.78, 5.9]);
}

// ============================================================================
// 6. OCEANIC COMMERCIAL STERN TRAWLER
// ============================================================================
export function buildFishingModel(group, isDark) {
  const greenTex = getHullTextures(isDark ? 0x15803d : 0x16a34a, { weathering: 0.34, repeatX: 3 });
  const redTex = getHullTextures(isDark ? 0x5c1711 : 0x7f1d1d, { weathering: 0.35, repeatX: 3 });
  const hullMat = new THREE.MeshStandardMaterial({ map: greenTex.map, bumpMap: greenTex.bumpMap, bumpScale: 0.03, roughness: 0.46, metalness: 0.16 });
  const bottomMat = new THREE.MeshStandardMaterial({ map: redTex.map, roughness: 0.55 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 });
  const yellowMat = new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.36, metalness: 0.2 });
  const deckMat = new THREE.MeshStandardMaterial({ map: getWorkDeckTexture(0x2f3a48, 2, 4), roughness: 0.72 });
  const netMat = new THREE.MeshStandardMaterial({ color: 0x064e3b, roughness: 0.85 });
  const glassMat = new THREE.MeshStandardMaterial({ map: getBridgeGlassTexture(5), roughness: 0.09, metalness: 0.82 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.42, metalness: 0.5 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x151517, roughness: 0.88 });

  // Curved flared trawler hull
  const lowerStations = [
    { z: 7.8, wb: 0.9, wm: 1.45, wt: 1.65, yb: 0.04, yt: 0.68 },
    { z: 4.0, wb: 1.68, wm: 1.88, wt: 1.94, yb: 0.0, yt: 0.68 },
    { z: -4.2, wb: 1.6, wm: 1.82, wt: 1.9, yb: 0.0, yt: 0.7 },
    { z: -8.2, wb: 0.85, wm: 1.2, wt: 1.42, yb: 0.04, yt: 0.75 },
    { z: -10.3, wb: 0.1, wm: 0.18, wt: 0.24, yb: 0.1, yt: 0.82 },
  ];
  addMesh(group, createLoftedHullGeometry(lowerStations), bottomMat);

  const upperStations = [
    { z: 7.8, wb: 1.65, wm: 1.72, wt: 1.76, yb: 0.68, yt: 1.99 },
    { z: 4.0, wb: 1.94, wm: 2.0, wt: 2.04, yb: 0.68, yt: 1.99 },
    { z: -1.8, wb: 1.92, wm: 2.0, wt: 2.04, yb: 0.69, yt: 2.0 },
    { z: -4.2, wb: 1.9, wm: 1.98, wt: 2.04, yb: 0.7, yt: 2.18 },
    { z: -8.2, wb: 1.42, wm: 1.65, wt: 1.84, yb: 0.75, yt: 2.52 },
    { z: -10.3, wb: 0.24, wm: 0.36, wt: 0.48, yb: 0.82, yt: 2.86 },
  ];
  addMesh(group, createLoftedHullGeometry(upperStations), hullMat);

  const stripeStations = upperStations.map((s) => ({ ...s, wb: s.wt * 0.99, wm: s.wt * 1.008, wt: s.wt * 1.014, yb: s.yt - 0.1, yt: s.yt + 0.06 }));
  addMesh(group, createLoftedHullGeometry(stripeStations, { capDeck: false, capBottom: false }), whiteMat, 0, 0, 0, { cast: false });

  [-2.06, 2.06].forEach((sx) => {
    addTireFenders(group, sx, [-2.0, 0.0, 2.0, 4.0], 1.32, rubberMat);
  });

  // Working trawl deck, fish hold hatch & stacked deck crates
  addMesh(group, new THREE.BoxGeometry(3.6, 0.12, 9.2), deckMat, 0, 2.02, 2.8, { cast: false });
  addMesh(group, new THREE.BoxGeometry(1.9, 0.26, 1.9), whiteMat, 0, 2.16, 2.2);
  addMesh(group, new THREE.BoxGeometry(1.68, 0.1, 1.68), yellowMat, 0, 2.34, 2.2);
  [[-1.3, 2.18, 0.4], [-1.3, 2.42, 0.4], [1.3, 2.18, 0.65]].forEach(([bx, by, bz], i) => {
    addMesh(group, new THREE.BoxGeometry(0.45, 0.22, 0.6), new THREE.MeshStandardMaterial({ color: i === 2 ? 0xf97316 : 0x0284c7, roughness: 0.45 }), bx, by, bz);
  });

  // Forward whaleback deck, cabin & reverse-raked trawler wheelhouse
  addBowerAnchors(group, 1.02, 1.95, -9.2, steelMat);
  addMesh(group, new THREE.BoxGeometry(2.95, 1.15, 3.8), whiteMat, 0, 2.65, -3.35);
  addMesh(group, new THREE.BoxGeometry(2.6, 0.98, 2.45), whiteMat, 0, 3.7, -3.55);
  addMesh(group, new THREE.BoxGeometry(2.4, 0.48, 0.08), glassMat, 0, 3.82, -4.78, { rx: 0.18, cast: false });
  [-1.31, 1.31].forEach((gx) => {
    addMesh(group, new THREE.BoxGeometry(0.08, 0.48, 2.05), glassMat, gx, 3.82, -3.55, { cast: false });
  });

  // Tripod aluminum radar mast + rotating scanner + fishing light bar + liferafts & life rings
  addMesh(group, new THREE.CylinderGeometry(0.06, 0.09, 2.0, 10), steelMat, 0, 5.18, -3.45);
  addRotatingRadar(group, 0, 6.08, -3.45, 1.1, whiteMat, 3.0);
  addFloodlightBar(group, 0, 5.25, 7.05, Math.PI, steelMat);
  addFloodlightBar(group, 0, 4.28, -2.5, 0, steelMat);
  addLiferaftCanister(group, -1.32, 3.24, -2.2, 0);
  addLifeRing(group, -1.49, 2.75, -3.6, Math.PI / 2);
  addLifeRing(group, 1.49, 2.75, -3.6, Math.PI / 2);
  addWhipAntenna(group, -1.05, 4.2, -2.6, 1.85, steelMat);
  addWhipAntenna(group, 1.05, 4.2, -2.6, 1.65, steelMat);
  // Trawler wheelhouse brow visor
  addMesh(group, new THREE.BoxGeometry(2.74, 0.07, 0.34), whiteMat, 0, 4.18, -4.78, { cast: false });
  // Port & starboard hanging steel otter-board trawl doors at stern quarters
  [-1.82, 1.82].forEach((tx) => {
    addMesh(group, new THREE.BoxGeometry(0.08, 0.85, 1.25), steelMat, tx, 2.28, 6.1, { rz: Math.sign(tx) * 0.14 });
  });
  // Grounded trawler funnel with flanged collar on cabin roof
  addMesh(group, new THREE.BoxGeometry(0.76, 0.14, 0.92), steelMat, 0.95, 3.24, -2.05);
  addFunnelAssembly(group, {
    x: 0.95,
    baseY: 3.28,
    z: -2.05,
    bottomRadius: 0.28,
    topRadius: 0.22,
    height: 1.38,
    bodyMat: hullMat,
    stripeMat: whiteMat,
    capMat: steelMat,
    exhaustMat: rubberMat,
    pipes: 1,
    rake: 0.06,
    scaleZ: 1.25,
  });

  // Twin net winch drums loaded with dark mesh netting
  [-0.85, 0.85].forEach((wx) => {
    addMesh(group, new THREE.BoxGeometry(0.85, 0.65, 0.85), steelMat, wx, 2.38, 4.7);
    addMesh(group, new THREE.CylinderGeometry(0.42, 0.42, 0.72, 16), netMat, wx, 2.55, 4.7, { rz: Math.PI / 2 });
  });

  // Towering stern A-frame trawl gantry + pulley sheaves + warp cables
  [-1.55, 1.55].forEach((gx, i) => {
    addMesh(group, new THREE.CylinderGeometry(0.1, 0.13, 3.7, 10), yellowMat, gx, 3.6, 7.25, { rz: i === 0 ? -0.14 : 0.14 });
    addMesh(group, new THREE.CylinderGeometry(0.055, 0.065, 2.5, 8), yellowMat, gx, 3.15, 6.2, { rx: 0.48 });
  });
  addMesh(group, new THREE.BoxGeometry(2.65, 0.2, 0.26), yellowMat, 0, 5.35, 7.25);
  [-0.78, 0.78].forEach((px) => {
    addMesh(group, new THREE.CylinderGeometry(0.18, 0.18, 0.14, 12), steelMat, px, 5.05, 7.25, { rx: Math.PI / 2 });
    addMesh(group, new THREE.CylinderGeometry(0.02, 0.02, 2.6, 6), steelMat, px, 3.75, 6.05, { rx: 0.72, cast: false });
  });

  // Hinged port & starboard lattice outrigger booms + stay cables
  [-1, 1].forEach((side) => {
    addMesh(group, new THREE.CylinderGeometry(0.04, 0.08, 4.9, 8), steelMat, side * 2.6, 3.75, -1.25, { rz: side * 0.85, rx: -0.1 });
    addMesh(group, new THREE.CylinderGeometry(0.015, 0.015, 3.8, 6), steelMat, side * 1.9, 4.65, -2.2, { rz: side * 1.05, ry: -side * 0.42, cast: false });
  });

  addRailings(group, [[-1.92, 2.1, 6.8], [-1.92, 2.1, -4.2], [-1.62, 2.48, -8.2], [0, 2.86, -10.1], [1.62, 2.48, -8.2], [1.92, 2.1, -4.2], [1.92, 2.1, 6.8]], 0.24, steelMat, 1.8);
  addNavLights(group, [-1.38, 3.92, -4.45], [1.38, 3.92, -4.45], [0, 5.5, -3.45], [0, 5.48, 7.25]);
}

// ============================================================================
// 7. MODERN PERFORMANCE CRUISING SAILBOAT (SLOOP)
// ============================================================================
export function buildSailboatModel(group, isDark) {
  const hullTex = getHullTextures(isDark ? 0x1e3a5f : 0xf8fafc, { weathering: 0.03, repeatX: 2, portholes: true });
  const hullMat = new THREE.MeshStandardMaterial({ map: hullTex.map, roughness: 0.16, metalness: 0.08 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.18, metalness: 0.06 });
  const bottomMat = new THREE.MeshStandardMaterial({ color: isDark ? 0x0b1220 : 0x1e293b, roughness: 0.36, metalness: 0.12 });
  const stripeMat = new THREE.MeshStandardMaterial({ color: 0xff4d15, roughness: 0.25, metalness: 0.15 });
  const teakMat = new THREE.MeshStandardMaterial({ map: getTeakDeckTexture(2, 6), roughness: 0.56, metalness: 0.04 });
  const glassMat = new THREE.MeshStandardMaterial({ map: getBridgeGlassTexture(6), roughness: 0.06, metalness: 0.88 });
  const carbonMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.32, metalness: 0.65 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.2, metalness: 0.9 });
  const wireMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.3, metalness: 0.82 });
  const sailMat = new THREE.MeshStandardMaterial({
    map: getSailTexture(isDark),
    roughness: 0.42,
    metalness: 0.04,
    side: THREE.DoubleSide,
  });

  // Sleek wide-beam modern performance cruising hull with plumb bow & chined stern
  const lowerStations = [
    { z: 8.4, wb: 0.72, wm: 1.55, wt: 1.72, yb: 0.18, yt: 0.52 },
    { z: 4.5, wb: 0.85, wm: 1.82, wt: 2.02, yb: 0.0, yt: 0.52 },
    { z: 0.0, wb: 0.78, wm: 1.75, wt: 1.98, yb: -0.05, yt: 0.52 },
    { z: -4.8, wb: 0.38, wm: 1.05, wt: 1.32, yb: 0.0, yt: 0.54 },
    { z: -8.8, wb: 0.04, wm: 0.16, wt: 0.22, yb: 0.08, yt: 0.6 },
  ];
  addMesh(group, createLoftedHullGeometry(lowerStations), bottomMat);

  // Crisp accent boot stripe
  const stripeStations = lowerStations.map((s) => ({
    ...s,
    wb: s.wt * 0.99,
    wm: s.wt * 1.008,
    wt: s.wt * 1.014,
    yb: s.yt - 0.02,
    yt: s.yt + 0.1,
  }));
  addMesh(group, createLoftedHullGeometry(stripeStations, { capDeck: false, capBottom: false }), stripeMat, 0, 0, 0, { cast: false });

  // Flared topsides with recessed salon windows
  const upperStations = [
    { z: 8.4, wb: 1.72, wm: 1.84, wt: 1.86, yb: 0.62, yt: 1.62 },
    { z: 4.5, wb: 2.02, wm: 2.15, wt: 2.18, yb: 0.62, yt: 1.7 },
    { z: 0.0, wb: 1.98, wm: 2.12, wt: 2.16, yb: 0.62, yt: 1.78 },
    { z: -4.8, wb: 1.32, wm: 1.56, wt: 1.66, yb: 0.64, yt: 1.9 },
    { z: -9.0, wb: 0.2, wm: 0.26, wt: 0.32, yb: 0.68, yt: 2.05 },
  ];
  addMesh(group, createLoftedHullGeometry(upperStations), hullMat);

  // Planked teak deck
  const deckStations = upperStations.map((s) => ({
    ...s,
    wb: s.wt * 0.94,
    wm: s.wt * 0.94,
    wt: s.wt * 0.94,
    yb: s.yt - 0.04,
    yt: s.yt + 0.05,
  }));
  addMesh(group, createLoftedHullGeometry(deckStations), teakMat, 0, 0, 0, { cast: false });

  // Deep fin keel with lead torpedo bulb + balanced spade rudder
  addMesh(group, new THREE.BoxGeometry(0.2, 2.2, 1.45), bottomMat, 0, -1.05, -0.4, { rx: 0.14 });
  const bulbGeo = new THREE.CapsuleGeometry(0.26, 1.6, 8, 12);
  bulbGeo.rotateX(Math.PI / 2);
  addMesh(group, bulbGeo, bottomMat, 0, -2.2, -0.35);
  addMesh(group, new THREE.BoxGeometry(0.12, 1.25, 0.55), bottomMat, 0, -0.4, 7.6, { rx: 0.1 });

  // Carbon bowsprit for asymmetric spinnaker/code zero
  addMesh(group, new THREE.CylinderGeometry(0.06, 0.09, 2.0, 10), carbonMat, 0, 2.12, -9.8, { rx: Math.PI / 2 + 0.06 });

  // Sculpted low-profile modern coachroof + wraparound panoramic cabin glazing
  addMesh(group, new THREE.BoxGeometry(2.35, 0.62, 6.2), whiteMat, 0, 2.05, -0.6);
  addMesh(group, new THREE.BoxGeometry(2.15, 0.12, 5.4), whiteMat, 0, 2.4, -0.5);
  [-1.18, 1.18].forEach((sx) => {
    addMesh(group, new THREE.BoxGeometry(0.06, 0.34, 4.6), glassMat, sx, 2.1, -0.55, { cast: false });
  });
  addMesh(group, new THREE.BoxGeometry(2.05, 0.34, 0.08), glassMat, 0, 2.14, -3.72, { rx: -0.42, cast: false });
  // Flush foredeck hatches
  [-5.2, -6.8].forEach((hz) => {
    addMesh(group, new THREE.BoxGeometry(0.85, 0.08, 0.85), glassMat, 0, 1.98, hz, { cast: false });
  });

  // Modern recessed cockpit, table, twin carbon helm wheels, sheet winches & coachroof dodger
  addMesh(group, new THREE.BoxGeometry(2.9, 0.1, 4.6), teakMat, 0, 1.72, 5.6, { cast: false });
  // Protective curved sprayhood dodger over companionway
  const dodgerMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.72 });
  addMesh(group, new THREE.BoxGeometry(1.75, 0.52, 0.95), dodgerMat, 0, 2.52, 2.25, { rx: 0.25 });
  addMesh(group, new THREE.BoxGeometry(1.55, 0.28, 0.06), glassMat, 0, 2.56, 1.76, { rx: 0.25, cast: false });
  [-1.25, 1.25].forEach((bx) => {
    addMesh(group, new THREE.BoxGeometry(0.55, 0.32, 3.2), whiteMat, bx, 1.9, 4.6);
    // Chrome self-tailing sheet winches
    [3.55, 5.15].forEach((wz) => {
      addMesh(group, new THREE.CylinderGeometry(0.11, 0.13, 0.22, 12), steelMat, bx * 1.1, 2.16, wz, { cast: false });
      addMesh(group, new THREE.CylinderGeometry(0.13, 0.13, 0.04, 12), carbonMat, bx * 1.1, 2.28, wz, { cast: false });
    });
  });
  addMesh(group, new THREE.BoxGeometry(0.75, 0.38, 1.8), teakMat, 0, 1.92, 4.5);
  // Subtle solar strip on forward coachroof
  addMesh(group, new THREE.BoxGeometry(1.25, 0.05, 1.45), new THREE.MeshStandardMaterial({ map: getSolarPanelTexture(), roughness: 0.18, metalness: 0.65 }), 0, 2.48, -1.0, { cast: false });
  // Radar radome mounted on mast front bracket
  addMesh(group, new THREE.CylinderGeometry(0.32, 0.34, 0.18, 16), whiteMat, 0, 7.6, -1.96);
  addLifeRing(group, -1.78, 1.92, 7.85, Math.PI / 2);
  [-0.95, 0.95].forEach((hx) => {
    addMesh(group, new THREE.BoxGeometry(0.32, 0.88, 0.32), whiteMat, hx, 2.15, 6.75);
    addMesh(group, new THREE.TorusGeometry(0.46, 0.036, 8, 22), carbonMat, hx, 2.45, 7.05);
    addMesh(group, new THREE.CylinderGeometry(0.025, 0.025, 0.9, 6), steelMat, hx, 2.45, 7.05, { rz: Math.PI / 2, cast: false });
    addMesh(group, new THREE.CylinderGeometry(0.025, 0.025, 0.9, 6), steelMat, hx, 2.45, 7.05, { cast: false });
  });

  // Stanchions, lifelines, bow pulpit & stern pushpit
  addRailings(group, [
    [-1.78, 1.66, 8.2], [-2.08, 1.74, 4.5], [-2.06, 1.82, 0.0],
    [-1.58, 1.94, -4.8], [-0.28, 2.08, -8.8], [0.28, 2.08, -8.8],
    [1.58, 1.94, -4.8], [2.06, 1.82, 0.0], [2.08, 1.74, 4.5], [1.78, 1.66, 8.2]
  ], 0.5, steelMat, 1.8);

  // Tall tapered carbon mast, dual swept spreaders & boom
  const mastBaseY = 2.35;
  const mastH = 17.5;
  const mastTopY = mastBaseY + mastH;
  const mastZ = -1.65;
  addMesh(group, new THREE.CylinderGeometry(0.09, 0.17, mastH, 12), carbonMat, 0, mastBaseY + mastH / 2, mastZ);
  // Swept-back aluminum spreaders
  [8.4, 13.4].forEach((sy, i) => {
    const span = i === 0 ? 3.55 : 2.4;
    addMesh(group, new THREE.BoxGeometry(span, 0.08, 0.14), steelMat, 0, sy, mastZ + 0.16);
  });
  // Carbon boom
  const boomY = 4.15;
  const boomLen = 7.4;
  addMesh(group, new THREE.CylinderGeometry(0.09, 0.11, boomLen, 10), carbonMat, 0, boomY, mastZ + boomLen / 2, { rx: Math.PI / 2 });
  // Boom vang strut
  addRiggingCable(group, [0, 2.75, mastZ + 0.1], [0, boomY - 0.06, mastZ + 2.2], 0.045, steelMat);

  // Standing rigging (forestay, backstay, shrouds)
  addRiggingCable(group, [0, mastTopY - 0.25, mastZ], [0, 2.15, -9.0], 0.024, wireMat);
  addRiggingCable(group, [0, mastTopY - 0.1, mastZ], [0, 1.75, 8.3], 0.022, wireMat);
  [-1.92, 1.92].forEach((sx) => {
    addRiggingCable(group, [0, mastTopY - 0.8, mastZ], [sx * 0.92, 8.4, mastZ + 0.16], 0.018, wireMat);
    addRiggingCable(group, [sx * 0.92, 8.4, mastZ + 0.16], [sx, 1.78, -0.55], 0.022, wireMat);
    addRiggingCable(group, [0, 13.4, mastZ], [sx * 0.62, 13.4, mastZ + 0.16], 0.016, wireMat);
    addRiggingCable(group, [sx * 0.62, 13.4, mastZ + 0.16], [sx * 0.95, 1.78, -1.2], 0.018, wireMat);
  });

  // Sculpted cambered 3D mainsail & furling jib
  const mainSailGeo = createCurvedSailGeometry(
    new THREE.Vector3(0, boomY + 0.12, mastZ + 0.12),
    new THREE.Vector3(0.45, boomY + 0.16, mastZ + boomLen - 0.25),
    new THREE.Vector3(0, mastTopY - 0.35, mastZ + 0.08),
    0.72,
    8,
    18
  );
  addMesh(group, mainSailGeo, sailMat, 0, 0, 0, { cast: true, receive: true });

  const jibGeo = createCurvedSailGeometry(
    new THREE.Vector3(0, 2.38, -8.8),
    new THREE.Vector3(1.18, 3.35, -2.55),
    new THREE.Vector3(0, mastTopY - 1.15, mastZ - 0.14),
    0.58,
    7,
    16
  );
  addMesh(group, jibGeo, sailMat, 0, 0, 0, { cast: true, receive: true });

  // Masthead anemometer, VHF whip antenna & navigation lights
  addMesh(group, new THREE.CylinderGeometry(0.022, 0.028, 0.75, 8), steelMat, 0, mastTopY + 0.35, mastZ, { cast: false });
  addWhipAntenna(group, 0.18, mastTopY, mastZ, 1.1, steelMat);
  addNavLights(group, [-0.55, 2.22, -8.4], [0.55, 2.22, -8.4], [0, mastTopY + 0.72, mastZ], [0, 2.25, 8.2]);
}

// ============================================================================
// 8. MODERN LUXURY CATAMARAN (TWIN-HULL MULTIHULL)
// ============================================================================
export function buildCatamaranModel(group, isDark) {
  const hullTex = getHullTextures(0xfbfcfe, { weathering: 0.03, repeatX: 2, portholes: true });
  const hullMat = new THREE.MeshStandardMaterial({ map: hullTex.map, roughness: 0.15, metalness: 0.08 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xfbfcfe, roughness: 0.16, metalness: 0.08 });
  const bottomMat = new THREE.MeshStandardMaterial({ color: isDark ? 0x0b1220 : 0x172554, roughness: 0.34, metalness: 0.1 });
  const tealStripeMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.24, metalness: 0.32 });
  const teakMat = new THREE.MeshStandardMaterial({ map: getTeakDeckTexture(2, 5), roughness: 0.56, metalness: 0.04 });
  const glassMat = new THREE.MeshStandardMaterial({ map: getBridgeGlassTexture(8), roughness: 0.06, metalness: 0.88 });
  const carbonMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.34, metalness: 0.62 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.22, metalness: 0.9 });
  const wireMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.3, metalness: 0.82 });
  const netMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9, wireframe: true });
  const solarMat = new THREE.MeshStandardMaterial({ map: getSolarPanelTexture(), roughness: 0.18, metalness: 0.72 });
  const cushionMat = new THREE.MeshStandardMaterial({ color: 0xf1ece2, roughness: 0.68 });
  const sailMat = new THREE.MeshStandardMaterial({
    map: getSailTexture(isDark),
    roughness: 0.42,
    metalness: 0.04,
    side: THREE.DoubleSide,
  });

  // Twin parallel sleek wave-piercing hulls (demihulls / amas)
  const lowerAmaStations = [
    { z: 8.2, wb: 0.48, wm: 0.72, wt: 0.82, yb: 0.04, yt: 0.54 },
    { z: 3.5, wb: 0.56, wm: 0.86, wt: 0.96, yb: 0.0, yt: 0.54 },
    { z: -2.0, wb: 0.52, wm: 0.84, wt: 0.94, yb: 0.0, yt: 0.54 },
    { z: -6.8, wb: 0.25, wm: 0.48, wt: 0.6, yb: 0.02, yt: 0.58 },
    { z: -9.8, wb: 0.03, wm: 0.08, wt: 0.12, yb: 0.06, yt: 0.64 },
  ];
  const upperAmaStations = [
    { z: 8.2, wb: 0.82, wm: 0.92, wt: 0.94, yb: 0.63, yt: 1.98 },
    { z: 3.5, wb: 0.96, wm: 1.08, wt: 1.12, yb: 0.63, yt: 2.08 },
    { z: -2.0, wb: 0.94, wm: 1.08, wt: 1.12, yb: 0.63, yt: 2.18 },
    { z: -6.8, wb: 0.6, wm: 0.78, wt: 0.88, yb: 0.66, yt: 2.28 },
    { z: -9.8, wb: 0.12, wm: 0.18, wt: 0.24, yb: 0.7, yt: 2.38 },
  ];
  const stripeStations = lowerAmaStations.map((s) => ({
    ...s,
    wb: s.wt * 0.99,
    wm: s.wt * 1.008,
    wt: s.wt * 1.014,
    yb: s.yt - 0.02,
    yt: s.yt + 0.1,
  }));

  [-2.55, 2.55].forEach((hx) => {
    const hullGroup = new THREE.Group();
    hullGroup.position.x = hx;
    addMesh(hullGroup, createLoftedHullGeometry(lowerAmaStations), bottomMat);
    addMesh(hullGroup, createLoftedHullGeometry(stripeStations, { capDeck: false, capBottom: false }), tealStripeMat, 0, 0, 0, { cast: false });
    addMesh(hullGroup, createLoftedHullGeometry(upperAmaStations), hullMat);
    // Sleek dark continuous hull glazing
    const side = Math.sign(hx);
    addMesh(hullGroup, new THREE.BoxGeometry(0.06, 0.36, 9.2), glassMat, side * 1.08, 1.48, -0.4, { cast: false });
    // Aft transom teak swim steps + low swim platform
    addMesh(hullGroup, new THREE.BoxGeometry(1.48, 0.16, 1.0), teakMat, 0, 0.68, 8.65, { cast: false });
    addMesh(hullGroup, new THREE.BoxGeometry(1.2, 0.22, 0.55), teakMat, 0, 1.18, 8.35);
    addMesh(hullGroup, new THREE.BoxGeometry(1.2, 0.22, 0.55), teakMat, 0, 1.62, 8.05);
    group.add(hullGroup);
  });

  // Elevated bridgedeck spanning cleanly between twin hulls (open airy tunnel above water)
  addMesh(group, new THREE.BoxGeometry(5.3, 0.72, 11.4), whiteMat, 0, 1.88, 0.85);
  addMesh(group, new THREE.BoxGeometry(4.95, 0.1, 10.6), teakMat, 0, 2.28, 1.25, { cast: false });

  // Forward crossbeam, carbon bowsprit & woven trampoline net between the twin bows
  addMesh(group, new THREE.BoxGeometry(5.1, 0.28, 0.42), whiteMat, 0, 2.15, -8.35);
  addMesh(group, new THREE.CylinderGeometry(0.065, 0.09, 2.2, 10), carbonMat, 0, 2.26, -9.45, { rx: Math.PI / 2 + 0.04 });
  addMesh(group, new THREE.PlaneGeometry(3.45, 3.6, 10, 10), netMat, 0, 2.1, -6.55, { rx: -Math.PI / 2, cast: false });

  // Forward cockpit lounge & recessed sunpads
  addMesh(group, new THREE.BoxGeometry(3.6, 0.18, 1.7), cushionMat, 0, 2.38, -3.7);
  addMesh(group, new THREE.BoxGeometry(3.2, 0.26, 0.4), whiteMat, 0, 2.48, -4.55);

  // Modern architectural panoramic glass main salon + sculpted cantilevered roof
  addMesh(group, new THREE.BoxGeometry(4.75, 1.48, 6.2), glassMat, 0, 3.04, 0.1);
  // Crisp structural pillars framing panoramic glass
  [[-2.38, -2.98], [2.38, -2.98], [-2.38, 3.18], [2.38, 3.18]].forEach(([px, pz]) => {
    addMesh(group, new THREE.BoxGeometry(0.18, 1.54, 0.2), whiteMat, px, 3.04, pz);
  });
  addMesh(group, new THREE.BoxGeometry(5.35, 0.24, 9.8), whiteMat, 0, 3.88, 1.65);
  // Aft cockpit lounge beneath cantilevered hardtop + twin aft support struts
  [-2.3, 2.3].forEach((sx) => {
    addMesh(group, new THREE.BoxGeometry(0.16, 1.56, 0.2), whiteMat, sx, 3.06, 6.2);
  });
  addMesh(group, new THREE.BoxGeometry(3.8, 0.22, 1.2), cushionMat, 0, 2.42, 5.55);
  addMesh(group, new THREE.BoxGeometry(1.9, 0.14, 1.1), teakMat, 0, 2.66, 4.35);

  // Flybridge sundeck, solar panel array, helm console & lounge
  addMesh(group, new THREE.BoxGeometry(4.4, 0.12, 6.6), teakMat, 0, 4.04, 1.45, { cast: false });
  addMesh(group, new THREE.BoxGeometry(1.65, 0.62, 0.72), whiteMat, 0.85, 4.36, -0.55);
  addMesh(group, new THREE.BoxGeometry(2.6, 0.18, 1.7), cushionMat, -0.4, 4.2, 2.65);
  // Sleek solar array mounted flush along aft hardtop extension
  [-1.1, 1.1].forEach((sx) => {
    addMesh(group, new THREE.BoxGeometry(1.85, 0.06, 1.85), solarMat, sx, 4.06, 5.25, { cast: false });
  });
  addRailings(group, [
    [-2.28, 4.06, -1.7], [-2.28, 4.06, 4.7], [2.28, 4.06, 4.7], [2.28, 4.06, -1.7]
  ], 0.44, steelMat, 1.6);

  // Outer deck lifelines & bow pulpits
  [-3.42, 3.42].forEach((rx) => {
    addRailings(group, [
      [rx * 0.9, 2.04, 7.6], [rx * 1.02, 2.15, 3.5], [rx * 1.02, 2.24, -2.0], [rx * 0.94, 2.38, -7.2]
    ], 0.46, steelMat, 1.9);
  });

  // Carbon mast, swept spreaders & sculpted twin-hull cruising sails
  const mastBaseY = 4.0;
  const mastH = 16.2;
  const mastTopY = mastBaseY + mastH;
  const mastZ = -1.85;
  addMesh(group, new THREE.CylinderGeometry(0.1, 0.18, mastH, 12), carbonMat, 0, mastBaseY + mastH / 2, mastZ);
  [9.2, 14.0].forEach((sy, i) => {
    addMesh(group, new THREE.BoxGeometry(i === 0 ? 4.2 : 2.9, 0.09, 0.15), steelMat, 0, sy, mastZ + 0.18);
  });
  const boomY = 5.45;
  const boomLen = 7.1;
  addMesh(group, new THREE.CylinderGeometry(0.1, 0.12, boomLen, 10), carbonMat, 0, boomY, mastZ + boomLen / 2, { rx: Math.PI / 2 });

  // Standing rigging down to both hulls
  addRiggingCable(group, [0, mastTopY - 0.25, mastZ], [0, 2.35, -8.35], 0.025, wireMat);
  [-3.15, 3.15].forEach((sx) => {
    addRiggingCable(group, [0, mastTopY - 0.9, mastZ], [sx, 2.26, 0.3], 0.024, wireMat);
    addRiggingCable(group, [0, mastTopY - 0.35, mastZ], [sx * 0.85, 2.08, 6.2], 0.02, wireMat);
  });

  const catMainGeo = createCurvedSailGeometry(
    new THREE.Vector3(0, boomY + 0.14, mastZ + 0.14),
    new THREE.Vector3(0.55, boomY + 0.16, mastZ + boomLen - 0.25),
    new THREE.Vector3(0, mastTopY - 0.3, mastZ + 0.1),
    0.76,
    8,
    18
  );
  addMesh(group, catMainGeo, sailMat, 0, 0, 0, { cast: true, receive: true });

  const catJibGeo = createCurvedSailGeometry(
    new THREE.Vector3(0, 2.46, -8.3),
    new THREE.Vector3(1.45, 3.85, -2.75),
    new THREE.Vector3(0, mastTopY - 1.25, mastZ - 0.16),
    0.62,
    7,
    16
  );
  addMesh(group, catJibGeo, sailMat, 0, 0, 0, { cast: true, receive: true });

  addSatcomDome(group, -1.65, 4.12, -1.15, 0.22);
  addRotatingRadar(group, 1.55, 4.12, -1.15, 0.95, whiteMat, 3.0);
  // Stern stainless dinghy davits suspending a detailed inflatable RIB tender between twin hulls
  [-1.35, 1.35].forEach((dx) => {
    addMesh(group, new THREE.CylinderGeometry(0.045, 0.055, 1.15, 8), steelMat, dx, 2.55, 7.45, { rx: 0.45, cast: false });
  });
  addDetailedRibTender(group, 0, 2.02, 7.75, Math.PI / 2, 1.25);
  addLiferaftCanister(group, -2.05, 4.08, 4.2, 0);
  addLifeRing(group, 2.38, 3.06, 6.2, Math.PI / 2);
  addNavLights(group, [-3.05, 2.42, -9.2], [3.05, 2.42, -9.2], [0, mastTopY + 0.45, mastZ], [0, 4.2, 6.4]);
}

// ============================================================================
// 9. MODERN OCEAN PASSENGER / CRUISE SHIP
// ============================================================================
export function buildPassengerModel(group, isDark) {
  const navyTex = getHullTextures(isDark ? 0x0b172a : 0x0f2547, { weathering: 0.08, repeatX: 4, portholes: true });
  const hullMat = new THREE.MeshStandardMaterial({ map: navyTex.map, roughness: 0.24, metalness: 0.18 });
  const bottomMat = new THREE.MeshStandardMaterial({ color: isDark ? 0x5c1711 : 0x8b261d, roughness: 0.48, metalness: 0.1 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.2 });
  const accentStripeMat = new THREE.MeshStandardMaterial({ color: 0xff4d15, roughness: 0.28, metalness: 0.15 });
  const balconyTex = getCruiseBalconyTexture(5, 14, 0xf8fafc);
  const balconyMat = new THREE.MeshStandardMaterial({ map: balconyTex, roughness: 0.26, metalness: 0.22 });
  const glassMat = new THREE.MeshStandardMaterial({ map: getBridgeGlassTexture(10), roughness: 0.07, metalness: 0.88 });
  const teakMat = new THREE.MeshStandardMaterial({ map: getTeakDeckTexture(2, 7), roughness: 0.56, metalness: 0.04 });
  const poolMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.12, emissive: 0x0284c7, emissiveIntensity: 0.3 });
  const solariumMat = new THREE.MeshStandardMaterial({ color: 0xbae6fd, roughness: 0.08, metalness: 0.35, transparent: true, opacity: 0.72 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.38, metalness: 0.55 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.5 });

  // Long sleek cruise lower hull + bulbous bow
  const lowerStations = [
    { z: 12.2, wb: 1.4, wm: 1.92, wt: 2.08, yb: 0.05, yt: 0.7 },
    { z: 7.5, wb: 1.95, wm: 2.22, wt: 2.32, yb: 0.0, yt: 0.7 },
    { z: 0.0, wb: 2.02, wm: 2.28, wt: 2.38, yb: 0.0, yt: 0.7 },
    { z: -7.5, wb: 1.65, wm: 1.96, wt: 2.15, yb: 0.0, yt: 0.7 },
    { z: -11.4, wb: 0.72, wm: 1.08, wt: 1.28, yb: 0.04, yt: 0.74 },
    { z: -13.6, wb: 0.05, wm: 0.1, wt: 0.15, yb: 0.1, yt: 0.8 },
  ];
  addMesh(group, createLoftedHullGeometry(lowerStations), bottomMat);
  addBulbousBow(group, -13.9, 0.34, 0.42, 0.32, 1.05, bottomMat);

  // Crisp bright orange-red boot stripe
  const stripeStations = lowerStations.map((s) => ({
    ...s,
    wb: s.wt * 0.99,
    wm: s.wt * 1.006,
    wt: s.wt * 1.012,
    yb: s.yt - 0.02,
    yt: s.yt + 0.12,
  }));
  addMesh(group, createLoftedHullGeometry(stripeStations, { capDeck: false, capBottom: false }), accentStripeMat, 0, 0, 0, { cast: false });

  // Signature dark-navy swept cruise hull topsides
  const upperStations = [
    { z: 12.2, wb: 2.08, wm: 2.18, wt: 2.24, yb: 0.8, yt: 2.52 },
    { z: 7.5, wb: 2.32, wm: 2.38, wt: 2.42, yb: 0.8, yt: 2.52 },
    { z: 0.0, wb: 2.38, wm: 2.44, wt: 2.48, yb: 0.8, yt: 2.56 },
    { z: -7.5, wb: 2.15, wm: 2.24, wt: 2.32, yb: 0.8, yt: 2.66 },
    { z: -11.4, wb: 1.28, wm: 1.56, wt: 1.82, yb: 0.84, yt: 2.9 },
    { z: -13.6, wb: 0.15, wm: 0.3, wt: 0.44, yb: 0.9, yt: 3.18 },
  ];
  addMesh(group, createLoftedHullGeometry(upperStations), hullMat);

  // Promenade deck cap + recessed lifeboat bay + bow anchor detail
  addMesh(group, new THREE.BoxGeometry(4.56, 0.24, 19.6), whiteMat, 0, 2.62, 1.4, { cast: false });
  addBowerAnchors(group, 1.32, 2.25, -12.0, steelMat);
  addMesh(group, new THREE.CylinderGeometry(0.038, 0.055, 1.55, 8), whiteMat, 0, 3.85, -13.0);

  // Rows of orange SOLAS tender lifeboats tucked cleanly along promenade recess
  [-2.18, 2.18].forEach((sideX) => {
    const s = Math.sign(sideX);
    [-2.8, -0.6, 1.6, 3.8, 6.0].forEach((bz) => {
      addEnclosedLifeboat(group, sideX, 2.98, bz, s, 0.72);
    });
  });

  // Towering multi-deck panoramic stateroom balcony block
  addMesh(group, new THREE.BoxGeometry(4.35, 3.1, 18.2), balconyMat, 0, 4.78, 1.9);
  addMesh(group, new THREE.BoxGeometry(4.48, 0.18, 18.6), whiteMat, 0, 3.24, 1.9);
  addMesh(group, new THREE.BoxGeometry(4.46, 0.16, 18.4), whiteMat, 0, 6.38, 1.85);
  // Dark aft panoramic observation lounge glass wall
  addMesh(group, new THREE.BoxGeometry(4.0, 2.7, 0.08), glassMat, 0, 4.76, 11.02, { cast: false });

  // Stepped forward observation deck & iconic cantilevered cruise bridge wings
  addMesh(group, new THREE.BoxGeometry(4.15, 0.85, 3.6), whiteMat, 0, 6.84, -6.2);
  addMesh(group, new THREE.BoxGeometry(5.85, 0.34, 1.5), whiteMat, 0, 7.12, -7.2);
  [-2.35, 2.35].forEach((wx) => {
    addMesh(group, new THREE.BoxGeometry(0.14, 1.25, 0.14), steelMat, wx, 6.55, -7.2, { rz: wx < 0 ? 0.45 : -0.45 });
  });
  addBridgeWingDetail(group, -2.82, 7.3, -7.2, whiteMat, darkMat, steelMat);
  addBridgeWingDetail(group, 2.82, 7.3, -7.2, whiteMat, darkMat, steelMat);
  addMesh(group, new THREE.BoxGeometry(4.2, 0.72, 1.9), whiteMat, 0, 7.55, -7.15);
  addMesh(group, new THREE.BoxGeometry(4.05, 0.42, 0.08), glassMat, 0, 7.58, -8.12, { rx: 0.16, cast: false });
  addMesh(group, new THREE.BoxGeometry(5.6, 0.36, 0.08), glassMat, 0, 7.26, -7.96, { cast: false });

  // Lido resort top deck: teak promenade, glowing twin pools, loungers, umbrellas, screen & solarium dome
  addMesh(group, new THREE.BoxGeometry(4.3, 0.1, 17.8), teakMat, 0, 6.5, 2.0, { cast: false });
  // Glass solarium dome forward
  const domeGeo = new THREE.SphereGeometry(1.65, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.52);
  domeGeo.scale(1.05, 0.62, 1.6);
  addMesh(group, domeGeo, solariumMat, 0, 6.52, -3.15, { cast: false });
  // Glowing turquoise pools + white coamings + deckside loungers & colorful umbrellas
  const loungerMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.55 });
  const umbrellaMat = new THREE.MeshStandardMaterial({ color: 0xff4d15, roughness: 0.48 });
  [0.9, 3.6].forEach((pz) => {
    addMesh(group, new THREE.BoxGeometry(2.1, 0.14, 1.95), whiteMat, 0, 6.58, pz, { cast: false });
    addMesh(group, new THREE.BoxGeometry(1.8, 0.12, 1.65), poolMat, 0, 6.62, pz, { cast: false });
    [-1.55, 1.55].forEach((lx) => {
      addMesh(group, new THREE.BoxGeometry(0.42, 0.12, 0.85), loungerMat, lx, 6.6, pz - 0.45, { cast: false });
      addMesh(group, new THREE.BoxGeometry(0.42, 0.12, 0.85), loungerMat, lx, 6.6, pz + 0.45, { cast: false });
    });
  });
  [-1.5, 1.5].forEach((ux) => {
    addMesh(group, new THREE.CylinderGeometry(0.025, 0.025, 0.9, 6), steelMat, ux, 6.95, 2.25, { cast: false });
    addMesh(group, new THREE.ConeGeometry(0.58, 0.24, 8), umbrellaMat, ux, 7.42, 2.25, { cast: false });
  });
  // Giant outdoor Lido LED movie screen facing aft over the pool deck
  addMesh(group, new THREE.BoxGeometry(2.45, 1.25, 0.14), darkMat, 0, 7.42, -0.55);
  addMesh(group, new THREE.BoxGeometry(2.22, 1.02, 0.04), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }), 0, 7.42, -0.46, { cast: false });
  // Aft tiered wake-view terrace deck stairs + liferafts
  addExteriorStaircase(group, -2.22, 2.64, 9.6, 6.46, 10.6, darkMat, steelMat);
  addExteriorStaircase(group, 2.22, 2.64, 9.6, 6.46, 10.6, darkMat, steelMat);
  addLiferaftCanister(group, -1.9, 6.56, 8.2, 0);
  addLiferaftCanister(group, 1.9, 6.56, 8.2, 0);

  // Elevated radar mast deck + dual rotating scanners + satcom domes
  addMesh(group, new THREE.BoxGeometry(2.9, 0.65, 2.5), whiteMat, 0, 8.22, -6.4);
  addMesh(group, new THREE.CylinderGeometry(0.1, 0.16, 2.2, 10), whiteMat, 0, 9.55, -6.3);
  addRotatingRadar(group, 0, 10.5, -6.3, 1.45, whiteMat, 2.5);
  addSatcomDome(group, -0.95, 8.56, -6.4, 0.34);
  addSatcomDome(group, 0.95, 8.56, -6.4, 0.34);
  addSatcomDome(group, 0, 8.56, -5.45, 0.28);

  // Louvered deck casing + twin sculpted modern raked cruise funnels
  addMesh(group, new THREE.BoxGeometry(3.2, 1.35, 3.8), whiteMat, 0, 7.18, 6.75);
  addCasingDetails(group, 3.2, 1.35, 3.8, 0, 7.18, 6.75, darkMat, steelMat);
  [-0.95, 0.95].forEach((fx) => {
    addFunnelAssembly(group, {
      x: fx,
      baseY: 7.82,
      z: 6.85,
      bottomRadius: 0.56,
      topRadius: 0.42,
      height: 2.35,
      bodyMat: hullMat,
      stripeMat: accentStripeMat,
      capMat: darkMat,
      exhaustMat: steelMat,
      pipes: 1,
      rake: 0.16,
      scaleZ: 1.55,
    });
  });

  // Top-deck glass safety rails & grounded stern light pole
  addRailings(group, [
    [-2.14, 6.56, 10.8], [-2.14, 6.56, -4.4], [2.14, 6.56, -4.4], [2.14, 6.56, 10.8], [-2.14, 6.56, 10.8]
  ], 0.32, steelMat, 2.2);
  addSternLightPole(group, 0, 2.52, 3.8, 12.05, steelMat);
  addNavLights(group, [-2.88, 7.36, -7.85], [2.88, 7.36, -7.85], [0, 4.65, -13.0], [0, 3.8, 12.05]);
}

// ============================================================================
// 10. MODERN STEALTH NAVAL DESTROYER / FRIGATE
// Haze-gray tumblehome stealth hull, main naval gun turret, VLS missile deck,
// faceted bridge with phased-array radar panels, enclosed stealth mast,
// twin raked exhaust funnels, hangar & marked aft helicopter landing deck.
// ============================================================================
export function buildMilitaryModel(group, isDark) {
  const hullTex = getHullTextures(isDark ? 0x4b5563 : 0x6e7b8a, { weathering: 0.14, repeatX: 4 });
  const hullMat = new THREE.MeshStandardMaterial({ map: hullTex.map, bumpMap: hullTex.bumpMap, bumpScale: 0.02, roughness: 0.56, metalness: 0.24 });
  const superMat = new THREE.MeshStandardMaterial({ color: isDark ? 0x586372 : 0x7b8898, roughness: 0.52, metalness: 0.22 });
  const darkDeckMat = new THREE.MeshStandardMaterial({ map: getWorkDeckTexture(0x363e4a, 2, 7), roughness: 0.78, metalness: 0.12 });
  const bottomMat = new THREE.MeshStandardMaterial({ color: isDark ? 0x4c1715 : 0x7c201b, roughness: 0.55, metalness: 0.1 });
  const bootStripeMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.5 });
  const glassMat = new THREE.MeshStandardMaterial({ map: getBridgeGlassTexture(7), roughness: 0.08, metalness: 0.85 });
  const radarPanelMat = new THREE.MeshStandardMaterial({ color: 0x4b5563, roughness: 0.36, metalness: 0.45 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.42, metalness: 0.58 });
  const gunMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.44, metalness: 0.38 });
  const darkExhaustMat = new THREE.MeshStandardMaterial({ color: 0x111317, roughness: 0.65 });
  const helipadMat = new THREE.MeshStandardMaterial({ map: getHelipadTexture(), roughness: 0.8, metalness: 0.08 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.35 });

  // Lower anti-fouling hull + sleek sonar bow
  const lowerStations = [
    { z: 12.2, wb: 1.0, wm: 1.48, wt: 1.66, yb: 0.06, yt: 0.66 },
    { z: 7.5, wb: 1.55, wm: 1.85, wt: 1.94, yb: 0.0, yt: 0.66 },
    { z: 0.0, wb: 1.72, wm: 1.98, wt: 2.04, yb: 0.0, yt: 0.66 },
    { z: -6.5, wb: 1.25, wm: 1.6, wt: 1.78, yb: 0.0, yt: 0.68 },
    { z: -11.0, wb: 0.45, wm: 0.78, wt: 0.98, yb: 0.06, yt: 0.74 },
    { z: -13.6, wb: 0.04, wm: 0.08, wt: 0.14, yb: 0.14, yt: 0.82 },
  ];
  addMesh(group, createLoftedHullGeometry(lowerStations), bottomMat);
  addBulbousBow(group, -13.8, 0.36, 0.34, 0.28, 0.95, bottomMat);

  // Dark tactical boot-top waterline band
  const stripeStations = lowerStations.map((s) => ({
    ...s,
    wb: s.wt * 0.99,
    wm: s.wt * 1.006,
    wt: s.wt * 1.012,
    yb: s.yt - 0.02,
    yt: s.yt + 0.12,
  }));
  addMesh(group, createLoftedHullGeometry(stripeStations, { capDeck: false, capBottom: false }), bootStripeMat, 0, 0, 0, { cast: false });

  // Sleek flared stealth upper hull
  const upperStations = [
    { z: 12.2, wb: 1.66, wm: 1.78, wt: 1.82, yb: 0.76, yt: 2.05 },
    { z: 7.5, wb: 1.94, wm: 2.02, wt: 2.06, yb: 0.76, yt: 2.08 },
    { z: 0.0, wb: 2.04, wm: 2.1, wt: 2.12, yb: 0.76, yt: 2.18 },
    { z: -6.5, wb: 1.78, wm: 1.88, wt: 1.96, yb: 0.78, yt: 2.4 },
    { z: -11.0, wb: 0.98, wm: 1.22, wt: 1.38, yb: 0.82, yt: 2.66 },
    { z: -13.6, wb: 0.14, wm: 0.24, wt: 0.34, yb: 0.88, yt: 2.94 },
  ];
  addMesh(group, createLoftedHullGeometry(upperStations), hullMat);

  // Non-skid dark steel main deck
  addMesh(group, new THREE.BoxGeometry(3.55, 0.1, 18.2), darkDeckMat, 0, 2.15, -0.4, { cast: false });
  addBowerAnchors(group, 1.08, 1.95, -11.8, steelMat);
  addMesh(group, new THREE.CylinderGeometry(0.03, 0.045, 1.45, 8), steelMat, 0, 3.6, -13.1);

  // Foredeck stealth 5-inch naval gun turret + barrel
  const gunGroup = new THREE.Group();
  gunGroup.position.set(0, 2.58, -9.2);
  addMesh(gunGroup, new THREE.BoxGeometry(0.95, 0.62, 1.25), gunMat, 0, 0.12, 0);
  addMesh(gunGroup, new THREE.BoxGeometry(0.68, 0.38, 0.82), gunMat, 0, 0.42, 0.08, { rx: 0.2 });
  addMesh(gunGroup, new THREE.CylinderGeometry(0.06, 0.085, 2.25, 10), steelMat, 0, 0.28, -1.55, { rx: Math.PI / 2 - 0.14 });
  group.add(gunGroup);

  // Recessed VLS (Vertical Launch System) missile cell deck forward of bridge
  addMesh(group, new THREE.BoxGeometry(2.15, 0.14, 2.45), steelMat, 0, 2.46, -6.55);
  for (let r = -1; r <= 1; r++) {
    for (let c = -2; c <= 2; c++) {
      addMesh(group, new THREE.BoxGeometry(0.28, 0.05, 0.28), darkExhaustMat, c * 0.36, 2.55, -6.55 + r * 0.56, { cast: false });
    }
  }

  // Faceted stealth forward superstructure & armored bridge
  addMesh(group, new THREE.BoxGeometry(3.45, 1.55, 5.2), superMat, 0, 2.95, -2.2);
  addMesh(group, new THREE.BoxGeometry(3.15, 1.25, 3.9), superMat, 0, 4.3, -2.4);
  addMesh(group, new THREE.BoxGeometry(2.85, 0.95, 2.6), superMat, 0, 5.32, -2.6);

  // Armored wraparound bridge windows
  addMesh(group, new THREE.BoxGeometry(2.55, 0.36, 0.08), glassMat, 0, 5.42, -3.92, { rx: -0.14, cast: false });
  [-1.44, 1.44].forEach((gx) => {
    addMesh(group, new THREE.BoxGeometry(0.08, 0.34, 1.75), glassMat, gx, 5.42, -2.95, { cast: false });
  });

  // Four octagonal Aegis-style phased-array radar panels mounted flush on sloped upper deckhouse
  const panelGeo = new THREE.BoxGeometry(0.95, 0.92, 0.08);
  addMesh(group, panelGeo, radarPanelMat, -1.1, 4.45, -4.38, { ry: -0.35, cast: false });
  addMesh(group, panelGeo, radarPanelMat, 1.1, 4.45, -4.38, { ry: 0.35, cast: false });
  addMesh(group, panelGeo, radarPanelMat, -1.6, 4.45, -1.25, { ry: -Math.PI / 2 + 0.25, cast: false });
  addMesh(group, panelGeo, radarPanelMat, 1.6, 4.45, -1.25, { ry: Math.PI / 2 - 0.25, cast: false });

  // Integrated enclosed stealth mast + rotating nav radars + satcom/EO sensors
  addMesh(group, new THREE.CylinderGeometry(0.32, 0.85, 3.4, 4), superMat, 0, 7.45, -2.35, { ry: Math.PI / 4 });
  addMesh(group, new THREE.BoxGeometry(1.85, 0.09, 0.14), steelMat, 0, 7.65, -2.35);
  addRotatingRadar(group, 0, 9.15, -2.35, 1.65, whiteMat, 3.0);
  addRotatingRadar(group, 0, 7.72, -2.85, 1.05, steelMat, 4.0);
  addMesh(group, new THREE.CylinderGeometry(0.03, 0.055, 1.85, 6), steelMat, 0.65, 8.65, -2.15, { cast: false });
  addMesh(group, new THREE.CylinderGeometry(0.03, 0.055, 1.65, 6), steelMat, -0.65, 8.55, -2.15, { cast: false });
  addSatcomDome(group, -0.95, 5.82, -1.85, 0.26);
  addSatcomDome(group, 0.95, 5.82, -1.85, 0.26);

  // Midships twin angled stealth exhaust stacks + anti-ship missile canisters
  addMesh(group, new THREE.BoxGeometry(3.2, 1.55, 4.2), superMat, 0, 2.95, 2.2);
  [-0.95, 0.95].forEach((fx) => {
    addFunnelAssembly(group, {
      x: fx,
      baseY: 3.7,
      z: 1.55,
      bottomRadius: 0.48,
      topRadius: 0.36,
      height: 1.65,
      bodyMat: superMat,
      stripeMat: bootStripeMat,
      capMat: darkExhaustMat,
      exhaustMat: steelMat,
      pipes: 1,
      rake: 0.14,
      scaleZ: 1.5,
    });
  });
  // Angled quad Harpoon-style missile launch canisters between funnels
  [-0.42, 0.42].forEach((mx, i) => {
    addMesh(group, new THREE.BoxGeometry(0.55, 0.45, 1.45), gunMat, mx, 3.98, 3.35, { rx: 0.42, ry: i === 0 ? -0.35 : 0.35 });
  });

  // Aft helicopter hangar with twin recessed dark bay doors, CIWS Phalanx dome & liferafts
  addMesh(group, new THREE.BoxGeometry(3.25, 1.85, 2.9), superMat, 0, 3.1, 5.45);
  [-0.78, 0.78].forEach((hx) => {
    addMesh(group, new THREE.BoxGeometry(1.15, 1.35, 0.08), darkExhaustMat, hx, 2.86, 6.92, { cast: false });
  });
  addCiwsMount(group, 0, 4.04, 5.65);
  addCiwsMount(group, 0, 5.82, -3.65);
  // Stealth RHIB sea-boats tucked midships + bridge wing EO sensors/life rings
  addDetailedRibTender(group, -1.84, 2.22, 0.6, 0, 0.72);
  addDetailedRibTender(group, 1.84, 2.22, 0.6, 0, 0.72);
  addLiferaftCanister(group, -1.72, 2.24, 4.45, 0);
  addLiferaftCanister(group, 1.72, 2.24, 4.45, 0);
  addLifeRing(group, -1.52, 5.05, -2.2, Math.PI / 2);
  addLifeRing(group, 1.52, 5.05, -2.2, Math.PI / 2);
  addWhipAntenna(group, -1.2, 5.8, -1.2, 2.6, steelMat);
  addWhipAntenna(group, 1.2, 5.8, -1.2, 2.4, steelMat);

  // Wide marked helicopter landing deck at stern + parked SH-60 Seahawk maritime helicopter!
  addMesh(group, new THREE.BoxGeometry(3.65, 0.12, 4.75), helipadMat, 0, 2.15, 9.45, { cast: false });
  addNavalHelicopter(group, 0, 2.21, 9.45, 0.08);
  addRailings(group, [
    [-1.88, 2.2, 6.8], [-1.88, 2.2, -6.5], [-1.32, 2.66, -11.0],
    [0, 2.94, -13.3], [1.32, 2.66, -11.0], [1.88, 2.2, -6.5], [1.88, 2.2, 6.8]
  ], 0.24, steelMat, 2.0);
  addSternLightPole(group, 0, 2.1, 3.35, 12.0, steelMat);
  addNavLights(group, [-1.55, 5.55, -3.55], [1.55, 5.55, -3.55], [0, 4.8, -13.1], [0, 3.35, 12.0]);
}

// ============================================================================
// MASTER BUILDER DISPATCHER (Recursive safe disposal preserving shared textures)
// ============================================================================
export function disposeObjectRecursive(obj) {
  if (!obj) return;
  while (obj.children.length > 0) {
    const child = obj.children[0];
    obj.remove(child);
    disposeObjectRecursive(child);
    if (child.geometry) child.geometry.dispose();
    if (child.material) {
      const mats = Array.isArray(child.material) ? child.material : [child.material];
      mats.forEach((m) => {
        // Keep shared procedural textures & shared detail materials cached across ship switches
        if (!m.userData?.shared) {
          m.dispose();
        }
      });
    }
  }
}

export function buildShipModel(category, group, isDark = false) {
  if (!group) return;
  disposeObjectRecursive(group);

  switch (category) {
    case 'laker':
      buildLakerModel(group, isDark);
      break;
    case 'tanker':
      buildTankerModel(group, isDark);
      break;
    case 'passenger':
      buildPassengerModel(group, isDark);
      break;
    case 'sailboat':
      buildSailboatModel(group, isDark);
      break;
    case 'catamaran':
      buildCatamaranModel(group, isDark);
      break;
    case 'pleasure':
      buildYachtModel(group, isDark);
      break;
    case 'tug':
      buildTugModel(group, isDark);
      break;
    case 'fishing':
      buildFishingModel(group, isDark);
      break;
    case 'military':
      buildMilitaryModel(group, isDark);
      break;
    case 'cargo':
    default:
      buildCargoModel(group, isDark);
      break;
  }
}
