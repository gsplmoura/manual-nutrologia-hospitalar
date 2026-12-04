# Manual Prático de Nutrologia Hospitalar

Código-fonte do manual, escrito em [Quarto](https://quarto.org). Licença do conteúdo: [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/).

## Organização

- Cada parte do manual é uma pasta (unidade) com seus capítulos (`.qmd`), `referencias.bib`, `imagens/` e uma pasta `_privado/`.
- `_privado/` (em qualquer nível) nunca vai para o GitHub: PDFs de referências, notas de estudo e vídeos.
- `_modelo-unidade/` é o molde para criar unidades e capítulos novos (veja o `LEIA-ME.md` dentro dela).
- `referencias-comuns.bib` guarda as referências usadas em mais de uma unidade. Cada referência existe em um único `.bib`.
- Estilo de citação: NLM/Vancouver (`vancouver.csl`).

## Publicação

O site só inclui o que está listado em `_quarto.yml` (sumário publicado). O sumário completo, com os rascunhos, fica em `_quarto-rascunho.yml`.

Para liberar um capítulo:

1. Remova `draft: true` do cabeçalho do capítulo.
2. Inclua o capítulo (e a parte, se for o primeiro dela) em `_quarto.yml`.
3. Registre a mudança em `novidades.qmd`.

## Gerar localmente

```
quarto preview                      # só o que está publicado
quarto preview --profile rascunho   # sumário completo, com rascunhos
```
