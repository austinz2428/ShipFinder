import { answer } from '../../logbook/api';

// Cloudflare Pages runs this for /logbook and everything under it. All other paths are plain files.
export const onRequest = ({ request, env }) => answer(request, env.DB);
