// Cauda longa por empreendimento (SEO local + GEO): 5 páginas por empreendimento em /empreendimentos/<slug>/<tópico>/
// preço · localização · lazer · vale a pena · tema regional. Tudo a partir dos dados oficiais de src/data/empreendimentos.js.
import fs from 'node:fs';
import path from 'node:path';

// centro aproximado de cada município (para geo.position / GeoCoordinates da cidade, não do lote)
const emC = (e) => e.cityIn || `em ${e.city}`;
const CITY_GEO = {
  Goiânia: [-16.6869, -49.2648],
  Goianira: [-16.496, -49.4262],
  'Senador Canedo': [-16.7084, -49.0914],
  'Santo Antônio de Goiás': [-16.4815, -49.3096],
  'Eixo GO-020': [-16.8325, -49.1562],
};

// tema regional de cada empreendimento: [slug, título, frase de abertura, consulta principal]
const THEMES = {
  'condominio-pinheiros': [
    'condominio-com-lago-em-goianira',
    'Condomínio com Lago em Goianira: Pinheiros e seu Lago de Pesca de +5 mil m²',
    'Quem procura condomínio fechado com lago em Goianira encontra no Pinheiros um lago natural de mais de 5 mil m², deck e 2 chalés de pesca, com apenas 109 lotes a 800 m da GO-070.',
    'condomínio com lago em Goianira',
  ],
  'portal-do-sol-noronha': [
    'condominio-resort-piscina-praia-senador-canedo',
    'Condomínio Resort com Piscina Praia em Senador Canedo: Portal do Sol Noronha',
    'O Portal do Sol Noronha leva o conceito de condomínio resort para Senador Canedo: piscina adulto tipo praia, 3 ilhas de lazer e 6 quadras de areia, a 8 min do Alpha Mall e 15 min do Flamboyant.',
    'condomínio resort em Senador Canedo',
  ],
  'porto-seguro-ii': [
    'lote-sem-taxa-de-condominio-em-senador-canedo',
    'Lote sem Condomínio em Senador Canedo: Porto Seguro II (250 e 252 m²)',
    'Na continuação do consolidado Residencial Porto Seguro I, a 4 min do Sesi Senai e 6 min do Costa Atacadão (GO-403), o Residencial Porto Seguro II da Castel Urbanismo une terrenos de 250 m² (10×25 m) e 252 m² (12×21 m) sem taxa de condomínio fechado a monitoramento 24h pela SSP, ciclovia e Complexo Esportivo exclusivo da associação de moradores.',
    'lote sem taxa de condomínio em Senador Canedo',
  ],
  'gran-lago': [
    'condominio-com-casa-na-arvore-e-lago-go-020',
    'Condomínio com Lago e Casa na Árvore no Eixo da GO-020: Gran Lago (8 min do Flamboyant)',
    'Na região mais valorizada de Goiânia, no Eixo da GO-020 e a 8 minutos do Oscar Niemeyer e do Shopping Flamboyant, o Gran Lago — referência deste segmento — reúne lago contemplativo, Casa na Árvore, camping, Wine & Beer Lounge e um Mall Comercial na entrada — mais de 40 itens de lazer.',
    'condomínio com lago na GO-020',
  ],
  'villagio-siena': [
    'condominio-com-piscina-aquecida-em-goiania',
    'Condomínio com Piscina Coberta Aquecida em Goiânia: Villagio Siena (GO-080)',
    'Dentro de Goiânia, na Região Norte (GO-080), o Villagio Siena tem piscina coberta e aquecida com raias semiolímpicas, academia Fit4 e 2 portarias com reconhecimento facial.',
    'condomínio com piscina aquecida em Goiânia',
  ],
  'la-vie-dor': [
    'condominio-alto-padrao-arquitetura-luis-capote-senador-canedo',
    'Condomínio de Alto Padrão com Arquitetura de Luis Capote em Senador Canedo: La Vie D’Or',
    'Na região da GO-020, o La Vie D’Or tem arquitetura assinada por Luis Capote, Piscina com Orla, Bar da Praia, Lap Pool e Tour Virtual 360° oficial.',
    'condomínio alto padrão Senador Canedo',
  ],
  'villagio-veneto': [
    'condominio-fechado-ao-lado-do-passeio-das-aguas-e-havan',
    'Condomínio Fechado ao Lado do Passeio das Águas e da Havan: Villagio Vêneto (Goiânia)',
    'Morar em condomínio horizontal fechado dentro de Goiânia, ao lado do Passeio das Águas Shopping e da Havan, com mais de 201 mil m² de APP e áreas verdes: esse é o Villagio Vêneto.',
    'condomínio perto do Passeio das Águas',
  ],
  'aldeia-santo-antonio': [
    'lotes-de-600-a-1770-m2-em-santo-antonio-de-goias',
    'Lotes de 600 a 1.770 m² em Condomínio Fechado em Santo Antônio de Goiás: Aldeia Santo Antônio',
    'Terrenos generosos de 600 a 1.770 m², 8.400 m² de lagos e mais de 183 mil m² de área verde, a 12 minutos da UFG: é o Aldeia Santo Antônio, da Tropical Urbanismo (criadora do Aldeia do Vale).',
    'lote de 600 m² em condomínio perto de Goiânia',
  ],
  'terra-vermelha': [
    'condominio-de-campo-fazenda-de-orlando-morais-e-gloria-pires',
    'Condomínio de Campo na Fazenda de Orlando Morais e Gloria Pires: Fazenda Terra Vermelha',
    'A antiga fazenda da família de Orlando Morais e Gloria Pires virou condomínio fechado de campo com o Grupo Orla: lotes a partir de 1.000 m² em Santo Antônio de Goiás, a 14 minutos da UFG.',
    'condomínio de campo perto de Goiânia',
  ],
  'gran-reserva-italia': [
    'lotes-de-900-m2-condominio-fechado-go-462',
    'Lotes de 900 a 1.300 m² em Condomínio Fechado na GO-462: Gran Reserva Itália',
    'Com apenas 158 lotes de 900 a 1.300 m²+, o Gran Reserva Itália (Rizzo Urbanismo) fica às margens da GO-462, a 3 min de Santo Antônio de Goiás, com a mata do Córrego Barroso preservada.',
    'lote de 900 m² em condomínio fechado',
  ],
  'parque-universitario': [
    'lote-residencial-e-comercial-ao-lado-da-ufg-campus-samambaia',
    'Lote Residencial e Comercial ao Lado da UFG (Campus Samambaia): Residencial Parque Universitário',
    'Vizinho ao Campus Samambaia da UFG, na Região Norte de Goiânia, o Parque Universitário tem 480 lotes residenciais e 48 comerciais a partir de 270 m², com registro no 2º CRI de Goiânia.',
    'lote ao lado da UFG Goiânia',
  ],
  'terravi-ipes': [
    'condominio-clube-com-piscina-borda-infinita-em-goianira',
    'Condomínio Clube com Piscina de Borda Infinita em Goianira: Terraví Ipês',
    'No eixo da GO-070, o Terraví Ipês tem mais de 30 itens de lazer, piscina com borda infinita, parque aquático, Arena Gamer e mais de 115 mil m² de área verde com 5 pomares.',
    'condomínio clube em Goianira',
  ],
  'flora-nogueira': [
    'lote-sem-taxa-de-condominio-em-goianira',
    'Lote sem Taxa de Condomínio em Goianira com Asfalto Pronto: Residencial Flora Nogueira',
    'Loteamento aberto a 900 m da GO-070, sem taxa de condomínio, com asfalto, meio-fio e galeria pluvial já entregues e 468 lotes de 231 a 502 m² com 11 m de frente.',
    'lote sem taxa de condomínio Goianira',
  ],
};

