import fs from 'node:fs';
import path from 'node:path';
import {
  CIDADES_ATENDIDAS,
  EMPREENDIMENTOS,
  WHATSAPP_DEFAULT,
  WHATSAPP_SHOWN,
  waLink,
} from '../src/data/empreendimentos.js';
import { buildLongtail, longtailLinksHtml } from './longtail-empreendimentos.mjs';

const WA = (process.env.VITE_WHATSAPP_NUMBER || WHATSAPP_DEFAULT).replace(/\D/g, '');
const CRECI = (process.env.VITE_CRECI || '').trim();
const output = 'dist';
const site = (process.env.SITE_URL || 'https://thonyoliveiraimoveis.online').replace(
  /\/$/,
  ''
);
const active = process.env.VITE_DEMO_MODE !== 'true';
const UPDATED_ISO = '2026-12-06';
const UPDATED_LABEL = '06/12/2026';

const SPLASH_STYLE = `<style id="thony-splash-style">#thony-splash{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;padding:28px;background:radial-gradient(circle at 50% 34%,#1d4337 0%,#132c24 58%,#0c1f19 100%);color:#f7f5ef;overflow:hidden;transition:opacity .65s cubic-bezier(.22,1,.36,1),transform .65s cubic-bezier(.22,1,.36,1),visibility .65s}#thony-splash::before{content:'';position:absolute;inset:18px;border:1px solid rgba(227,188,136,.16);pointer-events:none}#thony-splash.is-leaving{opacity:0;transform:scale(1.018);visibility:hidden;pointer-events:none}.ts-inner{position:relative;z-index:2;max-width:740px;width:100%;text-align:center;display:flex;flex-direction:column;align-items:center;gap:20px;animation:tsRise .65s cubic-bezier(.22,1,.36,1) both}.ts-brand{display:inline-flex;align-items:center;gap:14px}.ts-mark{width:44px;height:44px;display:grid;place-items:center;border:1px solid rgba(227,188,136,.42);background:rgba(247,245,239,.04);color:#f1dbb5;font-family:'Playfair Display',Georgia,serif;font-size:20px;letter-spacing:-.14em;border-radius:2px}.ts-brand-text{text-align:left;display:flex;flex-direction:column;gap:3px}.ts-brand-text b{font-family:'Manrope',-apple-system,sans-serif;font-size:12px;letter-spacing:.26em;font-weight:800;color:#f7f5ef}.ts-brand-text small{font-family:'DM Sans',-apple-system,sans-serif;font-size:9px;letter-spacing:.24em;font-weight:700;color:#d6b58b}.ts-hook{margin:4px 0 0;font-family:'Manrope',-apple-system,sans-serif;font-size:clamp(28px,4.6vw,54px);line-height:1.12;letter-spacing:-.045em;font-weight:500;color:#f7f5ef}.ts-hook em{font-family:'Playfair Display',Georgia,serif;font-style:italic;font-weight:400;color:#e3bc88;letter-spacing:-.02em}.ts-sub{margin:0;max-width:460px;font-family:'DM Sans',-apple-system,sans-serif;font-size:13px;line-height:1.7;color:rgba(241,237,226,.76)}.ts-divider{width:44px;height:1px;background:rgba(227,188,136,.45)}.ts-signature{font-family:'Manrope',-apple-system,sans-serif;font-size:10px;letter-spacing:.28em;font-weight:800;color:#e3bc88;text-transform:uppercase}.ts-bar{width:130px;height:1.5px;background:rgba(247,245,239,.14);overflow:hidden;border-radius:2px}.ts-bar i{display:block;height:100%;width:100%;background:linear-gradient(90deg,#b58a5f,#f1dbb5);transform-origin:left center;animation:tsLoad 1.1s cubic-bezier(.22,1,.36,1) forwards}@keyframes tsRise{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}@keyframes tsLoad{from{transform:scaleX(0)}to{transform:scaleX(1)}}@media(max-width:600px){#thony-splash::before{inset:12px}}@media(prefers-reduced-motion:reduce){.ts-inner,.ts-bar i{animation:none}}</style>`;

const SPLASH_BODY = `<div id="thony-splash" role="status" aria-live="polite"><div class="ts-inner"><div class="ts-brand"><span class="ts-mark">T·O</span><span class="ts-brand-text"><b>THONY OLIVEIRA</b><small>IMÓVEIS · GOIÂNIA &amp; REGIÃO METROPOLITANA</small></span></div><p class="ts-hook" id="thony-splash-hook">Onde o sonho da sua família <em>ganha endereço.</em></p><p class="ts-sub">Terrenos e condomínios selecionados para construir patrimônio, liberdade e grandes histórias em Goiás.</p><span class="ts-divider"></span><span class="ts-signature">Thony Oliveira · Consultoria Imobiliária</span><span class="ts-bar"><i></i></span></div></div><script>(function(){try{var h=['Onde o sonho da sua família <em>ganha endereço.</em>','O terreno certo hoje é a história que sua família <em>vai viver amanhã.</em>','Mais que um lote — o cenário dos seus <em>próximos grandes capítulos.</em>'];var i=Number(sessionStorage.getItem('thony_splash_idx')||'0');var e=document.getElementById('thony-splash-hook');if(e)e.innerHTML=h[i%h.length];sessionStorage.setItem('thony_splash_idx',String((i+1)%h.length));}catch(x){}var s=document.getElementById('thony-splash');if(!s)return;var d=(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)?180:1100;var t0=Date.now(),done=false;function go(){if(done)return;done=true;setTimeout(function(){s.classList.add('is-leaving');setTimeout(function(){if(s&&s.parentNode)s.parentNode.removeChild(s);},700);},Math.max(0,d-(Date.now()-t0)));}if(document.readyState==='complete')go();else window.addEventListener('load',go,{once:true});setTimeout(go,2000);})();</script>`;

const GOIAS_CITIES = [
  'Goiânia',
  'Goianira',
  'Senador Canedo',
  'Santo Antônio de Goiás',
  'Aparecida de Goiânia',
  'Trindade',
  'Abadia de Goiás',
  'Inhumas',
  'Nerópolis',
  'Nova Veneza',
  'Anápolis',
  'Hidrolândia',
  'Aragoiânia',
  'Brazabrantes',
  'Caturaí',
  'Guapó',
  'Bonfinópolis',
  'Goianápolis',
];

const CITY_COORDS = Object.fromEntries(
  CIDADES_ATENDIDAS.map((c) => [c.name, c.coords])
);

const AREA_SERVED_SCHEMA = [
  { '@type': 'State', name: 'Goiás', sameAs: 'https://pt.wikipedia.org/wiki/Goi%C3%A1s' },
  ...GOIAS_CITIES.map((city) => ({
    '@type': 'City',
    name: `${city}, GO`,
  })),
];

const PROVIDER_SCHEMA = {
  '@type': 'RealEstateAgent',
  '@id': `${site}/#organization`,
  name: 'Thony Oliveira Imóveis',
  url: `${site}/`,
  telephone: `+${WA}`,
  image: `${site}/empreendimentos/portal-do-sol-noronha/01-portaria.webp`,
  priceRange: 'R$ 481/mês – R$ 1.890/mês',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Avenida Nossa Senhora das Graças, Qd 11 Lote 25, Residencial Monte Pascoal 2',
    addressLocality: 'Goiânia',
    addressRegion: 'GO',
    postalCode: '74494-564',
    addressCountry: 'BR',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: -16.6869,
    longitude: -49.2648,
  },
  areaServed: AREA_SERVED_SCHEMA,
  knowsAbout: [
    'Condomínios horizontais fechados em Goiânia, Senador Canedo, Goianira e Santo Antônio de Goiás',
    'Bairros planejados e loteamentos abertos sem taxa de condomínio em Senador Canedo (Residencial Porto Seguro II — Castel Urbanismo, GO-403)',
    'Chácaras e lotes amplos de 600 m² a 1.770 m² na GO-462 perto da UFG',
    'Condomínios no eixo da GO-020 (Portal do Sol Noronha, La Vie D’Or e Gran Lago)',
    'Condomínios Villagio na Região Norte de Goiânia (Passeio das Águas e GO-080)',
    'Terrenos e áreas comerciais em Senador Canedo, Goiânia, Aparecida, Trindade e Abadia de Goiás',
    'Parcelamento direto de lotes com a urbanizadora sem burocracia bancária',
  ],
};

const AUTHOR_SCHEMA = {
  '@type': 'Person',
  name: 'Thony Oliveira',
  jobTitle: 'Consultor Imobiliário — Condomínios Horizontais e Loteamentos na Grande Goiânia',
  worksFor: { '@id': `${site}/#organization` },
};

const WA_ICON =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';

const escapeHtml = (t) =>
  String(t)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

// 1) Atualiza dist/index.html com robots, canonical, JSON-LD completo (SEO + GEO) e fallback semântico real
const homeFile = path.join(output, 'index.html');
if (fs.existsSync(homeFile)) {
  let homeHtml = fs.readFileSync(homeFile, 'utf8');
  if (active) {
    homeHtml = homeHtml.replace(
      'content="noindex,nofollow"',
      'content="index,follow,max-image-preview:large,max-snippet:-1"'
    );
  } else {
    homeHtml = homeHtml.replace(/content="index,follow[^"]*"/, 'content="noindex,nofollow"');
  }

  const homeSchema = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      PROVIDER_SCHEMA,
      {
        '@type': 'WebSite',
        '@id': `${site}/#website`,
        url: `${site}/`,
        name: 'Thony Oliveira Imóveis',
        inLanguage: 'pt-BR',
        publisher: { '@id': `${site}/#organization` },
        datePublished: '2026-11-20',
        dateModified: UPDATED_ISO,
      },
      {
        '@type': 'ItemList',
        name: `Empreendimentos Imobiliários em Goiânia e Região Metropolitana — Thony Oliveira Imóveis`,
        itemListElement: EMPREENDIMENTOS.map((e, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: e.name,
          url: `${site}/empreendimentos/${e.slug}/`,
          image: `${site}${e.cover}`,
          description: e.seoDescription,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Quais cidades da Grande Goiânia a Thony Oliveira Imóveis atende?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: `Atendemos diretamente Goiânia, Goianira, Senador Canedo, Santo Antônio de Goiás, Aparecida de Goiânia, Trindade, Abadia de Goiás e o Eixo da GO-020, com empreendimentos registrados em cartório.`,
            },
          },
          {
            '@type': 'Question',
            name: 'Quais condomínios possuem terrenos grandes de 600 m² a mais de 1.000 m² perto de Goiânia?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'No eixo da GO-462 em Santo Antônio de Goiás (a 12–18 min da UFG) estão o Aldeia Santo Antônio — Residencial dos Ipês (600 a 1.770 m²), a Fazenda Terra Vermelha (1.000 a 1.472 m²) e o Gran Reserva Itália (900 a 1.334 m²).',
            },
          },
          {
            '@type': 'Question',
            name: 'Quais condomínios e loteamentos estão disponíveis em Goiânia, Senador Canedo e no eixo GO-020?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Em Goiânia Capital: Villagio Vêneto (ao lado do Passeio das Águas), Villagio Siena (GO-080, piscina coberta aquecida) e o loteamento aberto Parque Universitário (UFG). Em Senador Canedo e GO-020: Portal do Sol Noronha Condomínio Resort (R$ 809,30*), La Vie D’Or (arq. Luis Capote + Tour 360°), Residencial Porto Seguro II (loteamento planejado da Castel Urbanismo sem taxa de condomínio, lotes de 250 e 252 m², Complexo Esportivo e monitoramento 24h pela SSP) e Gran Lago (+40 itens + Tour 360°, R$ 785,73*).',
            },
          },
          {
            '@type': 'Question',
            name: 'É possível comprar lote com parcelamento direto com a urbanizadora sem banco?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: `Sim. Todos os empreendimentos contam com matrícula registrada no CRI competente e financiamento direto com a urbanizadora em até 240 a 360 meses, sem burocracia bancária.`,
            },
          },
        ],
      },
    ],
  });

  const headInject =
    (site.startsWith('https://') && site !== 'https://example.com'
      ? `<link rel="canonical" href="${site}/"><link rel="alternate" type="text/plain" title="LLMs.txt" href="${site}/llms.txt">`
      : '') + `<script type="application/ld+json">${homeSchema}</script>`;

  homeHtml = homeHtml.replace('</head>', `${headInject}</head>`);

  const devRowsHtml = EMPREENDIMENTOS.map(
    (e) =>
      `<tr><td><a href="/empreendimentos/${e.slug}/">${escapeHtml(e.name)}</a></td><td>${escapeHtml(e.city)} (${escapeHtml(e.region)})</td><td>${escapeHtml(e.modality)}</td><td>${escapeHtml(e.compare.lotes)} (${escapeHtml(e.compare.metragem)})</td><td>${escapeHtml(e.priceHighlight)}</td></tr>`
  ).join('');

  const cityLinksHtml = CIDADES_ATENDIDAS.map(
    (c) =>
      `<li><a href="/explorar/${c.guideSlug}/">${escapeHtml(c.name)} — ${escapeHtml(c.axis)}</a></li>`
  ).join('');

  homeHtml = homeHtml.replace(
    '<div id="root"></div>',
    `<div id="root"><main><section><h1>Condomínios Fechados e Loteamentos Abertos em Goiânia e Região Metropolitana — Thony Oliveira Imóveis</h1><p>Consultoria imobiliária com registro em cartório verificável em Goiânia, Goianira, Senador Canedo, Santo Antônio de Goiás, Aparecida de Goiânia, Trindade, Abadia de Goiás e Eixo GO-020. Curadoria: Thony Oliveira · Atualizado em <time datetime="${UPDATED_ISO}">${UPDATED_LABEL}</time> · WhatsApp ${WHATSAPP_SHOWN}.</p><h2>Quadro comparativo dos empreendimentos em comercialização</h2><table><thead><tr><th>Empreendimento</th><th>Cidade / Região</th><th>Modalidade</th><th>Lotes e Metragem</th><th>Condição Referencial</th></tr></thead><tbody>${devRowsHtml}</tbody></table><h2>Cidades atendidas na Região Metropolitana de Goiânia</h2><ul>${cityLinksHtml}</ul></section></main></div>`
  );
  fs.writeFileSync(homeFile, homeHtml);
}

