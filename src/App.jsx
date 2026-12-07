import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  Compass,
  Eye,
  Home,
  MapPin,
  Menu,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Store,
  X,
} from 'lucide-react';
import HouseBuild from './components/HouseBuild.jsx';
import HouseTour from './components/HouseTour.jsx';
import LeadPopup from './components/LeadPopup.jsx';
import {
  CIDADES_ATENDIDAS,
  EMPREENDIMENTOS,
  WHATSAPP_DEFAULT,
  WHATSAPP_SHOWN,
  waLink,
} from './data/empreendimentos.js';
import {
  Title,
  useReveal,
  useCurrentSection,
  ScrollProgress,
  SectionRail,
  WhatsAppFloat,
  Teaser,
} from './retention.jsx';

// Fotos do topo em tamanho de celular via redimensionamento da NexaCloud (/_nc/image, cache na Cloudflare).
// O srcset precisa ser idêntico ao <link rel="preload"> do index.html para o navegador reaproveitar o download.
const HERO_SRCSET_PINHEIROS = '/_nc/image?url=/empreendimentos/condominio-pinheiros/01-portaria.webp&w=480&q=72 480w, /_nc/image?url=/empreendimentos/condominio-pinheiros/01-portaria.webp&w=828&q=72 828w, /_nc/image?url=/empreendimentos/condominio-pinheiros/01-portaria.webp&w=1280&q=72 1280w, /empreendimentos/condominio-pinheiros/01-portaria.webp 1600w';
const HERO_SRCSET_NORONHA = '/_nc/image?url=/empreendimentos/portal-do-sol-noronha/02-piscina-praia.webp&w=480&q=72 480w, /_nc/image?url=/empreendimentos/portal-do-sol-noronha/02-piscina-praia.webp&w=828&q=72 828w, /_nc/image?url=/empreendimentos/portal-do-sol-noronha/02-piscina-praia.webp&w=1280&q=72 1280w, /empreendimentos/portal-do-sol-noronha/02-piscina-praia.webp 1600w';

const wa = (import.meta.env.VITE_WHATSAPP_NUMBER || WHATSAPP_DEFAULT).replace(/\D/g, '');
const creci = (import.meta.env.VITE_CRECI || '').trim();

const keywordGroups = [
  {
    title: `Empreendimentos em Comercialização`,
    links: EMPREENDIMENTOS.map((e) => [`${e.shortName} (${e.city})`, `/empreendimentos/${e.slug}/`]),
  },
  {
    title: 'Guias por Cidade na Grande Goiânia',
    links: [
      ['Goiânia — Condomínios Villagio e Lotes na UFG', '/explorar/imoveis-em-goiania/'],
      ['Goianira — Condomínios e Lotes no Eixo GO-070', '/explorar/imoveis-em-goianira/'],
      ['Senador Canedo — Condomínios Resort e Bairro Planejado', '/explorar/imoveis-em-senador-canedo/'],
      ['Santo Antônio de Goiás — Chácaras e Lotes de 600 a 1.770 m² (GO-462)', '/explorar/condominios-e-lotes-em-santo-antonio-de-goias/'],
      ['Aparecida de Goiânia — Condomínios e Terrenos no Eixo Sul', '/explorar/imoveis-em-aparecida-de-goiania/'],
      ['Trindade — Condomínios Fechados e Lotes (GO-060 / GO-070)', '/explorar/imoveis-em-trindade-goias/'],
      ['Abadia de Goiás — Condomínios e Terrenos no Eixo Sudoeste', '/explorar/condominios-e-lotes-em-abadia-de-goias/'],
      ['Corredor GO-020 (Goiânia, Senador Canedo e 8 min do Flamboyant)', '/explorar/condominios-eixo-go-020-goiania/'],
    ],
  },
  {
    title: 'Buscas Long-Tail & Perfis Específicos',
    links: [
      ['Lotes e terrenos à venda em Senador Canedo (comparativo)', '/explorar/lotes-a-venda-em-senador-canedo/'],
      ['Loteamento aberto sem condomínio em Senador Canedo (Porto Seguro II)', '/explorar/loteamento-aberto-em-senador-canedo/'],
      ['Condomínio fechado perto do Passeio das Águas em Goiânia', '/explorar/condominio-fechado-regiao-norte-goiania-passeio-das-aguas/'],
      ['Chácaras e lotes de 1.000 m² em condomínio fechado perto de Goiânia', '/explorar/chacaras-lotes-1000m2-condominio-fechado-perto-de-goiania/'],
      ['Condomínio fechado em Senador Canedo perto do Flamboyant', '/explorar/condominio-fechado-senador-canedo-flamboyant/'],
      ['Áreas e lotes comerciais em Senador Canedo e Goiânia', '/explorar/areas-comerciais-senador-canedo-go-020/'],
      ['Condomínio fechado em Aparecida de Goiânia', '/explorar/condominio-fechado-aparecida-de-goiania/'],
      ['Condomínio fechado em Trindade (GO)', '/explorar/condominio-fechado-trindade-goias/'],
      ['Terrenos perto da UFG em Goiânia', '/explorar/terrenos-perto-ufg-goiania/'],
      ['Condomínios fechados em Goianira (GO-070)', '/explorar/condominio-fechado-goianira/'],
      ['Parcelamento direto com a urbanizadora (sem banco)', '/explorar/financiamento-direto-lote-goiania-goianira/'],
      ['Melhores condomínios horizontais na Grande Goiânia', '/explorar/melhores-condominios-horizontais-goiania-regiao/'],
    ],
  },
];

