# Pipeline de trabalho

Como o projeto funciona, do estudo de um tema à publicação do capítulo e do vídeo. **O que** vamos escrever está em `_sumario-planejamento.md`; **como o repositório funciona** (gerar o livro, liberar capítulos) está no `README.md`.

## Acesso rápido

- [Harrison's Principles of Internal Medicine, 22ª ed. (AccessMedicine)](https://accessmedicine.mhmedical.com/book.aspx?bookid=3541): exige acesso institucional USP
- [AccessMedicine: meus favoritos](https://accessmedicine.mhmedical.com/account/MyAccessDetails.aspx?view=MyFavorites): obras de referência marcadas (lista completa na tabela de obras de referência)
- [Repositório do manual no GitHub](https://github.com/gsplmoura/manual-nutrologia-hospitalar)
- Estrutura do manual: `_sumario-planejamento.md` · Funcionamento técnico: `README.md`

## Objetivo e público

Produzir um manual prático de nutrologia hospitalar, baseado em evidência e aplicável à beira do leito, para residentes de nutrologia e de clínica médica no Brasil, especialmente os que trabalham sem equipe multiprofissional de terapia nutricional (EMTN) ou sem nutrólogos.

## Produtos

- **Manual** (livro online em Quarto, licença CC BY-NC-ND 4.0): o produto central, publicado capítulo a capítulo.
- **Calculadoras** interativas, dentro do manual.
- **Aulas em vídeo** no YouTube, até 25 min, uma por pergunta clínica. Nascem dos capítulos; nem todo capítulo vira vídeo.

O vídeo aponta para o capítulo, e o capítulo incorpora o vídeo.

## Papéis

- **Autor (Gustavo):** escolhe os temas, aprova cada etapa nos pontos de parada, revisa todo o conteúdo, grava os vídeos e faz os logins (VPN USP, YouTube, GitHub).
- **Claude:** busca e organiza a literatura, redige rascunhos, implementa e testa calculadoras, prepara slides e textos, faz a pós-produção e executa as publicações depois da confirmação do autor.

## Hierarquia de fontes

| Tipo de conteúdo | Fonte principal | Observação |
|---|---|---|
| Fundamentos: anatomia, fisiologia, fisiopatologia, definições | Obras de referência (livros-texto) | Citar capítulo e página |
| Condutas, indicações, doses e metas | Diretrizes (ASPEN, ESPEN, BRASPEN, NICE e outras pertinentes), na versão mais recente | Livro-texto nunca é a fonte principal para dose ou meta: as edições ficam defasadas em relação às diretrizes |
| Lacunas ou divergências das diretrizes | Revisões sistemáticas e metanálises; depois, ensaios marcantes | |
| Contexto brasileiro | BRASPEN, ANVISA e normas nacionais | Quando houver diferença de prática ou regulação |

Divergências entre fontes são registradas na tabela de evidências e explicitadas no capítulo.

**Obras de referência:** quando houver acesso online institucional (ex.: AccessMedicine), a obra é consultada no navegador, com o login do autor, e não precisa de PDF. Nos demais casos, PDFs em `_privado/referencias-pdf/obras-de-referencia/`, nomeados como `Autor-ano-titulo-curto.pdf` (ex.: `Harrison-2025-Medicina-Interna.pdf`); as entradas bibliográficas ficam em `referencias-comuns.bib`, com a edição conferida. Lista atual:

| Obra | Uso no manual | Edição | Acesso |
|---|---|---|---|
| [*Harrison's Principles of Internal Medicine*](https://accessmedicine.mhmedical.com/book.aspx?bookid=3541) | Clínica geral, fisiopatologia | 22ª (2025) | AccessMedicine (USP) |
| [*Ganong's Review of Medical Physiology*](https://accessmedicine.mhmedical.com/book.aspx?bookid=3564) | Fisiologia geral (Parte I) | 27ª (2025) | AccessMedicine (USP) |
| [*Gastrointestinal Physiology (Barrett)*](https://accessmedicine.mhmedical.com/book.aspx?bookid=691) | Fisiologia GI: secreções, absorção, motilidade (Parte I) | 2ª | AccessMedicine (USP) |
| [*Vander's Renal Physiology*](https://accessmedicine.mhmedical.com/book.aspx?bookid=3316) | Água, eletrólitos, ácido-base (Parte V) | 10ª | AccessMedicine (USP) |
| [*Harper's Illustrated Biochemistry*](https://accessmedicine.mhmedical.com/book.aspx?bookid=3634) | Metabolismo, vitaminas (Partes IV e IX) | 33ª | AccessMedicine (USP) |
| [*Endocrine Physiology (Molina)*](https://accessmedicine.mhmedical.com/book.aspx?bookid=3307) | Resposta hormonal ao jejum e ao estresse | 6ª | AccessMedicine (USP) |
| [*Pathophysiology of Disease (Hammer & McPhee)*](https://accessmedicine.mhmedical.com/book.aspx?bookid=2468) | Fisiopatologia | 8ª | AccessMedicine (USP) |
| [*Essentials of Clinical Nutrition in Healthcare*](https://accessmedicine.mhmedical.com/book.aspx?bookid=3462) | Nutrição clínica | 1ª | AccessMedicine (USP) |
| [*DeGowin's Diagnostic Examination*](https://accessmedicine.mhmedical.com/book.aspx?bookid=2927) | Exame físico (Parte II) | 11ª | AccessMedicine (USP) |
| [*Symptom to Diagnosis*](https://accessmedicine.mhmedical.com/book.aspx?bookid=2715) | Raciocínio por problema (Parte III) | 4ª | AccessMedicine (USP) |
| [*Laposata's Laboratory Medicine*](https://accessmedicine.mhmedical.com/book.aspx?bookid=3574) | Interpretação de exames (Parte III) | 4ª | AccessMedicine (USP) |
| [*Hall, Schmidt and Wood's Principles of Critical Care*](https://accessmedicine.mhmedical.com/book.aspx?bookid=3350) | Paciente crítico | 5ª | AccessMedicine (USP) |
| [*Schwartz's Principles of Surgery*](https://accessmedicine.mhmedical.com/book.aspx?bookid=2576) | Paciente cirúrgico, fístulas, intestino curto | 11ª | AccessMedicine (USP) |
| [*Greenberger's CURRENT Gastroenterology, Hepatology & Endoscopy*](https://accessmedicine.mhmedical.com/book.aspx?bookid=3204) | Disabsorção, pancreatite, doença hepática | 4ª | AccessMedicine (USP) |
| [*CURRENT Diagnosis & Treatment: Nephrology & Hypertension*](https://accessmedicine.mhmedical.com/book.aspx?bookid=2287) | Lesão renal aguda, diálise | 2ª | AccessMedicine (USP) |
| [*Goodman & Gilman's The Pharmacological Basis of Therapeutics*](https://accessmedicine.mhmedical.com/book.aspx?bookid=3191) | Farmacologia | 14ª | AccessMedicine (USP) |
| [*Hazzard's Geriatric Medicine and Gerontology*](https://accessmedicine.mhmedical.com/book.aspx?bookid=3201) | Idoso e sarcopenia | 8ª | AccessMedicine (acesso pela USP a confirmar: o link levou à página inicial) |
| [*Clinical Ethics (Jonsen)*](https://accessmedicine.mhmedical.com/book.aspx?bookid=3130) | Ética, fim de vida | 9ª | AccessMedicine (USP) |
| *Williams Obstetrics* | Gestante hospitalizada | 27ª | AccessMedicine (USP) |
| *ASPEN Adult Nutrition Support Core Curriculum* | Base de nutrição clínica; o mais alinhado ao manual | 4ª (2025) | PDF a obter |
| *Basics in Clinical Nutrition (ESPEN, Sobotka)* | Base de nutrição clínica, visão europeia | 5ª (2019) | PDF a obter |
| *Tratado de Nutrologia (ABRAN, Ribas-Filho e Zanetta)* | Referência nacional da especialidade | 4ª (2025) | PDF a obter |
| *Nutrição Oral, Enteral e Parenteral na Prática Clínica (Waitzberg)* | Referência nacional em terapia nutricional | 5ª (2017) | PDF a obter |

Opcionais, com conteúdo já coberto pelo AccessMedicine: Guyton and Hall (15ª, 2025), Boron & Boulpaep (3ª, 2016), Rose & Post (5ª, 2001), Sleisenger and Fordtran (12ª, 2025), Modern Nutrition in Health and Disease (12ª, 2024).

## Etapas

Pontos de parada (⏸) são aprovações do autor antes de seguir.

### 1. Planejamento

Escolher o próximo capítulo ou unidade em `_sumario-planejamento.md`. Se a unidade ainda não existe, criar a pasta a partir de `_modelo-unidade/`.

### 2. Estudo e escrita do capítulo

Skill: `capitulo-manual` (em desenvolvimento no piloto da síndrome de realimentação).

1. **Escopo:** listar as perguntas clínicas que o capítulo precisa responder. ⏸
2. **Busca, seguindo a hierarquia de fontes:** obras de referência para os fundamentos; diretrizes na versão mais recente (verificando atualizações) para condutas, doses e metas; revisões sistemáticas, ensaios marcantes e contexto brasileiro quando couber. Ferramentas: PubMed e Elicit. Conferir se a busca encontra os artigos-chave já conhecidos pelo autor.
3. **Lista de referências** proposta, com o papel de cada uma no capítulo. ⏸
4. **Textos completos:** acesso aberto (PMC, editora) ou VPN USP com login do autor. PDFs em `<unidade>/_privado/referencias-pdf/`; registro do que foi e do que não foi obtido em `<unidade>/_privado/estudo/textos-completos.csv`.
5. **Referências** no `referencias.bib` da unidade (ou em `referencias-comuns.bib`, se usadas em várias unidades), conferidas no PubMed ou pelo DOI.
6. **Diário de fontes e tabela de evidências** em `<unidade>/_privado/estudo/`: cada afirmação importante ligada à fonte, à página ou seção e à força da recomendação; divergências entre diretrizes registradas.
7. **Rascunho do capítulo** em `.qmd`, no modelo padrão, com `draft: true`.
8. **Checagem:** todo número, dose e meta conferido contra a fonte; toda referência existente e correta.
9. **Revisão do autor.** ⏸

### 3. Calculadoras

Skill prevista: `calculadora-manual`.

Fórmula visível, referência, limitações e aviso de uso. Implementação interativa no próprio site (Observable JS no Quarto). Antes de publicar, testes contra exemplos já calculados na literatura, com os resultados registrados. ⏸

### 4. Publicação do capítulo

Remover `draft: true`, incluir o capítulo no `_quarto.yml`, registrar em `novidades.qmd` e atualizar o andamento em `_sumario-planejamento.md`. Claude faz o commit; o autor envia pelo GitHub Desktop (Push origin). Depois de publicado, o nome do arquivo do capítulo não muda.

### 5. Aula: divisão em vídeos e slides

Skill prevista: `aula-slides`.

1. **Proposta de vídeos** a partir do capítulo: título em forma de pergunta clínica, objetivos, seções do capítulo cobertas e duração estimada (até 25 min). ⏸
2. **Slides** editáveis no Claude, exportados em .pptx ou PDF para `<unidade>/_privado/videos/<video>/slides/`. ⏸

### 6. Gravação

O autor grava no OBS, apresentando os slides. Bitrate moderado: a transferência de arquivos do computador para o Claude tem limite de cerca de 400 MB por arquivo; acima disso, processar direto no computador. Arquivo bruto em `<unidade>/_privado/videos/<video>/gravacao/`.

### 7. Pós-produção, textos e publicação no YouTube

Skill prevista: `youtube`.

1. **Pós-produção:** cortes, normalização de áudio e legendas `.srt` geradas a partir da transcrição, revisadas pelo autor (termos técnicos, doses, nomes de fármacos). Vídeo final em `.../final/`. ⏸
2. **Textos do vídeo** em `.../youtube/`: título; descrição (resumo, público-alvo, aviso educacional, link para o capítulo do manual); capítulos com horário conferidos no vídeo final; tags; referências (Vancouver + DOI/link); links para os outros vídeos da playlist do tema. ⏸
3. **Publicação** pelo YouTube Studio no navegador, com o login do autor. Claude pede confirmação explícita antes de publicar cada vídeo e informa o link ao terminar. ⏸

### 8. Ligação de volta

Incorporar o vídeo no capítulo, registrar em `novidades.qmd` e publicar a atualização.

## Regras comuns

- **Cada assunto tem uma única casa.** Os outros capítulos apontam para ela, sem repetir o conteúdo.
- **Tudo referenciado.** Doses, valores e metas sempre com referência e conferidos duas vezes. Nenhuma referência sem verificação no PubMed ou pelo DOI.
- **Material privado nunca vai para o GitHub:** PDFs de referências, notas de estudo, gravações e textos de trabalho ficam em pastas `_privado/`. Na descrição dos vídeos e no manual, só a citação e o DOI/link.
- **Nada é publicado sem confirmação do autor**, nem no site nem no YouTube.
- **Uso de IA declarado** no prefácio do manual.
- **Sem credenciais digitadas por Claude:** logins (VPN USP, YouTube, GitHub) e CAPTCHAs ficam com o autor. Nenhuma fonte ilegal de PDF.
- **Português do Brasil**, linguagem prática, voltada à beira do leito.

## Ferramentas

| Ferramenta | Uso |
|---|---|
| PubMed (conector) | Busca, metadados, verificação de referências, textos do PMC |
| Elicit (conector) | Busca semântica e apoio à extração |
| VPN USP + navegador | Textos completos de acesso institucional (login do autor) |
| Quarto | Geração do manual (`quarto preview`) |
| Git + GitHub Desktop | Versionamento; o autor faz o Push |
| GitHub Pages | Publicação do site (a ativar depois do piloto) |
| Claude Slides | Slides das aulas |
| OBS | Gravação das aulas |
| YouTube Studio | Publicação dos vídeos (login do autor) |

## Skills

| Skill | Etapa | Situação |
|---|---|---|
| `capitulo-manual` | Estudo e escrita do capítulo | Em desenvolvimento no piloto |
| `calculadora-manual` | Calculadoras | Prevista |
| `aula-slides` | Divisão em vídeos e slides | Prevista |
| `youtube` | Pós-produção, textos e publicação | Prevista |

Cada skill só é criada depois de a etapa ter sido feita ao menos uma vez na prática.

## Pendências

- Ativar o GitHub Pages quando o piloto estiver aprovado.
- Nome do canal, identidade visual (cores, fontes, vinheta) e modelo de thumbnail.
- Legendas: padrão = geradas por nós e revisadas pelo autor (a confirmar).
- Incluir "especialista em Nutrologia" na bio do autor depois do registro do RQE.