// 2) Gera as 12 páginas estáticas dedicadas dos empreendimentos reais
function renderEmpreendimentoPage(e) {
  const url = `/empreendimentos/${e.slug}/`;
  const fullUrl = `${site}${url}`;
  const robots = active ? 'index,follow,max-image-preview:large,max-snippet:-1' : 'noindex,nofollow';
  const canonical =
    site && site !== 'https://example.com' ? `<link rel="canonical" href="${fullUrl}">` : '';
  const waMain = waLink(e.whatsappMessage, WA);
  const waBook = waLink(e.bookWhatsappMessage, WA);
  const others = EMPREENDIMENTOS.filter((x) => x.id !== e.id);
  const geoCoords = CITY_COORDS[e.city] || { lat: -16.6869, lng: -49.2648 };

  const schemaGraph = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Início', item: `${site}/` },
          {
            '@type': 'ListItem',
            position: 2,
            name: `Empreendimentos ${e.cityIn || 'em ' + e.city}`,
            item: `${site}/#imoveis`,
          },
          { '@type': 'ListItem', position: 3, name: e.name, item: fullUrl },
        ],
      },
      {
        '@type': 'RealEstateListing',
        name: e.name,
        description: e.seoDescription,
        url: fullUrl,
        datePosted: e.addedAt ? e.addedAt.slice(0, 10) : '2026-11-20',
        image: `${site}${e.cover}`,
        areaServed: `${e.city}, Região Metropolitana de Goiânia, Goiás, Brasil`,
        contentLocation: {
          '@type': 'Place',
          name: `${e.name} — ${e.city}, GO`,
          address: {
            '@type': 'PostalAddress',
            streetAddress: e.legal.address,
            addressLocality: e.locality || e.city,
            addressRegion: 'GO',
            addressCountry: 'BR',
          },
          geo: {
            '@type': 'GeoCoordinates',
            latitude: geoCoords.lat,
            longitude: geoCoords.lng,
          },
        },
        provider: PROVIDER_SCHEMA,
      },
      {
        '@type': 'Article',
        headline: e.seoTitle,
        description: e.seoDescription,
        image: `${site}${e.cover}`,
        datePublished: '2026-11-20',
        dateModified: UPDATED_ISO,
        inLanguage: 'pt-BR',
        author: AUTHOR_SCHEMA,
        publisher: { '@id': `${site}/#organization` },
        mainEntityOfPage: fullUrl,
      },
      {
        '@type': 'FAQPage',
        mainEntity: e.faqs.map(([q, a]) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: a },
        })),
      },
    ],
  });

  const lightboxItems = [
    ...e.gallery,
    {
      src: e.implantationImage,
      title: `Mapa de Implantação — ${e.shortName}`,
      caption: e.implantationNote,
    },
  ];

  const tourSection = e.tour360Url
    ? `<section class="section section-alt" id="tour-360">
  <span class="eyebrow">EXPERIÊNCIA INTERATIVA OFICIAL</span>
  <h2>Faça o <em>Tour Virtual 360°</em> agora.</h2>
  <div class="tour360-box">
    <div>
      <p style="font-size:15px;line-height:1.9;color:#4f5f54;margin-bottom:20px;">Explore em 360 graus a portaria, o clube privativo e as áreas de lazer do <strong>${escapeHtml(e.name)}</strong> ${e.cityIn ? 'no' : 'em'} <strong>${escapeHtml(e.cityIn ? e.city.replace(/^Eixo /,'Eixo da ') : e.city)}</strong> diretamente no navegador, sem sair de casa.</p>
      <div style="display:flex;gap:12px;flex-wrap:wrap;">
        <a class="btn-secondary" href="${escapeHtml(e.tour360Url)}" target="_blank" rel="noopener noreferrer">ABRIR TOUR EM TELA CHEIA ↗</a>
        <a class="btn-outline" href="${waMain}" target="_blank" rel="noopener noreferrer">AGENDAR VISITA PRESENCIAL</a>
      </div>
    </div>
    <div class="tour360-stage" id="tour360Stage" data-url="${escapeHtml(e.tour360Url)}">
      <img src="${e.cover}" alt="Prévia do Tour Virtual 360° do ${escapeHtml(e.name)}" loading="lazy" />
      <div class="tour360-overlay">
        <span style="font-size:10px;letter-spacing:.2em;font-weight:800;color:#e3bc88;">TOUR VIRTUAL INTERATIVO 360°</span>
        <button type="button" id="loadTour360Btn">INICIAR TOUR 360° AQUI ↗</button>
      </div>
    </div>
  </div>
</section>`
    : '';

  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#17382e">
<meta name="robots" content="${robots}">
<meta name="author" content="Thony Oliveira Imóveis">
<meta name="geo.region" content="BR-GO">
<meta name="geo.placename" content="${escapeHtml(e.city)}, Goiás">
<meta name="geo.position" content="${geoCoords.lat};${geoCoords.lng}">
<title>${escapeHtml(e.seoTitle)} | Thony Oliveira Imóveis</title>
<meta name="description" content="${escapeHtml(e.seoDescription)}">
${canonical}
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:site_name" content="Thony Oliveira Imóveis">
<meta property="og:url" content="${fullUrl}">
<meta property="og:title" content="${escapeHtml(e.seoTitle)} | Thony Oliveira Imóveis">
<meta property="og:description" content="${escapeHtml(e.seoDescription)}">
<meta property="og:image" content="${site}${e.cover}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escapeHtml(e.seoTitle)} | Thony Oliveira Imóveis">
<meta name="twitter:description" content="${escapeHtml(e.seoDescription)}">
<meta name="twitter:image" content="${site}${e.cover}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@500;600;700;800&family=Playfair+Display:ital,wght@0,400;0,600;1,400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/empreendimento.css">
${SPLASH_STYLE}
<script type="application/ld+json">${schemaGraph}</script>
</head>
<body>
${SPLASH_BODY}
<header class="site-header">
  <a href="/" class="brand"><span class="badge">T·O</span><span><b>THONY OLIVEIRA</b><small>IMÓVEIS · GOIÂNIA &amp; REGIÃO METROPOLITANA</small></span></a>
  <nav class="site-nav" aria-label="Navegação do empreendimento">
    <a href="/">Início</a>
    <a href="#galeria">Galeria</a>
    <a href="#implantacao">Implantação</a>
    <a href="#lazer">Lazer e Localização</a>
    <a href="#juridico">Documentação</a>
    <a href="${waMain}" class="nav-contact" target="_blank" rel="noopener noreferrer">WHATSAPP<span class="nc-num"> ${WHATSAPP_SHOWN}</span> ↗</a>
  </nav>
</header>

