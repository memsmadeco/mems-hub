import { COLLECTIONS, json } from '../../lib/shared.js';
// GET /api/docs -> { clients: [{id, data}], ... } every collection in one read
export async function onRequestGet({ env }) {
  const { results } = await env.DB.prepare('SELECT col, id, data FROM docs').all();
  const out = Object.fromEntries(COLLECTIONS.map(c => [c, []]));
  for (const r of results) if (out[r.col]) out[r.col].push({ id: r.id, data: JSON.parse(r.data) });
  return json(out);
}
