# thony-whatsapp (Cloudflare Worker + D1)

Registra os cliques nos botões de WhatsApp do site (script `public/wa-track.js`) e cruza com a
mensagem que chega no WhatsApp do Thony pelo código `Ref. TO-XXXXX` no fim da mensagem pronta.
Painel: https://www.thonyoliveiraimoveis.online/dashboard/

- Conta Cloudflare 7ef24… (andrealmeidashop), D1 `thony-whatsapp`.
- Segredos (nunca no repo): `DASH_PASSWORD` (senha do painel) e `INBOUND_KEY` (chave do webhook).
- Webhook do WhatsApp: `POST https://thony-whatsapp.andrealmeidashop.workers.dev/api/wa/inbound?key=<INBOUND_KEY>`
  - WAHA: evento `message`.
  - Meta Cloud API: mesma URL; verificação GET com `hub.verify_token = INBOUND_KEY`.
- Publicar: `wrangler deploy` nesta pasta. Tabelas: `wrangler d1 execute thony-whatsapp --remote --file schema.sql`.
