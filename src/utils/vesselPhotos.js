const photoCache = new Map();

const SHIP_TERMS = [
  'ship', 'vessel', 'freighter', 'bulk carrier', 'laker', 'tanker',
  'tug', 'barge', 'steamer', 'cargo', 'container', 'imo ', 'great lakes',
  'lake superior', 'lake huron', 'lake michigan', 'lake erie', 'lake ontario',
  'seaway', 'welland', 'locks', 'watercraft', 'ferry', 'yacht', 'trawler',
];

const BAD_TERMS = [
  'library', 'park', 'logo', 'flag', 'map', 'stamp', 'hotel',
  'building', 'bridge', 'statue', 'painting', 'drawing', 'diagram',
];

function cleanShipName(rawName) {
  return String(rawName || '')
    .replace(/\b(MV|SS|MT|MS|RV|USCGC|CCGS)\b\.?/gi, '')
    .replace(/\./g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function getTokens(cleaned) {
  const words = cleaned.toLowerCase().split(' ').filter(Boolean);
  const meaningful = words.filter((w) => w.length > 2);
  return meaningful.length > 0 ? meaningful : words;
}

function normalizeTitle(s) {
  return String(s || '').toLowerCase().replace(/[._-]/g, ' ');
}

function isValidImage(info) {
  if (!info) return false;
  const mime = String(info.mime || '').toLowerCase();
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(mime)) return false;
  const w = Number(info.width || 0);
  const h = Number(info.height || 0);
  if (w < 400 || h < 240 || h > w * 1.15) return false;
  return Boolean(info.thumburl || info.url);
}

async function fetchJson(url, signal) {
  const res = await fetch(url, { signal });
  if (!res.ok) return null;
  return res.json();
}

export async function lookupVerifiedShipPhoto(vessel, signal) {
  if (!vessel) return null;
  const rawName = String(vessel.name || '').trim();
  const imo = vessel.imo && Number(vessel.imo) > 0 ? Number(vessel.imo) : 0;
  if (!rawName || /^VESSEL-\d+$/i.test(rawName)) return null;

  const cacheKey = `${imo}:${rawName.toUpperCase()}`;
  if (photoCache.has(cacheKey)) {
    return photoCache.get(cacheKey);
  }

  const cleaned = cleanShipName(rawName);
  const tokens = getTokens(cleaned);

  // 1. Exact IMO match on Wikimedia Commons (unique per hull)
  if (imo) {
    try {
      const q = encodeURIComponent(`IMO ${imo}`);
      const url = `https://commons.wikimedia.org/w/api.php?action=query&origin=*&generator=search&gsrnamespace=6&gsrlimit=6&gsrsearch=${q}&prop=imageinfo&iiprop=url|size|mime|extmetadata&iiurlwidth=800&format=json`;
      const data = await fetchJson(url, signal);
      const pages = Object.values(data?.query?.pages || {});
      let best = null;
      for (const p of pages) {
        const ii = p?.imageinfo?.[0];
        if (!isValidImage(ii)) continue;
        const tl = normalizeTitle(p.title);
        const desc = String(ii?.extmetadata?.ImageDescription?.value || '').toLowerCase();
        if (!tl.includes(String(imo)) && !desc.includes(String(imo))) continue;
        const score = (tl.includes(String(imo)) ? 10 : 6) + (ii.width > ii.height ? 2 : 0);
        if (!best || score > best.score) {
          best = {
            score,
            photoUrl: ii.thumburl || ii.url,
            source: 'Wikimedia Commons',
            pageUrl: `https://commons.wikimedia.org/wiki/${encodeURIComponent(p.title)}`,
          };
        }
      }
      if (best) {
        const result = { photoUrl: best.photoUrl, source: best.source, pageUrl: best.pageUrl };
        photoCache.set(cacheKey, result);
        return result;
      }
    } catch (e) {
      if (e?.name === 'AbortError') return null;
    }
  }

  // 2. Wikimedia Commons exact name search with strict maritime verification
  if (tokens.length >= 2 || (tokens.length === 1 && tokens[0].length >= 6)) {
    try {
      const q = encodeURIComponent(cleaned);
      const url = `https://commons.wikimedia.org/w/api.php?action=query&origin=*&generator=search&gsrnamespace=6&gsrlimit=8&gsrsearch=${q}&prop=imageinfo&iiprop=url|size|mime|extmetadata&iiurlwidth=800&format=json`;
      const data = await fetchJson(url, signal);
      const pages = Object.values(data?.query?.pages || {});
      let best = null;
      for (const p of pages) {
        const ii = p?.imageinfo?.[0];
        if (!isValidImage(ii)) continue;
        const tl = normalizeTitle(p.title);
        if (!tokens.every((tok) => tl.includes(tok))) continue;
        const desc = String(ii?.extmetadata?.ImageDescription?.value || '').toLowerCase();
        const cats = String(ii?.extmetadata?.Categories?.value || '').toLowerCase();
        const combined = `${tl} ${desc} ${cats}`;
        if (!SHIP_TERMS.some((term) => combined.includes(term))) continue;
        if (BAD_TERMS.some((bad) => tl.includes(bad))) continue;
        const score = (ii.width > ii.height ? 3 : 0)
          + (combined.includes('imo ') ? 4 : 0)
          + (cats.includes('ship') || cats.includes('vessel') ? 2 : 0);
        if (!best || score > best.score) {
          best = {
            score,
            photoUrl: ii.thumburl || ii.url,
            source: 'Wikimedia Commons',
            pageUrl: `https://commons.wikimedia.org/wiki/${encodeURIComponent(p.title)}`,
          };
        }
      }
      if (best) {
        const result = { photoUrl: best.photoUrl, source: best.source, pageUrl: best.pageUrl };
        photoCache.set(cacheKey, result);
        return result;
      }
    } catch (e) {
      if (e?.name === 'AbortError') return null;
    }
  }

  // 3. Wikipedia article search with strict title + maritime extract check
  if (tokens.length >= 2) {
    try {
      const q = encodeURIComponent(`${cleaned} ship`);
      const url = `https://en.wikipedia.org/w/api.php?action=query&origin=*&generator=search&gsrlimit=4&gsrsearch=${q}&prop=pageimages|extracts&exintro=1&explaintext=1&exchars=320&pithumbsize=800&format=json`;
      const data = await fetchJson(url, signal);
      const pages = Object.values(data?.query?.pages || {});
      for (const p of pages) {
        const thumb = p?.thumbnail?.source;
        if (!thumb || /\.(svg|gif)(\?|$)/i.test(thumb)) continue;
        const tl = normalizeTitle(p.title);
        const extract = String(p.extract || '').toLowerCase();
        if (!tokens.every((tok) => tl.includes(tok))) continue;
        if (!SHIP_TERMS.some((term) => `${tl} ${extract}`.includes(term))) continue;
        const result = {
          photoUrl: thumb,
          source: 'Wikipedia',
          pageUrl: `https://en.wikipedia.org/wiki/${encodeURIComponent(p.title)}`,
        };
        photoCache.set(cacheKey, result);
        return result;
      }
    } catch (e) {
      if (e?.name === 'AbortError') return null;
    }
  }

  photoCache.set(cacheKey, null);
  return null;
}

export function getExternalPhotoLinks(vessel) {
  const imo = vessel?.imo && Number(vessel.imo) > 0 ? Number(vessel.imo) : 0;
  const mmsi = vessel?.mmsi ? String(vessel.mmsi) : '';
  const links = [];
  if (imo) {
    links.push({
      label: 'ShipSpotting',
      url: `https://www.shipspotting.com/photos/gallery?imo=${imo}`,
    });
    links.push({
      label: 'VesselFinder',
      url: `https://www.vesselfinder.com/vessels/details/${imo}`,
    });
  } else if (mmsi) {
    links.push({
      label: 'VesselFinder',
      url: `https://www.vesselfinder.com/vessels?name=${encodeURIComponent(vessel.name || mmsi)}`,
    });
    links.push({
      label: 'MarineTraffic',
      url: `https://www.marinetraffic.com/en/ais/details/ships/mmsi:${mmsi}`,
    });
  }
  return links;
}
