# Resposta às Devolutivas e Solicitação de Reavaliação — AV1 e AV2
**Projeto:** SaveState Market  
**Equipe:** Grupo 3 (Grupo D) — CEFET/RJ

Professor Diogo, boa tarde!

Agradecemos pela devolutiva detalhada sobre a AV1 e a AV2 e pelas orientações fornecidas ao longo da disciplina. Reconhecemos as falhas estruturais, metodológicas e de rastreabilidade identificadas em ambas as avaliações e, considerando todos os apontamentos realizados em `avaliacao/av1-gpti(1).md` e `avaliacao/av2-gpti.md`, realizamos uma revisão e consolidação integral da documentação na pasta `[GERÊNCIA DE TI]/`.

O trabalho de revisão teve como objetivo corrigir objetivamente as inconsistências apontadas, reconciliar a linha de base de escopo, cronograma e valor agregado (regra `0/100`), eliminar contradições entre documentos e garantir transparência total entre o planejamento inicial, o que foi executado em código e o que permaneceu sem evidência externa arquivada.

Gostaríamos também de esclarecer uma questão referente à comunicação da resposta da AV1. Após a elaboração de nossa manifestação à devolutiva, ocorreu um equívoco na organização dos Pull Requests no GitHub: um integrante do grupo de PSW excluiu o Pull Request originalmente aberto pelo professor e republicou as notas em um novo Pull Request. Como consequência, nossa resposta acabou sendo publicada no Pull Request criado pelo integrante, e não naquele originalmente aberto pelo professor. Dessa forma, acreditamos que nossa manifestação pode não ter gerado a notificação correspondente, impedindo que a solicitação de reavaliação fosse visualizada.

Reforçamos que a resposta à devolutiva da AV1 foi devidamente elaborada, contendo o reconhecimento dos apontamentos, a descrição das correções realizadas e o pedido formal de reavaliação. Portanto, consolidamos nesta manifestação a prestação de contas completa das atualizações referentes tanto à **AV1** quanto à **AV2**.

Estruturamos este documento em quatro objetivos principais:

- Apresentar o saneamento dos 21 pontos de desconto identificados na devolutiva da AV1, detalhando as respectivas ações corretivas;
- Apresentar ponto a ponto as correções aplicadas aos 48 pontos de desconto e recomendações da devolutiva da AV2 (`avaliacao/av2-gpti.md`: Status Reports 1, 2, 3 e Termo de Encerramento);
- Registrar com transparência as limitações e pendências de evidência externa que não podem ser supridas retroativamente apenas por edição de texto;
- Solicitar formalmente a reavaliação das notas da **AV1** e da **AV2**.

---

## 1. Observação Geral — Responsabilidades e Organização da Equipe

Reconhecemos que uma das principais falhas da documentação entregue na AV1 foi a ausência de responsáveis nominais em diferentes artefatos, especialmente no cronograma, no Dicionário da EAP, no registro de riscos e no plano de comunicações.

Como o planejamento foi realizado em sessões presenciais conjuntas, adotamos equivocadamente designações coletivas, como "Equipe" e "Desenvolvedores", além de atribuir indevidamente determinadas responsabilidades de coordenação ao professor.

Compreendemos que a documentação de gerenciamento exige a identificação individual dos responsáveis, a definição clara dos papéis e a distribuição adequada das atividades entre os integrantes.

Dessa forma, toda a documentação revisada passou a apresentar a atribuição nominal dos responsáveis pelos pacotes de trabalho, atividades do cronograma, registros de riscos, comunicações e demais responsabilidades do projeto.

A equipe está organizada da seguinte maneira:

**Gerência (GPTI):**
- Gustavo Andrade de Souza — Gerente de Projeto *(usuário Git: `semdoce`)*;
- Letícia Mendonça dos Santos;
- Maria Clara Mousinho de Salles;
- Rafael Barrionuevo de Souza.