const SLUG_STOP = /^(condominio|condomínio|residencial|horizontal|loteamento)$/i;

export function buildLongtail(ctx) {
  const {
    EMPREENDIMENTOS, site, active, escapeHtml: h, waLink, WA, WHATSAPP_SHOWN, SPLASH_BODY, SPLASH_STYLE,
    AUTHOR_SCHEMA, PROVIDER_SCHEMA, UPDATED_ISO, UPDATED_LABEL, WA_ICON, CRECI, output,
  } = ctx;
  const pages = [];
  const robots = active ? 'index,follow,max-image-preview:large,max-snippet:-1' : 'noindex,nofollow';

  for (const e of EMPREENDIMENTOS) {
    const base = `/empreendimentos/${e.slug}/`;
    const geo = CITY_GEO[e.city] || CITY_GEO['Goiânia'];
    const short = e.shortName;
    const theme = THEMES[e.id];
    const nearby = e.distances.slice(0, 6);
    const priceFaqs = e.faqs.filter(([q]) => /parcel|valor|preç|financ|entrada|tabela|pagamento/i.test(q));
    const legalFaqs = e.faqs.filter(([q]) => /cart|regist|matr|decreto|entrega|obra|seguran/i.test(q));
    const restFaqs = e.faqs.filter((f) => !priceFaqs.includes(f) && !legalFaqs.includes(f));
    const hasPrice = /\d/.test(e.priceHighlight) && !/consulte/i.test(e.priceHighlight);
    const lazerCount = e.amenities.length;
    const g = (e.gallery || []).map((x) => x.src);

    const topics = [
      {
        slug: 'preco-tabela-parcelas',
        title: `${short} (${e.city}): Preço, Tabela e Parcelas`,
        description: `${e.priceHighlight} no ${e.name}, ${e.city}. ${e.priceDetail}. Peça a tabela vigente e a simulação com Thony Oliveira.`,
        q: `preço ${short} ${e.city}`,
        image: g[0] || e.cover,
        lead: `${e.priceHighlight}. ${e.priceDetail}.`,
        html: `<h2>Condição comercial de referência</h2>
<p>${h(e.priceHighlight)} — ${h(e.priceDetail)}.</p>
<div class="compare-mini-wrap"><table class="compare-mini"><thead><tr><th>Indicador</th><th>Valor</th><th>Detalhe</th></tr></thead><tbody>${e.metrics
          .map((m) => `<tr><td>${h(m.label)}</td><td><strong>${h(m.value)}</strong></td><td>${h(m.sub)}</td></tr>`)
          .join('')}</tbody></table></div>
<h3>Como pedir a tabela atualizada do ${h(short)}</h3>
<p>A tabela muda conforme a disponibilidade de unidades e o reajuste da incorporadora. Pelo WhatsApp ${WHATSAPP_SHOWN}, Thony Oliveira envia a tabela vigente, o book digital e a simulação da entrada e das parcelas para o lote que você escolher.</p>
<p class="legal-note"><small>${h(e.priceLegal)}</small></p>`,
        faq: [
          [
            `Qual o preço do lote no ${short}, ${emC(e)}?`,
            `${e.priceHighlight}. ${e.priceDetail}. ${e.priceLegal}`,
          ],
          ...priceFaqs,
          [`Como receber a tabela do ${short}?`, `Chame Thony Oliveira no WhatsApp ${WHATSAPP_SHOWN} e peça a tabela vigente e o book digital do ${e.name}.`],
        ],
      },
      {
        slug: 'localizacao-distancias',
        title: `Onde Fica o ${short}: Localização e Distâncias ${emC(e)}`,
        description: `${e.locationLine}. Veja os tempos até ${nearby
          .slice(0, 3)
          .map((d) => d.place)
          .join(', ')} e a região do ${short}.`,
        q: `${short} localização`,
        image: g.find((x) => /drone|aerea|satelite|fotomontagem|vista/.test(x)) || e.cover,
        lead: `${e.locationLine}.`,
        html: `<h2>Endereço e acesso</h2>
<p>${h(e.legal.address || e.locationLine)}. Região: ${h(e.region)}.</p>
<h3>Tempos de deslocamento a partir do ${h(short)}</h3>
<div class="compare-mini-wrap"><table class="compare-mini"><thead><tr><th>Destino</th><th>Tempo / distância</th></tr></thead><tbody>${e.distances
          .map((d) => `<tr><td>${h(d.place)}</td><td><strong>${h(d.time)}</strong></td></tr>`)
          .join('')}</tbody></table></div>
<p>Tempos de referência informados pela incorporadora/material oficial; variam com o trânsito.</p>`,
        faq: [
          [`Onde fica o ${short}?`, `${e.locationLine}. ${e.legal.address ? `Endereço de referência: ${e.legal.address}.` : ''}`],
          ...nearby.slice(0, 4).map((d) => [`Quanto tempo do ${short} até ${d.place}?`, `Cerca de ${d.time}, segundo o material oficial do empreendimento.`]),
        ],
      },
      {
        slug: 'lazer-e-diferenciais',
        title: `${short}: Lazer Completo e Diferenciais (${lazerCount} destaques)`,
        description: `Lazer do ${e.name} ${emC(e)}: ${e.amenities.slice(0, 3).join('; ')} e mais.`,
        q: `${short} lazer`,
        image: g[1] || e.cover,
        lead: e.tagline,
        html: `<h2>Tudo o que o ${h(short)} oferece</h2>
<ul class="check-list">${e.amenities.map((a) => `<li>${h(a)}</li>`).join('')}</ul>
<h3>Em números</h3>
<ul class="check-list">${e.metrics.map((m) => `<li><strong>${h(m.value)}</strong> — ${h(m.label.toLowerCase())} (${h(m.sub)})</li>`).join('')}</ul>
${e.tour360Url ? `<p>Visite o empreendimento pelo <a href="${h(e.tour360Url)}" target="_blank" rel="noopener">Tour Virtual 360° oficial</a>.</p>` : ''}
<p><small>${h(e.legal.disclaimer || '')}</small></p>`,
        faq: [
          [`Quais são os itens de lazer do ${short}?`, e.amenities.join('; ') + '.'],
          ...restFaqs.slice(0, 3),
        ],
      },
      {
        slug: 'vale-a-pena',
        title: `${short} Vale a Pena? Análise Completa (${e.city})`,
        description: `Prós, perfil de comprador, registro em cartório (${e.cartorioTag}) e prazo de entrega do ${e.name}.`,
        q: `${short} vale a pena`,
        image: g[2] || e.cover,
        lead: e.shortDescription,
        html: `<h2>Para quem o ${h(short)} faz sentido</h2>
<p><strong>Perfil:</strong> ${h(e.compare.perfil)}. <strong>Diferencial:</strong> ${h(e.compare.diferencial)}.</p>
<ul class="check-list">${e.quickBullets.map((b) => `<li>${h(b)}</li>`).join('')}</ul>
<h3>Quem constrói e como está a documentação</h3>
<ul class="check-list"><li><strong>Incorporação:</strong> ${h(e.legal.incorporadoras)}</li><li><strong>Registro:</strong> ${h(e.legal.registro)}</li><li><strong>Entrega:</strong> ${h(e.legal.entrega)}</li></ul>
<h3>O empreendimento em detalhe</h3>
${e.summary.map((p) => `<p>${h(p)}</p>`).join('')}`,
        faq: [
          [`O ${short} é registrado em cartório?`, `${e.legal.registro}`],
          [`Quem é a incorporadora do ${short}?`, `${e.legal.incorporadoras}`],
          [`Qual o prazo de entrega do ${short}?`, `${e.legal.entrega}`],
          ...legalFaqs.slice(0, 2),
        ],
      },
    ];
    if (theme) {
      const [tslug, ttitle, tlead, tq] = theme;
      topics.push({
        slug: tslug,
        title: ttitle,
        description: tlead,
        q: tq,
        image: g[3] || g[0] || e.cover,
        lead: tlead,
        html: `<h2>${h(tq.charAt(0).toUpperCase() + tq.slice(1))}: a opção ${h(short)}</h2>
<p>${h(tlead)}</p>
<ul class="check-list">${e.quickBullets.map((b) => `<li>${h(b)}</li>`).join('')}</ul>
<h3>Destaques do lazer</h3>
<ul class="check-list">${e.amenities.slice(0, 6).map((a) => `<li>${h(a)}</li>`).join('')}</ul>
<h3>Perto de quê</h3>
<ul class="check-list">${nearby.map((d) => `<li>${h(d.time)} — ${h(d.place)}</li>`).join('')}</ul>
<p><strong>${h(e.priceHighlight)}</strong>${hasPrice ? ` · ${h(e.priceDetail)}` : ''}. <small>${h(e.priceLegal)}</small></p>`,
        faq: [
          [`Existe ${tq} com registro em cartório?`, `Sim: o ${e.name} (${e.cartorioTag}). ${tlead}`],
          ...e.faqs.slice(0, 2),
        ],
      });
    }

    for (const t of topics) {
      const url = `${base}${t.slug}/`;
      const fullUrl = `${site}${url}`;
      const wa = waLink(`Olá, Thony! Vi a página "${t.title}" e quero receber a tabela e o book do ${e.name}.`, WA);
      const siblings = topics
        .filter((x) => x.slug !== t.slug)
        .map((x) => `<a href="${base}${x.slug}/">${h(x.title)} ↗</a>`)
        .join('');
      const faq = t.faq.filter((f) => f && f[0] && f[1]);
      const schema = JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Início', item: `${site}/` },
              { '@type': 'ListItem', position: 2, name: e.name, item: `${site}${base}` },
              { '@type': 'ListItem', position: 3, name: t.title, item: fullUrl },
            ],
          },
          {
            '@type': 'Article',
            headline: t.title,
            description: t.description,
            image: `${site}${t.image}`,
            datePublished: UPDATED_ISO,
            dateModified: UPDATED_ISO,
            inLanguage: 'pt-BR',
            author: AUTHOR_SCHEMA,
            publisher: PROVIDER_SCHEMA,
            mainEntityOfPage: fullUrl,
            about: {
              '@type': 'Place',
              name: e.name,
              url: `${site}${base}`,
              address: { '@type': 'PostalAddress', addressLocality: e.locality || e.city, addressRegion: 'GO', addressCountry: 'BR', streetAddress: e.legal.address || e.locationLine },
              containedInPlace: { '@type': 'City', name: e.city, geo: { '@type': 'GeoCoordinates', latitude: geo[0], longitude: geo[1] } },
            },
          },
          {
            '@type': 'FAQPage',
            mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
          },
        ],
      });
      const metaDesc =
        t.description.length > 162
          ? t.description.slice(0, 159).replace(/\s+\S*$/, '') + '…'
          : t.description;
      const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#17382e"><meta name="robots" content="${robots}"><meta name="author" content="Thony Oliveira Imóveis"><meta name="geo.region" content="BR-GO"><meta name="geo.placename" content="${h(e.city)}, Goiás"><meta name="geo.position" content="${geo[0]};${geo[1]}"><meta name="ICBM" content="${geo[0]}, ${geo[1]}"><title>${h(t.title)} | Thony Oliveira Imóveis</title><meta name="description" content="${h(metaDesc)}">${active ? `<link rel="canonical" href="${fullUrl}">` : ''}<meta property="og:type" content="article"><meta property="og:locale" content="pt_BR"><meta property="og:site_name" content="Thony Oliveira Imóveis"><meta property="og:url" content="${fullUrl}"><meta property="og:title" content="${h(t.title)}"><meta property="og:description" content="${h(metaDesc)}"><meta property="og:image" content="${site}${t.image}"><meta name="twitter:card" content="summary_large_image"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;600;700&family=Playfair+Display:ital@0;1&display=swap" rel="stylesheet"><link rel="stylesheet" href="/landing.css">${SPLASH_STYLE}<style>.check-list{padding-left:1.1em;line-height:1.6}.check-list li{margin:.35em 0}.legal-note{opacity:.8}</style><script type="application/ld+json">${schema}</script></head>