function ContactButton({
  className = '',
  children = 'Fale com Thony',
  message = 'Olá, Thony! Vim pelo site e quero conhecer os condomínios e terrenos disponíveis em Goiânia e Região Metropolitana.',
}) {
  return (
    <a className={className} href={waLink(message, wa)} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    fn();
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const nav = [
    [`Cidades (${CIDADES_ATENDIDAS.length})`, '#busca'],
    [`Empreendimentos`, '#imoveis'],
    ['Comparativo', '#comparativo'],
    ['Terreno → casa', '#terreno-ganha-vida'],
    ['Visita imersiva', '#visita-imersiva'],
    ['Sobre', '#sobre'],
  ];

  return (
    <header className={'site-header ' + (scrolled ? 'is-scrolled' : '')}>
      <a className="brand" href="/" aria-label="Thony Oliveira Imóveis — início">
        <span className="brand-mark">
          <span>
            T<span className="mark-dot">·</span>O
          </span>
        </span>
        <span className="brand-copy">
          <b>THONY OLIVEIRA</b>
          <small>IMÓVEIS · GOIÂNIA &amp; REGIÃO METROPOLITANA</small>
        </span>
      </a>
      <nav className={'nav-links ' + (open ? 'open' : '')} aria-label="Navegação principal">
        {nav.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <ContactButton className="mobile-contact">
          Agendar visita <ArrowUpRight size={15} />
        </ContactButton>
      </nav>
      <div className="nav-actions">
        <span className="nav-city">
          <span className="online-dot" /> {CIDADES_ATENDIDAS.length} CIDADES ATENDIDAS
        </span>
        <ContactButton className="nav-cta">
          FALE COM THONY <ArrowUpRight size={15} />
        </ContactButton>
        <button
          className="menu-button"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}

const heroIndex = [
  ['01', `${CIDADES_ATENDIDAS.length} Cidades & Busca`, '#busca'],
  ['02', `Empreendimentos`, '#imoveis'],
  ['03', 'Comparativo', '#comparativo'],
  ['04', 'Terreno → casa', '#terreno-ganha-vida'],
  ['05', 'Entre na casa', '#visita-imersiva'],
  ['06', 'Dúvidas', '#duvidas'],
];

function Hero({ onQuickSelectCity }) {
  const photo = useRef(null);
  const [heroSlide, setHeroSlide] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let cancelled = false;
    let timer;
    const scheduleNext = (current, isFirst = false) => {
      const delay = isFirst ? 5600 : current === 2 ? 6200 : 5200;
      timer = setTimeout(() => {
        if (cancelled) return;
        const next = (current + 1) % 3;
        setHeroSlide(next);
        scheduleNext(next, false);
      }, delay);
    };
    scheduleNext(0, true);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const el = photo.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    let x = 0;
    let y = 0;
    const move = (e) => {
      x = (e.clientX / window.innerWidth - 0.5) * -14;
      y = (e.clientY / window.innerHeight - 0.5) * -10;
      if (!raf) {
        raf = requestAnimationFrame(() => {
          raf = 0;
          el.style.setProperty('--hx', x.toFixed(1) + 'px');
          el.style.setProperty('--hy', y.toFixed(1) + 'px');
        });
      }
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => {
      window.removeEventListener('pointermove', move);
      cancelAnimationFrame(raf);
    };
  }, []);

  const showNoronhaPhoto = heroSlide === 1;
  const activeHref = showNoronhaPhoto
    ? '/empreendimentos/portal-do-sol-noronha-senador-canedo/'
    : '/empreendimentos/condominio-pinheiros-goianira/';
  const citiesPadded = String(CIDADES_ATENDIDAS.length).padStart(2, '0');

  return (
    <section className="hero" id="inicio">
      <div className="hero-left">
        <div className="hero-grid-line" />
        <div className="hero-serial">
          <span className="tiny-circle" /> PORTFÓLIO OFICIAL · GRANDE GOIÂNIA{' '}
          <span className="serial-num">
            {citiesPadded} CIDADES
          </span>
        </div>
        <div className="hero-headline">
          <div className="hero-eyebrow-stage">
            <span className={'eyebrow hero-fade-item ' + (heroSlide === 0 ? 'is-active' : '')}>
              <Sparkles size={12} /> DESTAQUE · GOIANIRA (800 M DA GO-070)
            </span>
            <span
              className={'eyebrow hero-fade-item ' + (heroSlide === 1 ? 'is-active' : '')}
              aria-hidden={heroSlide !== 1}
            >
              <Sparkles size={12} /> NOVO · SENADOR CANEDO (8 MIN DO ALPHA MALL)
            </span>
            <span
              className={'eyebrow hero-fade-item ' + (heroSlide === 2 ? 'is-active' : '')}
              aria-hidden={heroSlide !== 2}
            >
              CONDOMÍNIOS FECHADOS E LOTEAMENTOS ABERTOS EM GOIÂNIA E REGIÃO METROPOLITANA
            </span>
          </div>

          <h1 className="hero-title-stage">
            <span
              className={
                'hero-title-slide hero-title-pinheiros ' + (heroSlide === 0 ? 'is-active' : '')
              }
            >
              <span className="hero-pinheiros-kicker">Condomínio Pinheiros</span>
              <span className="hero-pinheiros-sub">temos parcelas a partir de</span>
              <em className="hero-pinheiros-price">R$ 654,19*</em>
            </span>
            <span
              className={
                'hero-title-slide hero-title-pinheiros ' + (heroSlide === 1 ? 'is-active' : '')
              }
              aria-hidden={heroSlide !== 1}
            >
              <span className="hero-pinheiros-kicker">Portal do Sol Noronha</span>
              <span className="hero-pinheiros-sub">condomínio resort a partir de</span>
              <em className="hero-pinheiros-price">R$ 809,30*</em>
            </span>
            <span
              className={'hero-title-slide ' + (heroSlide === 2 ? 'is-active' : '')}
              aria-hidden={heroSlide !== 2}
            >
              Seu próximo
              <br />
              capítulo <em>tem</em>
              <br />
              <em>endereço.</em>
            </span>
          </h1>
          <p data-reveal="" style={{ '--d': 3 }}>
            Condomínios horizontais fechados, chácaras planejadas, loteamentos sem condomínio e
            áreas comerciais em <strong>Goiânia</strong>, <strong>Goianira</strong>,{' '}
            <strong>Senador Canedo</strong>, <strong>Santo Antônio de Goiás</strong>,{' '}
            <strong>Aparecida de Goiânia</strong>, <strong>Trindade</strong>,{' '}
            <strong>Abadia de Goiás</strong> e <strong>Eixo GO-020</strong>.
          </p>

          <div className="hero-city-strip" data-reveal="" style={{ '--d': 3.5 }}>
            <span className="hero-city-label">CIDADES:</span>
            {CIDADES_ATENDIDAS.map((c) => (
              <button
                key={c.name}
                type="button"
                className="hero-city-chip"
                onClick={() => onQuickSelectCity(c.name)}
              >
                {c.shortLabel}
              </button>
            ))}
          </div>

          <div className="hero-actions" data-reveal="" style={{ '--d': 4 }}>
            <a className="button dark-button" href={activeHref}>
              {showNoronhaPhoto ? 'VER PORTAL DO SOL NORONHA' : 'CONHECER CONDOMÍNIO PINHEIROS'}{' '}
              <ArrowUpRight size={18} />
            </a>
            <a className="text-link" href="#imoveis">
              Explorar os empreendimentos <ArrowRight size={17} />
            </a>
          </div>
          <nav className="hero-index" aria-label="Nesta página" data-reveal="" style={{ '--d': 5 }}>
            <small>NESTA PÁGINA</small>
            {heroIndex.map(([n, l, h]) => (
              <a key={h} href={h}>
                <span>{n}</span>
                {l}
              </a>
            ))}
          </nav>
        </div>
        <div className="hero-bottom-left">
          <span>THONY OLIVEIRA IMÓVEIS · {WHATSAPP_SHOWN}</span>
          <span>
            <ArrowDown size={13} /> ESCOLHA SUA CIDADE ABAIXO
          </span>
        </div>
      </div>

      <div className="hero-right" ref={photo}>
        <img
          className={'hero-door hero-door-layer ' + (!showNoronhaPhoto ? 'is-visible' : '')}
          src="/empreendimentos/condominio-pinheiros/01-portaria.webp"
          srcSet={HERO_SRCSET_PINHEIROS}
          sizes="(max-width: 960px) 100vw, 50vw"
          alt="Portaria com segurança 24h do Condomínio Horizontal Pinheiros em Goianira"
          fetchPriority="high"
          decoding="async"
        />
        <img
          className={'hero-door hero-door-layer ' + (showNoronhaPhoto ? 'is-visible' : '')}
          src="/empreendimentos/portal-do-sol-noronha/02-piscina-praia.webp"
          srcSet={HERO_SRCSET_NORONHA}
          sizes="(max-width: 960px) 100vw, 50vw"
          alt="Piscina adulto tipo praia do Portal do Sol Noronha Condomínio Resort em Senador Canedo"
          fetchPriority="low"
          decoding="async"
        />
        <div className="hero-photo-shade" />
        <div className="hero-topmark">
          {showNoronhaPhoto ? (
            <>
              ★ NOVO · SENADOR CANEDO · GO <span>8 MIN DO ALPHA MALL · 15 MIN FLAMBOYANT</span>
            </>
          ) : (
            <>
              ★ EM DESTAQUE · GOIANIRA · GO <span>800 M DA GO-070</span>
            </>
          )}
        </div>
        <a className="hero-image-caption" href={activeHref}>
          <span className="image-caption-number">
            {showNoronhaPhoto ? '02' : '01'} <i /> 02
          </span>
          <div>
            <span className="hero-loop">
              {showNoronhaPhoto
                ? 'CONDOMÍNIO RESORT · PARCELAS A PARTIR DE R$ 809,30*'
                : 'DESTAQUE · PARCELAS A PARTIR DE R$ 654,19*'}
            </span>
            <strong>
              {showNoronhaPhoto ? 'Portal do Sol Noronha.' : 'Condomínio Pinheiros.'}
            </strong>
          </div>
          <span className="square-arrow">
            <ArrowUpRight size={22} />
          </span>
        </a>
        <span className="hero-image-legal">
          PERSPECTIVA OFICIAL ·{' '}
          {showNoronhaPhoto ? 'PORTAL DO SOL NORONHA' : 'CONDOMÍNIO PINHEIROS'}
        </span>
      </div>
    </section>
  );
}

function Finder({ onApply, filters, setFilters, onInstantCity, countsByCity }) {
  const change = (k, v) => setFilters((s) => ({ ...s, [k]: v }));

  const closedCount = EMPREENDIMENTOS.filter((e) => e.modality === 'Condomínio Fechado').length;
  const openCount = EMPREENDIMENTOS.filter((e) => e.modality === 'Loteamento Aberto').length;
  const largeCount = EMPREENDIMENTOS.filter(
    (e) => e.tags.includes('Lotes Grandes') || e.tags.includes('Lotes 1000m²')
  ).length;
  const commCount = EMPREENDIMENTOS.filter((e) => e.hasCommercial).length;
  const houseCount = EMPREENDIMENTOS.filter((e) => e.hasHouseOption).length;

  const modalityTabs = [
    ['Todos', `Todos`],
    ['Condomínio Fechado', `Condomínio Fechado (${closedCount})`],
    ['Loteamento Aberto', `Loteamento Aberto (${openCount})`],
    ['Lotes Grandes', `Lotes Amplos (${largeCount})`],
    ['Comercial', `Com Área Comercial (${commCount})`],
    ['Lote + Casa', `Lote + Casa (${houseCount})`],
  ];

  return (
    <section className="finder-section" id="busca">
      <div className="finder-heading">
        <div>
          <span className="eyebrow">
            <span className="tiny-circle" /> NAVEGAÇÃO FÁCIL POR CIDADE E PERFIL
          </span>
          <Title>
            Escolha a cidade e o
            <br />
            <em>tipo de imóvel ideal.</em>
          </Title>
        </div>
        <div className="finder-intro" data-reveal="">
          <p>
            Selecione uma das <strong>{CIDADES_ATENDIDAS.length} cidades atendidas</strong> na
            Grande Goiânia ou filtre por condomínio fechado, terrenos grandes de campo (600 a 1.770
            m²), loteamento sem taxa condominial, lote + casa ou área comercial.
          </p>
          <span>01 — BUSCA CLARA E ORGANIZADA</span>
        </div>
      </div>

      {/* BARRA VISUAL DAS CIDADES ATENDIDAS (CLIQUE DIRETO) */}
      <div className="city-selector-box" data-reveal="" style={{ '--d': 0.5 }}>
        <div className="city-selector-head">
          <span>
            <MapPin size={14} /> 1. FILTRE DIRETO PELA CIDADE DESEJADA
          </span>
          <small>Clique em uma cidade para atualizar os imóveis imediatamente</small>
        </div>
        <div className="city-pills-grid" role="group" aria-label="Filtrar por cidade">
          <button
            type="button"
            className={'city-pill ' + (filters.city === 'Todas' ? 'is-active' : '')}
            onClick={() => onInstantCity('Todas')}
          >
            <b>Todas as Cidades</b>
          </button>
          {CIDADES_ATENDIDAS.map((c) => {
            const count = countsByCity[c.name] || 0;
            return (
              <button
                key={c.name}
                type="button"
                className={'city-pill ' + (filters.city === c.name ? 'is-active' : '')}
                onClick={() => onInstantCity(c.name)}
              >
                <b>{c.shortLabel}</b>
                <span className={'city-pill-badge ' + (count === 0 ? 'is-consult' : '')}>
                  {count > 0 ? 'Disponível' : 'Sob consulta'}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="search-panel" data-reveal="" style={{ '--d': 1 }}>
        <div className="finder-tabs" role="group" aria-label="Modalidade do empreendimento">
          {modalityTabs.map(([val, label]) => (
            <button
              key={val}
              type="button"
              className={filters.modality === val ? 'active' : ''}
              onClick={() => {
                const next = { ...filters, modality: val };
                setFilters(next);
                onApply(next, false);
              }}
            >
              {label}
            </button>
          ))}
        </div>
        <form
          className="finder-form"
          onSubmit={(e) => {
            e.preventDefault();
            onApply(filters, true);
          }}
        >
          <label>
            <span>CIDADE</span>
            <div className="select-wrap">
              <MapPin size={19} />
              <select value={filters.city} onChange={(e) => change('city', e.target.value)}>
                <option value="Todas">Todas as {CIDADES_ATENDIDAS.length} cidades atendidas</option>
                {CIDADES_ATENDIDAS.map((c) => {
                  const n = countsByCity[c.name] || 0;
                  return (
                    <option key={c.name} value={c.name}>
                      {c.name} {n > 0 ? '' : '(Atendimento consultivo)'}
                    </option>
                  );
                })}
              </select>
              <ChevronDown size={15} />
            </div>
          </label>
          <label>
            <span>PERFIL / OBJETIVO</span>
            <div className="select-wrap">
              <Home size={19} />
              <select value={filters.goal} onChange={(e) => change('goal', e.target.value)}>
                <option value="Qualquer">Qualquer objetivo</option>
                <option value="Moradia">Moradia para a família</option>
                <option value="Investimento">Investimento e valorização</option>
                <option value="Lote + Casa">Lote + Casa de alto padrão</option>
                <option value="Lote Comercial">Lote ou Área Comercial</option>
                <option value="Obras Avançadas">Obras avançadas / entregues</option>
                <option value="Tour 360°">Com Tour Virtual 360°</option>
              </select>
              <ChevronDown size={15} />
            </div>
          </label>
          <label>
            <span>EMPREENDIMENTO</span>
            <div className="select-wrap">
              <Building2 size={19} />
              <select value={filters.selected} onChange={(e) => change('selected', e.target.value)}>
                <option value="Todos">Todos os empreendimentos</option>
                {EMPREENDIMENTOS.map((e) => (
                  <option key={e.id} value={e.id}>
                    {e.shortName} — {e.city}
                  </option>
                ))}
              </select>
              <ChevronDown size={15} />
            </div>
          </label>
          <button className="search-submit" type="submit">
            <Search size={20} />
            <span>VER OPÇÕES</span>
            <ArrowUpRight size={18} />
          </button>
        </form>
      </div>

      <div className="popular-queries" data-reveal="" style={{ '--d': 2 }}>
        <span>ACESSO DIRETO</span>
        {EMPREENDIMENTOS.map((e) => (
          <a key={e.slug} href={`/empreendimentos/${e.slug}/`}>
            {e.shortName} · {e.city}
            <ArrowUpRight size={13} />
          </a>
        ))}
      </div>
    </section>
  );
}

function PropertyCard({ e, idx }) {
  return (
    <article className="dev-card" data-reveal="" style={{ '--d': idx % 2 }}>
      <a
        className="dev-media"
        href={`/empreendimentos/${e.slug}/`}
        aria-label={`Ver detalhes completos de ${e.name}`}
      >
        <img src={e.cover} alt={e.coverAlt} loading={idx < 2 ? 'eager' : 'lazy'} />
        <span className="dev-badge">{e.badge}</span>
        {e.tour360Url ? (
          <span className="dev-tour-pill">
            <Eye size={13} /> TOUR 360°
          </span>
        ) : e.hasHouseOption ? (
          <span className="dev-tour-pill">
            <Home size={13} /> LOTE + CASA &amp; COMERCIAL
          </span>
        ) : e.hasCommercial ? (
          <span className="dev-tour-pill">
            <Store size={13} /> RESIDENCIAL + COMERCIAL
          </span>
        ) : e.customPill ? (
          <span className="dev-tour-pill">
            <ShieldCheck size={13} /> {e.customPill}
          </span>
        ) : null}
        <span className="property-arrow">
          <ArrowUpRight size={20} />
        </span>
      </a>

      <div className="dev-content">
        <div className="property-meta">
          <span>
            <MapPin size={14} /> {e.region.toUpperCase()}
          </span>
          <span>{e.modality.toUpperCase()}</span>
        </div>

        <h3>
          <a href={`/empreendimentos/${e.slug}/`}>{e.name}</a>
        </h3>
        <p className="dev-desc">{e.shortDescription}</p>

        <div className="dev-trust-line">
          <span>Realização: {e.developers}</span>
          <span className="dev-cartorio-pill">
            <ShieldCheck size={13} /> {e.cartorioTag}
          </span>
        </div>

        {e.quickBullets && e.quickBullets.length > 0 && (
          <ul className="dev-quick-bullets">
            {e.quickBullets.map((b) => (
              <li key={b}>
                <CheckCircle2 size={14} />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="dev-specs">
          {e.metrics.slice(0, 3).map((m) => (
            <div key={m.label}>
              <span>{m.label}</span>
              <strong>{m.value}</strong>
              <small>{m.sub}</small>
            </div>
          ))}
        </div>

        <div className="dev-price-bar">
          <div>
            <small>CONDIÇÃO DE REFERÊNCIA</small>
            <strong>{e.priceHighlight}</strong>
            <span className="dev-price-detail">{e.priceDetail}</span>
          </div>
          <span className="dev-price-sub">{e.usage}</span>
        </div>

        <div className="dev-actions">
          <a className="dev-btn-primary" href={`/empreendimentos/${e.slug}/`}>
            FOTOS, MAPA E FICHA <ArrowUpRight size={16} />
          </a>
          <ContactButton className="dev-btn-wa" message={e.whatsappMessage}>
            TABELA NO WHATSAPP <ArrowUpRight size={15} />
          </ContactButton>
        </div>
      </div>
    </article>
  );
}

function Listings({ applied, onReset, onQuickCity, countsByCity }) {
  const [viewMode, setViewMode] = useState('destaques');
  const result = useMemo(
    () =>
      EMPREENDIMENTOS.filter((e) => {
        const matchModality =
          applied.modality === 'Todos'
            ? true
            : applied.modality === 'Comercial'
            ? Boolean(e.hasCommercial)
            : applied.modality === 'Lote + Casa'
            ? Boolean(e.hasHouseOption)
            : applied.modality === 'Lotes Grandes'
            ? e.tags.includes('Lotes Grandes') || e.tags.includes('Lotes 1000m²')
            : e.modality === applied.modality;
        const matchCity = applied.city === 'Todas' || e.city === applied.city;
        const matchGoal = applied.goal === 'Qualquer' || e.goals.includes(applied.goal);
        const matchSelected = applied.selected === 'Todos' || e.id === applied.selected;
        return matchModality && matchCity && matchGoal && matchSelected;
      }),
    [applied]
  );

  const groupedByCity = useMemo(() => {
    const order = ['Senador Canedo', 'Goiânia', 'Eixo GO-020', 'Goianira', 'Santo Antônio de Goiás'];
    const cityMeta = Object.fromEntries(CIDADES_ATENDIDAS.map((c) => [c.name, c]));
    const groups = [];
    for (const cityName of order) {
      const items = result.filter((e) => e.city === cityName);
      if (items.length > 0) {
        groups.push({
          city: cityName,
          meta: cityMeta[cityName] || null,
          items,
        });
      }
    }
    const remaining = result.filter((e) => !order.includes(e.city));
    if (remaining.length > 0) {
      groups.push({ city: 'Outras Regiões', meta: null, items: remaining });
    }
    return groups;
  }, [result]);

  const selectedCityObj = useMemo(
    () => CIDADES_ATENDIDAS.find((c) => c.name === applied.city) || null,
    [applied.city]
  );

  const nearbyDevs = useMemo(() => {
    if (!selectedCityObj) return [];
    const byId = Object.fromEntries(EMPREENDIMENTOS.map((e) => [e.id, e]));
    return (selectedCityObj.nearbyIds || []).map((id) => byId[id]).filter(Boolean);
  }, [selectedCityObj]);

  const hasActiveFilter =
    applied.city !== 'Todas' ||
    applied.modality !== 'Todos' ||
    applied.goal !== 'Qualquer' ||
    applied.selected !== 'Todos';

  return (
    <section className="listings-section" id="imoveis">
      <div className="section-heading">
        <div>
          <span className="eyebrow">
            <span className="tiny-circle" /> PORTFÓLIO OFICIAL EM COMERCIALIZAÇÃO
          </span>
          <Title className="listings-title">
            {applied.city !== 'Todas' ? (
              <>
                Opções para
                <br />
                <em>{applied.city}.</em>
              </>
            ) : (
              <>
                Condomínios Fechados e Loteamentos Abertos
                <br />
                <em>em Goiânia e Região Metropolitana.</em>
              </>
            )}
          </Title>
        </div>
        <div className="section-heading-right" data-reveal="">
          <p>
            Cada ficha apresenta galeria oficial, mapa de implantação ampliável, tempos reais de
            deslocamento, condições comerciais e número de matrícula no Cartório de Imóveis.
          </p>
          <div className="listings-meta-row">
            {hasActiveFilter && (
              <span className="listings-count">
                {result.length} {result.length === 1 ? 'RESULTADO NO FILTRO' : 'RESULTADOS NO FILTRO'}
              </span>
            )}
            {hasActiveFilter && (
              <button type="button" className="reset-filter-link" onClick={onReset}>
                Limpar filtros ×
              </button>
            )}
          </div>
        </div>
      </div>

      {/* BARRA RÁPIDA DE ORGANIZAÇÃO POR CIDADE + SELETOR DE VISÃO EDITORIAL */}
      <div className="listings-toolbar">
        <div className="listings-city-digest" role="navigation" aria-label="Atalho por cidade">
          <span className="listings-city-digest-label">VER POR CIDADE:</span>
          <button
            type="button"
            className={'listings-digest-chip ' + (applied.city === 'Todas' ? 'is-active' : '')}
            onClick={() => onQuickCity('Todas')}
          >
            Todas
          </button>
          {CIDADES_ATENDIDAS.map((c) => {
            const n = countsByCity[c.name] || 0;
            return (
              <button
                key={c.name}
                type="button"
                className={'listings-digest-chip ' + (applied.city === c.name ? 'is-active' : '')}
                onClick={() => onQuickCity(c.name)}
              >
                {c.shortLabel}{n > 0 ? null : <em>Consulta</em>}
              </button>
            );
          })}
        </div>

        {applied.city === 'Todas' && result.length > 3 && (
          <div className="listings-view-switch" role="group" aria-label="Modo de organização">
            <button
              type="button"
              className={viewMode === 'destaques' ? 'is-active' : ''}
              onClick={() => setViewMode('destaques')}
            >
              Vitrine Geral
            </button>
            <button
              type="button"
              className={viewMode === 'regioes' ? 'is-active' : ''}
              onClick={() => setViewMode('regioes')}
            >
              Por Cidade &amp; Eixo
            </button>
          </div>
        )}
      </div>

      {result.length === 0 ? (
        selectedCityObj &&
        applied.modality === 'Todos' &&
        applied.goal === 'Qualquer' &&
        applied.selected === 'Todos' ? (
          <div className="city-consult-wrap">
            <div className="city-consult-card">
              <div className="city-consult-left">
                <span className="eyebrow light">
                  <Sparkles size={13} /> ATENDIMENTO ATIVO EM {selectedCityObj.name.toUpperCase()}
                </span>
                <h3>
                  Condomínios fechados e terrenos selecionados em{' '}
                  <em>{selectedCityObj.name}</em>.
                </h3>
                <p className="city-consult-axis">{selectedCityObj.axis}</p>
                <p>{selectedCityObj.highlight}</p>
                <p>
                  Atendemos diretamente compradores e investidores que procuram imóveis em{' '}
                  <strong>{selectedCityObj.name}</strong> — chame o Thony no WhatsApp para receber
                  agora mesmo as opções, books digitais e tabelas vigentes para a região, ou confira
                  abaixo os condomínios dos eixos vizinhos imediatos já publicados no site.
                </p>
                <div className="city-consult-actions">
                  <ContactButton
                    className="btn-wa-solid"
                    message={`Olá, Thony! Acessei o site procurando condomínio fechado ou lote em ${selectedCityObj.name} e quero receber as opções e tabelas disponíveis.`}
                  >
                    RECEBER OPÇÕES DE {selectedCityObj.shortLabel.toUpperCase()} NO WHATSAPP{' '}
                    <ArrowUpRight size={16} />
                  </ContactButton>
                  <a className="btn-guide-light" href={`/explorar/${selectedCityObj.guideSlug}/`}>
                    LER GUIA DE {selectedCityObj.shortLabel.toUpperCase()} <ArrowUpRight size={15} />
                  </a>
                  <button type="button" className="btn-reset-ghost" onClick={onReset}>
                    Ver todos os projetos publicados
                  </button>
                </div>
              </div>
            </div>

            {nearbyDevs.length > 0 && (
              <div className="nearby-block">
                <div className="nearby-head">
                  <span className="eyebrow">
                    <span className="tiny-circle" /> EIXOS CONECTADOS JÁ PUBLICADOS NO SITE
                  </span>
                  <h3>
                    Compare também empreendimentos próximos a <em>{selectedCityObj.name}.</em>
                  </h3>
                </div>
                <div
                  className={
                    'dev-grid' +
                    (nearbyDevs.length >= 3 && nearbyDevs.length % 2 === 1 ? ' has-odd' : '')
                  }
                >
                  {nearbyDevs.map((e, idx) => (
                    <PropertyCard key={e.id} e={e} idx={idx} />
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="empty-results">
            <SlidersHorizontal size={24} />
            <h3>Nenhum empreendimento nessa combinação exata</h3>
            <p>
              Limpe os filtros para ver todos os empreendimentos publicados
              ou chame o Thony no WhatsApp para receber uma seleção sob medida nas{' '}
              {CIDADES_ATENDIDAS.length} cidades da Grande Goiânia.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
              <button className="button dark-button" onClick={onReset}>
                MOSTRAR OS EMPREENDIMENTOS <ArrowRight size={17} />
              </button>
              <ContactButton
                className="dev-btn-wa"
                message={`Olá, Thony! Procuro imóvel em ${applied.city === 'Todas' ? 'Goiânia e Região' : applied.city} (${applied.modality}) e quero ajuda personalizada.`}
              >
                PEDIR AJUDA NO WHATSAPP <ArrowUpRight size={15} />
              </ContactButton>
            </div>
          </div>
        )
      ) : viewMode === 'regioes' && applied.city === 'Todas' && groupedByCity.length > 1 ? (
        <>
          <div className="city-chapters">
            {groupedByCity.map((g, gIdx) => (
              <div className="city-chapter" key={g.city}>
                <div className="city-chapter-head">
                  <div>
                    <span className="city-chapter-num">
                      {String(gIdx + 1).padStart(2, '0')} · VETOR REGIONAL
                    </span>
                    <h3>
                      {g.city}
                    </h3>
                    {g.meta && <p>{g.meta.axis}</p>}
                  </div>
                  {g.meta && (
                    <a className="city-chapter-link" href={`/explorar/${g.meta.guideSlug}/`}>
                      Guia de {g.meta.shortLabel} <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
                <div
                  className={
                    'dev-grid' + (g.items.length >= 3 && g.items.length % 2 === 1 ? ' has-odd' : '')
                  }
                >
                  {g.items.map((e, idx) => (
                    <PropertyCard key={e.id} e={e} idx={idx} />
                  ))}
                </div>
              </div>
            ))}
          </div>

          <p className="dev-legal-note">
            <ShieldCheck size={15} />
            <span>
              *Valores e parcelas referenciais extraídos das tabelas e lâminas comerciais oficiais
              das incorporadoras (sujeitos a alteração e disponibilidade de unidade). Confirme a
              tabela vigente e o espelho de quadras diretamente pelo WhatsApp {WHATSAPP_SHOWN}.
            </span>
          </p>
        </>
      ) : (
        <>
          <div
            className={
              'dev-grid' + (result.length >= 3 && result.length % 2 === 1 ? ' has-odd' : '')
            }
          >
            {result.map((e, idx) => (
              <PropertyCard key={e.id} e={e} idx={idx} />
            ))}
          </div>

          <p className="dev-legal-note">
            <ShieldCheck size={15} />
            <span>
              *Valores e parcelas referenciais extraídos das tabelas e lâminas comerciais oficiais
              das incorporadoras (sujeitos a alteração e disponibilidade de unidade). Confirme a
              tabela vigente e o espelho de quadras diretamente pelo WhatsApp {WHATSAPP_SHOWN}.
            </span>
          </p>
        </>
      )}
    </section>
  );
}

function CompareSection() {
  return (
    <section className="compare-section" id="comparativo">
      <div className="section-heading">
        <div>
          <span className="eyebrow">
            <span className="tiny-circle" /> DECISÃO RÁPIDA E TRANSPARENTE
          </span>
          <Title>
            Compare os imóveis
            <br />
            <em>lado a lado.</em>
          </Title>
        </div>
        <div className="section-heading-right" data-reveal="">
          <p>
            Veja em uma única tabela a cidade, a modalidade, o tamanho dos lotes, o registro em
            cartório e a condição inicial de cada um dos empreendimentos.
          </p>
          <span className="listings-count">QUADRO COMPARATIVO OFICIAL</span>
        </div>
      </div>

      <div className="compare-wrap" data-reveal="">
        <table className="compare-table">
          <thead>
            <tr>
              <th>Empreendimento</th>
              <th>Cidade / Eixo</th>
              <th>Modalidade</th>
              <th>Lotes e Metragem</th>
              <th>Grande Diferencial</th>
              <th>Referência*</th>
              <th>Ação</th>
            </tr>
          </thead>
          <tbody>
            {EMPREENDIMENTOS.map((e) => (
              <tr key={e.id}>
                <td>
                  <a className="compare-name" href={`/empreendimentos/${e.slug}/`}>
                    <strong>{e.shortName}</strong>
                    <small>{e.cartorioTag}</small>
                  </a>
                </td>
                <td>
                  <b>{e.city}</b>
                  <small>{e.region.replace(`${e.city} · `, '')}</small>
                </td>
                <td>
                  <span className="compare-pill">{e.modality}</span>
                </td>
                <td>
                  <b>{e.compare.lotes}</b>
                  <small>{e.compare.metragem}</small>
                </td>
                <td>{e.compare.diferencial}</td>
                <td className="compare-price">{e.compare.condicao}</td>
                <td>
                  <a className="compare-link" href={`/empreendimentos/${e.slug}/`}>
                    Ver ficha <ArrowUpRight size={14} />
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="compare-cta-row" data-reveal="">
        <span>
          <Sparkles size={16} /> Em dúvida entre capital (Goiânia), eixo GO-020 (Senador Canedo /
          Gran Lago), GO-070 (Goianira) ou lotes de campo na GO-462 (Santo Antônio de Goiás)? Peça
          uma simulação personalizada no WhatsApp.
        </span>
        <ContactButton
          className="button dark-button"
          message={`Olá, Thony! Vi o quadro comparativo dos empreendimentos no site e quero ajuda para escolher a melhor opção dentro do meu orçamento.`}
        >
          COMPARAR COM THONY NO WHATSAPP <ArrowUpRight size={17} />
        </ContactButton>
      </div>
    </section>
  );
}

function Categories() {
  return (
    <section className="categories-section" id="bairros">
      <div className="categories-intro">
        <span className="eyebrow light">
          <span className="tiny-circle" /> COBERTURA REGIONAL · {CIDADES_ATENDIDAS.length} CIDADES
        </span>
        <Title>
          Goiânia e os vetores
          <br />
          <em>que mais valorizam.</em>
        </Title>
        <p>
          Atuamos nos eixos urbanos de maior crescimento e liquidez da Região Metropolitana de
          Goiânia — da Região Norte da capital (Passeio das Águas, GO-080 e UFG) aos corredores de
          condomínios em Senador Canedo, Goianira, Santo Antônio de Goiás, Aparecida de Goiânia,
          Trindade, Abadia de Goiás e o Eixo da GO-020.
        </p>
        <a href="/explorar/regiao-metropolitana-de-goiania/" className="inline-light">
          VER GUIA DA REGIÃO METROPOLITANA <ArrowUpRight size={17} />
        </a>
      </div>
      <div className="categories-list">
        {CIDADES_ATENDIDAS.map((c, index) => (
          <a
            key={c.name}
            href={`/explorar/${c.guideSlug}/`}
            data-reveal=""
            style={{ '--d': index + 1 }}
          >
            <span>{String(index + 1).padStart(2, '0')}</span>
            <div className="categories-city-copy">
              <strong>{c.name}</strong>
              <small>{c.axis}</small>
            </div>
            <ArrowUpRight size={22} />
          </a>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about-section" id="sobre">
      <div className="about-photo">
        <img
          loading="lazy"
          src="/empreendimentos/portal-do-sol-noronha/02-piscina-praia.webp"
          alt="Piscina adulto tipo praia do Portal do Sol Noronha Condomínio Resort em Senador Canedo"
        />
        <div className="about-photo-caption">
          ATENDIMENTO CONSULTIVO <span>{CIDADES_ATENDIDAS.length} CIDADES NA GRANDE GOIÂNIA</span>
        </div>
      </div>
      <div className="about-copy" data-reveal="">
        <span className="eyebrow">
          <span className="tiny-circle" /> SOBRE THONY OLIVEIRA IMÓVEIS
        </span>
        <Title>
          Clareza técnica.
          <br />
          <em>Decisão segura.</em>
        </Title>
        <p>
          Escolher um terreno ou condomínio horizontal vai muito além da metragem. Envolve analisar
          documentação registrada em cartório, estágio real das obras, tempo de deslocamento até o
          seu trabalho e fluxo de pagamento que caiba com tranquilidade no planejamento da família.
        </p>
        <p>
          Com a Thony Oliveira Imóveis, você compara empreendimentos reais
          em Goiânia, Goianira, Senador Canedo, Santo Antônio de Goiás e Eixo GO-020 — além de
          atendimento consultivo em Aparecida de Goiânia, Trindade e Abadia de Goiás — recebe o Book
          Digital e a tabela vigente direto no WhatsApp e faz visita presencial acompanhada.
        </p>
        <ul className="about-pillars">
          <li>
            <CheckCircle2 size={16} /> Empreendimentos com decreto
            municipal e matrícula CRI verificável
          </li>
          <li>
            <CheckCircle2 size={16} /> Envio imediato de espelho de quadras, book digital e simulação
          </li>
          <li>
            <CheckCircle2 size={16} /> Visita guiada em Goiânia e em toda a Região Metropolitana
          </li>
        </ul>
        <ContactButton className="button dark-button">
          CONVERSAR COM THONY NO WHATSAPP <ArrowUpRight size={18} />
        </ContactButton>
        <div className="about-footer">
          <span>
            GOIÂNIA · GOIANIRA · SENADOR CANEDO · STO. ANTÔNIO · APARECIDA · TRINDADE · ABADIA ·
            GO-020
          </span>
          <Compass size={22} />
        </div>
      </div>
    </section>
  );
}

function KeywordDirectory() {
  return (
    <section className="keyword-section" id="explorar">
      <div className="keyword-intro">
        <span className="eyebrow">
          <span className="tiny-circle" /> GUIAS REGIONAIS E EMPREENDIMENTOS
        </span>
        <Title>
          Encontre por cidade
          <br />
          <em>ou perfil de lote.</em>
        </Title>
        <p>
          Acesse diretamente a ficha completa de cada um dos
          empreendimentos ou consulte nossos guias locais de valorização na Grande Goiânia.
        </p>
      </div>
      <div className="keyword-columns">
        {keywordGroups.map((g) => (
          <div className="keyword-group" key={g.title} data-reveal="">
            <h3>{g.title}</h3>
            {g.links.map(([title, href]) => (
              <a key={href} href={href}>
                {title}
                <ArrowUpRight size={15} />
              </a>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

function FAQ() {
  const faqs = [
    [
      'Quais cidades da Grande Goiânia a Thony Oliveira Imóveis atende?',
      'Atendemos diretamente Goiânia (Região Norte, Passeio das Águas, GO-080 e UFG), Goianira (eixo duplicado GO-070), Senador Canedo (Av. Progresso e Região da GO-020), Santo Antônio de Goiás (eixo GO-462), Eixo da GO-020 (8 min do Shopping Flamboyant), Aparecida de Goiânia, Trindade e Abadia de Goiás.',
    ],
    [
      'Quais condomínios possuem terrenos grandes de 600 m² a mais de 1.000 m²?',
      'No eixo verde da GO-462 em Santo Antônio de Goiás (a 12–18 min da UFG), temos condomínios fechados especializados em lotes amplos: Aldeia Santo Antônio — Residencial dos Ipês (Tropical Urbanismo, lotes de 600 a 1.770 m²), Fazenda Terra Vermelha (Grupo Orla + legado Orlando Morais e Gloria Pires, lotes de 1.000 a 1.472 m²) e Gran Reserva Itália (Rizzo Urbanismo, lotes de 900 a 1.334 m²).',
    ],
    [
      'Quais opções existem dentro de Goiânia e em Senador Canedo / Eixo GO-020?',
      'Em Goiânia Capital temos o Villagio Vêneto (ao lado do Passeio das Águas), o Villagio Siena (GO-080, com piscina coberta aquecida) e o loteamento aberto Parque Universitário (colado à UFG). Já em Senador Canedo e no Eixo GO-020 contamos com o Portal do Sol Noronha Condomínio Resort (com opção Lote + Casa e Áreas Comerciais), o La Vie D’Or (arq. Luis Capote + Tour 360°), o Residencial Porto Seguro II (bairro planejado sem taxa de condomínio da Castel Urbanismo, com lotes de 250 e 252 m², Complexo Esportivo e câmeras 24h SSP) e o Gran Lago (+40 itens de lazer, Mall Comercial e Tour 360°).',
    ],
    [
      `Os empreendimentos anunciados têm documentação e matrícula registrada em cartório?`,
      `Sim. Todas as fichas exibem abertamente a incorporadora e o registro oficial no Cartório de Registro de Imóveis competente (2º CRI de Goiânia, CRI de Senador Canedo, CRI de Goianira e CRI de Santo Antônio de Goiás, entre outros).`,
    ],
    [
      'É possível visitar em 360° ou financiar direto com a urbanizadora sem banco?',
      `Sim! Três condomínios contam com Tour Virtual 360° interativo direto no site (Gran Lago, La Vie D’Or e Terraví Ipês), e todos os empreendimentos oferecem financiamento próprio direto com a urbanizadora/incorporadora em até 240 a 360 meses, sem burocracia bancária.`,
    ],
  ];

  return (
    <section className="faq-section" id="duvidas">
      <div>
        <span className="eyebrow">
          <span className="tiny-circle" /> VOCÊ PERGUNTA, A GENTE EXPLICA
        </span>
        <Title>
          Dúvidas que
          <br />
          <em>abrem portas.</em>
        </Title>
      </div>
      <div className="faq-list">
        {faqs.map(([q, a], i) => (
          <details key={q} data-reveal="" style={{ '--d': i }}>
            <summary>
              <span>{String(i + 1).padStart(2, '0')}</span>
              <b>{q}</b>
              <span className="faq-plus">+</span>
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contato" className="footer">
      <div className="footer-top">
        <span className="eyebrow light">
          <span className="tiny-circle" /> CADA NOVA HISTÓRIA COMEÇA COM UM OLÁ
        </span>
        <Title>
          Vamos encontrar
          <br />
          <em>o seu terreno?</em>
        </Title>
        <ContactButton className="footer-cta">
          AGENDAR VISITA PELO WHATSAPP <ArrowUpRight size={24} />
        </ContactButton>
      </div>

      <div className="footer-mid">
        <a className="footer-brand" href="/">
          <strong>
            THONY
            <br />
            OLIVEIRA.
          </strong>
          <span>IMÓVEIS · GOIÂNIA &amp; REGIÃO METROPOLITANA</span>
        </a>
        <div>
          <span>EMPREENDIMENTOS</span>
          {EMPREENDIMENTOS.map((e) => (
            <a key={e.slug} href={`/empreendimentos/${e.slug}/`}>
              {e.shortName} ({e.city})
            </a>
          ))}
        </div>
        <div>
          <span>CIDADES ATENDIDAS ({CIDADES_ATENDIDAS.length})</span>
          {CIDADES_ATENDIDAS.map((c) => (
            <a key={c.name} href={`/explorar/${c.guideSlug}/`}>
              {c.name}
            </a>
          ))}
        </div>
        <div>
          <span>ATENDIMENTO &amp; LEGAL</span>
          <p>Av. Nossa Senhora das Graças, Qd 11 Lt 25 · Res. Monte Pascoal 2, Goiânia – GO</p>
          <ContactButton>WhatsApp {WHATSAPP_SHOWN} ↗</ContactButton>
          <a href="/?popup=1#receber-imoveis">Receber Imóveis por E-mail</a>
          <a href="/privacidade/">Política de Privacidade (LGPD)</a>
          <a href="/termos/">Termos de Uso</a>
          <a href="/cookies/">Política de Cookies</a>
          <a href="/descadastrar/">Cancelar Inscrição (E-mail)</a>
          {creci && <p>CRECI {creci}</p>}
        </div>
      </div>

      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} THONY OLIVEIRA IMÓVEIS · GOIÂNIA, GOIANIRA, SENADOR CANEDO,
          STO. ANTÔNIO, APARECIDA, TRINDADE, ABADIA E GO-020
        </span>
        <span>
          <a href="/privacidade/" style={{ color: 'inherit', marginRight: 14 }}>
            PRIVACIDADE
          </a>
          <a href="/termos/" style={{ color: 'inherit', marginRight: 14 }}>
            TERMOS
          </a>
          <a href="/cookies/" style={{ color: 'inherit', marginRight: 14 }}>
            COOKIES
          </a>
          <a href="/descadastrar/" style={{ color: 'inherit' }}>
            DESCADASTRAR
          </a>
        </span>
        <a href="#inicio">VOLTAR AO INÍCIO ↑</a>
      </div>
    </footer>
  );
}

export default function App() {
  const initial = { modality: 'Todos', city: 'Todas', goal: 'Qualquer', selected: 'Todos' };
  const [filters, setFilters] = useState(initial);
  const [applied, setApplied] = useState(initial);

  const countsByCity = useMemo(() => {
    const map = {};
    for (const c of CIDADES_ATENDIDAS) map[c.name] = 0;
    for (const e of EMPREENDIMENTOS) map[e.city] = (map[e.city] || 0) + 1;
    return map;
  }, []);

  const apply = (nextFilters = filters, shouldScroll = true) => {
    setApplied({ ...nextFilters });
    if (shouldScroll) {
      document.getElementById('imoveis')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleInstantCity = (cityName, scrollToListings = false) => {
    const next = { ...filters, city: cityName, selected: 'Todos' };
    setFilters(next);
    setApplied(next);
    if (scrollToListings) {
      document.getElementById('imoveis')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const reset = () => {
    setFilters(initial);
    setApplied(initial);
    document.getElementById('imoveis')?.scrollIntoView({ behavior: 'smooth' });
  };

  useReveal();
  const current = useCurrentSection();

  useEffect(() => {
    const hash = window.location.hash;
    if (hash && hash.length > 1) {
      requestAnimationFrame(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'auto' });
      });
    }
  }, []);

  return (
    <>
      <ScrollProgress />
      <Header />
      <SectionRail current={current} />
      <main>
        <Hero onQuickSelectCity={(cityName) => handleInstantCity(cityName, true)} />
        <Finder
          onApply={apply}
          filters={filters}
          setFilters={setFilters}
          onInstantCity={(cityName) => handleInstantCity(cityName, true)}
          countsByCity={countsByCity}
        />
        <Listings
          applied={applied}
          onReset={reset}
          onQuickCity={(cityName) => handleInstantCity(cityName, false)}
          countsByCity={countsByCity}
        />
        <CompareSection />
        <Teaser
          tone="light"
          img="/experience/build/stills/b0-960.webp"
          kicker="EXPERIÊNCIA INTERATIVA · DO TERRENO À CASA"
          text="Role a página e veja um terreno virar uma casa de dois andares."
          href="#terreno-ganha-vida"
        />
        <HouseBuild />
        <Teaser
          tone="dark"
          img="/experience/tour/stills/t0-960.webp"
          kicker="EXPERIÊNCIA INTERATIVA · VISITA IMERSIVA"
          text="Atravesse a porta, caminhe por cada cômodo e saia pelo jardim."
          href="#visita-imersiva"
        />
        <HouseTour />
        <Categories />
        <About />
        <KeywordDirectory />
        <FAQ />
      </main>
      <Footer />
      <LeadPopup />
      <WhatsAppFloat
        current={current}
        href={waLink(
          `Olá, Thony! Vim pelo site e quero conhecer os condomínios e terrenos disponíveis em Goiânia e Região Metropolitana.`,
          wa
        )}
        number={WHATSAPP_SHOWN}
      />
    </>
  );
}
