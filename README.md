<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/logo-dark.svg">
    <img src="assets/logo.svg" width="112" alt="ShipFinder logo">
  </picture>
</p>

<h1 align="center">ShipFinder</h1>

ShipFinder tracks live ships on the Great Lakes and around the world, and shows each ship, port and the Soo Locks in illustrated 3D.

**[Open ShipFinder](https://shipfinder.pages.dev/)**

![The Soo Locks in 3D: the freighter Frontenac in the MacArthur Lock and the Paul R. Tregurtha waiting above, beside a panel listing ships in, approaching and through the locks](assets/soo-locks.jpg)

<table>
  <tr>
    <td width="50%"><img src="assets/great-lakes-chart.jpg" alt="Nautical chart of the Great Lakes with live ships, and a list of the largest"></td>
    <td width="50%"><img src="assets/duluth-port.jpg" alt="Duluth–Superior in 3D under snow, with the Defiance at the ore docks"></td>
  </tr>
  <tr>
    <td>Live ships on a nautical chart</td>
    <td>Duluth–Superior, with snow cover from recent weather</td>
  </tr>
</table>

## Key Features

- **Live chart**: Ships worldwide on a nautical chart, colored by type, with search, saved ships and filters for type, speed and flag.
- **Route playback**: Play any ship's route back on the chart, with its speed, its stops and the times it wasn't heard.
- **Past routes**: Any day, week or month of a ship's past year, drawn on the chart and played back.
- **Logbook**: Log the ships you see, with where you were and what you noticed. It keeps your saved ships too, and opens on any device with a passkey.
- **Great Lakes**: Every ship reporting on the lakes and the Seaway, largest first.
- **Ships in 3D**: Models matched to the type of ship, from thousand-foot lake freighters to Coast Guard cutters, shown where the ship really is.
- **Ports**: 66 ports built from mapped coastlines, docks and buildings, with the ships that are in them now.
- **Soo Locks**: Ships in the locks, on the way and passed through. The water rises and falls with them; its level is estimated, because ships don't report it.
- **Ship details**: Size, draught, destination, arrival time, speed and nearby tides.
- **Dual-Mode Data Pipeline**:
  - **Static CDN Cache**: Instant initial load (<400ms) from the GitHub Pages CDN.
  - **Live WebSocket Relay**: Sub-second streaming updates powered by an aiohttp cloud backend.
  - **Dead-Reckoning Engine**: Real-time nautical physics engine advancing underway vessels smoothly between AIS pings.

---

## Architecture

ShipFinder uses a hybrid architecture designed for reliability and instant loading:

1. **Frontend (Cloudflare Pages)**: Static React/Vite SPA hosted on Cloudflare Pages, with a copy on GitHub Pages that also serves the ship snapshot.
2. **Background Ingest (GitHub Actions)**: Collects live Open Waters AIS positions about every 20 minutes to keep static fleet snapshots fresh.
3. **Live Cloud Relay (Render)**: Python/aiohttp service (`server.py`) that collects positions from Open Waters AIS and broadcasts live WebSocket deltas directly to connected browsers.
4. **Logbook (Cloudflare Pages Functions and D1)**: `functions/logbook` answers requests under `/logbook`, and a D1 SQL database holds logbooks, saved ships and sightings. Passkeys and backup codes stand in for passwords. The code is in [`logbook/`](logbook).

Past routes go straight from Open Waters AIS to the browser and are never stored: some of the sources behind them don't allow their positions to be passed on.

---

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Python 3.10+ (for local backend relay)

### 1. Run the Frontend Locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 2. (Optional) Run the Backend Relay Locally

To run the live relay locally:

```bash
pip install -r requirements.txt
python server.py
```

The relay binds to `http://localhost:8080` (or `PORT` environment variable) and exposes:
- `GET /health`: Health and fleet stats
- `GET /api/vessels`: Fleet JSON
- `GET /ws`: Real-time WebSocket stream

### 3. (Optional) Run the Logbook Locally

```bash
npm run logbook
```

This builds the site and serves it at [http://localhost:8788](http://localhost:8788) with its real server code, on a database kept in `.wrangler`. It needs no Cloudflare account.

### 4. Run the Tests

```bash
npx playwright install chromium   # once
npm test
npm run test:logbook
```

The tests build the site and use it in a real browser at desktop and phone sizes. They cover the filters, playback, ports and 3D view, and fail if anything on screen overlaps or the page logs an error. Every outside service is replaced by a stand-in, so they need no network and never touch the live feed. The logbook has its own tests, which run against its real server and an empty local database. To rerun against the last build, set `SKIP_BUILD=1`.

---

## Deployment

### GitHub Pages (Frontend)

1. Navigate to **Settings** → **Pages** in your GitHub repository.
2. Under **Build and deployment** → **Source**, select **Deploy from a branch**, then `gh-pages` and `/ (root)`.
3. Push to `main` to trigger the build and deployment workflow (`.github/workflows/deploy.yml`), which updates `gh-pages`. A commit has to pass the tests before it is deployed.

### Cloudflare Pages (Frontend)

1. In Cloudflare, create a Pages project from this repository, with `main` as the production branch.
2. Set the build command to `npm run build` and the output directory to `dist`.
3. For the logbook, create a D1 database with `npx wrangler d1 create shipfinder-logbook`, put its id in [`wrangler.toml`](wrangler.toml), and create its tables with `npx wrangler d1 migrations apply DB --remote`. Run that last command again whenever a file is added to `logbook/migrations`, before deploying.

The logbook is only on the Cloudflare site. The GitHub Pages copy keeps saved ships in the browser.

Live positions still come from the GitHub Pages copy of `vessels.json`, which is over Cloudflare's 25 MiB file limit. Keep GitHub Pages running.

### Cloud Relay (Backend)

The backend runs as a Python web service. A [`render.yaml`](render.yaml), [`Dockerfile`](Dockerfile), and [`Procfile`](Procfile) are included for 1-click or container deployment.

To deploy on Render:
1. Create a new **Web Service** on [Render](https://dashboard.render.com/).
2. Connect your repository.
3. Optional environment variable:
   - `OPENWATERS_API_KEY`: Your Open Waters API key, if you have one.
4. Render will build and run `python server.py`.

---

## Tech Stack

- **Frontend**: React 18, Vite 4, Tailwind CSS, Lucide Icons
- **3D Visualization**: Three.js (WebGL)
- **Mapping**: Leaflet, MapLibre GL, OpenStreetMap, Open Waters Seamap, Esri
- **Tests**: Playwright
- **Backend**: Python 3, aiohttp, websockets, Open Waters AIS
- **Logbook**: Cloudflare Pages Functions, D1 (SQLite), SimpleWebAuthn
