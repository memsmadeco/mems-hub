import { COLLECTIONS, json } from '../../../../lib/shared.js';
const bad = (params) => !COLLECTIONS.includes(params.col) || !params.id || params.id.length > 120;

// PUT /api/docs/:col/:id  body = the record (without id)
export async function onRequestPut({ request, env, params, data }) {
  if (bad(params)) return json({ error: 'unknown collection' }, 400);
  const body = await request.text();
  if (body.length > 200000) return json({ error: 'too large' }, 413);
  let obj; try { obj = JSON.parse(body); } catch (_) { return json({ error: 'bad json' }, 400); }
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return json({ error: 'bad record' }, 400);
  delete obj.id;
  await env.DB.prepare(`INSERT INTO docs (col, id, data, updated_at, updated_by) VALUES (?1, ?2, ?3, datetime('now'), ?4)
    ON CONFLICT(col, id) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at, updated_by = excluded.updated_by`)
    .bind(params.col, params.id, JSON.stringify(obj), data.email).run();
  return json({ ok: true });
}

// DELETE /api/docs/:col/:id
export async function onRequestDelete({ env, params }) {
  if (bad(params)) return json({ error: 'unknown collection' }, 400);
  await env.DB.prepare('DELETE FROM docs WHERE col = ?1 AND id = ?2').bind(params.col, params.id).run();
  return new Response(null, { status: 204 });
}
