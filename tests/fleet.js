// A small made-up fleet. Real positions move and vanish, so tests that need to count ships bring their own.

const MIN = 60000;

/** Ships as the relay sends them, heard moments ago. */
export function fleet(now = Date.now()) {
  const ship = (mmsi, name, type, flag, lat, lon, sog, more = {}) => ({
    mmsi, name, type, flag, lat, lon, sog, cog: 90, heading: 90, length: 180, width: 23, draft: 7.2, destination: '', strait: '', lake: '',
    nav_status: sog < 0.5 ? 'Moored' : 'Underway using engine', last_updated: (now - 20000) / 1000, ...more,
  });
  return [
    ship(316001001, 'TEST ALGOMA', 'Cargo Ship', 'Canada', 44.9, -82.9, 12.4, { lake: 'Lake Huron', length: 222, destination: 'GODERICH', imo: 9000001 }),
    ship(366001002, 'NEAR NEIGHBOR', 'Cargo Ship', 'USA', 44.9, -82.8, 8.1, { lake: 'Lake Huron', destination: 'DULUTH' }),
    ship(367001003, 'DOCKED CARRIER', 'Cargo Ship', 'USA', 46.7494, -92.097, 0, { lake: 'Lake Superior', length: 305, width: 32 }),
    ship(367001004, 'HARBOR HELPER', 'Tug / Tow', 'USA', 46.7551, -92.1045, 0, { lake: 'Lake Superior', length: 28, width: 9 }),
    ship(255001005, 'LISBOA TRADER', 'Tanker', 'International', 41.5, -86.9, 11.2, { lake: 'Lake Michigan' }),
    ship(538001006, 'GULF RUNNER', 'Tanker', 'Marshall Islands', 28.2, -91.5, 13.5),
    ship(311001007, 'SUN PARADER', 'Passenger', 'Bahamas', 25.2, -78.9, 21.6, { length: 330, width: 38 }),
    ship(316001008, 'SWIFT FERRY', 'Passenger', 'Canada', 49.1, -123.4, 24.3, { length: 120, width: 24 }),
    ship(367001009, 'SLOW TOW', 'Tug / Tow', 'USA', 30.1, -88.2, 5.4, { length: 32, width: 10 }),
    ship(367001010, 'LUCKY CATCH', 'Fishing', 'USA', 42.4, -69.9, 3.2, { length: 24, width: 7 }),
    // Outside the opening view
    ship(431001011, 'FAR HARBOR MARU', 'Cargo Ship', 'Japan', 35.0, 139.9, 14.1),
  ];
}

/**
 * TEST ALGOMA's last day: under way, 4 h stopped, 3 h unheard, then on to where the fleet has it now.
 * Times are minutes before now, so `at` in a test is easy to read off.
 */
export function track(now = Date.now()) {
  const legs = [
    [-1200, 45.6, -83.3, 11], [-1080, 45.45, -82.9, 12], [-960, 45.3, -82.5, 0.1], [-720, 45.3, -82.5, 0.1],
    [-540, 45.1, -82.4, 12], [-300, 45.0, -82.7, 13], [-3, 44.9, -82.9, 12.4],
  ];
  return {
    type: 'Feature',
    geometry: { type: 'LineString', coordinates: legs.map(([, lat, lon]) => [lon, lat]) },
    properties: { times: legs.map(([m]) => new Date(now + m * MIN).toISOString()), sog: legs.map((l) => l[3]), breaks: [4] },
  };
}