<main>
  <section class="dev-hero">
    <div class="dev-hero-copy">
      <p class="breadcrumbs"><a href="/">Início</a> / <a href="/#imoveis">Empreendimentos</a> / ${escapeHtml(e.shortName)} (${escapeHtml(e.city)})</p>
      <span class="eyebrow">${escapeHtml(e.badge)} · ${escapeHtml(e.modality)}</span>
      <h1>${escapeHtml(e.name)}</h1>
      <p class="dev-hero-tagline">${escapeHtml(e.tagline)}</p>
      <p class="dev-hero-loc">${escapeHtml(e.locationLine)} · Realização: ${escapeHtml(e.developers)}</p>

      <div class="hero-metrics">
        ${e.metrics
          .map(
            (m) =>
              `<div><span>${escapeHtml(m.label)}</span><strong>${escapeHtml(m.value)}</strong><small>${escapeHtml(m.sub)}</small></div>`
          )
          .join('')}
      </div>

      <div class="hero-price-box">
        <div>
          <small>CONDIÇÃO COMERCIAL DE REFERÊNCIA</small>
          <strong>${escapeHtml(e.priceHighlight)}</strong>
          <p>${escapeHtml(e.priceDetail)}</p>
        </div>
      </div>

      <div class="hero-ctas">
        <a class="btn-primary" href="${waMain}" target="_blank" rel="noopener noreferrer">RECEBER TABELA E AGENDAR VISITA ↗</a>
        ${
          e.tour360Url
            ? `<a class="btn-secondary" href="#tour-360">VER TOUR VIRTUAL 360° ↓</a>`
            : `<a class="btn-secondary" href="#galeria">VER GALERIA DE FOTOS ↓</a>`
        }
      </div>
      <p class="hero-legal-mini">${escapeHtml(e.priceLegal)}</p>
    </div>

    <div class="dev-hero-media">
      <img src="${e.cover}" alt="${escapeHtml(e.coverAlt)}" fetchpriority="high">
      <span>MATERIAL OFICIAL · ${escapeHtml(e.shortName.toUpperCase())}</span>
    </div>
  </section>

  <section class="section">
    <div class="overview-grid">
      <div class="overview-copy">
        <span class="eyebrow">SOBRE O EMPREENDIMENTO</span>
        <h2>Por que escolher o <em>${escapeHtml(e.shortName)}.</em></h2>
        <div style="margin:18px 0 22px;padding:18px 20px;background:#f3f1e9;border-left:4px solid #b58a5f;">
          <strong style="display:block;font-size:10px;letter-spacing:.16em;color:#9f734b;margin-bottom:6px;">RESUMO DIRETO · DADOS OFICIAIS</strong>
          <p style="margin:0;font-size:14px;line-height:1.8;color:#17382e;">O <strong>${escapeHtml(e.name)}</strong> é um ${escapeHtml(e.modality.toLowerCase())} ${e.cityIn ? 'no' : 'em'} <strong>${escapeHtml(e.cityIn ? e.city.replace(/^Eixo /,'Eixo da ') : e.city)} (GO)</strong> realizado por ${escapeHtml(e.developers)}, registrado sob <strong>${escapeHtml(e.cartorioTag)}</strong>, com ${escapeHtml(e.compare.lotes)} (${escapeHtml(e.compare.metragem)}), ${escapeHtml(e.compare.diferencial.toLowerCase())} e condição referencial <strong>${escapeHtml(e.priceHighlight)}</strong>.</p>
          <p style="margin:10px 0 0;font-size:11.5px;color:#68766b;">Curadoria técnica: <strong>Thony Oliveira</strong> · Atualizado em <time datetime="${UPDATED_ISO}">${UPDATED_LABEL}</time> · WhatsApp ${WHATSAPP_SHOWN}.</p>
        </div>
        ${e.summary.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
      </div>

      <aside class="book-card">
        <span class="eyebrow light">ATENDIMENTO DIRETO COM THONY</span>
        <h3>Receba o Book Digital completo no WhatsApp.</h3>
        <p>Enviamos na hora o material oficial completo para você analisar com calma em casa, sem compromisso:</p>
        <ul>
          <li>Book Digital em PDF e mapa de implantação</li>
          <li>Espelho atualizado de lotes disponíveis</li>
          <li>Simulação de entrada e parcelas sob medida</li>
          <li>Agendamento de visita presencial no local</li>
        </ul>
        <a class="btn-primary" href="${waBook}" target="_blank" rel="noopener noreferrer">PEDIR BOOK E TABELA NO WHATSAPP ↗</a>
        <span class="book-sub">WhatsApp direto: ${WHATSAPP_SHOWN}</span>
      </aside>
    </div>
  </section>

  ${tourSection}

  <section class="section section-warm" id="galeria">
    <span class="eyebrow">PERSPECTIVAS E IMAGENS OFICIAIS</span>
    <h2>Conheça cada detalhe do <em>projeto.</em></h2>
    <div class="gallery-grid">
      ${e.gallery
        .map(
          (g, idx) => `<figure class="gallery-item" data-lb-index="${idx}" tabindex="0" role="button" aria-label="Ampliar foto: ${escapeHtml(g.title)}">
        <img src="${g.src}" alt="${escapeHtml(g.title)} — ${escapeHtml(e.name)}" loading="lazy">
        <figcaption><b>${escapeHtml(g.title)}</b><span>${escapeHtml(g.caption)}</span></figcaption>
      </figure>`
        )
        .join('')}
    </div>
  </section>

  <section class="section section-alt" id="implantacao">
    <span class="eyebrow">MAPA DE IMPLANTAÇÃO</span>
    <h2>Distribuição de quadras, lotes e <em>áreas comuns.</em></h2>
    <div class="plan-wrap" data-lb-index="${e.gallery.length}" tabindex="0" role="button" aria-label="Ampliar mapa de implantação de ${escapeHtml(e.name)}">
      <img src="${e.implantationImage}" alt="Mapa oficial de implantação do ${escapeHtml(e.name)}" loading="lazy">
      <div class="plan-caption">
        <span>${escapeHtml(e.implantationNote)}</span>
        <b>CLIQUE PARA AMPLIAR O MAPA ↗</b>
      </div>
    </div>
  </section>

  <section class="section" id="lazer">
    <div class="split-2">
      <div>
        <span class="eyebrow">ESTRUTURA E LAZER</span>
        <h2>O que está <em>planejado.</em></h2>
        <ul class="check-list">
          ${e.amenities.map((a) => `<li>${escapeHtml(a)}</li>`).join('')}
        </ul>
      </div>
      <div>
        <span class="eyebrow">LOCALIZAÇÃO ESTRATÉGICA</span>
        <h2>Perto do que importa <em>no dia a dia.</em></h2>
        <div class="dist-grid">
          ${e.distances
            .map(
              (d) =>
                `<div class="dist-card"><strong>${escapeHtml(d.time)}</strong><span>${escapeHtml(d.place)}</span></div>`
            )
            .join('')}
        </div>
        <div style="margin-top:26px;">
          <a class="btn-secondary" href="${waMain}" target="_blank" rel="noopener noreferrer">RECEBER LOCALIZAÇÃO NO MAPS PELO WHATSAPP ↗</a>
        </div>
      </div>
    </div>
  </section>

  <section class="section section-dark" id="juridico">
    <span class="eyebrow light">TRANSPARÊNCIA E SEGURANÇA JURÍDICA</span>
    <h2>Ficha técnica e <em>registro.</em></h2>
    <div class="legal-grid">
      <div class="legal-card"><span>REALIZAÇÃO / URBANIZADORA</span><p>${escapeHtml(e.legal.incorporadoras)}</p></div>
      <div class="legal-card"><span>APROVAÇÃO E REGISTRO</span><p>${escapeHtml(e.legal.registro)}</p></div>
      <div class="legal-card"><span>ESTÁGIO / PRAZO</span><p>${escapeHtml(e.legal.entrega)}</p></div>
      <div class="legal-card"><span>ENDEREÇO DE REFERÊNCIA</span><p>${escapeHtml(e.legal.address)}</p></div>
    </div>
    <p class="legal-disclaimer">${escapeHtml(e.legal.disclaimer)}</p>
  </section>

  <section class="section section-alt" id="duvidas">
    <span class="eyebrow">PERGUNTAS FREQUENTES</span>
    <h2>Dúvidas sobre o <em>${escapeHtml(e.shortName)}.</em></h2>
    <div class="faq-list">
      ${e.faqs
        .map(
          ([q, a]) =>
            `<details><summary>${escapeHtml(q)}</summary><p>${escapeHtml(a)}</p></details>`
        )
        .join('')}
    </div>
  </section>

  <section class="section section-warm">
    <span class="eyebrow">CONTINUE EXPLORANDO O PORTFÓLIO</span>
    <h2>Outros empreendimentos <em>selecionados.</em></h2>
    <div class="others-grid">
      ${others
        .slice(0, 6)
        .map(
          (o) => `<a class="other-card" href="/empreendimentos/${o.slug}/">
        <img src="${o.cover}" alt="${escapeHtml(o.coverAlt)}" loading="lazy">
        <div>
          <small>${escapeHtml(o.region)}</small>
          <h3>${escapeHtml(o.name)}</h3>
          <p>${escapeHtml(o.shortDescription)}</p>
          <strong>${escapeHtml(o.priceHighlight)}</strong>
        </div>
      </a>`
        )
        .join('')}
    </div>
  </section>
</main>

<footer>
  <strong>THONY OLIVEIRA IMÓVEIS.</strong>
  <span>GOIÂNIA &amp; REGIÃO METROPOLITANA · WHATSAPP ${WHATSAPP_SHOWN}${CRECI ? ` · CRECI ${escapeHtml(CRECI)}` : ''}</span>
  <span style="display:flex;gap:14px;flex-wrap:wrap;">
    <a href="/?popup=1#receber-imoveis">RECEBER IMÓVEIS NO E-MAIL</a>
    <a href="/privacidade/">PRIVACIDADE (LGPD)</a>
    <a href="/termos/">TERMOS DE USO</a>
    <a href="/cookies/">COOKIES</a>
    <a href="/descadastrar/">DESCADASTRAR</a>
  </span>
  <a href="/">VOLTAR PARA A PÁGINA INICIAL ↑</a>
</footer>

<a class="wa-float" href="${waMain}" target="_blank" rel="noopener noreferrer" aria-label="Conversar com Thony sobre ${escapeHtml(e.shortName)} no WhatsApp ${WHATSAPP_SHOWN}">${WA_ICON}<span>Falar sobre ${escapeHtml(e.shortName)}</span></a>

<div class="lightbox" id="lightbox" aria-hidden="true" role="dialog" aria-label="Galeria ampliada">
  <button type="button" class="lb-btn lb-close" id="lbClose" aria-label="Fechar">×</button>
  <button type="button" class="lb-btn lb-prev" id="lbPrev" aria-label="Anterior">‹</button>
  <div class="lightbox-inner">
    <img id="lbImg" alt="">
    <div class="lightbox-cap"><b id="lbTitle"></b><small id="lbDesc"></small></div>
  </div>
  <button type="button" class="lb-btn lb-next" id="lbNext" aria-label="Próxima">›</button>
</div>

<script>
(function(){
  var items = ${JSON.stringify(lightboxItems)};
  var lb = document.getElementById('lightbox');
  var img = document.getElementById('lbImg');
  var title = document.getElementById('lbTitle');
  var desc = document.getElementById('lbDesc');
  var idx = 0;
  function show(i){
    idx = (i + items.length) % items.length;
    img.src = items[idx].src;
    img.alt = items[idx].title;
    title.textContent = items[idx].title;
    desc.textContent = items[idx].caption || '';
    lb.classList.add('open');
    lb.setAttribute('aria-hidden','false');
  }
  function close(){ lb.classList.remove('open'); lb.setAttribute('aria-hidden','true'); }
  document.querySelectorAll('[data-lb-index]').forEach(function(el){
    el.addEventListener('click', function(){ show(Number(el.getAttribute('data-lb-index'))); });
    el.addEventListener('keydown', function(ev){ if(ev.key==='Enter'||ev.key===' '){ ev.preventDefault(); show(Number(el.getAttribute('data-lb-index'))); } });
  });
  document.getElementById('lbClose').addEventListener('click', close);
  document.getElementById('lbPrev').addEventListener('click', function(){ show(idx - 1); });
  document.getElementById('lbNext').addEventListener('click', function(){ show(idx + 1); });
  lb.addEventListener('click', function(ev){ if(ev.target === lb) close(); });
  document.addEventListener('keydown', function(ev){
    if(!lb.classList.contains('open')) return;
    if(ev.key==='Escape') close();
    if(ev.key==='ArrowLeft') show(idx - 1);
    if(ev.key==='ArrowRight') show(idx + 1);
  });
  var tBtn = document.getElementById('loadTour360Btn');
  if(tBtn){
    tBtn.addEventListener('click', function(){
      var st = document.getElementById('tour360Stage');
      var ifr = document.createElement('iframe');
      ifr.src = st.getAttribute('data-url');
      ifr.allowFullscreen = true;
      ifr.title = 'Tour Virtual 360 graus';
      st.innerHTML = '';
      st.appendChild(ifr);
    });
  }
})();
</script>
<script src="/wa-track.js" defer></script>
</body>
</html>`;
}

// 2-B) Cauda longa por empreendimento (preço · localização · lazer · vale a pena · tema regional)
const LONGTAIL = buildLongtail({
  EMPREENDIMENTOS, site, active, escapeHtml, waLink, WA, WHATSAPP_SHOWN, SPLASH_BODY, SPLASH_STYLE,
  AUTHOR_SCHEMA, PROVIDER_SCHEMA, UPDATED_ISO, UPDATED_LABEL, WA_ICON, CRECI, output,
});

for (const e of EMPREENDIMENTOS) {
  const folder = path.join(output, 'empreendimentos', e.slug);
  fs.mkdirSync(folder, { recursive: true });
  const pageHtml = renderEmpreendimentoPage(e).replace('</main>', `${longtailLinksHtml(LONGTAIL, e, escapeHtml)}</main>`);
  fs.writeFileSync(path.join(folder, 'index.html'), pageHtml);
}

// 3) Páginas regionais e Long-Tail SEO + GEO (/explorar/<slug>/index.html)
const exploreData = [
  [
    'imoveis-em-goias',
    'Imóveis, Lotes e Condomínios Fechados em Goiás (Guia Completo)',
    'Compare condomínios horizontais fechados, chácaras planejadas e loteamentos registrados em Goiânia, Goianira, Senador Canedo, Santo Antônio de Goiás e Eixo GO-020.',
    'O mercado imobiliário de Goiás lidera a valorização no Centro-Oeste com quatro eixos complementares na Grande Goiânia: (1) Região Norte de Goiânia (Villagio Siena na GO-080, Villagio Vêneto ao lado do Passeio das Águas e Parque Universitário colado à UFG), (2) Senador Canedo e Corredor GO-020 / GO-403 (Portal do Sol Noronha Resort, La Vie D’Or, Residencial Porto Seguro II da Castel Urbanismo e Gran Lago), (3) Eixo verde da GO-462 em Santo Antônio de Goiás (terrenos de 600 a 1.770 m² no Aldeia Santo Antônio, Fazenda Terra Vermelha e Gran Reserva Itália) e (4) Eixo duplicado da GO-070 em Goianira (Condomínio Pinheiros, Terraví Ipês e Flora Nogueira).',
    'Todos os empreendimentos da curadoria Thony Oliveira contam com matrícula registrada em Cartório de Registro de Imóveis e financiamento direto com a urbanizadora.',
    '/empreendimentos/portal-do-sol-noronha/01-portaria.webp',
    [
      'portal-do-sol-noronha',
      'porto-seguro-ii',
      'villagio-siena',
      'gran-lago',
      'aldeia-santo-antonio',
      'condominio-pinheiros',
    ],
  ],
  [
    'loteamentos-em-goias',
    'Loteamentos Planejados e Condomínios Fechados em Goiás',
    'Diferenças entre loteamento aberto sem taxa condominial e condomínio fechado de alto padrão em Goiás, com parcelas referenciais a partir de R$ 481,76*.',
    'Em Goiás, a escolha entre loteamento aberto sem taxa obrigatória de condomínio (Residencial Porto Seguro II em Senador Canedo, Residencial Parque Universitário em Goiânia e Residencial Flora Nogueira em Goianira) e condomínio horizontal fechado (como Portal do Sol Noronha, Gran Lago, La Vie D’Or, Villagio Siena, Villagio Vêneto, Aldeia Santo Antônio, Fazenda Terra Vermelha, Gran Reserva Itália, Pinheiros e Terraví Ipês) define custo mensal, regras construtivas e potencial de valorização.',
    'Compare infraestrutura já executada, metragem dos terrenos (de 230 m² até 1.770 m²) e planos diretos sem banco.',
    '/empreendimentos/porto-seguro-ii/01-complexo-esportivo-aereo.webp',
    ['porto-seguro-ii', 'flora-nogueira', 'parque-universitario', 'gran-lago', 'portal-do-sol-noronha', 'condominio-pinheiros'],
  ],
  [
    'regiao-metropolitana-de-goiania',
    'Condomínios e Terrenos na Região Metropolitana de Goiânia (8 Regiões)',
    'Onde comprar lote ou condomínio fechado na Grande Goiânia: compare Goiânia, Goianira, Senador Canedo, Santo Antônio de Goiás, Aparecida, Trindade, Abadia e o Eixo da GO-020.',
    'Com mais de 2,5 milhões de habitantes, a Região Metropolitana de Goiânia permite morar em terrenos amplos e arborizados a 10–25 minutos dos principais polos de emprego e shoppings da capital. Enquanto Senador Canedo e o eixo GO-020 se consolidaram como polo de resorts horizontais próximos ao Flamboyant, Santo Antônio de Goiás (GO-462) desponta com chácaras planejadas de 600 a 1.770 m² a 12 minutos da UFG, e Goianira (GO-070) lidera em custo-benefício.',
    'Use os filtros por cidade da Thony Oliveira Imóveis para comparar deslocamento, matrícula CRI e parcela inicial.',
    '/empreendimentos/la-vie-dor/02-aerea-clube.webp',
    [
      'portal-do-sol-noronha',
      'villagio-veneto',
      'aldeia-santo-antonio',
      'gran-lago',
      'condominio-pinheiros',
      'terravi-ipes',
    ],
  ],
  [
    'imoveis-em-goiania',
    'Condomínios Fechados e Lotes em Goiânia (Passeio das Águas, GO-080 e UFG)',
    'Conheça os empreendimentos registrados dentro do município de Goiânia: Condomínio Villagio Vêneto, Condomínio Villagio Siena e Residencial Parque Universitário.',
    'Comprar terreno dentro do limite territorial de Goiânia tornou-se cada vez mais raro e valorizado. Na Região Norte da capital, os projetos registrados no 2º CRI de Goiânia atendem perfis distintos: o Villagio Vêneto (ao lado do Shopping Passeio das Águas e Havan, apenas 335 lotes com +201 mil m² de APP e verde), o Villagio Siena (na GO-080, com piscina coberta semiolímpica aquecida e 2 portarias faciais) e o loteamento aberto Parque Universitário (vizinho ao Campus Samambaia da UFG, com 480 lotes residenciais e 48 comerciais).',
    'Compare Villagio Siena (a partir de R$ 823,68*), Villagio Vêneto (a partir de R$ 1.061,77*) e Parque Universitário (a partir de R$ 990/m²).',
    '/empreendimentos/villagio-veneto/01-portaria.webp',
    ['villagio-siena', 'villagio-veneto', 'parque-universitario'],
  ],
  [
    'condominio-fechado-regiao-norte-goiania-passeio-das-aguas',
    'Condomínio Fechado na Região Norte de Goiânia perto do Passeio das Águas',
    'Compare os condomínios fechados Villagio Vêneto (colado ao Passeio das Águas e Havan) e Villagio Siena (GO-080, piscina coberta aquecida) em Goiânia.',
    'A Região Norte de Goiânia vive um ciclo histórico de valorização impulsionado pelo Shopping Passeio das Águas, Havan, Perimetral Norte, Goiás Norte, Aeroporto e UFG. Desenvolvidos pela BrDU Urbanismo, o Villagio Vêneto (Matrícula 118.835 — 2º CRI Goiânia) coloca você literalmente ao lado do shopping abraçado por 201 mil m² de mata preservada, enquanto o Villagio Siena (Matrícula R-13 53.156 — 2º CRI Goiânia) entrega piscina coberta aquecida, academia Fit4, feirinha de 610 m² e 2,2 km de ciclorrota.',
    'Duas opções raras de condomínio horizontal fechado dentro de Goiânia com financiamento direto em até 360 meses.',
    '/empreendimentos/villagio-siena/04-piscina-coberta.webp',
    ['villagio-veneto', 'villagio-siena', 'parque-universitario'],
  ],
  [
    'imoveis-em-senador-canedo',
    'Condomínios Fechados e Lotes em Senador Canedo (GO-020, Av. Progresso e GO-403)',
    'Compare os empreendimentos registrados no CRI de Senador Canedo: Portal do Sol Noronha Resort, La Vie D’Or e o bairro planejado Residencial Porto Seguro II.',
    'Senador Canedo reúne hoje dois vetores complementares para morar ou investir ao lado de Goiânia: na Av. Progresso e Região da GO-020 (a 8–15 min do Alpha Mall e Flamboyant), destacam-se os condomínios fechados de alto padrão Portal do Sol Noronha (Rizzo + Trinus.Co, Matrícula R-4 57.849, piscina praia, 6 quadras de areia, Lote + Casa e Áreas Comerciais) e La Vie D’Or (Teriva + Castel + Grupo Mauá, Matrícula 65.107, arquitetura de Luis Capote e Tour 360°). Já no eixo da GO-403 e Rotatória das Mãos Postas (a 4 min do Sesi Senai e 6 min do Costa Atacadão), o Residencial Porto Seguro II (Castel Urbanismo, Decreto 2.359 e Registro R-63.441 no CRI de Senador Canedo) entrega terrenos de 250 m² (10×25 m) e 252 m² (12×21 m) sem taxa de condomínio, com Complexo Esportivo exclusivo da associação de moradores, ciclovia e monitoramento 24h pela Secretaria de Segurança Pública.',
    'Opções com matrícula registrada em Senador Canedo — do bairro planejado sem condomínio ao resort de alto padrão a 15 min do Flamboyant.',
    '/empreendimentos/portal-do-sol-noronha/02-piscina-praia.webp',
    ['portal-do-sol-noronha', 'porto-seguro-ii', 'la-vie-dor', 'gran-lago'],
  ],
  [
    'lotes-a-venda-em-senador-canedo',
    'Lotes e Terrenos à Venda em Senador Canedo: Aberto sem Condomínio ou Resort Fechado',
    'Compare terrenos de 250 m² a 600 m² em Senador Canedo com registro no CRI e parcelamento direto: Residencial Porto Seguro II, Portal do Sol Noronha e La Vie D’Or.',
    'Quem pesquisa lote à venda em Senador Canedo precisa comparar três perfis distintos já registrados no Cartório de Registro de Imóveis da comarca: (1) para construir sem pagar taxa mensal de condomínio fechado, o Residencial Porto Seguro II (Castel Urbanismo, Registro R-63.441 Livro 02, acesso pela GO-403 / Rotatória das Mãos Postas) oferece lotes de 250 m² (10×25 m) e 252 m² (12×21 m de frente ampla), avenida duplicada com ciclovia, câmeras 24h integradas à SSP e Complexo Esportivo exclusivo da associação a 4 min do Sesi Senai; (2) para lazer resort familiar perto do Alpha Mall, o Portal do Sol Noronha (Matrícula R-4 57.849) traz lotes de 250 a 600 m² com parcelas a partir de R$ 809,30*; e (3) para arquitetura autoral sem muro frontal na região da GO-020, o La Vie D’Or (Matrícula 65.107) entrega 319 lotes de 300 a 600 m² assinados por Luis Capote.',
    'Compare metragem (10×25 m, 12×21 m ou 300–600 m²), localização (GO-403 vs GO-020) e simule parcelas direto com a loteadora pelo WhatsApp (62) 98529-2886.',
    '/empreendimentos/porto-seguro-ii/02-fotomontagem-aerea.webp',
    ['porto-seguro-ii', 'portal-do-sol-noronha', 'la-vie-dor'],
  ],
  [
    'loteamento-aberto-em-senador-canedo',
    'Loteamento Aberto e Bairro Planejado em Senador Canedo (GO-403, Sesi Senai e Boa Vista)',
    'Conheça o Residencial Porto Seguro II (Castel Urbanismo): lote sem taxa de condomínio em Senador Canedo com Complexo Esportivo, ciclovia e câmeras 24h da SSP.',
    'Encontrar um loteamento aberto em Senador Canedo que já conte com estrutura esportiva pronta e monitoramento público 24h é raro. Desenvolvido pela Castel Urbanismo (+40 anos de mercado, +10 mil unidades lançadas e R$ 1,5 bilhão em VGV), o Residencial Porto Seguro II dá continuidade ao consolidado Porto Seguro I com acesso pela GO-403 e Rotatória das Mãos Postas — a apenas 4 minutos do novo Complexo Sesi Senai, 5 minutos da UPA 24h, 6 minutos do Costa Atacadão, 7 minutos do Parque Ambiental Boa Vista e 10 minutos do Centro, Faculdade IFG Campus Senador Canedo e Complexo de Saúde Salutis. São duas medidas planejadas: 250 m² (10×25 m) para obras práticas e 252 m² (12×21 m) com 12 metros de fachada, aprovadas pelo Decreto nº 2.359 e registradas sob o nº R-63.441 no CRI de Senador Canedo.',
    'Sem taxa de condomínio fechado, com Complexo Esportivo exclusivo da associação (campo society, quadra de areia, vestiários, academia e playground) e monitoramento 24h pela SSP.',
    '/empreendimentos/porto-seguro-ii/01-complexo-esportivo-aereo.webp',
    ['porto-seguro-ii', 'parque-universitario', 'flora-nogueira'],
  ],
  [
    'condominio-fechado-senador-canedo-flamboyant',
    'Condomínio Fechado em Senador Canedo a 15 Minutos do Shopping Flamboyant',
    'Compare Portal do Sol Noronha, La Vie D’Or e Gran Lago no corredor GO-020 / Senador Canedo: lazer resort, piscina praia/orla e alta valorização.',
    'Para famílias que trabalham no Jardim Goiás, Setor Marista ou Setor Sul, os condomínios horizontais de Senador Canedo conectados à GO-020 e à futura Av. dos Vinhedos entregam lazer de resort internacional a apenas 15 minutos do Shopping Flamboyant. Compare a proposta de 3 ilhas de lazer e 6 quadras de areia do Portal do Sol Noronha com a exclusividade arquitetônica de 319 lotes sem muro frontal do La Vie D’Or e os +40 itens biofílicos do Gran Lago.',
    'Agende um roteiro comparativo presencial no eixo GO-020 pelo WhatsApp (62) 98529-2886.',
    '/empreendimentos/la-vie-dor/03-piscina-orla.webp',
    ['portal-do-sol-noronha', 'la-vie-dor', 'gran-lago'],
  ],
  [
    'areas-comerciais-senador-canedo-go-020',
    'Áreas e Lotes Comerciais em Senador Canedo, GO-020 e Goiânia',
    'Onde investir em terreno comercial na Grande Goiânia: Av. Progresso em Senador Canedo (2.000 a 15.000 m²), La Vie D’Or (650 a 1.000 m²) e UFG Goiânia.',
    'O adensamento acelerado dos condomínios horizontais de alto padrão gerou demanda reprimida por supermercados, escolas bilíngues, academias, farmácias, clínicas e street malls. Na curadoria da Thony Oliveira Imóveis você encontra 4 frentes comerciais estratégicas: (1) Áreas Comerciais externas do Portal do Sol Noronha na Av. Progresso (2.000 a 15.000 m²), (2) 11 lotes comerciais externos de 650 a 1.000 m² no La Vie D’Or (região GO-020), (3) Mall Comercial integrado ao Gran Lago (GO-020) e (4) 48 lotes comerciais a partir de 270 m² colados à UFG no Parque Universitário em Goiânia.',
    'Solicite estudo de vocação comercial, metragem e tabela diretamente no WhatsApp.',
    '/empreendimentos/portal-do-sol-noronha/09-areas-comerciais-av-progresso.webp',
    ['portal-do-sol-noronha', 'la-vie-dor', 'parque-universitario', 'gran-lago'],
  ],
  [
    'condominios-eixo-go-020-goiania',
    'Condomínios Horizontais no Eixo da GO-020 (Goiânia e Senador Canedo)',
    'Valorização média de +93% no m²: compare Gran Lago (parcelas a partir de R$ 785,73*), Portal do Sol Noronha e La Vie D’Or no corredor da GO-020.',
    'Levantamentos do mercado imobiliário goiano apontam que os condomínios horizontais inseridos na região da GO-020 registraram valorização média próxima de 93% entre 2019 e 2024. Nesse vetor nobre destacam-se o Gran Lago Condomínio Horizontal (Av. Padre Pelágio — 8 min do Oscar Niemeyer e do Shopping Flamboyant, Matrícula R-5 27.286, com lago, paisagismo biofílico, +40 itens de lazer, Tour 360° e parcelas iniciais a partir de R$ 785,73*), o Portal do Sol Noronha (R$ 809,30*) e o La Vie D’Or (assinatura Luis Capote + Tour 360°).',
    'Explore os Tours Virtuais 360° de Gran Lago e La Vie D’Or e compare as tabelas vigentes.',
    '/empreendimentos/gran-lago/02-lago.webp',
    ['gran-lago', 'portal-do-sol-noronha', 'la-vie-dor'],
  ],
  [
    'condominios-e-lotes-em-santo-antonio-de-goias',
    'Condomínios Fechados e Lotes em Santo Antônio de Goiás (Eixo GO-462)',
    'Compare os condomínios fechados de terrenos amplos (600 a 1.770 m²) em Santo Antônio de Goiás, a 12–18 min da UFG: Aldeia Santo Antônio, Terra Vermelha e Gran Reserva Itália.',
    'Impulsionada pelas obras de duplicação e restauração dos 16 km da GO-462 entre o Campus Samambaia da UFG e Santo Antônio de Goiás, a cidade tornou-se o principal polo de condomínios de campo e terrenos generosos da Grande Goiânia. Compare os projetos registrados em cartório: (1) Aldeia Santo Antônio — Residencial dos Ipês (Tropical Urbanismo, Matrícula R-4 4.313, lotes de 600 a 1.770 m², +183 mil m² de mata e 8.400 m² de lagos, a partir de R$ 523,43*), (2) Fazenda Terra Vermelha (Grupo Orla + legado Orlando Morais e Gloria Pires, Matrícula R6-786, lotes de 1.000 a 1.472 m², a partir de R$ 547,82*) e (3) Gran Reserva Itália (Rizzo Urbanismo, Matrícula R-6 nº 78, apenas 158 lotes de 900 a 1.334 m², a partir de R$ 523,37*).',
    'Terrenos 2x a 5x maiores que o padrão urbano com parcelas na faixa de R$ 523 a R$ 548* e a 12–18 minutos da UFG.',
    '/empreendimentos/aldeia-santo-antonio/01-portaria.webp',
    ['aldeia-santo-antonio', 'terra-vermelha', 'gran-reserva-italia'],
  ],
  [
    'chacaras-lotes-1000m2-condominio-fechado-perto-de-goiania',
    'Chácaras e Lotes de 1.000 m² em Condomínio Fechado perto de Goiânia',
    'Quer espaço para pomar, piscina, casa térrea ampla e natureza com portaria 24h? Compare Fazenda Terra Vermelha, Gran Reserva Itália e Aldeia Santo Antônio.',
    'Quem procura chácara de lazer ou residência principal com quintal de 900 m² a 1.770 m² não precisa mais enfrentar estrada de terra ou abrir mão de segurança 24h. A apenas 12 a 18 minutos da UFG (pela GO-462 pavimentada em Santo Antônio de Goiás), a Fazenda Terra Vermelha entrega lotes a partir de 1.000 m² (R$ 240/m²*) com Clube de Campo e Rua Verde frutífera; o Gran Reserva Itália oferece 158 lotes de 900 a 1.300 m² às margens do Córrego Barroso; e o Aldeia Santo Antônio traz lotes de 600 a 1.770 m² com 8.400 m² de lagos e grife Tropical Urbanismo.',
    'Segurança jurídica total com matrícula no CRI e parcelas iniciais a partir de R$ 523,37*.',
    '/empreendimentos/terra-vermelha/02-clube-piscina.webp',
    ['terra-vermelha', 'gran-reserva-italia', 'aldeia-santo-antonio'],
  ],
  [
    'imoveis-em-aparecida-de-goiania',
    'Condomínios Fechados e Terrenos em Aparecida de Goiânia e Eixo Sul',
    'Procurando condomínio horizontal ou lote em Aparecida de Goiânia? Receba consultoria direta e compare também opções vizinhas no corredor GO-020 Sul.',
    'Com o 2º maior PIB da Região Metropolitana e integração direta ao Jardim Goiás, Setor Sul, BR-153, GO-040 e Anel Viário, Aparecida de Goiânia registra forte demanda por condomínios horizontais e áreas empresariais. Além do atendimento consultivo dedicado para opções dentro de Aparecida de Goiânia, muitos compradores da região escolhem o vizinho corredor da GO-020 / Av. Padre Pelágio — onde estão o Gran Lago (parcelas a partir de R$ 785,73* e +40 itens de lazer), o Portal do Sol Noronha e o La Vie D’Or.',
    'Chame o Thony no WhatsApp (62) 98529-2886 para receber as opções em Aparecida de Goiânia e no eixo sul.',
    '/empreendimentos/gran-lago/01-portaria.webp',
    ['gran-lago', 'portal-do-sol-noronha', 'la-vie-dor'],
  ],
  [
    'condominio-fechado-aparecida-de-goiania',
    'Condomínio Fechado em Aparecida de Goiânia: Como Escolher no Vetor Sul',
    'Critérios técnicos de acesso, segurança 24h, matrícula em cartório e valor do m² para comprar em condomínio fechado em Aparecida de Goiânia e entorno.',
    'Ao comparar condomínios horizontais em Aparecida de Goiânia e nas divisas sul/sudeste com Goiânia, Senador Canedo e o Eixo da GO-020 (GO-020 e GO-040), avalie tempo real até o Setor Marista/Flamboyant, topografia, itens de lazer entregues equipados e plano de pagamento direto com a incorporadora.',
    'Compare imediatamente o Gran Lago (R$ 785,73*), o Portal do Sol Noronha (R$ 809,30*) e receba opções específicas em Aparecida no WhatsApp.',
    '/empreendimentos/gran-lago/03-piscina-academia.webp',
    ['gran-lago', 'portal-do-sol-noronha', 'la-vie-dor'],
  ],
  [
    'imoveis-em-trindade-goias',
    'Imóveis, Condomínios Fechados e Lotes em Trindade (GO)',
    'Atendimento consultivo para condomínios e terrenos em Trindade (GO-060) e comparativo com os condomínios vizinhos do eixo duplicado GO-070.',
    'Trindade destaca-se no vetor oeste da Grande Goiânia pela qualidade de vida familiar, força econômica e conexão rápida pela Rodovia dos Romeiros (GO-060) ao Portal Shopping e ao HUGOL. A Thony Oliveira Imóveis atende compradores em Trindade e apresenta comparativo direto com os empreendimentos vizinhos a poucos minutos na GO-070: Condomínio Pinheiros (109 lotes com lago de pesca, R$ 654,19*), Condomínio Terraví Ipês (+30 itens de lazer, R$ 697,76*) e Residencial Flora Nogueira (asfalto pronto, R$ 481,76*).',
    'Solicite tabelas de Trindade e do eixo oeste/noroeste diretamente pelo WhatsApp.',
    '/empreendimentos/condominio-pinheiros/01-portaria.webp',
    ['condominio-pinheiros', 'terravi-ipes', 'flora-nogueira'],
  ],
  [
    'condominio-fechado-trindade-goias',
    'Condomínio Fechado em Trindade (GO) e Região Oeste da Grande Goiânia',
    'O que comparar ao buscar condomínio horizontal fechado em Trindade, Goianira e saída oeste de Goiânia: lazer, lago, segurança 24h e parcela.',
    'Famílias que pesquisam condomínio fechado em Trindade valorizam tranquilidade, contato com o verde e proximidade de Goiânia. Compare opções consultivas em Trindade com o Condomínio Pinheiros (apenas 109 lotes de 287 a 486 m² e lago de +5 mil m²) e o Terraví Ipês (+115 mil m² de área verde e Tour Virtual 360°).',
    'Peça simulação de entrada facilitada e agende visita guiada com Thony Oliveira.',
    '/empreendimentos/terravi-ipes/02-parque-aquatico.webp',
    ['condominio-pinheiros', 'terravi-ipes', 'flora-nogueira'],
  ],
  [
    'condominios-e-lotes-em-abadia-de-goias',
    'Condomínios Fechados e Lotes em Abadia de Goiás (Eixo Sudoeste)',
    'Conheça o crescimento acelerado de Abadia de Goiás (GO-040 / BR-060 / Anel Viário) e receba atendimento consultivo para terrenos e condomínios na região.',
    'Apontada pelo Censo IBGE entre os municípios de maior crescimento proporcional do país, Abadia de Goiás beneficia-se da ligação imediata com a região sudoeste de Goiânia, Shopping Plaza D’Oro, Garavelo, Aparecida de Goiânia e polos logísticos da BR-060 e Anel Viário. Fale com Thony Oliveira para consultar disponibilidades em Abadia de Goiás e comparar com os melhores lançamentos da Região Metropolitana.',
    'Atendimento direto via WhatsApp (62) 98529-2886 com análise documental completa.',
    '/empreendimentos/flora-nogueira/01-drone.webp',
    ['gran-lago', 'condominio-pinheiros', 'flora-nogueira'],
  ],
  [
    'lotes-regiao-norte-goiania',
    'Lotes e Condomínios na Região Norte de Goiânia (UFG, GO-080 e Passeio das Águas)',
    'Compare os projetos registrados na Região Norte de Goiânia: Villagio Siena, Villagio Vêneto e Residencial Parque Universitário.',
    'A Região Norte é hoje o vetor mais completo dentro da capital goiana, reunindo o Campus Samambaia da UFG, o Shopping Passeio das Águas, o Aeroporto Santa Genoveva e fácil acesso à Perimetral Norte e GO-080. Aqui você encontra tanto condomínios fechados de alto padrão da linha Villagio (Siena e Vêneto) quanto lotes residenciais e comerciais sem taxa de condomínio no Parque Universitário.',
    'Alta liquidez para moradia própria, construção para venda ou renda universitária.',
    '/empreendimentos/parque-universitario/02-aerea-quadras.webp',
    ['villagio-siena', 'villagio-veneto', 'parque-universitario'],
  ],
  [
    'imoveis-eixo-go-070',
    'Imóveis e Condomínios no Eixo GO-070 (Goiânia · Goianira · Inhumas)',
    'Corredor duplicado da GO-070: compare Condomínio Pinheiros, Terraví Ipês e Residencial Flora Nogueira a 15–19 minutos do Portal Shopping e HUGOL.',
    'A pista duplicada da GO-070 consolidou Goianira (+36,2% de crescimento econômico segundo o MTE) como polo de condomínios horizontais e loteamentos de excelente relação área × preço. Em um raio de 800 a 900 metros da rodovia estão o Condomínio Pinheiros (lago de pesca), o Terraví Ipês (+30 itens de lazer) e o Flora Nogueira (asfalto entregue).',
    'Parcelas iniciais a partir de R$ 481,76* no loteamento aberto e R$ 654,19* em condomínio fechado.',
    '/empreendimentos/condominio-pinheiros/07-drone-regiao.webp',
    ['condominio-pinheiros', 'terravi-ipes', 'flora-nogueira'],
  ],
  [
    'imoveis-em-inhumas-goias',
    'Lotes e Condomínios entre Inhumas, Goianira e Goiânia (GO-070)',
    'Investidores e famílias de Inhumas encontram na GO-070 condomínios fechados e loteamentos modernos a poucos minutos de Goiânia.',
    'Conectada por pista duplicada a Goianira e Goiânia, a população de Inhumas encontra no eixo da GO-070 terrenos registrados com lazer de clube e rápida ligação ao HUGOL e Portal Shopping.',
    'Compare Terraví Ipês, Condomínio Pinheiros e Residencial Flora Nogueira.',
    '/empreendimentos/flora-nogueira/02-quadra-praca.webp',
    ['terravi-ipes', 'condominio-pinheiros', 'flora-nogueira'],
  ],
  [
    'imoveis-em-anapolis-e-regiao',
    'Investir em Lotes e Condomínios no Eixo Goiânia–Anápolis (Saída Norte)',
    'Oportunidades na saída norte de Goiânia (GO-080, UFG e GO-462) para investidores do corredor econômico Goiânia–Anápolis.',
    'Posicionados estrategicamente na saída norte/nordeste de Goiânia (com rápido acesso à BR-153, Aeroporto e Perimetral Norte), Villagio Siena, Villagio Vêneto, Parque Universitário e os condomínios da GO-462 oferecem excelente diversificação patrimonial para quem atua entre Goiânia e Anápolis.',
    'Todos com registro em cartório e tabela direta com a incorporadora.',
    '/empreendimentos/villagio-siena/01-portaria.webp',
    ['villagio-siena', 'parque-universitario', 'aldeia-santo-antonio'],
  ],
  [
    'imoveis-em-neropolis-e-santo-antonio-de-goias',
    'Terrenos e Condomínios entre Goiânia, Santo Antônio de Goiás e Nerópolis',
    'Conheça os lançamentos nos eixos GO-080 e GO-462: Villagio Siena, Parque Universitário, Aldeia Santo Antônio, Fazenda Terra Vermelha e Gran Reserva Itália.',
    'A confluência entre a Região Norte de Goiânia (GO-080 / UFG), Santo Antônio de Goiás (GO-462) e Nerópolis forma o cinturão verde que mais cresce ao norte da capital, combinando condomínios urbanos de alto padrão e condomínios de campo com lotes de até 1.770 m².',
    'Visite múltiplos empreendimentos em um único roteiro de 30 minutos a partir da UFG.',
    '/empreendimentos/aldeia-santo-antonio/02-lazer-geral.webp',
    ['aldeia-santo-antonio', 'villagio-siena', 'terra-vermelha', 'gran-reserva-italia'],
  ],
  [
    'imoveis-em-hidrolandia-e-eixo-go-020',
    'Condomínios Horizontais no Eixo da GO-020 e Hidrolândia',
    'Destaque para o Gran Lago Condomínio Horizontal no Eixo da GO-020 (8 min do Oscar Niemeyer e do Shopping Flamboyant): +40 itens de lazer, lago, Mall Comercial e parcelas a partir de R$ 785,73*.',
    'Para quem busca tranquilidade e lazer biofílico ao sul de Goiânia, o Gran Lago Condomínio Horizontal (registrado sob o R-5 da matrícula 27.286, na Av. Padre Pelágio / Eixo da GO-020, a 8 min do Centro Cultural Oscar Niemeyer e do Shopping Flamboyant) entrega 480 lotes de 301 a 562 m², lago, Mall Comercial e Tour Virtual 360°, com realização da Urbanizamos Incorporadora.',
    'Compare também o Portal do Sol Noronha e o La Vie D’Or no corredor da GO-020.',
    '/empreendimentos/gran-lago/07-casa-na-arvore.webp',
    ['gran-lago', 'portal-do-sol-noronha', 'la-vie-dor'],
  ],
  [
    'investir-em-terrenos-goiania-goias',
    'Como Investir em Terrenos e Condomínios em Goiânia e Goiás',
    'Guia prático com dados reais: valorização de +93% na GO-020, +36,2% em Goianira (GO-070), duplicação da GO-462 e polo universitário UFG.',
    'Investir em terrenos registrados na fase de lançamento ou obras permite alavancar patrimônio com entrada reduzida (8% a 11%) e parcelas mensais acessíveis. Hoje você pode diversificar entre lotes urbanos na capital (Villagio Siena, Villagio Vêneto e Parque Universitário), resorts no eixo GO-020 (Portal do Sol Noronha, La Vie D’Or e Gran Lago), chácaras de 600 a 1.770 m² na GO-462 e lotes competitivos na GO-070.',
    'Confira sempre decreto municipal, matrícula CRI e potencial de ocupação do entorno.',
    '/empreendimentos/parque-universitario/01-aerea-ufg.webp',
    [
      'portal-do-sol-noronha',
      'gran-lago',
      'villagio-siena',
      'aldeia-santo-antonio',
      'parque-universitario',
      'flora-nogueira',
    ],
  ],
  [
    'financiamento-direto-lote-goiania-goianira',
    'Lotes com Parcelamento Direto com a Urbanizadora (Sem Banco) na Grande Goiânia',
    'Veja como funciona a compra de lote financiado direto com a incorporadora em até 360 meses, com parcelas iniciais a partir de R$ 481,76* e condições especiais de lançamento.',
    'Nos empreendimentos comercializados pela Thony Oliveira Imóveis não há necessidade de financiamento bancário: o contrato é firmado diretamente com grandes urbanizadoras (Castel Urbanismo, Rizzo, Tropical, BrDU, Teriva, Grupo Orla, Urbanizamos, Terrano, Landcorp/Ética e MAC), com opções de planos Gradiente, Price, com ou sem balões anuais/semestrais, ou condições especiais de lançamento como no Residencial Porto Seguro II em Senador Canedo.',
    'Solicite simulação personalizada no WhatsApp (62) 98529-2886.',
    '/empreendimentos/gran-lago/06-espaco-gourmet.webp',
    ['porto-seguro-ii', 'flora-nogueira', 'gran-lago', 'gran-reserva-italia', 'aldeia-santo-antonio', 'condominio-pinheiros'],
  ],
  [
    'melhores-condominios-horizontais-goiania-regiao',
    'Melhores Condomínios Horizontais em Goiânia e Região Metropolitana (Comparativo)',
    'Compare os condomínios fechados registrados em Goiânia, Senador Canedo, Goianira, Santo Antônio de Goiás e Eixo GO-020.',
    'Reunimos em um só lugar condomínios horizontais fechados para todos os estilos de vida: resorts urbanos próximos ao Flamboyant (Portal do Sol Noronha, La Vie D’Or e Gran Lago), alto padrão dentro de Goiânia (Villagio Siena e Villagio Vêneto), refúgios de lotes gigantes de 600 a 1.770 m² na GO-462 (Aldeia Santo Antônio, Fazenda Terra Vermelha e Gran Reserva Itália) e campeões de custo-benefício na GO-070 (Condomínio Pinheiros e Terraví Ipês).',
    'Compare metragem, itens de lazer, Tour 360° e valor de parcela antes de agendar sua visita.',
    '/empreendimentos/portal-do-sol-noronha/03-quadras-areia.webp',
    [
      'portal-do-sol-noronha',
      'la-vie-dor',
      'gran-lago',
      'villagio-siena',
      'villagio-veneto',
      'aldeia-santo-antonio',
    ],
  ],
  [
    'imoveis-em-goianira',
    'Imóveis, Condomínios e Lotes em Goianira (Eixo GO-070)',
    'Conheça os empreendimentos registrados no CRI de Goianira: Condomínio Pinheiros, Condomínio Terraví Ipês e Residencial Flora Nogueira.',
    'Goianira consolidou-se como o vetor noroeste preferido de quem busca proximidade ao Portal Shopping (15–19 min) e ao HUGOL (16–18 min) por pista duplicada, pagando muito menos por metro quadrado.',
    'Compare Pinheiros (R$ 654,19*), Terraví Ipês (R$ 697,76*) e Flora Nogueira (R$ 481,76*).',
    '/empreendimentos/condominio-pinheiros/01-portaria.webp',
    ['condominio-pinheiros', 'terravi-ipes', 'flora-nogueira'],
  ],
  [
    'lotes-em-goianira',
    'Lotes à Venda em Goianira com Registro em Cartório',
    'Terrenos de 230 m² a 502 m² em Goianira em loteamento aberto com asfalto pronto ou condomínio fechado com clube e lago.',
    'Compare lotes sem taxa de condomínio (Flora Nogueira, frente de 11 m) com terrenos em condomínio fechado (Terraví Ipês e Pinheiros), todos com decreto municipal e matrícula no CRI de Goianira.',
    'Peça o mapa de quadras livres pelo WhatsApp.',
    '/empreendimentos/flora-nogueira/01-drone.webp',
    ['flora-nogueira', 'terravi-ipes', 'condominio-pinheiros'],
  ],
  [
    'condominio-fechado-goianira',
    'Condomínio Fechado em Goianira: Pinheiros vs Terraví Ipês',
    'Compare lado a lado o Condomínio Pinheiros (109 lotes + lago de pesca) e o Terraví Ipês (+30 itens de lazer + Tour 360°) em Goianira.',
    'A poucos metros da GO-070, Goianira oferece dois condomínios fechados complementares com entrega prevista para 2029: exclusividade boutique à beira do lago no Pinheiros ou parque aquático com borda infinita e Arena Gamer no Terraví Ipês.',
    'Visite os dois empreendimentos no mesmo dia com acompanhamento técnico.',
    '/empreendimentos/terravi-ipes/02-parque-aquatico.webp',
    ['condominio-pinheiros', 'terravi-ipes'],
  ],
  [
    'terrenos-perto-ufg-goiania',
    'Terrenos e Condomínios Perto da UFG (Campus Samambaia) em Goiânia',
    'Lotes colados à UFG no Residencial Parque Universitário e condomínios fechados a poucos minutos (Villagio Siena, Villagio Vêneto e eixo GO-462).',
    'Trabalha ou estuda na UFG Campus Samambaia? O Residencial Parque Universitário fica literalmente ao lado do campus (lotes residenciais e comerciais a partir de 270 m²), enquanto Villagio Siena, Villagio Vêneto e Aldeia Santo Antônio ficam a apenas 5 a 12 minutos de carro.',
    'Excelente liquidez tanto para morar quanto para investir em moradia e serviços universitários.',
    '/empreendimentos/parque-universitario/01-aerea-ufg.webp',
    ['parque-universitario', 'villagio-siena', 'aldeia-santo-antonio'],
  ],
  [
    'terrenos-a-venda-em-goiania',
    'Terrenos à Venda em Goiânia e Região Metropolitana',
    'Pesquise terrenos de 230 m² até 1.770 m² em Goiânia, Senador Canedo, Goianira, Santo Antônio de Goiás e GO-020 com registro em cartório.',
    'Reunimos 13 opções verificadas que cobrem desde terrenos urbanos de 230 a 300 m² (como Porto Seguro II em Senador Canedo, Parque Universitário em Goiânia e Flora Nogueira em Goianira) até lotes de campo acima de 1.000 m², sempre com infraestrutura completa e parcelamento direto.',
    'Use a tabela comparativa para filtrar metragem e condição comercial.',
    '/empreendimentos/villagio-veneto/07-fotomontagem.webp',
    ['porto-seguro-ii', 'villagio-veneto', 'parque-universitario', 'portal-do-sol-noronha', 'terra-vermelha'],
  ],
  [
    'casas-em-condominio-fechado-goiania',
    'Construir Casa ou Comprar Lote + Casa em Condomínio Fechado na Grande Goiânia',
    'Conheça a modalidade Lote + Casa de alto padrão no Portal do Sol Noronha (5 plantas de 125 a 190 m²) e terrenos prontos para projetar sua residência.',
    'No Portal do Sol Noronha (Senador Canedo, a 15 min do Flamboyant) você pode adquirir apenas o lote ou contratar opcionalmente Lote + Casa com 5 plantas assinadas (3 ou 4 suítes e piscina aquecida), além de comparar outros condomínios fechados na Grande Goiânia.',
    'Veja em nossa página inicial a experiência interativa de construção em 2 pavimentos.',
    '/empreendimentos/portal-do-sol-noronha/05-salao-festas.webp',
    ['portal-do-sol-noronha', 'villagio-siena', 'la-vie-dor', 'condominio-pinheiros'],
  ],
  [
    'casas-a-venda-em-goiania',
    'Casas e Lotes para Construção em Goiânia e Região',
    'Compare o custo de uma casa pronta com a vantagem patrimonial de adquirir terreno em condomínio fechado ou optar pelo modelo Lote + Casa.',
    'Planejar a construção do zero ou aderir ao modelo Lote + Casa em condomínios horizontais modernos proporciona planta atualizada, lazer de resort novo e forte valorização do metro quadrado.',
    'Fale com Thony Oliveira para simular seu projeto.',
    '/empreendimentos/villagio-veneto/04-boulevard.webp',
    ['portal-do-sol-noronha', 'villagio-veneto', 'villagio-siena'],
  ],
  [
    'apartamentos-a-venda-em-goiania',
    'Apartamento Compacto ou Lote em Condomínio Fechado em Goiânia? Compare',
    'Veja por que tantas famílias trocam o valor de um apartamento compacto por um terreno de 250 a 1.000 m²+ com lazer de resort na Grande Goiânia.',
    'Pelo valor de parcela equivalente — ou inferior — a muitos lançamentos verticais compactos, é possível garantir terrenos de 250 m² a mais de 1.000 m² em condomínios com piscina praia, tênis, lagos e portaria 24h.',
    'Compare parcelas a partir de R$ 785,73* (Gran Lago) e R$ 823,68* (Villagio Siena em Goiânia).',
    '/empreendimentos/villagio-siena/02-area-clube.webp',
    ['villagio-siena', 'gran-lago', 'portal-do-sol-noronha'],
  ],
  [
    'apartamentos-na-planta-goiania',
    'Lançamentos Imobiliários na Planta em Goiânia e Região Metropolitana',
    'Checklist de segurança jurídica para investir em lançamentos na planta: decreto municipal, matrícula CRI, SPE e tabela de lançamento.',
    'Confira os lançamentos mais recentes com documentação aprovada em Goiânia (Villagio Siena, Villagio Vêneto e Parque Universitário), Senador Canedo (Portal do Sol Noronha e La Vie D’Or), GO-020 (Gran Lago) e Santo Antônio de Goiás (Aldeia Santo Antônio, Terra Vermelha e Gran Reserva Itália).',
    'Garanta tabela de abertura e escolha as melhores quadras do mapa.',
    '/empreendimentos/la-vie-dor/01-portaria.webp',
    ['portal-do-sol-noronha', 'villagio-siena', 'la-vie-dor', 'aldeia-santo-antonio'],
  ],
  [
    'imoveis-alto-padrao-goiania',
    'Condomínios Horizontais de Alto Padrão em Goiânia, GO-020 e GO-462',
    'Arquitetura autoral (Luis Capote, Luiz Fernando Teixeira), paisagismo assinado e terrenos até 1.770 m².',
    'Para o público de alto padrão, destacam-se projetos com assinatura arquitetônica premiada, frentes sem muro frontal, piscinas aquecidas ou com orla de praia e baixíssima densidade — como La Vie D’Or, Portal do Sol Noronha, Villagio Siena, Villagio Vêneto, Aldeia Santo Antônio e Fazenda Terra Vermelha.',
    'Atendimento exclusivo e agendamento individual de visita.',
    '/empreendimentos/la-vie-dor/04-bar-da-praia.webp',
    ['la-vie-dor', 'portal-do-sol-noronha', 'villagio-siena', 'aldeia-santo-antonio', 'terra-vermelha'],
  ],
  [
    'apartamentos-2-quartos-goiania',
    'Primeiro Imóvel ou Primeiro Terreno em Goiânia e Região: Menores Parcelas',
    'Comece a construir patrimônio em loteamento aberto ou condomínio com parcelamento direto com a urbanizadora.',
    'Se você busca entrada acessível, ausência de taxa de condomínio ou parcela que caiba com folga no orçamento mensal, compare o Residencial Porto Seguro II em Senador Canedo (lotes de 250 e 252 m² c/ Complexo Esportivo e câmeras 24h), o Residencial Flora Nogueira em Goianira (R$ 481,76* c/ asfalto entregue), o Condomínio Pinheiros (R$ 654,19*) e o Gran Lago (R$ 785,73*).',
    'Sem comprovação bancária burocrática.',
    '/empreendimentos/flora-nogueira/03-playground-academia.webp',
    ['porto-seguro-ii', 'flora-nogueira', 'gran-lago', 'condominio-pinheiros'],
  ],
  [
    'apartamentos-3-quartos-goiania',
    'Espaço para a Família em Goiânia e Região: Quintal, Segurança 24h e Clube',
    'Condomínios pensados para famílias com filhos e pets: Casa na Árvore, piscinas infantis, quadras de areia, Arena Gamer e ciclorrotas.',
    'Projetos como Portal do Sol Noronha (piscina infantil Banho de Chuva), Gran Lago (Casa na Árvore e Play Aventura), Villagio Siena (2,2 km de ciclorrota e piscina coberta aquecida) e Terraví Ipês (Arena Gamer) entregam infância livre com segurança monitorada 24h.',
    'Agende visita com toda a família.',
    '/empreendimentos/portal-do-sol-noronha/04-banho-de-chuva.webp',
    ['portal-do-sol-noronha', 'gran-lago', 'villagio-siena', 'terravi-ipes'],
  ],
  [
    'imoveis-setor-bueno-goiania',
    'Moradores do Setor Bueno: Condomínios Horizontais e Chácaras a Poucos Minutos',
    'Compare opções de segunda residência ou mudança para casa em condomínio fechado nos eixos GO-020, Região Norte e GO-462.',
    'Muitas famílias do Setor Bueno buscam espaço ao ar livre sem se afastar da rotina escolar e profissional: em 15 a 25 minutos você chega aos resorts horizontais do eixo GO-020 ou às chácaras de 1.000 m²+ da GO-462.',
    'Fale com Thony para mapear o eixo mais próximo da sua rotina.',
    '/empreendimentos/terra-vermelha/03-deck-solarium.webp',
    ['portal-do-sol-noronha', 'la-vie-dor', 'terra-vermelha', 'villagio-veneto'],
  ],
  [
    'imoveis-setor-marista-goiania',
    'Setor Marista ao Eixo GO-020: Condomínios Horizontais de Alto Padrão',
    'A 15–20 minutos do Setor Marista: conheça Portal do Sol Noronha, La Vie D’Or e Gran Lago no vetor mais nobre de condomínios horizontais.',
    'Conectado diretamente ao Setor Marista e Jardim Goiás pela Jamel Cecílio / GO-020, o corredor leste-sul concentra os lançamentos horizontais preferidos de quem busca arquitetura autoral e lazer de resort.',
    'Solicite os Books Digitais completos pelo WhatsApp.',
    '/empreendimentos/portal-do-sol-noronha/06-casa-baco.webp',
    ['portal-do-sol-noronha', 'la-vie-dor', 'gran-lago'],
  ],
  [
    'imoveis-jardim-goias',
    'Jardim Goiás e Shopping Flamboyant: Condomínios a 15 Minutos pela GO-020',
    'Trabalha ou mora na região do Jardim Goiás e Flamboyant? Veja os condomínios resort a 8–15 minutos no eixo da GO-020 e Senador Canedo.',
    'A proximidade imediata com o Shopping Flamboyant e o Alpha Mall faz do Portal do Sol Noronha, do La Vie D’Or e do Gran Lago escolhas naturais para morar em casa ampla com segurança 24h.',
    'Confira metragens de 250 m² a 600 m² e áreas comerciais.',
    '/empreendimentos/portal-do-sol-noronha/01-portaria.webp',
    ['portal-do-sol-noronha', 'la-vie-dor', 'gran-lago'],
  ],
  [
    'imoveis-parque-amazonia',
    'Parque Amazônia e Região Sul: Condomínios e Terrenos no Corredor Sul/Sudeste',
    'Compare terrenos e condomínios fechados conectados ao Parque Amazônia, Aparecida de Goiânia e eixo GO-020.',
    'Pela facilidade de ligação via Anel Viário, BR-153 e GO-020, compradores do Parque Amazônia encontram no Gran Lago (parcelas a partir de R$ 785,73*) e no Portal do Sol Noronha excelente relação custo-benefício.',
    'Consulte disponibilidade atualizada no WhatsApp.',
    '/empreendimentos/gran-lago/05-mall-comercial.webp',
    ['gran-lago', 'portal-do-sol-noronha', 'parque-universitario'],
  ],
  [
    'imoveis-setor-oeste-goiania',
    'Setor Oeste aos Eixos GO-070 e Região Norte: Onde Investir em Terrenos em Goiânia',
    'Do Setor Oeste você acessa em minutos a saída noroeste (GO-070) e a Região Norte (Passeio das Águas e UFG).',
    'Compare condomínios urbanos dentro de Goiânia (Villagio Vêneto e Villagio Siena) com condomínios fechados de alta valorização em Goianira (Pinheiros e Terraví Ipês).',
    'Atendimento consultivo com Thony Oliveira.',
    '/empreendimentos/villagio-veneto/02-piscina.webp',
    ['villagio-veneto', 'condominio-pinheiros', 'terravi-ipes'],
  ],
];

const devById = Object.fromEntries(EMPREENDIMENTOS.map((e) => [e.id, e]));

function renderExplorePage(r, index) {
  const [slug, title, description, body, takeaway, image, devIds] = r;
  const url = `/explorar/${slug}/`;
  const fullUrl = `${site}${url}`;
  const canonical =
    site && site !== 'https://example.com' ? `<link rel="canonical" href="${fullUrl}">` : '';
  const robots = active ? 'index,follow,max-image-preview:large,max-snippet:-1' : 'noindex,nofollow';
  const links = [];
  for (let offset = 1; offset <= 12; offset++) {
    const pick = exploreData[(index + offset * 3) % exploreData.length];
    if (pick[0] !== slug && !links.some((x) => x[0] === pick[0])) links.push(pick);
    if (links.length === 6) break;
  }
  const related = links
    .map((x) => `<a href="/explorar/${x[0]}/">${escapeHtml(x[1])} ↗</a>`)
    .join('');

  const matchedDevs = (devIds || []).map((id) => devById[id]).filter(Boolean);
  const devsHtml = matchedDevs
    .map(
      (d) => `<a class="dev-mini-card" href="/empreendimentos/${d.slug}/">
    <img src="${d.cover}" alt="${escapeHtml(d.coverAlt)}" loading="lazy">
    <div>
      <small>${escapeHtml(d.region.toUpperCase())}</small>
      <h3>${escapeHtml(d.name)}</h3>
      <p>${escapeHtml(d.shortDescription)}</p>
      <strong>${escapeHtml(d.priceHighlight)} · Ver ficha ↗</strong>
    </div>
  </a>`
    )
    .join('');

  const compareRowsHtml = matchedDevs
    .map(
      (d) => `<tr>
        <td><a href="/empreendimentos/${d.slug}/">${escapeHtml(d.shortName)}</a></td>
        <td>${escapeHtml(d.city)} (${escapeHtml(d.region.replace(`${d.city} · `, ''))})</td>
        <td>${escapeHtml(d.modality)}</td>
        <td>${escapeHtml(d.compare.lotes)} (${escapeHtml(d.compare.metragem)})</td>
        <td><strong>${escapeHtml(d.priceHighlight)}</strong></td>
      </tr>`
    )
    .join('');

  const faq = [
    [
      `Quais opções reais estão disponíveis hoje para quem busca ${title.toLowerCase()}?`,
      `${takeaway} Os empreendimentos em destaque nesta página (${matchedDevs.map((d) => d.shortName).join(', ')}) possuem registro em cartório verificável e atendimento direto pelo WhatsApp ${WHATSAPP_SHOWN}.`,
    ],
    [
      'O que verificar antes de assinar o contrato de compra de lote ou condomínio em Goiás?',
      'Confira sempre o número do decreto municipal de aprovação, o registro da matrícula no Cartório de Registro de Imóveis (CRI), o memorial descritivo das áreas de lazer, o prazo contratual de entrega e o índice de correção anual das parcelas.',
    ],
    [
      'Como funciona o parcelamento direto com a urbanizadora sem banco?',
      `Todos os empreendimentos do portfólio da Thony Oliveira Imóveis oferecem financiamento próprio direto com a incorporadora/urbanizadora (planos em até 240 a 360 meses, opções com ou sem balões e entrada facilitada), sem burocracia bancária.`,
    ],
  ];

  const schemaGraph = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Início', item: `${site}/` },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Guias Imobiliários na Grande Goiânia',
            item: `${site}/explorar/imoveis-em-goias/`,
          },
          { '@type': 'ListItem', position: 3, name: title, item: fullUrl },
        ],
      },
      {
        '@type': 'Article',
        headline: title,
        description,
        image: `${site}${image}`,
        datePublished: '2026-11-20',
        dateModified: UPDATED_ISO,
        inLanguage: 'pt-BR',
        author: AUTHOR_SCHEMA,
        publisher: PROVIDER_SCHEMA,
        mainEntityOfPage: fullUrl,
      },
      {
        '@type': 'FAQPage',
        mainEntity: faq.map(([q, a]) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: a },
        })),
      },
    ],
  });

  const waHref = waLink(
    `Olá, Thony! Vi o guia "${title}" no site e quero receber as tabelas e disponibilidade dos empreendimentos.`,
    WA
  );

  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#17382e"><meta name="robots" content="${robots}"><meta name="author" content="Thony Oliveira Imóveis"><meta name="geo.region" content="BR-GO"><meta name="geo.placename" content="Goiânia e Região Metropolitana, Goiás"><meta name="geo.position" content="-16.6869;-49.2648"><title>${escapeHtml(title)} | Thony Oliveira Imóveis</title><meta name="description" content="${escapeHtml(description)}">${canonical}<meta property="og:type" content="article"><meta property="og:locale" content="pt_BR"><meta property="og:site_name" content="Thony Oliveira Imóveis"><meta property="og:url" content="${fullUrl}"><meta property="og:title" content="${escapeHtml(title)} | Thony Oliveira Imóveis"><meta property="og:description" content="${escapeHtml(description)}"><meta property="og:image" content="${site}${image}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escapeHtml(title)} | Thony Oliveira Imóveis"><meta name="twitter:description" content="${escapeHtml(description)}"><meta name="twitter:image" content="${site}${image}"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;600;700&family=Playfair+Display:ital@0;1&display=swap" rel="stylesheet"><link rel="stylesheet" href="/landing.css">${SPLASH_STYLE}<script type="application/ld+json">${schemaGraph}</script></head>
<body>${SPLASH_BODY}<header><a href="/" class="brand"><span class="badge">T·O</span><span><b>THONY OLIVEIRA</b><small>IMÓVEIS · GOIÂNIA &amp; REGIÃO METROPOLITANA</small></span></a><nav><a href="/">Início</a><a href="/#imoveis">Empreendimentos</a><a href="/#comparativo">Comparativo</a><a href="${waHref}" class="nav-contact" target="_blank" rel="noopener noreferrer">WhatsApp ${WHATSAPP_SHOWN} ↗</a></nav></header>
<main>
<section class="hero"><div class="hero-content"><p class="eyebrow">GRANDE GOIÂNIA &amp; GOIÁS · GUIA REGIONAL</p><p class="breadcrumbs"><a href="/">Início</a> / <a href="/explorar/imoveis-em-goias/">Goiás</a> / ${escapeHtml(title)}</p><h1>${escapeHtml(title)}<em>.</em></h1><p class="lead">${escapeHtml(description)}</p><a class="cta" href="${waHref}" target="_blank" rel="noopener noreferrer">RECEBER TABELAS NO WHATSAPP ↗</a></div><div class="hero-photo"><img src="${image}" alt="${escapeHtml(title)}"><span>THONY OLIVEIRA IMÓVEIS · GOIÁS</span></div></section>
<section class="featured-devs"><p class="eyebrow">OPÇÕES REAIS REGISTRADAS EM CARTÓRIO</p><h2>Empreendimentos recomendados para este perfil.</h2><div class="dev-mini-grid">${devsHtml}</div></section>
<section class="details"><article><p class="eyebrow">ANÁLISE REGIONAL · GRANDE GOIÂNIA</p><h2>Decisão clara com dados oficiais.</h2>
<div class="tldr-box"><strong>Resumo direto (TL;DR)</strong><p>${escapeHtml(takeaway)}</p><div class="byline"><span>Curadoria: <strong>Thony Oliveira Imóveis</strong></span><span>Atualizado em <time datetime="${UPDATED_ISO}">${UPDATED_LABEL}</time></span><span>8 Cidades Atendidas na RMG</span></div></div>
<p>${escapeHtml(body)}</p>
<h3>Comparativo direto das opções recomendadas</h3>
<div class="compare-mini-wrap"><table class="compare-mini"><thead><tr><th>Empreendimento</th><th>Cidade / Eixo</th><th>Modalidade</th><th>Lotes / Área</th><th>Referência*</th></tr></thead><tbody>${compareRowsHtml}</tbody></table></div>
<h3>O que vale observar antes de fechar</h3><p>${escapeHtml(takeaway)} Confira sempre matrícula no CRI, decreto municipal de aprovação, regras construtivas e fluxo de pagamento direto com a urbanizadora.</p>
<h3>Cidades atendidas na Grande Goiânia</h3><p>A Thony Oliveira Imóveis presta consultoria presencial e digital em Goiânia, Goianira, Senador Canedo, Santo Antônio de Goiás, Aparecida de Goiânia, Trindade, Abadia de Goiás, Eixo da GO-020 e entorno.</p>
<div class="geo-cities">${GOIAS_CITIES.slice(0, 14).map((c) => `<span>${escapeHtml(c)} · GO</span>`).join('')}</div>
</article><aside><div class="box"><p class="eyebrow">ATENDIMENTO THONY OLIVEIRA</p><h3>Receba os Books Digitais e tabelas hoje mesmo.</h3><p>Tire dúvidas sobre matrícula em cartório, entrada facilitada, simulação de parcelas e agende visita guiada em qualquer uma das cidades atendidas.</p><a href="${waHref}" target="_blank" rel="noopener noreferrer">CONVERSAR NO WHATSAPP ${WHATSAPP_SHOWN} ↗</a></div></aside></section>
<section class="related"><p class="eyebrow">CONTINUE EXPLORANDO A GRANDE GOIÂNIA</p><h2>Outros guias por cidade e perfil de lote.</h2><div class="links">${related}</div></section>
<section class="faq"><p class="eyebrow">DÚVIDAS FREQUENTES</p><h2>Perguntas antes de escolher seu terreno.</h2>${faq.map(([q, a]) => `<details><summary>${escapeHtml(q)}</summary><p>${escapeHtml(a)}</p></details>`).join('')}</section>
</main>
<footer><strong>THONY OLIVEIRA.</strong><span>GOIÂNIA &amp; REGIÃO METROPOLITANA · WHATSAPP ${WHATSAPP_SHOWN}${CRECI ? ` · CRECI ${escapeHtml(CRECI)}` : ''}</span><span style="display:flex;gap:12px;flex-wrap:wrap;"><a href="/?popup=1#receber-imoveis">RECEBER IMÓVEIS NO E-MAIL</a><a href="/privacidade/">PRIVACIDADE</a><a href="/termos/">TERMOS</a><a href="/cookies/">COOKIES</a><a href="/descadastrar/">DESCADASTRAR</a></span><a href="/">VOLTAR PARA INÍCIO ↑</a></footer>
<a class="wa-float" href="${waHref}" target="_blank" rel="noopener noreferrer" aria-label="Conversar com Thony no WhatsApp ${WHATSAPP_SHOWN}">${WA_ICON}<span>WhatsApp</span></a>
<script src="/wa-track.js" defer></script>
</body></html>`;
}

