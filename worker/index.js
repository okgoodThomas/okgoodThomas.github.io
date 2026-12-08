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
    if (!ALLOW.includes(origin) && new URL(req.url).pathname !== '/check') return json({ error: 'forbidden' }, 403, origin);
    if (!env.DEEPL_KEY) return json({ error: 'no key' }, 500, origin);

    const key = env.DEEPL_KEY.trim();
    const auth = { 'Authorization': 'DeepL-Auth-Key ' + key };
    // 키 종류에 따라 접속 주소가 다르므로 두 곳을 모두 시도하고, 된 곳을 기억한다
    const BASES = key.endsWith(':fx') ? ['https://api-free.deepl.com', 'https://api.deepl.com'] : ['https://api.deepl.com', 'https://api-free.deepl.com'];
    if (globalThis.__dlBase) BASES.unshift(globalThis.__dlBase);
    async function dl(p, init) {
      let last = null;
      for (const base of [...new Set(BASES)]) {
        const r = await fetch(base + p, init);
        if (r.status !== 403 && r.status !== 401) { globalThis.__dlBase = base; return r; }
        last = r;
      }
      return last;
    }
    const path = new URL(req.url).pathname;

    try {
      if (path === '/languages') {
        const r = await dl('/v2/languages?type=target', { headers: auth });
        return json(await r.json(), r.status, origin);
      }
      if (path === '/check') {
        const r = await dl('/v2/usage', { headers: auth });
        let detail = '';
        try { detail = JSON.stringify(await r.json()); } catch (e) {}
        return json({ deepl: r.status, endpoint: globalThis.__dlBase || 'none', keyType: key.endsWith(':fx') ? 'free(:fx)' : 'other', keyLength: key.length, detail }, 200, origin);
      }
      if (path === '/usage') {
        const r = await dl('/v2/usage', { headers: auth });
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
        if (/^(prefer_more|prefer_less)$/.test(b.formality || '')) body.formality = b.formality;
        const r = await dl('/v2/translate', {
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
