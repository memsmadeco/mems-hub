// The Mems Hub as one Cloudflare Worker: every request passes the login check first,
// then goes to the API or to the static files in public/ (the Hub page, icons, fonts).
import { onRequest as checkLogin } from '../functions/_middleware.js';
import { onRequestGet as getDocs } from '../functions/api/docs.js';
import { onRequestPut as putDoc, onRequestDelete as deleteDoc } from '../functions/api/docs/[col]/[id].js';
import { onRequestGet as getMe } from '../functions/api/me.js';
import { onRequestPost as askClaude } from '../functions/api/claude.js';
import { json } from '../lib/shared.js';

function route(request, env) {
  const { pathname } = new URL(request.url);
  const m = request.method;
  if (pathname === '/api/docs') return m === 'GET' ? { handler: getDocs } : { status: 405 };
  const doc = pathname.match(/^\/api\/docs\/([^/]+)\/([^/]+)$/);
  if (doc) {
    const params = { col: decodeURIComponent(doc[1]), id: decodeURIComponent(doc[2]) };
    if (m === 'PUT') return { handler: putDoc, params };
    if (m === 'DELETE') return { handler: deleteDoc, params };
    return { status: 405 };
  }
  if (pathname === '/api/me') return m === 'GET' ? { handler: getMe } : { status: 405 };
  if (pathname === '/api/claude') return m === 'POST' ? { handler: askClaude } : { status: 405 };
  if (pathname.startsWith('/api/')) return { status: 404 };
  return { handler: () => env.ASSETS.fetch(request) };
}

export default {
  async fetch(request, env) {
    const r = route(request, env);
    const ctx = { request, env, params: r.params || {}, data: {} };
    ctx.next = async () => r.handler ? r.handler(ctx) : json({ error: r.status === 404 ? 'not found' : 'method not allowed' }, r.status);
    return checkLogin(ctx);
  },
};