**Desenvolvimento (PSW):**
- Bernardo Dias Borio;
- Luciano Cunha Damaso Mello;
- Matheus Dinis Francellino.

Essa reorganização foi aplicada de maneira consistente em todos os artefatos, garantindo maior clareza na divisão de responsabilidades e na rastreabilidade das atividades.

---

## 2. Saneamento dos Apontamentos da AV1 (`avaliacao/av1-gpti(1).md` — 51/100)

Após a análise da devolutiva, realizamos uma revisão dos documentos de planejamento e gerenciamento, corrigindo os problemas estruturais, metodológicos e de organização identificados.

A seguir, apresentamos os apontamentos e as respectivas ações corretivas realizadas.

### 2.1. Business Case — Nota original: 8/10

| Apontamento da devolutiva | Correção realizada |
|---|---|
| Métricas comerciais não mensuráveis no protótipo (-1). | **Corrigido.** As métricas comerciais de longo prazo foram substituídas por resultados observáveis no protótipo acadêmico, como a validação ponta a ponta do fluxo de cadastro até a transação e a avaliação do tempo de resposta em ambiente local. |
| Estimativa de custos utilizando taxas de R$ 50/h e R$ 80/h, em vez de uma taxa-sombra única (-1). | **Corrigido.** A estimativa foi reformulada no Business Case (`01_Business_Case.md`, §1.10.3) e no Termo de Abertura (`02_Termo_de_Abertura_do_Projeto.md`, §2.10), adotando uma taxa-sombra única de R$ 50,00/h sobre as 490 horas acadêmicas dos sete integrantes. O cálculo considera R$ 24.500,00 em horas acadêmicas, R$ 40,00 de domínio, R$ 2.400,00 de contingência e R$ 500,00 de reserva gerencial, totalizando R$ 27.440,00. |

### 2.2. Termo de Abertura — Nota original: 9/15

| Apontamento da devolutiva | Correção realizada |
|---|---|
| Campo de patrocinador em branco na seção 2.12 e nos registros de aprovação (-2). | **Corrigido.** O papel do patrocinador foi formalmente atribuído a **Prof. Dr. Diogo Silveira Mendonça** *(Papel de Validação e Aceite Formal)* nas seções 2.5 e 2.12 do `02_Termo_de_Abertura_do_Projeto.md` e nos blocos de aprovação dos artefatos `01` a `08` (com campo de assinatura em aberto para homologação docente). |
| Professor designado como gerente do projeto, sem atribuição de papel a um aluno (-2). | **Corrigido.** A liderança foi formalmente atribuída a Gustavo Andrade de Souza, aluno de GPTI, com definição explícita das responsabilidades e autoridades dos quatro integrantes da equipe de gerência. |
| Marcos 1 a 3 com datas anteriores ao início do plano e sem correspondência com M1 e M2 da disciplina (-1). | **Corrigido.** Os marcos foram reestruturados e alinhados às referências contratuais da disciplina: Marco 1 (05/10/2026 — Frontend com Backend Simulado) e Marco 2 (02/11/2026 na baseline original, posteriormente reprogramado para 16/11/2026 via `CR-05` e encerramento em 01/12/2026). |
| Business Case, Termo de Abertura, Plano, EAP e Dicionário concentrados em um único arquivo (-1). | **Corrigido.** A documentação foi desmembrada em artefatos individuais e autônomos dentro da pasta `[GERÊNCIA DE TI]/`, cada um com cabeçalho institucional do CEFET/RJ, indicação `Grupo 3 (Grupo D)` e seus respectivos blocos de aprovação, acrescendo-se adendo de controle de mudanças (`09_Registro_de_Mudancas_CR.md`) ao TAP. |

### 2.3. Escopo e EAP — Nota original: 11/15

