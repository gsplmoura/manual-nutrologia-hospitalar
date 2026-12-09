"""Registro de como as peças de _estilo/marca/ foram geradas. Exige Literata e Inter variáveis (github.com/google/fonts), uharfbuzz, fontTools e cairosvg; ajuste FONTES e SAIDA.
Gera o selo (marcador de página) e as peças de marca em SVG com letras em curvas, e os PNGs."""
import os
import uharfbuzz as hb
import cairosvg
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

FONTES = "/home/claude/fontes"
SAIDA = "/home/claude/marca/saida"
os.makedirs(SAIDA, exist_ok=True)

MARINHO = "#1E3A5F"
BORDO_VIVO = "#C9505E"
PAPEL = "#FCFBF8"
ROSA = "#E9C9CD"
AZUL_GELO = "#C9D6E6"


class Fonte:
    def __init__(self, caminho):
        self.tt = TTFont(caminho)
        self.gs = self.tt.getGlyphSet()
        self.upem = self.tt["head"].unitsPerEm
        blob = hb.Blob.from_file_path(caminho)
        self.hbfont = hb.Font(hb.Face(blob))

    def caminho(self, texto, tamanho, x, y, ancora="start"):
        """Devolve (d, largura) do texto como contorno SVG, linha de base em y."""
        buf = hb.Buffer()
        buf.add_str(texto)
        buf.guess_segment_properties()
        hb.shape(self.hbfont, buf, {"kern": True, "liga": True})
        escala = tamanho / self.upem
        largura = sum(p.x_advance for p in buf.glyph_positions) * escala
        if ancora == "middle":
            x -= largura / 2
        elif ancora == "end":
            x -= largura
        pen = SVGPathPen(self.gs)
        cx = 0
        ordem = self.tt.getGlyphOrder()
        for info, pos in zip(buf.glyph_infos, buf.glyph_positions):
            nome = ordem[info.codepoint]
            t = TransformPen(pen, (escala, 0, 0, -escala, x + (cx + pos.x_offset) * escala, y - pos.y_offset * escala))
            self.gs[nome].draw(t)
            cx += pos.x_advance
        return pen.getCommands(), largura

    def caixa_maiuscula(self, letra, tamanho):
        bp = BoundsPen(self.gs)
        self.gs[self.tt.getBestCmap()[ord(letra)]].draw(bp)
        xmin, ymin, xmax, ymax = bp.bounds
        e = tamanho / self.upem
        return xmin * e, ymin * e, xmax * e, ymax * e


TITULO = Fonte(f"{FONTES}/Literata-SemiBold-display.ttf")
TEXTO = Fonte(f"{FONTES}/Inter-Medium-display.ttf")


def selo(cor_fita, cor_letra, cor_faixa=BORDO_VIVO, x=0, y=0, altura=96):
    """Marcador de página: largura 56, altura 96 na escala 1. Devolve um <g>."""
    e = altura / 96
    tam = 50
    xmin, ymin, xmax, ymax = TITULO.caixa_maiuscula("N", tam)
    # centro óptico da letra entre a faixa (y=6) e o início do entalhe (y=76)
    centro_y = 40
    base = centro_y + (ymax + ymin) / 2
    d, _ = TITULO.caminho("N", tam, 28, base, "middle")
    return (f'<g transform="translate({x:.2f} {y:.2f}) scale({e:.4f})">'
            f'<path d="M0 0 H56 V96 L28 76 L0 96 Z" fill="{cor_fita}"/>'
            f'<rect x="0" y="0" width="56" height="6" fill="{cor_faixa}"/>'
            f'<path d="{d}" fill="{cor_letra}"/></g>')


def svg(largura, altura, corpo, fundo=None, titulo="Manual Prático de Nutrologia Hospitalar"):
    f = f'<rect width="{largura}" height="{altura}" fill="{fundo}"/>' if fundo else ""
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{largura}" height="{altura}" '
            f'viewBox="0 0 {largura} {altura}" role="img"><title>{titulo}</title>{f}{corpo}</svg>\n')


def salvar(nome, conteudo, pngs=()):
    caminho = f"{SAIDA}/{nome}.svg"
    open(caminho, "w").write(conteudo)
    for largura, sufixo in pngs:
        cairosvg.svg2png(bytestring=conteudo.encode(), write_to=f"{SAIDA}/{nome}{sufixo}.png", output_width=largura)


def titulo_duas_linhas(x, y, tam, cor, ancora="start", entrelinha=1.18):
    d1, w1 = TITULO.caminho("Manual Prático de", tam, x, y, ancora)
    d2, w2 = TITULO.caminho("Nutrologia Hospitalar", tam, x, y + tam * entrelinha, ancora)
    return f'<path d="{d1} {d2}" fill="{cor}"/>', max(w1, w2)


# 1. Selo principal (fundos claros) e selo claro (fundos marinho/escuros)
salvar("selo", svg(56, 96, selo(MARINHO, PAPEL)), [(512, "-512"), (128, "-128")])
salvar("selo-claro", svg(56, 96, selo(PAPEL, MARINHO)), [(512, "-512"), (128, "-128")])

# 2. Favicon: quadrado, fundo transparente, selo ocupando a altura
fav = svg(96, 96, selo(MARINHO, PAPEL, x=20, y=0))
salvar("favicon", fav, [(256, ""), (32, "-32")])

# 3. Avatar do YouTube: 800 x 800, recorte circular
salvar("avatar-youtube", svg(800, 800, selo(MARINHO, PAPEL, x=400 - 0.62 * 800 * 56 / 96 / 2, y=400 - 0.62 * 800 / 2, altura=0.62 * 800), fundo=PAPEL), [(800, "")])

# 4. Assinatura horizontal (selo + título) para fundos claros e para fundos marinho
for nome, fita, letra, cor_txt in [("assinatura", MARINHO, PAPEL, MARINHO), ("assinatura-clara", PAPEL, MARINHO, "#FFFFFF")]:
    tit, w = titulo_duas_linhas(70, 40, 30, cor_txt)
    salvar(nome, svg(int(70 + w + 4), 96, selo(fita, letra) + tit), [(1200, "")])

# 5. Imagem de compartilhamento (WhatsApp, redes): 1200 x 630
tit, w = titulo_duas_linhas(300, 285, 64, "#FFFFFF")
d_sub, _ = TEXTO.caminho("Livro online e aulas em vídeo · acesso livre", 30, 300, 425)
og = (selo(PAPEL, MARINHO, x=120, y=175, altura=280) + tit + f'<path d="{d_sub}" fill="{AZUL_GELO}"/>'
      + f'<rect x="0" y="0" width="1200" height="12" fill="{BORDO_VIVO}"/>')
salvar("compartilhamento", svg(1200, 630, og, fundo=MARINHO), [(1200, "")])

# 6. Banner do YouTube: 2560 x 1440; área segura central 1546 x 423 (x 507-2053, y 508-931)
tit, w = titulo_duas_linhas(0, 0, 84, "#FFFFFF")
altura_selo = 300
largura_total = altura_selo * 56 / 96 + 60 + w
x0 = (2560 - largura_total) / 2
tit, w = titulo_duas_linhas(x0 + altura_selo * 56 / 96 + 60, 690, 84, "#FFFFFF")
banner = (selo(PAPEL, MARINHO, x=x0, y=570, altura=altura_selo) + tit
          + f'<rect x="0" y="1428" width="2560" height="12" fill="{BORDO_VIVO}"/>')
salvar("banner-youtube", svg(2560, 1440, banner, fundo=MARINHO), [(2560, "")])

print(sorted(os.listdir(SAIDA)))
