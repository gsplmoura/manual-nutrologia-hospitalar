# Pipeline de trabalho

Como o projeto funciona, do estudo de um tema à publicação do capítulo e do vídeo. **O que** vamos escrever está em `_sumario-planejamento.md`; **como o repositório funciona** (gerar o livro, liberar capítulos) está no `README.md`.

## Acesso rápido

-   [AccessMedicine: meus favoritos](https://accessmedicine.mhmedical.com/account/MyAccessDetails.aspx?view=MyFavorites): obras de referência online (acesso institucional USP); lista completa em `_obras-de-referencia.md`
-   [Repositório do manual no GitHub](https://github.com/gsplmoura/manual-nutrologia-hospitalar)
-   Estrutura do manual: `_sumario-planejamento.md` · Obras de referência: `_obras-de-referencia.md` · Diretrizes: `_diretrizes.csv` · Funcionamento técnico: `README.md`

## Objetivo e público

Produzir um manual prático de nutrologia hospitalar, baseado em evidência e aplicável à beira do leito, para residentes de nutrologia e de clínica médica no Brasil, especialmente os que trabalham sem equipe multiprofissional de terapia nutricional (EMTN) ou sem nutrólogos.

## Produtos

-   **Manual** (livro online em Quarto, licença CC BY-NC-ND 4.0): o produto central, publicado capítulo a capítulo.
-   **Calculadoras** interativas, dentro do manual.
-   **Aulas em vídeo** no YouTube, até 25 min, uma por pergunta clínica. Nascem dos capítulos; nem todo capítulo vira vídeo.

O vídeo aponta para o capítulo, e o capítulo incorpora o vídeo.

## Papéis

-   **Autor (Gustavo):** escolhe os temas, aprova cada etapa nos pontos de parada, revisa todo o conteúdo, grava os vídeos e faz os logins (VPN USP, YouTube, GitHub).
-   **Claude:** busca e organiza a literatura, redige rascunhos, implementa e testa calculadoras, prepara slides e textos, faz a pós-produção e executa as publicações depois da confirmação do autor.

## Hierarquia de fontes

| Tipo de conteúdo | Fonte principal | Observação |
|------------------------|------------------------|------------------------|
| Fundamentos: anatomia, fisiologia, fisiopatologia, definições | Obras de referência (livros-texto) | Citar capítulo e página |
| Condutas, indicações, doses e metas | Diretrizes (ASPEN, ESPEN, BRASPEN, NICE e outras pertinentes), na versão mais recente | Livro-texto nunca é a fonte principal para dose ou meta: as edições ficam defasadas em relação às diretrizes |
| Lacunas ou divergências das diretrizes | Revisões sistemáticas e metanálises; depois, ensaios marcantes |  |
| Contexto brasileiro | BRASPEN, ANVISA e normas nacionais | Quando houver diferença de prática ou regulação |

Divergências entre fontes são registradas na tabela de evidências e explicitadas no capítulo.

**Obras de referência:** lista, formas de acesso e regras de citação em `_obras-de-referencia.md`.

**Diretrizes:** PDFs numa pasta comum, `_privado/referencias-pdf/diretrizes/`, e índice de versões em `_diretrizes.csv` (ver a seção Diretrizes, abaixo).

## Etapas

Pontos de parada (⏸) são aprovações do autor antes de seguir. Na parada, Claude para de fato: envia o que a parada pede e não adianta nenhum trabalho que dependa da resposta. Na dúvida entre seguir e parar, Claude para. A razão das paradas é evitar retrabalho: escopo errado, estudo central faltando ou estrutura mal pensada obrigam a reescrever e a checar de novo (decisão do autor, 11/12/2026).

**Paradas obrigatórias do capítulo (etapa 2):**

| Parada | Quando | O que o autor recebe | O que Claude não faz enquanto espera |
|---|---|---|---|
| 1. Escopo | Passo 1, antes da busca | Perguntas clínicas, o que é casa única e as remissões | Buscar |
| 2. Lista de referências | Passo 3, ao fechar a lista | Lista proposta com o papel e o nível (A/B) de cada texto; o que foi excluído de relevante e por quê; links pelo DOI dos textos que só o autor consegue baixar | Ler e fichar (baixar os textos abertos pode seguir) |
| 3. Perguntas revistas e esboço | Passo 7, depois de ler todos os textos de nível A da lista aprovada | Perguntas novas, as que caíram e as sem resposta; esboço com as seções, a pergunta que cada uma responde, as divergências e as decisões clínicas do autor | Escrever o rascunho |
| 4. Revisão do rascunho | Passo 10 | Doc já checado, com a lista curta | Gerar o `.qmd` |

Fora dessas paradas, Claude faz os passos sozinho, inclusive as checagens.

### 1. Planejamento

Escolher o próximo capítulo ou unidade em `_sumario-planejamento.md`, seguindo a seção *Ordem de trabalho proposta* (até 26/02/2027, vale a prioridade do estágio do R1 de clínica médica, listada em `_privado/Estágio R1 Clínica Médica/prioridade-capitulos.md`). Se a unidade ainda não existe, criar a pasta a partir de `_modelo-unidade/`.

### 2. Estudo e escrita do capítulo

Skill: `capitulo-manual` (em desenvolvimento no piloto da síndrome de realimentação).

1.  **Escopo:** listar as perguntas clínicas que o capítulo precisa responder, o que o capítulo cobre como "casa única" e o que só remete a outros capítulos. Claude envia ao autor em uma mensagem curta e espera a aprovação antes da busca (parada 1). ⏸
2.  **Busca, seguindo a hierarquia de fontes:** obras de referência para os fundamentos, sempre com o *ASPEN Core Curriculum* (4ª ed.) e o *handbook* ASPEN da parte (ver Consulta obrigatória em `_obras-de-referencia.md`; buscar os termos em `_privado/estudo/obras-texto/`); diretrizes na versão mais recente (filtrar `_diretrizes.csv` pelo capítulo, buscar os termos no texto das diretrizes e verificar atualizações; ver a seção Diretrizes) para condutas, doses e metas; revisões sistemáticas, ensaios marcantes e contexto brasileiro quando couber. Ferramentas: PubMed para a busca; LILACS (pelo portal da BVS, no navegador) para estudos brasileiros e latino-americanos (decisão do autor, 11/12/2026); OpenAlex para seguir as citações (quem cita as diretrizes e revisões centrais, e o que elas citam), o que pega publicações recentes que a busca por termos não achou. Conferir se a busca encontra os artigos-chave já conhecidos pelo autor.
    -   **Revisão estruturada, não sistemática:** o manual não faz revisão sistemática com PRISMA, e diz isso na página Métodos. Mas a busca é reprodutível: critérios definidos antes de buscar e tudo registrado.
    -   **Critérios de inclusão (padrão, ajustáveis por capítulo):** diretrizes e consensos vigentes; revisões sistemáticas; ensaios randomizados; coortes grandes quando faltar ensaio. Adultos hospitalizados; pediatria fica fora do manual (decisão do autor, 11/12/2026). Inglês, português e espanhol. Sem limite de data para diretrizes e ensaios marcantes; revisões dos últimos 10 anos, salvo se forem as únicas.
    -   **Registro em `<unidade>/_privado/estudo/busca.md`:** para cada busca, a data, a base, a string exata, os filtros, o número de resultados e o de selecionados; o motivo das exclusões, por grupo (ex.: pediatria, relato de caso, fora do tema); as sementes do OpenAlex (artigos cujas citações foram seguidas) e o que elas trouxeram; os artigos-chave conhecidos que a busca encontrou ou não. Fecha com a **data de corte da evidência**, que o capítulo mostra como "Evidência revisada até mm/aaaa". Para atualizar, roda-se as mesmas strings a partir dessa data.
3.  **Lista de referências (parada 2):** Claude fecha a lista e a envia ao autor como sugestão, em uma única mensagem: primeiro os textos de nível A, cada um com uma linha sobre o papel no capítulo; depois os de nível B, agrupados; por fim, o que foi excluído de relevante e por quê. Na mesma mensagem vão os textos que só o autor consegue baixar (pagos pela VPN USP ou bloqueados), cada um com o link pelo DOI, o nível (A ou B) e a pasta de destino (`<unidade>/_privado/referencias-pdf/`), em ordem de prioridade. O autor pode incluir ou excluir referências, mudar o nível de A para B ou de B para A e acrescentar textos seminais; baixa os textos e dá o OK. Enquanto espera, Claude só baixa os textos abertos (passo 4). ⏸
4.  **Textos completos:** acesso aberto (PMC, editora) ou VPN USP com login do autor. PDFs em `<unidade>/_privado/referencias-pdf/` (diretrizes não: ficam só na pasta comum de diretrizes); registro do que foi e do que não foi obtido em `<unidade>/_privado/estudo/textos-completos.csv`.
    -   **Ordem que Claude segue, sem janela para o autor:** (a) OpenAlex (`api.openalex.org`) lista as cópias abertas de cada DOI: editora, PMC, manuscrito aceito em repositório. (b) Se a cópia baixa direto do contêiner (ex.: site do RCPsych), salvar em `/mnt/project-files/` e copiar para o Mac com `device_commit_files`. (c) Artigo do PMC com texto aberto: baixar o texto pela API BioC do NCBI e salvar em `.md`, sem abrir o PDF (a página "Preparing to download" do PMC abre janela de salvar). (d) Senão, extensão Claude in Chrome (o Chrome do autor salva direto em Downloads, sem perguntar): abrir uma página do próprio site e, por JavaScript, criar um link `<a download="nome-final.pdf">` para o PDF e clicar; para vários arquivos, um por vez com 1,5 a 2 s de intervalo. Na primeira vez em cada site o Chrome pede para permitir downloads múltiplos (o autor clica em Permitir). O navegador do app Claude passou a abrir janela de salvar (11/12/2026): não usar para downloads. Depois, copiar para a pasta da unidade, conferir com `cmp` e apagar de Downloads.
    -   **Bloqueios:** sites com verificação do Cloudflare (Elsevier/ScienceDirect, Wiley, JAMA, jahonline) que recusam o Claude podem ser acessados pelo navegador. Se não tiver como, eles ficam para o autor no navegador, junto com os pagos pela VPN USP. O CSV registra, para cada referência, como foi obtida ou por que ficou pendente.
5.  **Referências** no `referencias.bib` da unidade (ou em `referencias-comuns.bib`, se usadas em várias unidades), conferidas no PubMed ou pelo DOI (o OpenAlex confere a lista inteira de uma vez e indica as que têm acesso aberto).
6.  **Leitura, fichas e tabela de evidências** em `<unidade>/_privado/estudo/`. A profundidade da leitura depende do papel da fonte no capítulo:
    -   **Nível A, leitura integral com ficha:** diretrizes (a parte do tema inteira, não só as tabelas de recomendação); estudos citados pelo nome no texto; estudos que sustentam sozinhos uma afirmação; estudos nos pontos em que as diretrizes divergem. A ficha, em `<unidade>/_privado/estudo/fichas/<chave-bib>.md`, traz desenho, população, intervenção ou exposição, comparador, desfechos com números, financiamento e conflitos, limitações e uma leitura crítica guiada pela ferramenta que corresponde à pergunta do estudo: RoB 2 (ensaio randomizado), AMSTAR 2 (revisão sistemática), QUIPS (fator de risco ou prognóstico), QUADAS-2 (acurácia de critério de triagem ou diagnóstico), checklist do JBI para prevalência (incidência ou prevalência), ROBINS-I (comparação não randomizada de condutas). Na ficha, um julgamento por domínio da ferramenta (baixo, algumas preocupações, alto), com a justificativa em uma linha e sem pontuação total.
    -   **Nível B, leitura dirigida:** estudos citados como apoio de algo que uma diretriz já sustenta. Lê-se a seção que sustenta a citação (métodos e resultados correspondentes), sem ficha completa; registra-se o trecho na tabela de evidências.
    -   **A leitura crítica é ajuda de leitura, não avaliação formal:** é feita por um avaliador só (Claude), sem o segundo avaliador independente que essas ferramentas pressupõem. Serve para pesar o estudo e escrever as limitações; o manual não a apresenta como avaliação de risco de viés.
    -   **Âncora literal:** todo número, dose, meta ou conduta que possa ir para o texto é registrado com o **trecho literal** da fonte e a página (ou tabela/figura). É isso que a checagem confere.
    -   **Fundamentos** (fisiologia, fisiopatologia, definições) tirados das obras de referência (`_obras-de-referencia.md`), com capítulo e página.
    -   **Força da recomendação:** cada recomendação de diretriz entra na tabela de evidências com a graduação original e a categoria do manual, conforme a seção "Como ler as recomendações" de `metodos.qmd` (regras internas em `_graduacao-evidencias.md`). Divergências entre diretrizes registradas com as graduações de cada uma.
    -   Resumo e resultados do abstract nunca bastam para citar um estudo.
7.  **Perguntas revistas e esboço (parada 3):** depois de ler todos os textos de nível A da lista aprovada, Claude envia ao autor: as perguntas novas que a literatura sugeriu, as que perderam importância e as que ficaram sem resposta; e o esboço do capítulo, com as seções na ordem do modelo padrão, a pergunta que cada seção responde, os pontos em que as fontes divergem e as decisões clínicas que cabem ao autor. Se um texto de nível A não puder ser obtido de jeito nenhum, Claude pergunta ao autor se ele passa a nível B ou se o capítulo espera. Claude só começa o rascunho depois do OK. ⏸
8.  **Rascunho do capítulo num Claude Doc**, seguindo o esboço aprovado, na estrutura do modelo padrão (`_modelo-unidade/modelo-capitulo.qmd`), com as citações legíveis, como "(ASPEN 2020)", ligadas às chaves do `.bib` na tabela de evidências. O `.qmd` ainda não é criado.
    -   **Leitura complementar**, antes das referências: livros-texto (capítulo e páginas), depois 2 ou 3 diretrizes, depois 3 a 5 estudos-chave, cada item com uma linha sobre por que ler. Só entram fontes alinhadas à conduta do manual; as divergentes ficam no texto e no quadro de divergências. A lista de **Referências** segue completa em Vancouver, numerada pela ordem de citação (decisão do autor, 10/12/2026).
9.  **Checagem independente, feita por Claude sem o autor** (decisão do autor, 10/12/2026). Claude dispara um agente novo (ferramenta Agent), sem o contexto da conversa que escreveu o texto, e só entrega o rascunho ao autor depois deste passo.
    -   **Entrada do agente:** os rascunhos, o texto das fontes (`textos/`, texto das diretrizes e das obras de referência), os `.bib` e as regras de graduação. Fichas e tabela de evidências servem só para localizar o trecho, nunca como prova.
    -   **O que ele faz:** extrai toda afirmação verificável (números, doses, cortes, prazos, condutas atribuídas, categoria de força, linhas de tabela), procura o trecho na fonte citada e classifica cada uma como `confere`, `diverge`, `impreciso` (nuance que muda a leitura clínica) ou `sem-apoio`; recalcula conversões de unidade; confere as chaves e os metadados das referências. Grava `<unidade>/_privado/estudo/checagem/checagem-<unidade>.csv` e `relatorio-checagem.md`.
    -   **Correção e nova rodada:** Claude corrige o Doc e o `.bib` e registra a correção no CSV. Um segundo agente novo reconfere os itens corrigidos e **todas** as doses, cortes e metas. Repete-se até não sobrar `diverge` nem `sem-apoio` resolvível.
    -   **Dupla fonte para doses:** toda dose de reposição ou suplementação é conferida numa segunda fonte independente (obra de referência ou outra diretriz); contradições entre fontes são registradas.
    -   **O que vai para o autor:** só o que exige julgamento clínico e surgiu durante a escrita ou a checagem, numa lista curta entregue com o Doc: fontes que se contradizem, quadros de Prática do autor e itens que nenhuma rodada resolveu. Escopo, referências e estrutura já foram decididos nas paradas 1 a 3 e não voltam para essa lista. O autor não confere à mão todas as doses.
    -   **Limite declarado:** os agentes de checagem são o mesmo modelo com outro contexto. Pegam erros de transcrição e de interpretação, mas não substituem o julgamento clínico do autor.
10. **Revisão do autor no Doc (parada 4):** o autor comenta direto no texto; Claude responde no comentário e edita o Doc até a aprovação. ⏸
11. **Fechamento:** com o Doc aprovado, Claude gera o `.qmd` (modelo padrão, `draft: true`, chaves de citação, caixas, remissões e identificadores de seção), confere de novo doses e citações contra o Doc aprovado e faz o commit. O `.qmd` é a fonte oficial; o Doc guarda o histórico da discussão.

### 3. Calculadoras

Skill prevista: `calculadora-manual`.

Fórmula visível, referência, limitações e aviso de uso. Implementação interativa no próprio site (Observable JS no Quarto). Antes de publicar, testes contra exemplos já calculados na literatura, com os resultados registrados. ⏸

### 4. Publicação do capítulo

Remover `draft: true`, incluir o capítulo no `_quarto.yml`, preencher o caminho do arquivo na coluna `capitulos` de `_dados/competencias-r5.tsv` se o capítulo for casa de alguma competência da CNRM (o capítulo *Para o residente de clínica médica* passa a mostrar o link), registrar em `abertura/novidades.qmd` e atualizar o andamento em `_sumario-planejamento.md`. Claude faz o commit; o autor envia pelo GitHub Desktop (Push origin). Depois de publicado, o nome do arquivo do capítulo não muda.

### 5. Aula: divisão em vídeos e slides

Skill prevista: `aula-slides`.

1.  **Proposta de vídeos** a partir do capítulo: título em forma de pergunta clínica, objetivos, seções do capítulo cobertas e duração estimada (até 25 min). ⏸
2.  **Slides** a partir de `_estilo/modelo-slides.pptx` ou no Claude com o sistema de design do manual, exportados em .pptx ou PDF para `<unidade>/_privado/videos/<video>/slides/`, seguindo `_estilo/identidade-visual.md`. ⏸

### 6. Gravação

O autor grava no OBS, apresentando os slides. Bitrate moderado: a transferência de arquivos do computador para o Claude tem limite de cerca de 400 MB por arquivo; acima disso, processar direto no computador. Arquivo bruto em `<unidade>/_privado/videos/<video>/gravacao/`.

### 7. Pós-produção, textos e publicação no YouTube

Skill prevista: `youtube`.

1.  **Pós-produção:** cortes, normalização de áudio e legendas `.srt` geradas a partir da transcrição, revisadas pelo autor (termos técnicos, doses, nomes de fármacos). Vídeo final em `.../final/`. ⏸
2.  **Textos do vídeo e miniatura** em `.../youtube/`: miniatura 1280 × 720 feita com `_estilo/miniatura-youtube.html`; título; descrição (resumo, público-alvo, aviso educacional, link para o capítulo do manual); capítulos com horário conferidos no vídeo final; tags; referências (Vancouver + DOI/link); links para os outros vídeos da playlist do tema. ⏸
3.  **Publicação** pelo YouTube Studio no navegador, com o login do autor. Claude pede confirmação explícita antes de publicar cada vídeo e informa o link ao terminar. ⏸

### 8. Ligação de volta

Incorporar o vídeo no capítulo, registrar em `abertura/novidades.qmd` e publicar a atualização.

## Diretrizes

-   **Onde ficam:** `_privado/referencias-pdf/diretrizes/`, uma pasta só, para o manual inteiro. Subpastas: `_superadas/`, `_pediatria/` (fora do escopo) `_em-elaboracao/` (protocolos de diretrizes ainda não publicadas) e `_ferramentas/` (*practice tools*, *checklists* e folhas curtas da ASPEN e da ESPEN, tipo `ferramenta` no índice, com nome `tema-SOCIEDADE-ano-ferramenta.pdf`). Material de estudo do autor sobre as diretrizes (resumos, figuras, recortes) fica em `_privado/estudo/diretrizes/`.
-   **Nome do arquivo:** `tema-SOCIEDADE-ano[-tipo].pdf`, com o tema em português e o vocabulário do sumário (ex.: `uti-ESPEN-2023-pratica.pdf`, `realimentacao-ASPEN-2020-errata.pdf`). Tipo só quando não é a diretriz científica: `pratica`, `resumo`, `errata`, `protocolo`, `ferramenta`. Tradução oficial para o português: mesmo nome da original com sufixo `-pt` (ex.: `uti-ESPEN-2023-pratica-pt.pdf`), sem extrair o texto. Em ordem alfabética, as diretrizes de um mesmo tema ficam juntas.
-   **Índice:** `_diretrizes.csv` (vai para o Git; não tem conteúdo protegido). Uma linha por documento: arquivo, tema, sociedade, ano, tipo, situação (vigente, vigente antiga, parcialmente atualizada, superada, em elaboração, a verificar), nota, DOI, PMID, casa principal no manual, capítulos que a diretriz aprofunda, capítulos que ela menciona e data da última verificação.
-   **Mapeamento nos capítulos:** feito pelo texto completo de cada diretriz. O texto extraído fica em `_privado/estudo/diretrizes/texto/` (um `.txt` por PDF, com o mesmo nome), e o script `_privado/projeto/mapear-diretrizes.py` conta, para cada capítulo do sumário, os termos que o caracterizam (em inglês e português, fora da lista de referências). "Aprofunda" = 20 ou mais ocorrências e 15 ou mais por 10 mil palavras; "menciona" = 8 ou mais e 4 ou mais por 10 mil. É um mapa para orientar a busca, não substitui a leitura. Quando o sumário ganhar ou mudar capítulos, atualizar a lista de termos do script e rodar de novo para todas as diretrizes.
-   **Toda diretriz nova** que entrar na pasta: extrair o texto (`pdftotext -layout`), rodar o mapeamento, conferir o resultado e preencher a linha no índice (DOI e PMID conferidos no PubMed).
-   **Ao começar um capítulo:** filtrar o índice pelo capítulo (casa principal, aprofunda e menciona) e procurar os termos do capítulo no texto de todas as diretrizes (`grep -il` em `_privado/estudo/diretrizes/texto/`), para não perder recomendações fora das diretrizes do tema. Fazer também a busca de atualizações abaixo, só para os temas do capítulo.
-   **Busca de atualizações** (a cada seis meses e antes de começar cada capítulo): conferir as páginas oficiais de diretrizes da ESPEN, da ASPEN e da BRASPEN e buscar no PubMed diretrizes publicadas desde a última verificação. Para cada novidade: obter o PDF (acesso aberto ou VPN USP com login do autor), nomear no padrão, mover a versão substituída para `_superadas/`, atualizar o índice (com DOI e PMID conferidos) e a data de verificação, e fazer commit.

## Regras comuns

-   **Cada assunto tem uma única casa.** Os outros capítulos apontam para ela, sem repetir o conteúdo.
-   **Títulos curtos.** Títulos de partes e capítulos aparecem na barra lateral do site: até cerca de 40 caracteres. A descrição mais longa vai no subtítulo do capítulo (`subtitle:` no cabeçalho do `.qmd`), que aparece só na página.
-   **Sem numeração de partes, capítulos nem seções.** Nem nos arquivos de trabalho: partes (as seções do livro, como *Nutrição parenteral*) também são citadas só pelo nome, nunca "Parte VIII". A estrutura vai mudar; remissões são sempre **pelo nome, com link**, nunca "ver capítulo 12" ou "seção 3.2". Vale também para descrições de vídeos e slides.
    -   Capítulo: `[Prevenção e tratamento](../realimentacao/prevencao-tratamento.qmd)`.
    -   Seção: toda seção que possa ser citada recebe um identificador fixo no padrão `{#sec-<unidade>-<assunto>}`, único no livro (ex.: `## Critérios de risco {#sec-realimentacao-criterios}`). Citar com `@sec-realimentacao-criterios`: o Quarto gera o link com o nome atual da seção. O identificador não muda depois de publicado, mesmo que o título mude.
    -   Tabela: toda tabela recebe legenda e identificador fixo `{#tbl-<unidade>-<assunto>}`, citado com `@tbl-...`. As tabelas de uso à beira do leito (doses, metas, critérios, frequência de exames) são marcadas como candidatas ao apêndice *Consulta rápida*, com um comentário `<!-- consulta-rapida -->` logo acima. O apêndice traz só links, nunca cópias (decisão do autor, 11/12/2026).
-   **Tudo referenciado.** Doses, valores e metas sempre com referência e conferidos duas vezes. Nenhuma referência sem verificação no PubMed ou pelo DOI.
-   **Material privado nunca vai para o GitHub:** PDFs de referências, notas de estudo, gravações e textos de trabalho ficam em pastas `_privado/`. Na descrição dos vídeos e no manual, só a citação e o DOI/link.
-   **Nada é publicado sem confirmação do autor**, nem no site nem no YouTube.
-   **Uso de IA declarado** na página Métodos do manual (fontes, graduação, checagem, revisão do autor e papel da IA).
-   **Sem credenciais digitadas por Claude:** logins (VPN USP, YouTube, GitHub) e CAPTCHAs ficam com o autor. Nenhuma fonte ilegal de PDF.
-   **Português do Brasil, norma culta** (decisão do autor, 10/12/2026): registro formal de livro-texto, sem rebuscamento. Sem contrações e formas coloquiais ("em um", não "num"; "de uma", não "duma"; "para", não "pra"; nada de "a gente").
-   **Linguagem científica precisa** (decisão do autor, 11/12/2026): sem antropomorfização ("o organismo gasta", "as células puxam", "a insulina leva"); descrever o mecanismo com o termo técnico ("consumo das reservas intracelulares", "deslocamento para o meio intracelular", "excreção renal"). Sem coloquialismos ("a desnutrição mata", "coração enfraquecido") e sem anglicismos quando há termo em português ("deslocamento", não "shift"). Nomear com exatidão o que desencadeia cada fenômeno (por exemplo, "o aumento da glicemia e da insulina", não "a glicose") e o que cada fonte de energia faz ("também pode desencadear", não "conta como"). Ao citar a deficiência de um nutriente, nomear as doenças clínicas que ela causa. Pacientes sempre no masculino genérico ("os pacientes"), inclusive em doenças mais frequentes em mulheres, como a anorexia nervosa (decisão do autor, 16/12/2026). Remissões a outros capítulos e partes só pelo nome, nunca por número, também no Claude Doc. Sem expressões leigas ("costuma", "começar com pouco", "aos poucos", "vale a pena", "faz mal", "pouco baixo", "dias sem comer"); preferir o registro técnico ("é comum observar", "iniciar com aporte reduzido", "gradualmente", "levemente reduzido", "ingestão insuficiente") (autor, 16/12/2026). Na revisão, o autor edita direto no Claude Doc: o .qmd final (etapa 11) deve partir do texto do Doc, não do rascunho local.
-   **Explicar o porquê** (autor, 16/12/2026): toda lista de sinais, manifestações ou alterações traz, em cada item, o mecanismo, com fonte; residentes e alunos vão perguntar por quê.
-   **Edição vigente das obras** (16/12/2026): citar sempre a edição vigente listada em `_obras-de-referencia.md` (por exemplo, o Core Curriculum 4ª ed., 2025). Edição superada só para comparar. A checagem (etapa 2) confere, para cada livro citado, se a chave no .bib é da edição vigente; um dado que só existe na edição superada sai do texto ou é substituído pelo equivalente da vigente.
-   **Voz do autor e sigla** (decisão do autor, 16/12/2026): quando o texto fala pelo autor (interpretações, escolhas, "Prática do autor"), usar a primeira pessoa do singular ("interpreto", "aponto"), nunca "nós". Declarações formais (*Sobre o autor*, a nota de elaboração do prefácio, *Métodos* e *Licença e aviso*) ficam na terceira pessoa. A sigla do manual é MPNH, apresentada no início do prefácio; em outro capítulo, escrever o nome completo seguido da sigla na primeira menção.
-   **Casos clínicos fictícios** (decisão do autor, 16/12/2026): todo caso clínico do manual é inventado para fins didáticos, nunca adaptado de paciente real, mesmo com dados alterados (risco de reidentificação em casos raros; Código de Ética Médica e LGPD). Também não usar dados de prontuários, bancos de dados, documentos internos, protocolos ou estatísticas não publicadas do hospital; só literatura publicada e a experiência clínica do autor.
-   **Clareza antes de concisão** (decisão do autor, 10/12/2026): o texto corrido explica; os quadros e tabelas resumem. Cada seção abre com a pergunta clínica e por que ela importa; todo conceito é explicado antes de ser usado; cada estudo é apresentado pelo que quis responder e em quem, antes do resultado; cada achado termina com o que significa para a conduta; os parágrafos se ligam uns aos outros. Ao comparar fontes (por exemplo, definições ou critérios de diferentes sociedades), descrever cada uma em texto antes da tabela. Preferir escrever a mais e deixar o autor apontar o que resumir. Doses e unidades: fósforo, magnésio e cálcio em mg/dL com mmol/L entre parênteses; potássio e sódio em mEq/L.
-   **Identidade visual única:** site, calculadoras, slides e miniaturas seguem `_estilo/identidade-visual.md`. Caixas com significado fixo (Ponto-chave, Na prática, Armadilha, Atenção, Divergência entre diretrizes).

## Ferramentas

| Ferramenta | Uso |
|------------------------------------|------------------------------------|
| PubMed (conector) | Busca, metadados, verificação de referências, textos do PMC |
| LILACS (portal BVS, pelo navegador) | Estudos brasileiros e latino-americanos pouco indexados no PubMed |
| OpenAlex (conector, gratuito) | Rede de citações, conferência em lote das referências, links de acesso aberto |
| Claude Docs | Rascunho e revisão dos capítulos com o autor (comentários no texto) antes do `.qmd` final |
| Elicit (conector) | Busca semântica e extração; a API exige plano pago (Pro), não usado por ora |
| VPN USP + navegador | Textos completos de acesso institucional (login do autor) |
| Quarto | Geração do manual (`quarto preview`) |
| Git + GitHub Desktop | Versionamento; o autor faz o Push |
| GitHub Pages | Publicação do site (a ativar depois do piloto) |
| Claude Slides + sistema de design | Slides das aulas no padrão do manual (https://claude.ai/artifact/N5rVRQaf24c1G2ZhhW81Nf) |
| PowerPoint ou Keynote | Slides a partir de `_estilo/modelo-slides.pptx` (instalar as fontes de `_estilo/fontes/`) |
| OBS | Gravação das aulas |
| YouTube Studio | Publicação dos vídeos (login do autor) |

## Skills

| Skill | Etapa | Situação |
|------------------------|------------------------|------------------------|
| `capitulo-manual` | Estudo e escrita do capítulo | Em desenvolvimento no piloto |
| `calculadora-manual` | Calculadoras | Prevista |
| `aula-slides` | Divisão em vídeos e slides | Prevista |
| `youtube` | Pós-produção, textos e publicação | Prevista |

Cada skill só é criada depois de a etapa ter sido feita ao menos uma vez na prática.

## Pendências

-   Ativar o GitHub Pages quando o piloto estiver aprovado. Publicar com `quarto publish gh-pages` (cria o `.nojekyll`, necessário para servir a pasta `_estilo/marca/`).
-   Vinheta dos vídeos. Nome do canal: o próprio título do manual. Identidade visual, selo, modelos de miniatura e de slides já definidos em `_estilo/`.
-   Legendas: padrão = geradas por nós e revisadas pelo autor (a confirmar).
-   Incluir "especialista em Nutrologia" na bio do autor depois do registro do RQE.
