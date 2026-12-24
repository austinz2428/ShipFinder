import * as THREE from 'three';

const textureCache = new Map();

function makeTex(key, w, h, drawFn, { rx = 1, ry = 1 } = {}) {
  const k = `${key}_${w}_${h}_${rx}_${ry}`;
  if (textureCache.has(k)) return textureCache.get(k);
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  drawFn(ctx, w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(rx, ry);
  tex.anisotropy = 4;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.userData.shared = true;
  textureCache.set(k, tex);
  return tex;
}

function getPierConcreteTex(isDark) {
  return makeTex(`pier_deck_${isDark ? 'd' : 'l'}`, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = isDark ? '#3a424d' : '#b8bec4';
    ctx.fillRect(0, 0, w, h);
    // Subtle concrete expansion joints & weathering
    ctx.strokeStyle = isDark ? 'rgba(15,23,42,0.35)' : 'rgba(51,65,85,0.18)';
    ctx.lineWidth = 2;
    for (let x = 0; x < w; x += 64) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = 0; y < h; y += 64) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }
    // Subtle aggregate grain
    for (let i = 0; i < 600; i++) {
      const px = (i * 97) % w;
      const py = (i * 53) % h;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';
      ctx.fillRect(px, py, 2, 2);
    }
  }, { rx: 0.35, ry: 0.35 });
}

function getBuildingFacadeTex(kind, isDark) {
  const key = `bldg_${kind}_${isDark ? 'd' : 'l'}`;
  return makeTex(key, 256, 256, (ctx, w, h) => {
    if (kind === 'silo') {
      ctx.fillStyle = isDark ? '#475569' : '#d6d3cb';
      ctx.fillRect(0, 0, w, h);
      for (let x = 0; x < w; x += 32) {
        const g = ctx.createLinearGradient(x, 0, x + 32, 0);
        g.addColorStop(0, 'rgba(0,0,0,0.18)');
        g.addColorStop(0.5, 'rgba(255,255,255,0.1)');
        g.addColorStop(1, 'rgba(0,0,0,0.18)');
        ctx.fillStyle = g;
        ctx.fillRect(x, 0, 32, h);
      }
      return;
    }

    if (kind === 'industrial') {
      ctx.fillStyle = isDark ? '#334155' : '#94a3b8';
      ctx.fillRect(0, 0, w, h);
      for (let x = 0; x < w; x += 12) {
        ctx.fillStyle = x % 24 === 0 ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.06)';
        ctx.fillRect(x, 0, 6, h);
      }
      // Subtle bay doors along lower edge
      ctx.fillStyle = isDark ? '#1e293b' : '#475569';
      for (let x = 18; x < w; x += 64) {
        ctx.fillRect(x, h - 46, 30, 46);
      }
      return;
    }

    // Commercial / terminal / residential architectural windows
    const base = kind === 'residential'
      ? (isDark ? '#3b4252' : '#d8cfc4')
      : kind === 'terminal'
      ? (isDark ? '#1e293b' : '#cbd5e1')
      : (isDark ? '#273244' : '#bcc7d4');
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);

    const rows = kind === 'commercial' ? 8 : 5;
    const cols = kind === 'commercial' ? 8 : 6;
    const rw = w / cols;
    const rh = h / rows;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const lit = isDark ? ((r * 7 + c * 11) % 3 === 0) : ((r * 5 + c * 9) % 7 === 0);
        ctx.fillStyle = lit
          ? (isDark ? '#fbbf24' : '#fef3c7')
          : (isDark ? '#0f172a' : '#2b425c');
        ctx.fillRect(c * rw + rw * 0.2, r * rh + rh * 0.24, rw * 0.6, rh * 0.5);
      }
    }
  }, { rx: 0.14, ry: 0.12 });
}

function latLonToWorldXZ(lat, lon, heroLat, heroLon, cosLat, scale) {
  const eastM = (lon - heroLon) * cosLat * 111320;
  const northM = (lat - heroLat) * 111320;
  return [eastM * scale, -northM * scale];
}

function createExtrudedShapeFromLatLon(points, heroLat, heroLon, cosLat, scale, { height, bevelEnabled = false }) {
  if (!Array.isArray(points) || points.length < 3) return null;
  const shape = new THREE.Shape();
  // Note: ExtrudeGeometry extrudes along +Z. After rotateX(-Math.PI/2), shape (x, y) maps to world (x, -y) on XZ,
  // so pass y = -worldZ = northM * scale to preserve exact north-up orientation!
  const pts2d = points.map(([lat, lon]) => {
    const [wx, wz] = latLonToWorldXZ(lat, lon, heroLat, heroLon, cosLat, scale);
    return [wx, -wz];
  });
  pts2d.forEach(([sx, sy], idx) => {
    if (idx === 0) shape.moveTo(sx, sy);
    else shape.lineTo(sx, sy);
  });
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: height,
    bevelEnabled,
    steps: 1,
  });
  geo.rotateX(-Math.PI / 2);
  return geo;
}