<body>${SPLASH_BODY}<header><a href="/" class="brand"><span class="badge">T·O</span><span><b>THONY OLIVEIRA</b><small>IMÓVEIS · GOIÂNIA &amp; REGIÃO METROPOLITANA</small></span></a><nav><a href="/">Início</a><a href="${base}">${h(short)}</a><a href="/#imoveis">${EMPREENDIMENTOS.length} Empreendimentos</a><a href="${wa}" class="nav-contact" target="_blank" rel="noopener noreferrer">WhatsApp ${WHATSAPP_SHOWN} ↗</a></nav></header>
<main>
<section class="hero"><div class="hero-content"><p class="eyebrow">${h(e.city.toUpperCase())} · ${h(e.region.toUpperCase())}</p><p class="breadcrumbs"><a href="/">Início</a> / <a href="${base}">${h(e.name)}</a> / ${h(t.title)}</p><h1>${h(t.title)}<em>.</em></h1><p class="lead">${h(t.lead)}</p><a class="cta" href="${wa}" target="_blank" rel="noopener noreferrer">RECEBER TABELA E BOOK NO WHATSAPP ↗</a></div><div class="hero-photo"><img src="${t.image}" alt="${h(e.name)} — ${h(e.city)}"><span>${h(e.name.toUpperCase())}</span></div></section>
<section class="details"><article><p class="eyebrow">${h(t.q.toUpperCase())}</p>
<div class="tldr-box"><strong>Resumo direto</strong><p>${h(t.description)}</p><div class="byline"><span>Curadoria: <strong>Thony Oliveira Imóveis</strong></span><span>Atualizado em <time datetime="${UPDATED_ISO}">${UPDATED_LABEL}</time></span><span>${h(e.cartorioTag)}</span></div></div>
${t.html}
<p><a href="${base}">Ver a ficha completa do ${h(e.name)} ↗</a></p>
</article><aside><div class="box"><p class="eyebrow">ATENDIMENTO THONY OLIVEIRA</p><h3>Receba a tabela e o book do ${h(short)}.</h3><p>Simulação de entrada e parcelas, disponibilidade de lotes e visita guiada ${h(emC(e))}.</p><a href="${wa}" target="_blank" rel="noopener noreferrer">CONVERSAR NO WHATSAPP ${WHATSAPP_SHOWN} ↗</a></div></aside></section>
<section class="related"><p class="eyebrow">MAIS SOBRE O ${h(short.toUpperCase())}</p><h2>Outras perguntas sobre o ${h(short)}.</h2><div class="links">${siblings}</div></section>
<section class="faq"><p class="eyebrow">DÚVIDAS FREQUENTES</p><h2>Perguntas sobre o ${h(short)}.</h2>${faq.map(([q, a]) => `<details><summary>${h(q)}</summary><p>${h(a)}</p></details>`).join('')}</section>
</main>
<footer><strong>THONY OLIVEIRA.</strong><span>${h(e.city.toUpperCase())} &amp; REGIÃO · WHATSAPP ${WHATSAPP_SHOWN}${CRECI ? ` · CRECI ${h(CRECI)}` : ''}</span><a href="${base}">VOLTAR PARA O ${h(short.toUpperCase())} ↑</a></footer>
<a class="wa-float" href="${wa}" target="_blank" rel="noopener noreferrer" aria-label="Conversar com Thony no WhatsApp ${WHATSAPP_SHOWN}">${WA_ICON}<span>WhatsApp</span></a>
</body></html>`;
      const dir = path.join(output, 'empreendimentos', e.slug, t.slug);
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, 'index.html'), html);
      pages.push({ id: e.id, path: url, title: t.title, description: t.description, slug: t.slug });
    }
  }
  return pages;
}

// bloco de links "Guias do <empreendimento>" para a página principal de cada empreendimento
export function longtailLinksHtml(pages, e, h) {
  const mine = pages.filter((p) => p.id === e.id);
  if (!mine.length) return '';
  return `<section class="related"><p class="eyebrow">GUIAS DO ${h(e.shortName.toUpperCase())}</p><h2>Tudo sobre o ${h(e.shortName)} ${h(emC(e))}.</h2><div class="links">${mine
    .map((p) => `<a href="${p.path}">${h(p.title)} ↗</a>`)
    .join('')}</div></section>`;
}
