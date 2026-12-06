// Catálogo real de empreendimentos e cidades atendidas — fonte única para a Home (React),
// Pop-up de captura, páginas estáticas (SEO/GEO) e cadência de 20 e-mails (Resend + Brevo).
//
// REGRA FIXA DO POP-UP ("IMÓVEL NOVO EM DESTAQUE"):
// Sempre que um novo empreendimento for adicionado ao array EMPREENDIMENTOS:
// 1) Defina `addedAt` com a data ISO atual (ex.: '2026-12-02T12:00:00Z') e/ou `featuredInPopup: true`.
// 2) A função `getPopupFeaturedEmpreendimento()` seleciona automaticamente o imóvel mais recente
//    (ou o que estiver marcado com `featuredInPopup: true`) como destaque principal do Pop-up
//    (com vídeo curto em loop e fallback automático para a foto de capa).

export const WHATSAPP_DEFAULT = '5562985292886';
export const WHATSAPP_SHOWN = '(62) 98529-2886';
export const EMAIL_API_BASE = 'https://thony-oliveira-email.andrealmeidashop.workers.dev';

// As 8 cidades estratégicas atendidas pela Thony Oliveira Imóveis na Grande Goiânia / RMG
export const CIDADES_ATENDIDAS = [
  {
    name: 'Goiânia',
    shortLabel: 'Goiânia',
    axis: 'Capital · Região Norte (Passeio das Águas, GO-080 & UFG)',
    guideSlug: 'imoveis-em-goiania',
    coords: { lat: -16.6038, lng: -49.2665 },
    highlight:
      'Condomínios horizontais de alto padrão da linha Villagio (ao lado do Passeio das Águas e na GO-080) e loteamento aberto residencial/comercial colado ao Campus Samambaia da UFG.',
    nearbyIds: ['villagio-siena', 'villagio-veneto', 'parque-universitario'],
  },
  {
    name: 'Goianira',
    shortLabel: 'Goianira',
    axis: 'Eixo Duplicado GO-070 · Saída Noroeste',
    guideSlug: 'imoveis-em-goianira',
    coords: { lat: -16.4961, lng: -49.4264 },
    highlight:
      'Corredor de maior crescimento da RMG (+36,2% MTE): condomínios fechados com lago privativo ou clube completo e loteamento aberto com asfalto pronto a 15–19 min do Portal Shopping.',
    nearbyIds: ['condominio-pinheiros', 'terravi-ipes', 'flora-nogueira'],
  },
  {
    name: 'Senador Canedo',
    shortLabel: 'Senador Canedo',
    axis: 'Av. Progresso, Região GO-020 & Eixo GO-403 / Boa Vista',
    guideSlug: 'imoveis-em-senador-canedo',
    coords: { lat: -16.7083, lng: -49.0917 },
    highlight:
      'Três opções complementares registradas no CRI de Senador Canedo: condomínios resort de alto padrão na Av. Progresso e Região da GO-020 (Portal do Sol Noronha e La Vie D’Or) e bairro planejado sem taxa de condomínio na GO-403 / Boa Vista (Residencial Porto Seguro II, com Complexo Esportivo e monitoramento 24h pela SSP).',
    nearbyIds: ['portal-do-sol-noronha', 'porto-seguro-ii', 'la-vie-dor', 'gran-lago'],
  },
  {
    name: 'Santo Antônio de Goiás',
    shortLabel: 'Santo Antônio de Goiás',
    axis: 'Eixo Norte · GO-462 (Em Duplicação), Embrapa & 12–18 min UFG',
    guideSlug: 'condominios-e-lotes-em-santo-antonio-de-goias',
    coords: { lat: -16.4839, lng: -49.3106 },
    highlight:
      'Novo cinturão verde de alto padrão ao norte de Goiânia (GO-462): condomínios fechados de terrenos amplos (600 a 1.770 m²), lagos e fazenda histórica a 12–18 min da UFG e 20–25 min do Passeio das Águas.',
    nearbyIds: ['aldeia-santo-antonio', 'terra-vermelha', 'gran-reserva-italia'],
  },
  {
    name: 'Aparecida de Goiânia',
    shortLabel: 'Aparecida de Goiânia',
    axis: 'Eixo Sul · BR-153, GO-020, GO-040 & Polos Empresariais',
    guideSlug: 'imoveis-em-aparecida-de-goiania',
    coords: { lat: -16.8198, lng: -49.2469 },
    highlight:
      '2º maior PIB da Grande Goiânia, integrada diretamente ao corredor de condomínios da GO-020 Sul / Av. Padre Pelágio, Setor Sul, Jardim Goiás, Flamboyant e Anel Viário.',
    nearbyIds: ['gran-lago', 'portal-do-sol-noronha', 'la-vie-dor'],
  },
  {
    name: 'Trindade',
    shortLabel: 'Trindade',
    axis: 'Eixo Oeste · Rodovia dos Romeiros (GO-060) & Conexão GO-070',
    guideSlug: 'imoveis-em-trindade-goias',
    coords: { lat: -16.6494, lng: -49.4889 },
    highlight:
      'Vetor oeste consolidado da Região Metropolitana, com alta procura por condomínios fechados familiares, terrenos amplos e rápido acesso ao HUGOL, Portal Shopping e eixo GO-070.',
    nearbyIds: ['condominio-pinheiros', 'terravi-ipes', 'flora-nogueira'],
  },
  {
    name: 'Abadia de Goiás',
    shortLabel: 'Abadia de Goiás',
    axis: 'Eixo Sudoeste · GO-040, BR-060 & Anel Viário',
    guideSlug: 'condominios-e-lotes-em-abadia-de-goias',
    coords: { lat: -16.7572, lng: -49.4383 },
    highlight:
      'Um dos municípios que mais crescem proporcionalmente no Brasil (Censo IBGE), conectado à saída sudoeste de Goiânia, Shopping Plaza D’Oro, Garavelo e Anel Viário.',
    nearbyIds: ['gran-lago', 'condominio-pinheiros', 'flora-nogueira'],
  },
  {
    name: 'Eixo GO-020',
    shortLabel: 'Eixo GO-020',
    axis: 'Corredor Nobre GO-020 · Referência Shopping Flamboyant',
    guideSlug: 'condominios-eixo-go-020-goiania',
    coords: { lat: -16.8325, lng: -49.1562 },
    highlight:
      'Expansão sul do eixo de alto padrão da GO-020 (região de valorização histórica de +93% no m²), abrigando condomínios horizontais com lago, mall comercial e +40 itens de lazer.',
    nearbyIds: ['gran-lago', 'portal-do-sol-noronha', 'la-vie-dor'],
  },
];

