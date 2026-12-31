import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Cloudflare Pages rejects files over 25 MiB and vessels.json is larger, so builds there read the copy
// GitHub Pages serves. Cloudflare sets CF_PAGES during its builds.
const SNAPSHOT_URL = process.env.CF_PAGES ? 'https://austinz2428.github.io/ShipFinder/vessels.json' : './vessels.json';

export default defineConfig({
  define: { __SNAPSHOT_URL__: JSON.stringify(SNAPSHOT_URL) },
  plugins: [react()],
  base: './', // Ensures assets load cleanly on GitHub Pages subpaths (e.g. username.github.io/repo/)
  server: {
    port: 5173,
    host: true,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true
      },
      '/ws': {
        target: 'ws://localhost:8080',
        ws: true
      }
    }
  }
});
