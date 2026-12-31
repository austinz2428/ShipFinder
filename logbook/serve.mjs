// Serves the built site with its logbook, on a database kept on this computer. Used by `npm run logbook` and its tests.
//   --port 8788   where to listen
//   --fresh       start from an empty database
import { spawn, spawnSync } from 'node:child_process';
import { rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const args = process.argv.slice(2);
const fresh = args.includes('--fresh');
const port = args.includes('--port') ? Number(args[args.indexOf('--port') + 1]) : 8788;
const state = fresh ? path.join(tmpdir(), `shipfinder-logbook-${port}`) : path.join('.wrangler', 'state');
if (fresh) rmSync(state, { recursive: true, force: true });

// Wrangler needs a newer Node than the site does, so npx brings its own. WRANGLER names a copy that is already installed.
const command = process.env.WRANGLER ? `"${process.env.WRANGLER}"` : 'npx --yes -p node@22 -p wrangler@4 wrangler';
const options = { stdio: 'inherit', shell: true, env: { ...process.env, CI: '1', WRANGLER_SEND_METRICS: 'false' } };

const made = spawnSync(`${command} d1 migrations apply DB --local --persist-to "${state}"`, options);
if (made.status) process.exit(made.status);
const site = spawn(`${command} pages dev --port ${port} --ip localhost --persist-to "${state}"`, options);
site.on('exit', (code) => process.exit(code ?? 0));
['SIGINT', 'SIGTERM'].forEach((s) => process.on(s, () => site.kill(s)));
