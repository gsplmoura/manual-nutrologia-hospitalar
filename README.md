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

`quarto preview` é um comando de Terminal: gera o livro e abre no navegador. Enquanto o Terminal estiver aberto, cada alteração salva num `.qmd` atualiza a página sozinha. Para encerrar, **Ctrl + C** no Terminal.

### Pelo Terminal do Mac

1. Abra o **Terminal** (Cmd + Espaço, digite "Terminal").
2. Entre na pasta do manual. O jeito mais fácil: digite `cd ` (com espaço no final), arraste a pasta do manual do Finder para dentro da janela do Terminal e aperte Enter. Ou digite:

   ```
   cd ~/Library/CloudStorage/OneDrive-Personal/"& Verdade e ciência"/"3. Ciências clínicas"/"Manual Prático de Nutrologia Hospitalar"
   ```

3. Rode um dos comandos:

   ```
   quarto preview --profile rascunho   # sumário completo, com rascunhos
   quarto preview                      # só o que está publicado
   ```

### Pelo RStudio

Abra `manual-nutrologia-hospitalar.Rproj`, vá na aba **Terminal** (já abre dentro da pasta do projeto) e rode o mesmo comando do passo 3.
