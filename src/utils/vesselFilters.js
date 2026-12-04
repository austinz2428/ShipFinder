/**
 * Determine whether a vessel record is within the Great Lakes or St. Lawrence Seaway.
 */
export function isGreatLakesVessel(v) {
  if (!v) return false;
  if (v.is_great_lakes || v.strait === 'Great Lakes' || v.lake) return true;
  const { lat, lon } = v;
  if (typeof lat !== 'number' || typeof lon !== 'number') return false;
  const inBasin = lat >= 41.0 && lat <= 49.5 && lon >= -93.0 && lon <= -76.0;
  const inSeaway = lat >= 44.5 && lat <= 48.5 && lon > -76.0 && lon <= -69.8;
  return inBasin || inSeaway;
}