| Apontamento da devolutiva | Correção realizada |
|---|---|
| Requisitos RNF02 (3 segundos em 4G), RNF03 (bcrypt/argon2) e RNF05 (uptime de 99%) incompatíveis com as limitações do protótipo (-2). | **Corrigido.** Os requisitos foram alinhados tanto no Plano (`03_Plano_do_Projeto.md`, §3.6) quanto na Matriz de Rastreabilidade (`04_Estrutura_Analitica_do_Projeto_EAP.md`, §5): `RNF02` passou a considerar carregamento `< 3s` em ambiente local; `RNF03` explicita o texto simples no protótipo `json-server` do M1 e hashing `bcryptjs` no M2; e `RNF05` explicita a disponibilidade em ambiente local (`json-server` no M1; Express + PostgreSQL no M2). |
| Catálogo de Jogos sem pacote próprio na EAP (-1). | **Corrigido.** O catálogo foi formalizado como pacote de trabalho próprio (EAP 4.2 — folhas `4.2.1` e `4.2.2`), contemplando a estrutura e a carga inicial de 20 títulos, com responsáveis nominais (Luciano e Bernardo) e rastreabilidade com o requisito RF02. |
| Pacote 5 (Pós-MVP) presente na EAP com estimativa "a definir" (-1). | **Corrigido.** O pacote pós-MVP foi removido da linha de base da EAP, e o pacote de Testes assumiu a posição 5. As funcionalidades adicionais já prototipadas, como Chat (RF08), Perfil (RF09) e Suporte (RF10), foram formalmente documentadas como fora da baseline de aceite do MVP e tratadas no Change Log (`CR-01` a `CR-03`). |

### 2.4. Cronograma — Nota original: 4/25

| Apontamento da devolutiva | Correção realizada |
|---|---|
| Responsáveis genéricos em todas as atividades, sem identificação dos sete integrantes (-13). | **Corrigido.** Todas as atividades do cronograma (`03_Plano_do_Projeto.md`, §3.3) foram individualizadas com **um único responsável nominal por linha**, desmembrando inclusive `4.2` (`4.2.1` Luciano e `4.2.2` Bernardo) e `4.3` (`4.3.1`, `4.3.2` e `4.3.3` Luciano) para eliminar atribuições múltiplas. |
| Ausência de predecessoras, caminho crítico e folgas (-5). | **Corrigido.** Foram adicionadas as predecessoras das atividades, o cálculo do caminho crítico (`1.1 → 2 → 3 → 4.1 / 4.2 → 4.3 → 4.4 → 4.6 → 4.7 → 5 → Entrega → Encerramento`) e a identificação das folgas operacionais, além da nota vinculando a reprogramação `CR-05`. |
| Ausência de alocação semanal relacionando pessoas, tarefas e horas (-3). | **Corrigido.** Foi incluída no Plano do Projeto a Matriz de Alocação Semanal de Esforço (§3.3.1), detalhando as 14 semanas, os sete integrantes e a dedicação de cinco horas semanais por pessoa, totalizando 70 horas individuais e 490 horas no projeto. |

### 2.5. Custos, Partes Interessadas e Riscos — Nota original: 8/15

| Apontamento da devolutiva | Correção realizada |
|---|---|
| Orçamento estruturado como equipe contratada, em vez de considerar as horas acadêmicas dos alunos (-2). | **Corrigido.** O orçamento foi integralmente adaptado ao modelo acadêmico, utilizando uma taxa-sombra única de R$ 50,00/h sobre as 490 horas de dedicação dos integrantes (`R$ 24.500,00`). |
| Contingência de 10% sem associação a riscos específicos e ausência de reserva gerencial separada (-2). | **Corrigido.** A reserva de contingência (`48,0h = R$ 2.400,00`) foi vinculada aos riscos da matriz, enquanto a reserva gerencial de `R$ 500,00` foi discriminada separadamente. |
| Ausência de riscos positivos (oportunidades) (-1). | **Corrigido.** Foi adicionada a oportunidade "Adoção por comunidades de colecionadores", com estratégia de resposta positiva classificada como "Explorar". |
| Ausência de responsáveis nominais pelos riscos (-1). | **Corrigido.** Cada risco e item do plano de comunicações passou a possuir um integrante formalmente designado. |
| Patrocinador ausente da relação de partes interessadas (-1). | **Corrigido.** O patrocinador (**Prof. Dr. Diogo Silveira Mendonça**) foi incluído na seção 2.5 do Termo de Abertura, com nível de interesse alto e autoridade soberana sobre aprovação dos marcos. |

