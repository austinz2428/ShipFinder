import * as THREE from 'three';

export { mmsiMid, resolveVesselFlagCode } from './flags';

const flags = new Map();

/** Resolves to the flag's texture, or null if the country is unknown or the image can't be loaded. */
export function loadFlag(iso) {
  if (!iso) return Promise.resolve(null);
  if (!flags.has(iso)) {
    const loader = new THREE.TextureLoader().setCrossOrigin('anonymous');
    flags.set(iso, loader.loadAsync(`https://flagcdn.com/w320/${iso}.png`).then((t) => {
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8;
      return t;
    }).catch(() => {
      flags.delete(iso);
      return null;
    }));
  }
  return flags.get(iso);
}

/** Painted hull lettering. Returns the texture and its width-to-height ratio. */
export function paintedText(text, { light = true } = {}) {
  const c = document.createElement('canvas');
  const ctx = c.getContext('2d');
  const font = '700 104px "Arial Narrow", "Roboto Condensed", Arial, sans-serif';
  ctx.font = font;
  ctx.letterSpacing = '7px';
  c.width = Math.min(2048, Math.ceil(ctx.measureText(text).width) + 24);
  c.height = 104;
  ctx.font = font;
  ctx.letterSpacing = '7px';
  ctx.fillStyle = light ? '#f1f1ec' : '#16222e';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(text, 14, 90, c.width - 24);
  const texture = new THREE.CanvasTexture(c);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 16;
  return { texture, aspect: c.width / c.height };
}
