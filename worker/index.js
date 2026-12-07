// 토마스 다국어말하기연습기 — DeepL 번역 중계 (Cloudflare Worker)
// 배포: Cloudflare Workers Builds (GitHub 연결, 경로 /worker)
// DeepL 키는 Cloudflare 설정의 비밀 변수 DEEPL_KEY 에만 저장합니다.
const ALLOW = ['https://okgoodthomas.github.io', 'null'];

function cors(origin) {
  return {
    'Access-Control-Allow-Origin': ALLOW.includes(origin) ? origin : ALLOW[0],
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin'
  };
}
function json(data, status, origin) {
  return new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', ...cors(origin) } });
}

export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin') || '';
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors(origin) });
    if (!ALLOW.includes(origin)) return json({ error: 'forbidden' }, 403, origin);
    if (!env.DEEPL_KEY) return json({ error: 'no key' }, 500, origin);

    const key = env.DEEPL_KEY.trim();
    const base = key.endsWith(':fx') ? 'https://api-free.deepl.com' : 'https://api.deepl.com';
    const auth = { 'Authorization': 'DeepL-Auth-Key ' + key };
    const path = new URL(req.url).pathname;

    try {
      if (path === '/languages') {
        const r = await fetch(base + '/v2/languages?type=target', { headers: auth });
        return json(await r.json(), r.status, origin);
      }
      if (path === '/usage') {
        const r = await fetch(base + '/v2/usage', { headers: auth });
        return json(await r.json(), r.status, origin);
      }
      if (path === '/translate' && req.method === 'POST') {
        const b = await req.json();
        const many = Array.isArray(b.texts);
        const list = (many ? b.texts : [b.text]).slice(0, 50).map(t => String(t || '').slice(0, 500));
        if (!list.length || !list[0] || !b.target || list.join('').length > 5000) return json({ error: 'bad request' }, 400, origin);
        const body = { text: list, target_lang: String(b.target).toUpperCase() };
        if (b.source) body.source_lang = String(b.source).toUpperCase();
        if (b.context) body.context = String(b.context).slice(0, 1000);
        if (b.xml) body.tag_handling = 'xml';
        const r = await fetch(base + '/v2/translate', {
          method: 'POST',
          headers: { ...auth, 'Content-Type': 'application/json' },
          body: JSON.stringify(body)
        });
        if (!r.ok) return json({ error: 'deepl ' + r.status }, r.status, origin);
        const d = await r.json();
        const out = (d.translations || []).map(x => x.text);
        return json(many ? { texts: out } : { text: out[0] || '' }, 200, origin);
      }
      return json({ ok: true, app: 'thomas-speaking' }, 200, origin);
    } catch (e) {
      return json({ error: 'proxy error' }, 502, origin);
    }
  }
};