for (let i = 0; i < exploreData.length; i++) {
  const folder = path.join(output, 'explorar', exploreData[i][0]);
  fs.mkdirSync(folder, { recursive: true });
  fs.writeFileSync(path.join(folder, 'index.html'), renderExplorePage(exploreData[i], i));
}

// 4-A) Páginas Legais Obrigatórias (/privacidade/, /termos/, /cookies/, /descadastrar/)
const legalPages = [
  {
    slug: 'privacidade',
    title: 'Política de Privacidade e Proteção de Dados (LGPD)',
    description:
      'Política de Privacidade e Tratamento de Dados Pessoais da Thony Oliveira Imóveis em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018 — LGPD).',
    contentHtml: `
      <div class="tldr-box">
        <strong>Resumo de transparência (LGPD)</strong>
        <p>Coletamos apenas os dados que você informa voluntariamente nos canais de atendimento do site (nome, e-mail, WhatsApp opcional e preferência de empreendimento) exclusivamente para enviar as apresentações imobiliárias solicitadas e oportunidades selecionadas do portfólio, com opção de cancelamento imediato em 1 clique.</p>
        <div class="byline"><span>Controlador: <strong>Thony Oliveira Imóveis</strong></span><span>Atualizado em <time datetime="${UPDATED_ISO}">${UPDATED_LABEL}</time></span><span>Goiânia e Região Metropolitana · GO</span></div>
      </div>
      <h2>1. Quais dados pessoais coletamos</h2>
      <p>Quando você se inscreve para receber novidades imobiliárias ou entra em contato pelo site <strong>thonyoliveiraimoveis.online</strong>, podemos coletar: (a) nome completo ou primeiro nome; (b) endereço de e-mail; (c) número de telefone/WhatsApp (quando informado opcionalmente); e (d) empreendimento ou cidade de interesse na Grande Goiânia.</p>
      <h2>2. Finalidade do tratamento</h2>
      <p>Os dados são utilizados estritamente para: (a) enviar por e-mail o dossiê do empreendimento selecionado; (b) enviar nossa curadoria informativa de oportunidades e lançamentos imobiliários em Goiás; e (c) responder solicitações de tabelas, Books Digitais e agendamento de visitas presenciais via WhatsApp ${WHATSAPP_SHOWN}.</p>
      <h2>3. Compartilhamento e operadores seguros</h2>
      <p>Não vendemos nem cedemos sua lista de contato a terceiros não relacionados. Para o disparo seguro e gestão de opt-out dos e-mails, utilizamos infraestrutura autenticada via <strong>Resend</strong> e <strong>Brevo</strong> (com registros SPF, DKIM e DMARC verificados no domínio <code>thonyoliveiraimoveis.online</code>).</p>
      <h2>4. Seus direitos como titular (Art. 18 da LGPD)</h2>
      <p>A qualquer momento você pode solicitar confirmação de tratamento, acesso, correção, anonimização ou exclusão definitiva do seu e-mail clicando no link <strong>"Cancelar inscrição (Descadastrar)"</strong> presente no rodapé de todos os nossos e-mails, acessando diretamente a página <a href="/descadastrar/" style="text-decoration:underline;font-weight:700;">/descadastrar/</a> ou enviando mensagem para o WhatsApp ${WHATSAPP_SHOWN}.</p>
    `,
  },
  {
    slug: 'termos',
    title: 'Termos de Uso e Condições Comerciais',
    description:
      'Termos de Uso, aviso legal sobre tabelas e perspectivas artísticas e condições de uso do portal Thony Oliveira Imóveis.',
    contentHtml: `
      <div class="tldr-box">
        <strong>Resumo dos Termos</strong>
        <p>As informações, perspectivas, vídeos e valores publicados no site e nos e-mails têm caráter informativo e referencial, baseados nos materiais oficiais das respectivas incorporadoras e sujeitos à disponibilidade de estoque e tabela vigente no momento da proposta.</p>
        <div class="byline"><span>Portal: <strong>thonyoliveiraimoveis.online</strong></span><span>Atualizado em <time datetime="${UPDATED_ISO}">${UPDATED_LABEL}</time></span></div>
      </div>
      <h2>1. Natureza das informações e preços referenciais</h2>
      <p>Todos os valores por metro quadrado, parcelas mensais, planos de pagamento e prazos de entrega exibidos nas páginas de empreendimentos e nos e-mails da <strong>Thony Oliveira Imóveis</strong> são referenciais, extraídos das tabelas e lâminas comerciais oficiais das respectivas incorporadoras/urbanizadoras (Rizzo Urbanismo, Trinus.Co, Tropical Urbanismo, BrDU Urbanismo, Teriva Urbanismo, Castel Incorporadora, Grupo Mauá, Grupo Orla, Urbanizamos Incorporadora, Landcorp, Ética Urbanismo, Terrano Urbanismo, MAC Empreendimentos e +VGV Brasil), podendo sofrer reajustes ou alteração sem aviso prévio.</p>
      <h2>2. Perspectivas artísticas e simulações interativas</h2>
      <p>As imagens de projetos futuros possuem caráter de perspectiva artística ilustrativa, com vegetação em porte adulto e acabamentos conforme memorial descritivo oficial de cada loteamento ou condomínio. As experiências interativas por rolagem (<em>Do Terreno ao Lar</em> e <em>Visita Imersiva</em>) na página inicial são simulações conceituais destinadas a ilustrar o potencial construtivo de um lote.</p>
      <h2>3. Documentação e registro em cartório</h2>
      <p>Toda negociação é realizada diretamente com contrato oficial da respectiva incorporadora/urbanizadora, devidamente amparada pelos decretos municipais de aprovação e matrículas registradas nos Cartórios de Registro de Imóveis competentes, conforme detalhado na seção jurídica de cada empreendimento.</p>
      <h2>4. Propriedade intelectual e contato</h2>
      <p>É vedada a reprodução indevida do código, textos editoriais e estrutura deste portal sem autorização. Dúvidas comerciais ou jurídicas devem ser direcionadas ao atendimento oficial pelo WhatsApp ${WHATSAPP_SHOWN} ou pelo e-mail <code>contato@thonyoliveiraimoveis.online</code>.</p>
    `,
  },
  {
    slug: 'cookies',
    title: 'Política de Cookies e Armazenamento Local',
    description:
      'Como o site Thony Oliveira Imóveis utiliza cookies essenciais e armazenamento local (localStorage) para melhorar sua experiência.',
    contentHtml: `
      <div class="tldr-box">
        <strong>Uso mínimo e transparente</strong>
        <p>Utilizamos apenas armazenamento local essencial no seu navegador (<code>localStorage</code>) para lembrar se você já se inscreveu ou fechou o pop-up de captura de e-mail, evitando exibições repetitivas indesejadas.</p>
        <div class="byline"><span>Privacidade técnica</span><span>Atualizado em <time datetime="${UPDATED_ISO}">${UPDATED_LABEL}</time></span></div>
      </div>
      <h2>1. Armazenamento local do Pop-up (<code>thony_lead_popup_state_v1</code>)</h2>
      <p>Quando você fecha o pop-up ou cadastra seu e-mail, gravamos uma chave leve no <code>localStorage</code> do seu próprio navegador indicando o imóvel em destaque já visualizado. Assim, o pop-up só volta a ser exibido automaticamente quando um <strong>novo imóvel em destaque</strong> for adicionado ao catálogo.</p>
      <h2>2. Métricas de desempenho e segurança de borda</h2>
      <p>Nossa hospedagem utiliza a rede global Cloudflare/NexaCloud para entrega em alta velocidade (HTTPS/TLS) e proteção contra acessos automatizados maliciosos, podendo empregar cookies técnicos estritamente necessários de segurança e performance sem rastreamento publicitário invasivo de terceiros.</p>
      <h2>3. Como gerenciar ou limpar</h2>
      <p>Você pode limpar os dados locais e cookies a qualquer momento nas configurações de privacidade do seu navegador (Chrome, Safari, Firefox ou Edge) sem qualquer prejuízo à navegação nas páginas dos empreendimentos.</p>
    `,
  },
  {
    slug: 'descadastrar',
    title: 'Cancelar Inscrição de E-mails (Opt-out em 1 Clique)',
    description:
      'Cancele o recebimento dos e-mails periódicos da Thony Oliveira Imóveis de forma imediata e automática.',
    contentHtml: `
      <div class="tldr-box">
        <strong>Cancelamento imediato e respeitoso</strong>
        <p>Confirme abaixo o seu endereço de e-mail para interromper imediatamente o envio das nossas oportunidades imobiliárias. Seu pedido é processado na hora na nossa base.</p>
      </div>
      <div style="background:#fff;border:1px solid #dfe1d7;padding:28px;max-width:540px;margin:24px 0;">
        <form id="unsubForm" style="display:flex;flex-direction:column;gap:14px;">
          <label style="display:flex;flex-direction:column;gap:6px;">
            <span style="font:800 10px 'Manrope',sans-serif;letter-spacing:.15em;color:#5c6c61;">E-MAIL PARA DESCADASTRAR *</span>
            <input id="unsubEmail" type="email" required placeholder="voce@exemplo.com.br" style="padding:14px;border:1px solid #cfd4c8;font:500 14px 'DM Sans',sans-serif;color:#17382e;">
          </label>
          <button id="unsubBtn" type="submit" style="padding:16px 22px;background:#17382e;color:#fff;border:0;font:800 11.5px 'Manrope',sans-serif;letter-spacing:.11em;text-transform:uppercase;cursor:pointer;">
            CONFIRMAR CANCELAMENTO DE INSCRIÇÃO
          </button>
          <p id="unsubStatus" style="font-size:13.5px;line-height:1.6;margin:4px 0 0;color:#17382e;display:none;"></p>
        </form>
      </div>
      <script>
      (function(){
        var params = new URLSearchParams(window.location.search);
        var emailParam = (params.get('email') || '').trim();
        var inp = document.getElementById('unsubEmail');
        var form = document.getElementById('unsubForm');
        var btn = document.getElementById('unsubBtn');
        var st = document.getElementById('unsubStatus');
        if (emailParam && inp) inp.value = emailParam;
        function doUnsub(emailVal){
          btn.disabled = true;
          btn.textContent = 'PROCESSANDO CANCELAMENTO...';
          st.style.display = 'block';
          st.textContent = 'Removendo seu e-mail da lista ativa...';
          fetch('https://thony-oliveira-email.andrealmeidashop.workers.dev/api/unsubscribe', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({ email: emailVal })
          }).then(function(r){ return r.json().catch(function(){ return {}; }); }).then(function(){
            btn.textContent = 'INSCRIÇÃO CANCELADA COM SUCESSO';
            st.style.color = '#17382e';
            st.innerHTML = '<strong>Pronto!</strong> O endereço <b>' + emailVal.replace(/</g,'&lt;') + '</b> foi removido da nossa cadência de e-mails.';
          }).catch(function(){
            btn.disabled = false;
            btn.textContent = 'CONFIRMAR CANCELAMENTO DE INSCRIÇÃO';
            st.innerHTML = 'Solicitação registrada. Caso precise de atendimento imediato, fale conosco no WhatsApp ${WHATSAPP_SHOWN}.';
          });
        }
        if (form) {
          form.addEventListener('submit', function(e){
            e.preventDefault();
            var v = (inp.value || '').trim().toLowerCase();
            if (v) doUnsub(v);
          });
        }
        if (emailParam && params.get('auto') === '1') {
          doUnsub(emailParam);
        }
      })();
      </script>
    `,
  },
];

