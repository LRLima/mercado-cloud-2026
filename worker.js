// Cloud backup of the roadmap marks. The client sends a passphrase; KV stores the state under its SHA-256.
const MAX = 32 * 1024;
const json = (b, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
async function keyOf(code) {
  const h = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('trilha:' + code));
  return 's:' + [...new Uint8Array(h)].map(b => b.toString(16).padStart(2, '0')).join('');
}
export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname !== '/api/state') return env.ASSETS.fetch(req);
    const code = req.headers.get('x-sync-code') || '';
    if (code.length < 8) return json({ error: 'code' }, 400);
    const k = await keyOf(code);
    if (req.method === 'GET') {
      const v = await env.STATE.get(k);
      return json(v ? JSON.parse(v) : null);
    }
    if (req.method === 'PUT') {
      const body = await req.text();
      if (body.length > MAX) return json({ error: 'size' }, 413);
      let d; try { d = JSON.parse(body) } catch { return json({ error: 'json' }, 400) }
      if (typeof d !== 'object' || !d || typeof d.ts !== 'number') return json({ error: 'shape' }, 400);
      const old = await env.STATE.get(k);
      // keep the last overwritten version so one bad write can be undone
      if (old) await env.STATE.put(k + ':prev', old);
      await env.STATE.put(k, JSON.stringify({ status: d.status || {}, plan: d.plan || {}, market: d.market || 'BR', ts: d.ts }));
      return json({ ok: true, ts: d.ts });
    }
    return json({ error: 'method' }, 405);
  }
};
