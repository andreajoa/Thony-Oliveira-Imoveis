/* Rastreio dos botões de WhatsApp (Thony Oliveira Imóveis).
 * A cada clique: cria um código curto (ex.: TO-7K2QD), coloca "Ref. TO-7K2QD" no fim da
 * mensagem pronta e registra o clique (página, empreendimento, origem). Quando a mensagem
 * chega no WhatsApp do Thony, o webhook cruza o código com o número de quem chamou.
 * Painel: /dashboard/ */
(function () {
  if (window.__thonyWaTrack) return;
  window.__thonyWaTrack = true;
  var API = 'https://thony-whatsapp.andrealmeidashop.workers.dev/api/click';
  var ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  var REF_RE = /\bTO-[A-HJ-NP-Z2-9]{5}\b/i;

  function store(kind, key, val) {
    try {
      var s = kind === 'local' ? window.localStorage : window.sessionStorage;
      if (val === undefined) return s.getItem(key);
      s.setItem(key, val);
    } catch (e) {}
    return null;
  }
  function rand(n) {
    var out = '';
    var a = new Uint8Array(n);
    try { crypto.getRandomValues(a); } catch (e) { for (var j = 0; j < n; j++) a[j] = Math.floor(Math.random() * 256); }
    for (var i = 0; i < n; i++) out += ABC[a[i] % ABC.length];
    return out;
  }

  // Visitante (para saber quem clicou mais de uma vez) e origem da visita.
  var visitor = store('local', 'thony_vid');
  if (!visitor) { visitor = 'v_' + rand(12); store('local', 'thony_vid', visitor); }
  try {
    var ext = document.referrer && document.referrer.indexOf(location.hostname) === -1 ? document.referrer : '';
    if (ext && !store('session', 'thony_ref')) store('session', 'thony_ref', ext);
    var qs = new URLSearchParams(location.search);
    var utm = {};
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'gclid', 'fbclid'].forEach(function (k) {
      if (qs.get(k)) utm[k] = qs.get(k).slice(0, 80);
    });
    if (Object.keys(utm).length) store('session', 'thony_utm', JSON.stringify(utm));
  } catch (e) {}

  function slugFor(a) {
    var el = a.closest('[data-slug]');
    if (el) return el.getAttribute('data-slug');
    var m = /\/empreendimentos\/([^/]+)/.exec(location.pathname);
    if (m) return m[1];
    var card = a.closest('[id]');
    return card && /^[a-z0-9-]{6,}$/.test(card.id) ? card.id : '';
  }

  function track(ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (!/(wa\.me\/|api\.whatsapp\.com\/send|whatsapp:\/\/send)/i.test(href)) return;
    var url;
    try { url = new URL(href, location.href); } catch (e) { return; }
    var text = url.searchParams.get('text') || '';
    // Código novo a cada clique (se o botão já tinha um código de um clique anterior, troca).
    var ref = 'TO-' + rand(5);
    text = REF_RE.test(text) ? text.replace(REF_RE, ref) : (text || 'Olá, Thony! Vim pelo site.') + '\n\nRef. ' + ref;
    url.searchParams.set('text', text);
    a.setAttribute('href', url.toString());
    var utmRaw = store('session', 'thony_utm');
    var msg = text.replace(/\s*Ref\. TO-[A-Z0-9]{5}\s*$/i, '').slice(0, 300);
    var payload = {
      ref: ref,
      visitor: visitor,
      page: location.pathname + location.search,
      slug: slugFor(a),
      msg: msg,
      label: (a.getAttribute('aria-label') || a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 140),
      referrer: store('session', 'thony_ref') || '',
      utm: utmRaw ? JSON.parse(utmRaw) : null,
    };
    var body = JSON.stringify(payload);
    try {
      if (navigator.sendBeacon && navigator.sendBeacon(API, new Blob([body], { type: 'text/plain' }))) return;
    } catch (e) {}
    try { fetch(API, { method: 'POST', body: body, keepalive: true, headers: { 'Content-Type': 'text/plain' } }); } catch (e) {}
  }

  document.addEventListener('click', track, true);
  document.addEventListener('auxclick', track, true);
})();
