// thony-whatsapp — registra cliques nos botões de WhatsApp do site
// thonyoliveiraimoveis.online e cruza com a mensagem que chega no WhatsApp
// do Thony (código "Ref. TO-XXXXX" no fim da mensagem pronta).
//
// Rotas:
//   POST /api/click            (público, site)        → grava o clique
//   GET|POST /api/wa/inbound   (?key=INBOUND_KEY)     → webhook WAHA ou Meta Cloud API
//   GET  /api/dashboard        (Bearer DASH_PASSWORD) → dados do /dashboard
//   GET  /api/health

const SITE_ORIGINS = [
  'https://www.thonyoliveiraimoveis.online',
  'https://thonyoliveiraimoveis.online',
  'https://thony-oliveira-imoveis.nexaclouds.online',
];
const REF_RE = /\bTO-([A-HJ-NP-Z2-9]{5})\b/i;

function cors(request) {
  const origin = request.headers.get('Origin') || '';
  return {
    'Access-Control-Allow-Origin': SITE_ORIGINS.includes(origin) ? origin : SITE_ORIGINS[0],
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
}

function json(request, data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...cors(request) },
  });
}

const cut = (v, n) => (v == null ? null : String(v).slice(0, n));

function safeEqual(a, b) {
  a = String(a || '');
  b = String(b || '');
  if (!a || !b || a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

function deviceFrom(ua) {
  ua = String(ua || '');
  if (/iPad|Tablet/i.test(ua)) return 'Tablet';
  if (/Mobi|Android|iPhone/i.test(ua)) return /iPhone/i.test(ua) ? 'Celular (iPhone)' : 'Celular (Android)';
  return 'Computador';
}

function sourceFrom(referrer, utm) {
  if (utm && utm.utm_source) return String(utm.utm_source);
  const r = String(referrer || '').toLowerCase();
  if (!r) return 'Direto';
  if (r.includes('google.')) return 'Google';
  if (r.includes('instagram.')) return 'Instagram';
  if (r.includes('facebook.') || r.includes('fb.')) return 'Facebook';
  if (r.includes('tiktok.')) return 'TikTok';
  if (r.includes('youtube.')) return 'YouTube';
  if (r.includes('bing.')) return 'Bing';
  if (r.includes('chatgpt.') || r.includes('openai.')) return 'ChatGPT';
  if (r.includes('thonyoliveiraimoveis')) return 'Site';
  try { return new URL(r).hostname.replace(/^www\./, ''); } catch { return 'Outro'; }
}

async function handleClick(request, env) {
  let b = {};
  try { b = JSON.parse(await request.text()); } catch { return json(request, { ok: false, error: 'json' }, 400); }
  const m = REF_RE.exec(String(b.ref || ''));
  if (!m) return json(request, { ok: false, error: 'ref' }, 400);
  const ref = 'TO-' + m[1].toUpperCase();
  const cf = request.cf || {};
  const ua = request.headers.get('User-Agent') || '';
  const utm = b.utm && typeof b.utm === 'object' ? b.utm : null;
  await env.DB.prepare(
    `INSERT OR IGNORE INTO clicks (ref, at, visitor, page, slug, label, referrer, source, utm, city, region, country, device, ua, msg)
     VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14, ?15)`
  ).bind(
    ref,
    new Date().toISOString(),
    cut(b.visitor, 40),
    cut(b.page, 300),
    cut(b.slug, 120),
    cut(b.label, 160),
    cut(b.referrer, 300),
    cut(sourceFrom(b.referrer, utm), 60),
    utm ? cut(JSON.stringify(utm), 400) : null,
    cut(cf.city, 80),
    cut(cf.regionCode || cf.region, 40),
    cut(cf.country, 4),
    deviceFrom(ua),
    cut(ua, 300),
    cut(b.msg, 300)
  ).run();
  return json(request, { ok: true, ref });
}

// Normaliza mensagens recebidas de WAHA (event "message") ou Meta Cloud API.
function extractMessages(body) {
  const out = [];
  // WAHA
  if (body && body.payload && (body.event === 'message' || body.event === 'message.any')) {
    const p = body.payload;
    if (!p.fromMe) {
      const d = p._data || {};
      const key = d.key || {};
      const candidates = [p.from, key.remoteJidAlt, key.senderPn, d.from, p.participant]
        .map((x) => String(x || ''))
        .filter(Boolean);
      const pn = candidates.find((x) => /@(c\.us|s\.whatsapp\.net)$/.test(x)) || candidates[0] || '';
      out.push({
        provider: 'waha',
        id: p.id || null,
        phone: pn.replace(/@.*/, '').replace(/\D/g, '') || pn,
        name: d.notifyName || d.pushName || (p.contact && p.contact.pushname) || null,
        text: p.body || '',
        ts: p.timestamp ? new Date(p.timestamp * 1000).toISOString() : new Date().toISOString(),
      });
    }
  }
  // Meta WhatsApp Cloud API
  if (body && Array.isArray(body.entry)) {
    for (const e of body.entry) {
      for (const c of e.changes || []) {
        const v = c.value || {};
        const names = {};
        for (const ct of v.contacts || []) names[ct.wa_id] = ct.profile && ct.profile.name;
        for (const msg of v.messages || []) {
          out.push({
            provider: 'meta',
            id: msg.id,
            phone: msg.from,
            name: names[msg.from] || null,
            text: (msg.text && msg.text.body) || (msg.button && msg.button.text) || '',
            ts: msg.timestamp ? new Date(Number(msg.timestamp) * 1000).toISOString() : new Date().toISOString(),
          });
        }
      }
    }
  }
  return out;
}

async function handleInbound(request, env, url) {
  const key = url.searchParams.get('key') || '';
  // Verificação do webhook da Meta (GET com hub.challenge)
  if (request.method === 'GET') {
    if (url.searchParams.get('hub.mode') === 'subscribe' && safeEqual(url.searchParams.get('hub.verify_token'), env.INBOUND_KEY)) {
      return new Response(url.searchParams.get('hub.challenge') || '', { status: 200 });
    }
    return new Response('forbidden', { status: 403 });
  }
  if (!safeEqual(key, env.INBOUND_KEY)) return new Response('forbidden', { status: 403 });
  let body = {};
  try { body = await request.json(); } catch { return new Response('ok'); }
  let matched = 0;
  for (const m of extractMessages(body)) {
    const r = REF_RE.exec(m.text || '');
    if (!r) continue;
    const ref = 'TO-' + r[1].toUpperCase();
    await env.DB.prepare(
      `INSERT OR IGNORE INTO chats (ref, at, phone, name, text, msg_id, provider) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)`
    ).bind(ref, m.ts, cut(m.phone, 40), cut(m.name, 120), cut(m.text, 1000), cut(m.id, 200), m.provider).run();
    matched++;
  }
  return json(request, { ok: true, matched });
}

async function handleDashboard(request, env, url) {
  const auth = (request.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '');
  if (!safeEqual(auth, env.DASH_PASSWORD)) return json(request, { ok: false, error: 'senha' }, 401);
  const days = Math.min(365, Math.max(1, Number(url.searchParams.get('days') || 30)));
  const since = new Date(Date.now() - days * 86400000).toISOString();
  const rows = await env.DB.prepare(
    `SELECT c.ref, c.at, c.visitor, c.page, c.slug, c.label, c.msg, c.source, c.city, c.region, c.country, c.device,
            h.phone, h.name, h.text, h.at AS chat_at
       FROM clicks c
       LEFT JOIN chats h ON h.id = (SELECT id FROM chats WHERE ref = c.ref ORDER BY at ASC LIMIT 1)
      WHERE c.at >= ?1
      ORDER BY c.at DESC
      LIMIT 1000`
  ).bind(since).all();
  const list = rows.results || [];
  const visitors = new Set(list.map((r) => r.visitor).filter(Boolean));
  const chats = list.filter((r) => r.phone);
  const bySlug = {};
  for (const r of list) {
    const k = r.slug || '(geral)';
    bySlug[k] = bySlug[k] || { slug: k, clicks: 0, chats: 0 };
    bySlug[k].clicks++;
    if (r.phone) bySlug[k].chats++;
  }
  const lastChat = await env.DB.prepare(`SELECT at FROM chats ORDER BY at DESC LIMIT 1`).first();
  return json(request, {
    ok: true,
    days,
    totals: { clicks: list.length, visitors: visitors.size, chats: chats.length },
    bySlug: Object.values(bySlug).sort((a, b) => b.clicks - a.clicks),
    inboundConnected: Boolean(lastChat),
    lastInboundAt: lastChat ? lastChat.at : null,
    rows: list,
  });
}

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors(request) });
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, '') || '/';
    try {
      if (path === '/' || path === '/api/health') return json(request, { ok: true, service: 'thony-whatsapp' });
      if (path === '/api/click' && request.method === 'POST') return await handleClick(request, env);
      if (path === '/api/wa/inbound') return await handleInbound(request, env, url);
      if (path === '/api/dashboard' && request.method === 'GET') return await handleDashboard(request, env, url);
      return json(request, { ok: false, error: 'rota' }, 404);
    } catch (err) {
      return json(request, { ok: false, error: String((err && err.message) || err) }, 500);
    }
  },
};
