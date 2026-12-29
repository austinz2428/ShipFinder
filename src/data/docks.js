// Great Lakes docks that handle one bulk cargo, placed from the map: what ships load there, or bring there.
// Docks and ports that handle several cargoes are left out or marked, so they never lead to a confident guess.

const ORE = 'iron ore pellets', STONE = 'limestone', SALT = 'salt', GRAIN = 'grain', COAL = 'coal', CEMENT = 'cement';

// name as it reads after "at", latitude, longitude, radius in km
const D = (name, lat, lon, r, what) => ({ name, lat, lon, r, ...what });

export const DOCKS = [
  D('the ore docks in Two Harbors', 47.0160, -91.6735, 0.9, { load: ORE }),
  D('the ore dock in Silver Bay', 47.2850, -91.2600, 1.6, { load: ORE }),
  D('the CN ore docks in Duluth', 46.7480, -92.1325, 0.6, { load: ORE }),
  D('the BNSF ore dock in Superior', 46.6985, -92.0215, 0.9, { load: ORE }),
  D('the ore dock in Marquette', 46.5790, -87.3872, 0.6, { load: ORE }),
  D('the Midwest Energy coal dock in Superior', 46.7431, -92.1135, 0.35, { load: COAL }),
  D('a grain elevator in Duluth', 46.7625, -92.1038, 0.25, { load: GRAIN }),
  D('a grain elevator in Duluth', 46.7690, -92.1093, 0.3, { load: GRAIN }),
  D('the quarry dock in Calcite', 45.4130, -83.7800, 1.6, { load: STONE }),
  D('the quarry dock in Stoneport', 45.2960, -83.4200, 1.6, { load: STONE }),
  D('the quarry dock in Port Inland', 45.9650, -85.8740, 1.8, { load: STONE }),
  D('the quarry dock in Port Dolomite', 45.9830, -84.2720, 1.8, { load: STONE }),
  D('the quarry dock on Drummond Island', 45.9900, -83.7650, 3, { load: STONE }),
  D('the quarry dock near Meldrum Bay', 45.9100, -83.2200, 2.6, { load: STONE }),
  D('the quarry dock in Marblehead', 41.5320, -82.7300, 1.6, { load: STONE }),
  D('the salt mine in Goderich', 43.7465, -81.7285, 0.7, { load: SALT }),
  D('the salt mine in Windsor', 42.2560, -83.1070, 0.5, { load: SALT }),
  D('the salt mine in Fairport', 41.7560, -81.2900, 1.5, { load: SALT }),
  D('the cement plant in Alpena', 45.0690, -83.4010, 1, { load: CEMENT }),
  D('the cement plant in Charlevoix', 45.3170, -85.3020, 1, { load: CEMENT }),
  // Ore comes in here on big lakers and goes up the river on small ones
  D('the ore dock in Cleveland', 41.4965, -81.7235, 0.5, { take: ORE, load: ORE, shuttle: true }),
  D('the steel mill in Cleveland', 41.4655, -81.6735, 0.9, { take: ORE, mill: true }),
  D('the steel mill in Gary', 41.6185, -87.3260, 1.8, { take: ORE, mill: true }),
  D('the steel mill in Burns Harbor', 41.6440, -87.1450, 1.4, { take: ORE, mill: true }),
  D('the steel mill in Indiana Harbor', 41.6720, -87.4400, 1.8, { take: ORE, mill: true }),
  D('the steel mill on Zug Island', 42.2836, -83.1082, 0.8, { take: ORE, mill: true }),
  D('the ore dock in Conneaut', 41.9700, -80.5480, 1.2, { take: ORE, mill: true }),
  D('the ore dock in Toledo', 41.7001, -83.4520, 0.6, { take: ORE, mill: true }),
  D('the steel mill in Nanticoke', 42.7950, -80.0800, 1.2, { take: ORE, mill: true }),
];

// Ports as crews write them. `only` ports see almost nothing but ships coming to load.
export const LOADING_PORTS = [
  [/TWO HARBORS|TWO HBRS|\bUS ?TWH\b/, 'Two Harbors', ORE, true],
  [/SILVER BAY/, 'Silver Bay', ORE, true],
  [/MARQUETTE|\bUS ?MQT\b/, 'Marquette', ORE, false],
  [/SUPERIOR|DULUTH|\bUS ?(DLH|SUW)\b/, 'Duluth–Superior', null, false],
  [/CALCITE|ROGERS CITY/, 'Calcite', STONE, true],
  [/STONE ?PORT/, 'Stoneport', STONE, true],
  [/PORT INLAND/, 'Port Inland', STONE, true],
  [/CEDARVILLE|DOLOMITE/, 'Port Dolomite', STONE, true],
  [/DRUMMOND/, 'Drummond Island', STONE, true],
  [/MELDRUM/, 'Meldrum Bay', STONE, true],
  [/MARBLEHEAD/, 'Marblehead', STONE, true],
  [/GODERICH|\bCA ?GOD\b/, 'Goderich', SALT, true],
  [/\bCLE\W+CARGILL/, 'the Cleveland salt mine', SALT, true],
  [/THUNDER BAY|\bCA ?THU\b/, 'Thunder Bay', GRAIN, true],
];

/** Where ore from Lake Superior is bound. */
export const ORE_PORTS = [
  [/\bGARY\b|\bUS ?GRY\b/, 'Gary'], [/BURNS HARBOR|\bUS ?BUH\b/, 'Burns Harbor'], [/INDIANA HARBOR/, 'Indiana Harbor'], [/\bZUG\b/, 'Zug Island'],
  [/CONNEAUT/, 'Conneaut'], [/DEARBORN|ROUGE/, 'Dearborn'], [/NANTICOKE|\bCA ?NAN\b/, 'Nanticoke'],
];

/** Elevators on the St. Lawrence that take lake grain and reload it for the ocean. */
export const GRAIN_PORTS = /BAIE COMEAU|\bSOREL\b|\bCA ?SOR\b|PORT CARTIER|TROIS RIV|QUEBEC|\bCA ?QUE\b|MONTREAL|\bCA ?MTR\b/;