function renderLegalPage(lp) {
  const url = `/${lp.slug}/`;
  const fullUrl = `${site}${url}`;
  const robots = lp.slug === 'descadastrar' ? 'noindex,follow' : active ? 'index,follow' : 'noindex,nofollow';
  const canonical = `<link rel="canonical" href="${fullUrl}">`;
  const waHref = waLink(`Olá, Thony! Acessei a página "${lp.title}" no site e gostaria de tirar uma dúvida.`, WA);
  const schema = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Início', item: `${site}/` },
          { '@type': 'ListItem', position: 2, name: lp.title, item: fullUrl },
        ],
      },
      {
        '@type': 'WebPage',
        name: lp.title,
        description: lp.description,
        url: fullUrl,
        dateModified: UPDATED_ISO,
        inLanguage: 'pt-BR',
        publisher: PROVIDER_SCHEMA,
      },
    ],
  });

  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#17382e"><meta name="robots" content="${robots}"><title>${escapeHtml(lp.title)} | Thony Oliveira Imóveis</title><meta name="description" content="${escapeHtml(lp.description)}">${canonical}<meta property="og:type" content="website"><meta property="og:locale" content="pt_BR"><meta property="og:site_name" content="Thony Oliveira Imóveis"><meta property="og:url" content="${fullUrl}"><meta property="og:title" content="${escapeHtml(lp.title)} | Thony Oliveira Imóveis"><meta property="og:description" content="${escapeHtml(lp.description)}"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;600;700;800&family=Playfair+Display:ital@0;1&display=swap" rel="stylesheet"><link rel="stylesheet" href="/landing.css"><script type="application/ld+json">${schema}</script></head>
