// Testes de interação no site no ar (GitHub Actions): popup fecha pelo botão FECHAR em toda tela,
// e o topo da página não cobre a seção "Escolha a cidade". Salva prints em ./prints.
import { chromium, devices } from 'playwright-core';
import fs from 'node:fs';

const SITE = (process.env.SITE_URL || 'https://www.thonyoliveiraimoveis.online').replace(/\/$/, '');
const RAPIDO = process.env.MODO === 'rapido';
const TODAS_TELAS = [
  { name: 'iphone-se', width: 375, height: 560, mobile: true },
  { name: 'celular-360', width: 360, height: 640, mobile: true },
  { name: 'iphone-14', width: 390, height: 664, mobile: true },
  { name: 'android-grande', width: 412, height: 780, mobile: true },
  { name: 'tablet', width: 768, height: 1024, mobile: true },
  { name: 'notebook-baixo', width: 1280, height: 600, mobile: false },
  { name: 'notebook-1366', width: 1366, height: 657, mobile: false },
  { name: 'desktop-1920', width: 1920, height: 960, mobile: false },
];
// Modo rápido (diário): um celular e um notebook.
const TELAS = RAPIDO ? TODAS_TELAS.filter((t) => ['iphone-14', 'notebook-1366'].includes(t.name)) : TODAS_TELAS;
fs.mkdirSync('prints', { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
const falhas = [];
const ok = [];

for (const t of TELAS) {
  const ctx = await browser.newContext({
    viewport: { width: t.width, height: t.height },
    isMobile: t.mobile,
    hasTouch: t.mobile,
    userAgent: t.mobile ? devices['iPhone 13'].userAgent : undefined,
  });
  const page = await ctx.newPage();
  const erro = (m) => falhas.push(`${t.name} (${t.width}×${t.height}): ${m}`);
  try {
    await page.goto(SITE + '/', { waitUntil: 'load', timeout: 45000 });
    await page.waitForSelector('#thony-splash', { state: 'detached', timeout: 8000 }).catch(() => {});
    await page.waitForTimeout(500);

    // 1) Topo não pode cobrir o título da seção de busca.
    const sobreposicao = await page.evaluate(() => {
      const hero = document.querySelector('.hero');
      const h2 = document.querySelector('#busca h2');
      if (!hero || !h2) return null;
      return Math.round(hero.getBoundingClientRect().bottom - h2.getBoundingClientRect().top);
    });
    if (sobreposicao === null) erro('não achei .hero ou o título de #busca');
    else if (sobreposicao > 0) erro(`o topo cobre ${sobreposicao}px do título "Escolha a cidade"`);
    await page.locator('#busca').scrollIntoViewIfNeeded();
    await page.waitForTimeout(1200);
    await page.screenshot({ path: `prints/${t.name}-busca.png` });

    // 2) Abre o popup pelo botão flutuante e confere o FECHAR.
    if (await page.locator('.lead-popup-backdrop').count() === 0) {
      await page.locator('.popup-trigger-pill').click();
    }
    await page.waitForSelector('.lead-popup-close', { state: 'visible', timeout: 5000 });
    await page.waitForTimeout(700);
    await page.screenshot({ path: `prints/${t.name}-popup.png` });
    const r = await page.evaluate(() => {
      const b = document.querySelector('.lead-popup-close').getBoundingClientRect();
      const card = document.querySelector('.lead-popup-card').getBoundingClientRect();
      const cx = b.left + b.width / 2, cy = b.top + b.height / 2;
      const topo = document.elementFromPoint(cx, cy);
      return {
        b: { l: b.left, t: b.top, r: b.right, bo: b.bottom, w: b.width, h: b.height },
        card: { t: card.top, bo: card.bottom, h: card.height },
        vw: innerWidth, vh: innerHeight,
        clicavel: !!topo && !!topo.closest('.lead-popup-close'),
        scrollX: document.documentElement.scrollWidth > innerWidth + 1,
        titulo: (() => {
          const h = document.querySelector('#lead-popup-title');
          if (!h) return null;
          const t = h.getBoundingClientRect();
          const col = h.closest('.lead-popup-content')?.getBoundingClientRect() || card;
          const sob = !(t.right < b.left || t.left > b.right || t.bottom < b.top || t.top > b.bottom);
          return { cortado: t.top < col.top - 1, sobFechar: sob };
        })(),
      };
    });
    if (r.b.t < 0 || r.b.l < 0 || r.b.r > r.vw || r.b.bo > r.vh) erro(`FECHAR fora da tela (${JSON.stringify(r.b)})`);
    if (r.b.w < 44 || r.b.h < 44) erro(`FECHAR pequeno: ${Math.round(r.b.w)}×${Math.round(r.b.h)}px (mínimo 44×44)`);
    if (!r.clicavel) erro('FECHAR coberto por outro elemento');
    if (r.card.t < 0 || r.card.bo > r.vh + 1) erro(`cartão do popup passa da tela (topo ${Math.round(r.card.t)}, fim ${Math.round(r.card.bo)}, tela ${r.vh})`);
    if (r.scrollX) erro('rolagem lateral com o popup aberto');
    if (!r.titulo) erro('título do popup não encontrado');
    else {
      if (r.titulo.cortado) erro('título do popup cortado no topo ao abrir');
      if (r.titulo.sobFechar) erro('título do popup fica embaixo do botão FECHAR');
    }

    // 3) Clica no FECHAR (toque no celular) e confere que fechou.
    if (t.mobile) await page.locator('.lead-popup-close').tap();
    else await page.locator('.lead-popup-close').click();
    await page.waitForTimeout(500);
    if (await page.locator('.lead-popup-backdrop').count()) erro('popup não fechou ao clicar no FECHAR');

    // 4) Reabre e fecha pela tecla Esc (desktop) — e pelo fundo escuro.
    await page.locator('.popup-trigger-pill').click();
    await page.waitForSelector('.lead-popup-close', { state: 'visible', timeout: 5000 });
    await page.mouse.click(4, 4);
    await page.waitForTimeout(400);
    if (await page.locator('.lead-popup-backdrop').count()) erro('popup não fechou ao tocar no fundo escuro');

    if (!falhas.some((f) => f.startsWith(t.name + ' '))) {
      ok.push(`${t.name} (${t.width}×${t.height}): FECHAR ${Math.round(r.b.w)}×${Math.round(r.b.h)}px em (${Math.round(r.b.l)},${Math.round(r.b.t)}), cartão ${Math.round(r.card.h)}px de ${r.vh}px — fechou ✓`);
    }
  } catch (e) {
    erro(`falha no teste: ${e.message.split('\n')[0]}`);
    await page.screenshot({ path: `prints/${t.name}-erro.png` }).catch(() => {});
  }
  await ctx.close();
}

// 3) Botões de WhatsApp: cada clique ganha o código "Ref. TO-XXXXX" na mensagem e o clique é
//    enviado ao painel. O envio ao Worker é interceptado (não grava clique de teste no /dashboard)
//    e o wa.me não é aberto.
for (const alvo of [
  { nome: 'home', url: '/', slug: null },
  { nome: 'pagina-empreendimento', url: '/empreendimentos/condominio-pinheiros-goianira/', slug: 'condominio-pinheiros-goianira' },
]) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 780 }, isMobile: true, hasTouch: true, userAgent: devices['iPhone 13'].userAgent });
  const enviados = [];
  await ctx.route('https://thony-whatsapp.andrealmeidashop.workers.dev/**', async (route) => {
    try { enviados.push(JSON.parse(route.request().postData() || '{}')); } catch {}
    await route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' });
  });
  await ctx.route(/https:\/\/(wa\.me|api\.whatsapp\.com)\//, (route) => route.abort());
  const page = await ctx.newPage();
  const erro = (m) => falhas.push(`whatsapp ${alvo.nome}: ${m}`);
  try {
    await page.goto(SITE + alvo.url, { waitUntil: 'load', timeout: 45000 });
    await page.waitForSelector('#thony-splash', { state: 'detached', timeout: 8000 }).catch(() => {});
    if (await page.locator('.lead-popup-close').count()) await page.locator('.lead-popup-close').click().catch(() => {});
    const link = page.locator('a[href*="wa.me/"]:visible').first();
    await link.scrollIntoViewIfNeeded();
    await link.click({ timeout: 8000 });
    await page.waitForTimeout(1500);
    const href = await link.getAttribute('href');
    const texto = new URL(href).searchParams.get('text') || '';
    const m = /Ref\. (TO-[A-HJ-NP-Z2-9]{5})$/.exec(texto);
    if (!m) erro(`mensagem sem código Ref no fim: "${texto.slice(-60)}"`);
    else if (!enviados.length) erro('clique não foi enviado ao painel');
    else if (enviados[0].ref !== m[1]) erro(`código enviado (${enviados[0].ref}) diferente do da mensagem (${m[1]})`);
    else if (alvo.slug && enviados[0].slug !== alvo.slug) erro(`empreendimento enviado "${enviados[0].slug}" ≠ "${alvo.slug}"`);
    else ok.push(`WhatsApp (${alvo.nome}): mensagem termina com "Ref. ${m[1]}" e o clique foi registrado (empreendimento: ${enviados[0].slug || 'geral'}) ✓`);
  } catch (e) {
    erro(`falha no teste: ${e.message.split('\n')[0]}`);
  }
  await ctx.close();
}
await browser.close();

const rel = [
  '# Popup, topo da página e botões de WhatsApp',
  '',
  ...ok.map((l) => `- ✅ ${l}`),
  ...falhas.map((l) => `- ❌ ${l}`),
].join('\n');
console.log(rel);
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, rel + '\n');
process.exit(falhas.length ? 1 : 0);