function createOpenPierStripGeometry(points, widthUnits, height, heroLat, heroLon, cosLat, scale) {
  if (!Array.isArray(points) || points.length < 2) return null;
  const worldPts = points.map(([lat, lon]) => {
    const [wx, wz] = latLonToWorldXZ(lat, lon, heroLat, heroLon, cosLat, scale);
    return new THREE.Vector2(wx, -wz);
  });

  const leftEdge = [];
  const rightEdge = [];
  const hw = widthUnits * 0.5;

  for (let i = 0; i < worldPts.length; i++) {
    const prev = worldPts[Math.max(0, i - 1)];
    const next = worldPts[Math.min(worldPts.length - 1, i + 1)];
    const dir = next.clone().sub(prev);
    if (dir.lengthSq() < 1e-6) continue;
    dir.normalize();
    const perp = new THREE.Vector2(-dir.y, dir.x).multiplyScalar(hw);
    leftEdge.push(worldPts[i].clone().add(perp));
    rightEdge.push(worldPts[i].clone().sub(perp));
  }
  if (leftEdge.length < 2) return null;

  const shape = new THREE.Shape();
  leftEdge.forEach((p, i) => (i === 0 ? shape.moveTo(p.x, p.y) : shape.lineTo(p.x, p.y)));
  for (let i = rightEdge.length - 1; i >= 0; i--) {
    shape.lineTo(rightEdge[i].x, rightEdge[i].y);
  }
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: height,
    bevelEnabled: false,
    steps: 1,
  });
  geo.rotateX(-Math.PI / 2);
  return geo;
}

function buildPortCrane(scale, isDark) {
  const g = new THREE.Group();
  const s = Math.max(0.28, Math.min(1.15, scale * 10));
  const paintMat = new THREE.MeshStandardMaterial({
    color: isDark ? 0x0284c7 : 0x0369a1,
    roughness: 0.42,
    metalness: 0.42,
  });
  const accentMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.36 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5, metalness: 0.5 });

  // Four gantry legs
  const legPositions = [[-0.7, -0.7], [0.7, -0.7], [-0.7, 0.7], [0.7, 0.7]];
  legPositions.forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.18 * s, 4.2 * s, 0.18 * s), paintMat);
    leg.position.set(lx * s, 2.1 * s, lz * s);
    leg.castShadow = true;
    g.add(leg);
  });

  // Top portal beam + machinery house
  const topBeam = new THREE.Mesh(new THREE.BoxGeometry(1.7 * s, 0.34 * s, 1.7 * s), paintMat);
  topBeam.position.set(0, 4.2 * s, 0);
  topBeam.castShadow = true;
  g.add(topBeam);

  // Horizontal waterside outreach boom
  const boom = new THREE.Mesh(new THREE.BoxGeometry(0.42 * s, 0.32 * s, 6.2 * s), paintMat);
  boom.position.set(0, 3.85 * s, -1.6 * s);
  boom.castShadow = true;
  g.add(boom);

  // A-frame apex + stay rods
  const apex = new THREE.Mesh(new THREE.BoxGeometry(0.22 * s, 2.2 * s, 0.22 * s), accentMat);
  apex.position.set(0, 5.2 * s, 0.25 * s);
  g.add(apex);

  // Trolley operator cab
  const cab = new THREE.Mesh(new THREE.BoxGeometry(0.65 * s, 0.52 * s, 0.75 * s), accentMat);
  cab.position.set(0, 3.45 * s, -2.1 * s);
  g.add(cab);

  // Hoist cables hint
  const cable = new THREE.Mesh(new THREE.BoxGeometry(0.06 * s, 1.5 * s, 0.06 * s), steelMat);
  cable.position.set(0, 2.55 * s, -2.1 * s);
  g.add(cable);

  return g;
}

/**
 * Sample elevation in scene units at a given (lat, lon) using the port data heightGrid.
 */
