# VCore Sense — projeto completo

## Arquivos
- `index.html` — aplicativo integrado.
- `style.css` — tema escuro neon e responsividade.
- `app.js` — todos os módulos, armazenamento, backup e PWA.
- `manifest.webmanifest` — instalação PWA.
- `service-worker.js` — cache offline e atualização.
- `assets/` — ícones do aplicativo.

## Publicação
Publique a pasta completa por HTTPS em GitHub Pages, Netlify, Vercel, Cloudflare Pages ou outro servidor estático seguro.
Para teste local: `python -m http.server 8000` e acesse `http://localhost:8000`.
Abrir o arquivo diretamente não ativa Service Worker nem instalação.

## Atualização
Ao publicar uma nova versão, altere `CACHE_NAME` em `service-worker.js` (ex.: v8 para v9). O botão “Atualizar aplicativo” aplica a nova versão.

## Dados
As preferências usam localStorage como fonte principal. Um espelho de recuperação é mantido em IndexedDB quando disponível. Nenhum dado é enviado para servidores.
