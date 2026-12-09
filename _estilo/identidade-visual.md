# Identidade visual

Direção escolhida: **acadêmica clássica** — aparência de livro-texto, sóbria, sem marca institucional. Vale para o site do manual, as calculadoras, os slides das aulas e as miniaturas do YouTube.

Para mudar uma cor ou fonte, altere este guia **e** os arquivos que a usam (lista no fim), no mesmo commit.

## Princípios

- Legibilidade antes de enfeite: texto escuro sobre fundo claro, contraste mínimo de 4,5:1 para texto (WCAG AA).
- Duas cores de marca e nada mais: **marinho** (estrutura) e **bordô** (destaque). As cores das caixas de alerta têm função, não decoração.
- Cor nunca é a única forma de transmitir informação: toda caixa tem título e ícone; gráficos têm rótulos.
- Sem logotipos institucionais (HCFMRP-USP, USP) em nenhum produto.

## Marca

O nome é o próprio título, **Manual Prático de Nutrologia Hospitalar**, sem sigla nem nome alternativo. O símbolo é o **selo marcador de página**: fita de livro marinho com faixa superior em bordô vivo e um N em Literata. Arquivos em `marca/`, com as letras convertidas em curvas (não dependem de fontes instaladas).

| Arquivo | Uso |
|---|---|
| `selo.svg`, `selo-512.png` | Selo para fundos claros |
| `selo-claro.svg`, `selo-claro-512.png` | Selo para fundos marinho ou escuros |
| `assinatura.svg` / `.png` | Selo + título, para fundos claros |
| `assinatura-clara.svg` / `.png` | Selo + título, para fundos marinho |
| `favicon.svg`, `favicon.png`, `favicon-32.png` | Ícone do site (já ligado no `_quarto.yml`) |
| `avatar-youtube.png` | Foto do canal, 800 × 800, segura para o recorte circular |
| `banner-youtube.svg` / `.png` | Capa do canal, 2560 × 1440, conteúdo na área segura central |
| `compartilhamento.svg` / `.png` | Pré-visualização de links (WhatsApp, redes), 1200 × 630 (já ligada no `_quarto.yml`) |

Regras: espaço livre em volta do selo de pelo menos a largura da faixa superior; não girar, esticar, recolorir nem pôr sombra; altura mínima de 16 px. `_gerar-marca.py` (nesta pasta) registra como as peças foram geradas (exige as fontes Literata e Inter variáveis do repositório google/fonts).

## Paleta

### Tema claro (padrão)

| Nome | Hex | Uso |
|---|---|---|
| Marinho | `#1E3A5F` | Títulos, links, barra do site, fundo das miniaturas e das capas de slides |
| Marinho claro | `#E8EEF5` | Fundos suaves, nós de fluxogramas |
| Bordô | `#8C2F39` | Destaque: caixa "Ponto-chave", citações, detalhes |
| Bordô claro (fundo) | `#F7ECEC` | Fundo de destaques suaves |
| Bordô vivo | `#C9505E` | Destaque sobre fundo marinho (miniaturas, capas) |
| Rosa | `#E9C9CD` | Texto secundário sobre fundo marinho |
| Azul-gelo | `#C9D6E6` | Texto secundário sobre fundo marinho |
| Papel | `#FCFBF8` | Fundo das páginas e dos slides |
| Tinta | `#2B2B2B` | Texto corrido |
| Cinza | `#5F6B7A` | Subtítulos, legendas, linhas de fluxograma |
| Linha | `#E5DFD3` | Divisórias e bordas finas |
| Âmbar | `#B7791F` | Caixa "Armadilha" |
| Vermelho | `#B42318` | Caixa "Atenção" (segurança do paciente) |
| Ardósia | `#5A5A8C` | Caixa "Divergência entre diretrizes" |

### Tema escuro

O site segue a preferência do sistema do leitor e tem um botão para alternar. No escuro: fundo `#13171D`, texto `#E6E2D9`, títulos e links `#9DBBE3`, destaque `#E0959E`, barra `#14202F`. Valores completos em `tema-escuro.scss`.

## Tipografia

| Papel | Fonte | Peso | Observação |
|---|---|---|---|
| Títulos (livro, slides, miniaturas) | **Literata** | 600 | Serifada, feita para leitura em tela |
| Subtítulos de capítulo, citações | Literata itálico | 400 | |
| Texto corrido, tabelas, interface, calculadoras | **Inter** | 400; 500–600 para rótulos | |
| Código | Monoespaçada do sistema | 400 | |

Ambas são gratuitas (licença SIL Open Font License). No site, são carregadas do Google Fonts. Para slides no PowerPoint ou Keynote, **instale os arquivos de `fontes/`** no computador (no Mac, dois cliques em cada arquivo → Instalar).

Tamanho de texto no site: 17 px, entrelinha 1,65.

## Caixas (callouts)

Os títulos já saem automaticamente (configurados em `language:` no `_quarto.yml`). Não escreva título dentro da caixa, a não ser para especificar ("Atenção: insulina").