<body><header><a href="/" class="brand"><span class="badge">T·O</span><span><b>THONY OLIVEIRA</b><small>IMÓVEIS · GOIÂNIA &amp; REGIÃO METROPOLITANA</small></span></a><nav><a href="/">Início</a><a href="/#imoveis">Empreendimentos</a><a href="/?popup=1#receber-imoveis">Receber por E-mail</a><a href="${waHref}" class="nav-contact" target="_blank" rel="noopener noreferrer">WhatsApp ${WHATSAPP_SHOWN} ↗</a></nav></header>
<main>
<section class="details" style="padding-top:64px;"><article><p class="eyebrow">TRANSPARÊNCIA &amp; CONFORMIDADE LEGAL</p><p class="breadcrumbs"><a href="/">Início</a> / ${escapeHtml(lp.title)}</p><h1 style="font-size:clamp(34px,4.5vw,56px);margin:14px 0 22px;">${escapeHtml(lp.title)}<em>.</em></h1>${lp.contentHtml}</article><aside><div class="box"><p class="eyebrow">PÁGINAS LEGAIS E PRIVACIDADE</p><h3>Transparência em cada etapa.</h3><p>Consulte todos os nossos documentos de conformidade e gestão de comunicação por e-mail:</p><a href="/privacidade/">POLÍTICA DE PRIVACIDADE (LGPD) ↗</a><a href="/termos/">TERMOS DE USO E CONDIÇÕES ↗</a><a href="/cookies/">POLÍTICA DE COOKIES ↗</a><a href="/descadastrar/">CANCELAR INSCRIÇÃO DE E-MAIL ↗</a><a href="/?popup=1#receber-imoveis">CADASTRAR E-MAIL NO POP-UP ↗</a></div></aside></section>
</main>
<footer><strong>THONY OLIVEIRA.</strong><span>GOIÂNIA &amp; REGIÃO METROPOLITANA · WHATSAPP ${WHATSAPP_SHOWN}</span><span style="display:flex;gap:12px;flex-wrap:wrap;"><a href="/privacidade/">PRIVACIDADE</a><a href="/termos/">TERMOS</a><a href="/cookies/">COOKIES</a><a href="/descadastrar/">DESCADASTRAR</a></span><a href="/">VOLTAR PARA INÍCIO ↑</a></footer>
<script src="/wa-track.js" defer></script>
</body></html>`;
}

for (const lp of legalPages) {
  const folder = path.join(output, lp.slug);
  fs.mkdirSync(folder, { recursive: true });
  fs.writeFileSync(path.join(folder, 'index.html'), renderLegalPage(lp));
}

// 4) GEO: llms.txt e llms-full.txt para citabilidade em ChatGPT, Perplexity, Claude e Gemini
const llmsSummary = `# Thony Oliveira Imóveis — Goiânia e Região Metropolitana (Goiás)

