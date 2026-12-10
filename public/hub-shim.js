// Mems Hub on Cloudflare: gives the page the same window.claude.use('db' | 'user' | 'sample')
// it has inside Claude, backed by this site's own /api (D1 database + Claude API).
(() => {
  'use strict';
  const POLL_MS = 30000;
  const subs = new Map(); // col -> Set of callbacks
  let cache = null, loading = null, lastLoad = 0;

  async function api(path, opts = {}) {
    const r = await fetch('/api/' + path, { credentials: 'same-origin', ...opts,
      headers: { 'content-type': 'application/json', ...(opts.headers || {}) } });
    if (r.status === 401 || r.status === 403 || r.redirected) { location.reload(); throw new Error('signed out'); }
    if (!r.ok) { const e = new Error('api ' + r.status); e.status = r.status; try { e.body = await r.json(); } catch (_) {} throw e; }
    return r.status === 204 ? null : r.json();
  }

  function snapOf(col) {
    const rows = (cache && cache[col]) || [];
    return { docs: rows.map(d => ({ id: d.id, data: () => d.data })) };
  }
  function emit(col) { for (const cb of subs.get(col) || []) { try { cb(snapOf(col)); } catch (_) {} } }

  async function load() {
    if (loading) return loading;
    loading = api('docs').then(all => { cache = all; lastLoad = Date.now(); for (const col of subs.keys()) emit(col); })
      .finally(() => { loading = null; });
    return loading;
  }
  setInterval(() => { if (document.visibilityState === 'visible') load().catch(() => {}); }, POLL_MS);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && Date.now() - lastLoad > 5000) load().catch(() => {});
  });

  const db = {
    collection(col) {
      return {
        onSnapshot(cb, onErr) {
          if (!subs.has(col)) subs.set(col, new Set());
          subs.get(col).add(cb);
          if (cache) cb(snapOf(col)); else load().catch(err => onErr && onErr(err));
          return () => subs.get(col).delete(cb);
        }
      };
    },
    doc(path) {
      const [col, id] = path.split('/');
      const url = 'docs/' + encodeURIComponent(col) + '/' + encodeURIComponent(id);
      const local = data => {
        if (!cache) return;
        const rows = cache[col] = (cache[col] || []).filter(d => d.id !== id);
        if (data) rows.push({ id, data });
      };
      return {
        async set(data) { await api(url, { method: 'PUT', body: JSON.stringify(data) }); local(data); },
        async delete() { await api(url, { method: 'DELETE' }); local(null); }
      };
    }
  };

  const user = { async can() { return true; }, async me() { return api('me'); } };

  const toB64 = f => new Promise((res, rej) => {
    const fr = new FileReader();
    fr.onload = () => res({ media_type: f.type || 'image/png', data: String(fr.result).split(',')[1] });
    fr.onerror = rej; fr.readAsDataURL(f);
  });
  async function ask(prompt, opts = {}, json = false) {
    const images = await Promise.all((opts.images || []).map(toB64));
    try { return await api('claude', { method: 'POST', body: JSON.stringify({ prompt, images, json }) }); }
    catch (err) { if (err.status === 501) err.code = 'not_granted'; throw err; }
  }
  const sample = (prompt, opts) => ask(prompt, opts, false);
  sample.json = (prompt, opts) => ask(prompt, opts, true).then(r => r && r.json);

  const services = { db, user, sample };
  window.claude = { use: async name => services[name] || null };
})();
