# Thony Oliveira Imóveis — Goiânia & Região Metropolitana

Plataforma editorial e comercial da **Thony Oliveira Imóveis**, estruturada para apresentar condomínios horizontais fechados, chácaras planejadas, áreas comerciais e loteamentos registrados em **Goiânia**, **Goianira**, **Senador Canedo**, **Santo Antônio de Goiás**, **Aparecida de Goiânia**, **Trindade**, **Abadia de Goiás** e no **Eixo da GO-020**, com páginas estáticas otimizadas para SEO/GEO long-tail e atendimento direto via WhatsApp `(62) 98529-2886`.

## 13 Empreendimentos em comercialização

1. **Condomínio Horizontal Pinheiros** (`/empreendimentos/condominio-pinheiros-goianira/`) — Goianira · 800 m da GO-070 · MAC + +VGV Brasil · Matrícula R-5 45.383 CRI Goianira · 109 lotes (287 a 486 m²) + lago de pesca (+5 mil m²).
2. **Portal do Sol Noronha — Condomínio Resort** (`/empreendimentos/portal-do-sol-noronha-senador-canedo/`) — Senador Canedo · Av. Progresso / GO-020 · Rizzo Urbanismo + Trinus.Co · Matrícula R-4 57.849 CRI Senador Canedo · 798 lotes (250 a 600 m²), piscina praia, 6 quadras de areia, opção Lote + Casa e Áreas Comerciais (2 a 15 mil m²).
3. **Residencial Porto Seguro II** (`/empreendimentos/residencial-porto-seguro-ii-senador-canedo/`) — Senador Canedo · GO-403 / Rotatória das Mãos Postas (4 min Sesi Senai) · Castel Urbanismo · Decreto nº 2.359 e Registro R-63.441 (Livro 02) CRI Senador Canedo · Loteamento aberto planejado com lotes de 250 m² (10×25 m) e 252 m² (12×21 m), Complexo Esportivo exclusivo da associação, ciclovia e monitoramento 24h pela SSP.
4. **Gran Lago Condomínio Horizontal** (`/empreendimentos/condominio-gran-lago-go-020/`) — Eixo GO-020 (Av. Padre Pelágio · referência Shopping Flamboyant) · Realização: Urbanizamos Incorporadora · Matrícula R-5 27.286 · 480 lotes res. + Mall Comercial, +40 itens de lazer e Tour Virtual 360°.
5. **Condomínio Villagio Siena** (`/empreendimentos/condominio-villagio-siena-goiania/`) — Goiânia · Região Norte (GO-080) · BrDU Urbanismo · Matrícula R-13 53.156 (2º CRI Goiânia) · 487 lotes (277 a 653 m²), piscina coberta semiolímpica aquecida, Academia Fit4 e 2 portarias.
6. **Condomínio La Vie D’Or** (`/empreendimentos/condominio-la-vie-dor-senador-canedo/`) — Senador Canedo · Região GO-020 · Teriva + Castel + Grupo Mauá (Arq. Luis Capote) · Matrícula 65.107 · 319 lotes res. (300 a 600 m²) + 11 lotes comerciais, Piscina com Orla e Tour Virtual 360°.
7. **Condomínio Villagio Vêneto** (`/empreendimentos/condominio-villagio-veneto-goiania/`) — Goiânia · Ao lado do Passeio das Águas e Havan · BrDU Urbanismo · Matrícula 118.835 (2º CRI Goiânia) · 335 lotes (270 m²+) e +201 mil m² de APP/verde.
8. **Aldeia Santo Antônio — Residencial dos Ipês** (`/empreendimentos/aldeia-santo-antonio-residencial-dos-ipes/`) — Santo Antônio de Goiás · GO-462 (12 min UFG) · Tropical Urbanismo · Matrícula R-4 4.313 · 490 lotes (600 a 1.770 m²), +183 mil m² verde e 8.400 m² de lagos.
9. **Fazenda Terra Vermelha** (`/empreendimentos/fazenda-terra-vermelha-santo-antonio-de-goias/`) — Santo Antônio de Goiás · GO-462 (14 min UFG) · Grupo Orla + legado Orlando Morais & Gloria Pires · Matrícula R6-786 · 489 lotes de campo (1.000 a 1.472 m²).
10. **Condomínio Gran Reserva Itália** (`/empreendimentos/gran-reserva-italia-santo-antonio-de-goias/`) — Santo Antônio de Goiás · GO-462 · Rizzo Urbanismo · Matrícula R-6 nº 78 · 158 lotes amplos (900 a 1.334 m²).
11. **Residencial Parque Universitário** (`/empreendimentos/parque-universitario-goiania/`) — Goiânia · Colado à UFG Campus Samambaia · Landcorp + Ética Urbanismo · Matrícula R-12 70.380 (2º CRI Goiânia) · 528 lotes (480 res. + 48 com.).
12. **Condomínio Horizontal Terraví Ipês** (`/empreendimentos/condominio-terravi-ipes-goianira/`) — Goianira · GO-070 · Terrano Urbanismo · Matrícula R-4 50.510 · 578 lotes (230 a 482 m²), +115 mil m² de verde, +30 itens de lazer e Tour Virtual 360°.
13. **Residencial Flora Nogueira** (`/empreendimentos/residencial-flora-nogueira-goianira/`) — Goianira · 900 m da GO-070 · MAC + +VGV Brasil · Matrícula R-4 50.000 · 468 lotes (231 a 502 m²) com asfalto, meio-fio e galeria já entregues.

## Arquitetura & Deploy NexaCloud

- Publicado na nuvem em **https://thonyoliveiraimoveis.online** via GitHub Actions (`.github/workflows/nexacloud.yml`).
- Gera HTML estático indexável em `/empreendimentos/<slug>/index.html` (13 fichas + 65 páginas temáticas de cauda longa) e `/explorar/<slug>/index.html` (30 hubs SEO/GEO regionais), além de `llms.txt`, `llms-full.txt`, `sitemap.xml` e `robots.txt`.
- Respeita rigorosamente os limites da NexaCloud (< 25 MB por arquivo, < 95 MB totais e < 490 arquivos no diretório `dist/`).
