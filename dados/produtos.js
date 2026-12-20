/* =====================================================================
   PRODUTOS DO SITE GHL CONSUMÍVEIS
   ---------------------------------------------------------------------
   Este é o único arquivo que você precisa mexer para mudar o catálogo.
   Abra num editor de texto simples (Bloco de Notas, VS Code) e salve.

   COMO ADICIONAR UM PRODUTO
   Copie uma linha de produto inteira, de { até }, cole logo abaixo e troque:
     linha     -> id da linha (veja a lista GHL_LINHAS logo abaixo: inox, galv, pvcm...)
     grupo     -> nome do grupo dentro da linha (ex.: "Conexões soldáveis")
     nome      -> nome do produto como aparece no site (não repita nomes)
     descricao -> uma frase curta: norma, material, uso
     medidas   -> lista das medidas, cada uma entre aspas e separadas por vírgula
                  use \" para polegadas, ex.: "1/2\""
     foto      -> caminho da foto na pasta img (ex.: "img/p/minha-foto.jpg")
                  deixe "" se não tiver foto
   Não esqueça a vírgula depois do } de cada produto.

   COMO TIRAR UM PRODUTO
   Apague a linha inteira dele, de { até },

   COMO MUDAR UMA MEDIDA
   Edite a lista em "medidas". A ordem da lista é a ordem no site.
   ===================================================================== */

/* Linhas de produtos (categorias). "id" não deve ser mudado. */
window.GHL_LINHAS = [
  { id: "inox", nome: "Inox 304", titulo: "Tubos e conexões aço inox 304", foto: "img/inox.jpg",
    destaques: ["Tubos Schedule 10 (SCH 10)", "Conexões soldáveis e roscadas BSP", "Válvulas e acessórios", "Conforme ASTM A312 / A403"] },
  { id: "galv", nome: "Galvanizados", titulo: "Tubos e conexões galvanizadas", foto: "img/galv.jpg",
    destaques: ["Tubos com rosca NBR 5580", "Conexões roscadas BSP", "Galvanização a fogo", "Bitolas de 1/2\" a 6\""] },
  { id: "pvcm", nome: "PVC marrom (água)", titulo: "Tubos e conexões PVC marrom soldável", foto: "img/pvcm.jpg",
    destaques: ["Água fria, NBR 5648", "Diâmetros de 20 a 110 mm", "Curvas, tês, luvas e adaptadores", "Barras de 6 metros"] },
  { id: "esgoto", nome: "PVC branco (esgoto)", titulo: "Tubos e conexões esgoto branco", foto: "img/esgoto.jpg",
    destaques: ["Série normal, NBR 5688", "Diâmetros de 40 a 400 mm", "Junta elástica e anel", "Obras residenciais a industriais"] },
  { id: "pneu", nome: "Pneumática", titulo: "Conexões pneumáticas de engate rápido", foto: "img/pneu.jpg",
    destaques: ["Tubos PU, PA e PE", "Engates retos, cotovelos e tês", "Válvulas, reguladores e manifolds", "De 4 a 16 mm"] },
  { id: "fix", nome: "Parafusos, porcas e arruelas", titulo: "Fixação em aço carbono e inox", foto: "img/parafusos.jpg",
    destaques: ["Aço carbono e inox AISI 304", "Padrões DIN, ISO, UNC/UNF e NBR", "Zincado branco, amarelo e oxidado", "De M4 a M30"] },
  { id: "solda", nome: "Consumíveis de solda", titulo: "Consumíveis para solda elétrica, MIG e TIG", foto: "img/solda.jpg",
    destaques: ["Eletrodos revestidos", "Arames MIG e varetas TIG", "Bicos, bocais, pinças e difusores", "Reguladores, mangueiras e EPIs"] },
  { id: "discos", nome: "Discos abrasivos", titulo: "Discos abrasivos para esmerilhadeira", foto: "img/discos.jpg",
    destaques: ["Corte rápido e preciso", "Desbaste com alta remoção", "Flap para acabamento", "Limpeza de oxidação e tinta"] },
];

