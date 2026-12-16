# Manual Prático de Nutrologia Hospitalar — Sumário em planejamento

Este arquivo é a **fonte oficial da estrutura do manual**: 12 partes, 79 capítulos, calculadoras e apêndices. Para mudar a estrutura, edite este arquivo.

## Regras

-   **★** marca as unidades da primeira leva (enteral, parenteral, realimentação, disabsorção e falência intestinal).
-   **(calc)** marca capítulos que terão calculadora associada.
-   Em cada item, o texto antes dos dois-pontos é o **título curto** (o que aparece na barra lateral, até cerca de 40 caracteres); o que vem depois é a descrição, que vira o subtítulo ou o conteúdo do capítulo.
-   Os capítulos e as seções não são numerados, nem aqui nem no livro (`number-sections: false` no `_quarto.yml`); as remissões citam o capítulo pelo nome, com link. Capítulos podem ser movidos, fundidos ou divididos à vontade.
-   **Arquivos só nascem quando a escrita começa.** A pasta de uma unidade é criada (a partir de `_modelo-unidade/`) quando o primeiro capítulo dela começa a ser escrito.
-   **Cada assunto tem uma única casa.** Quando um tema aparece em mais de um lugar, um capítulo tem o conteúdo completo e os outros apontam para ele.
-   **Depois de publicado, o nome do arquivo de um capítulo não muda**, porque vira o endereço da página (linkado nos vídeos e em favoritos). O título exibido pode mudar à vontade.

## Andamento

-   **Em escrita:** Síndrome de realimentação (piloto), pasta `realimentacao/`.
    -   Feito: levantamento preliminar de referências em `realimentacao/_privado/estudo/referencias-preliminares.md`.
    -   Feito: perguntas clínicas dos dois capítulos aprovadas (etapa 2.1, 09/12/2026), em `realimentacao/_privado/estudo/perguntas-clinicas.md`.
    -   Feito: busca completa e lista de referências aprovadas (etapas 2.2–2.3, 09/12/2026), em `realimentacao/_privado/estudo/lista-referencias-proposta.md` (notas em `busca-notas.md`).
    -   Feito (10/12/2026, método revisto): página Métodos (`abertura/metodos.qmd`, rascunho); busca registrada com data de corte em `busca.md` e triagem de 211 artigos; 16 fichas de leitura crítica de nível A em `fichas/`; leitura integral de 11 diretrizes com página e categoria de cada recomendação em `diretrizes-recomendacoes.md`; tabela de evidências corrigida.
    -   Feito (10/12/2026): rascunho dos dois capítulos no Claude Doc, reescrito com mais contexto (norma culta, eletrólitos em mg/dL); duas rodadas de checagem independente por agentes (etapa 9; 198 itens na 2ª rodada, sem erro de dose, unidade ou ponto de corte), relatórios em `/mnt/project-files/realimentacao/estudo/checagem/`; seção Leitura complementar.
    -   **Próximo passo:** etapa 10 — revisão do autor no Claude Doc e decisão sobre a lista curta (doses de fósforo e magnésio de Reber × Handbook, definição de risco moderado); depois passar o texto aprovado para os `.qmd` (etapa 11).
-   **Em escrita:** Necessidades de energia e proteína, pasta `avaliacao-nutricional/` (criada em 10/12/2026; capítulo futuro `energia-proteina.qmd`).
    -   Feito (10/12/2026): perguntas clínicas (etapa 2.1), busca registrada com data de corte e triagem de 333 artigos (etapa 2.2) e lista de referências proposta (etapa 2.3), em `avaliacao-nutricional/_privado/estudo/`. Este capítulo é a casa do método de estimativa e do quadro-resumo de metas por situação; os detalhes ficam nos capítulos de cada situação.
    -   Feito (10/12/2026): leitura das diretrizes, do ASPEN Core Curriculum e do Tratado de Nutrologia, com trechos literais e página; textos abertos do PMC lidos; 4 fichas de nível A (Duan 2021, Gomes 2019, Lee 2024, TARGET Protein 2025) e tabela de evidências de nível B; `referencias.bib` da unidade com 32 referências conferidas no PubMed e no OpenAlex (etapas 2.4 a 2.6 e 2.5, parcial).
    -   Feito (11/12/2026): rascunho em Claude Doc (etapa 2.8) e checagem independente em duas rodadas (etapa 2.9; relatórios em `_privado/estudo/checagem/`). Textos pagos baixados pelo autor e guardados em `_privado/referencias-pdf/`.
    -   **11/12:** pipeline com quatro paradas obrigatórias; paradas 1–3 aprovadas; textos pagos lidos (EFFORT, EFFORT Protein, PRECISe); rascunho completo com a seção de divergências ESPEN × ASPEN × BRASPEN; checagem em 2 rodadas aplicada.
    -   **Próximo passo:** revisão do autor no Claude Doc (parada 4) e decisões da lista curta.
