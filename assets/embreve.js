/* ============================================================
   LOJA FÍSICA "EM BREVE"
   true  = a loja física ainda não abriu: mostra a faixa no topo e avisa que
           prensagem e chaves começam na inauguração. O orçamento e a venda
           pelo site, com entrega, funcionam normalmente.
   false = loja física aberta: tudo volta ao normal.
   No dia da inauguração, troque true por false na linha abaixo.
   ============================================================ */
const EM_BREVE = true;

if (EM_BREVE) (() => {
 const WA = 'https://wa.me/5516993768988?text=' + encodeURIComponent('Olá, GHL Consumíveis! Quero ser avisado quando a loja física abrir. Meu nome é ');
 const d = document, all = s => [...d.querySelectorAll(s)];
 const st = d.createElement('style');
 st.textContent = `
.eb-bar{background:#E1141B;color:#fff;font:600 16px/1.3 Barlow,sans-serif}
.eb-bar div{max-width:1240px;margin:0 auto;padding:9px 18px;display:flex;align-items:center;justify-content:center;gap:8px 18px;flex-wrap:wrap;text-align:center}
.eb-bar a{background:#fff;color:#B40D13;font-weight:700;text-decoration:none;border-radius:8px;padding:8px 14px;white-space:nowrap}
.eb-bar a:hover{background:#ffe9e9}
.eb-box{background:var(--card,#fff);border:1px solid var(--line,#dfe4ee);border-radius:14px;padding:20px;display:grid;gap:12px;justify-items:start}
.eb-box h3{font:800 26px/1.1 "Barlow Condensed",sans-serif;margin:0}.eb-box p{margin:0}
#hoseForm,.eb-off{display:none!important}`;
 d.head.appendChild(st);

 const TXT = [
  ['a loja fica em', 'a loja física vai abrir em breve em'],
  ['Visite nossa loja', 'Loja física em breve'],
  ['Serviço na loja', 'A partir da inauguração'],
  ['fazemos cópias com alta precisão na loja', 'vamos fazer cópias com alta precisão na loja, a partir da inauguração'],
  ['Consultar uma cópia', 'Falar com a loja'],
  ['Sim, na loja: chaves', 'Sim, na loja física, a partir da inauguração: chaves'],
  ['na loja', 'em breve', '.tile small'],
  ['Sim. A loja monta mangueiras', 'Sim, a partir da inauguração. A loja vai montar mangueiras'],
  ['Informe bitola, comprimento e terminais na ', 'Veja as medidas na '], [' e o pedido entra no seu orçamento.', '.'],
  ['Montamos e prensamos', 'Vamos montar e prensar'], [' Se tiver, traga a mangueira antiga ou a peça como referência.', ''],
  ['Pedir orçamento', 'Saiba mais', '.slide a[href="#prensagem"]'],
  ['Serve também para prensagem de mangueira: informe bitola, tramas, comprimento e terminais.', 'Descreva a peça e a medida com suas palavras.']
 ];
 const link = () => `<a class="btn" href="${WA}" target="_blank" rel="noopener">Avise-me quando abrir</a>`;

 d.addEventListener('DOMContentLoaded', () => {
  const w = d.createTreeWalker(d.body, NodeFilter.SHOW_TEXT); let n;
  while ((n = w.nextNode())) {
   const p = n.parentElement; if (!p || /^(SCRIPT|STYLE)$/.test(p.tagName)) continue;
   let t = n.nodeValue; for (const [a, b, sel] of TXT) if (t.includes(a) && (!sel || p.matches(sel))) t = t.replace(a, b);
   if (t !== n.nodeValue) n.nodeValue = t;
  }
  const naArea = !!d.getElementById('empForm');
  const bar = d.createElement('div'); bar.className = 'eb-bar';
  bar.innerHTML = `<div><span>Loja física em breve em Nuporanga/SP. Pelo site, já vendemos com entrega!</span>${naArea ? '' : '<a href="orcamento.html">Pedir orçamento</a>'}</div>`;
  d.body.prepend(bar);

  const h = d.getElementById('hoseForm');
  if (h) h.insertAdjacentHTML('afterend', `<div class="eb-box"><h3>O serviço começa na inauguração</h3><p>Já tem uma mangueira para fazer? Peça para ser avisado quando a loja física abrir.</p>${link()}</div>`);

  const f = d.querySelector('#duvidas .faq');
  if (f) f.insertAdjacentHTML('afterbegin', `<details><summary>Quando a loja física vai abrir?</summary><p>Em breve! Enquanto isso, você já pode comprar pelo site e receber no seu endereço. A data da inauguração sai primeiro no Instagram <a href="https://www.instagram.com/ghlconsumiveis/" target="_blank" rel="noopener">@ghlconsumiveis</a>, ou <a href="${WA}" target="_blank" rel="noopener">peça pelo WhatsApp para ser avisado</a>.</p></details>`);

  /* Ainda não há balcão: sem horário e sem retirada na loja */
  all('#contato .info > div').forEach(x => { if (/Horário/.test(x.textContent)) x.classList.add('eb-off'); });
  const ret = d.querySelector('#eEnt input[value="Retirar na loja"]'), ent = d.querySelector('#eEnt input[value="Entrega"]');
  if (ret && ent) { ret.closest('label').classList.add('eb-off'); ent.checked = true; ent.dispatchEvent(new Event('change', {bubbles: true})); }
  dispatchEvent(new Event('resize'));
 });
})();
