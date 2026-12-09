// Registro de como _estilo/modelo-slides.pptx foi gerado (pptxgenjs + react-icons + sharp).
// Os caminhos abaixo são do ambiente onde foi rodado; ajuste MARCA, SAIDA e o caminho de apply_theme.js para rodar de novo.
const pptxgen = require("pptxgenjs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");
const fs = require("fs");
const { TbBulb, TbInfoCircle, TbAlertTriangle, TbAlertCircle, TbScale } = require("react-icons/tb");
const { applyTheme } = require("/root/.claude/skills/synced/32850ba5-adb7-4c20-9e8a-9c98796686fe_6dbb998b-8a48-44b4-a219-3f9e197d4592/pptx/scripts/apply_theme.js");

const MARCA = "/home/claude/proj/_estilo/marca/";
const SAIDA = "/home/claude/slides/modelo-slides.pptx";

const THEME = {
  name: "Manual Prático de Nutrologia Hospitalar",
  headFontFace: "Literata",
  bodyFontFace: "Inter",
  colors: {
    dk1: "2B2B2B", lt1: "FFFFFF", dk2: "1E3A5F", lt2: "FCFBF8",
    accent1: "1E3A5F", accent2: "8C2F39", accent3: "B7791F", accent4: "B42318",
    accent5: "5A5A8C", accent6: "5F6B7A", hlink: "1E3A5F", folHlink: "8C2F39",
  },
};
// Cores fixas usadas só sobre o fundo marinho (não fazem parte do esquema do tema)
const ROSA = "E9C9CD", AZUL_GELO = "C9D6E6", BORDO_VIVO = "C9505E", BRANCO = "FFFFFF";

async function icone(Comp, cor) {
  const svg = ReactDOMServer.renderToStaticMarkup(React.createElement(Comp, { color: "#" + cor, size: 256 }));
  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + buf.toString("base64");
}
const img = (f) => "image/png;base64," + fs.readFileSync(MARCA + f).toString("base64");