export const EMPREENDIMENTOS = [
  {
    id: 'condominio-pinheiros',
    slug: 'condominio-pinheiros-goianira',
    addedAt: '2026-11-21T23:35:00Z',
    featuredInPopup: true,
    emailLoopGif: '/email/loop-pinheiros.gif',
    popupVideo: '/email/popup-loop.mp4',
    popupHook:
      'Em destaque a 800 m da GO-070: apenas 109 lotes de 287 a 486 m², lago privativo de +5 mil m² para pesca e parcelas a partir de R$ 654,19*.',
    name: 'Condomínio Horizontal Pinheiros',
    shortName: 'Condomínio Pinheiros',
    badge: '★ EM DESTAQUE · APENAS 109 LOTES · COM LAGO',
    modality: 'Condomínio Fechado',
    usage: 'Residencial · Acesso Controlado',
    hasCommercial: false,
    hasHouseOption: false,
    cartorioTag: 'CRI Goianira · Matrícula R-5 45.383',
    city: 'Goianira',
    region: 'Goianira · 800 m da GO-070',
    regionFilter: 'Goianira · Eixo GO-070',
    locationLine: 'Rua Adoniram Barbosa, Goianira – GO · A 800 m da GO-070',
    developers: 'MAC Empreendimentos e +VGV Brasil',
    tagline: 'Naturalmente exclusivo: apenas 109 lotes e lago de pesca com mais de 5 mil m².',
    shortDescription:
      'Condomínio fechado intimista em Goianira com apenas 109 terrenos de 287 a 486 m², lago de +5 mil m², fire place, piscina e parcelas a partir de R$ 654,19*.',
    quickBullets: [
      'Apenas 109 lotes amplos (287 a 486 m²)',
      'Lago natural de +5 mil m² com 2 chalés de pesca',
      '800 m da GO-070 · 16 min do HUGOL',
    ],
    summary: [
      'O Condomínio Horizontal Pinheiros é um empreendimento da MAC Empreendimentos (47 anos de história) com gestão comercial da +VGV Brasil, localizado a apenas 800 metros da GO-070, em Goianira, ao lado do consolidado Rosa de Leiria.',
      'Com apenas 109 terrenos de 287 m² a 486 m² em uma gleba de quase 90 mil m², oferece a exclusividade rara de um condomínio boutique, abraçado por quase 30 mil m² somados de área verde/APP e um lago natural de mais de 5 mil m² para pesca e contemplação.',
      'São 19 itens de lazer e convivência pensados para toda a família — de piscina, academia, salão de festas e quadra de areia a fire place, deck do lago, chalés de pesca, casa de bonecas e pet place — com parcelas a partir de R$ 654,19*, um dos melhores custos-benefício entre os condomínios fechados da Região Metropolitana de Goiânia.',
    ],
    priceHighlight: 'Parcelas a partir de R$ 654,19*',
    priceDetail: 'Terrenos de 287 a 486 m² · Entrada facilitada + financiamento direto',
    priceLegal:
      '*Parcelas referenciais a partir de R$ 654,19 conforme tabela comercial vigente MAC Empreendimentos / +VGV Brasil. Valores sujeitos à disponibilidade de unidade.',
    metrics: [
      { label: 'EXCLUSIVIDADE', value: '109 lotes', sub: 'condomínio de baixa densidade' },
      { label: 'METRAGEM', value: '287–486 m²', sub: 'entrega prevista mai/2029' },
      { label: 'LAGO PRIVATIVO', value: '+5 mil m²', sub: 'com deck e 2 chalés de pesca' },
      { label: 'CONDIÇÃO', value: 'R$ 654,19*', sub: 'parcelas a partir · 19 itens de lazer' },
    ],
    compare: {
      perfil: 'Exclusividade máxima, silêncio e vida à beira do lago',
      lotes: 'Apenas 109 lotes',
      metragem: '287 a 486 m²',
      diferencial: 'Lago de +5 mil m² para pesca + 19 itens de lazer',
      condicao: 'Parcelas a partir de R$ 654,19*',
    },
    tags: ['Em Destaque', 'Condomínio Fechado', 'Exclusivo', 'Lago de Pesca', 'Moradia'],
    goals: ['Moradia', 'Investimento'],
    cover: '/empreendimentos/condominio-pinheiros/01-portaria.webp',
    coverAlt:
      'Portaria contemporânea com segurança 24h do Condomínio Horizontal Pinheiros em Goianira',
    implantationImage: '/empreendimentos/condominio-pinheiros/08-implantacao.webp',
    implantationNote:
      'Implantação oficial dos 109 lotes em 6 quadras, destacando o lago de +5 mil m² ao oeste e o clube de lazer no eixo central.',
    tour360Url: null,
    gallery: [
      {
        src: '/empreendimentos/condominio-pinheiros/01-portaria.webp',
        title: 'Portaria com segurança 24h',
        caption: 'Chegada imponente em pedra natural, controle de acesso e paisagismo tropical.',
      },
      {
        src: '/empreendimentos/condominio-pinheiros/02-lago-pista.webp',
        title: 'Lago de +5 mil m² e pista de caminhada',
        caption: 'Deck sobre a água e caminhada matinal em meio aos pássaros e árvores.',
      },
      {
        src: '/empreendimentos/condominio-pinheiros/03-piscina.webp',
        title: 'Piscina com deck e lazer',
        caption: 'Deck amadeirado, espreguiçadeiras, playground e quadra de areia integrados.',
      },
      {
        src: '/empreendimentos/condominio-pinheiros/04-fireplace.webp',
        title: 'Fire Place ao pôr do sol',
        caption: 'Espaço acolhedor à beira do lago para relaxar ao final do dia.',
      },
      {
        src: '/empreendimentos/condominio-pinheiros/05-complexo-lazer.webp',
        title: 'Vista aérea do clube central',
        caption: 'Salão de festas, academia, piscina, campo society e quadra de areia.',
      },
      {
        src: '/empreendimentos/condominio-pinheiros/06-chale-pesca.webp',
        title: 'Chalé de pesca à beira do lago',
        caption: 'Dois chalés exclusivos voltados para pesca esportiva e contemplação.',
      },
      {
        src: '/empreendimentos/condominio-pinheiros/07-drone-regiao.webp',
        title: 'Foto real de drone em Goianira',
        caption: 'Entorno consolidado a 800 m da GO-070 e 1 min do Open Mall Rosa de Leiria.',
      },
    ],
    amenities: [
      'Portaria com segurança e controle de acesso 24h',
      'Lago com mais de 5 mil m² + Deck do Lago',
      '2 Chalés de Pesca à beira d’água',
      'Fire Place e Pergolado contemplativo',
      'Piscina com deck de madeira',
      'Salão de Festas e 2 Espaços Gourmet',
      'Academia equipada e Pista de Caminhada',
      'Campo de Futebol Society e Quadra de Areia',
      'Casa de Bonecas, Brinquedoteca e Playground',
      'Pet Place cercado',
      'Quase 30 mil m² de áreas verdes e APP preservada',
    ],
    distances: [
      { time: '1 min', place: 'Open Mall Rosa de Leiria' },
      { time: '3 min', place: 'Restaurante Flor da Roça' },
      { time: '4 min', place: 'Max Atacadão' },
      { time: '10 min', place: 'Centro de Goianira' },
      { time: '16 min', place: 'HUGOL e Costa Atacadão' },
      { time: '19 min', place: 'Portal Shopping' },
      { time: '30 min', place: 'Passeio das Águas Shopping' },
      { time: '800 m', place: 'Rodovia GO-070' },
    ],
    legal: {
      incorporadoras:
        'MAC Empreendimentos (SPE Loteamento Residencial Pinheiros Ltda) · Gestão +VGV Brasil',
      registro:
        'Decretos Municipais nº 122/2025 e 148/2025 (Goianira-GO) · Registro R-5 da matrícula nº 45.383 no CRI de Goianira.',
      entrega: 'Prazo contratual de entrega das obras: até 13/05/2029.',
      address: 'Rua Adoniram Barbosa, Goianira – GO · CEP 75.368-203',
      disclaimer:
        'Imagens e perspectivas artísticas ilustrativas. Mobiliário e vegetação adulta são referenciais. Consulte memorial descritivo e tabela comercial vigente.',
    },
    whatsappMessage:
      'Olá, Thony! Quero receber a tabela do Condomínio Horizontal Pinheiros (parcelas a partir de R$ 654,19*) e agendar uma visita.',
    bookWhatsappMessage:
      'Olá, Thony! Pode me enviar o Book Digital completo e a tabela com parcelas a partir de R$ 654,19* do Condomínio Pinheiros?',
    seoTitle: 'Condomínio Horizontal Pinheiros Goianira | Parcelas a partir de R$ 654,19*',
    seoDescription:
      'Condomínio fechado Pinheiros em Goianira (800 m da GO-070): parcelas a partir de R$ 654,19*, apenas 109 terrenos de 287 a 486 m², lago de +5 mil m², piscina, fire place e 19 itens de lazer.',
    faqs: [
      [
        'Quantos lotes existem no Condomínio Pinheiros e qual o valor das parcelas?',
        'São apenas 109 lotes residenciais de 287 m² a 486 m², com parcelas referenciais a partir de R$ 654,19* e parcelamento direto com a incorporadora.',
      ],
      [
        'O Condomínio Pinheiros é registrado em cartório?',
        'Sim. Aprovado pelos Decretos Municipais nº 122/2025 e 148/2025 da Prefeitura de Goianira e registrado sob o R-5 da matrícula 45.383 do CRI de Goianira, com previsão de entrega das obras até 13/05/2029.',
      ],
      [
        'O lago do condomínio permite pesca?',
        'Sim! O lago tem mais de 5 mil m² e conta com deck de contemplação e 2 chalés de pesca, além de fire place e pista de caminhada no entorno.',
      ],
    ],
  },

  {
    id: 'portal-do-sol-noronha',
    slug: 'portal-do-sol-noronha-senador-canedo',
    addedAt: '2026-12-02T12:00:00Z',
    featuredInPopup: true,
    emailLoopGif: '/email/loop-noronha.gif',
    popupVideo: '/email/popup-loop.mp4',
    popupHook:
      'Novo no portfólio em Senador Canedo (8 min do Alpha Mall e 15 min do Flamboyant): condomínio resort com piscina praia, 6 quadras de areia, lotes de 250 a 600 m² e parcelas a partir de R$ 809,30*.',
    name: 'Portal do Sol Noronha — Condomínio Resort',
    shortName: 'Portal do Sol Noronha',
    badge: '★ NOVO · CONDOMÍNIO RESORT · SENADOR CANEDO',
    modality: 'Condomínio Fechado',
    usage: 'Residencial Resort · Lote + Casa · Área Comercial',
    hasCommercial: true,
    hasHouseOption: true,
    cartorioTag: 'CRI Senador Canedo · Matrícula R-4 57.849',
    city: 'Senador Canedo',
    region: 'Senador Canedo · 8 min do Alpha Mall',
    regionFilter: 'Senador Canedo · Av. Progresso / GO-020',
    locationLine:
      'Av. Progresso (Região dos Condomínios Horizontais), Senador Canedo – GO · 8 min do Alpha Mall e 15 min do Flamboyant',
    developers: 'Rizzo Urbanismo e Trinus.Co',
    tagline:
      'Condomínio resort a 15 minutos do Flamboyant: piscina tipo praia, 3 ilhas de lazer e o maior complexo de quadras de areia do Centro-Oeste.',
    shortDescription:
      'Condomínio fechado resort em Senador Canedo com lotes de 250 a 600 m², piscina praia, 6 quadras de areia, opção Lote + Casa, áreas comerciais na Av. Progresso e parcelas a partir de R$ 809,30*.',
    quickBullets: [
      'Lotes de 250 a 600 m² + opção Lote + Casa (5 plantas)',
      'Piscina tipo praia, Casa Baco e 6 quadras de areia',
      '8 min do Alpha Mall · 15 min do Shopping Flamboyant',
    ],
    summary: [
      'Assinado pela parceria entre Rizzo Urbanismo e Trinus.Co — com projeto urbanístico em formato de borboleta por Maísa Calaça e arquitetura/paisagismo das áreas comuns por José Natal — o Portal do Sol Noronha inaugura a linha Condomínios Resort na região mais valorizada de Senador Canedo, na Avenida Progresso, a apenas 5 minutos do Centro de Senador Canedo, 8 minutos do Alpha Mall e 15 minutos do Shopping Flamboyant (eixo GO-020 e futura ligação pela Av. dos Vinhedos).',
      'Distribuído em 29 quadras (798 lotes residenciais de 250 m² a 600 m²) e cercado por 39.877,63 m² de áreas verdes e comuns integradas ao cerrado nativo, o projeto traz 3 ilhas de lazer surpreendentes: piscina adulto tipo praia com gazebos, piscina infantil com banho de chuva, o maior complexo de quadras de areia em condomínios do Centro-Oeste (6 quadras), campo de futebol, Espaço Resenha, Espaço Food Park, Casa Baco, fogo de chão, orquidário, praça sensorial, portaria 24h com coworking e grab and go, além de 9 pontos de recarga para veículos elétricos.',
      'Além dos lotes residenciais (1ª e 2ª etapas com obras avançadas), oferece duas frentes exclusivas: a modalidade opcional Lote + Casa de Alto Padrão (5 projetos de 125 m² a 190 m² com 3 ou 4 suítes e piscina aquecida) e Áreas Comerciais externas na Av. Progresso de 2.000 m² a 15.000 m² ideais para supermercados, escolas, street mall, clínicas e academias.',
    ],
    priceHighlight: 'Parcelas a partir de R$ 809,30*',
    priceDetail:
      'Lotes de 250 a 600 m² · Entrada facilitada em até 10x sem juros* ou 8% de desconto à vista',
    priceLegal:
      '*Ref. Tabela de Vendas Outubro/2026 (Qd. 28, Lote 09, 251,36 m²: plano SACOC 240 parcelas mensais de R$ 809,30 + 20 balões semestrais, ou R$ 1.040,75 sem balão, juros 6,167% a.a. + IPCA anual; m² a partir de R$ 1.002,17). Condição promocional de entrada sujeita à vigência e disponibilidade.',
    metrics: [
      { label: 'LOTES RESIDENCIAIS', value: '250–600 m²', sub: '798 lotes em 29 quadras' },
      { label: 'LAZER RESORT', value: '3 Ilhas', sub: 'piscina praia + 6 quadras de areia' },
      { label: 'LOCALIZAÇÃO NOBRE', value: '8 min', sub: 'Alpha Mall · 15 min Flamboyant' },
      { label: 'CONDIÇÃO', value: 'R$ 809,30*', sub: 'parcelas a partir · Tabela Out/26' },
    ],
    compare: {
      perfil: 'Condomínio resort próximo ao Alpha Mall / Flamboyant (+ Lote & Casa / Comercial)',
      lotes: '798 lotes (29 quadras)',
      metragem: '250 a 600 m² (+ áreas com. 2 a 15 mil m²)',
      diferencial: 'Piscina praia, 6 quadras de areia, Casa Baco e 15 min do Flamboyant',
      condicao: 'Parcelas a partir de R$ 809,30*',
    },
    tags: [
      'Condomínio Fechado',
      'Condomínio Resort',
      'Senador Canedo',
      'Lote + Casa',
      'Lote Comercial',
      'Obras Avançadas',
    ],
    goals: ['Moradia', 'Investimento', 'Obras Avançadas', 'Lote Comercial', 'Lote + Casa'],
    cover: '/empreendimentos/portal-do-sol-noronha/01-portaria.webp',
    coverAlt:
      'Portaria 24h com coworking e controle de acesso do Portal do Sol Noronha Condomínio Resort em Senador Canedo',
    implantationImage: '/empreendimentos/portal-do-sol-noronha/10-implantacao.webp',
    implantationNote:
      'Implantação oficial em formato de borboleta (Arq. Maísa Calaça): 29 quadras, 798 lotes de 250 a 600 m², 3 ilhas de lazer descentralizadas, 39,8 mil m² de verde e frente comercial na Av. Progresso.',
    tour360Url: null,
    gallery: [
      {
        src: '/empreendimentos/portal-do-sol-noronha/01-portaria.webp',
        title: 'Portaria 24h com Coworking e Grab & Go',
        caption: 'Arquitetura contemporânea de linhas retas na Av. Progresso, em Senador Canedo.',
      },
      {
        src: '/empreendimentos/portal-do-sol-noronha/02-piscina-praia.webp',
        title: 'Piscina adulto tipo praia com gazebos',
        caption: 'Inspiração nos destinos paradisíacos com borda suave de areia e bangalôs.',
      },
      {
        src: '/empreendimentos/portal-do-sol-noronha/03-quadras-areia.webp',
        title: '6 Quadras de Areia — maior complexo do Centro-Oeste',
        caption: 'Estrutura profissional para beach tennis, futevôlei e vôlei de praia integrada ao Espaço Resenha.',
      },
      {
        src: '/empreendimentos/portal-do-sol-noronha/04-banho-de-chuva.webp',
        title: 'Piscina infantil com Banho de Chuva',
        caption: 'Parque aquático infantil seguro, integrado ao platô lúdico e playground interativo.',
      },
      {
        src: '/empreendimentos/portal-do-sol-noronha/05-salao-festas.webp',
        title: 'Salão de Festas panorâmico',
        caption: 'Forro amadeirado e esquadrias piso-teto abertas para os jardins do condomínio.',
      },
      {
        src: '/empreendimentos/portal-do-sol-noronha/06-casa-baco.webp',
        title: 'Casa Baco e Espaço Gourmet',
        caption: 'Ambiente sofisticado na ilha de relaxamento para vinhos, jantares e confraternizações.',
      },
      {
        src: '/empreendimentos/portal-do-sol-noronha/07-fogo-de-chao.webp',
        title: 'Praça Fogo de Chão ao entardecer',
        caption: 'Arquibancada rebaixada junto ao orquidário, praça sensorial e trilha do bosque.',
      },
      {
        src: '/empreendimentos/portal-do-sol-noronha/08-academia.webp',
        title: 'Academia com vista para o verde',
        caption: 'Espaço fitness envidraçado somado a trilha ecológica, horta e iluminação 100% LED.',
      },
      {
        src: '/empreendimentos/portal-do-sol-noronha/09-areas-comerciais-av-progresso.webp',
        title: 'Áreas Comerciais na Av. Progresso (2.000 a 15.000 m²)',
        caption: 'Glebas comerciais externas na região dos condomínios, a 8 min do Alpha Mall e 5 min do Centro.',
      },
    ],
    amenities: [
      'Portaria 24h com controle de acesso, Coworking e espaço Grab & Go',
      '3 Ilhas de Lazer distribuídas estrategicamente para valorizar todas as quadras',
      'Piscina adulto tipo praia com gazebos + Piscina infantil com Banho de Chuva',
      'Maior complexo de quadras de areia em condomínios do Centro-Oeste (6 quadras)',
      'Campo de futebol, Quadra poliesportiva, Quiosque churrasqueira e Espaço Resenha',
      'Salão de Festas, Espaço Gourmet, 2 Praças de Eventos ao ar livre e Espaço Food Park',
      'Casa Baco, Fogo de Chão, Orquidário, Praça Sensorial, Espaço Zen e Espaço Ecumênico',
      'Academia panorâmica, Playground Interativo, Platô Lúdico, Horta e Trilha no Bosque',
      '9 pontos de recarga para veículos elétricos + 39.877 m² de áreas verdes/comuns',
      'Opção independente Lote + Casa (5 modelos de 125 a 190 m², 3 ou 4 suítes)',
      'Áreas Comerciais externas na Av. Progresso (2.000 a 15.000 m² para street mall, escolas e mercados)',
    ],
    distances: [
      { time: '5 min', place: 'Centro de Senador Canedo' },
      { time: '8 min', place: 'Alpha Mall (Alphaville / GO-020)' },
      { time: '12 min', place: 'Centro Cultural Oscar Niemeyer' },
      { time: '15 min', place: 'Shopping Flamboyant e Jardim Goiás' },
      { time: 'Frente', place: 'Avenida Progresso (Região dos Condomínios)' },
      { time: 'Novo acesso', place: 'Av. dos Vinhedos e Viaduto GO-020' },
      { time: 'Conexão', place: 'Rodovias GO-020, GO-536 e GO-403' },
      { time: '20 min', place: 'Setor Marista / Bueno (Goiânia)' },
    ],
    legal: {
      incorporadoras:
        'Rizzo Urbanismo (Leonardo Rizzo Participações Imobiliárias Ltda — CJ 2863) e Trinus.Co · Vendedora: Jardim Canedo IV Empreendimento Imobiliário Ltda (CNPJ 33.828.303/0001-56).',
      registro:
        'Aprovado pelo Decreto Municipal nº 1.740/2023 (24/08/2023 — Prefeitura de Senador Canedo/GO) · Registrado sob R-4 da Matrícula nº 57.849 (21/02/2024) no CRI de Senador Canedo – GO.',
      entrega:
        'Obras em ritmo acelerado (muro, portaria e drenagem avançados; previsão contratual 1ª etapa dez/2026 e condições vigentes para 2ª etapa).',
      address:
        'Avenida Progresso, Reserva Jardim Canedo — Condomínio A, Senador Canedo – GO · CEP 75.250-150',
      disclaimer:
        'Perspectivas artísticas ilustrativas (áreas comuns entregues conforme memorial descritivo). A modalidade Lote + Casa é contratada de forma opcional e independente junto à construtora parceira.',
    },
    whatsappMessage:
      'Olá, Thony! Vi o Portal do Sol Noronha Condomínio Resort (Senador Canedo) no site e quero receber a tabela atualizada (parcelas a partir de R$ 809,30*) e agendar visita.',
    bookWhatsappMessage:
      'Olá, Thony! Pode me enviar o Book Digital de 45 páginas, o mapa de quadras livres e as opções de Lote, Lote + Casa e Áreas Comerciais do Portal do Sol Noronha?',
    seoTitle:
      'Portal do Sol Noronha Senador Canedo | Condomínio Resort a 15 min do Flamboyant',
    seoDescription:
      'Condomínio fechado Portal do Sol Noronha em Senador Canedo (Av. Progresso / eixo GO-020, 8 min do Alpha Mall e 15 min do Flamboyant): lotes de 250 a 600 m², piscina praia, 6 quadras de areia, opção Lote + Casa, áreas comerciais e parcelas a partir de R$ 809,30*.',
    faqs: [
      [
        'Onde fica o Portal do Sol Noronha e qual a distância até Goiânia e o Shopping Flamboyant?',
        'Fica na Avenida Progresso, na região nobre dos condomínios horizontais de Senador Canedo (Reserva Jardim Canedo), a apenas 5 minutos do Centro de Senador Canedo, 8 minutos do Alpha Mall e cerca de 15 minutos do Shopping Flamboyant e Jardim Goiás pelo eixo da GO-020 e Av. dos Vinhedos.',
      ],
      [
        'Quais são as metragens e condições de pagamento do Portal do Sol Noronha?',
        'Os lotes residenciais vão de 250 m² a 600 m² (798 unidades em 29 quadras). Na Tabela Outubro/2026 há unidades com parcelas referenciais a partir de R$ 809,30* no plano com balões semestrais (ou R$ 1.040,75* sem balão), desconto de 8% à vista, Plano Investidor em 24x e campanhas com entrada facilitada em até 10x sem juros.',
      ],
      [
        'Como funciona a opção Lote + Casa e as Áreas Comerciais na Av. Progresso?',
        'Você pode adquirir apenas o lote residencial, contratar opcionalmente o pacote Lote + Casa de alto padrão (5 plantas assinadas de 125 m² a 190 m²: Leblon, Copacabana, Maragogi, Jericoacoara e Paraty, com 3 ou 4 suítes e piscina aquecida) ou investir nas Áreas Comerciais externas de 2.000 m² a 15.000 m² na Av. Progresso.',
      ],
      [
        'O Portal do Sol Noronha possui decreto e matrícula registrada em cartório?',
        'Sim. Projeto aprovado pelo Decreto Municipal nº 1.740/2023 da Prefeitura de Senador Canedo e devidamente registrado sob o R-4 da Matrícula nº 57.849 no Cartório de Registro de Imóveis de Senador Canedo – GO, com realização da Rizzo Urbanismo e Trinus.Co.',
      ],
    ],
  },

  {
    id: 'porto-seguro-ii',
    slug: 'residencial-porto-seguro-ii-senador-canedo',
    addedAt: '2026-12-06T16:00:00Z',
    featuredInPopup: true,
    emailLoopGif: '/empreendimentos/porto-seguro-ii/01-complexo-esportivo-aereo.webp',
    popupVideo: null,
    popupHook:
      'Novo no portfólio em Senador Canedo (Castel Urbanismo): terrenos a partir de 250 m² (10×25 m) e 252 m² (12×21 m) sem taxa de condomínio, com Complexo Esportivo pronto, ciclovia e monitoramento 24h pela SSP.',
    name: 'Residencial Porto Seguro II',
    shortName: 'Porto Seguro II',
    badge: '★ NOVO · BAIRRO PLANEJADO · SENADOR CANEDO',
    modality: 'Loteamento Aberto',
    usage: 'Bairro Planejado · Sem Taxa de Condomínio',
    customPill: 'COMPLEXO ESPORTIVO + CÂMERAS 24H',
    hasCommercial: false,
    hasHouseOption: false,
    cartorioTag: 'CRI Senador Canedo · Registro R-63.441',
    city: 'Senador Canedo',
    region: 'Senador Canedo · 4 min do Sesi Senai',
    regionFilter: 'Senador Canedo · Eixo GO-403 / Boa Vista',
    locationLine:
      'Acesso pela GO-403 e Rotatória das Mãos Postas (Av. Terezinha Gonçalves), Senador Canedo – GO · 4 min do Sesi Senai e 6 min do Costa Atacadão',
    developers: 'Castel Urbanismo (Grupo Castel — +40 anos)',
    tagline:
      'A nova etapa de um dos bairros planejados mais procurados de Senador Canedo: lotes de 250 e 252 m², Complexo Esportivo entregue e monitoramento 24h pela SSP.',
    shortDescription:
      'Bairro planejado aberto da Castel Urbanismo em Senador Canedo com terrenos a partir de 250 m² (10×25 m) e 252 m² (12×21 m), Complexo Esportivo exclusivo da associação de moradores, ciclovia em avenida duplicada e câmeras 24h integradas à Secretaria de Segurança Pública.',
    quickBullets: [
      'Terrenos de 250 m² (10×25 m) e 252 m² (12×21 m de frente ampla)',
      'Complexo Esportivo pronto (Society, Areia, Academia e Vestiários)',
      'Monitoramento 24h SSP · 4 min Sesi Senai e 6 min Costa Atacadão',
    ],
    summary: [
      'Assinado pela Castel Urbanismo — braço urbanístico do Grupo Castel, referência com mais de 40 anos de atuação, mais de 10 mil unidades lançadas e R$ 1,5 bilhão em VGV realizado —, o Residencial Porto Seguro II chega como a nova etapa de um dos bairros planejados de maior sucesso e valorização em Senador Canedo.',
      'Com acesso rápido pela Rodovia GO-403 e pela Rotatória das Mãos Postas (R. MC 1 / Av. Terezinha Gonçalves), coloca sua família perto de tudo no dia a dia: a 4 minutos do novo Complexo Sesi Senai, 5 minutos da UPA 24h, 6 minutos do Costa Atacadão, 7 minutos do Parque Ambiental Boa Vista e 10 minutos do Centro de Senador Canedo, da Faculdade IFG (Campus Senador Canedo) e do Novo Complexo de Saúde Salutis.',
      'Mesmo sendo um loteamento aberto (sem taxa obrigatória de condomínio fechado), entrega diferenciais raros de segurança e lazer já implantados: monitoramento 24 horas por câmeras nas avenidas pela Secretaria de Segurança Pública (doadas pela Castel Urbanismo), avenida duplicada com ciclovia central, pista de caminhada e o Complexo Esportivo de acesso exclusivo dos moradores do Residencial Porto Seguro I e II integrantes da associação (com campo society, quadra poliesportiva de areia, vestiários, academia ao ar livre e playground). Projeto aprovado pelo Decreto nº 2.359 e registrado sob o nº R-63.441 (Livro 02) no CRI de Senador Canedo.',
    ],
    priceHighlight: 'Lotes a partir de 250 m² · Consulte tabela*',
    priceDetail:
      'Opções 250 m² (10×25 m) e 252 m² (12×21 m) · Condições especiais de lançamento Castel',
    priceLegal:
      '*Condições especiais de lançamento e parcelamento direto com a Castel Urbanismo (Grupo Castel). Consulte pelo WhatsApp o espelho atualizado das Etapas 1, 2 e 3 e a simulação personalizada de entrada e parcelas.',
    metrics: [
      { label: 'METRAGENS', value: '250 e 252 m²', sub: '10×25 m ou 12×21 m (frente 12 m)' },
      { label: 'SEGURANÇA PÚBLICA', value: 'Câmeras 24h', sub: 'monitoramento nas avenidas pela SSP' },
      { label: 'LAZER ENTREGUE', value: 'Clube Assoc.', sub: 'society, quadra de areia e ciclovia' },
      { label: 'TRADIÇÃO CASTEL', value: '+40 anos', sub: 'Registro R-63.441 · CRI Sen. Canedo' },
    ],
    compare: {
      perfil: 'Bairro planejado sem condomínio em Senador Canedo com Complexo Esportivo e câmeras 24h',
      lotes: 'Masterplan 3 etapas',
      metragem: '250 m² (10×25) e 252 m² (12×21)',
      diferencial: 'Complexo Esportivo da associação + Monitoramento 24h SSP + Ciclovia',
      condicao: 'Lotes 250 m²+ · Consulte tabela*',
    },
    tags: [
      'Loteamento Aberto',
      'Senador Canedo',
      'Obras Avançadas',
      'Parcela Acessível',
      'Investimento',
      'Moradia',
    ],
    goals: ['Moradia', 'Investimento', 'Obras Avançadas'],
    cover: '/empreendimentos/porto-seguro-ii/01-complexo-esportivo-aereo.webp',
    coverAlt:
      'Vista aérea real do Complexo Esportivo e avenida duplicada com ciclovia do Residencial Porto Seguro II em Senador Canedo',
    implantationImage: '/empreendimentos/porto-seguro-ii/08-implantacao.webp',
    implantationNote:
      'Mapa oficial de implantação do Residencial Porto Seguro II (1ª, 2ª e 3ª Etapas), destacando o Complexo Esportivo, a ciclovia central na Av. Terezinha Gonçalves, os pontos de câmeras 24h e as áreas verdes junto ao Córrego Estivado.',
    tour360Url: null,
    gallery: [
      {
        src: '/empreendimentos/porto-seguro-ii/01-complexo-esportivo-aereo.webp',
        title: 'Foto aérea real do Complexo Esportivo e avenida',
        caption: 'Estrutura já implantada com campo society, quadra de areia, vestiários, academia e ciclovia.',
      },
      {
        src: '/empreendimentos/porto-seguro-ii/02-fotomontagem-aerea.webp',
        title: 'Masterplan aéreo integrado ao Porto Seguro I',
        caption: 'Continuação de um dos bairros planejados mais procurados de Senador Canedo, cercado de verde.',
      },
      {
        src: '/empreendimentos/porto-seguro-ii/03-drone-regiao-senador-canedo.webp',
        title: 'Conexão rápida pela GO-403 e Rotatória das Mãos Postas',
        caption: 'Vista aérea real destacando o Morro do Cristo, o Costa Atacadão (6 min) e o acesso ao bairro.',
      },
      {
        src: '/empreendimentos/porto-seguro-ii/04-avenida-ciclovia.webp',
        title: 'Avenida duplicada pavimentada com ciclovia central',
        caption: 'Mobilidade ativa, iluminação pública e pista de caminhada entregues para a rotina da família.',
      },
      {
        src: '/empreendimentos/porto-seguro-ii/05-campo-society.webp',
        title: 'Campo Society iluminado no Complexo Esportivo',
        caption: 'Acesso exclusivo para moradores do Residencial Porto Seguro I e II associados.',
      },
      {
        src: '/empreendimentos/porto-seguro-ii/06-quadra-areia.webp',
        title: 'Quadra Poliesportiva de Areia cercada e iluminada',
        caption: 'Espaço completo para futevôlei, beach tennis e vôlei de praia ao lado dos vestiários.',
      },
      {
        src: '/empreendimentos/porto-seguro-ii/07-academia-ar-livre.webp',
        title: 'Academia ao ar livre, vestiários e praça de convivência',
        caption: 'Equipamentos de ginástica, playground infantil e apoio completo para todas as idades.',
      },
    ],
    amenities: [
      'Monitoramento 24 horas por câmeras nas avenidas pela Secretaria de Segurança Pública (SSP)',
      'Complexo Esportivo exclusivo dos moradores do Porto Seguro I e II (integrantes da associação)',
      'Campo de Futebol Society gramado, cercado e com iluminação em refletores',
      'Quadra Poliesportiva de Areia cercada e iluminada',
      'Vestiários estruturados de apoio no Complexo Esportivo',
      'Academia ao ar livre equipada e Playground infantil',
      'Ciclovia central em avenida duplicada + Pista de caminhada',
      'Duas opções inteligentes de terreno: 250 m² (10×25 m) e 252 m² (12×21 m de frente ampla)',
      'Infraestrutura completa de bairro planejado sem taxa de condomínio fechado',
    ],
    distances: [
      { time: '4 min', place: 'Novo Complexo Sesi Senai (Senador Canedo)' },
      { time: '5 min', place: 'UPA 24h de Senador Canedo' },
      { time: '6 min', place: 'Costa Atacadão e Rotatória das Mãos Postas (GO-403)' },
      { time: '7 min', place: 'Parque Ambiental Boa Vista' },
      { time: '10 min', place: 'Centro de Senador Canedo' },
      { time: '10 min', place: 'Faculdade IFG — Campus Senador Canedo' },
      { time: '10 min', place: 'Novo Complexo de Saúde Salutis' },
      { time: 'Acesso direto', place: 'Rodovia GO-403 (ligação rápida a Goiânia)' },
    ],
    legal: {
      incorporadoras:
        'Castel Urbanismo · Castel Imobiliária (Grupo Castel — +40 anos de atuação, +10 mil unidades lançadas e R$ 1,5 bilhão em VGV realizado).',
      registro:
        'Loteamento aberto devidamente aprovado pelo Decreto Municipal nº 2.359 (Prefeitura de Senador Canedo – GO) e registrado sob o nº R-63.441, Livro 02, do Cartório de Registro de Imóveis de Senador Canedo.',
      entrega:
        'Complexo Esportivo, avenida principal, ciclovia e câmeras já implantados; consulte disponibilidade e estágio das Etapas 1, 2 e 3.',
      address:
        'Avenida Terezinha Gonçalves / Av. Antônio Monteiro Mascarenhas (acesso via R. MC 1 e Rotatória das Mãos Postas / GO-403), Senador Canedo – GO',
      disclaimer:
        'Fotos reais das estruturas implantadas e fotomontagens ilustrativas de implantação. O acesso ao Complexo Esportivo é exclusivo dos moradores do Residencial Porto Seguro I e II integrantes da associação dos moradores.',
    },
    whatsappMessage:
      'Olá, Thony! Vi o Residencial Porto Seguro II (Senador Canedo · Castel Urbanismo) no site e quero receber a tabela de lançamento, os lotes de 250 e 252 m² disponíveis e agendar visita.',
    bookWhatsappMessage:
      'Olá, Thony! Pode me enviar o Book Digital completo (19 páginas), o mapa das Etapas 1, 2 e 3 e a tabela atualizada do Residencial Porto Seguro II em Senador Canedo?',
    seoTitle:
      'Residencial Porto Seguro II Senador Canedo | Lotes 250 e 252 m²',
    seoDescription:
      'Residencial Porto Seguro II em Senador Canedo (Castel Urbanismo, R-63.441): lotes de 250 e 252 m² sem condomínio, Complexo Esportivo e câmeras 24h SSP.',
    faqs: [
      [
        'Onde fica o Residencial Porto Seguro II em Senador Canedo e quais as distâncias?',
        'Fica na continuação do Residencial Porto Seguro I, com acesso rápido pela Rodovia GO-403 e Rotatória das Mãos Postas (R. MC 1 / Av. Terezinha Gonçalves), em Senador Canedo – GO: a 4 minutos do novo Complexo Sesi Senai, 5 minutos da UPA 24h, 6 minutos do Costa Atacadão, 7 minutos do Parque Ambiental Boa Vista e 10 minutos do Centro, IFG Campus Senador Canedo e Complexo de Saúde Salutis.',
      ],
      [
        'Qual a diferença entre os lotes de 250 m² e 252 m² no Porto Seguro II?',
        'O empreendimento oferece duas metragens estratégicas: o lote de 250 m² (10 × 25 m), medida tradicional prática para qualquer projeto residencial, e o lote de 252 m² (12 × 21 m), que entrega 12 metros de frente — ideal para valorizar a fachada, construir garagem lado a lado confortável e ampliar a iluminação natural.',
      ],
      [
        'O Porto Seguro II é condomínio fechado ou loteamento aberto? Como funciona o Complexo Esportivo?',
        'É um loteamento aberto planejado (sem taxa obrigatória de condomínio fechado), mas com dois diferenciais exclusivos: monitoramento 24h por câmeras nas avenidas pela Secretaria de Segurança Pública (SSP) e o Complexo Esportivo (campo society, quadra de areia, vestiários, academia ao ar livre e playground) de acesso exclusivo dos moradores do Residencial Porto Seguro I e II que fazem parte da associação dos moradores.',
      ],
      [
        'O Residencial Porto Seguro II tem aprovação na Prefeitura e registro em cartório?',
        'Sim. É realizado pela Castel Urbanismo (Grupo Castel, mais de 40 anos de mercado e mais de 10 mil unidades lançadas), aprovado pelo Decreto Municipal nº 2.359 e registrado sob o nº R-63.441, Livro 02, do Cartório de Registro de Imóveis de Senador Canedo – GO.',
      ],
      [
        'Como consultar o preço, entrada e valor das parcelas do Porto Seguro II?',
        'O Porto Seguro II conta com condições especiais de lançamento e parcelamento direto com a Castel Urbanismo, sem burocracia bancária. Chame Thony Oliveira no WhatsApp (62) 98529-2886 para receber a tabela vigente e simular entrada e parcelas no lote de 250 m² ou 252 m².',
      ],
    ],
  },

  {
    id: 'gran-lago',
    slug: 'condominio-gran-lago-go-020',
    addedAt: '2026-12-02T11:30:00Z',
    featuredInPopup: false,
    emailLoopGif: '/empreendimentos/gran-lago/01-portaria.webp',
    popupVideo: '/email/popup-loop.mp4',
    popupHook:
      'Na região mais valorizada de Goiânia, no Eixo da GO-020, a 8 min do Oscar Niemeyer: terrenos a partir de 300 m² e parcelas a partir de R$ 785,73*. O Gran Lago é referência deste segmento. Fale com o Thony ainda hoje.',
    name: 'Gran Lago Condomínio Horizontal',
    shortName: 'Gran Lago',
    badge: '★ NOVO · EIXO GO-020 · +40 ITENS + TOUR 360°',
    modality: 'Condomínio Fechado',
    usage: 'Residencial + Mall Comercial',
    hasCommercial: true,
    hasHouseOption: false,
    cartorioTag: 'Matrícula R-5 27.286',
    city: 'Eixo GO-020',
    cityIn: 'no Eixo da GO-020',
    locality: 'Região Metropolitana de Goiânia',
    region: 'Eixo GO-020 · 8 min do Flamboyant',
    regionFilter: 'Eixo GO-020',
    locationLine:
      'Av. Padre Pelágio · No Eixo da GO-020, a 8 min do Centro Cultural Oscar Niemeyer e do Shopping Flamboyant',
    developers: 'Urbanizamos Incorporadora',
    tagline:
      'Mais de 40 experiências de lazer com lago, paisagismo biofílico, Mall Comercial e Tour 360° no eixo da GO-020.',
    shortDescription:
      'Na região mais valorizada de Goiânia, no Eixo da GO-020, o Gran Lago é referência em condomínio horizontal fechado: a 8 min do Oscar Niemeyer e do Shopping Flamboyant, com 480 lotes residenciais (301 a 562 m²), lago, Casa na Árvore, Wine & Beer Lounge, Mall Comercial, Tour 360° e parcelas a partir de R$ 785,73*.',
    quickBullets: [
      '480 lotes (301 a 562 m²) + Mall Comercial na entrada',
      '+40 itens de lazer: lago, Casa na Árvore, Wine & Beer Lounge',
      'Tour Virtual 360° · Parcelas a partir de R$ 785,73*',
    ],
    summary: [
      'Inserido no corredor de expansão da GO-020 — eixo que registrou valorização média de aproximadamente 93% nos condomínios horizontais entre 2019 e 2024 — o Gran Lago Condomínio Horizontal, realizado pela Urbanizamos Incorporadora, une lago contemplativo, paisagismo biofílico e Mall Comercial na entrada.',
      'Em uma gleba de 286.229 m² com alamedas amplas (como a Alameda Serra Gaúcha com canteiro central arborizado), reúne 483 unidades (480 lotes residenciais de 301 m² a 562 m² e Mall Comercial integrado à portaria com reconhecimento facial) e mais de 40 equipamentos de lazer, esporte e contemplação.',
      'Entre os diferenciais estão o Lago contemplativo, Casa na Árvore, área de Camping, Wine Lounge, Beer Lounge, 3 BBQ Lounges, Espaço Gourmet, Piscina e Academia, Health Care, Pump Track, Bike Station, quadras de Beach Tennis, Tênis, Poliesportiva, Campo Society, Praça de Eventos com palco e carregador para carro elétrico — com parcelas iniciais a partir de R$ 785,73* na Tabela Gradiente Nov/2026.',
    ],
    priceHighlight: 'Parcelas a partir de R$ 785,73*',
    priceDetail:
      'Lotes de 301 a 562 m² · Tabela Dez/2026 (Gradiente 300x, Price ou Plano Construtor)',
    priceLegal:
      '*Ref. Tabela de Preço Gran Lago — valor atualizado em 03/12/2026: parcelas a partir de R$ 785,73. Planos Gradiente, Price e Plano Construtor; entrada, lote e prazo conforme simulação enviada pelo Thony. Sujeito à vigência e disponibilidade.',
    metrics: [
      { label: 'TOTAL DE LOTES', value: '480 res.', sub: '301 a 562 m² + Mall Comercial' },
      { label: 'LAZER BIOFÍLICO', value: '+40 itens', sub: 'lago, wine lounge e casa na árvore' },
      { label: 'EXPERIÊNCIA', value: 'Tour 360°', sub: 'visita virtual oficial do condomínio' },
      { label: 'CONDIÇÃO', value: 'R$ 785,73*', sub: 'parcelas a partir · Tabela Dez/26' },
    ],
    compare: {
      perfil: 'Lago, +40 itens biofílicos, Mall Comercial e menor parcela em condomínio do eixo GO-020',
      lotes: '480 lotes res. + Mall',
      metragem: '301 a 562 m²',
      diferencial: 'Lago, Casa na Árvore, Wine/Beer Lounge, Pump Track e Tour 360°',
      condicao: 'Parcelas a partir de R$ 785,73*',
    },
    tags: ['Condomínio Fechado', 'Tour 360°', 'Eixo GO-020', 'Lote Comercial', 'Lago', 'Parcela Acessível'],
    goals: ['Moradia', 'Investimento', 'Tour 360°', 'Lote Comercial'],
    cover: '/empreendimentos/gran-lago/01-portaria.webp',
    coverAlt:
      'Portaria monumental em brises amadeirados do Gran Lago Condomínio Horizontal no eixo da GO-020',
    implantationImage: '/empreendimentos/gran-lago/09-implantacao.webp',
    implantationNote:
      'Mapa oficial (bolotário) do Gran Lago com 18 quadras residenciais, Mall Comercial junto à portaria e 42 pontos numerados de lazer até o complexo do lago ao norte.',
    tour360Url: 'https://condominiogranlago.com.br/tour360/index.htm',
    gallery: [
      {
        src: '/empreendimentos/gran-lago/01-portaria.webp',
        title: 'Portaria com reconhecimento facial e biometria',
        caption: 'Pórtico escultural com monitoramento por câmeras.',
      },
      {
        src: '/empreendimentos/gran-lago/02-lago.webp',
        title: 'Lago contemplativo e paisagismo biofílico',
        caption: 'Paisagismo biofílico integrando espelho d’água, decks, Wine Lounge e natureza.',
      },
      {
        src: '/empreendimentos/gran-lago/03-piscina-academia.webp',
        title: 'Complexo de Piscina, Academia e Health Care',
        caption: 'Lazer de clube voltado para o verde para saúde e bem-estar diário.',
      },
      {
        src: '/empreendimentos/gran-lago/04-aerea.webp',
        title: 'Vista aérea geral (286 mil m²)',
        caption: 'Alamedas duplas arborizadas conectando todas as quadras às praças temáticas.',
      },
      {
        src: '/empreendimentos/gran-lago/05-mall-comercial.webp',
        title: 'Mall Comercial integrado à entrada',
        caption: 'Conveniência diária na porta de casa sem comprometer a privacidade interna.',
      },
      {
        src: '/empreendimentos/gran-lago/06-espaco-gourmet.webp',
        title: 'Espaço Gourmet, Wine Lounge e Beer Lounge',
        caption: 'Ambientes gastronômicos exclusivos somados a 3 estações de BBQ Lounge.',
      },
      {
        src: '/empreendimentos/gran-lago/07-casa-na-arvore.webp',
        title: 'Casa na Árvore e área de Camping',
        caption: 'Infância livre em contato real com as árvores, Play Aventura e Praça dos Aromas.',
      },
      {
        src: '/empreendimentos/gran-lago/08-esportes.webp',
        title: 'Complexo esportivo completo + Pump Track',
        caption: 'Quadras de tênis, beach tennis, campo society, poliesportiva e pista de pump track.',
      },
    ],
    amenities: [
      'Portaria com controle de acesso facial/biométrico e Mall Comercial integrado',
      'Lago contemplativo com decks, Camping e Casa na Árvore',
      'Wine Lounge, Beer Lounge, Espaço Gourmet e 3 BBQ Lounges',
      'Piscina adulto e infantil, Academia equipada e espaço Health Care',
      'Quadras de Beach Tennis, Quadra de Tênis, Campo Society e Poliesportiva',
      'Pump Track, Bike Station, calibrador de pneus e Estar de Slackline',
      'Praça de Eventos com palco, Praça de Ativações e Chafariz iluminado',
      'Praça dos Aromas, Alimentador de pássaros, Estar Leitura e Contemplação',
      'Pet Square, Estar Pet, Play Aventura e múltiplos Playgrounds',
      'Carregador para carro elétrico + Paisagismo Biofílico',
    ],
    distances: [
      { time: 'Eixo nobre', place: 'Corredor de expansão da GO-020' },
      { time: '8 min', place: 'Shopping Flamboyant (BR-153, região sul de Goiânia)' },
      { time: '8 min', place: 'Centro Cultural Oscar Niemeyer' },
      { time: 'Conexão rápida', place: 'Senador Canedo e Aparecida de Goiânia' },
      { time: 'Acesso direto', place: 'Polo Alphaville / Jardim Goiás' },
    ],
    legal: {
      incorporadoras:
        'Urbanizamos Incorporadora.',
      registro:
        'Registrado sob o R-5 da Matrícula nº 27.286 no Cartório de Registro de Imóveis competente.',
      entrega: 'Consulte cronograma atualizado de obras e condições dos planos Gradiente, Price e Construtor.',
      address: 'Avenida Padre Pelágio, Eixo da GO-020 – GO (8 min do Shopping Flamboyant e do Centro Cultural Oscar Niemeyer)',
      disclaimer:
        'Perspectivas artísticas ilustrativas. Equipamentos de lazer e paisagismo entregues conforme Memorial Descritivo registrado.',
    },
    whatsappMessage:
      'Olá, Thony! Vi o Gran Lago Condomínio Horizontal (GO-020, parcelas a partir de R$ 785,73*) no site e quero receber a tabela atualizada e agendar visita.',
    bookWhatsappMessage:
      'Olá, Thony! Pode me enviar o Memorial, o mapa de lotes disponíveis e as tabelas Gradiente / Plano Construtor do Gran Lago?',
    seoTitle:
      'Gran Lago Condomínio Horizontal GO-020 | +40 Itens de Lazer e Parcelas R$ 785*',
    seoDescription:
      'Condomínio fechado Gran Lago no eixo da GO-020 (Av. Padre Pelágio, a 8 min do Oscar Niemeyer e do Shopping Flamboyant): 480 lotes de 301 a 562 m², lago, Mall Comercial, +40 itens de lazer, Tour 360° e parcelas a partir de R$ 785,73*.',
    faqs: [
      [
        'Onde fica o Condomínio Gran Lago e qual é o registro em cartório?',
        'Fica na Avenida Padre Pelágio, no Eixo da GO-020, vetor de condomínios horizontais da Grande Goiânia, a 8 minutos do Centro Cultural Oscar Niemeyer e do Shopping Flamboyant (o maior de Goiás, na BR-153). É realizado pela Urbanizamos Incorporadora e registrado sob o R-5 da matrícula nº 27.286.',
      ],
      [
        'Como funcionam as parcelas a partir de R$ 785,73* no Gran Lago?',
        'Pela tabela atualizada em dezembro de 2026, as parcelas começam em R$ 785,73*. Há planos Gradiente, Price e Plano Construtor; o Thony envia pelo WhatsApp a simulação com entrada, prazo e o lote escolhido.',
      ],
      [
        'O Gran Lago possui Tour Virtual 360° e área comercial?',
        'Sim! Você pode explorar o Tour Virtual 360° oficial diretamente nesta página e conhecer o Mall Comercial posicionado junto à portaria, além dos mais de 40 itens de lazer.',
      ],
    ],
  },

  {
    id: 'villagio-siena',
    slug: 'condominio-villagio-siena-goiania',
    addedAt: '2026-12-02T11:15:00Z',
    featuredInPopup: false,
    emailLoopGif: '/empreendimentos/villagio-siena/01-portaria.webp',
    popupVideo: '/email/popup-loop.mp4',
    popupHook:
      'Lançamento BrDU na Região Norte de Goiânia (GO-080): piscina coberta aquecida com raias semiolímpicas, 2 portarias faciais e lotes de 277 a 653 m².',
    name: 'Condomínio Villagio Siena',
    shortName: 'Villagio Siena',
    badge: '★ NOVO · GOIÂNIA CAPITAL · PISCINA COBERTA AQUECIDA',
    modality: 'Condomínio Fechado',
    usage: 'Residencial Alto Padrão · 2 Portarias',
    hasCommercial: false,
    hasHouseOption: false,
    cartorioTag: '2º CRI Goiânia · Matrícula R-13 53.156',
    city: 'Goiânia',
    region: 'Goiânia · Região Norte (GO-080)',
    regionFilter: 'Goiânia · Região dos Villagios',
    locationLine: 'Rodovia GO-080 (Região dos Villagios — Fazenda Planície), Goiânia – GO',
    developers: 'BrDU Urbanismo',
    tagline:
      'Dentro de Goiânia, às margens do novo Parque dos Villagios: piscina coberta semiolímpica aquecida, 2 portarias e 27 itens de lazer.',
    shortDescription:
      'Condomínio fechado da BrDU Urbanismo na Região Norte de Goiânia com 487 terrenos de 277 a 653 m², piscina coberta aquecida, academia Fit4, 2 quadras de tênis em saibro e parcelas a partir de R$ 823,68*.',
    quickBullets: [
      '487 lotes em Goiânia (277,61 a 653,31 m² · 16 quadras)',
      'Piscina coberta aquecida semiolímpica + Academia Fit4',
      '2 Portarias (Sole & Cielo), Feirinha 610 m² e 2,2 km de ciclofaixa',
    ],
    summary: [
      'Desenvolvido pela BrDU Urbanismo (+15 anos e +8 milhões de m² urbanizados em 9 estados) com assinaturas de Luiz Fernando Teixeira, Renato Cunha, Sérgio Matia, Grupo Quatro e paisagismo de Yara Hasegawa, o Villagio Siena nasce às margens do novo Parque da Região dos Villagios, no eixo da GO-080 na Região Norte de Goiânia.',
      'Em uma gleba de 372.769 m² (além de mais de 43 mil m² somados de APPs no Parque), distribui 487 lotes residenciais de 277,61 m² a 653,31 m² em 16 quadras protegidas por duas portarias independentes com reconhecimento facial (Portaria Sole e Portaria Cielo), CFTV perimetral e frota própria entregue à associação (1 veículo e 2 motos de ronda).',
      'O lazer de resort impressiona: piscina coberta aquecida com raias semiolímpicas (125 m² de lâmina d’água), piscinas sociais adulto e infantil descobertas, Espaço Wellness, Academia completa de 115 m² assinada pela Fit4, Salão de Festas para 100 pessoas com acesso externo independente, 2 Espaços Gourmet com forno de pizza e cervejeira, 2 quadras de tênis de saibro, 2 quadras de areia, campo society, pista de skate, 2,2 km de pista de caminhada e ciclorrota, Espaço Feirinha de 610 m², Mini Mercado e 2 estações de recarga elétrica.',
    ],
    priceHighlight: 'Parcelas a partir de R$ 823,68*',
    priceDetail:
      'Lotes de 277 a 653 m² em Goiânia · Entrada de 8% + planos em até 360x',
    priceLegal:
      '*Ref. Tabela Completa Villagio Siena (Qd. 16, Lote 06, 284,43 m², valor de venda R$ 355.537,50: entrada 8% + 360 mensais de R$ 823,68 + 30 intermediárias anuais, ou 240 mensais de R$ 913,40 + 20 anuais; disponível também parcelamento linear sem balão em 120x a 360x). Sujeito à disponibilidade.',
    metrics: [
      { label: 'LOTES EM GOIÂNIA', value: '277–653 m²', sub: '487 lotes em 16 quadras' },
      { label: 'PISCINAS', value: 'Coberta + Sol', sub: 'raia semiolímpica aquecida' },
      { label: 'MOBILIDADE INTERNA', value: '+2,2 km', sub: 'ciclofaixa, caminhada e boulevards' },
      { label: 'CONDIÇÃO', value: 'R$ 823,68*', sub: 'parcelas a partir · BrDU' },
    ],
    compare: {
      perfil: 'Alto padrão dentro de Goiânia com piscina coberta aquecida e 2 portarias',
      lotes: '487 lotes (16 quadras)',
      metragem: '277,61 a 653,31 m²',
      diferencial: 'Piscina coberta semiolímpica aquecida, Academia Fit4 e 2 quadras saibro',
      condicao: 'Parcelas a partir de R$ 823,68*',
    },
    tags: ['Condomínio Fechado', 'Goiânia Capital', 'Alto Padrão', 'Piscina Aquecida', 'Moradia'],
    goals: ['Moradia', 'Investimento'],
    cover: '/empreendimentos/villagio-siena/01-portaria.webp',
    coverAlt:
      'Portaria contemporânea com totens faciais do Condomínio Villagio Siena na Região Norte de Goiânia',
    implantationImage: '/empreendimentos/villagio-siena/08-implantacao.webp',
    implantationNote:
      'Implantação oficial das 16 quadras do Villagio Siena com 27 equipamentos numerados, destacando as Portarias Sole e Cielo, os boulevards de pedestres e o complexo aquático.',
    tour360Url: null,
    gallery: [
      {
        src: '/empreendimentos/villagio-siena/01-portaria.webp',
        title: 'Duas Portarias (Sole e Cielo) com Totens Faciais',
        caption: 'Segurança planejada pela New Line com CFTV perimetral e veículos de ronda.',
      },
      {
        src: '/empreendimentos/villagio-siena/02-area-clube.webp',
        title: 'Complexo de Clube e Lazer Resort',
        caption: 'Arquitetura autoral cercada pelo paisagismo de Yara Hasegawa em Goiânia.',
      },
      {
        src: '/empreendimentos/villagio-siena/04-piscina-coberta.webp',
        title: 'Piscina Coberta Aquecida com Raias Semiolímpicas',
        caption: '125 m² de lâmina d’água aquecida para treinar em qualquer estação do ano.',
      },
      {
        src: '/empreendimentos/villagio-siena/03-piscina-descoberta.webp',
        title: 'Piscinas Adulto e Infantil + Espaço Wellness',
        caption: 'Solarium panorâmico integrado à Academia assinada pela Fit4.',
      },
      {
        src: '/empreendimentos/villagio-siena/05-feirinha-gastronomica.webp',
        title: 'Espaço Feirinha (610 m²) e Mini Mercado',
        caption: 'Gastronomia, convivência entre vizinhos e conveniência dentro do condomínio.',
      },
      {
        src: '/empreendimentos/villagio-siena/06-quadra-areia.webp',
        title: '2 Quadras de Tênis em Saibro, Areia e Campo Society',
        caption: 'Estrutura esportiva completa somada a quadra poliesportiva e pista de skate.',
      },
      {
        src: '/empreendimentos/villagio-siena/07-espaco-gourmet.webp',
        title: '2 Espaços Gourmet equipados + Salão de Festas',
        caption: 'Entregues com churrasqueira, forno de pizza, cervejeira e acesso independente.',
      },
    ],
    amenities: [
      '2 Portarias com totens faciais (Sole e Cielo) + CFTV + 1 carro e 2 motos de ronda',
      'Piscina coberta e aquecida com raias semiolímpicas (125 m²)',
      'Piscinas sociais adulto e infantil descobertas + Espaço Wellness',
      'Academia completa de 115 m² assinada pela Fit4 com estacionamento próprio',
      'Salão de Festas para 100 pessoas com acesso externo independente e porte-cochère',
      '2 Espaços Gourmet completos (churrasqueira, forno de pizza, cervejeira e fogão)',
      '2 Quadras de Tênis de saibro, 2 Quadras de Areia, Campo Society e Poliesportiva',
      'Pista de Caminhada (2.238 m), Ciclorrota (2.200 m), Pista de Skate e Boulevards',
      'Espaço Feirinha (610 m²), Mini Mercado e Pomar frutífero',
      '2 Parques Infantis com piso emborrachado e brinquedos PCD + Brinquedoteca + Salão de Jogos',
      '2 Estações de conveniência automotiva com carregador elétrico e calibrador + Pet Place',
    ],
    distances: [
      { time: 'Em Goiânia', place: 'Rodovia GO-080 · Região dos Villagios' },
      { time: 'Ao lado', place: 'Novo Parque dos Villagios (+43 mil m² de APPs)' },
      { time: 'Próximo', place: 'UFG Campus Samambaia e Clube Kaikan' },
      { time: 'Rápido acesso', place: 'Av. Perimetral Norte e Shopping Passeio das Águas' },
    ],
    legal: {
      incorporadoras:
        'BrDU Urbanismo — BRDU SPE GYN03 LTDA (CNPJ 29.664.267/0001-65).',
      registro:
        'Aprovado pelo Decreto Municipal nº 127/2026 da Prefeitura de Goiânia · Registro de Incorporação sob o R-13 da Matrícula nº 53.156 no 2º Registro de Imóveis de Goiânia – GO.',
      entrega: 'Lançamento Setembro/2026 · Entrega contratual prevista: Setembro/2030.',
      address: 'Gleba nº 02, Rodovia GO-080, Fazenda Planície, Goiânia – GO',
      disclaimer:
        'Perspectivas artísticas ilustrativas. Áreas comuns entregues conforme Memorial Descritivo registrado.',
    },
    whatsappMessage:
      'Olá, Thony! Vi o Condomínio Villagio Siena (Goiânia · GO-080) no site e quero receber a tabela atualizada (parcelas a partir de R$ 823,68*) e o Book Digital.',
    bookWhatsappMessage:
      'Olá, Thony! Pode me enviar o Book Digital, o resumo técnico e o mapa de lotes disponíveis do Villagio Siena em Goiânia?',
    seoTitle:
      'Condomínio Villagio Siena Goiânia | Lotes na GO-080 com Piscina Coberta Aquecida',
    seoDescription:
      'Condomínio fechado Villagio Siena da BrDU na Região Norte de Goiânia (GO-080): 487 lotes de 277 a 653 m², piscina coberta semiolímpica aquecida, academia Fit4, 2 portarias e parcelas a partir de R$ 823,68*.',
    faqs: [
      [
        'Onde fica o Villagio Siena e qual é o registro em cartório?',
        'Fica dentro do município de Goiânia, na Rodovia GO-080 (Região dos Villagios — Fazenda Planície), na Região Norte da capital. Possui Decreto Municipal nº 127/2026 e Registro de Incorporação R-13 na matrícula nº 53.156 do 2º CRI de Goiânia.',
      ],
      [
        'Quais são os grandes diferenciais de lazer do Villagio Siena?',
        'Além de duas portarias com reconhecimento facial (Sole e Cielo), traz piscina coberta e aquecida com raias semiolímpicas, piscinas adulto e infantil descobertas, academia assinada pela Fit4, 2 quadras de tênis em saibro, espaço feirinha de 610 m², mini mercado, carregador elétrico e mais de 2,2 km de ciclorrota e pista de caminhada.',
      ],
      [
        'Qual o tamanho dos terrenos e o prazo de entrega do Villagio Siena?',
        'Os 487 terrenos têm metragens de 277,61 m² a 653,31 m² distribuídos em 16 quadras, com previsão contratual de entrega para setembro de 2030 e parcelas referenciais a partir de R$ 823,68* (com balões anuais) na tabela vigente.',
      ],
    ],
  },

  {
    id: 'la-vie-dor',
    slug: 'condominio-la-vie-dor-senador-canedo',
    addedAt: '2026-12-02T11:00:00Z',
    featuredInPopup: false,
    emailLoopGif: '/empreendimentos/la-vie-dor/01-portaria.webp',
    popupVideo: '/email/popup-loop.mp4',
    popupHook:
      'Arquitetura assinada por Luis Capote na região da GO-020 (Senador Canedo): Piscina com Orla, Wellness Club, lotes de 300 a 600 m², lotes comerciais e Tour 360°.',
    name: 'Condomínio La Vie D’Or',
    shortName: 'La Vie D’Or',
    badge: '★ NOVO · ARQUITETURA LUIS CAPOTE · TOUR 360°',
    modality: 'Condomínio Fechado',
    usage: 'Residencial (300–600 m²) + Comercial',
    hasCommercial: true,
    hasHouseOption: false,
    cartorioTag: 'CRI Senador Canedo · Matrícula 65.107',
    city: 'Senador Canedo',
    region: 'Senador Canedo · Região da GO-020',
    regionFilter: 'Senador Canedo · Região GO-020',
    locationLine:
      'Av. Pedro Miranda, Fazenda Vargem Bonita — Região da GO-020, Senador Canedo – GO',
    developers: 'Teriva Urbanismo, Castel Incorporadora e Grupo Mauá',
    tagline:
      'Esplêndido à primeira vista: arquitetura de Luis Capote, Piscina com Orla inédita, Empório D’Or e Tour Virtual 360° na região da GO-020.',
    shortDescription:
      'Condomínio fechado de alto padrão na região da GO-020 em Senador Canedo com 319 lotes residenciais (300 a 600 m²), 11 lotes comerciais (650 a 1.000 m²), Piscina com Orla, Lap Pool e UltraTour 360°.',
    quickBullets: [
      '319 lotes residenciais (300–600 m² · frente mín. 12 m) + 11 comerciais',
      'Arquitetura autoral de Luis Capote (premiado no Plateau D’Or)',
      'Piscina com Orla, Bar da Praia, Lap Pool e Tour Virtual 360°',
    ],
    summary: [
      'Unindo a solidez de 41 anos da Castel Incorporadora, os 26 anos em infraestrutura e sustentabilidade do Grupo Mauá e a expertise nacional da Teriva Urbanismo, o La Vie D’Or eleva o padrão arquitetônico na região da GO-020 em Senador Canedo.',
      'Com projeto assinado pelo arquiteto Luis Capote (Capote Marcondes Longo — duas vezes presente na Bienal de Arquitetura de Veneza e vencedor do Prêmio AsBEA-Saint Gobain 2024 pelo clube do Plateau D’Or), oferece uma implantação exclusiva de apenas 319 lotes residenciais de 300 m² a 600 m² (frente mínima de 12 m e regras construtivas sem muro frontal, valorizando jardins abertos) mais 11 lotes comerciais externos de 650 m² a 1.000 m².',
      'O clube reúne Piscina com Orla e Bar da Praia, Lap Pool (raia de natação), Grand Salon, Gourmet Grill, Wellness Club, Espaço Calistenia, Tennis Court, Beach Arena, Quadra Central, Green Field, Play Lounge, Kids Club, Jardim da Mata, Jardim Pet e Empório D’Or — tudo disponível para visita interativa no UltraTour 360°.',
    ],
    priceHighlight: 'Lotes 300 a 600 m² · Consulte tabela*',
    priceDetail:
      '319 lotes residenciais + 11 comerciais (650–1.000 m²) · Condições especiais de lançamento',
    priceLegal:
      '*Consulte no WhatsApp o espelho de quadras atualizado e a tabela comercial vigente da Teriva Castel 140 SPE Ltda (OKA Gestão / Castel).',
    metrics: [
      { label: 'BAIXA DENSIDADE', value: '319 lotes', sub: 'residenciais de 300 a 600 m²' },
      { label: 'FRENTE COMERCIAL', value: '11 lotes', sub: '650 a 1.000 m² na Av. Pedro Miranda' },
      { label: 'ARQUITETURA', value: 'Luis Capote', sub: 'Piscina com Orla + Wellness Club' },
      { label: 'IMERSÃO DIGITAL', value: 'Tour 360°', sub: 'UltraTour oficial disponível' },
    ],
    compare: {
      perfil: 'Design autoral (Linha D’Or / Luis Capote), baixa densidade e Piscina com Orla',
      lotes: '319 res. + 11 com.',
      metragem: '300 a 600 m² (com. 650–1.000 m²)',
      diferencial: 'Piscina com Orla, Lap Pool, Empório D’Or, sem muro frontal e Tour 360°',
      condicao: 'Lotes 300 m²+ · Consulte tabela*',
    },
    tags: ['Condomínio Fechado', 'Tour 360°', 'Alto Padrão', 'Senador Canedo', 'Lote Comercial'],
    goals: ['Moradia', 'Investimento', 'Tour 360°', 'Lote Comercial'],
    cover: '/empreendimentos/la-vie-dor/01-portaria.webp',
    coverAlt:
      'Pórtico escultural em madeira e concreto aparente do Condomínio La Vie D’Or na região da GO-020 em Senador Canedo',
    implantationImage: '/empreendimentos/la-vie-dor/08-implantacao.webp',
    implantationNote:
      'Implantação oficial dos 319 lotes residenciais (300 a 600 m²), 11 lotes comerciais externos (650 a 1.000 m²) e 15 setores de lazer liderados pela Piscina com Orla.',
    tour360Url: 'https://tour.ultratour.com.br/teriva/la-vie-dor/index.html',
    gallery: [
      {
        src: '/empreendimentos/la-vie-dor/01-portaria.webp',
        title: 'Pórtico de Entrada assinado por Luis Capote',
        caption: 'Vão livre monumental em concreto aparente e forro ripado na Av. Pedro Miranda.',
      },
      {
        src: '/empreendimentos/la-vie-dor/02-aerea-clube.webp',
        title: 'Vista aérea do Clube e Piscina com Orla',
        caption: 'Integração orgânica entre Bar da Praia, Grand Salon, Lap Pool e Wellness Club.',
      },
      {
        src: '/empreendimentos/la-vie-dor/03-piscina-orla.webp',
        title: 'Piscina com Orla — inédita na região',
        caption: 'Transição suave estilo praia privativa com espreguiçadeiras dentro d’água.',
      },
      {
        src: '/empreendimentos/la-vie-dor/04-bar-da-praia.webp',
        title: 'Bar da Praia e Play Lounge',
        caption: 'Ponto de encontro panorâmico voltado para a lâmina d’água ao pôr do sol.',
      },
      {
        src: '/empreendimentos/la-vie-dor/05-beach-arena.webp',
        title: 'Beach Arena, Tennis Court e Green Field',
        caption: 'Quadras de areia, tênis e futebol cercadas por paisagismo tropical denso.',
      },
      {
        src: '/empreendimentos/la-vie-dor/06-gourmet-grill.webp',
        title: 'Gourmet Grill e Grand Salon',
        caption: 'Arquitetura contemporânea em tons terrosos para recepções memoráveis.',
      },
      {
        src: '/empreendimentos/la-vie-dor/07-fotomontagem.webp',
        title: 'Inserção regional no vetor da GO-020',
        caption: 'Localizado na Av. Pedro Miranda (Fazenda Vargem Bonita), em Senador Canedo.',
      },
    ],
    amenities: [
      'Pórtico de Entrada monumental com controle de acesso 24h',
      'Piscina com Orla, Bar da Praia e Lap Pool (raia de natação)',
      'Grand Salon (salão de festas) e Gourmet Grill',
      'Wellness Club (academia completa) e Espaço Calistenia',
      'Tennis Court, Beach Arena, Quadra Central poliesportiva e Green Field',
      'Play Lounge, Kids Club e Playgrounds externos',
      'Empório D’Or para conveniência diária dos moradores',
      'Jardim da Mata e Jardim Pet',
      'Padrão construtivo alto padrão (frente mínima 12 m, recuo frontal ajardinado sem muros)',
      '11 lotes comerciais externos de 650 m² a 1.000 m²',
    ],
    distances: [
      { time: 'Região nobre', place: 'Vetor de expansão da GO-020' },
      { time: 'Frente', place: 'Avenida Pedro Miranda — Senador Canedo' },
      { time: 'Rápido acesso', place: 'Polo Alphaville, Plateau D’Or e Shopping Flamboyant' },
      { time: 'Conveniência', place: 'Centro de Senador Canedo e Jardim Goiás' },
    ],
    legal: {
      incorporadoras:
        'Teriva Urbanismo, Castel Incorporadora (41 anos) e Grupo Mauá (26 anos) · Loteadora: Teriva Castel 140 Empreendimento Imobiliário SPE Ltda (CNPJ 47.789.208/0001-03).',
      registro:
        'Aprovado pelos órgãos competentes e registrado na Matrícula nº 65.107 (2.65.107) do Cartório de Registro de Imóveis da Comarca de Senador Canedo – GO.',
      entrega: 'Consulte o cronograma atualizado de obras e condições comerciais vigentes.',
      address: 'Avenida Pedro Miranda, S/N, Fazenda Vargem Bonita, Região da GO-020, Senador Canedo – GO',
      disclaimer:
        'Imagens e maquetes ilustrativas. Áreas comuns entregues conforme Memorial Descritivo e Regulamento Construtivo da Associação.',
    },
    whatsappMessage:
      'Olá, Thony! Vi o Condomínio La Vie D’Or (Região da GO-020 · Senador Canedo) no site e quero receber a tabela de preços e disponibilidade.',
    bookWhatsappMessage:
      'Olá, Thony! Pode me enviar o Book Digital, o guia de regras construtivas e a tabela dos lotes residenciais e comerciais do La Vie D’Or?',
    seoTitle:
      'Condomínio La Vie D’Or Senador Canedo GO-020 | Lotes 300 a 600 m² e Tour 360°',
    seoDescription:
      'Condomínio fechado La Vie D’Or na região da GO-020 em Senador Canedo (Teriva, Castel e Grupo Mauá, arq. Luis Capote): 319 lotes de 300 a 600 m², 11 lotes comerciais, Piscina com Orla e Tour 360°.',
    faqs: [
      [
        'Quem assina o projeto e a realização do Condomínio La Vie D’Or?',
        'É uma realização conjunta da Teriva Urbanismo, Castel Incorporadora (41 anos) e Grupo Mauá (26 anos), com arquitetura assinada por Luis Capote — mesmo autor premiado do clube do Plateau D’Or em Goiânia.',
      ],
      [
        'Quantos lotes tem o La Vie D’Or e quais são as metragens?',
        'São 319 lotes residenciais de 300 m² a 600 m² (com frente mínima de 12 metros e exigência de jardim frontal aberto sem muros) mais 11 lotes comerciais externos de 650 m² a 1.000 m², registrados na matrícula nº 65.107 do CRI de Senador Canedo.',
      ],
      [
        'É possível visitar o La Vie D’Or em 360° pelo celular ou computador?',
        'Sim! Basta clicar no botão Tour Virtual 360° nesta página para navegar pelo pórtico, Piscina com Orla, Bar da Praia, Gourmet Grill e quadras esportivas.',
      ],
    ],
  },

  {
    id: 'villagio-veneto',
    slug: 'condominio-villagio-veneto-goiania',
    addedAt: '2026-12-02T10:45:00Z',
    featuredInPopup: false,
    emailLoopGif: '/empreendimentos/villagio-veneto/01-portaria.webp',
    popupVideo: '/email/popup-loop.mp4',
    popupHook:
      'Condomínio fechado dentro de Goiânia, ao lado do Shopping Passeio das Águas e Havan, com +201 mil m² de APP e áreas verdes preservadas.',
    name: 'Condomínio Villagio Vêneto',
    shortName: 'Villagio Vêneto',
    badge: '★ NOVO · GOIÂNIA · AO LADO DO PASSEIO DAS ÁGUAS',
    modality: 'Condomínio Fechado',
    usage: 'Residencial · Segurança 24h na Capital',
    hasCommercial: false,
    hasHouseOption: false,
    cartorioTag: '2º CRI Goiânia · Matrícula 118.835',
    city: 'Goiânia',
    region: 'Goiânia · Ao lado do Passeio das Águas',
    regionFilter: 'Goiânia · Passeio das Águas / Norte',
    locationLine:
      'Região Norte de Goiânia (acesso pelas Av. Goiás Norte e Perimetral Norte, ao lado do Shopping Passeio das Águas e Havan)',
    developers: 'BrDU Urbanismo',
    tagline:
      'Morar em condomínio fechado dentro de Goiânia, ao lado do Shopping Passeio das Águas, abraçado por mais de 200 mil m² de verde.',
    shortDescription:
      'Condomínio fechado BrDU na Região Norte de Goiânia, colado ao eixo do Passeio das Águas Shopping e Havan, com 335 lotes residenciais (270 m²+), piscina semiolímpica e parcelas a partir de R$ 1.061,77*.',
    quickBullets: [
      'Localização rara em Goiânia: ao lado do Passeio das Águas e Havan',
      'Apenas 335 lotes residenciais + 201 mil m² de APP e áreas verdes',
      'Piscina semiolímpica, sauna, tênis saibro e 2 quadras de areia',
    ],
    summary: [
      'Sucesso de vendas da Linha Villagio (após Villagio Toscana e Villagio Azzure), o Condomínio Villagio Vêneto entrega um privilégio raríssimo no mercado atual: morar em um condomínio horizontal fechado dentro de Goiânia, literalmente ao lado do Shopping Passeio das Águas, Havan, Atacadão e Dia a Dia, com acesso imediato pelas avenidas Goiás Norte e Perimetral Norte e a poucos minutos da UFG.',
      'Implantado em uma gleba extraordinária de 412.766,22 m², preserva 156.076,97 m² de Área de Preservação Permanente (APP do Rio Meia Ponte) somados a 45.726,64 m² de áreas verdes e praças — mais de 201 mil m² de natureza envolvendo apenas 335 lotes residenciais a partir de 270 m² (unidades disponíveis na tabela de 283,50 m² a +512 m²).',
      'Conta com portaria monumental 24h (social e de serviços), boulevard central arborizado, ponte cênica de acesso, piscina com raia semiolímpica, sauna, academia, salão de festas, espaço gourmet, brinquedoteca, quadra de tênis em piso de saibro e 2 quadras de areia.',
    ],
    priceHighlight: 'Parcelas a partir de R$ 1.061,77*',
    priceDetail:
      'Lotes disponíveis de 283,50 a +512 m² ao lado do Passeio das Águas · Entrada 8%',
    priceLegal:
      '*Ref. Tabela Lotes Disponíveis Villagio Vêneto (Qd. 12, Lote 14, 283,50 m², valor R$ 458.306,10: entrada 8% + 360 mensais de R$ 1.061,77 + 30 anuais, ou 240 mensais de R$ 1.177,42 + 20 anuais; campanhas promocionais BrDU a partir de R$ 1.890 mensais conforme plano). Sujeito à disponibilidade.',
    metrics: [
      { label: 'BAIXA DENSIDADE', value: '335 lotes', sub: '270 m²+ dentro de Goiânia' },
      { label: 'NATUREZA NA CAPITAL', value: '+201 mil m²', sub: 'APP preservada + áreas verdes' },
      { label: 'LOCALIZAÇÃO', value: 'Ao lado', sub: 'Passeio das Águas e Havan' },
      { label: 'CONDIÇÃO', value: 'R$ 1.061,77*', sub: 'parcelas a partir · BrDU' },
    ],
    compare: {
      perfil: 'Condomínio fechado urbano colado ao Shopping Passeio das Águas em Goiânia',
      lotes: '335 lotes residenciais',
      metragem: 'A partir de 270 m² (disp. 283–512 m²+)',
      diferencial: 'Ao lado do Passeio das Águas/Havan + 201 mil m² de mata preservada',
      condicao: 'Parcelas a partir de R$ 1.061,77*',
    },
    tags: ['Condomínio Fechado', 'Goiânia Capital', 'Passeio das Águas', 'Alto Padrão', 'Moradia'],
    goals: ['Moradia', 'Investimento'],
    cover: '/empreendimentos/villagio-veneto/01-portaria.webp',
    coverAlt:
      'Portaria de alto padrão do Condomínio Villagio Vêneto ao lado do Shopping Passeio das Águas em Goiânia',
    implantationImage: '/empreendimentos/villagio-veneto/08-implantacao.webp',
    implantationNote:
      'Mapa ilustrado de localização e inserção urbana do Villagio Vêneto entre o Shopping Passeio das Águas, Havan, Av. Goiás Norte, Av. Perimetral Norte e o Campus da UFG.',
    tour360Url: null,
    gallery: [
      {
        src: '/empreendimentos/villagio-veneto/01-portaria.webp',
        title: 'Portaria 24h com controle social e de serviços',
        caption: 'Chegada imponente cercada por paisagismo tropical na Região Norte de Goiânia.',
      },
      {
        src: '/empreendimentos/villagio-veneto/02-piscina.webp',
        title: 'Piscina com raia semiolímpica e solarium',
        caption: 'Lazer aquático completo integrado à sauna, academia e áreas de convivência.',
      },
      {
        src: '/empreendimentos/villagio-veneto/03-aerea-quadras.webp',
        title: 'Quadra de Tênis em Saibro e 2 Quadras de Areia',
        caption: 'Esporte iluminado cercado pelas áreas verdes do condomínio.',
      },
      {
        src: '/empreendimentos/villagio-veneto/04-boulevard.webp',
        title: 'Boulevard central e calçadas padrão de 3 metros',
        caption: 'Traçado viário orgânico com frentes abertas sem muro frontal e jardins integrados.',
      },
      {
        src: '/empreendimentos/villagio-veneto/05-espaco-gourmet.webp',
        title: 'Espaço Gourmet, Salão de Festas e Brinquedoteca',
        caption: 'Ambientes sofisticados equipados para receber amigos e família.',
      },
      {
        src: '/empreendimentos/villagio-veneto/06-ponte.webp',
        title: 'Acesso sobre a área verde preservada',
        caption: 'Travessia cercada por mais de 156 mil m² de APP nativa do Rio Meia Ponte.',
      },
      {
        src: '/empreendimentos/villagio-veneto/07-fotomontagem.webp',
        title: 'Fotomontagem aérea real em Goiânia',
        caption: 'Vista da gleba de 412 mil m² conectada à malha consolidada da Região Norte.',
      },
    ],
    amenities: [
      'Portaria com segurança 24h e acesso de serviços independente',
      'Mais de 201 mil m² somados de APP preservada (156 mil m²) e áreas verdes (45,7 mil m²)',
      'Piscina com raia semiolímpica, piscina infantil e sauna',
      'Complexo de Academia equipado (QE02)',
      'Salão de Festas, Espaço Gourmet e Brinquedoteca equipada',
      'Quadra de Tênis em piso de saibro iluminada + 2 Quadras de Areia (beach tennis/futevôlei)',
      'Boulevard central arborizado e calçadas acessíveis de 3,00 m',
      'Padrão construtivo unifamiliar (mín. 120 m² construídos, sem fechamento frontal)',
    ],
    distances: [
      { time: 'Ao lado', place: 'Shopping Passeio das Águas e Havan' },
      { time: 'Próximo', place: 'Atacadão, Dia a Dia Atacadista e Terminal Hailé Pinheiro' },
      { time: 'Acesso imediato', place: 'Av. Goiás Norte e Av. Perimetral Norte' },
      { time: 'Poucos min', place: 'UFG — Campus Samambaia e Aeroporto Santa Genoveva' },
    ],
    legal: {
      incorporadoras:
        'BrDU Urbanismo · Proprietária no Memorial: T A J Empreendimentos e Participações Ltda.',
      registro:
        'Memorial Descritivo aprovado junto à SEPLANH Goiânia (Processo nº 4.628.907-2 / 6.718.342-8) · Matrícula nº 118.835 do Cartório de Registro de Imóveis da 2ª Circunscrição de Goiânia – GO.',
      entrega: 'Consulte o espelho atualizado de unidades disponíveis e cronograma da obra.',
      address: 'Fazenda Retiro · Região Norte (Acesso Av. Goiás Norte / Perimetral Norte), Goiânia – GO',
      disclaimer:
        'Perspectivas ilustrativas. Normas construtivas e equipamentos regidos pelo Manual do Associado e Memorial Descritivo aprovado.',
    },
    whatsappMessage:
      'Olá, Thony! Quero receber a tabela de lotes disponíveis do Condomínio Villagio Vêneto (ao lado do Passeio das Águas em Goiânia) e agendar visita.',
    bookWhatsappMessage:
      'Olá, Thony! Pode me enviar a tabela atualizada, o mapa e o Manual do Cliente do Villagio Vêneto?',
    seoTitle:
      'Condomínio Villagio Vêneto Goiânia | Lotes ao lado do Passeio das Águas',
    seoDescription:
      'Condomínio fechado Villagio Vêneto (BrDU) na Região Norte de Goiânia, ao lado do Shopping Passeio das Águas e Havan: 335 lotes a partir de 270 m², +201 mil m² de verde e parcelas a partir de R$ 1.061,77*.',
    faqs: [
      [
        'Onde fica exatamente o Condomínio Villagio Vêneto em Goiânia?',
        'Fica na Região Norte de Goiânia, ao lado do polo do Shopping Passeio das Águas, Havan, Atacadão e Dia a Dia, com acesso rápido pelas avenidas Goiás Norte e Perimetral Norte e proximidade com o Campus Samambaia da UFG.',
      ],
      [
        'Quantos lotes possui o Villagio Vêneto e qual é a matrícula em cartório?',
        'São apenas 335 lotes residenciais a partir de 270 m² inseridos em uma gleba de 412.766 m² (com mais de 201 mil m² de APP e áreas verdes), vinculados à matrícula nº 118.835 do 2º CRI de Goiânia.',
      ],
      [
        'Quais são as condições de pagamento dos lotes disponíveis no Villagio Vêneto?',
        'Na tabela de lotes disponíveis há unidades a partir de 283,50 m² com entrada de 8% e parcelas mensais referenciais a partir de R$ 1.061,77* (no plano com balões anuais em 360x) ou planos lineares diretos com a BrDU.',
      ],
    ],
  },

  {
    id: 'aldeia-santo-antonio',
    slug: 'aldeia-santo-antonio-residencial-dos-ipes',
    addedAt: '2026-12-02T10:30:00Z',
    featuredInPopup: false,
    emailLoopGif: '/empreendimentos/aldeia-santo-antonio/01-portaria.webp',
    popupVideo: '/email/popup-loop.mp4',
    popupHook:
      'Assinatura Tropical Urbanismo (criadora do Aldeia do Vale) a 12 min da UFG: lotes amplos de 600 a 1.770 m², lagos e +183 mil m² de mata nativa.',
    name: 'Aldeia Santo Antônio — Residencial dos Ipês',
    shortName: 'Aldeia Santo Antônio',
    badge: '★ NOVO · TROPICAL 50 ANOS · LOTES 600 A 1.770 M²',
    modality: 'Condomínio Fechado',
    usage: 'Residencial de Campo · Masterplan 4 Condomínios',
    hasCommercial: false,
    hasHouseOption: false,
    cartorioTag: 'CRI Sto. Antônio · Matrícula R-4 4.313',
    city: 'Santo Antônio de Goiás',
    region: 'Santo Antônio de Goiás · 12 min da UFG',
    regionFilter: 'Santo Antônio de Goiás · GO-462',
    locationLine:
      'Av. Honório Salas da Cunha / Eixo GO-462, Santo Antônio de Goiás – GO · 3 min Embrapa e 12 min UFG',
    developers: 'Tropical Urbanismo (50 anos)',
    tagline:
      'Da criadora do Aldeia do Vale: terrenos de 600 a 1.770 m², 8.400 m² de lagos e mais de 183 mil m² de mata nativa a 12 minutos da UFG.',
    shortDescription:
      '1º condomínio de um masterplan de 4 residenciais da Tropical Urbanismo em Santo Antônio de Goiás: 490 terrenos de 600 a 1.770 m², lagos, 2 complexos de lazer e parcelas a partir de R$ 523,43*.',
    quickBullets: [
      'Terrenos generosos de 600 a 1.770 m² (490 lotes)',
      '+183 mil m² de área verde, 8.400 m² de lagos e drenagem Swales',
      '3 min da Embrapa · 12 min da UFG · 20 min Passeio das Águas',
    ],
    summary: [
      'Com 50 anos de história e marcos como o Aldeia do Vale, Portal do Sol, Goiânia 2 e Órion Business, a Tropical Urbanismo apresenta o Aldeia Santo Antônio — Residencial dos Ipês: o primeiro condomínio de um masterplan planejado com 4 condomínios do mesmo padrão e área comercial no eixo de duplicação da GO-462.',
      'Implantado em 767.360,62 m² com urbanismo biofílico (incluindo *swales*, sistema ecológico de drenagem natural que infiltra a água da chuva no solo), reúne 490 terrenos amplos de 600 m² a 1.770 m², abraçados por mais de 183.000 m² de matas nativas e 8.400 m² de espelhos d’água/lagos — a apenas 3 minutos da Embrapa, 5 minutos do centro de Santo Antônio de Goiás e 12 minutos do Campus Samambaia da UFG.',
      'Oferece dois grandes complexos de lazer cercados de verde (Lazer I e Lazer II): piscina adulto e infantil, academia, espaço gourmet, salão de festas, fire place, 3 churrasqueiras, quadra de tênis, 2 quadras de areia, campo society, quadra poliesportiva, horta comunitária, área para feira multiuso, área para tendas, playgrounds e pet place.',
    ],
    priceHighlight: 'Parcelas a partir de R$ 523,43*',
    priceDetail:
      'Terrenos de 600 a 1.770 m² · Entrada 8% + fluxo 36x e saldo Gradiente 204x',
    priceLegal:
      '*Ref. Tabela 1ª Etapa Aldeia Santo Antônio — Plano Gradiente (Qd. 28, Lote 02, 634,45 m², valor R$ 320.657,37: entrada 8%, fluxo inicial 36x de R$ 721,48 c/ 3 balões e saldo 204x Gradiente c/ mensais iniciais de R$ 523,43 + 16 balões, ou R$ 1.163,17 linear). Sujeito à disponibilidade.',
    metrics: [
      { label: 'METRAGEM GENEROSA', value: '600–1.770 m²', sub: '490 lotes em 767 mil m²' },
      { label: 'VERDE E LAGOS', value: '+183 mil m²', sub: '+ 8.400 m² de área de lagos' },
      { label: 'CONEXÃO UFG', value: '12 min', sub: 'Campus Samambaia · GO-462' },
      { label: 'CONDIÇÃO', value: 'R$ 523,43*', sub: 'saldo Gradiente · Tropical 50 anos' },
    ],
    compare: {
      perfil: 'Terrenos de 600 a 1.770 m² com grife Aldeia (Tropical Urbanismo) e lagos',
      lotes: '490 lotes (Masterplan 4 cond.)',
      metragem: '600 a 1.770 m²',
      diferencial: '+183 mil m² verde, 8.400 m² de lagos, Swales e 12 min da UFG',
      condicao: 'Parcelas a partir de R$ 523,43*',
    },
    tags: ['Condomínio Fechado', 'Santo Antônio de Goiás', 'Lotes Grandes', 'Lago', 'Moradia'],
    goals: ['Moradia', 'Investimento'],
    cover: '/empreendimentos/aldeia-santo-antonio/01-portaria.webp',
    coverAlt:
      'Portaria ao pôr do sol cercada por ipês amarelos do Aldeia Santo Antônio Residencial dos Ipês',
    implantationImage: '/empreendimentos/aldeia-santo-antonio/08-implantacao.webp',
    implantationNote:
      'Implantação oficial dos 490 terrenos de 600 a 1.770 m² com dois complexos de lazer, corredoras verdes de swales e 8.400 m² de lagos na borda leste.',
    tour360Url: null,
    gallery: [
      {
        src: '/empreendimentos/aldeia-santo-antonio/01-portaria.webp',
        title: 'Portaria dupla com controle de acesso social e serviços',
        caption: 'Arquitetura acolhedora na Av. Honório Salas da Cunha emoldurada por ipês.',
      },
      {
        src: '/empreendimentos/aldeia-santo-antonio/02-lazer-geral.webp',
        title: 'Dois Complexos de Lazer cercados de mata nativa',
        caption: 'Integração orgânica com mais de 183 mil m² de verde e 8.400 m² de lagos.',
      },
      {
        src: '/empreendimentos/aldeia-santo-antonio/03-piscina.webp',
        title: 'Piscina adulto e infantil com vista para o bosque',
        caption: 'Deck contemplativo conectado à academia, vestiários e espaço gourmet.',
      },
      {
        src: '/empreendimentos/aldeia-santo-antonio/04-gourmet.webp',
        title: 'Espaço Gourmet, Salão de Festas e 3 Churrasqueiras',
        caption: 'Ambientes planejados para reunir família e vizinhos com conforto.',
      },
      {
        src: '/empreendimentos/aldeia-santo-antonio/05-fireplace.webp',
        title: 'Fire Place para noites de clima ameno',
        caption: 'O microclima serrano de Santo Antônio de Goiás valorizado ao ar livre.',
      },
      {
        src: '/empreendimentos/aldeia-santo-antonio/06-quadra-tenis.webp',
        title: 'Tênis, 2 Quadras de Areia, Society e Poliesportiva',
        caption: 'Esporte completo todos os dias dentro do condomínio.',
      },
      {
        src: '/empreendimentos/aldeia-santo-antonio/07-drone.webp',
        title: 'Vista aérea real da região e conexão com Goiânia',
        caption: 'Eixo da GO-462 em duplicação: a 3 min da Embrapa e 12 min da UFG.',
      },
    ],
    amenities: [
      'Portaria com controle de acesso 24h (2 pistas sociais de entrada/saída + serviço)',
      'Mais de 183.000 m² de área verde e matas nativas + 8.400 m² de lagos',
      'Swales: sistema sustentável de drenagem natural das águas pluviais',
      '2 Complexos de Lazer (Lazer I e Lazer II) entregues equipados e mobiliados',
      'Piscina adulto e infantil, Academia e Espaço Gourmet',
      'Salão de Festas, Fire Place e 3 Churrasqueiras',
      'Quadra de Tênis, 2 Quadras de Areia, Campo Society e Quadra Poliesportiva',
      'Horta Comunitária, Área para Feira Multiuso e Área para Tendas',
      '2 Playgrounds e Pet Place',
    ],
    distances: [
      { time: '3 min', place: 'Embrapa Arroz e Feijão' },
      { time: '5 min', place: 'Centro de Santo Antônio de Goiás (mercados, padarias e farmácias)' },
      { time: '12 min', place: 'UFG — Campus Samambaia (Goiânia)' },
      { time: '18 min', place: 'Atacadão Dia a Dia' },
      { time: '20 min', place: 'Shopping Passeio das Águas e Havan' },
      { time: '16 km', place: 'Trecho em duplicação e restauração da GO-462' },
    ],
    legal: {
      incorporadoras:
        'Tropical Urbanismo (50 anos) · SPE Primavera / Aldeia Santo Antônio Empreendimentos Imobiliários Ltda (CNPJ 41.340.635/0001-15).',
      registro:
        'Aprovado pela Prefeitura de Santo Antônio de Goiás (Decretos Municipais nº 017/2024 e 117/2024) · Registrado sob o R-4 da Matrícula nº 4.313 no Cartório de Registro de Imóveis Felipe Vieira — Santo Antônio de Goiás – GO.',
      entrega: 'Consulte o cronograma das etapas de lazer e infraestrutura no Memorial Descritivo.',
      address: 'Av. Honório Salas da Cunha, Fazenda Estância Cristiane, Santo Antônio de Goiás – GO',
      disclaimer:
        'Perspectivas ilustrativas. Áreas comuns entregues equipadas e decoradas conforme Memorial Descritivo registrado.',
    },
    whatsappMessage:
      'Olá, Thony! Vi o Aldeia Santo Antônio — Residencial dos Ipês (lotes de 600 a 1.770 m² a 12 min da UFG) no site e quero receber a tabela e o Book Digital.',
    bookWhatsappMessage:
      'Olá, Thony! Pode me enviar o Book Digital da Tropical Urbanismo, o memorial e a tabela Gradiente/Price do Aldeia Santo Antônio?',
    seoTitle:
      'Aldeia Santo Antônio Residencial dos Ipês | Lotes 600 a 1.770 m² a 12 min da UFG',
    seoDescription:
      'Condomínio fechado Aldeia Santo Antônio (Tropical Urbanismo) em Santo Antônio de Goiás, a 12 min da UFG pela GO-462: 490 terrenos de 600 a 1.770 m², +183 mil m² verde, lagos e parcelas a partir de R$ 523,43*.',
    faqs: [
      [
        'O que é o Masterplan do Aldeia Santo Antônio?',
        'É um desenvolvimento urbano planejado pela Tropical Urbanismo (mesma criadora do Aldeia do Vale) que agrupa 4 condomínios horizontais de alto padrão mais Mall Comercial no eixo da GO-462, valorizando todo o entorno.',
      ],
      [
        'Qual é o tamanho dos lotes e a distância até Goiânia?',
        'Os lotes do Residencial dos Ipês variam de 600 m² a 1.770 m², ficando a apenas 3 minutos da Embrapa, 12 minutos do Campus Samambaia da UFG e 20 minutos do Shopping Passeio das Águas.',
      ],
      [
        'O Aldeia Santo Antônio já possui registro em cartório?',
        'Sim. Está aprovado pela Prefeitura de Santo Antônio de Goiás e registrado sob o R-4 da matrícula nº 4.313 no Cartório de Registro de Imóveis de Santo Antônio de Goiás.',
      ],
    ],
  },

  {
    id: 'terra-vermelha',
    slug: 'fazenda-terra-vermelha-santo-antonio-de-goias',
    addedAt: '2026-12-02T10:15:00Z',
    featuredInPopup: false,
    emailLoopGif: '/empreendimentos/terra-vermelha/01-portaria.webp',
    popupVideo: '/email/popup-loop.mp4',
    popupHook:
      'A fazenda histórica de Gloria Pires e Orlando Morais com o Grupo Orla: lotes a partir de 1.000 m², Clube de Campo e parcelas a partir de R$ 547,82*.',
    name: 'Fazenda Terra Vermelha — Condomínio de Campo',
    shortName: 'Fazenda Terra Vermelha',
    badge: '★ NOVO · LOTES A PARTIR DE 1.000 M² · GRUPO ORLA',
    modality: 'Condomínio Fechado',
    usage: 'Condomínio de Campo · 1.000 a 1.472 m²',
    hasCommercial: false,
    hasHouseOption: false,
    cartorioTag: 'CRI Sto. Antônio · Matrícula R6-786',
    city: 'Santo Antônio de Goiás',
    region: 'Santo Antônio de Goiás · 14 min da UFG',
    regionFilter: 'Santo Antônio de Goiás · GO-462',
    locationLine:
      'Acesso direto pela GO-462, Santo Antônio de Goiás – GO · 3 min da cidade, 14 min da UFG e 30 min do Flamboyant',
    developers: 'Grupo Orla (Orla Urbanismo) · Legado Gloria Pires e Orlando Morais',
    tagline:
      'A fazenda das memórias de Orlando Morais e Gloria Pires transformada em condomínio fechado com lotes a partir de 1.000 m².',
    shortDescription:
      'Condomínio fechado de campo assinado pelo Grupo Orla em Santo Antônio de Goiás: 489 terrenos a partir de 1.000 m², Clube de Campo com piscina, lago ornamental, Rua Verde com pomar e parcelas a partir de R$ 547,82*.',
    quickBullets: [
      '489 lotes de campo a partir de 1.000 m² (até 1.472 m²)',
      'Fazenda histórica de Orlando Morais e Gloria Pires + Grupo Orla',
      '14 min da UFG · 23 min do Aeroporto · Parcelas a partir de R$ 547,82*',
    ],
    summary: [
      'Antiga fazenda da família de Orlando Morais e refúgio onde ele e Gloria Pires construíram décadas de memórias no coração de Goiás, a Fazenda Terra Vermelha abre suas porteiras para novos vizinhos em uma realização do Grupo Orla (Orla 2 SPE Ltda), com arquitetura do Clube de Campo assinada por Luiz Fernando Teixeira.',
      'Com acesso pavimentado direto pela GO-462 — a apenas 3 minutos de Santo Antônio de Goiás, 11 minutos de Nova Veneza, 14 minutos da UFG Campus Samambaia, 23 minutos do Aeroporto Internacional de Goiânia e 30 minutos do Shopping Flamboyant — entrega o equilíbrio raro entre casa de campo no Cerrado e rotina urbana prática.',
      'São 489 lotes generosos a partir de 1.000 m² (1.049 m² a 1.472 m² na tabela), cercados por muro/gradil, ruas pavimentadas, lagos ornamentais, Rua Verde com pomar frutífero (jabuticaba, limão e laranja), horta coletiva e Clube de Campo completo com piscina, sauna, lounge social, academia, mercado, quadra de tênis, beach tennis, campo de futebol, brinquedoteca e pet place — com parcelas a partir de R$ 547,82*.',
    ],
    priceHighlight: 'Parcelas a partir de R$ 547,82*',
    priceDetail:
      'Terrenos de 1.049 a 1.472 m² (a partir de R$ 240/m²) · Planos até 300x ou 24x sem correção',
    priceLegal:
      '*Ref. Tabela V01 Fazenda Terra Vermelha (Qd. 01, Lote 6A, 1.049 m², R$ 240/m², valor R$ 252.139,91: entrada + 275 mensais de R$ 547,82 c/ 25 balões anuais, ou 300 mensais de R$ 772,56 sem balão, juros 6% a.a. + IPCA anual; opção de até 24 fixas sem correção). Consulte vigência e unidades.',
    metrics: [
      { label: 'ESPAÇO DE CAMPO', value: '1.000 m²+', sub: '489 lotes (1.049 a 1.472 m²)' },
      { label: 'VALOR DO M²', value: 'R$ 240/m²*', sub: 'a partir · altíssimo custo-benefício' },
      { label: 'ROTA RÁPIDA', value: '14 min', sub: 'UFG · 30 min Shopping Flamboyant' },
      { label: 'CONDIÇÃO', value: 'R$ 547,82*', sub: 'parcelas a partir · Grupo Orla' },
    ],
    compare: {
      perfil: 'Casa de campo autêntica em lotes de 1.000 m²+ a 14 min da UFG',
      lotes: '489 lotes',
      metragem: 'A partir de 1.000 m² (1.049 a 1.472 m²)',
      diferencial: 'Legado Orlando Morais & Gloria Pires, Clube de Campo, lagos e Rua Verde',
      condicao: 'Parcelas a partir de R$ 547,82*',
    },
    tags: ['Condomínio Fechado', 'Santo Antônio de Goiás', 'Chácara em Condomínio', 'Lotes 1000m²', 'Lago'],
    goals: ['Moradia', 'Investimento'],
    cover: '/empreendimentos/terra-vermelha/01-portaria.webp',
    coverAlt:
      'Portaria em tons terrosos e madeira da Fazenda Terra Vermelha em Santo Antônio de Goiás',
    implantationImage: '/empreendimentos/terra-vermelha/08-implantacao.webp',
    implantationNote:
      'Masterplan oficial da Fazenda Terra Vermelha destacando os 489 lotes de 1.000 m²+, os lagos ornamentais, o corredor central de mata nativa e o Clube de Campo ao sul.',
    tour360Url: null,
    gallery: [
      {
        src: '/empreendimentos/terra-vermelha/01-portaria.webp',
        title: 'Portaria fechada com identidade goiana contemporânea',
        caption: 'Acesso direto pavimentado pela GO-462 com perímetro cercado por muro e gradil.',
      },
      {
        src: '/empreendimentos/terra-vermelha/02-clube-piscina.webp',
        title: 'Clube de Campo assinado por Luiz Fernando Teixeira',
        caption: 'Ampla piscina integrada ao verde do Cerrado, sauna e lounge social.',
      },
      {
        src: '/empreendimentos/terra-vermelha/03-deck-solarium.webp',
        title: 'Deck de madeira e solarium à beira d’água',
        caption: 'Refúgio diário para desacelerar a poucos minutos de Goiânia.',
      },
      {
        src: '/empreendimentos/terra-vermelha/04-quadras-lazer.webp',
        title: 'Quadras de Beach Tennis, Tênis e Playground',
        caption: 'Esporte e lazer completo para todas as gerações da família.',
      },
      {
        src: '/empreendimentos/terra-vermelha/05-campo-casarao.webp',
        title: 'Campo de Futebol e arquitetura de fazenda',
        caption: 'Preservação da memória afetiva goiana com infraestrutura moderna.',
      },
      {
        src: '/empreendimentos/terra-vermelha/06-academia.webp',
        title: 'Academia panorâmica voltada para os jardins',
        caption: 'Saúde e bem-estar somados a mercado interno, brinquedoteca e pet place.',
      },
      {
        src: '/empreendimentos/terra-vermelha/07-drone-cerrado.webp',
        title: 'Vista real de drone com Goiânia no horizonte',
        caption: 'Apenas 14 minutos da UFG e 30 minutos do Shopping Flamboyant.',
      },
    ],
    amenities: [
      'Condomínio fechado cercado por muro e gradil com controle de acesso',
      'Terrenos amplos a partir de 1.000 m² (1.049 m² a 1.472 m²)',
      'Clube de Campo assinado pelo arquiteto Luiz Fernando Teixeira',
      'Ampla Piscina com deck de madeira, Sauna e Lounge Social',
      'Lago ornamental, trilhas e áreas verdes preservadas do Cerrado',
      'Rua Verde com árvores frutíferas (jabuticaba, limão e laranja) + Horta Coletiva',
      'Quadra de Tênis, Quadras de Beach Tennis e Campo de Futebol',
      'Academia equipada, Mercado interno, Brinquedoteca, Playground e Pet Place',
      'Infraestrutura completa: ruas pavimentadas, meio-fio, drenagem pluvial, água e energia',
    ],
    distances: [
      { time: '3 min', place: 'Santo Antônio de Goiás' },
      { time: '7 min', place: 'Residencial Paraíso Tropical' },
      { time: '11 min', place: 'Nova Veneza (polo gastronômico italiano)' },
      { time: '14 min', place: 'UFG — Campus Samambaia' },
      { time: '23 min', place: 'Aeroporto Internacional de Goiânia' },
      { time: '30 min', place: 'Shopping Flamboyant' },
      { time: 'Acesso direto', place: 'Rodovia GO-462 pavimentada' },
    ],
    legal: {
      incorporadoras:
        'Grupo Orla — Orla 2 SPE Ltda (CNPJ 22.524.159/0001-48) · Coordenação Haut Imóveis (CJ 39.175).',
      registro:
        'Aprovado pela Prefeitura Municipal de Santo Antônio de Goiás conforme Decreto nº 025/2023 (14/02/2023) · Registrado sob a Matrícula R6-786 (04/09/2023) no CRI de Santo Antônio de Goiás – GO (Comarca de Goianira) · Licença Ambiental SEMAD.',
      entrega: 'Consulte o cronograma físico das etapas e lotes disponíveis na Tabela V01.',
      address: 'Rodovia GO-462, Fazenda Terra Vermelha, Santo Antônio de Goiás – GO',
      disclaimer:
        'Perspectivas ilustrativas. O Clube da Fazenda e a infraestrutura serão entregues conforme Memorial Descritivo contratual.',
    },
    whatsappMessage:
      'Olá, Thony! Me encantei pela Fazenda Terra Vermelha (lotes de 1.000 m²+ com parcelas a partir de R$ 547,82*) e quero receber o Book e a tabela atualizada.',
    bookWhatsappMessage:
      'Olá, Thony! Pode me enviar o Book completo de 41 páginas e a tabela de unidades de 1.000 m²+ da Fazenda Terra Vermelha?',
    seoTitle:
      'Fazenda Terra Vermelha Santo Antônio de Goiás | Lotes 1.000 m²+ a 14 min da UFG',
    seoDescription:
      'Condomínio fechado Fazenda Terra Vermelha (Grupo Orla, fazenda de Orlando Morais e Gloria Pires) na GO-462 em Santo Antônio de Goiás: 489 lotes a partir de 1.000 m², Clube de Campo e parcelas a partir de R$ 547,82*.',
    faqs: [
      [
        'Qual é a história da Fazenda Terra Vermelha com Orlando Morais e Gloria Pires?',
        'O empreendimento nasce na propriedade histórica da família de Orlando Morais e Gloria Pires em Santo Antônio de Goiás, desenvolvida em parceria com o Grupo Orla para preservar a essência do Cerrado em lotes de campo a partir de 1.000 m².',
      ],
      [
        'A Fazenda Terra Vermelha tem registro em cartório e licença ambiental?',
        'Sim! Possui aprovação pelo Decreto Municipal nº 025/2023 de Santo Antônio de Goiás, registro de incorporação sob a matrícula R6-786 no CRI de Santo Antônio de Goiás e Licença de Instalação emitida pela SEMAD-GO.',
      ],
      [
        'Quanto custa um lote de 1.000 m² na Fazenda Terra Vermelha?',
        'Na tabela referencial há lotes de 1.049 m² a partir de R$ 240/m², com parcelas mensais iniciais a partir de R$ 547,82* no plano com balões anuais (ou R$ 772,56* sem balão em 300x), além de plano em até 24 parcelas fixas sem correção.',
      ],
    ],
  },

  {
    id: 'gran-reserva-italia',
    slug: 'gran-reserva-italia-santo-antonio-de-goias',
    addedAt: '2026-12-02T10:00:00Z',
    featuredInPopup: false,
    emailLoopGif: '/empreendimentos/gran-reserva-italia/01-portaria.webp',
    popupVideo: '/email/popup-loop.mp4',
    popupHook:
      'Rizzo Urbanismo na GO-462 (3 min de Santo Antônio de Goiás e 18 min da UFG): terrenos amplos de 900 a 1.300 m² com parcelas a partir de R$ 523,37*.',
    name: 'Condomínio Gran Reserva Itália',
    shortName: 'Gran Reserva Itália',
    badge: '★ NOVO · RIZZO URBANISMO · LOTES 900 A 1.300 M²',
    modality: 'Condomínio Fechado',
    usage: 'Condomínio de Lazer · Lotes Amplos',
    hasCommercial: false,
    hasHouseOption: false,
    cartorioTag: 'Registro RI · R-6 Matrícula nº 78',
    city: 'Santo Antônio de Goiás',
    region: 'Santo Antônio de Goiás · GO-462',
    regionFilter: 'Santo Antônio de Goiás · GO-462',
    locationLine:
      'Rodovia GO-462, a 3 min de Santo Antônio de Goiás, 12 min de Nova Veneza e 18 min do Campus II da UFG',
    developers: 'Rizzo Urbanismo (+80 empreendimentos)',
    tagline:
      'Mais espaço para o que realmente importa: apenas 158 lotes amplos de 900 a 1.300 m² com lazer integrado à mata na GO-462.',
    shortDescription:
      'Condomínio fechado de lazer planejado da Rizzo Urbanismo na GO-462 (Santo Antônio de Goiás), com terrenos de 812 / 900 m² a 1.334 m², Córrego Barroso preservado e parcelas a partir de R$ 523,37*.',
    quickBullets: [
      'Exclusivo: apenas 158 lotes amplos (900 m² a 1.300 m²+)',
      'Realização Rizzo Urbanismo às margens da GO-462',
      '3 min de Sto. Antônio · 18 min UFG · Parcelas a partir de R$ 523,37*',
    ],
    summary: [
      'Desenvolvido pela tradicional Rizzo Urbanismo (+80 empreendimentos entregues), o Gran Reserva Itália foi concebido para famílias que sonham com quintal amplo para piscina, pomar, casa na árvore, espaço gourmet e fogão a lenha, sem abrir mão da segurança de portaria e da proximidade de Goiânia.',
      'Localizado diretamente às margens da GO-462 (prevista para duplicação) — a 3 minutos de Santo Antônio de Goiás, 12 minutos da gastronomia italiana de Nova Veneza, 18 minutos do Campus II da UFG e 25 minutos do Shopping Passeio das Águas — conta com baixa densidade (apenas 158 unidades em 6 quadras) e terrenos que vão de 812 m² / 900 m² até 1.334 m².',
      'Na borda oeste, preserva a mata ciliar exuberante do Córrego Barroso, integrando área de lazer com quadra poliesportiva, quadras de areia para beach tennis e futevôlei, playground colorido em piso emborrachado, estação de ginástica ao ar livre e praça de convivência com pergolados.',
    ],
    priceHighlight: 'Parcelas a partir de R$ 523,37*',
    priceDetail:
      'Terrenos de 812 / 900 m² a 1.334 m² (m² médio R$ 240,99) · Tabela Out/2026',
    priceLegal:
      '*Ref. Tabela 01 Gran Reserva Itália 01/10/2026 — Rizzo Urbanismo (Qd. 05, Lote 17A, 812,98 m², valor R$ 201.619,04: sinal 11% + 240 mensais Gradiente de R$ 523,37 c/ 40 balões semestrais, ou R$ 747,67 sem balão; lotes de 900 m²+ a partir de R$ 532,63* c/ balão). Sujeito à disponibilidade.',
    metrics: [
      { label: 'BAIXA DENSIDADE', value: '158 lotes', sub: 'exclusividade em 6 quadras' },
      { label: 'METRAGEM AMPLA', value: '900–1.300 m²', sub: 'unidades de 812 a 1.334 m²' },
      { label: 'LOCALIZAÇÃO', value: '18 min UFG', sub: '3 min Sto. Antônio · 12 min N. Veneza' },
      { label: 'CONDIÇÃO', value: 'R$ 523,37*', sub: 'parcelas a partir · Rizzo Urbanismo' },
    ],
    compare: {
      perfil: 'Terrenos de 900 a 1.300 m² com menor ticket total e assinatura Rizzo Urbanismo',
      lotes: 'Apenas 158 lotes',
      metragem: '812 / 900 a 1.334 m²',
      diferencial: 'Quintais gigantes na GO-462, mata do Córrego Barroso e 12 min de Nova Veneza',
      condicao: 'Parcelas a partir de R$ 523,37*',
    },
    tags: ['Condomínio Fechado', 'Santo Antônio de Goiás', 'Lotes Grandes', 'Parcela Acessível', 'Investimento'],
    goals: ['Moradia', 'Investimento'],
    cover: '/empreendimentos/gran-reserva-italia/01-portaria.webp',
    coverAlt:
      'Pórtico de entrada do Condomínio Gran Reserva Itália na rodovia GO-462 em Santo Antônio de Goiás',
    implantationImage: '/empreendimentos/gran-reserva-italia/09-implantacao.webp',
    implantationNote:
      'Implantação oficial das 6 quadras (158 lotes de 812 a 1.334 m²) entre a rodovia GO-462 ao leste e a mata nativa preservada do Córrego Barroso ao oeste.',
    tour360Url: null,
    gallery: [
      {
        src: '/empreendimentos/gran-reserva-italia/01-portaria.webp',
        title: 'Portaria com controle de acesso na GO-462',
        caption: 'Chegada direta pelo asfalto a apenas 3 minutos de Santo Antônio de Goiás.',
      },
      {
        src: '/empreendimentos/gran-reserva-italia/02-aerea-lazer-total.webp',
        title: 'Complexo de lazer integrado à mata do Córrego Barroso',
        caption: 'Quadra poliesportiva, areia, playground, academia ao ar livre e quiosques.',
      },
      {
        src: '/empreendimentos/gran-reserva-italia/03-aerea-lazer.webp',
        title: 'Praça de convivência com pergolados floridos',
        caption: 'Espaço arborizado para encontros de fim de semana em família.',
      },
      {
        src: '/empreendimentos/gran-reserva-italia/05-quadra-areia.webp',
        title: 'Quadras de Areia iluminadas',
        caption: 'Beach tennis, futevôlei e vôlei cercados pelo verde.',
      },
      {
        src: '/empreendimentos/gran-reserva-italia/06-estacao-ginastica.webp',
        title: 'Estação de Ginástica ao ar livre',
        caption: 'Equipamentos ergonômicos com estacionamento de apoio no lazer.',
      },
      {
        src: '/empreendimentos/gran-reserva-italia/07-playground.webp',
        title: 'Playground infantil em piso emborrachado',
        caption: 'Segurança e diversão ao ar livre para as crianças.',
      },
      {
        src: '/empreendimentos/gran-reserva-italia/08-fotomontagem.webp',
        title: 'Fotomontagem aérea real da gleba na GO-462',
        caption: 'Apenas 158 terrenos amplos a 18 min da UFG e 25 min do Passeio das Águas.',
      },
    ],
    amenities: [
      'Portaria com controle de acesso direto às margens da GO-462',
      'Apenas 158 lotes amplos (de 812 m² / 900 m² até 1.334 m²)',
      'Mata nativa preservada às margens do Córrego Barroso',
      'Quadra Poliesportiva iluminada',
      'Quadras de Areia para beach tennis e futevôlei',
      'Praça de convivência com pergolados e mesas ao ar livre',
      'Playground infantil completo sobre piso emborrachado',
      'Estação de Ginástica ao ar livre e estacionamento no lazer',
    ],
    distances: [
      { time: 'Ao lado', place: 'Rodovia GO-462 (eixo de futura duplicação)' },
      { time: '3 min', place: 'Santo Antônio de Goiás' },
      { time: '12 min', place: 'Nova Veneza' },
      { time: '18 min', place: 'Campus II da UFG (Samambaia)' },
      { time: '25 min', place: 'Shopping Passeio das Águas e Havan' },
    ],
    legal: {
      incorporadoras:
        'Rizzo Urbanismo — Leonardo Rizzo Participações Imobiliárias Ltda (+80 cases no portfólio).',
      registro:
        'Registro de Incorporação (RI) sob o R-6 da Matrícula nº 78 no Cartório de Registro de Imóveis competente da comarca.',
      entrega: 'Consulte o cronograma físico e as unidades livres da Tabela 01 Outubro/2026.',
      address: 'Rodovia GO-462, Santo Antônio de Goiás – GO',
      disclaimer:
        'Imagens meramente ilustrativas. Áreas comuns entregues conforme Memorial Descritivo e contrato.',
    },
    whatsappMessage:
      'Olá, Thony! Vi o Condomínio Gran Reserva Itália (lotes de 900 a 1.300 m² na GO-462, parcelas a partir de R$ 523,37*) e quero receber a tabela da Rizzo Urbanismo.',
    bookWhatsappMessage:
      'Olá, Thony! Pode me enviar o Book Digital e a Tabela Outubro/2026 dos 158 lotes do Gran Reserva Itália?',
    seoTitle:
      'Gran Reserva Itália Santo Antônio de Goiás | Lotes 900 a 1.300 m² Rizzo Urbanismo',
    seoDescription:
      'Condomínio fechado Gran Reserva Itália (Rizzo Urbanismo) na GO-462, a 3 min de Santo Antônio de Goiás e 18 min da UFG: lotes amplos de 900 a 1.300 m² com parcelas a partir de R$ 523,37*.',
    faqs: [
      [
        'Qual é o diferencial de tamanho dos lotes no Gran Reserva Itália?',
        'Diferente dos loteamentos convencionais de 250 m², o Gran Reserva Itália oferece apenas 158 lotes amplos entre 812 m² / 900 m² e 1.334 m², ideais para construir casa espaçosa com lazer privativo, pomar e jardim.',
      ],
      [
        'Quanto tempo leva do Gran Reserva Itália até Goiânia e Nova Veneza?',
        'Pelo acesso asfaltado da GO-462 são apenas 3 minutos até Santo Antônio de Goiás, 12 minutos até Nova Veneza, 18 minutos até o Campus II da UFG e cerca de 25 minutos até o Shopping Passeio das Águas.',
      ],
      [
        'Qual é a incorporadora e o registro do Gran Reserva Itália?',
        'É uma realização da Rizzo Urbanismo (+80 empreendimentos), com Registro de Incorporação sob o R-6 da matrícula nº 78 e parcelas referenciais a partir de R$ 523,37* na Tabela Outubro/2026.',
      ],
    ],
  },

  {
    id: 'parque-universitario',
    slug: 'parque-universitario-goiania',
    addedAt: '2026-11-21T10:00:00Z',
    featuredInPopup: false,
    emailLoopGif: '/email/loop-parque.gif',
    popupVideo: '/email/popup-loop.mp4',
    popupHook:
      'Lançamento em Goiânia ao lado da UFG: lotes residenciais e comerciais a partir de 270 m² com +48 mil m² de natureza e lazer a partir de R$ 990/m².',
    name: 'Residencial Parque Universitário',
    shortName: 'Parque Universitário',
    badge: 'LANÇAMENTO · GOIÂNIA CAPITAL · COLADO À UFG',
    modality: 'Loteamento Aberto',
    usage: 'Residencial e Comercial',
    hasCommercial: true,
    hasHouseOption: false,
    cartorioTag: '2º CRI Goiânia · Matrícula R-12 70.380',
    city: 'Goiânia',
    region: 'Goiânia · Ao lado da UFG',
    regionFilter: 'Goiânia · Região Norte (UFG)',
    locationLine: 'Região Norte de Goiânia · Vizinho à UFG Campus Samambaia',
    developers: 'Landcorp Participações e Ética Urbanismo',
    tagline: 'Ao lado da UFG, em uma das regiões mais valorizadas de Goiânia.',
    shortDescription:
      'Loteamento planejado na capital com 528 lotes residenciais e comerciais a partir de 270 m², registro no 2º CRI de Goiânia e mais de 48 mil m² de natureza e lazer.',
    quickBullets: [
      '480 lotes residenciais + 48 comerciais (270 m²+)',
      'Colado ao Campus Samambaia da UFG em Goiânia',
      'Decreto 108/2026 · 9 min Passeio das Águas',
    ],
    summary: [
      'O Residencial Parque Universitário está localizado na região Norte de Goiânia, literalmente vizinho à Universidade Federal de Goiás (UFG — Campus Samambaia), com acesso facilitado pela Av. Esperança, Alameda Flamboyant e Perimetral Norte.',
      'Desenvolvido pela Landcorp Participações e pela Ética Urbanismo (Norte Empreendimentos Imobiliários Ltda), o empreendimento reúne 528 lotes (480 residenciais e 48 comerciais) em uma área de 153,8 mil m², preservando mais de 48 mil m² de área verde e lazer ao ar livre.',
      'Aprovado pelo Decreto Municipal nº 108/2026 da Prefeitura de Goiânia e registrado sob o R-12 da matrícula nº 70.380 no 2º CRI de Goiânia, reúne altíssimo potencial de valorização e liquidez tanto para moradia quanto para renda estudantil e comércio local.',
    ],
    priceHighlight: 'A partir de R$ 990/m²',
    priceDetail: 'Lotes a partir de 270 m² · Parcelamento direto em até 240x + balões anuais',
    priceLegal:
      'Ref. Tabela Price 0,6% a.m. (Nov/2026). Valores e disponibilidade sujeitos à tabela vigente da incorporadora no momento da consulta.',
    metrics: [
      { label: 'TOTAL DE LOTES', value: '528', sub: '480 res. + 48 com.' },
      { label: 'METRAGEM', value: '270 m²+', sub: 'residenciais e comerciais' },
      { label: 'NATUREZA E LAZER', value: '+48 mil m²', sub: 'em 153,8 mil m² totais' },
      { label: 'CONDIÇÃO', value: 'R$ 990/m²', sub: 'a partir · consulte tabela' },
    ],
    compare: {
      perfil: 'Capital, UFG e alta liquidez sem taxa de condomínio (morar ou investir)',
      lotes: '528 (480 res. + 48 com.)',
      metragem: 'A partir de 270 m²',
      diferencial: 'Ao lado da UFG + 48 lotes comerciais + 48 mil m² verde',
      condicao: 'A partir de R$ 990/m²',
    },
    tags: ['Investimento', 'Moradia', 'Lote Comercial', 'Goiânia Capital'],
    goals: ['Investimento', 'Moradia', 'Lote Comercial'],
    cover: '/empreendimentos/parque-universitario/01-aerea-ufg.webp',
    coverAlt:
      'Vista aérea panorâmica do Residencial Parque Universitário em Goiânia, ao lado do Campus Samambaia da UFG',
    implantationImage: '/empreendimentos/parque-universitario/09-implantacao.webp',
    implantationNote:
      'Implantação oficial em 17 quadras: 480 lotes residenciais, 48 lotes comerciais estratégicos e grande reserva de mata preservada.',
    tour360Url: null,
    gallery: [
      {
        src: '/empreendimentos/parque-universitario/01-aerea-ufg.webp',
        title: 'Vista aérea junto à UFG',
        caption: 'Localização consolidada na Região Norte de Goiânia, ao lado do Campus Samambaia.',
      },
      {
        src: '/empreendimentos/parque-universitario/02-aerea-quadras.webp',
        title: 'Implantação urbana e paisagismo',
        caption: 'Ruas arborizadas com ipês, quadras planejadas e vista para o horizonte de Goiânia.',
      },
      {
        src: '/empreendimentos/parque-universitario/03-infraestrutura.webp',
        title: 'Infraestrutura completa',
        caption: 'Pavimentação asfáltica, drenagem pluvial, água tratada, rede de esgoto e iluminação.',
      },
      {
        src: '/empreendimentos/parque-universitario/04-praca-aerea.webp',
        title: 'Praça de lazer e estacionamento',
        caption: 'Convivência ao ar livre integrada à mata preservada do empreendimento.',
      },
      {
        src: '/empreendimentos/parque-universitario/05-academia-ar-livre.webp',
        title: 'Academia ao ar livre sob a copa das árvores',
        caption: 'Espaços de saúde e descanso em meio ao verde nativo.',
      },
      {
        src: '/empreendimentos/parque-universitario/06-estacao-ginastica.webp',
        title: 'Estação de ginástica e pista de caminhada',
        caption: 'Calçadas acessíveis com piso tátil, bicicletário e equipamentos funcionais.',
      },
      {
        src: '/empreendimentos/parque-universitario/07-playground.webp',
        title: 'Playground completo',
        caption: 'Área infantil equipada em madeira e piso seguro para toda a família.',
      },
      {
        src: '/empreendimentos/parque-universitario/08-pet-place.webp',
        title: 'Pet Place cercado',
        caption: 'Espaço dedicado ao lazer e convivência dos pets com circuitos e bancos.',
      },
    ],
    amenities: [
      'Mais de 48 mil m² de natureza e lazer',
      'Praça de Lazer arborizada',
      'Estação de Ginástica ao ar livre',
      'Pista de Caminhada acessível',
      'Playground infantil completo',
      'Pet Place cercado',
      'Quiosque de apoio com lavabos',
      'Estacionamento na área de lazer',
      '48 lotes comerciais planejados',
      'Infraestrutura completa (asfalto, drenagem, água, esgoto e iluminação)',
    ],
    distances: [
      { time: 'Ao lado', place: 'UFG — Campus Samambaia' },
      { time: '4 min', place: 'Villagio Toscana' },
      { time: '5 min', place: 'Clube Kaikan e GO-080' },
      { time: '6 min', place: 'Av. Perimetral Norte' },
      { time: '6 min', place: 'Atacadão Dia a Dia e CSF Itatiaia' },
      { time: '9 min', place: 'Passeio das Águas Shopping' },
      { time: '12 min', place: 'Aeroporto Santa Genoveva' },
      { time: '15 min', place: 'BR-153 e Araguaia Shopping' },
    ],
    legal: {
      incorporadoras:
        'Landcorp Participações e Ética Urbanismo (Grupo Ética — 34 anos) · Vendedora: Norte Empreendimentos Imobiliários Ltda (CNPJ 39.830.975/0001-82).',
      registro:
        'Aprovado pela Prefeitura de Goiânia conforme Decreto nº 108 de 06/07/2026 · Registrado sob R-08 e R-12 da Matrícula nº 70.380 no Cartório de Registro de Imóveis da 2ª Circunscrição de Goiânia – GO.',
      entrega: 'Consulte o cronograma atualizado de obras e espelho de unidades disponíveis.',
      address: 'Região Norte · Av. Esperança / Alameda Flamboyant, Goiânia – GO',
      disclaimer:
        'Perspectivas artísticas ilustrativas. Condições comerciais, espelho de disponibilidade e memorial descritivo confirmados no atendimento.',
    },
    whatsappMessage:
      'Olá, Thony! Quero receber o espelho de lotes disponíveis, a tabela atualizada e agendar visita ao Residencial Parque Universitário (ao lado da UFG).',
    bookWhatsappMessage:
      'Olá, Thony! Pode me enviar a apresentação completa e o mapa de lotes disponíveis do Residencial Parque Universitário?',
    seoTitle: 'Residencial Parque Universitário Goiânia | Lotes ao lado da UFG',
    seoDescription:
      'Terrenos residenciais e comerciais a partir de 270 m² ao lado da UFG Campus Samambaia em Goiânia (Decreto 108/2026, 2º CRI Goiânia 70.380). 528 lotes e +48 mil m² de verde a partir de R$ 990/m².',
    faqs: [
      [
        'Onde fica exatamente o Residencial Parque Universitário e qual é o registro?',
        'Fica na Região Norte de Goiânia, vizinho ao Campus Samambaia da UFG, aprovado pelo Decreto Municipal nº 108/2026 e registrado sob o R-12 da matrícula nº 70.380 no 2º CRI de Goiânia.',
      ],
      [
        'O Parque Universitário tem lotes comerciais além de residenciais?',
        'Sim. São 528 lotes no total, divididos em 480 lotes residenciais e 48 lotes comerciais a partir de 270 m², ideais para atender à demanda de serviços e moradia do entorno da UFG.',
      ],
      [
        'Qual é o valor de referência e como consultar os lotes disponíveis?',
        'Os terrenos partem de R$ 990 o metro quadrado (conforme tabela e unidade), com planos diretos de entrada facilitada e até 240 parcelas mensais + balões anuais.',
      ],
    ],
  },

  {
    id: 'terravi-ipes',
    slug: 'condominio-terravi-ipes-goianira',
    addedAt: '2026-11-21T09:00:00Z',
    featuredInPopup: false,
    emailLoopGif: '/email/loop-terravi.gif',
    popupVideo: '/email/popup-loop.mp4',
    popupHook:
      'Condomínio clube em Goianira com +30 itens de lazer, 115 mil m² de área verde, Tour Virtual 360° e parcelas referenciais a partir de R$ 697,76*.',
    name: 'Condomínio Horizontal Terraví Ipês',
    shortName: 'Terraví Ipês',
    badge: 'CONDOMÍNIO CLUBE · TOUR 360°',
    modality: 'Condomínio Fechado',
    usage: 'Residencial · Acesso Controlado',
    hasCommercial: false,
    hasHouseOption: false,
    cartorioTag: 'CRI Goianira · Matrícula R-4 50.510',
    city: 'Goianira',
    region: 'Goianira · Eixo GO-070',
    regionFilter: 'Goianira · Eixo GO-070',
    locationLine: 'Goianira – GO · Acesso rápido pela GO-070 (15 min do Portal Shopping)',
    developers: 'Terrano Urbanismo',
    tagline: 'Mais de 30 itens de lazer, 115 mil m² de área verde e portaria inteligente.',
    shortDescription:
      'Condomínio fechado completo em Goianira com 578 lotes (230 a 482 m²), parque aquático com borda infinita, Arena Gamer, carregador elétrico e Tour 360°.',
    quickBullets: [
      '+30 itens de lazer + piscina borda infinita',
      '+115 mil m² de área verde e 5 pomares',
      'Tour Virtual 360° · 15 min do Portal Shopping',
    ],
    summary: [
      'O Condomínio Horizontal Terraví Ipês, realização da Terrano Urbanismo, traz para o eixo de valorização da GO-070 em Goianira o padrão de condomínio clube completo: são mais de 30 itens de lazer centralizados e mais de 115 mil m² de área verde — o equivalente a 16 campos de futebol.',
      'Projetado com portaria inteligente 24 horas, piscina com borda infinita, parque aquático infantil, academia equipada, Arena Gamer, espaço para minimercado, carregador para carro elétrico, 5 pomares e trilha ecológica, une segurança, natureza e conveniência no dia a dia.',
      'Na 1ª etapa, oferece lotes de 230 m² a 482 m² com entrega prevista para julho de 2029 e condições promocionais vigentes na Tabela Black (parcelamento linear, plano balão ou 36x fixas).',
    ],
    priceHighlight: 'Parcelas a partir de R$ 697,76*',
    priceDetail: 'Lotes 230 a 482 m² · Tabela Black Nov/26 (Gradiente, Price ou 36x fixas)',
    priceLegal:
      '*Ref. Tabela Black Terraví Gradiente, plano balão 0,59% + IPCA. Consulte unidade e vigência atualizada no WhatsApp.',
    metrics: [
      { label: 'TOTAL DE LOTES', value: '578', sub: 'em 24 quadras (2 etapas)' },
      { label: 'METRAGEM (1ª ETAPA)', value: '230–482 m²', sub: 'entrega prevista jul/2029' },
      { label: 'ÁREA VERDE', value: '+115 mil m²', sub: 'trilha ecológica + 5 pomares' },
      { label: 'CLUBE PRIVATIVO', value: '+30 itens', sub: 'com Tour Virtual 360°' },
    ],
    compare: {
      perfil: 'Condomínio clube completo para família e lazer resort em Goianira',
      lotes: '578 lotes (2 etapas)',
      metragem: '230 a 482 m²',
      diferencial: '+30 itens de lazer, 115 mil m² verde e Tour 360°',
      condicao: 'Parcelas a partir de R$ 697,76*',
    },
    tags: ['Condomínio Fechado', 'Tour 360°', 'Moradia', 'Lazer Completo'],
    goals: ['Moradia', 'Investimento', 'Tour 360°'],
    cover: '/empreendimentos/terravi-ipes/01-portaria.webp',
    coverAlt:
      'Portaria inteligente do Condomínio Horizontal Terraví Ipês em Goianira rodeada por ipês floridos',
    implantationImage: '/empreendimentos/terravi-ipes/10-implantacao.webp',
    implantationNote:
      'Implantação oficial em 2 etapas com clube privativo centralizado, 21 setores numerados de lazer/serviços e cinturão de mata preservada.',
    tour360Url: 'https://tour.panoee.net/6928e2958cec5a493327c559',
    gallery: [
      {
        src: '/empreendimentos/terravi-ipes/01-portaria.webp',
        title: 'Portaria inteligente 24h',
        caption: 'Controle de acesso moderno, eclusas de segurança e paisagismo com ipês.',
      },
      {
        src: '/empreendimentos/terravi-ipes/02-parque-aquatico.webp',
        title: 'Parque aquático e piscina borda infinita',
        caption: 'Piscina adulto com borda infinita, piscina infantil, deck e pergolado.',
      },
      {
        src: '/empreendimentos/terravi-ipes/03-vista-geral.webp',
        title: 'Vista panorâmica e 115 mil m² de verde',
        caption: 'Integração completa com a natureza do cerrado e clube centralizado.',
      },
      {
        src: '/empreendimentos/terravi-ipes/04-espaco-gourmet.webp',
        title: 'Espaço Gourmet',
        caption: 'Ambiente equipado com churrasqueira e varanda voltada ao jardim.',
      },
      {
        src: '/empreendimentos/terravi-ipes/05-espaco-luau.webp',
        title: 'Espaço Luau',
        caption: 'Praça do fogo em pedra natural e deck para noites entre amigos.',
      },
      {
        src: '/empreendimentos/terravi-ipes/06-academia.webp',
        title: 'Academia equipada',
        caption: 'Sala climatizada com amplos panos de vidro voltados para o clube.',
      },
      {
        src: '/empreendimentos/terravi-ipes/07-arena-gamer.webp',
        title: 'Arena Gamer e Espaço Conviver',
        caption: 'Ambiente jovem com estações gamer, salão de jogos e brinquedoteca.',
      },
      {
        src: '/empreendimentos/terravi-ipes/08-campo-society.webp',
        title: 'Campo Society e complexo esportivo',
        caption: 'Campo iluminado, quadra poliesportiva e quadras de areia.',
      },
      {
        src: '/empreendimentos/terravi-ipes/09-carregador-ev.webp',
        title: 'Carregador de carro elétrico',
        caption: 'Infraestrutura moderna com energia solar nas áreas comuns e ponto EV.',
      },
    ],
    amenities: [
      'Portaria inteligente com segurança 24h',
      'Mais de 115 mil m² de área verde + Trilha Ecológica',
      'Piscina com borda infinita e Parque Aquático infantil',
      'Academia equipada e Estação de Ginástica',
      'Espaço Gourmet, Espaço Família e Praça de Eventos',
      'Espaço Luau, Redário, Estar dos Ipês e Jabuticabeiras',
      'Espaço Conviver: Arena Gamer, Salão de Jogos e Brinquedoteca',
      'Campo Society, Quadra Poliesportiva e Quadras de Areia',
      'Playground / Vila da Brincadeira e Pet Place',
      'Espaço para Minimercado e Wi-Fi na área do clube',
      'Carregador para veículos elétricos e calibrador de pneus',
      '5 Pomares, Cantinho da Horta e Energia Solar no clube',
    ],
    distances: [
      { time: '3 min', place: 'Restaurante Flor da Roça' },
      { time: '5 min', place: 'Max Atacadão' },
      { time: '15 min', place: 'Portal Shopping' },
      { time: '30 min', place: 'Passeio das Águas Shopping' },
      { time: 'Próximo', place: 'HUGOL e Hospital Ruy Azeredo' },
      { time: 'Próximo', place: 'Colégio da Polícia Militar e UniAlfa' },
      { time: 'Próximo', place: 'Costa Atacadão e Assaí Atacadista' },
      { time: 'Acesso direto', place: 'Rodovia GO-070' },
    ],
    legal: {
      incorporadoras: 'Terrano Urbanismo · SPE Goianira Empreendimentos Imobiliários Ltda',
      registro:
        'Decreto Municipal nº 170/2025 (Goianira-GO) · Registro R-4 da matrícula nº 50.510 no CRI de Goianira.',
      entrega: 'Previsão de entrega da 1ª etapa: Julho/2029.',
      address:
        'Continuação da Rua PL 26 (Loteamento Residencial Planalto), Goianira – GO · CEP 75.373-899',
      disclaimer:
        'Imagens e perspectivas ilustrativas. Áreas comuns entregues conforme Memorial Descritivo e Enxoval das Áreas de Lazer. Tabela sujeita à vigência e disponibilidade.',
    },
    whatsappMessage:
      'Olá, Thony! Vi o Condomínio Terraví Ipês (Goianira) no site e quero receber a Tabela atualizada e o Book Digital.',
    bookWhatsappMessage:
      'Olá, Thony! Pode me enviar o Book Digital (53 páginas) e a tabela de lotes disponíveis do Condomínio Terraví Ipês?',
    seoTitle: 'Condomínio Horizontal Terraví Ipês Goianira | Lotes com +30 Itens de Lazer',
    seoDescription:
      'Condomínio fechado Terraví Ipês em Goianira (GO-070): lotes de 230 a 482 m², +115 mil m² de área verde, +30 itens de lazer, piscina borda infinita e Tour 360°.',
    faqs: [
      [
        'O Condomínio Terraví Ipês já possui registro em cartório?',
        'Sim. Foi aprovado pelo Decreto Municipal nº 170/2025 da Prefeitura de Goianira e está registrado sob o R-4 da matrícula nº 50.510 no Cartório de Registro de Imóveis de Goianira.',
      ],
      [
        'Qual é o tamanho dos lotes e a previsão de entrega?',
        'Na 1ª etapa há lotes de 230 m² a 482 m² (578 lotes no projeto completo em 24 quadras), com entrega prevista da 1ª etapa para julho de 2029.',
      ],
      [
        'Posso conhecer o Terraví Ipês virtualmente antes de ir ao local?',
        'Sim! Esta página traz o Tour Virtual 360° oficial para você explorar portaria, piscinas e áreas comuns, além do atendimento direto com Thony para visita presencial.',
      ],
    ],
  },

  {
    id: 'flora-nogueira',
    slug: 'residencial-flora-nogueira-goianira',
    addedAt: '2026-11-21T07:00:00Z',
    featuredInPopup: false,
    emailLoopGif: '/email/loop-flora.gif',
    popupVideo: '/email/popup-loop.mp4',
    popupHook:
      'Obras avançadas já entregues em Goianira (asfalto, meio-fio e drenagem): 468 lotes de 231 a 502 m² com parcelas referenciais a partir de R$ 481,76*.',
    name: 'Residencial Flora Nogueira',
    shortName: 'Flora Nogueira',
    badge: 'OBRAS ENTREGUES · LOTEAMENTO ABERTO',
    modality: 'Loteamento Aberto',
    usage: 'Residencial · Sem Taxa de Condomínio',
    hasCommercial: false,
    hasHouseOption: false,
    cartorioTag: 'CRI Goianira · Matrícula R-4 50.000',
    city: 'Goianira',
    region: 'Goianira · 900 m da GO-070',
    regionFilter: 'Goianira · Eixo GO-070',
    locationLine: 'Goianira – GO · A 900 m da GO-070, ao lado do Residencial Triunfo',
    developers: 'MAC Empreendimentos e +VGV Brasil',
    tagline: 'Um lugar para ver a vida florescer — com asfalto, meio-fio e galeria já entregues.',
    shortDescription:
      'Loteamento aberto em Goianira com 468 lotes de 231 a 502 m² (11 m de frente), obras avançadas, 14 mil m² de área verde e parcelas a partir de R$ 481,76*.',
    quickBullets: [
      'Asfalto, meio-fio e galeria pluvial já entregues',
      'Sem taxa de condomínio · 11 m de frente (231–502 m²)',
      'Parcelas a partir de R$ 481,76* · 900 m da GO-070',
    ],
    summary: [
      'O Residencial Flora Nogueira é um lançamento da MAC Empreendimentos com gestão comercial da +VGV Brasil, localizado a 900 metros da GO-070 em Goianira, ao lado do Residencial Triunfo e cercado por bairros consolidados como Limoeiro, Vila Isabel e Florença, além dos condomínios Pinheiros e Rosa de Leiria.',
      'São 468 terrenos (Etapas 1 e 2) a partir de 231 m² com 11 metros de frente (até 502 m²), já com asfalto, meio-fio e galeria pluvial entregues — além de energia elétrica, iluminação pública, água potável e câmeras de segurança no parque.',
      'Com mais de 14 mil m² de área verde preservada, parque linear, quadra poliesportiva, academia ao ar livre, playground e pista de caminhada, une a parcela mais acessível da seleção à forte valorização de Goianira (crescimento econômico de 36,2% nos últimos 5 anos segundo dados MTE 2025).',
    ],
    priceHighlight: 'Parcelas a partir de R$ 481,76*',
    priceDetail: 'Lotes 231 a 502 m² (11 m de frente) · Asfalto, meio-fio e galeria entregues',
    priceLegal:
      '*Ref. Lâmina comercial MAC 15/01/2026 (Qd 02 Lt 02, 231 m²: 240 mensais + 20 anuais, juros 6,2% a.a. + IPCA). Sujeito à disponibilidade de tabela.',
    metrics: [
      { label: 'TOTAL DE LOTES', value: '468', sub: 'Etapas 1 e 2 · loteamento aberto' },
      { label: 'METRAGEM', value: '231–502 m²', sub: 'frente padrão de 11 m' },
      { label: 'OBRAS ENTREGUES', value: 'Asfalto', sub: 'meio-fio e galeria pluvial prontos' },
      { label: 'ÁREA VERDE', value: '+14 mil m²', sub: 'parque linear e praça equipada' },
    ],
    compare: {
      perfil: 'Parcela mais acessível sem condomínio + infraestrutura já adiantada',
      lotes: '468 lotes (Etapas 1 e 2)',
      metragem: '231 a 502 m² (11 m frente)',
      diferencial: 'Asfalto/meio-fio/galeria entregues + 14 mil m² verde',
      condicao: 'Parcelas a partir de R$ 481,76*',
    },
    tags: ['Obras Avançadas', 'Parcela Acessível', 'Investimento', 'Moradia'],
    goals: ['Obras Avançadas', 'Investimento', 'Moradia'],
    cover: '/empreendimentos/flora-nogueira/01-drone.webp',
    coverAlt:
      'Vista aérea real de drone do Residencial Flora Nogueira em Goianira cercado por bairros consolidados',
    implantationImage: '/empreendimentos/flora-nogueira/06-implantacao.webp',
    implantationNote:
      'Implantação oficial em 9 quadras com lotes padrão de 231 m² (11 m de frente) e parque linear de 14 mil m² na borda leste.',
    tour360Url: null,
    gallery: [
      {
        src: '/empreendimentos/flora-nogueira/01-drone.webp',
        title: 'Vista aérea real em Goianira',
        caption: 'Inserido junto a bairros consolidados a apenas 900 m da GO-070.',
      },
      {
        src: '/empreendimentos/flora-nogueira/02-quadra-praca.webp',
        title: 'Quadra poliesportiva e parque',
        caption: 'Esporte e convivência em frente aos 14 mil m² de área verde preservada.',
      },
      {
        src: '/empreendimentos/flora-nogueira/03-playground-academia.webp',
        title: 'Playground e academia ao ar livre',
        caption: 'Praça equipada para crianças, adultos e caminhadas ao ar livre.',
      },
      {
        src: '/empreendimentos/flora-nogueira/04-praca-aerea.webp',
        title: 'Vista superior do parque linear',
        caption: 'Integração planejada entre lazer público monitorado por câmeras e mata nativa.',
      },
      {
        src: '/empreendimentos/flora-nogueira/05-satelite.webp',
        title: 'Integração urbana no entorno',
        caption: 'Conectado ao Residencial Triunfo, Limoeiro, Florença, Pinheiros e Rosa de Leiria.',
      },
    ],
    amenities: [
      'Obras avançadas: asfalto, meio-fio e galeria pluvial já entregues',
      'Energia elétrica, iluminação pública e água potável',
      'Mais de 14 mil m² de área verde preservada',
      'Parque linear com pista de caminhada',
      'Quadra poliesportiva equipada',
      'Academia ao ar livre e Playground',
      'Câmeras de segurança no parque',
      'Lotes com 11 metros de frente (231 a 502 m²)',
    ],
    distances: [
      { time: '2 min', place: 'UBS Limoeiro' },
      { time: '9 min', place: 'Atacarejo Batista e Max Atacadão' },
      { time: '9 min', place: 'Colégio da Polícia Militar' },
      { time: '13 min', place: 'Centro de Goianira e Vapt Vupt' },
      { time: '16 min', place: 'Costa Atacadão' },
      { time: '18 min', place: 'HUGOL' },
      { time: '19 min', place: 'Portal Shopping' },
      { time: '900 m', place: 'Rodovia GO-070' },
    ],
    legal: {
      incorporadoras: 'MAC Empreendimentos · Gestão comercial +VGV Brasil',
      registro:
        'Decretos Municipais nº 118/2025 e 147/2025 (Goianira-GO) · Registro R-4 da matrícula nº 50.000 no CRI de Goianira.',
      entrega: 'Obras avançadas — asfalto, meio-fio e galeria pluvial já executados.',
      address: 'Região do Limoeiro / ao lado do Residencial Triunfo, a 900 m da GO-070, Goianira – GO',
      disclaimer:
        'Imagens e perspectivas artísticas ilustrativas. Condições comerciais, financiamento e lotes disponíveis sujeitos à tabela vigente.',
    },
    whatsappMessage:
      'Olá, Thony! Quero receber mais informações e tabela atualizada do Residencial Flora Nogueira em Goianira.',
    bookWhatsappMessage:
      'Olá, Thony! Pode me enviar o Book Digital (17 páginas) e os lotes disponíveis do Residencial Flora Nogueira?',
    seoTitle: 'Residencial Flora Nogueira Goianira | Lotes a partir de 231 m² perto da GO-070',
    seoDescription:
      'Loteamento aberto Flora Nogueira em Goianira (900 m da GO-070): 468 lotes de 231 a 502 m², asfalto e drenagem já entregues, 14 mil m² de área verde e parcelas a partir de R$ 481,76*.',
    faqs: [
      [
        'O Residencial Flora Nogueira é loteamento aberto ou condomínio fechado?',
        'É um loteamento aberto sem taxa de condomínio, com infraestrutura completa e área verde preservada de mais de 14 mil m² equipada com praça, quadra poliesportiva, academia ao ar livre, playground e câmeras no parque.',
      ],
      [
        'Qual é o estágio atual das obras do Flora Nogueira?',
        'As obras estão avançadas: asfalto, meio-fio e galeria pluvial já foram entregues. Consulte Thony para visitar o local e ver a estrutura de perto.',
      ],
      [
        'O Flora Nogueira possui registro no Cartório de Imóveis?',
        'Sim. Foi aprovado pelos Decretos Municipais nº 118/2025 e 147/2025 de Goianira e está registrado sob o R-4 da matrícula nº 50.000 no CRI de Goianira.',
      ],
    ],
  },
];

export function waLink(message, number = WHATSAPP_DEFAULT) {
  const clean = String(number || WHATSAPP_DEFAULT).replace(/\D/g, '');
  return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`;
}

/**
 * REGRA AUTOMÁTICA DO POP-UP:
 * Retorna sempre o imóvel mais recente adicionado ao catálogo (ou marcado com `featuredInPopup: true`).
 * Quando um novo imóvel é adicionado a EMPREENDIMENTOS com `addedAt` mais novo,
 * ele assume automaticamente o destaque do Pop-up sem precisar alterar componentes visuais.
 */
export function getPopupFeaturedEmpreendimento(list = EMPREENDIMENTOS) {
  if (!Array.isArray(list) || list.length === 0) return null;
  const explicit = list.filter((item) => item.featuredInPopup);
  const pool = explicit.length > 0 ? explicit : list;
  const sorted = [...pool].sort((a, b) => {
    const ta = a.addedAt ? Date.parse(a.addedAt) : 0;
    const tb = b.addedAt ? Date.parse(b.addedAt) : 0;
    return tb - ta;
  });
  return sorted[0] || pool[pool.length - 1];
}