function sampleElevAtLatLon(lat, lon, portData, worldUnitsPerMeter) {
  const { bounds, gridRes, heightGrid, landMaskGrid, elevOffsetM } = portData;
  const u = (lon - bounds.minLon) / Math.max(1e-6, bounds.maxLon - bounds.minLon);
  const v = (bounds.maxLat - lat) / Math.max(1e-6, bounds.maxLat - bounds.minLat);
  const gx = Math.max(0, Math.min(gridRes - 1, Math.round(u * (gridRes - 1))));
  const gy = Math.max(0, Math.min(gridRes - 1, Math.round(v * (gridRes - 1))));
  const idx = gy * gridRes + gx;
  if (landMaskGrid[idx] === 0) return 0;
  const relM = Math.max(0, heightGrid[idx] - elevOffsetM);
  return Math.max(0.18, relM * worldUnitsPerMeter * 1.15);
}

/**
 * Build a complete North-Up 3D Port & Terrain group positioned around (heroLat, heroLon).
 * Caller sets `group.rotation.y = (heroHeading * Math.PI) / 180` each frame to align with the 360° compass.
 */
export function buildPortTerrainGroup(portData, heroLat, heroLon, worldUnitsPerMeter, isDark) {
  const group = new THREE.Group();
  if (!portData || !portData.hasLand) return group;

  const cosLat = Math.max(0.1, Math.cos((heroLat * Math.PI) / 180));
  const { bounds, gridRes, heightGrid, landMaskGrid, elevOffsetM } = portData;

  const disposableTextures = [];

  const addTerrainPatch = (patch, { yOffset = 0, baseMinLandY = 0.24 } = {}) => {
    const { bounds: pb, gridRes: pr, heightGrid: ph, landMaskGrid: pm, elevOffsetM: po, terrainCanvas: pc } = patch;
    const [xMinW, zMinW] = latLonToWorldXZ(pb.maxLat, pb.minLon, heroLat, heroLon, cosLat, worldUnitsPerMeter);
    const [xMaxW, zMaxW] = latLonToWorldXZ(pb.minLat, pb.maxLon, heroLat, heroLon, cosLat, worldUnitsPerMeter);
    const widthW = Math.abs(xMaxW - xMinW);
    const depthW = Math.abs(zMaxW - zMinW);
    const centerX = (xMinW + xMaxW) / 2;
    const centerZ = (zMinW + zMaxW) / 2;

    const terrainGeo = new THREE.PlaneGeometry(widthW, depthW, pr - 1, pr - 1);
    terrainGeo.rotateX(-Math.PI / 2);

    const posAttr = terrainGeo.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      const isLand = pm[i] === 1;
      const rawElevM = Math.max(0, ph[i] - po);
      const elevY = isLand
        ? Math.max(baseMinLandY, rawElevM * worldUnitsPerMeter * 1.15) + yOffset
        : -0.62 + yOffset;
      posAttr.setY(i, elevY);
    }
    terrainGeo.computeVertexNormals();

    const tex = new THREE.CanvasTexture(pc);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    disposableTextures.push(tex);

    const terrainMat = new THREE.MeshStandardMaterial({
      map: tex,
      transparent: true,
      alphaTest: 0.12,
      roughness: 0.9,
      metalness: 0.02,
      color: isDark ? 0x6b7280 : 0xffffff,
    });

    const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
    terrainMesh.position.set(centerX, 0, centerZ);
    terrainMesh.receiveShadow = true;
    group.add(terrainMesh);
  };

  // 0. Outer regional coastal horizon terrain (~11–14 km across) sitting slightly beneath inner port patch
  if (portData.outerPatch) {
    addTerrainPatch(portData.outerPatch, { yOffset: -0.14, baseMinLandY: 0.18 });
  }

  // 1. Inner high-resolution satellite-draped port terrain (~2.8–3.4 km across)
  addTerrainPatch(portData, { yOffset: 0, baseMinLandY: 0.24 });
  group.userData.disposableTextures = disposableTextures;

  // 2. Extruded 3D Piers, Quays, Breakwaters & Docks
  const pierDeckMat = new THREE.MeshStandardMaterial({
    map: getPierConcreteTex(isDark),
    roughness: 0.85,
    metalness: 0.06,
  });
  const pierWallMat = new THREE.MeshStandardMaterial({
    color: isDark ? 0x262e3a : 0x6c757d,
    roughness: 0.88,
  });
  const bollardMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.4 });
  const lampPostMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5 });
  const lampGlowMat = new THREE.MeshBasicMaterial({ color: isDark ? 0xfde68a : 0xf1f5f9 });

  const pierBaseY = -0.35;
  let lampCount = 0;

  portData.piers.forEach((pier) => {
    const height = pier.type === 'breakwater'
      ? Math.max(0.55, 2.2 * worldUnitsPerMeter * 1.1)
      : Math.max(0.5, 1.9 * worldUnitsPerMeter * 1.1);
    const widthU = Math.max(0.75, pier.widthM * worldUnitsPerMeter);
    const geo = pier.closed
      ? createExtrudedShapeFromLatLon(pier.points, heroLat, heroLon, cosLat, worldUnitsPerMeter, { height })
      : createOpenPierStripGeometry(pier.points, widthU, height, heroLat, heroLon, cosLat, worldUnitsPerMeter);
    if (!geo) return;
    const mesh = new THREE.Mesh(geo, [pierDeckMat, pierWallMat]);
    mesh.position.y = pierBaseY;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);

    // Subtle yellow bollards & dockside lamp posts along piers closest to the hero vessel
    if (pier.type !== 'breakwater' && lampCount < 28 && pier.points.length >= 2) {
      const topY = pierBaseY + height;
      const step = Math.max(1, Math.floor(pier.points.length / 4));
      for (let i = 0; i < pier.points.length && lampCount < 28; i += step) {
        const [lat, lon] = pier.points[i];
        const [wx, wz] = latLonToWorldXZ(lat, lon, heroLat, heroLon, cosLat, worldUnitsPerMeter);
        if (Math.hypot(wx, wz) > 190 || Math.hypot(wx, wz) < 5) continue;

        const bollard = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 0.24, 6), bollardMat);
        bollard.position.set(wx, topY + 0.12, wz);
        group.add(bollard);

        if (i % (step * 2) === 0) {
          const post = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 1.65, 6), lampPostMat);
          post.position.set(wx, topY + 0.82, wz);
          group.add(post);

          const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 8), lampGlowMat);
          lamp.position.set(wx, topY + 1.68, wz);
          group.add(lamp);
          lampCount++;
        }
      }
    }
  });

  // 3. Extruded 3D Buildings, Warehouses, Terminals & Grain Elevators
  const roofMat = new THREE.MeshStandardMaterial({
    color: isDark ? 0x1e293b : 0x64748b,
    roughness: 0.9,
  });
  const facadeMats = {
    silo: new THREE.MeshStandardMaterial({ map: getBuildingFacadeTex('silo', isDark), roughness: 0.82 }),
    industrial: new THREE.MeshStandardMaterial({ map: getBuildingFacadeTex('industrial', isDark), roughness: 0.72, metalness: 0.2 }),
    terminal: new THREE.MeshStandardMaterial({ map: getBuildingFacadeTex('terminal', isDark), roughness: 0.35, metalness: 0.35 }),
    commercial: new THREE.MeshStandardMaterial({ map: getBuildingFacadeTex('commercial', isDark), roughness: 0.38, metalness: 0.25 }),
    residential: new THREE.MeshStandardMaterial({ map: getBuildingFacadeTex('residential', isDark), roughness: 0.76 }),
  };

  portData.buildings.forEach((b) => {
    const [firstLat, firstLon] = b.points[0];
    const [wx, wz] = latLonToWorldXZ(firstLat, firstLon, heroLat, heroLon, cosLat, worldUnitsPerMeter);
    if (Math.hypot(wx, wz) > 340) return;

    const h = Math.max(0.7, Math.min(18, b.heightM * worldUnitsPerMeter));
    const geo = createExtrudedShapeFromLatLon(b.points, heroLat, heroLon, cosLat, worldUnitsPerMeter, { height: h });
    if (!geo) return;

    const baseElev = sampleElevAtLatLon(firstLat, firstLon, portData, worldUnitsPerMeter);
    const mesh = new THREE.Mesh(geo, [roofMat, facadeMats[b.kind] || facadeMats.commercial]);
    mesh.position.y = Math.max(0.16, baseElev - 0.12);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
  });

  // 4. Dockside Gantry Cranes
  portData.cranes.forEach((cr) => {
    const [wx, wz] = latLonToWorldXZ(cr.lat, cr.lon, heroLat, heroLon, cosLat, worldUnitsPerMeter);
    if (Math.hypot(wx, wz) > 280) return;
    const crane = buildPortCrane(worldUnitsPerMeter, isDark);
    const elev = sampleElevAtLatLon(cr.lat, cr.lon, portData, worldUnitsPerMeter);
    crane.position.set(wx, Math.max(0.35, elev), wz);
    group.add(crane);
  });

  return group;
}
