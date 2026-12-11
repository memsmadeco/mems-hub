#!/usr/bin/env node
// Mems Hub command line: how Claude agents read and save Hub records.
//
//   node scripts/hub.mjs cols                         list collections and counts
//   node scripts/hub.mjs list <col> [key=value ...]   records in a collection, optionally filtered
//   node scripts/hub.mjs get <col> <id>               one record
//   node scripts/hub.mjs put <col> <id> <file|->      save a whole record (JSON from a file or stdin)
//   node scripts/hub.mjs patch <col> <id> key=value…  change some fields of a record
//   node scripts/hub.mjs export <file>                back up every collection to a JSON file
//
// Settings (environment variables, never written in files that go to GitHub):
//   HUB_URL                  e.g. https://mems-hub.pages.dev  (local: http://localhost:8788)
//   CF_ACCESS_CLIENT_ID      Cloudflare Access service token id      (not needed locally)
//   CF_ACCESS_CLIENT_SECRET  Cloudflare Access service token secret  (not needed locally)
//
// Agents can read and save. Deleting is refused for agents by the Hub itself.
import { readFileSync, writeFileSync } from 'node:fs';

const base = (process.env.HUB_URL || '').replace(/\/$/, '');
if (!base) fail('Set HUB_URL first (for example http://localhost:8788 for the local Hub).');
const headers = { 'content-type': 'application/json' };
if (process.env.CF_ACCESS_CLIENT_ID) {
  headers['CF-Access-Client-Id'] = process.env.CF_ACCESS_CLIENT_ID;
  headers['CF-Access-Client-Secret'] = process.env.CF_ACCESS_CLIENT_SECRET || '';
}

function fail(msg) { console.error(msg); process.exit(1); }
async function call(method, path, body) {
  const r = await fetch(base + path, { method, headers, body, redirect: 'manual' });
  if (r.status >= 300 && r.status < 400) fail('The Hub asked for a login. Check the service token settings.');
  const text = await r.text();
  if (!r.ok) fail(`Hub answered ${r.status}: ${text.slice(0, 300)}`);
  return text ? JSON.parse(text) : null;
}
const all = () => call('GET', '/api/docs');
const parsePairs = pairs => Object.fromEntries(pairs.map(p => {
  const i = p.indexOf('='); if (i < 1) fail(`Expected key=value, got "${p}"`);
  const k = p.slice(0, i), v = p.slice(i + 1);
  let val = v; try { if (/^(true|false|null|-?\d+(\.\d+)?|\[.*\]|\{.*\})$/.test(v)) val = JSON.parse(v); } catch (_) {}
  return [k, val];
}));
const out = x => console.log(JSON.stringify(x, null, 2));

const [cmd, col, id, ...rest] = process.argv.slice(2);
switch (cmd) {
  case 'cols': {
    const d = await all();
    out(Object.fromEntries(Object.entries(d).map(([k, v]) => [k, v.length])));
    break;
  }
  case 'list': {
    const d = await all();
    if (!(col in d)) fail(`Unknown collection "${col}". Try: ${Object.keys(d).join(', ')}`);
    const where = parsePairs([id, ...rest].filter(Boolean));
    out(d[col].filter(r => Object.entries(where).every(([k, v]) => String(r.data[k]) === String(v))));
    break;
  }
  case 'get': {
    const d = await all();
    const r = (d[col] || []).find(r => r.id === id);
    if (!r) fail(`No ${col} record "${id}".`);
    out(r);
    break;
  }
  case 'put': {
    if (!col || !id || !rest[0]) fail('Usage: put <col> <id> <file|->');
    const text = rest[0] === '-' ? readFileSync(0, 'utf8') : readFileSync(rest[0], 'utf8');
    JSON.parse(text);
    out(await call('PUT', `/api/docs/${encodeURIComponent(col)}/${encodeURIComponent(id)}`, text));
    break;
  }
  case 'patch': {
    const d = await all();
    const r = (d[col] || []).find(r => r.id === id);
    if (!r) fail(`No ${col} record "${id}". Use put to create one.`);
    const merged = { ...r.data, ...parsePairs(rest) };
    out(await call('PUT', `/api/docs/${encodeURIComponent(col)}/${encodeURIComponent(id)}`, JSON.stringify(merged)));
    break;
  }
  case 'export': {
    if (!col) fail('Usage: export <file>');
    const d = await all();
    writeFileSync(col, JSON.stringify({ exported_at: new Date().toISOString(), ...d }, null, 2));
    console.log(`Saved ${Object.values(d).reduce((n, v) => n + v.length, 0)} records to ${col}`);
    break;
  }
  default:
    fail('Commands: cols · list <col> [k=v] · get <col> <id> · put <col> <id> <file|-> · patch <col> <id> k=v… · export <file>');
}
