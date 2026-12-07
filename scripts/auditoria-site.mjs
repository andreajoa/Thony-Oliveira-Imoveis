// Auditoria do site no ar (roda no GitHub Actions, nunca no Mac).
// Abre cada página do sitemap em celular pequeno, celular, tablet e desktop e reprova se houver:
// rolagem lateral, imagem quebrada, erro de JavaScript, arquivo com erro HTTP ou página fora do ar.
import { chromium } from 'playwright-core';
import fs from 'node:fs';

const SITE = (process.env.SITE_URL || 'https://www.thonyoliveiraimoveis.online').replace(/\/$/, '');
const RAPIDO = process.env.MODO === 'rapido';
const TODAS_TELAS = [
  { name: 'celular-360', width: 360, height: 740, isMobile: true, hasTouch: true },
  { name: 'celular-390', width: 390, height: 844, isMobile: true, hasTouch: true },
  { name: 'tablet-768', width: 768, height: 1024, isMobile: true, hasTouch: true },
  { name: 'desktop-1440', width: 1440, height: 900, isMobile: false, hasTouch: false },
];
// Domínios de terceiros que não dependem do site (análise, mapas): não reprovam a auditoria.
// Modo rápido (diário): celular e desktop.
const VIEWPORTS = RAPIDO ? TODAS_TELAS.filter((v) => ['celular-390', 'desktop-1440'].includes(v.name)) : TODAS_TELAS;
const IGNORE = /google-analytics|googletagmanager|doubleclick|facebook|clarity|hotjar|\/_nc\/insights/i;

const sitemap = await (await fetch(`${SITE}/sitemap.xml`)).text();
const urls = [...new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim()))]
  .map((u) => u.replace(/^https?:\/\/[^/]+/, SITE));
if (!urls.length) throw new Error('sitemap.xml sem URLs');
// Modo rápido: início + 1 empreendimento + 1 página por cidade.
if (RAPIDO) {
  const pick = (re) => urls.find((u) => re.test(u.replace(SITE, '')));
  urls.splice(0, urls.length, ...[SITE + '/', pick(/^\/empreendimentos\/[^/]+\/$/), pick(/^\/explorar\/[^/]+\/$/)].filter(Boolean));
}

const browser = await chromium.launch({ channel: 'chrome' }); // Chrome já instalado no servidor do GitHub
const failures = [];
const slow = [];
let checks = 0;

async function auditPage(context, url, vp) {
  const page = await context.newPage();
  const problems = [];
  page.on('pageerror', (e) => problems.push(`erro JS: ${String(e.message).slice(0, 140)}`));
  page.on('response', (r) => {
    if (r.status() >= 400 && !IGNORE.test(r.url())) problems.push(`HTTP ${r.status()} ${r.url().slice(0, 140)}`);
  });
  page.on('requestfailed', (r) => {
    const err = r.failure()?.errorText || '';
    if (!IGNORE.test(r.url()) && !/ERR_ABORTED/.test(err)) problems.push(`falhou ${err} ${r.url().slice(0, 120)}`);
  });
  const t0 = Date.now();
  let resp;
  try {
    resp = await page.goto(url, { waitUntil: 'load', timeout: 45000 });
  } catch (e) {
    problems.push(`não carregou: ${e.message.slice(0, 120)}`);
  }
  const loadMs = Date.now() - t0;
  if (resp && resp.status() >= 400) problems.push(`página respondeu ${resp.status()}`);
  if (resp) {
    // Rola até o fim para disparar fotos com carregamento preguiçoso.
    await page.evaluate(async () => {
      for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * 0.9) {
        scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 80));
      }
      scrollTo(0, 0);
    });
    await page.waitForTimeout(800);
    const r = await page.evaluate(() => {
      const de = document.documentElement;
      const vw = de.clientWidth;
      const offenders = [];
      if (de.scrollWidth > vw + 1) {
        document.querySelectorAll('body *').forEach((el) => {
          const b = el.getBoundingClientRect();
          if (b.width && b.right > vw + 1 && getComputedStyle(el).position !== 'fixed') {
            let a = el.parentElement;
            let clipped = false;
            while (a && a !== document.body) {
              if (/(hidden|auto|scroll|clip)/.test(getComputedStyle(a).overflowX)) { clipped = true; break; }
              a = a.parentElement;
            }
            if (!clipped) offenders.push(`${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]}`);
          }
        });
      }
      const broken = [...document.images]
        .filter((i) => i.complete && i.getAttribute('src') && i.naturalWidth === 0 && i.loading !== 'lazy')
        .map((i) => i.currentSrc || i.src);
      return { sw: de.scrollWidth, vw, offenders: [...new Set(offenders)].slice(0, 4), broken: broken.slice(0, 4) };
    });
    if (r.sw > r.vw + 1) problems.push(`rolagem lateral: conteúdo ${r.sw}px em tela de ${r.vw}px (${r.offenders.join(', ')})`);
    for (const b of r.broken) problems.push(`imagem quebrada: ${b.slice(0, 140)}`);
  }
  if (loadMs > 8000) slow.push(`${vp.name} ${url} → ${(loadMs / 1000).toFixed(1)} s`);
  await page.close();
  checks++;
  if (problems.length) failures.push({ url, vp: vp.name, problems: [...new Set(problems)] });
}

for (const vp of VIEWPORTS) {
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    isMobile: vp.isMobile,
    hasTouch: vp.hasTouch,
    deviceScaleFactor: 1,
  });
  // Não abre o popup de e-mail durante a auditoria.
  await context.addInitScript(() => {
    try { localStorage.setItem('thony_lead_popup_state_v1', JSON.stringify({ dismissedAt: Date.now(), subscribed: true })); } catch {}
  });
  const queue = [...urls];
  await Promise.all(
    Array.from({ length: 4 }, async () => {
      while (queue.length) await auditPage(context, queue.shift(), vp);
    })
  );
  await context.close();
}
await browser.close();

const lines = [
  `# Auditoria do site (${RAPIDO ? 'rápida' : 'completa'}) — ${new Date().toISOString().slice(0, 16).replace('T', ' ')} UTC`,
  '',
  `- Páginas no sitemap: **${urls.length}** · telas: ${VIEWPORTS.map((v) => v.name).join(', ')}`,
  `- Verificações: **${checks}** · com problema: **${failures.length}** · lentas (>8 s): **${slow.length}**`,
  '',
];
if (failures.length) {
  lines.push('## Problemas', '');
  for (const f of failures) lines.push(`- **${f.vp}** ${f.url}`, ...f.problems.map((p) => `  - ${p}`));
}
if (slow.length) lines.push('', '## Lentas', '', ...slow.map((s) => `- ${s}`));
if (!failures.length) lines.push('✅ Nenhuma página com rolagem lateral, imagem quebrada, erro de JavaScript ou arquivo faltando.');
const report = lines.join('\n');
console.log(report);
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, report + '\n');
process.exit(failures.length ? 1 : 0);
