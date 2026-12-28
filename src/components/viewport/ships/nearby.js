import { unitOf } from './fleet';

// Where a ship's hull lies around the antenna that reports its position.

function getAntennaOffsetMeters(v) {
  if (!v) return { fwdM: 0, stbdM: 0 };
  const toBow = Number(v.to_bow ?? v.dim_a);
  const toStern = Number(v.to_stern ?? v.dim_b);
  const toPort = Number(v.to_port ?? v.dim_c);
  const toStbd = Number(v.to_starboard ?? v.dim_d);
  let fwdM = 0;
  let stbdM = 0;
  if (Number.isFinite(toBow) && Number.isFinite(toStern) && toBow >= 0 && toStern >= 0 && (toBow + toStern) >= 5) {
    // Positive = antenna sits forward of hull center; negative = antenna sits aft of hull center
    fwdM = (toStern - toBow) / 2;
  }
  if (Number.isFinite(toPort) && Number.isFinite(toStbd) && toPort >= 0 && toStbd >= 0 && (toPort + toStbd) >= 2) {
    // Positive = antenna sits to starboard of hull centerline
    stbdM = (toPort - toStbd) / 2;
  }
  return { fwdM, stbdM };
}

/**
 * Convert a vessel's AIS antenna GPS position into local hero-hull (X, Z) coords so the
 * pilothouse/bridge antenna (not the geometric center!) aligns precisely with the real dock/pier.
 */
export function getAntennaLocalXZ(v, unitsPerM) {
  const { fwdM, stbdM } = getAntennaOffsetMeters(v);
  return {
    antX: stbdM * unitsPerM,
    antZ: ((unitOf(v)?.aft || 0) - fwdM) * unitsPerM, // bow is -Z, so forward offset is negative Z
  };
}