| Caixa | Sintaxe | Cor | Quando usar |
|---|---|---|---|
| Ponto-chave | `::: {.callout-tip}` | Bordô | Mensagem que o residente precisa levar do capítulo. Uma ou duas por capítulo |
| Na prática | `::: {.callout-note}` | Marinho | Conduta, dose, esquema de prescrição pronto para a beira do leito |
| Armadilha | `::: {.callout-warning}` | Âmbar | Erro comum, interpretação equivocada, pegadinha |
| Atenção | `::: {.callout-important}` | Vermelho | Risco grave ao paciente, contraindicação, quando parar |
| Divergência entre diretrizes | `::: {.callout-caution}` | Ardósia | Quando ASPEN, ESPEN, NICE, BRASPEN etc. discordam; dizer qual seguimos e por quê |

Exemplo:

```markdown
::: {.callout-note}
Iniciar com 10–20 kcal/kg/dia e progredir em 4–7 dias [@chave].
:::
```

Para uma caixa recolhida (conteúdo longo e opcional): `::: {.callout-note collapse="true"}`.

## Tabelas, fluxogramas e figuras

- **Tabelas:** em Markdown simples; cabeçalho curto; unidades no cabeçalho, não em cada célula; fonte da tabela na legenda ou logo abaixo.
- **Fluxogramas:** em `mermaid` dentro do `.qmd` (veja `modelo-problema.qmd`). As cores do tema são aplicadas automaticamente; não defina cores no próprio fluxograma.
- **Figuras:** em `<unidade>/imagens/`, nomes em minúsculas com hífen. Sempre com legenda, texto alternativo (`fig-alt`) e fonte. Só imagens próprias, de domínio público ou com licença que permita o uso.

## Slides das aulas

Proporção 16:9. Duas formas, com o mesmo padrão:

- **`modelo-slides.pptx`**: modelo em PowerPoint (abre também no Keynote e no Google Slides), com os layouts Capa, Divisoria, Conteudo, Somente titulo, Referencias e Encerramento, e slides de exemplo (caixas, número em destaque, tabela). Cada slide tem nas anotações a instrução de uso. Para uma aula nova, duplique o arquivo e apague os exemplos que não usar.
- **Sistema de design no Claude** ("Manual Prático de Nutrologia Hospitalar", https://claude.ai/artifact/N5rVRQaf24c1G2ZhhW81Nf): as mesmas cores, fontes, caixas e o selo, para os slides feitos no Claude. Mudanças neste guia são repetidas lá.

- **Capa:** fundo marinho; tema em rosa (Inter); pergunta clínica em Literata 40 pt, branco; série em azul-gelo; assinatura clara no pé.
- **Divisória de seção:** fundo marinho, selo claro e título em Literata branco.
- **Conteúdo:** fundo papel, título em Literata 28 pt marinho, alinhado à esquerda; texto em Inter 18 pt; no máximo 6 linhas por slide.
- **Caixas:** cartões com fundo tingido na cor da caixa, ícone e rótulo; mesmos nomes do livro (Ponto-chave, Na prática, Armadilha, Atenção, Divergência entre diretrizes). Sem faixa lateral.
- **Rodapé** dos slides de conteúdo: selo pequeno, "Manual Prático de Nutrologia Hospitalar · CC BY-NC-ND 4.0" e número do slide.
- **Penúltimo slide:** referências em Vancouver. **Último:** "Para aprofundar", com o link do capítulo e o aviso educacional.
- Sem linhas decorativas sob títulos.

## Miniaturas do YouTube

Modelo: `miniatura-youtube.html` (1280 × 720 px). Abra no navegador, clique nos textos para editar e use "Baixar PNG".

- Fundo marinho, faixa bordô vivo à esquerda.
- Linha de cima (rosa): o tema, igual ao nome da parte ou do capítulo no manual.
- Título (Literata, branco): a pergunta clínica do vídeo, em até cerca de 6 palavras.
- Rodapé: posição na série ("Aula 1 de 3") e a assinatura clara (selo + nome do manual).
- Sem fotos de pacientes; sem rostos de terceiros.

## Pendente

- Vinheta de abertura e encerramento dos vídeos (2 a 3 segundos com o selo).
- Nome do canal no YouTube: o próprio título do manual, salvo decisão em contrário.

## Arquivos desta pasta

| Arquivo | O que é |
|---|---|
| `identidade-visual.md` | Este guia |
| `tema.scss` | Tema claro do site (Quarto), ligado no `_quarto.yml` |
| `tema-escuro.scss` | Tema escuro do site |
| `miniatura-youtube.html` | Modelo de miniatura do YouTube |
| `modelo-slides.pptx` | Modelo de slides das aulas |
| `marca/` | Selo, assinaturas, favicon, avatar e banner do YouTube, imagem de compartilhamento |
| `fontes/` | Literata e Inter para instalar no computador (licença OFL incluída) |
| `_gerar-modelo-slides.js`, `_gerar-marca.py` | Registro de como o modelo de slides e as peças da marca foram gerados |

As calculadoras, quando forem feitas, usam as mesmas cores e fontes (Inter para a interface, Literata para títulos).
