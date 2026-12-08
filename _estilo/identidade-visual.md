# Identidade visual

Direção escolhida: **acadêmica clássica** — aparência de livro-texto, sóbria, sem marca institucional. Vale para o site do manual, as calculadoras, os slides das aulas e as miniaturas do YouTube.

Para mudar uma cor ou fonte, altere este guia **e** os arquivos que a usam (lista no fim), no mesmo commit.

## Princípios

- Legibilidade antes de enfeite: texto escuro sobre fundo claro, contraste mínimo de 4,5:1 para texto (WCAG AA).
- Duas cores de marca e nada mais: **marinho** (estrutura) e **bordô** (destaque). As cores das caixas de alerta têm função, não decoração.
- Cor nunca é a única forma de transmitir informação: toda caixa tem título e ícone; gráficos têm rótulos.
- Sem logotipos institucionais (HCFMRP-USP, USP) em nenhum produto.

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

Ambas são gratuitas (licença SIL Open Font License) e vêm do Google Fonts. No site, são carregadas pela internet; para slides no PowerPoint ou Keynote, instale as duas no computador (fonts.google.com → Literata e Inter → Download).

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

Feitos no Claude (Slides), exportados em .pptx ou PDF. Proporção 16:9.

- **Capa:** fundo marinho; tema em rosa (Inter 500); título da aula em Literata 600, branco; traço bordô vivo; "Manual Prático de Nutrologia Hospitalar" no rodapé em azul-gelo.
- **Divisória de seção:** fundo marinho, título em Literata branco.
- **Conteúdo:** fundo papel, título em Literata marinho, texto em Inter tinta; destaque em bordô; no máximo 6 linhas por slide.
- **Caixas:** as mesmas cores e nomes das caixas do livro (Ponto-chave, Na prática, Armadilha, Atenção, Divergência).
- **Último slide:** referências em Vancouver e o link do capítulo correspondente no manual.
- Rodapé discreto em todos os slides de conteúdo: nome do manual e licença CC BY-NC-ND 4.0.

## Miniaturas do YouTube

Modelo: `miniatura-youtube.html` (1280 × 720 px). Abra no navegador, clique nos textos para editar e use "Baixar PNG".

- Fundo marinho, faixa bordô vivo à esquerda.
- Linha de cima (rosa): o tema, igual ao nome da parte ou do capítulo no manual.
- Título (Literata, branco): a pergunta clínica do vídeo, em até cerca de 6 palavras.
- Rodapé: posição na série ("Aula 1 de 3") e o nome do manual.
- Sem fotos de pacientes; sem rostos de terceiros.

## Pendente

- Nome do canal no YouTube.
- Vinheta de abertura e encerramento dos vídeos.
- Ícone do site (favicon) e imagem de compartilhamento (aparece quando o link é enviado no WhatsApp).

## Arquivos desta pasta

| Arquivo | O que é |
|---|---|
| `identidade-visual.md` | Este guia |
| `tema.scss` | Tema claro do site (Quarto), ligado no `_quarto.yml` |
| `tema-escuro.scss` | Tema escuro do site |
| `miniatura-youtube.html` | Modelo de miniatura do YouTube |

As calculadoras, quando forem feitas, usam as mesmas cores e fontes (Inter para a interface, Literata para títulos).