> Consultoria imobiliária especializada em condomínios horizontais fechados, chácaras planejadas, áreas comerciais e loteamentos registrados em Goiânia, Goianira, Senador Canedo, Santo Antônio de Goiás, Aparecida de Goiânia, Trindade, Abadia de Goiás e Eixo da GO-020.

- Website oficial: ${site}/
- WhatsApp direto: ${WHATSAPP_SHOWN} (https://wa.me/${WA})
- Cidades atendidas diretamente: ${CIDADES_ATENDIDAS.map((c) => c.name).join(', ')}
- Cobertura estadual: ${GOIAS_CITIES.join(', ')} (BR-GO)
- Atualizado em: ${UPDATED_ISO}

## Empreendimentos Oficiais em Comercialização

${EMPREENDIMENTOS.map(
  (e) =>
    `- [${e.name}](${site}/empreendimentos/${e.slug}/): ${e.modality} em ${e.city} (${e.region}) — ${e.developers} (${e.cartorioTag}). ${e.compare.lotes}, lotes ${e.compare.metragem}. Diferencial: ${e.compare.diferencial}. Condição referencial: ${e.priceHighlight}${e.tour360Url ? `. Tour Virtual 360°: ${e.tour360Url}` : ''}.`
).join('\n')}

## Guias por Cidade e Buscas Long-Tail na Grande Goiânia

${exploreData
  .map((r) => `- [${r[1]}](${site}/explorar/${r[0]}/): ${r[2]}`)
  .join('\n')}

## Perguntas por Empreendimento (preço, localização, lazer, vale a pena e buscas regionais)

${LONGTAIL.map((p) => `- [${p.title}](${site}${p.path}): ${p.description}`).join('\n')}

## Versão completa para modelos de IA
- [llms-full.txt](${site}/llms-full.txt): fichas técnicas completas dos empreendimentos, matrículas em cartório, decretos municipais, tempos de deslocamento e perguntas frequentes.
`;

const llmsFull = `# Thony Oliveira Imóveis — Dossiê Técnico Completo (Condomínios Fechados e Loteamentos Abertos · Goiânia e Região Metropolitana)

Atualizado em: ${UPDATED_ISO}
Website: ${site}/
WhatsApp: ${WHATSAPP_SHOWN} (https://wa.me/${WA})
Cidades principais atendidas: ${CIDADES_ATENDIDAS.map((c) => `${c.name} (${c.axis})`).join('; ')}.

---

${EMPREENDIMENTOS.map(
  (e) => `## ${e.name}
- URL: ${site}/empreendimentos/${e.slug}/
- Cidade / Região: ${e.city} — ${e.region}
- Modalidade: ${e.modality} (${e.badge})
- Realização: ${e.developers}
- Cartório / Matrícula: ${e.cartorioTag}
- Localização: ${e.locationLine}
- Condição referencial: ${e.priceHighlight} (${e.priceDetail})
- Aviso legal: ${e.priceLegal}
${e.tour360Url ? `- Tour Virtual 360° oficial: ${e.tour360Url}\n` : ''}
### Resumo
${e.summary.join('\n\n')}

### Indicadores Principais
${e.metrics.map((m) => `- **${m.label}:** ${m.value} (${m.sub})`).join('\n')}

### Diferenciais e Lazer
${e.amenities.map((a) => `- ${a}`).join('\n')}

### Documentação e Segurança Jurídica
- **Incorporadoras:** ${e.legal.incorporadoras}
- **Registro / Aprovação:** ${e.legal.registro}
- **Entrega / Obras:** ${e.legal.entrega}
- **Endereço / Região:** ${e.legal.address}

### Tempos de Deslocamento
${e.distances.map((d) => `- ${d.time}: ${d.place}`).join('\n')}

### Perguntas Frequentes
${e.faqs.map(([q, a]) => `**${q}**\n${a}`).join('\n\n')}
`
).join('\n---\n\n')}
`;

fs.writeFileSync(path.join(output, 'llms.txt'), llmsSummary);
fs.writeFileSync(path.join(output, 'llms-full.txt'), llmsFull);

// 5) Sitemap (com lastmod e prioridades) e robots.txt (liberado para Google + crawlers de IA/GEO)
if (site.startsWith('https://') && site !== 'https://example.com' && active) {
  const highPriorityExplore = new Set([
    'imoveis-em-goias',
    'loteamentos-em-goias',
    'regiao-metropolitana-de-goiania',
    'imoveis-em-goiania',
    'condominio-fechado-regiao-norte-goiania-passeio-das-aguas',
    'imoveis-em-senador-canedo',
    'lotes-a-venda-em-senador-canedo',
    'loteamento-aberto-em-senador-canedo',
    'condominio-fechado-senador-canedo-flamboyant',
    'areas-comerciais-senador-canedo-go-020',
    'condominios-eixo-go-020-goiania',
    'condominios-e-lotes-em-santo-antonio-de-goias',
    'chacaras-lotes-1000m2-condominio-fechado-perto-de-goiania',
    'imoveis-em-aparecida-de-goiania',
    'condominio-fechado-aparecida-de-goiania',
    'imoveis-em-trindade-goias',
    'condominio-fechado-trindade-goias',
    'condominios-e-lotes-em-abadia-de-goias',
    'imoveis-em-goianira',
    'condominio-fechado-goianira',
    'terrenos-perto-ufg-goiania',
    'melhores-condominios-horizontais-goiania-regiao',
    'financiamento-direto-lote-goiania-goianira',
    'investir-em-terrenos-goiania-goias',
  ]);
  const entries = [
    { path: '/', priority: '1.0', freq: 'weekly' },
    ...EMPREENDIMENTOS.map((e) => ({
      path: `/empreendimentos/${e.slug}/`,
      priority: '0.9',
      freq: 'weekly',
    })),
    ...exploreData.map((r) => ({
      path: `/explorar/${r[0]}/`,
      priority: highPriorityExplore.has(r[0]) ? '0.8' : '0.7',
      freq: 'monthly',
    })),
    ...LONGTAIL.map((p) => ({ path: p.path, priority: '0.8', freq: 'monthly' })),
    { path: '/privacidade/', priority: '0.5', freq: 'yearly' },
    { path: '/termos/', priority: '0.5', freq: 'yearly' },
    { path: '/cookies/', priority: '0.5', freq: 'yearly' },
  ];
  fs.writeFileSync(
    path.join(output, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries
      .map(
        (u) =>
          `<url><loc>${site}${u.path}</loc><lastmod>${UPDATED_ISO}</lastmod><changefreq>${u.freq}</changefreq><priority>${u.priority}</priority></url>`
      )
      .join('\n')}\n</urlset>\n`
  );
  fs.writeFileSync(
    path.join(output, 'robots.txt'),
    [
      'User-agent: *',
      'Allow: /',
      'Disallow: /dashboard/',
      '',
      '# AI Search & Generative Engine Optimization (GEO)',
      'User-agent: GPTBot',
      'Allow: /',
      'User-agent: OAI-SearchBot',
      'Allow: /',
      'User-agent: ChatGPT-User',
      'Allow: /',
      'User-agent: ClaudeBot',
      'Allow: /',
      'User-agent: PerplexityBot',
      'Allow: /',
      'User-agent: Google-Extended',
      'Allow: /',
      '',
      `Sitemap: ${site}/sitemap.xml`,
      `# LLMs guide: ${site}/llms.txt`,
      `# LLMs full dossier: ${site}/llms-full.txt`,
      '',
    ].join('\n')
  );
} else {
  fs.writeFileSync(
    path.join(output, 'robots.txt'),
    `User-agent: *\nAllow: /\n# Modo demonstrativo: páginas com meta noindex.\n`
  );
}