(async () => {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_16x9"; // 10 x 5.625 in
  pres.author = "Gustavo Santos Paiva Laender Moura";
  pres.title = "Modelo de slides — Manual Prático de Nutrologia Hospitalar";
  pres.subject = "Modelo de aula";
  pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
  const C = pres.SchemeColor;

  const ASSINATURA_CLARA = img("assinatura-clara.png");   // 1200 x 291
  const SELO = img("selo-512.png");                       // 512 x 878
  const SELO_CLARO = img("selo-claro-512.png");

  const rodape = [
    { image: { data: SELO, x: 0.5, y: 5.13, w: 0.175, h: 0.3 } },
    { text: { text: "Manual Prático de Nutrologia Hospitalar · CC BY-NC-ND 4.0",
      options: { x: 0.75, y: 5.13, w: 6, h: 0.3, fontSize: 10, color: C.accent6, fontFace: "Inter", margin: 0, valign: "middle" } } },
  ];
  const numero = { x: 8.9, y: 5.13, w: 0.6, h: 0.3, fontSize: 10, color: C.accent6, fontFace: "Inter", align: "right" };

  // ---------- Layouts ----------
  pres.defineSlideMaster({
    title: "Capa",
    background: { color: C.accent1 },
    objects: [
      { image: { data: ASSINATURA_CLARA, x: 0.75, y: 4.55, w: 2.6, h: 2.6 * 291 / 1200 } },
      { placeholder: { options: { name: "tema", type: "body", x: 0.75, y: 0.9, w: 8.5, h: 0.45, fontSize: 18, color: ROSA, fontFace: "Inter", margin: 0 }, text: "Tema (nome da parte ou do capítulo)" } },
      { placeholder: { options: { name: "title", type: "title", align: "left", x: 0.75, y: 1.45, w: 8.5, h: 1.9, fontSize: 40, bold: true, color: BRANCO, valign: "top", margin: 0 }, text: "Pergunta clínica da aula" } },
      { placeholder: { options: { name: "serie", type: "body", x: 0.75, y: 3.5, w: 8.5, h: 0.4, fontSize: 16, color: AZUL_GELO, fontFace: "Inter", margin: 0 }, text: "Aula 1 de 3" } },
    ],
  });

  pres.defineSlideMaster({
    title: "Divisoria",
    background: { color: C.accent1 },
    objects: [
      { image: { data: SELO_CLARO, x: 0.75, y: 1.55, w: 0.47, h: 0.8 } },
      { placeholder: { options: { name: "title", type: "title", align: "left", x: 0.75, y: 2.55, w: 8.5, h: 1.2, fontSize: 34, bold: true, color: BRANCO, valign: "top", margin: 0 }, text: "Título da seção" } },
    ],
  });

  pres.defineSlideMaster({
    title: "Conteudo",
    background: { color: C.background2 },
    margin: [0.5, 0.5, 0.6, 0.5],
    objects: [
      ...rodape,
      { placeholder: { options: { name: "title", type: "title", align: "left", x: 0.5, y: 0.35, w: 9, h: 0.75, fontSize: 28, bold: true, color: C.accent1, valign: "top", margin: 0 }, text: "Título do slide" } },
      { placeholder: { options: { name: "body", type: "body", x: 0.5, y: 1.3, w: 9, h: 3.6, fontSize: 18, color: C.text1, valign: "top", margin: 0, paraSpaceAfter: 8 }, text: "Texto" } },
    ],
    slideNumber: numero,
  });

  pres.defineSlideMaster({
    title: "Somente titulo",
    background: { color: C.background2 },
    margin: [0.5, 0.5, 0.6, 0.5],
    objects: [
      ...rodape,
      { placeholder: { options: { name: "title", type: "title", align: "left", x: 0.5, y: 0.35, w: 9, h: 0.75, fontSize: 28, bold: true, color: C.accent1, valign: "top", margin: 0 }, text: "Título do slide" } },
    ],
    slideNumber: numero,
  });

  pres.defineSlideMaster({
    title: "Referencias",
    background: { color: C.background2 },
    margin: [0.5, 0.5, 0.6, 0.5],
    objects: [
      ...rodape,
      { placeholder: { options: { name: "title", type: "title", align: "left", x: 0.5, y: 0.35, w: 9, h: 0.6, fontSize: 24, bold: true, color: C.accent1, valign: "top", margin: 0 }, text: "Referências" } },
      { placeholder: { options: { name: "body", type: "body", x: 0.5, y: 1.1, w: 9, h: 3.85, fontSize: 11, color: C.text1, valign: "top", margin: 0, paraSpaceAfter: 6 }, text: "Referências em Vancouver" } },
    ],
    slideNumber: numero,
  });

  pres.defineSlideMaster({
    title: "Encerramento",
    background: { color: C.accent1 },
    objects: [
      { image: { data: SELO_CLARO, x: 0.75, y: 1.0, w: 0.47, h: 0.8 } },
      { placeholder: { options: { name: "title", type: "title", align: "left", x: 0.75, y: 2.0, w: 8.5, h: 0.8, fontSize: 30, bold: true, color: BRANCO, valign: "top", margin: 0 }, text: "Para aprofundar" } },
      { placeholder: { options: { name: "body", type: "body", x: 0.75, y: 2.9, w: 8.5, h: 1.3, fontSize: 16, color: AZUL_GELO, fontFace: "Inter", valign: "top", margin: 0 }, text: "Link do capítulo no manual" } },
      { text: { text: "Conteúdo educacional: não substitui avaliação individual nem protocolos institucionais. CC BY-NC-ND 4.0.",
        options: { x: 0.75, y: 4.85, w: 8.5, h: 0.4, fontSize: 10, color: AZUL_GELO, fontFace: "Inter", margin: 0 } } },
    ],
  });

  // ---------- Slides de exemplo ----------
  pres.addSection({ title: "Abertura" });
  let s = pres.addSlide({ masterName: "Capa", sectionTitle: "Abertura" });
  s.addText("Síndrome de realimentação", { placeholder: "tema" });
  s.addText("Quem está em risco?", { placeholder: "title" });
  s.addText("Aula 1 de 3", { placeholder: "serie" });
  s.addNotes("Layout Capa. Tema = nome da parte ou do capítulo no manual. Título = a pergunta clínica da aula, curta. Série = posição na playlist. Mesmos textos da miniatura do YouTube.");

  s = pres.addSlide({ masterName: "Conteudo", sectionTitle: "Abertura" });
  s.addText("Objetivos da aula", { placeholder: "title" });
  s.addText([
    { text: "Objetivo 1, começando por um verbo (reconhecer, calcular, prescrever)", options: { bullet: true, breakLine: true } },
    { text: "Objetivo 2", options: { bullet: true, breakLine: true } },
    { text: "Objetivo 3", options: { bullet: true } },
  ], { placeholder: "body" });
  s.addNotes("Layout Conteudo: título e texto com marcadores. No máximo 6 linhas por slide.");

  pres.addSection({ title: "Conteúdo" });
  s = pres.addSlide({ masterName: "Divisoria", sectionTitle: "Conteúdo" });
  s.addText("Título da seção, igual ao da seção no capítulo", { placeholder: "title" });
  s.addNotes("Layout Divisoria: uma por seção do capítulo coberta pela aula. Use o mesmo nome da seção no manual.");

  // Caixas
  const CAIXAS = [
    { nome: "Ponto-chave", cor: "8C2F39", esquema: C.accent2, icone: TbBulb, texto: "A mensagem que o residente deve levar." },
    { nome: "Na prática", cor: "1E3A5F", esquema: C.accent1, icone: TbInfoCircle, texto: "Conduta, dose ou esquema de prescrição." },
    { nome: "Armadilha", cor: "8A5A14", esquema: C.accent3, icone: TbAlertTriangle, texto: "Erro comum e como evitar." },
    { nome: "Atenção", cor: "B42318", esquema: C.accent4, icone: TbAlertCircle, texto: "Risco grave; quando parar." },
    { nome: "Divergência entre diretrizes", cor: "5A5A8C", esquema: C.accent5, icone: TbScale, texto: "Onde as diretrizes discordam e qual seguimos." },
  ];
  for (const c of CAIXAS) c.png = await icone(c.icone, c.cor);

  function caixa(slide, c, x, y, w, h, tamTexto = 14) {
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.08, fill: { color: c.esquema, transparency: 88 }, line: { type: "none" }, objectName: "Caixa " + c.nome });
    slide.addImage({ data: c.png, x: x + 0.2, y: y + 0.18, w: 0.3, h: 0.3, altText: c.nome, objectName: "Ícone " + c.nome });
    slide.addText(c.nome, { x: x + 0.6, y: y + 0.16, w: w - 0.8, h: 0.34, fontSize: 13, bold: true, color: c.cor, fontFace: "Inter", margin: 0, valign: "middle", isTextBox: true, objectName: "Rótulo " + c.nome });
    slide.addText(c.texto, { x: x + 0.2, y: y + 0.6, w: w - 0.4, h: h - 0.75, fontSize: tamTexto, color: C.text1, margin: 0, valign: "top", isTextBox: true, objectName: "Texto " + c.nome });
  }

  s = pres.addSlide({ masterName: "Somente titulo", sectionTitle: "Conteúdo" });
  s.addText("As cinco caixas do manual", { placeholder: "title" });
  const posicoes = [[0.5, 1.3, 2.9], [3.55, 1.3, 2.9], [6.6, 1.3, 2.9], [0.5, 3.1, 2.9], [3.55, 3.1, 5.95]];
  CAIXAS.forEach((c, i) => caixa(s, c, posicoes[i][0], posicoes[i][1], posicoes[i][2], 1.6));
  s.addNotes("Mesmos nomes, cores e usos das caixas do livro. Slide de referência: copie e cole a caixa necessária. As cores seguem o tema (acentos 1 a 5).");

  s = pres.addSlide({ masterName: "Somente titulo", sectionTitle: "Conteúdo" });
  s.addText("Texto com caixa", { placeholder: "title" });
  s.addText([
    { text: "Ideia principal do slide", options: { bullet: true, breakLine: true } },
    { text: "Detalhe ou explicação", options: { bullet: true, breakLine: true } },
    { text: "Detalhe ou explicação", options: { bullet: true } },
  ], { x: 0.5, y: 1.3, w: 4.9, h: 3.5, fontSize: 18, color: C.text1, valign: "top", margin: 0, paraSpaceAfter: 8, isTextBox: true });
  caixa(s, { ...CAIXAS[0], texto: "Uma frase com a mensagem principal do slide." }, 5.8, 1.3, 3.7, 1.9, 16);
  s.addNotes("Layout Somente titulo com duas colunas: texto à esquerda, caixa à direita.");

  s = pres.addSlide({ masterName: "Somente titulo", sectionTitle: "Conteúdo" });
  s.addText("Número em destaque", { placeholder: "title" });
  [["00–00", "unidade", "O que o número significa"], ["00%", "unidade", "O que o número significa"], ["00", "unidade", "O que o número significa"]].forEach((d, i) => {
    const x = 0.5 + i * 3.05;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.4, w: 2.9, h: 2.9, rectRadius: 0.08, fill: { color: C.accent1, transparency: 92 }, line: { type: "none" }, objectName: "Cartão " + (i + 1) });
    s.addText(d[0], { x: x + 0.2, y: 1.65, w: 2.5, h: 0.9, fontSize: 44, bold: true, fontFace: "Literata", color: C.accent1, margin: 0, isTextBox: true });
    s.addText(d[1], { x: x + 0.2, y: 2.55, w: 2.5, h: 0.35, fontSize: 14, color: C.accent2, bold: true, margin: 0, isTextBox: true });
    s.addText(d[2], { x: x + 0.2, y: 3.0, w: 2.5, h: 1.1, fontSize: 14, color: C.text1, margin: 0, valign: "top", isTextBox: true });
  });
  s.addNotes("Para metas, doses e limiares. Todo número precisa de referência no slide de referências.");

  s = pres.addSlide({ masterName: "Somente titulo", sectionTitle: "Conteúdo" });
  s.addText("Tabela", { placeholder: "title" });
  const cab = (t) => ({ text: t, options: { bold: true, color: C.background1, fill: { color: C.accent1 }, fontFace: "Inter" } });
  const cel = (t) => ({ text: t, options: { color: C.text1, fontFace: "Inter" } });
  s.addTable([
    [cab("Critério"), cab("Coluna 1"), cab("Coluna 2")],
    [cel("Linha 1"), cel("Valor"), cel("Valor")],
    [cel("Linha 2"), cel("Valor"), cel("Valor")],
    [cel("Linha 3"), cel("Valor"), cel("Valor")],
  ], { x: 0.5, y: 1.3, w: 9, colW: [3, 3, 3], fontSize: 14, border: { type: "solid", pt: 0.75, color: "E5DFD3" }, rowH: 0.5, valign: "middle", margin: [0, 0.12, 0, 0.12] });
  s.addText("Fonte: autor, ano [número da referência].", { x: 0.5, y: 3.95, w: 9, h: 0.3, fontSize: 10, color: C.accent6, margin: 0, isTextBox: true });
  s.addNotes("Tabela com cabeçalho marinho e linhas finas. Unidades no cabeçalho. Fonte logo abaixo.");

  pres.addSection({ title: "Fechamento" });
  s = pres.addSlide({ masterName: "Referencias", sectionTitle: "Fechamento" });
  s.addText("Referências", { placeholder: "title" });
  s.addText([
    { text: "1. Sobrenome AB, Sobrenome CD. Título do artigo. Abreviatura da Revista. Ano;Vol(Num):páginas. doi:", options: { breakLine: true } },
    { text: "2. Referência em Vancouver, na ordem de citação nos slides.", options: {} },
  ], { placeholder: "body" });
  s.addNotes("Vancouver, numeradas na ordem em que aparecem. As mesmas vão na descrição do vídeo.");

  s = pres.addSlide({ masterName: "Encerramento", sectionTitle: "Fechamento" });
  s.addText("Para aprofundar", { placeholder: "title" });
  s.addText([
    { text: "Capítulo completo no Manual Prático de Nutrologia Hospitalar:", options: { breakLine: true } },
    { text: "endereço do capítulo", options: { bold: true, color: BRANCO } },
  ], { placeholder: "body" });
  s.addNotes("Layout Encerramento: link do capítulo correspondente. Próxima aula da série, se houver.");

  await pres.writeFile({ fileName: SAIDA });
  await applyTheme(SAIDA, THEME);
  console.log("ok");
})();
