// Every request (page, files and /api) must carry a valid Cloudflare Access login
// for one of the allowed emails. Access shows the sign-in screen; this double-checks it,
// so the site stays private even on its *.pages.dev address.
let jwks = null, jwksAt = 0;

const b64u = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(s.length / 4) * 4, '=')), c => c.charCodeAt(0));
const parse = s => JSON.parse(new TextDecoder().decode(b64u(s)));

async function verify(token, env) {
  const [h, p, sig] = token.split('.');
  if (!h || !p || !sig) return null;
  const header = parse(h), payload = parse(p);
  const team = 'https://' + env.ACCESS_TEAM_DOMAIN;
  if (!jwks || Date.now() - jwksAt > 3600e3) {
    jwks = (await (await fetch(team + '/cdn-cgi/access/certs')).json()).keys; jwksAt = Date.now();
  }
  const jwk = jwks.find(k => k.kid === header.kid);
  if (!jwk || header.alg !== 'RS256') return null;
  const key = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  const ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, b64u(sig), new TextEncoder().encode(h + '.' + p));
  if (!ok) return null;
  const now = Date.now() / 1000;
  const aud = [].concat(payload.aud || []);
  if (payload.exp < now || payload.iss !== team || !aud.includes(env.ACCESS_AUD)) return null;
  return payload;
}

export async function onRequest(ctx) {
  const { request, env } = ctx;
  if (env.DEV_NO_AUTH === '1') { ctx.data.email = 'dev@local'; return ctx.next(); }
  const deny = msg => new Response(msg, { status: 403, headers: { 'content-type': 'text/plain' } });
  if (!env.ACCESS_TEAM_DOMAIN || !env.ACCESS_AUD) return deny('Mems Hub is not set up yet: Cloudflare Access is missing.');
  const token = request.headers.get('cf-access-jwt-assertion') ||
    (request.headers.get('cookie') || '').match(/CF_Authorization=([^;]+)/)?.[1];
  let payload = null;
  try { payload = token && await verify(token, env); } catch (_) {}
  // Claude agents sign in with a Cloudflare Access service token (no email, a common_name instead).
  // They may read and save drafts, never delete. Their saves are logged as "agent:<token id>".
  const agentId = !payload?.email && payload?.common_name ? String(payload.common_name) : '';
  const agents = (env.ALLOWED_SERVICE_TOKENS || '').split(',').map(s => s.trim()).filter(Boolean);
  if (agentId) {
    if (!agents.includes(agentId)) return deny('This agent is not allowed into the Mems Hub.');
    if (request.method === 'DELETE') return deny('Agents may not delete Hub records.');
    ctx.data.email = 'agent:' + agentId;
    return ctx.next();
  }
  const email = (payload?.email || '').toLowerCase();
  const allowed = (env.ALLOWED_EMAILS || '').toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
  if (!email || !allowed.includes(email)) return deny('This is a private page for the Mems Made Co owners.');
  ctx.data.email = email;
  return ctx.next();
}
