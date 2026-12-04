# Como criar uma unidade nova

1. Copie esta pasta inteira e renomeie com o nome da unidade (minúsculas, sem acento, palavras separadas por hífen). Ex.: `nutricao-enteral`.
2. Edite `index.qmd` (abertura da parte).
3. Para cada capítulo, copie `modelo-capitulo.qmd` (capítulo temático) ou `modelo-problema.qmd` (abordagem por problema) e renomeie.
4. Inclua a parte e os capítulos em `_quarto-rascunho.yml` (capítulos em escrita) e o `referencias.bib` da unidade em `bibliography:` no `_quarto.yml`.
5. Capítulos ficam com `draft: true` e fora do `_quarto.yml` até serem aprovados. Para publicar: apague essa linha, inclua o capítulo no `_quarto.yml` e registre em `novidades.qmd`.

A pasta `_privado/` de cada unidade (PDFs, notas de estudo, vídeos) nunca vai para o GitHub.