### 2.6. Dicionário da EAP — Nota original: 9/15

| Apontamento da devolutiva | Correção realizada |
|---|---|
| Responsáveis genéricos nas 12 entradas (-4) e ausência de entradas próprias para as folhas da EAP (-2). | **Corrigido.** Foram criadas fichas completas e individualizadas para 100% das **34 folhas da EAP** (`1.1–1.4`, `2.1–2.4`, `3.1–3.4`, `4.1.1–4.7.2` e `5.1–5.6`), contendo descrição, responsável nominal, entradas, saídas, dependências, estimativas reconciliadas (`490h` via `CR-06`) e critérios observáveis de aceite. |

### 2.7. Um Projeto Só — Nota original: 2/5

| Apontamento da devolutiva | Correção realizada |
|---|---|
| URL inválida do repositório (-2) e ausência, no corpo da documentação, dos nomes apresentados na capa (-1). | **Corrigido.** O endereço foi atualizado para o repositório oficial [SaveStateMarket](https://github.com/madinni/SaveStateMarket), os sete integrantes foram identificados nominalmente ao longo dos artefatos e as seções da EAP (`04`) foram renumeradas sequencialmente (`# 4` → `# 5` → `# 6`). |

### 2.8. Síntese das Correções da AV1

Com a revisão dos artefatos, foram tratados os 21 pontos de desconto apresentados na devolutiva da AV1, consolidando a reestruturação documental em artefatos autônomos, a responsabilização nominal por atividade/folha/risco, o alinhamento dos requisitos ao contexto de prototipação e a rastreabilidade entre TAP, Plano, EAP e Dicionário.

---

## 3. Resposta aos Apontamentos da AV2 (`avaliacao/av2-gpti.md` — 52/100)

Após recebermos a avaliação da AV2 (`52/100`, detalhada por relatório em `avaliacao/av2-gpti.md`), revisamos integralmente os artefatos de acompanhamento, verificação, controle de mudanças e encerramento na pasta `[GERÊNCIA DE TI]/`. Apresentamos abaixo o tratamento aplicado a cada desconto e recomendação apontados pelo professor:

### 3.1. Status Report 1 (`06_Relatorio_de_Verificacao_de_Escopo_Marco_1.md` e `Status_Report_01.md`) — Nota original: 22/25

| Apontamento / Recomendação (`av2-gpti.md`) | Correção realizada |
|---|---|
| **Escopo do Marco 1 (-2 pontos):** Seção 3 citava arquivos sem registrar o teste executado pela gerência (telas, dados reais e defeitos observados). | **Corrigido em `06` (Seção 3).** Cada um dos pacotes previstos até o Marco 1 (desdobrados individualmente linha a linha, incluindo `2.1`, `2.2`, `2.3` e `2.4`) agora descreve o passo executado na máquina local sobre o `json-server` (`50a71da`), os dados concretos de `db.json` (como `@K3nji_Zero`, `@Lume`, `Minecraft` `44dc661e-...`, oferta `OFF-101` em *Chrono Trigger*, auto-recusa em `OFF-MUSSLE5D`, anúncio sujo `"Estatistica games"` e `GET /games`/`GET /orders` retornando `404`), o resultado observado e os defeitos de qualidade constatados. |
| **Requisitos (-1 ponto):** Seção 4 fechava `RF01`, `RF04`, `RF06` e `RNF01–06` como "Atendido" já no M1 (inclusive `RNF03` com texto plano). | **Corrigido em `06` (Seção 4).** Nenhum requisito é fechado como "Atendido" no M1: todos os requisitos (`RF01`–`RF07` e `RNF01`–`RNF06`) permanecem explicitamente **em aberto para consolidação no Marco 2**, registrando em colunas separadas o que foi entregue no protótipo `50a71da` e o que restava pendente para Express/PostgreSQL (`bcryptjs`, JWT, validação Zod, desktop, benchmark e pedidos). |
| **Melhoria:** Commit de corte `bd8f3a8a` citado no cabeçalho não existia na `main`. | **Corrigido em `06` e `Status_Report_01.md`.** Removida a referência a `bd8f3a8a` e adotado o commit real auditável na `main`: **`50a71da`** (03/10/2026, após `5509a36` *"Versão AV1"*). |

### 3.2. Status Report 2 (`Status_Report_02.md` e `07_Relatorio_de_Acompanhamento_e_Avanco_Marco_2.md`) — Nota original: 11/25

| Apontamento / Recomendação (`av2-gpti.md`) | Correção realizada |
|---|---|
| **Escopo (-1 ponto):** Artefato `07` trazia apenas o status em `16/11` (`c0ccdc3`), faltando o confronto na data de corte de `02/11` (`fc8d1a9`). | **Corrigido em `07` (§2–§4) e `Status_Report_02.md` (§2 e §5).** Adicionou-se o confronto duplo explícito (`02/11` `fc8d1a9` vs. `16/11` `c0ccdc3`), registrando fielmente que em `02/11` os filtros de preço/condição (`4.4.2` / `ISS-04`), a aba `"Minhas compras"` (`4.7.2` — havia apenas `VENDAS PAGAS` em `OperativeProfile.jsx`) e o Pacote 5 (`5.1`–`5.6`) ainda não estavam concluídos. |
| **Prazo (-4 pontos):** Faltavam responsável, datas planejadas e reais, horas restantes, motivo de cada atraso, caminho crítico e data prevista do Marco 2. | **Corrigido em `07` (§3).** Construída tabela completa dos **34 pacotes folha** com responsável, datas planejadas vs. reais, status em `02/11` e `16/11`, horas restantes, motivo específico de cada atraso, caminho crítico explícito e reprogramação formal do Marco 2 para `16/11/2026` (`CR-05`). |
| **Custo (-6 pontos):** `EV` usava % global; pacotes somavam `395h` vs `BAC` de `490h`; faltavam `EPT` e a regra de horas até a AV1 entrarem como planejadas. | **Corrigido em `05`, `07`, `09` e `Status_Report_01`–`04`.** Reconciliado o Dicionário da EAP (`CR-06`) de `395h` para **`490,0h` (`BAC = R$ 24.500,00`)**; aplicada exclusivamente a **regra `0/100` pacote a pacote** (`EV_M1 = 212h / R$ 10.600,00`; `EV_SR2 = 312h / R$ 15.600,00`; `EV_SR3 = 355h / R$ 17.750,00` mantendo `5.2` em aberto até `3ecb59c`; `EV_final = 490h / R$ 24.500,00`); aplicadas as **horas até a AV1 como planejadas (`PV = AC = 350,0h / R$ 17.500,00`)** somadas ao esforço nominal pós-AV1; e incluídos $EPT_{\text{típ}} / EPT_{\text{atíp}}$ e $ENT_{\text{típ}} / ENT_{\text{atíp}}$ em todos os cortes. |
| **Recursos (-1 ponto):** Faltava analisar se as horas restantes por integrante cabiam até o Marco 2. | **Corrigido em `Status_Report_02.md` (§4) e `07` (§6.5).** Detalhada a capacidade remanescente por pessoa até `16/11`, identificando a concentração de carga em Matheus (`+43h` acima do teto individual até M2 / `116,0h` finais), as ações concretas de mitigação (Bernardo assumiu catálogo admin em `06/11` e Luciano assumiu PostgreSQL/`.env` em `03–10/11` com extensão via `CR-05`) e a compensação pela folga dos pares + Reserva de Contingência (`3,5h`). |
| **Decisão (-2 pontos):** Seção 6 listava passos sem dono, prazo, opções e impacto em horas. | **Corrigido em `Status_Report_02.md` (§6).** Estruturadas as decisões abertas `DEC-01` a `DEC-04` com Opção A vs. Opção B, impacto em horas/prazo/custo, responsável e data-limite. |
| **Melhoria:** Datas conflitantes no `07` (`24/10` / `02/11`) vs Reports (`02/11` / `16/11`). | **Corrigido.** Padronizadas integralmente todas as datas de corte em todos os artefatos: **M1 `05/10/2026`**, **SR2 `02/11/2026`**, **SR3/M2 `16/11/2026`** e **SR4/Encerramento `01/12/2026`**. |

### 3.3. Status Report 3 (`Status_Report_03.md`) — Nota original: 4/25

| Apontamento / Recomendação (`av2-gpti.md`) | Correção realizada |
|---|---|
| **Escopo, prazo, custo e qualidade (-3 pontos):** Repetia `EV = R$ 24.500` sem conta por pacote; ignorava imagens de `Feedbacks/`; omitia mudança formal para Admin/Reembolsos/Auditoria. | **Corrigido em `Status_Report_03.md` (§1, §2.2, §2.3, §3 e §5) e `09`.** Semáforo unificado em **`🟡 AMARELO`** com `07` (§2); calculado `EV = R$ 17.750,00` (`355h` — 28 pacotes concluídos e 6 em aberto: `1.3`, `1.4`, `5.2`, `5.4`, `5.5`, `5.6`); rastreadas nominalmente **todas as 10 imagens** em `Feedbacks/` (corrigindo inclusive a data real de resolução do defeito #7 `text-sm` e #9 2 colunas para `3ecb59c` em `25/11`); formalizadas `CR-01` a `CR-06` em `09_Registro_de_Mudancas_CR.md`; e preservada a **Seção 5 — Matriz de Rastreabilidade** elogiada na devolutiva. |
| **Partes interessadas (-6 pontos):** Seção inexistente no SR3 original. | **Corrigido em `Status_Report_03.md` (§6).** Incluída matriz completa dos **7 integrantes + Patrocinador** (`Prof. Dr. Diogo Mendonça`), classificando Letícia, Maria Clara e Rafael como neutros no repo até `16/11` com plano de ação e commits comprobatórios em `21–22/11` (`cad23dd`, `12aef3f`, `8d08241`, `26ff4b3`), Bernardo com regularização (`9465dc2`, `6166ec8`, `bd0f63d`), Gustavo com commits reais (`d9b9bb6`, `ef7bd58`, `bfe79df`, `9d79935`, `cdd0eda` sob usuário `semdoce`) e transparência sobre a ausência de resposta formal arquivada do patrocinador. |
| **Comunicações (-6 pontos):** Citava reunião `16/11` sem ata e WhatsApp sem prova. | **Corrigido em `Status_Report_03.md` (§7) e `atas/*.md`.** Consolidadas as 4 atas em `[GERÊNCIA DE TI]/atas/2026-10-04.md`, `2026-10-27.md`, `2026-11-16.md` e `2026-11-30.md` *(com nota explícita de transcrição/formalização em `08/12/2026`)* e tabela em `§7` separando o que tem prova no Git/atas do que não possui print externo salvo no repositório (WhatsApp de `02/11` e e-mails/Teams ao Patrocinador). |
| **Riscos (-6 pontos):** Seção ausente e verbos no infinitivo ("mitigar"). | **Corrigido em `Status_Report_03.md` (§8 e §8.1).** Tabela no pretérito cobrindo todos os **8 riscos do Plano (`03`, §3.8)** + **3 riscos novos** (`env` no Git, condições de corrida e defeitos visuais pós-M2), resposta executada, eficácia observada e balanço da Reserva de Contingência (`48,0h` intactas em `16/11` contra `481,5h ≤ 490h`). |
| **Melhoria:** Horas conflitantes (`204h`, `171,5h`, `367,5h`, `179,5h`). | **Corrigido em `09` (§2) e `Status_Report_03.md` (§4).** Substituídas todas as séries divergentes por uma única série oficial auditável: `350,0h` (AV1 planejadas) + `74,5h` (SR2) + `57,0h` (SR3) + `12,0h` (SR4) = **`493,5h` (`R$ 24.675,00`)**, com `20,0h/integrante` síncronas da GPTI (`9h` dentro da AV1 + `11h` pós-AV1). |

### 3.4. Termo de Encerramento (`08_Relatorio_de_Encerramento_do_Projeto.md` e `Status_Report_04.md`) — Nota original: 15/25

| Apontamento / Recomendação (`av2-gpti.md`) | Correção realizada |
|---|---|
| **Termo de abertura (-1 ponto):** Omitia o critério da Seção 2.8 do TAP sobre Pós-MVP e marcava tudo como aprovado. | **Corrigido em `08` (§2).** Reproduzidos todos os **6 critérios exatos da Seção 2.8 do TAP** com coluna dedicada `Causa e Evidência Documental`: marcado explicitamente *"Nenhuma funcionalidade de Pós-MVP é adicionada antes da conclusão e validação do fluxo principal"* como **`🔴 NÃO CUMPRIDO`** (devido a `CR-01`–`CR-04`), *"Entregar o MVP no prazo"* como `🟡 Cumprido com reprogramação (CR-05)`, *"Cobertura de 100% dos requisitos"* como `🟡 Cumprido no código (ressalva §3.4)` e *"Obter aprovação acadêmica"* como **`🟡 Em avaliação pelo Patrocinador`**. |
| **Seis áreas (-3 pontos):** Faltava parecer de entregue/não entregue com causa em Qualidade, Comunicações e Riscos. | **Corrigido em `08` (§3.1 a §3.6).** Todas as **6 áreas** apresentam parecer explícito no título, planejado vs. realizado e causas detalhadas (Escopo técnico em 5 camadas, Prazo, Custo/EVA, Qualidade com análise dos 74 casos estáticos e 10 defeitos, Comunicações com lacunas reais e fechamento individual dos riscos). |
| **O que ficou de fora (-2 pontos):** Itens extras sem Solicitação de Mudança e `UC09` sem condição nem causa. | **Corrigido em `08` (§3.1 B e C).** Formalizados `CR-01` a `CR-06` em `09_Registro_de_Mudancas_CR.md` e documentado o atendimento parcial de **`UC09 — Rastreio`** com condição entregue (status interno e aba `"MINHAS COMPRAS"`) e causa da não integração externa (restrição de orçamento zero para APIs de transportadora e foco no fluxo principal). |
| **Desempenho e arquivo (-2 pontos):** `EV` sem conta por pacote e duas colunas ambíguas (`R$ 18.775` e `R$ 8.975`). | **Corrigido em `08` (§3.3) e `Status_Report_04.md` (§3).** Mantida **uma única coluna de realizado oficial** (`AC = R$ 24.675,00` / `493,5h`, `EV = R$ 24.500,00` / `490h`, `CPI = 0,99`, `SPI = 1,00`, `EPT = R$ 0,00`, `ENT = R$ 24.675,00`, `VNT = -R$ 175,00` coberto por `3,5h` da Reserva de Contingência, restando `44,5h = R$ 2.225,00`). |
| **Lições (-2 pontos):** Lição 2 baseada no `IDC` artificial `2,73` e Lição 1 atribuindo `ISS-01`–`06` ao `json-server`. | **Corrigido em `08` (§4).** Reescritas as 4 Lições no formato **Fato — Causa — Ação / Ativos de Processos**: Lição 1 trata diretamente do *scope creep* precoce sem conferência semanal do Dicionário da EAP; Lição 2 aborda a divergência inicial `395h` vs `490h` e ausência de medição real desde a S1 (eliminando `2,73`); Lição 3 aborda atas e rastreabilidade com patrocinador; Lição 4 mantém o timesheet contínuo por entrega/PR. |
| **Melhorias adicionais:** Fechar riscos um a um e linkar documentos vivos no GitHub. | **Corrigido em `08` (§3.6 e §6.1).** Todos os 8 riscos do Plano + 3 riscos novos encerrados individualmente na tabela de `§3.6`, e adicionada tabela completa em `§6.1` com links diretos na `main` para `01`–`09`, `Status_Report_01`–`04`, `atas/`, `Feedbacks/`, `README.md` e `Prototipagem_Refinamento.md`. |

---

## 4. Transparência sobre Limitações e Evidências Externas Remanescentes

Para evitar qualquer divergência em auditoria sobre o repositório entregue, deixamos explicitamente registradas quatro ressalvas externas documentadas em `06`, `Status_Report_03.md` e `08`:

1. **Execução automatizada de `npm test`:** Os **74 casos de teste** existem estaticamente em `server/tests/` (`43` em `api.test.mjs`, `15` em `catalog.test.mjs` e `16` em `seguranca.test.mjs`), porém não há log salvo nem captura de tela de execução aprovada contra um banco `TEST_DATABASE_URL` no repositório (a execução no ambiente local sem PostgreSQL configurado retorna erro de autenticação `28P01` para o usuário placeholder `"usuario"` de `.env.example`).
2. **Re-capturas visuais após `3ecb59c` / `bd0f63d`:** As 10 imagens em `Feedbacks/` registram os defeitos identificados na auditoria de `16/11`–`22/11`; embora as correções existam no código (`GameCombobox.jsx`, `NegotiationDesk.jsx`, `DropAsset.jsx`, `server/catalog.js`), não foram anexados prints novos pós-correção.
3. **Capturas do Marco 1 e atas retroativas:** Não foram arquivadas capturas de tela à época de `05/10/2026`, e as atas em `atas/*.md` foram transcritas e consolidadas formalmente na revisão de encerramento (`08/12/2026`) a partir dos registros síncronos.
4. **Comprovantes externos com o Patrocinador:** Não constam anexos/prints de e-mails ou mensagens de Teams contendo envio dos Reports 1 e 2 e respectiva resposta assinada pelo professor no repositório.

---

## 5. Solicitação Formal de Reavaliação — AV1 e AV2

Diante das atualizações apresentadas, esta consolidação contempla integralmente tanto os apontamentos da **AV1** (`avaliacao/av1-gpti(1).md`) quanto a revisão completa dos artefatos de **AV2** (`avaliacao/av2-gpti.md`) na pasta `[GERÊNCIA DE TI]/`.

Solicitamos respeitosamente:

1. **A reavaliação da nota da AV1**, considerando os artefatos `01` a `05` desmembrados, o saneamento dos apontamentos estruturais e a explicação do equívoco ocorrido anteriormente no Pull Request;
2. **A avaliação e validação da documentação revisada da AV2**, considerando a reconciliação orçamentária e de horas (`490h` EAP, regra `0/100`, `350h` planejadas até AV1 + `143,5h` nominais pós-AV1 = `493,5h`), o rastreio completo de testes locais do M1 (`06`) e das 10 imagens em `Feedbacks/` (`Status_Report_03.md`), o controle formal de mudanças (`09`), as atas em `atas/` e o Termo de Encerramento corrigido (`08`).

Agradecemos pela atenção, pelas devolutivas detalhadas e pelas orientações ao longo da disciplina, permanecendo à inteira disposição para quaisquer esclarecimentos adicionais.

Respeitosamente,

**Gustavo Andrade de Souza**  
Gerente de Projeto — Grupo 3 (Grupo D — SaveState Market)

**Em nome de:**
- Bernardo Dias Borio;
- Luciano Cunha Damaso Mello;
- Matheus Dinis Francellino;
- Letícia Mendonça dos Santos;
- Maria Clara Mousinho de Salles;
- Rafael Barrionuevo de Souza.
