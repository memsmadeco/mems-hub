import { json } from '../../lib/shared.js';
// POST /api/claude { prompt, images: [{media_type, data}], json } -> { text } or { json }
// Used to read Insights screenshots and write captions. Needs the ANTHROPIC_API_KEY secret.
export async function onRequestPost({ request, env }) {
  if (!env.ANTHROPIC_API_KEY) return json({ error: 'Claude is not set up for this Hub' }, 501);
  const { prompt, images = [], json: wantJson } = await request.json();
  if (typeof prompt !== 'string' || prompt.length > 8000 || images.length > 4) return json({ error: 'bad request' }, 400);
  const content = [
    ...images.map(i => ({ type: 'image', source: { type: 'base64', media_type: i.media_type, data: i.data } })),
    { type: 'text', text: prompt + (wantJson ? '\n\nReply with one JSON object only, no other text.' : '') }
  ];
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
    body: JSON.stringify({ model: env.CLAUDE_MODEL || 'claude-haiku-5-5', max_tokens: 1024, messages: [{ role: 'user', content }] })
  });
  if (!r.ok) return json({ error: 'Claude request failed', status: r.status }, 502);
  const out = await r.json();
  const text = (out.content || []).filter(b => b.type === 'text').map(b => b.text).join('').trim();
  if (!wantJson) return json({ text });
  const m = text.match(/\{[\s\S]*\}/);
  try { return json({ json: m ? JSON.parse(m[0]) : null }); } catch (_) { return json({ json: null }); }
}