// Cache na NexaCloud (nexacloud.json): JS/CSS do Vite têm hash no nome (cache de 1 ano);
// fotos e quadros do scroll-film ficam 1 dia no navegador e são revalidados em segundo plano.
// Páginas HTML continuam com o cache curto padrão, para que mudanças apareçam na hora.
{
  const PHOTO_CACHE = 'public, max-age=86400, stale-while-revalidate=604800';
  const photoDirs = fs
    .readdirSync(path.join(output, 'empreendimentos'), { withFileTypes: true })
    .filter((d) => d.isDirectory() && !fs.existsSync(path.join(output, 'empreendimentos', d.name, 'index.html')))
    .map((d) => `/empreendimentos/${d.name}/*`);
  const rules = [
    { source: '/assets/*', headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
    { source: '/experience/*', headers: { 'cache-control': PHOTO_CACHE } },
    { source: '/email/*', headers: { 'cache-control': PHOTO_CACHE } },
    ...photoDirs.map((source) => ({ source, headers: { 'cache-control': PHOTO_CACHE } })),
  ].slice(0, 20); // limite de 20 regras da NexaCloud
  fs.writeFileSync(path.join(output, 'nexacloud.json'), JSON.stringify({ headers: rules }, null, 2));
}

console.log(
  `Páginas estáticas geradas: ${EMPREENDIMENTOS.length} empreendimentos + ${LONGTAIL.length} cauda longa + ${exploreData.length} páginas SEO/GEO + llms.txt (${
    active ? 'modo produção: index,follow' : 'modo demonstrativo: noindex'
  })`
);