-   **Estrutura definida:** Nutrição parenteral, pasta `parenteral/`.
    -   Feito (11/12/2026): levantamento de diretrizes, ferramentas ASPEN e livros-texto (PN Handbook 3ª ed., Core Curriculum 4ª ed., Tratado de Nutrologia), proposta de estrutura aprovada pelo autor com 7 capítulos (Claude Doc: https://claude.ai/artifact/4kWiJqM5Wv9DJS8Az5tftN); 10 fontes novas no `_diretrizes.csv`.
    -   *Indicações e início* (11/12): paradas 1 e 2 aprovadas; busca em PubMed, OpenAlex e LILACS; nível A lido (8 fichas, diretrizes e livros), tabela de evidências e `referencias.bib`; parada 3 (perguntas revistas e esboço) enviada.
    -   **Próximo passo:** OK do autor na parada 3 e rascunho em Claude Doc.
    -   *Acessos venosos* (15/12): parada 1 aprovada (escopo em `parenteral/_privado/estudo/acessos-perguntas-clinicas.md`). Busca (PubMed, OpenAlex, LILACS) feita em 15/12; parada 2 (lista de referências) enviada, em `parenteral/_privado/estudo/acessos/`. **Próximo passo:** OK do autor na lista e downloads.
-   **Competências da residência de clínica médica (14/12/2026):** a Resolução CNRM nº 5/2023 foi mapeada item a item (versão anotada em `_privado/referencias-pdf/Legislação/`). Daí vieram: cinco capítulos de terapia nutricional oral, *Passagem de sonda*, *Doença inflamatória intestinal*, *Doenças neurológicas*, o escopo ampliado de *Doença renal e terapia renal substitutiva* e o capítulo de abertura *Para o residente de clínica médica*. Transtornos alimentares ficam fora do manual (decisão do autor).
-   **Diretrizes:** reorganizadas em 9/12/2026 em `_privado/referencias-pdf/diretrizes/`, com índice de versões em `_diretrizes.csv` (regras no `_pipeline.md`). Primeira busca de atualizações em 9/12/2026: 4 diretrizes novas incluídas (BRASPEN bariátrica 2025 e CID-11 2026, ERAS pancreatoduodenectomia 2019, ASPEN cabeça e pescoço 2026); em 10/12/2026 entraram mais 9 (ERAS colorretal 2025, ESPEN ética 2026, ASPEN triagem oncológica 2024, ESPEN diabetes 2025 e fenótipo inflamatório 2026, FOOD-DM 2026, desnutrição em poucos recursos 2025 e 2 erratas). Próxima busca: junho de 2027 ou antes de cada capítulo.
-   **Identidade visual:** concluída em `_estilo/` (guia, temas do site, selo marcador de página, modelos de slides e de miniatura, fontes) e no sistema de design do Claude (link no guia). Falta só a vinheta dos vídeos.
-   **Publicado:** abertura (prefácio, como usar, licença e aviso, novidades). O site ainda não está no ar: o repositório ainda não foi enviado ao GitHub (o autor faz o primeiro envio pelo GitHub Desktop), e o GitHub Pages só será ativado depois do piloto.
-   **Pendências do autor:** enviar o repositório ao GitHub; obter ASPEN Core Curriculum 4ª ed. e ASPEN Parenteral Nutrition Handbook 3ª ed. (ver `_obras-de-referencia.md`); parágrafo de motivação no prefácio.

## Abertura

Arquivos em `abertura/`, exceto o prefácio, que é o `index.qmd` da raiz (o Quarto exige a página inicial na raiz).

-   Prefácio
-   Como usar este manual
-   Para o residente de clínica médica: a interface da clínica médica com a nutrologia a partir da matriz de competências da CNRM (Resolução CNRM nº 5/2023); cada competência remete ao capítulo que a aborda, com aviso nos capítulos ainda em preparação
-   Licença (CC BY-NC-ND 4.0) e aviso de uso educacional
-   Novidades: registro de versões

## Partes e capítulos

### Anatomia e fisiologia gastrointestinal

-   Anatomia funcional do trato gastrointestinal: segmentos e o que cada um absorve; deficiências esperadas após cada ressecção
-   Secreções e fluxos diários: volume e composição eletrolítica por segmento; plausibilidade de débitos de fístulas, ostomias e sondas; escolha da reposição
-   Digestão e absorção: macronutrientes e circulação êntero-hepática; esteatorreia, diarreia por sais biliares
-   Motilidade e esvaziamento gástrico: tolerância à dieta, via pós-pilórica, íleo pós-operatório
-   Adaptação intestinal e efeitos do jejum

### Avaliação nutricional e necessidades

-   Triagem nutricional no hospital (calc)
-   Diagnóstico de desnutrição: avaliação nutricional e critérios GLIM (calc)
-   Marcadores laboratoriais: albumina, pré-albumina e outros exames como marcadores do estado nutricional, e por que eles enganam
-   Exame físico com foco nutricional: inspeção geral; massa muscular e gordura; edema e ascite; sinais de deficiência de micronutrientes (pele, cabelo, unhas, boca, neurológico); abdome; estomas, fístulas e dispositivos (sondas, gastrostomias)
-   Composição corporal e avaliação funcional: antropometria, bioimpedância, dinamometria, ultrassom muscular (calc)
-   Necessidades de energia e proteína: calorimetria indireta e equações (calc)

### Abordagem por problemas

Critério: o que chega como motivo de interconsulta para a nutrologia. Capítulos curtos (fluxograma, o que perguntar e examinar, o que pedir), com links para os capítulos onde está o conteúdo completo.

-   Ingestão oral insuficiente e inapetência
-   Perda de peso involuntária: no paciente internado
-   Náuseas e vômitos
-   Disfagia: avaliação e conduta (consistência da dieta em *Modificação de consistência*)
-   Distensão abdominal
-   Diarreia
-   Constipação
-   Ostomia de alto débito: estimativa de perdas e reposição
-   Hipoalbuminemia: etiologias e investigação, incluindo a síndrome nefrótica como diagnóstico diferencial (manejo nutricional em *Doença renal e terapia renal substitutiva*) (o uso da albumina como marcador nutricional fica em *Marcadores laboratoriais*, na seção *Avaliação nutricional e necessidades*)
-   Hipertrigliceridemia no paciente internado: propofol, emulsões lipídicas, risco de pancreatite

### Micronutrientes e suas deficiências

-   Princípios: quando dosar, interpretação na inflamação, reposição empírica
-   Tiamina e outras vitaminas do complexo B: beribéri (úmido, seco e gastrointestinal), Wernicke, pelagra. Abordar o beribéri gastrointestinal (acidose lática com náuseas, vômitos e dor abdominal intensa; Friedli 2018, citado na realimentação), pedido do autor em 16/12.
-   Vitamina B12 e folato
-   Vitaminas lipossolúveis: A, D, E e K
-   Vitamina C
-   Oligoelementos: zinco, cobre e selênio
-   Ferro no paciente internado
-   Grupos de risco: pós-bariátrica, alcoolismo, falência intestinal, nutrição parenteral prolongada, terapia renal substitutiva

### Eletrólitos e ácido-base

-   Volemia e fluidos de manutenção: avaliação da volemia e fluidoterapia de manutenção
-   Distúrbios do sódio: hiponatremia e hipernatremia (calc)
-   Distúrbios do potássio
-   Fósforo, magnésio e cálcio, incluindo quando pensar em realimentação (calc)
-   Abordagem sistemática da gasometria: ânion gap, delta-delta, compensações (calc)
-   Acidoses metabólicas, incluindo as associadas à terapia nutricional e às perdas intestinais
-   Alcaloses e distúrbios respiratórios: alcalose metabólica e distúrbios respiratórios

### Terapia nutricional oral

-   Prescrição da dieta oral: tipos de dieta hospitalar, como escrever a prescrição, progressão e quando liberar a dieta
-   Dietas terapêuticas: hipossódica, para diabetes, renal e hepática; restrições sem evidência que reduzem a ingestão
-   Jejum: jejum para exames, procedimentos e cirurgia (casa única; *Paciente cirúrgico* aponta para cá)
-   Modificação de consistência: IDDSI e consenso FOOD-DM (*Disfagia* aponta para cá)
-   Suplementos nutricionais orais: quando e como

### Nutrição enteral ★

-   Indicações e início: indicações, contraindicações e momento de início
-   Vias de acesso: sondas, gastrostomia, jejunostomia
-   Passagem de sonda: técnica à beira do leito, complicações, confirmação da posição e leitura da radiografia, conduta quando a passagem falha
-   Escolha da fórmula
-   Prescrição e progressão (calc)
-   Complicações: diarreia, resíduo gástrico elevado, broncoaspiração, obstrução
-   Medicamentos por sonda

### Nutrição parenteral ★

-   Indicações e início: o que é NP (total, suplementar, periférica, central); quando indicar e quando não indicar; quando iniciar em qualquer cenário (enfermaria, paciente crítico com NP suplementar, cirúrgico, oncológico, pancreatite), com as divergências entre diretrizes e quadro-resumo. Casa única do início da NP; NP intradialítica, NP em cuidados paliativos e NP domiciliar ficam nos capítulos dessas situações
-   Acessos venosos: periférico × central e limites de osmolaridade; tipos de cateter e escolha; posição da ponta; cuidados; complicações do cateter (infecção de corrente sanguínea, trombose, oclusão, complicações mecânicas)
-   Componentes da NP: glicose, aminoácidos, emulsões lipídicas, eletrólitos (sais disponíveis no Brasil), vitaminas e oligoelementos, farmaconutrientes e outros aditivos
-   Bolsas, preparo e administração segura: bolsas prontas × manipuladas; 2 em 1 × 3 em 1; estabilidade e compatibilidade; medicamentos e NP; processo de segurança (prescrição, revisão, manipulação, rotulagem, administração); filtros, equipos, infusão contínua × cíclica; falta de componentes
-   Prescrição passo a passo: da meta à bolsa; taxa de infusão de glicose, osmolaridade, kcal não proteicas por grama de nitrogênio; início e progressão; situações que mudam a prescrição; exemplos com produtos do Brasil (calc)
-   Monitorização, transição e suspensão: exames e frequência; ajuste da bolsa; reavaliação diária da indicação; transição para enteral ou via oral e suspensão; como evitar NP prolongada desnecessária
-   Complicações metabólicas e hepatobiliares: hiperglicemia e hipoglicemia (manejo da insulina em *Hiperglicemia e diabetes*), hipertrigliceridemia (com abordagem em *Hipertrigliceridemia no paciente internado*), distúrbios hidroeletrolíticos, azotemia, oferta excessiva, doença hepática associada à NP, doença óssea metabólica

### Síndrome de realimentação ★

-   Quem está em risco (calc)
-   Prevenção e tratamento, incluindo tiamina (conteúdo completo na seção *Micronutrientes e suas deficiências*)

### Disabsorção e falência intestinal ★

-   Testes funcionais e de absorção: gordura fecal, elastase fecal, testes respiratórios (H2/CH4), diarreia por sais biliares, citrulina, alfa-1 antitripsina fecal, D-xilose
-   Imagem e trânsito intestinal: trânsito intestinal contrastado, enterografia por TC/RM, fistulografia, esvaziamento gástrico, trânsito colônico, cápsula endoscópica. Os capítulos de náuseas, distensão e constipação (seção *Abordagem por problemas*) apontam para cá
-   Síndromes disabsortivas: insuficiência pancreática exócrina, supercrescimento bacteriano, doença celíaca e outras
-   Falência intestinal: conceitos e classificação
-   Falência intestinal aguda
-   Síndrome do intestino curto e fístulas

### Situações clínicas específicas

-   Paciente crítico (calc)
-   Paciente cirúrgico: ERAS e pré-habilitação (jejum em *Jejum*, na seção *Terapia nutricional oral*)
-   Grande queimado (calc)
-   Doença hepática
-   Doença renal e terapia renal substitutiva: lesão renal aguda, doença renal crônica não dialítica, síndrome nefrótica, terapia renal substitutiva
-   Pancreatite aguda
-   Doença inflamatória intestinal: desnutrição e sarcopenia, nutrição enteral exclusiva, nutrição parenteral na doença grave ou com fístula, deficiências de micronutrientes
-   Doenças neurológicas: AVC, ELA, Parkinson e demência avançada; momento da gastrostomia; quando não indicar sonda (disfagia em *Disfagia*)
-   Hiperglicemia e diabetes: escopo restrito ao paciente em terapia nutricional (enteral e parenteral): metas e monitorização da glicemia, insulina conforme a via e o padrão de infusão (inclusive insulina na bolsa de NP), hipoglicemia na interrupção da dieta, escolha da fórmula e quando chamar a endocrinologia. O controle glicêmico geral do internado fica com a endocrinologia (decisão do autor, 11/12/2026)
-   Gestante hospitalizada: hiperêmese gravídica e terapia nutricional na gestação (calc)
-   Idoso e sarcopenia
-   Obesidade no hospital e pós-bariátrica (calc)
-   Oncologia e cuidados paliativos: inclui fim de vida

### Organização do cuidado

-   A EMTN e a interconsulta de nutrologia
-   Terapia nutricional domiciliar: transição do hospital para casa
-   Ética e legislação: aspectos éticos e legais da terapia nutricional

## Calculadoras

Cada calculadora traz a fórmula visível, a referência, as limitações e um aviso de uso. Antes de ser publicada, é testada contra exemplos já calculados na literatura. Entre parênteses, o capítulo ao qual se liga.

-   **Antropometria** (Composição corporal): IMC; peso ideal e peso ajustado; estimativa de altura pela altura do joelho; estimativa de peso; correção para amputações
-   **Gasto energético** (Necessidades de energia e proteína): Harris-Benedict; Mifflin-St Jeor; Penn State (pacientes ventilados); kcal/kg; equação de Weir (calorimetria indireta)
-   **Proteína** (Necessidades de energia e proteína): meta por situação clínica; balanço nitrogenado
-   **Gestação** (Gestante hospitalizada): gasto energético na gestação por trimestre; ganho de peso recomendado conforme o IMC pré-gestacional
-   **Grande queimado** (Grande queimado): superfície corporal queimada (regra dos nove, Lund-Browder); gasto energético por Curreri, Toronto e Ireton-Jones; reposição volêmica inicial (Parkland/Brooke modificada), a decidir se entra
-   **Escores** (Triagem; Diagnóstico de desnutrição; Quem está em risco; Paciente crítico): NRS-2002; MUST; NUTRIC; assistente de diagnóstico GLIM; risco de realimentação (critérios NICE e ASPEN)
-   **Hidroeletrolíticos e ácido-básicos** (seção *Eletrólitos e ácido-base*): ânion gap corrigido pela albumina; delta-delta; compensações esperadas (fórmula de Winter); osmolalidade calculada e gap osmolar; déficit de água livre; sódio corrigido na hiperglicemia; variação de sódio por litro infundido (Adrogué-Madias); cálcio corrigido pela albumina; FENa e fração de excreção de ureia
-   **Nutrição parenteral** (Prescrição passo a passo): composição da bolsa (kcal e macronutrientes); taxa de infusão de glicose (mg/kg/min); osmolaridade; relação kcal não proteicas por grama de nitrogênio
-   **Nutrição enteral** (Prescrição e progressão): vazão para atingir a meta; kcal e proteína entregues; esquema de progressão
-   **Calorias não nutricionais** (Necessidades de energia e proteína; Paciente crítico): propofol; soros glicosados; citrato

## Apêndices

-   Consulta rápida: links para as tabelas mais usadas à beira do leito (montado quando houver cerca de três partes prontas)
-   Abreviações
-   Tabelas de referência: valores laboratoriais, conversão de unidades, composição de soluções
-   Referências gerais

## Ordem de trabalho proposta

**Prioridade até 26/02/2027 (decisão do autor, 15/12/2026):** os 21 capítulos das 10 aulas do estágio do R1 de clínica médica na nutrologia passam na frente dos demais. Lista completa e situação em `_privado/Estágio R1 Clínica Médica/prioridade-capitulos.md`; programa das aulas em `programa-aulas-10-dias.md`, na mesma pasta. Ordem:

1.  Os que já têm rascunho e só esperam a revisão do autor: *Indicações e início* (NP), *Necessidades de energia e proteína*, *Quem está em risco* e *Prevenção e tratamento* (realimentação).
2.  **Nutrição parenteral**, os demais seis capítulos (aulas 1 a 3).
3.  **Nutrição enteral:** *Indicações e início*, *Escolha da fórmula*, *Prescrição e progressão*, *Complicações*, *Medicamentos por sonda* (aulas 4 e 5).
4.  **Terapia nutricional oral:** *Prescrição da dieta oral*, *Suplementos nutricionais orais* (aula 6).
5.  *Vias de acesso* e *Passagem de sonda* (aula 7).
6.  *Triagem nutricional no hospital* e *Diagnóstico de desnutrição* (aula 8).

Depois de fevereiro:

1.  **Disabsorção e falência intestinal**, que se apoia nas seções *Anatomia e fisiologia gastrointestinal*, *Eletrólitos e ácido-base*, *Nutrição enteral* e *Nutrição parenteral*.
2.  Demais partes, na ordem que fizer sentido para a residência.

Em aberto: a seção *Anatomia e fisiologia gastrointestinal* (sobretudo Secreções e fluxos diários) e a seção *Eletrólitos e ácido-base* (eletrólitos e ácido-base) são pré-requisito de vários temas da primeira leva. Vale decidir se entram logo depois do piloto. A seção *Eletrólitos e ácido-base* terá visão global dos distúrbios hidroeletrolíticos, não só a interface com a terapia nutricional: a EMTN acompanha muitos desses distúrbios, e sem a visão geral tudo vira "realimentação" (decisão do autor, 14/12/2026).
