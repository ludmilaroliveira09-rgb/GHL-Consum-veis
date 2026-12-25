/* ============================================================
   MODO "INAUGURAÇÃO EM BREVE"
   true  = loja ainda não abriu: esconde os orçamentos e mostra "Avise-me quando abrir"
   false = loja aberta: o site volta ao normal, com orçamento e tudo
   No dia da inauguração, troque true por false na linha abaixo.
   ============================================================ */
const EM_BREVE = true;

if (EM_BREVE) (() => {
 const WA = 'https://wa.me/5516993768988?text=' + encodeURIComponent('Olá, GHL Consumíveis! Quero ser avisado quando a loja abrir. Meu nome é ');
 const AVISE = 'Avise-me quando abrir';
 const d = document, all = (s, r) => [...(r || d).querySelectorAll(s)];
 const st = d.createElement('style');
 st.textContent = `
.eb-bar{background:#E1141B;color:#fff;font:600 16px/1.3 Barlow,sans-serif}
.eb-bar div{max-width:1240px;margin:0 auto;padding:9px 18px;display:flex;align-items:center;justify-content:center;gap:8px 18px;flex-wrap:wrap;text-align:center}
.eb-bar a{background:#fff;color:#B40D13;font-weight:700;text-decoration:none;border-radius:8px;padding:8px 14px;white-space:nowrap}
.eb-bar a:hover{background:#ffe9e9}
.eb-box{background:var(--card,#fff);border:1px solid var(--line,#dfe4ee);border-radius:14px;padding:20px;display:grid;gap:12px;justify-items:start}
.eb-box h3{font:800 26px/1.1 "Barlow Condensed",sans-serif;margin:0}.eb-box p{margin:0}
.top,.cartbtn,#mbar,#consent,#como-funciona,a[href="orcamento.html"],a[href="#como-funciona"],#hoseForm,.pc .act,
#pm .buy,#pm ul.ok,.stepper,main.oa,.eb-off{display:none!important}`;
 d.head.appendChild(st);

 const TXT = [
  ['Compre por linha de produto', 'Veja o que vai ter na loja'],
  ['Busque pelo nome, norma ou medida. Escolha a bitola e adicione ao orçamento — enviamos preço e disponibilidade por e-mail ou WhatsApp.', 'Busque pelo nome, norma ou medida e veja o que a loja vai ter na inauguração.'],
  ['Monte seu pedido e receba o orçamento por e-mail ou WhatsApp.', 'Inauguração em breve.'],
  [', em diversos padrões, a pronta entrega.', ', em diversos padrões.'],
  ['Montar orçamento desta linha', AVISE], ['Montar orçamento', AVISE], ['Pedir orçamento', AVISE],
  ['Escolher medida', 'Ver medidas'],
  ['Pedir só este item pelo WhatsApp', AVISE],
  ['Precisa de orçamento?', 'A loja abre em breve'],
  ['Monte sua lista com medidas e quantidades e receba preço e disponibilidade por e-mail ou WhatsApp.', 'Deixe seu contato no WhatsApp e avisamos quando a GHL abrir em Nuporanga/SP.'],
  ['e atende clientes', 'e vai atender clientes'], [', com entrega para todo o Brasil', ''], ['a loja fica em', 'a loja vai ficar em'],
  ['Pronta entrega', 'Inauguração em breve'], ['Enviamos para todo o Brasil', 'Em Nuporanga/SP'],
  ['Brasil', 'Em breve', '.stats b'], ['entrega em todo o país', 'em Nuporanga/SP'],
  ['Respostas rápidas para quem está pedindo orçamento pela primeira vez.', 'Respostas rápidas sobre a loja.'],
  ['Consulte disponibilidade e preços', 'Fale com a loja'],
  ['Mande sua lista ou dúvida técnica. A mensagem abre pronta no WhatsApp da loja.', 'A loja ainda não abriu, mas você já pode tirar dúvidas ou pedir para ser avisado. A mensagem abre pronta no WhatsApp.'],
  ['Envie sua lista ou pedido de cotação.', 'Tire suas dúvidas.'], ['Visite nossa loja', 'Onde vai ser a loja'],
  ['Orçamento de materiais', 'Quero ser avisado da inauguração'],
  [' Se ficar na dúvida, escreva a aplicação no campo de observações do orçamento que a equipe ajuda a escolher.', ' Se ficar na dúvida, fale com a loja pelo WhatsApp.'],
  [' e o pedido entra no seu orçamento.', '. O serviço começa na inauguração.'], ['Informe bitola, comprimento e terminais na ', 'Veja as medidas na '],
  [' Não achou? Descreva o item no orçamento — temos muito mais em estoque.', ' Não achou? Pergunte pelo WhatsApp.']
 ];
 const swap = root => {
  const w = d.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
  while ((n = w.nextNode())) {
   const p = n.parentElement; if (!p || /^(SCRIPT|STYLE)$/.test(p.tagName)) continue;
   let t = n.nodeValue; for (const [a, b, sel] of TXT) if (t.includes(a) && (!sel || p.matches(sel))) t = t.replace(a, b);
   if (t !== n.nodeValue) n.nodeValue = t;
  }
 };
 const link = (cls) => `<a class="${cls}" href="${WA}" target="_blank" rel="noopener">${AVISE}</a>`;

 d.addEventListener('DOMContentLoaded', () => {
  swap(d.body);
  const bar = d.createElement('div'); bar.className = 'eb-bar';
  bar.innerHTML = `<div><span>Inauguração em breve em Nuporanga/SP, ao lado da Tri Solda</span>${link('')}</div>`;
  d.body.prepend(bar);

  /* Prensagem: no lugar do formulário de orçamento */
  const h = d.getElementById('hoseForm');
  if (h) h.insertAdjacentHTML('afterend', `<div class="eb-box"><h3>O serviço começa na inauguração</h3><p>Já tem uma mangueira para fazer? Peça para ser avisado quando a loja abrir.</p>${link('btn')}</div>`);

  /* Dúvidas: tira as de orçamento e entrega, põe a da inauguração */
  all('#duvidas details').forEach(x => { if (/pedido de orçamento|não mostra preços|Não encontrei o produto|entregam na minha|fazer cadastro/.test(x.firstElementChild.textContent)) x.classList.add('eb-off'); });
  const f = d.querySelector('#duvidas .faq');
  if (f) f.insertAdjacentHTML('afterbegin', `<details open><summary>Quando a loja vai abrir?</summary><p>Em breve! A data sai primeiro no Instagram <a href="https://www.instagram.com/ghlconsumiveis/" target="_blank" rel="noopener">@ghlconsumiveis</a>. Se preferir, <a href="${WA}" target="_blank" rel="noopener">peça pelo WhatsApp para ser avisado</a>.</p></details>`);

  /* Contato: sem frete nem horário por enquanto */
  all('#contato .info > div').forEach(x => { if (/Entrega para todo|Horário/.test(x.textContent)) x.classList.add('eb-off'); });
  all('#cTopic option').forEach(o => { if (/frete/.test(o.textContent)) o.remove(); });
  const m = d.getElementById('cMsg'); if (m) m.placeholder = 'Ex.: quero ser avisado quando a loja abrir. Preciso de conexões inox de 2".';
  all('#pm .lab').forEach(x => { if (x.textContent.trim() === 'Quantidade') x.classList.add('eb-off'); if (/Escolha a medida/.test(x.textContent)) x.firstElementChild.textContent = 'Medidas'; });

  /* Área de orçamento */
  const oh = d.querySelector('.oh .wrap');
  if (oh) { d.title = 'Inauguração em breve | GHL Consumíveis'; oh.querySelector('h1').textContent = 'Os orçamentos começam na inauguração'; oh.querySelector('p').textContent = 'A GHL Consumíveis abre em breve em Nuporanga/SP. Peça para ser avisado e veja os produtos no catálogo.'; oh.insertAdjacentHTML('beforeend', `<p style="display:flex;gap:12px;flex-wrap:wrap;margin-top:20px">${link('btn')}<a class="btn sec" href="index.html#catalogo">Ver o catálogo</a></p>`); }

  new MutationObserver(ms => ms.forEach(x => x.addedNodes.forEach(n => { if (n.nodeType === 1) swap(n); }))).observe(d.body, {childList: true, subtree: true});
  dispatchEvent(new Event('resize'));
 });

 /* Qualquer botão que pediria orçamento abre o WhatsApp com o pedido de aviso */
 d.addEventListener('click', e => {
  const b = e.target.closest('[data-open-cart],#pmWa,#waFloat,.phero .ctas .btn:first-child,section.cta .btn');
  if (!b) return; e.preventDefault(); e.stopImmediatePropagation(); open(WA, '_blank', 'noopener');
 }, true);
})();