/* Produtos */
window.GHL_PRODUTOS = [

  /* ---------- Inox 304 ---------- */
  { linha: "inox", grupo: "Tubos", nome: "Tubo inox 304 SCH 10", descricao: "Barra de 6 m · ASTM A312 · costura/sem costura sob consulta", medidas: ["1/2\"", "3/4\"", "1\"", "1.1/4\"", "1.1/2\"", "2\"", "2.1/2\"", "3\"", "4\"", "6\""], foto: "img/p/tubo-inox-304-sch-10.jpg" },
  { linha: "inox", grupo: "Conexões soldáveis", nome: "Cotovelo 90° soldável", descricao: "Inox 304 SCH 10", medidas: ["1/2\"", "3/4\"", "1\"", "1.1/4\"", "1.1/2\"", "2\"", "2.1/2\"", "3\"", "4\"", "6\""], foto: "img/p/cotovelo-90-soldavel.jpg" },
  { linha: "inox", grupo: "Conexões soldáveis", nome: "Cotovelo 45° soldável", descricao: "Inox 304 SCH 10", medidas: ["1/2\"", "3/4\"", "1\"", "1.1/4\"", "1.1/2\"", "2\"", "2.1/2\"", "3\"", "4\"", "6\""], foto: "img/p/cotovelo-45-soldavel.jpg" },
  { linha: "inox", grupo: "Conexões soldáveis", nome: "Tê soldável", descricao: "Inox 304 SCH 10", medidas: ["1/2\"", "3/4\"", "1\"", "1.1/4\"", "1.1/2\"", "2\"", "2.1/2\"", "3\"", "4\"", "6\""], foto: "img/p/te-soldavel.jpg" },
  { linha: "inox", grupo: "Conexões soldáveis", nome: "Tê de redução soldável", descricao: "Inox 304 SCH 10", medidas: ["1/2\"", "3/4\"", "1\"", "1.1/4\"", "1.1/2\"", "2\"", "2.1/2\"", "3\"", "4\"", "6\""], foto: "img/p/te-de-reducao-soldavel.jpg" },
  { linha: "inox", grupo: "Conexões soldáveis", nome: "Redução concêntrica", descricao: "Inox 304 SCH 10 · soldável", medidas: ["1/2\"", "3/4\"", "1\"", "1.1/4\"", "1.1/2\"", "2\"", "2.1/2\"", "3\"", "4\"", "6\""], foto: "img/p/reducao-concentrica.jpg" },
  { linha: "inox", grupo: "Conexões soldáveis", nome: "Redução excêntrica", descricao: "Inox 304 SCH 10 · soldável", medidas: ["1/2\"", "3/4\"", "1\"", "1.1/4\"", "1.1/2\"", "2\"", "2.1/2\"", "3\"", "4\"", "6\""], foto: "img/p/reducao-excentrica.jpg" },
  { linha: "inox", grupo: "Conexões soldáveis", nome: "Cap (tampão) soldável", descricao: "Inox 304 SCH 10", medidas: ["1/2\"", "3/4\"", "1\"", "1.1/4\"", "1.1/2\"", "2\"", "2.1/2\"", "3\"", "4\"", "6\""], foto: "img/p/cap-tampao-soldavel.jpg" },
  { linha: "inox", grupo: "Conexões soldáveis", nome: "Luva soldável", descricao: "Inox 304 SCH 10", medidas: ["1/2\"", "3/4\"", "1\"", "1.1/4\"", "1.1/2\"", "2\"", "2.1/2\"", "3\"", "4\"", "6\""], foto: "img/p/luva-soldavel.jpg" },
  { linha: "inox", grupo: "Conexões roscadas BSP", nome: "Cotovelo 90° roscado", descricao: "Inox 304 · rosca BSP", medidas: ["1/2\"", "3/4\"", "1\"", "1.1/4\"", "1.1/2\"", "2\"", "2.1/2\"", "3\"", "4\"", "6\""], foto: "img/p/cotovelo-90-roscado.jpg" },
  { linha: "inox", grupo: "Conexões roscadas BSP", nome: "Cotovelo 45° roscado", descricao: "Inox 304 · rosca BSP", medidas: ["1/2\"", "3/4\"", "1\"", "1.1/4\"", "1.1/2\"", "2\"", "2.1/2\"", "3\"", "4\"", "6\""], foto: "img/p/cotovelo-45-roscado.jpg" },
  { linha: "inox", grupo: "Conexões roscadas BSP", nome: "Tê roscado", descricao: "Inox 304 · rosca BSP", medidas: ["1/2\"", "3/4\"", "1\"", "1.1/4\"", "1.1/2\"", "2\"", "2.1/2\"", "3\"", "4\"", "6\""], foto: "img/p/te-roscado.jpg" },
  { linha: "inox", grupo: "Conexões roscadas BSP", nome: "Tê de redução roscado", descricao: "Inox 304 · rosca BSP", medidas: ["1/2\"", "3/4\"", "1\"", "1.1/4\"", "1.1/2\"", "2\"", "2.1/2\"", "3\"", "4\"", "6\""], foto: "img/p/te-de-reducao-roscado.jpg" },
  { linha: "inox", grupo: "Conexões roscadas BSP", nome: "Luva roscada", descricao: "Inox 304 · rosca BSP", medidas: ["1/2\"", "3/4\"", "1\"", "1.1/4\"", "1.1/2\"", "2\"", "2.1/2\"", "3\"", "4\"", "6\""], foto: "img/p/luva-roscada.jpg" },
  { linha: "inox", grupo: "Conexões roscadas BSP", nome: "Niple roscado", descricao: "Inox 304 · rosca BSP", medidas: ["1/2\"", "3/4\"", "1\"", "1.1/4\"", "1.1/2\"", "2\"", "2.1/2\"", "3\"", "4\"", "6\""], foto: "img/p/niple-roscado.jpg" },
  { linha: "inox", grupo: "Conexões roscadas BSP", nome: "Bucha de redução roscada", descricao: "Inox 304 · rosca BSP", medidas: ["1/2\"", "3/4\"", "1\"", "1.1/4\"", "1.1/2\"", "2\"", "2.1/2\"", "3\"", "4\"", "6\""], foto: "img/p/bucha-de-reducao-roscada.jpg" },
  { linha: "inox", grupo: "Conexões roscadas BSP", nome: "Tampão roscado", descricao: "Inox 304 · rosca BSP", medidas: ["1/2\"", "3/4\"", "1\"", "1.1/4\"", "1.1/2\"", "2\"", "2.1/2\"", "3\"", "4\"", "6\""], foto: "img/p/tampao-roscado.jpg" },
  { linha: "inox", grupo: "Conexões roscadas BSP", nome: "União roscada", descricao: "Inox 304 · rosca BSP", medidas: ["1/2\"", "3/4\"", "1\"", "1.1/4\"", "1.1/2\"", "2\"", "2.1/2\"", "3\"", "4\"", "6\""], foto: "img/p/uniao-roscada.jpg" },
  { linha: "inox", grupo: "Acessórios", nome: "Curva 180° soldável", descricao: "Inox 304", medidas: ["1/2\"", "3/4\"", "1\"", "1.1/4\"", "1.1/2\"", "2\"", "2.1/2\"", "3\"", "4\"", "6\""], foto: "img/p/curva-180-soldavel.jpg" },
  { linha: "inox", grupo: "Acessórios", nome: "Colarinho (stub end)", descricao: "Inox 304 · para flange solto", medidas: ["1/2\"", "3/4\"", "1\"", "1.1/4\"", "1.1/2\"", "2\"", "2.1/2\"", "3\"", "4\"", "6\""], foto: "img/p/colarinho-stub-end.jpg" },
  { linha: "inox", grupo: "Acessórios", nome: "Anel de vedação para stub end", descricao: "Vedação para colarinho", medidas: ["1/2\"", "3/4\"", "1\"", "1.1/4\"", "1.1/2\"", "2\"", "2.1/2\"", "3\"", "4\"", "6\""], foto: "img/p/anel-de-vedacao-para-stub-end.jpg" },
  { linha: "inox", grupo: "Acessórios", nome: "Niple duplo roscado", descricao: "Inox 304 · rosca BSP", medidas: ["1/2\"", "3/4\"", "1\"", "1.1/4\"", "1.1/2\"", "2\"", "2.1/2\"", "3\"", "4\"", "6\""], foto: "img/p/niple-duplo-roscado.jpg" },
  { linha: "inox", grupo: "Válvulas", nome: "Válvula esfera passagem plena", descricao: "Inox 304 · roscada", medidas: ["1/2\"", "3/4\"", "1\"", "1.1/4\"", "1.1/2\"", "2\"", "2.1/2\"", "3\"", "4\""], foto: "img/p/valvula-esfera-passagem-plena.jpg" },
  { linha: "inox", grupo: "Válvulas", nome: "Válvula de retenção", descricao: "Inox 304 · roscada", medidas: ["1/2\"", "3/4\"", "1\"", "1.1/4\"", "1.1/2\"", "2\"", "2.1/2\"", "3\"", "4\""], foto: "img/p/valvula-de-retencao.jpg" },
  { linha: "inox", grupo: "Válvulas", nome: "Válvula de gaveta", descricao: "Inox 304 · roscada", medidas: ["1/2\"", "3/4\"", "1\"", "1.1/4\"", "1.1/2\"", "2\"", "2.1/2\"", "3\"", "4\""], foto: "img/p/valvula-de-gaveta.jpg" },

  /* ---------- Galvanizados ---------- */
  { linha: "galv", grupo: "Tubos", nome: "Tubo galvanizado com rosca", descricao: "Barra de 6 m · NBR 5580 · água, ar comprimido e indústria", medidas: ["1/2\"", "3/4\"", "1\"", "1.1/4\"", "1.1/2\"", "2\"", "2.1/2\"", "3\"", "4\"", "6\""], foto: "img/p/tubo-galvanizado-com-rosca.jpg" },
  { linha: "galv", grupo: "Conexões roscadas", nome: "Cotovelo 90° galvanizado", descricao: "Rosca BSP · galvanização a fogo", medidas: ["1/2\"", "3/4\"", "1\"", "1.1/4\"", "1.1/2\"", "2\"", "2.1/2\"", "3\"", "4\"", "6\""], foto: "img/p/cotovelo-90-galvanizado.jpg" },
  { linha: "galv", grupo: "Conexões roscadas", nome: "Cotovelo 45° galvanizado", descricao: "Rosca BSP", medidas: ["1/2\"", "3/4\"", "1\"", "1.1/4\"", "1.1/2\"", "2\"", "2.1/2\"", "3\"", "4\"", "6\""], foto: "img/p/cotovelo-45-galvanizado.jpg" },
  { linha: "galv", grupo: "Conexões roscadas", nome: "Tê galvanizado", descricao: "Rosca BSP", medidas: ["1/2\"", "3/4\"", "1\"", "1.1/4\"", "1.1/2\"", "2\"", "2.1/2\"", "3\"", "4\"", "6\""], foto: "img/p/te-galvanizado.jpg" },
  { linha: "galv", grupo: "Conexões roscadas", nome: "Luva galvanizada", descricao: "Rosca BSP", medidas: ["1/2\"", "3/4\"", "1\"", "1.1/4\"", "1.1/2\"", "2\"", "2.1/2\"", "3\"", "4\"", "6\""], foto: "img/p/luva-galvanizada.jpg" },
  { linha: "galv", grupo: "Conexões roscadas", nome: "Niple galvanizado", descricao: "Rosca BSP", medidas: ["1/2\"", "3/4\"", "1\"", "1.1/4\"", "1.1/2\"", "2\"", "2.1/2\"", "3\"", "4\"", "6\""], foto: "img/p/niple-galvanizado.jpg" },
  { linha: "galv", grupo: "Conexões roscadas", nome: "União galvanizada", descricao: "Rosca BSP", medidas: ["1/2\"", "3/4\"", "1\"", "1.1/4\"", "1.1/2\"", "2\"", "2.1/2\"", "3\"", "4\"", "6\""], foto: "img/p/uniao-galvanizada.jpg" },
  { linha: "galv", grupo: "Conexões roscadas", nome: "Bucha de redução galvanizada", descricao: "Rosca BSP", medidas: ["1/2\"", "3/4\"", "1\"", "1.1/4\"", "1.1/2\"", "2\"", "2.1/2\"", "3\"", "4\"", "6\""], foto: "img/p/bucha-de-reducao-galvanizada.jpg" },
  { linha: "galv", grupo: "Conexões roscadas", nome: "Tampão galvanizado", descricao: "Rosca BSP", medidas: ["1/2\"", "3/4\"", "1\"", "1.1/4\"", "1.1/2\"", "2\"", "2.1/2\"", "3\"", "4\"", "6\""], foto: "img/p/tampao-galvanizado.jpg" },
  { linha: "galv", grupo: "Conexões roscadas", nome: "Bucha galvanizada", descricao: "Rosca BSP", medidas: ["1/2\"", "3/4\"", "1\"", "1.1/4\"", "1.1/2\"", "2\"", "2.1/2\"", "3\"", "4\"", "6\""], foto: "img/p/bucha-galvanizada.jpg" },
  { linha: "galv", grupo: "Conexões roscadas", nome: "Flange galvanizado", descricao: "Roscado", medidas: ["1/2\"", "3/4\"", "1\"", "1.1/4\"", "1.1/2\"", "2\"", "2.1/2\"", "3\"", "4\"", "6\""], foto: "img/p/flange-galvanizado.jpg" },

  /* ---------- PVC marrom (água) ---------- */
  { linha: "pvcm", grupo: "Tubos", nome: "Tubo PVC marrom soldável", descricao: "Barra de 6 m · água fria · NBR 5648", medidas: ["20mm", "25mm", "32mm", "40mm", "50mm", "60mm", "75mm", "85mm", "110mm"], foto: "img/p/tubo-pvc-marrom-soldavel.jpg" },
  { linha: "pvcm", grupo: "Conexões", nome: "Cotovelo 90° PVC marrom", descricao: "Soldável", medidas: ["20mm", "25mm", "32mm", "40mm", "50mm", "60mm", "75mm", "85mm", "110mm"], foto: "img/p/cotovelo-90-pvc-marrom.jpg" },
  { linha: "pvcm", grupo: "Conexões", nome: "Cotovelo 45° PVC marrom", descricao: "Soldável", medidas: ["20mm", "25mm", "32mm", "40mm", "50mm", "60mm", "75mm", "85mm", "110mm"], foto: "img/p/cotovelo-45-pvc-marrom.jpg" },
  { linha: "pvcm", grupo: "Conexões", nome: "Tê 90° PVC marrom", descricao: "Soldável", medidas: ["20mm", "25mm", "32mm", "40mm", "50mm", "60mm", "75mm", "85mm", "110mm"], foto: "img/p/te-90-pvc-marrom.jpg" },
  { linha: "pvcm", grupo: "Conexões", nome: "Tê de redução PVC marrom", descricao: "Soldável", medidas: ["20mm", "25mm", "32mm", "40mm", "50mm", "60mm", "75mm", "85mm", "110mm"], foto: "img/p/te-de-reducao-pvc-marrom.jpg" },
  { linha: "pvcm", grupo: "Conexões", nome: "Redução PVC marrom", descricao: "Soldável", medidas: ["20mm", "25mm", "32mm", "40mm", "50mm", "60mm", "75mm", "85mm", "110mm"], foto: "img/p/reducao-pvc-marrom.jpg" },
  { linha: "pvcm", grupo: "Conexões", nome: "Luva PVC marrom", descricao: "Soldável", medidas: ["20mm", "25mm", "32mm", "40mm", "50mm", "60mm", "75mm", "85mm", "110mm"], foto: "img/p/luva-pvc-marrom.jpg" },
  { linha: "pvcm", grupo: "Conexões", nome: "Cap (tampão) PVC marrom", descricao: "Soldável", medidas: ["20mm", "25mm", "32mm", "40mm", "50mm", "60mm", "75mm", "85mm", "110mm"], foto: "img/p/cap-tampao-pvc-marrom.jpg" },
  { linha: "pvcm", grupo: "Conexões", nome: "União PVC marrom", descricao: "Soldável", medidas: ["20mm", "25mm", "32mm", "40mm", "50mm", "60mm", "75mm", "85mm", "110mm"], foto: "img/p/uniao-pvc-marrom.jpg" },
  { linha: "pvcm", grupo: "Conexões", nome: "Adaptador com rosca macho", descricao: "Soldável × rosca", medidas: ["20mm", "25mm", "32mm", "40mm", "50mm", "60mm", "75mm", "85mm", "110mm"], foto: "img/p/adaptador-com-rosca-macho.jpg" },
  { linha: "pvcm", grupo: "Conexões", nome: "Adaptador com rosca fêmea", descricao: "Soldável × rosca", medidas: ["20mm", "25mm", "32mm", "40mm", "50mm", "60mm", "75mm", "85mm", "110mm"], foto: "img/p/adaptador-com-rosca-femea.jpg" },
  { linha: "pvcm", grupo: "Conexões", nome: "Bucha de redução PVC marrom", descricao: "Soldável", medidas: ["20mm", "25mm", "32mm", "40mm", "50mm", "60mm", "75mm", "85mm", "110mm"], foto: "img/p/bucha-de-reducao-pvc-marrom.jpg" },
  { linha: "pvcm", grupo: "Conexões", nome: "Colar de tomada", descricao: "Derivação em rede", medidas: ["20mm", "25mm", "32mm", "40mm", "50mm", "60mm", "75mm", "85mm", "110mm"], foto: "img/p/colar-de-tomada.jpg" },

  /* ---------- PVC branco (esgoto) ---------- */
  { linha: "esgoto", grupo: "Tubos", nome: "Tubo PVC esgoto branco", descricao: "Barra de 6 m · série normal · NBR 5688", medidas: ["40mm", "50mm", "75mm", "100mm", "150mm", "200mm", "250mm", "300mm", "400mm"], foto: "img/p/tubo-pvc-esgoto-branco.jpg" },
  { linha: "esgoto", grupo: "Conexões", nome: "Cotovelo 90° PVC esgoto", descricao: "Ponta e bolsa", medidas: ["40mm", "50mm", "75mm", "100mm", "150mm", "200mm", "250mm", "300mm", "400mm"], foto: "img/p/cotovelo-90-pvc-esgoto.jpg" },
  { linha: "esgoto", grupo: "Conexões", nome: "Cotovelo 45° PVC esgoto", descricao: "Ponta e bolsa", medidas: ["40mm", "50mm", "75mm", "100mm", "150mm", "200mm", "250mm", "300mm", "400mm"], foto: "img/p/cotovelo-45-pvc-esgoto.jpg" },
  { linha: "esgoto", grupo: "Conexões", nome: "Curva longa 90° PVC esgoto", descricao: "Raio longo", medidas: ["40mm", "50mm", "75mm", "100mm", "150mm", "200mm", "250mm", "300mm", "400mm"], foto: "img/p/curva-longa-90-pvc-esgoto.jpg" },
  { linha: "esgoto", grupo: "Conexões", nome: "Tê 90° PVC esgoto", descricao: "Ponta e bolsa", medidas: ["40mm", "50mm", "75mm", "100mm", "150mm", "200mm", "250mm", "300mm", "400mm"], foto: "img/p/te-90-pvc-esgoto.jpg" },
  { linha: "esgoto", grupo: "Conexões", nome: "Tê 45° (junção) PVC esgoto", descricao: "Ponta e bolsa", medidas: ["40mm", "50mm", "75mm", "100mm", "150mm", "200mm", "250mm", "300mm", "400mm"], foto: "img/p/te-45-juncao-pvc-esgoto.jpg" },
  { linha: "esgoto", grupo: "Conexões", nome: "Tê de redução PVC esgoto", descricao: "Ponta e bolsa", medidas: ["40mm", "50mm", "75mm", "100mm", "150mm", "200mm", "250mm", "300mm", "400mm"], foto: "img/p/te-de-reducao-pvc-esgoto.jpg" },
  { linha: "esgoto", grupo: "Conexões", nome: "Redução concêntrica PVC esgoto", descricao: "", medidas: ["40mm", "50mm", "75mm", "100mm", "150mm", "200mm", "250mm", "300mm", "400mm"], foto: "img/p/reducao-concentrica-pvc-esgoto.jpg" },
  { linha: "esgoto", grupo: "Conexões", nome: "Redução excêntrica PVC esgoto", descricao: "", medidas: ["40mm", "50mm", "75mm", "100mm", "150mm", "200mm", "250mm", "300mm", "400mm"], foto: "img/p/reducao-excentrica-pvc-esgoto.jpg" },
  { linha: "esgoto", grupo: "Conexões", nome: "Cap (tampão) PVC esgoto", descricao: "", medidas: ["40mm", "50mm", "75mm", "100mm", "150mm", "200mm", "250mm", "300mm", "400mm"], foto: "img/p/cap-tampao-pvc-esgoto.jpg" },
  { linha: "esgoto", grupo: "Conexões", nome: "Luva PVC esgoto", descricao: "", medidas: ["40mm", "50mm", "75mm", "100mm", "150mm", "200mm", "250mm", "300mm", "400mm"], foto: "img/p/luva-pvc-esgoto.jpg" },
  { linha: "esgoto", grupo: "Conexões", nome: "Luva de correr PVC esgoto", descricao: "Para reparos", medidas: ["40mm", "50mm", "75mm", "100mm", "150mm", "200mm", "250mm", "300mm", "400mm"], foto: "img/p/luva-de-correr-pvc-esgoto.jpg" },
  { linha: "esgoto", grupo: "Conexões", nome: "Adaptador bolsa × ponta", descricao: "", medidas: ["40mm", "50mm", "75mm", "100mm", "150mm", "200mm", "250mm", "300mm", "400mm"], foto: "img/p/adaptador-bolsa-ponta.jpg" },
  { linha: "esgoto", grupo: "Conexões", nome: "Adaptador com anel", descricao: "", medidas: ["40mm", "50mm", "75mm", "100mm", "150mm", "200mm", "250mm", "300mm", "400mm"], foto: "img/p/adaptador-com-anel.jpg" },
  { linha: "esgoto", grupo: "Conexões", nome: "Junta elástica (anel de borracha)", descricao: "Vedação", medidas: ["40mm", "50mm", "75mm", "100mm", "150mm", "200mm", "250mm", "300mm", "400mm"], foto: "img/p/junta-elastica-anel-de-borracha.jpg" },
  { linha: "esgoto", grupo: "Conexões", nome: "Curva 22,5° PVC esgoto", descricao: "", medidas: ["40mm", "50mm", "75mm", "100mm", "150mm", "200mm", "250mm", "300mm", "400mm"], foto: "img/p/curva-22-5-pvc-esgoto.jpg" },
  { linha: "esgoto", grupo: "Conexões", nome: "Curva 87,5° PVC esgoto", descricao: "", medidas: ["40mm", "50mm", "75mm", "100mm", "150mm", "200mm", "250mm", "300mm", "400mm"], foto: "img/p/curva-87-5-pvc-esgoto.jpg" },

  /* ---------- Pneumática ---------- */
  { linha: "pneu", grupo: "Tubos e espirais", nome: "Tubo PU (poliuretano)", descricao: "Flexível · rolo", medidas: ["4mm", "6mm", "8mm", "10mm", "12mm", "16mm"], foto: "img/p/tubo-pu-poliuretano.jpg" },
  { linha: "pneu", grupo: "Tubos e espirais", nome: "Tubo PA (poliamida)", descricao: "Alta pressão · rolo", medidas: ["4mm", "6mm", "8mm", "10mm", "12mm", "16mm"], foto: "img/p/tubo-pa-poliamida.jpg" },
  { linha: "pneu", grupo: "Tubos e espirais", nome: "Tubo PE (polietileno)", descricao: "Translúcido · rolo", medidas: ["4mm", "6mm", "8mm", "10mm", "12mm", "16mm"], foto: "img/p/tubo-pe-polietileno.jpg" },
  { linha: "pneu", grupo: "Tubos e espirais", nome: "Espiral pneumático", descricao: "Mangueira espiral com engates", medidas: ["4mm", "6mm", "8mm", "10mm", "12mm"], foto: "img/p/espiral-pneumatico.jpg" },
  { linha: "pneu", grupo: "Conexões retas", nome: "União reta", descricao: "Engate rápido tubo × tubo", medidas: ["4mm", "6mm", "8mm", "10mm", "12mm", "16mm"], foto: "img/p/uniao-reta.jpg" },
  { linha: "pneu", grupo: "Conexões retas", nome: "União redução", descricao: "6-4 · 8-6 · 10-8 · 12-10 mm", medidas: ["6-4mm", "8-6mm", "10-8mm", "12-10mm"], foto: "img/p/uniao-reducao.jpg" },
  { linha: "pneu", grupo: "Conexões retas", nome: "Conector macho (BSPT)", descricao: "Rosca 1/8\" a 1/2\" · tubo 6 a 12 mm", medidas: ["1/8\"", "1/4\"", "3/8\"", "1/2\""], foto: "img/p/conector-macho-bspt.jpg" },
  { linha: "pneu", grupo: "Conexões retas", nome: "Conector fêmea (BSP)", descricao: "Rosca 1/8\" a 1/2\" · tubo 6 a 12 mm", medidas: ["1/8\"", "1/4\"", "3/8\"", "1/2\""], foto: "img/p/conector-femea-bsp.jpg" },
  { linha: "pneu", grupo: "Conexões retas", nome: "Passa painel", descricao: "Fixação em painel", medidas: ["6mm", "8mm", "10mm", "12mm"], foto: "img/p/passa-painel.jpg" },
  { linha: "pneu", grupo: "Cotovelos", nome: "Cotovelo 90° engate rápido", descricao: "Tubo × tubo", medidas: ["4mm", "6mm", "8mm", "10mm", "12mm", "16mm"], foto: "img/p/cotovelo-90-engate-rapido.jpg" },
  { linha: "pneu", grupo: "Cotovelos", nome: "Cotovelo macho 90°", descricao: "Rosca 1/8\" a 1/2\"", medidas: ["1/8\"", "1/4\"", "3/8\"", "1/2\""], foto: "img/p/cotovelo-macho-90.jpg" },
  { linha: "pneu", grupo: "Cotovelos", nome: "Cotovelo fêmea 90°", descricao: "Rosca 1/8\" a 1/2\"", medidas: ["1/8\"", "1/4\"", "3/8\"", "1/2\""], foto: "img/p/cotovelo-femea-90.jpg" },
  { linha: "pneu", grupo: "Cotovelos", nome: "Cotovelo redução 90°", descricao: "6-4 · 8-6 · 10-8 · 12-10 mm", medidas: ["6-4mm", "8-6mm", "10-8mm", "12-10mm"], foto: "img/p/cotovelo-reducao-90.jpg" },
  { linha: "pneu", grupo: "Cotovelos", nome: "Cotovelo duplo", descricao: "", medidas: ["6mm", "8mm", "10mm", "12mm"], foto: "img/p/cotovelo-duplo.jpg" },
  { linha: "pneu", grupo: "Tês e cruzetas", nome: "Tê união", descricao: "Engate rápido", medidas: ["4mm", "6mm", "8mm", "10mm", "12mm", "16mm"], foto: "img/p/te-uniao.jpg" },
  { linha: "pneu", grupo: "Tês e cruzetas", nome: "Tê macho central", descricao: "Rosca 1/8\" a 1/2\"", medidas: ["1/8\"", "1/4\"", "3/8\"", "1/2\""], foto: "img/p/te-macho-central.jpg" },
  { linha: "pneu", grupo: "Tês e cruzetas", nome: "Tê redução", descricao: "6-4-6 · 8-6-8 · 10-8-10 · 12-10-12", medidas: ["6-4-6", "8-6-8", "10-8-10", "12-10-12"], foto: "img/p/te-reducao.jpg" },
  { linha: "pneu", grupo: "Tês e cruzetas", nome: "Cruzeta união", descricao: "", medidas: ["6mm", "8mm", "10mm", "12mm"], foto: "img/p/cruzeta-uniao.jpg" },
  { linha: "pneu", grupo: "Tês e cruzetas", nome: "Tê lateral", descricao: "", medidas: ["6mm", "8mm", "10mm", "12mm"], foto: "img/p/te-lateral.jpg" },
  { linha: "pneu", grupo: "Acessórios e válvulas", nome: "Válvula esfera pneumática", descricao: "Engate rápido", medidas: ["6mm", "8mm", "10mm", "12mm"], foto: "img/p/valvula-esfera-pneumatica.jpg" },
  { linha: "pneu", grupo: "Acessórios e válvulas", nome: "Válvula de retenção pneumática", descricao: "", medidas: ["6mm", "8mm", "10mm", "12mm"], foto: "img/p/valvula-de-retencao-pneumatica.jpg" },
  { linha: "pneu", grupo: "Acessórios e válvulas", nome: "Regulador de fluxo", descricao: "", medidas: ["6mm", "8mm", "10mm", "12mm"], foto: "img/p/regulador-de-fluxo.jpg" },
  { linha: "pneu", grupo: "Acessórios e válvulas", nome: "Silenciador", descricao: "Bronze sinterizado", medidas: ["1/8\"", "1/4\"", "3/8\"", "1/2\""], foto: "img/p/silenciador.jpg" },
  { linha: "pneu", grupo: "Acessórios e válvulas", nome: "Distribuidor (manifold)", descricao: "Saídas múltiplas", medidas: ["6mm", "8mm", "10mm", "12mm"], foto: "img/p/distribuidor-manifold.jpg" },
  { linha: "pneu", grupo: "Acessórios e válvulas", nome: "Plug", descricao: "Para engate rápido", medidas: ["4mm", "6mm", "8mm", "10mm", "12mm"], foto: "img/p/plug.jpg" },
  { linha: "pneu", grupo: "Acessórios e válvulas", nome: "Tampão pneumático", descricao: "", medidas: ["4mm", "6mm", "8mm", "10mm", "12mm"], foto: "img/p/tampao-pneumatico.jpg" },
  { linha: "pneu", grupo: "Acessórios e válvulas", nome: "Redução macho/fêmea", descricao: "1/4\"×1/8\" · 3/8\"×1/4\" · 1/2\"×3/8\"", medidas: ["1/4\"×1/8\"", "3/8\"×1/4\"", "1/2\"×3/8\""], foto: "img/p/reducao-macho-femea.jpg" },
  { linha: "pneu", grupo: "Acessórios e válvulas", nome: "Redução tubo", descricao: "6-4 · 8-6 · 12-10 mm", medidas: ["6-4mm", "8-6mm", "12-10mm"], foto: "img/p/reducao-tubo.jpg" },
  { linha: "pneu", grupo: "Acessórios e válvulas", nome: "Clip de segurança", descricao: "Trava para engate", medidas: ["4mm", "6mm", "8mm", "10mm", "12mm"], foto: "img/p/clip-de-seguranca.jpg" },

  /* ---------- Parafusos, porcas e arruelas ---------- */
  { linha: "fix", grupo: "Parafusos aço carbono", nome: "Parafuso sextavado rosca parcial", descricao: "DIN 931 · aço carbono", medidas: ["M6", "M8", "M10", "M12", "M14", "M16", "M18", "M20", "M22", "M24", "M27", "M30", "1/4\"", "5/16\"", "3/8\"", "7/16\"", "1/2\"", "5/8\"", "3/4\"", "7/8\"", "1\"", "1.1/8\""], foto: "img/p/parafuso-sextavado-rosca-parcial.jpg" },
  { linha: "fix", grupo: "Parafusos aço carbono", nome: "Parafuso sextavado rosca total", descricao: "DIN 933 · aço carbono", medidas: ["M4", "M5", "M6", "M8", "M10", "M12", "M14", "M16", "M18", "M20", "M22", "M24", "1/4\"", "5/16\"", "3/8\"", "7/16\"", "1/2\"", "5/8\"", "3/4\"", "7/8\"", "1\""], foto: "img/p/parafuso-sextavado-rosca-total.jpg" },
  { linha: "fix", grupo: "Parafusos aço carbono", nome: "Parafuso Allen cilíndrico", descricao: "DIN 912 · aço carbono", medidas: ["M4", "M5", "M6", "M8", "M10", "M12", "M14", "M16", "M18", "M20", "1/4\"", "5/16\"", "3/8\"", "7/16\"", "1/2\"", "5/8\"", "3/4\""], foto: "img/p/parafuso-allen-cilindrico.jpg" },
  { linha: "fix", grupo: "Parafusos aço carbono", nome: "Parafuso cabeça chata Allen", descricao: "DIN 7991 · aço carbono", medidas: ["M4", "M5", "M6", "M8", "M10", "M12", "M14", "M16", "1/4\"", "5/16\"", "3/8\"", "7/16\"", "1/2\"", "5/8\""], foto: "img/p/parafuso-cabeca-chata-allen.jpg" },
  { linha: "fix", grupo: "Parafusos aço carbono", nome: "Parafuso francês", descricao: "DIN 603 · aço carbono", medidas: ["M6", "M8", "M10", "M12", "M14", "M16", "1/4\"", "5/16\"", "3/8\"", "7/16\"", "1/2\"", "5/8\""], foto: "img/p/parafuso-frances.jpg" },
  { linha: "fix", grupo: "Parafusos aço carbono", nome: "Parafuso flangeado", descricao: "DIN 6921 · aço carbono", medidas: ["M6", "M8", "M10", "M12", "M14", "M16", "1/4\"", "5/16\"", "3/8\"", "7/16\"", "1/2\"", "5/8\""], foto: "img/p/parafuso-flangeado.jpg" },
  { linha: "fix", grupo: "Parafusos aço carbono", nome: "Parafuso autoatarraxante", descricao: "Rosca soberba · aço carbono", medidas: ["4,2mm", "4,8mm", "5,5mm", "6,3mm"], foto: "img/p/parafuso-autoatarraxante.jpg" },
  { linha: "fix", grupo: "Parafusos aço carbono", nome: "Parafuso chipboard", descricao: "Rosca soberba · aço carbono", medidas: ["3,5mm", "4,0mm", "4,5mm", "5,0mm", "6,0mm"], foto: "img/p/parafuso-chipboard.jpg" },
  { linha: "fix", grupo: "Parafusos inox 304", nome: "Parafuso sextavado rosca parcial inox", descricao: "AISI 304", medidas: ["M6", "M8", "M10", "M12", "M14", "M16", "M18", "M20", "M22", "M24", "1/4\"", "5/16\"", "3/8\"", "7/16\"", "1/2\"", "5/8\"", "3/4\"", "7/8\"", "1\""], foto: "img/p/parafuso-sextavado-rosca-parcial-inox.jpg" },
  { linha: "fix", grupo: "Parafusos inox 304", nome: "Parafuso sextavado rosca total inox", descricao: "AISI 304", medidas: ["M4", "M5", "M6", "M8", "M10", "M12", "M14", "M16", "M18", "M20", "M22", "M24", "1/4\"", "5/16\"", "3/8\"", "7/16\"", "1/2\"", "5/8\"", "3/4\"", "7/8\"", "1\""], foto: "img/p/parafuso-sextavado-rosca-total-inox.jpg" },
  { linha: "fix", grupo: "Parafusos inox 304", nome: "Parafuso Allen cilíndrico inox", descricao: "AISI 304", medidas: ["M4", "M5", "M6", "M8", "M10", "M12", "M14", "M16", "M18", "M20", "1/4\"", "5/16\"", "3/8\"", "7/16\"", "1/2\"", "5/8\"", "3/4\""], foto: "img/p/parafuso-allen-cilindrico-inox.jpg" },
  { linha: "fix", grupo: "Parafusos inox 304", nome: "Parafuso cabeça chata Allen inox", descricao: "AISI 304", medidas: ["M4", "M5", "M6", "M8", "M10", "M12", "M14", "M16", "1/4\"", "5/16\"", "3/8\"", "7/16\"", "1/2\"", "5/8\""], foto: "img/p/parafuso-cabeca-chata-allen-inox.jpg" },
  { linha: "fix", grupo: "Parafusos inox 304", nome: "Parafuso francês inox", descricao: "AISI 304", medidas: ["M6", "M8", "M10", "M12", "M14", "M16", "1/4\"", "5/16\"", "3/8\"", "7/16\"", "1/2\"", "5/8\""], foto: "img/p/parafuso-frances-inox.jpg" },
  { linha: "fix", grupo: "Parafusos inox 304", nome: "Parafuso flangeado inox", descricao: "AISI 304", medidas: ["M6", "M8", "M10", "M12", "M14", "M16", "1/4\"", "5/16\"", "3/8\"", "7/16\"", "1/2\"", "5/8\""], foto: "img/p/parafuso-flangeado-inox.jpg" },
  { linha: "fix", grupo: "Parafusos inox 304", nome: "Parafuso autoatarraxante inox", descricao: "AISI 304", medidas: ["4,2mm", "4,8mm", "5,5mm", "6,3mm"], foto: "img/p/parafuso-autoatarraxante-inox.jpg" },
  { linha: "fix", grupo: "Parafusos inox 304", nome: "Parafuso chipboard inox", descricao: "AISI 304", medidas: ["3,5mm", "4,0mm", "4,5mm", "5,0mm", "6,0mm"], foto: "img/p/parafuso-chipboard-inox.jpg" },
  { linha: "fix", grupo: "Porcas", nome: "Porca sextavada", descricao: "DIN 934 · aço carbono", medidas: ["M4", "M5", "M6", "M8", "M10", "M12", "M14", "M16", "M18", "M20", "M22", "M24", "M27", "M30", "1/4\"", "5/16\"", "3/8\"", "7/16\"", "1/2\"", "5/8\"", "3/4\"", "7/8\"", "1\"", "1.1/8\""], foto: "img/p/porca-sextavada.jpg" },
  { linha: "fix", grupo: "Porcas", nome: "Porca sextavada alta", descricao: "DIN 6330 · aço carbono", medidas: ["M6", "M8", "M10", "M12", "M14", "M16", "M18", "M20", "M22", "M24", "1/4\"", "5/16\"", "3/8\"", "7/16\"", "1/2\"", "5/8\"", "3/4\"", "7/8\"", "1\""], foto: "img/p/porca-sextavada-alta.jpg" },
  { linha: "fix", grupo: "Porcas", nome: "Porca travante com nylon", descricao: "DIN 985 · aço carbono", medidas: ["M4", "M5", "M6", "M8", "M10", "M12", "M14", "M16", "M18", "M20", "M22", "M24", "1/4\"", "5/16\"", "3/8\"", "7/16\"", "1/2\"", "5/8\"", "3/4\"", "7/8\"", "1\""], foto: "img/p/porca-travante-com-nylon.jpg" },
  { linha: "fix", grupo: "Porcas", nome: "Porca borboleta", descricao: "DIN 315 · aço carbono", medidas: ["M4", "M5", "M6", "M8", "M10", "M12", "M14", "M16", "1/4\"", "5/16\"", "3/8\"", "7/16\"", "1/2\"", "5/8\""], foto: "img/p/porca-borboleta.jpg" },
  { linha: "fix", grupo: "Porcas", nome: "Porca flangeada", descricao: "DIN 6923 · aço carbono", medidas: ["M4", "M5", "M6", "M8", "M10", "M12", "M14", "M16", "1/4\"", "5/16\"", "3/8\"", "7/16\"", "1/2\"", "5/8\""], foto: "img/p/porca-flangeada.jpg" },
  { linha: "fix", grupo: "Porcas", nome: "Porca sextavada inox", descricao: "AISI 304", medidas: ["M4", "M5", "M6", "M8", "M10", "M12", "M14", "M16", "M18", "M20", "M22", "M24", "1/4\"", "5/16\"", "3/8\"", "7/16\"", "1/2\"", "5/8\"", "3/4\"", "7/8\"", "1\""], foto: "img/p/porca-sextavada-inox.jpg" },
  { linha: "fix", grupo: "Porcas", nome: "Porca travante com nylon inox", descricao: "AISI 304", medidas: ["M4", "M5", "M6", "M8", "M10", "M12", "M14", "M16", "M18", "M20", "M22", "M24", "1/4\"", "5/16\"", "3/8\"", "7/16\"", "1/2\"", "5/8\"", "3/4\"", "7/8\"", "1\""], foto: "img/p/porca-travante-com-nylon-inox.jpg" },
  { linha: "fix", grupo: "Porcas", nome: "Porca borboleta inox", descricao: "AISI 304", medidas: ["M4", "M5", "M6", "M8", "M10", "M12", "M14", "M16", "1/4\"", "5/16\"", "3/8\"", "7/16\"", "1/2\"", "5/8\""], foto: "img/p/porca-borboleta-inox.jpg" },
  { linha: "fix", grupo: "Porcas", nome: "Porca capa (cega) inox", descricao: "AISI 304", medidas: ["M4", "M5", "M6", "M8", "M10", "M12", "M14", "M16", "1/4\"", "5/16\"", "3/8\"", "7/16\"", "1/2\"", "5/8\""], foto: "img/p/porca-capa-cega-inox.jpg" },
  { linha: "fix", grupo: "Porcas", nome: "Porca flangeada inox", descricao: "AISI 304", medidas: ["M4", "M5", "M6", "M8", "M10", "M12", "M14", "M16", "1/4\"", "5/16\"", "3/8\"", "7/16\"", "1/2\"", "5/8\""], foto: "img/p/porca-flangeada-inox.jpg" },
  { linha: "fix", grupo: "Arruelas", nome: "Arruela lisa", descricao: "DIN 125 · aço carbono", medidas: ["M4", "M5", "M6", "M8", "M10", "M12", "M14", "M16", "M18", "M20", "M22", "M24", "M27", "M30", "1/4\"", "5/16\"", "3/8\"", "7/16\"", "1/2\"", "5/8\"", "3/4\"", "7/8\"", "1\"", "1.1/8\""], foto: "img/p/arruela-lisa.jpg" },
  { linha: "fix", grupo: "Arruelas", nome: "Arruela de pressão", descricao: "DIN 127 · aço carbono", medidas: ["M4", "M5", "M6", "M8", "M10", "M12", "M14", "M16", "M18", "M20", "M22", "M24", "1/4\"", "5/16\"", "3/8\"", "7/16\"", "1/2\"", "5/8\"", "3/4\"", "7/8\"", "1\""], foto: "img/p/arruela-de-pressao.jpg" },
  { linha: "fix", grupo: "Arruelas", nome: "Arruela larga", descricao: "DIN 9021 · aço carbono", medidas: ["M4", "M5", "M6", "M8", "M10", "M12", "M14", "M16", "M18", "M20", "M22", "M24", "1/4\"", "5/16\"", "3/8\"", "7/16\"", "1/2\"", "5/8\"", "3/4\"", "7/8\"", "1\""], foto: "img/p/arruela-larga.jpg" },
  { linha: "fix", grupo: "Arruelas", nome: "Arruela de trava interna", descricao: "DIN 6798 · aço carbono", medidas: ["M4", "M5", "M6", "M8", "M10", "M12", "M14", "M16", "M18", "M20", "1/4\"", "5/16\"", "3/8\"", "7/16\"", "1/2\"", "5/8\"", "3/4\""], foto: "img/p/arruela-de-trava-interna.jpg" },
  { linha: "fix", grupo: "Arruelas", nome: "Anel de trava externa", descricao: "DIN 6799 · aço carbono", medidas: ["M4", "M5", "M6", "M8", "M10", "M12", "M14", "M16", "M18", "M20", "1/4\"", "5/16\"", "3/8\"", "7/16\"", "1/2\"", "5/8\"", "3/4\""], foto: "img/p/anel-de-trava-externa.jpg" },
  { linha: "fix", grupo: "Arruelas", nome: "Arruela lisa inox", descricao: "AISI 304", medidas: ["M4", "M5", "M6", "M8", "M10", "M12", "M14", "M16", "M18", "M20", "M22", "M24", "1/4\"", "5/16\"", "3/8\"", "7/16\"", "1/2\"", "5/8\"", "3/4\"", "7/8\"", "1\""], foto: "img/p/arruela-lisa-inox.jpg" },
  { linha: "fix", grupo: "Arruelas", nome: "Arruela de pressão inox", descricao: "AISI 304", medidas: ["M4", "M5", "M6", "M8", "M10", "M12", "M14", "M16", "M18", "M20", "M22", "M24", "1/4\"", "5/16\"", "3/8\"", "7/16\"", "1/2\"", "5/8\"", "3/4\"", "7/8\"", "1\""], foto: "img/p/arruela-de-pressao-inox.jpg" },
  { linha: "fix", grupo: "Arruelas", nome: "Arruela larga inox", descricao: "AISI 304", medidas: ["M4", "M5", "M6", "M8", "M10", "M12", "M14", "M16", "M18", "M20", "M22", "M24", "1/4\"", "5/16\"", "3/8\"", "7/16\"", "1/2\"", "5/8\"", "3/4\"", "7/8\"", "1\""], foto: "img/p/arruela-larga-inox.jpg" },
  { linha: "fix", grupo: "Arruelas", nome: "Arruela dentada externa inox", descricao: "AISI 304", medidas: ["M4", "M5", "M6", "M8", "M10", "M12", "M14", "M16", "M18", "M20", "1/4\"", "5/16\"", "3/8\"", "7/16\"", "1/2\"", "5/8\"", "3/4\""], foto: "img/p/arruela-dentada-externa-inox.jpg" },
  { linha: "fix", grupo: "Arruelas", nome: "Arruela dentada interna inox", descricao: "AISI 304", medidas: ["M4", "M5", "M6", "M8", "M10", "M12", "M14", "M16", "M18", "M20", "1/4\"", "5/16\"", "3/8\"", "7/16\"", "1/2\"", "5/8\"", "3/4\""], foto: "img/p/arruela-dentada-interna-inox.jpg" },

  /* ---------- Consumíveis de solda ---------- */
  { linha: "solda", grupo: "Solda elétrica", nome: "Eletrodo E6013", descricao: "Uso geral · aço carbono", medidas: ["2,5mm", "3,25mm", "4,0mm"], foto: "img/p/eletrodo-e6013.jpg" },
  { linha: "solda", grupo: "Solda elétrica", nome: "Eletrodo E7018", descricao: "Baixo hidrogênio · estrutural", medidas: ["2,5mm", "3,25mm", "4,0mm"], foto: "img/p/eletrodo-e7018.jpg" },
  { linha: "solda", grupo: "Solda elétrica", nome: "Eletrodo E6011", descricao: "Penetração profunda", medidas: ["2,5mm", "3,25mm", "4,0mm"], foto: "img/p/eletrodo-e6011.jpg" },
  { linha: "solda", grupo: "Solda elétrica", nome: "Eletrodo E7024", descricao: "Alta deposição", medidas: ["3,25mm", "4,0mm", "5,0mm"], foto: "img/p/eletrodo-e6011.jpg" },
  { linha: "solda", grupo: "Solda elétrica", nome: "Eletrodo ferro fundido", descricao: "Reparo de ferro fundido", medidas: ["2,5mm", "3,25mm"], foto: "img/p/eletrodo-e6011.jpg" },
  { linha: "solda", grupo: "Solda elétrica", nome: "Eletrodo inox", descricao: "Aços inoxidáveis", medidas: ["2,5mm", "3,25mm"], foto: "img/p/eletrodo-inox.jpg" },
  { linha: "solda", grupo: "Solda elétrica", nome: "Eletrodo de cobre e alumínio", descricao: "Metais não ferrosos", medidas: ["2,5mm", "3,25mm"], foto: "img/p/eletrodo-de-cobre-e-aluminio.jpg" },
  { linha: "solda", grupo: "Solda MIG", nome: "Arame MIG aço carbono", descricao: "ER70S-6 · cobreado", medidas: ["0,8mm", "0,9mm", "1,0mm", "1,2mm"], foto: "img/p/arame-mig-aco-carbono.jpg" },
  { linha: "solda", grupo: "Solda MIG", nome: "Arame MIG inox", descricao: "ER308L · ER316L", medidas: ["ER308L", "ER316L"], foto: "img/p/arame-mig-inox.jpg" },
  { linha: "solda", grupo: "Solda MIG", nome: "Arame MIG alumínio", descricao: "ER4043 · ER5356", medidas: ["ER4043", "ER5356"], foto: "img/p/arame-mig-aluminio.jpg" },
  { linha: "solda", grupo: "Solda MIG", nome: "Bico de contato MIG", descricao: "Cobre", medidas: ["0,6mm", "0,8mm", "0,9mm", "1,0mm", "1,2mm", "1,6mm"], foto: "img/p/bico-de-contato-mig.jpg" },
  { linha: "solda", grupo: "Solda MIG", nome: "Bocal MIG", descricao: "Cônico e cilíndrico", medidas: ["Padrão"], foto: "img/p/bocal-mig.jpg" },
  { linha: "solda", grupo: "Solda MIG", nome: "Difusor MIG", descricao: "", medidas: ["Padrão"], foto: "img/p/difusor-mig.jpg" },
  { linha: "solda", grupo: "Solda TIG", nome: "Vareta TIG", descricao: "ER70S-6 · ER308L · ER316L · ER4043 · ER5356 · cobre · latão", medidas: ["ER70S-6", "ER308L", "ER316L", "ER4043", "ER5356", "Cobre", "Latão"], foto: "img/p/vareta-tig.jpg" },
  { linha: "solda", grupo: "Solda TIG", nome: "Bocal cerâmico TIG", descricao: "Alumina", medidas: ["Nº 4", "Nº 5", "Nº 6", "Nº 7", "Nº 8", "Nº 10"], foto: "img/p/bocal-ceramico-tig.jpg" },
  { linha: "solda", grupo: "Solda TIG", nome: "Porta pinça TIG", descricao: "Latão", medidas: ["1,0mm", "1,6mm", "2,4mm", "3,2mm"], foto: "img/p/porta-pinca-tig.jpg" },
  { linha: "solda", grupo: "Solda TIG", nome: "Pinça TIG", descricao: "Cobre", medidas: ["1,0mm", "1,6mm", "2,4mm", "3,2mm"], foto: "img/p/pinca-tig.jpg" },
  { linha: "solda", grupo: "Solda TIG", nome: "Tampa TIG", descricao: "", medidas: ["Curta", "Média", "Longa"], foto: "img/p/tampa-tig.jpg" },
  { linha: "solda", grupo: "Solda TIG", nome: "Lente de gás TIG", descricao: "", medidas: ["Padrão"], foto: "img/p/lente-de-gas-tig.jpg" },
  { linha: "solda", grupo: "Acessórios e EPIs", nome: "Anti-respingo", descricao: "Spray e líquido", medidas: ["Spray", "Líquido"], foto: "img/p/anti-respingo.jpg" },
  { linha: "solda", grupo: "Acessórios e EPIs", nome: "Esquadro magnético", descricao: "Posicionamento para solda", medidas: ["Pequeno", "Médio", "Grande"], foto: "img/p/esquadro-magnetico.jpg" },
  { linha: "solda", grupo: "Acessórios e EPIs", nome: "Regulador de gás", descricao: "Argônio · CO₂ · mistura", medidas: ["Argônio", "CO₂", "Mistura"], foto: "img/p/regulador-de-gas.jpg" },
  { linha: "solda", grupo: "Acessórios e EPIs", nome: "Mangueira de gás", descricao: "Argônio · CO₂ · oxigênio", medidas: ["Argônio", "CO₂", "Oxigênio"], foto: "img/p/mangueira-de-gas.jpg" },
  { linha: "solda", grupo: "Acessórios e EPIs", nome: "Escova de limpeza", descricao: "Aço e inox", medidas: ["Manual", "Para esmerilhadeira"], foto: "img/p/escova-de-limpeza.jpg" },
  { linha: "solda", grupo: "Acessórios e EPIs", nome: "Luvas e EPIs", descricao: "Luva de raspa, avental e proteção", medidas: ["Sob consulta"], foto: "img/p/luvas-e-epis.jpg" },

  /* ---------- Discos abrasivos ---------- */
  { linha: "discos", grupo: "Corte", nome: "Disco de corte", descricao: "Corte rápido e preciso · aço carbono e inox", medidas: ["4.1/2\"", "7\"", "9\""], foto: "img/p/disco-de-corte.jpg" },
  { linha: "discos", grupo: "Desbaste", nome: "Disco de desbaste", descricao: "Alta remoção de material", medidas: ["4.1/2\"", "7\""], foto: "img/p/disco-de-desbaste.jpg" },
  { linha: "discos", grupo: "Flap", nome: "Disco flap", descricao: "Acabamento e uniformização", medidas: ["4.1/2\"", "7\""], foto: "img/p/disco-flap.jpg" },
  { linha: "discos", grupo: "Limpeza", nome: "Disco de limpeza", descricao: "Remove oxidação, tinta e impurezas", medidas: ["7\" azul", "7\" vermelho"], foto: "img/p/disco-de-limpeza.jpg" },
];
