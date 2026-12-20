# GHL Consumíveis — site-catálogo

Site estático da GHL Consumíveis: catálogo de tubos, conexões e fixação, com pedido de orçamento por e-mail ou WhatsApp.

## Como editar
- **Produtos, medidas e fotos:** `dados/produtos.js` (instruções no começo do arquivo).
- **WhatsApp, e-mail, endereço e horário:** em `index.html`, procure por `CONFIGURAÇÃO DA LOJA`.
- **Campos a completar** (destacados em laranja no site): seção "Quem somos" em `index.html` e `privacidade.html`.
- **Domínio:** troque `https://www.SEU-DOMINIO.com.br` em `sitemap.xml` e `robots.txt`.

## Como publicar
- **Netlify (recomendado):** Add new site › Import from Git › este repositório. Sem build; pasta de publicação: raiz. Depois, em Forms › Form notifications, cadastre o e-mail que recebe os orçamentos.
- **GitHub Pages:** exige repositório público (ou plano pago). Settings › Pages › Branch `main` / raiz. Neste caso o orçamento por e-mail abre o aplicativo de e-mail do cliente.

Mais detalhes em `LEIA-ME.txt`.
