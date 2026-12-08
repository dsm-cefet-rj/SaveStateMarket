# CENTRO FEDERAL DE EDUCAÇÃO TECNOLÓGICA CELSO SUCKOW DA FONSECA -- CEFET/RJ

Curso de Graduação

## GERÊNCIA DE PROJETOS DE TI

### SAVESTATE MARKET
**Status Report 03 — Marco 2 e Consolidação Técnica (Corte 16/11/2026)**

---

**Grupo:** Grupo 3 (Grupo D)  
**Gerente de Projeto:** Gustavo Andrade de Souza  

**Equipe de Gerenciamento (GPTI):**
- Gustavo Andrade de Souza  
- Letícia Mendonça dos Santos  
- Maria Clara Mousinho de Salles  
- Rafael Barrionuevo de Souza  

**Equipe de Desenvolvimento (PSW):**
- Bernardo Dias Borio  
- Luciano Cunha Damaso Mello  
- Matheus Dinis Francellino  

**Professor / Patrocinador:** Diogo Silveira Mendonça  

**Data de Status:** 16/11/2026 *(Data reprogramada de entrega técnica do Marco 2 via `CR-05`)*  
**Período Coberto:** Semanas 13 e 14 (03/11/2026 a 16/11/2026)  
**Commit Auditado na `main`:** `c0ccdc3` *(11/11/2026 — último commit técnico da janela do Marco 2)*  
**Documento de Acompanhamento Vinculado:** `07_Relatorio_de_Acompanhamento_e_Avanco_Marco_2.md`  

Rio de Janeiro -- RJ  
2026

---

# Status Report 03 — Marco 2 (Corte 16/11/2026)

## 1. Situação Geral (Semáforo)

### 🟡 Semáforo: AMARELO (Entrega Técnica Principal Concluída com Defeitos de UI e Documentação Final Pendentes)

**Justificativa Executiva:**  
Durante as Semanas 13 e 14 (`03/11` a `16/11/2026`, até o commit `c0ccdc3`), a equipe de PSW concluiu a migração da persistência para **PostgreSQL** (`6bd70e6`), fechou as pendências remanescentes de busca (`4.4.2` / `ISS-04`) e transações (`4.7.2` / `ISS-06`), iniciou o menu desktop (`DesktopNav.jsx`), adicionou testes de segurança e catálogo (`8c18211`, `6166ec8`, `c0ccdc3`) e entregou funcionalidades administrativas não previstas originalmente na EAP (painel `/admin/*`, reembolsos e moderação — `CR-04`).

Contudo, o status em `16/11/2026` permanece **AMARELO** pelos seguintes fatos verificados:
1. Foram constatados **10 defeitos de usabilidade, formatação, layout desktop e fluxo de interface** pela auditoria de qualidade (registrados nas imagens da pasta `[GERÊNCIA DE TI]/Feedbacks/`), mantendo em andamento os pacotes `5.2` (fechamento responsivo desktop em 2 colunas) e `5.4` (Correção de Falhas);
2. Os pacotes contínuos e de fechamento (`1.3`, `1.4`, `5.2`, `5.4`, `5.5` Versão Final e `5.6` Documentação/Encerramento) permanecem abertos aguardando os refinamentos pós-entrega (`01/12/2026`);
3. As aprovações formais das Solicitações de Mudança (`CR-01` a `CR-04`) e comprovantes externos de envio/resposta do Patrocinador ainda dependem de homologação final no encerramento.

---

## 2. Escopo, Qualidade Observada e Solicitações de Mudança

### 2.1 Entregas do Período S13–S14 (`03/11` a `16/11/2026`)
- **Persistência PostgreSQL (`6bd70e6`, `ef91041`):** Migração completa para banco relacional via pool (`server/store.js`), índices únicos e substituição do arquivo `env` rastreado por `.env.example`;
- **Conclusão de Busca e Transações (`8c18211`, `c0ccdc3`):** Filtros de preço/condição (`ISS-04` encerrada em 07/11), `PriceInput.jsx` em BRL (`font-pixel text-2xl`), busca tolerante a erros (Sørensen-Dice), aba `"Minhas compras"` (`4.7.2` encerrada em 11/11), controle de concorrência no PostgreSQL e validação de endereço via IBGE/ViaCEP/Nominatim;
- **Segurança e Suítes de Testes (`8c18211`, `6166ec8`):** `DesktopNav.jsx`, `AdminGames.jsx`, rate limiting, troca de senha com revogação de JWT, Helmet/CSP e consolidação de **74 casos de teste** em `server/tests/` (`43` em `api.test.mjs`, `15` em `catalog.test.mjs`, `16` em `seguranca.test.mjs`);
- **Escopo Adicional Entregue fora da EAP (`CR-04`):** Área Administrativa (`/admin/tickets`, `/admin/reembolsos`, `/admin/denuncias`, `/admin/games`) e fluxo completo de cancelamento com reembolso (`refunds`).

### 2.2 Qualidade Observada — Rastreio das 10 Imagens em `[GERÊNCIA DE TI]/Feedbacks/`

Na verificação conduzida pela equipe de GPTI (evidenciada nas 10 capturas enviadas nos commits `12aef3f` e `8d08241` de Maria Clara), foram constatados e registrados os seguintes defeitos de qualidade na interface:

| # | Arquivo de Evidência (`Feedbacks/`) | Defeito / Problema Observado na Tela | Módulo / Arquivo Afetado | Situação em 16/11 (pré-`3ecb59c`) |
|:-:|:---|---|---|:---:|
| 1 | `aceitar proposta bloqueando o chat.png` | Ao aceitar proposta (`[ACEITO]`), o chat de *Gran Turismo 2* exibia bloqueio `"O CHAT ESTÁ EM MODO SOMENTE LEITURA"`, impedindo comprador e vendedor de combinar pagamento/envio. | `NegotiationDesk.jsx` | 🔴 Aberto (corrigido posteriormente em `3ecb59c`) |
| 2 | `chat sumindo ao aceitar a proposta.png` | Fluxo de negociação (`[PENDENTE]` em *Gran Turismo 2*) onde a sala/chat sumia ou se perdia após aceite ou encerramento/remoção do anúncio. | `NegotiationDesk.jsx`, `server/resources.js` | 🔴 Aberto (corrigido posteriormente em `3ecb59c`) |
| 3 | `ausência de autocomplete nos campos de seleção, prejudicando a experiência do usuário..png` | Campo de seleção de jogo em `DropAsset.jsx` usava `<select>` nativo extenso sem busca/autocompletar, dificultando localização entre dezenas de títulos. | `DropAsset.jsx` | 🔴 Aberto (substituído por `GameCombobox.jsx` em `3ecb59c`) |
| 4 | `baixa visibilidade do benchmark de preço na tela de informações do produto.png` | Em `ProductDetails.jsx` (*Crash Bandicoot*), o bloco `// BENCHMARK DE PREÇO` aparecia posicionado abaixo dos metadados com contraste discreto frente ao preço principal. | `ProductDetails.jsx`, `PriceBenchmark.jsx` | 🟡 Aberto para melhoria visual |
| 5 | `Campo numérico com formatação inconsistente.jpeg` | Campos de `Faixa de preço (R$)` exibiam setas `<input type="number">` cortando o texto `"Sem limite"` e sem padronização BRL. | `MarketFeed.jsx` | 🟢 Mitigado em `c0ccdc3` com `PriceInput.jsx` *(sem print pós-fix no repo)* |
| 6 | `erros do campo só aparecem no console.jpeg` | Na tela `CRIAR_OPERADOR >>`, erros de validação Zod (ex.: senha mínima) iam apenas para o DevTools console (`Uncaught ZodError`), enquanto a tela mostrava `NetworkError`. | `AuthLogin.jsx` / `Cadastrar.jsx` | 🟢 Mitigado após `react-hook-form` + `FieldError.jsx` *(sem print pós-fix no repo)* |
| 7 | `label do preço pequena.png` | Inspetor DevTools apontou rótulo pequeno (`text-[11px]`) no campo `[03] PREÇO SOLICITADO (R$)` (`asset-price`), dificultando leitura em `DropAsset.jsx`. | `DropAsset.jsx` | 🔴 Aberto em 16/11 (label alterado para `text-sm font-bold` apenas em `3ecb59c` em 25/11) |
| 8 | `Preço desproporcionalmente pequeno em relação ao restante da página.jpeg` | Segundo registro no DevTools evidenciando desproporção visual do campo `asset-price` frente aos botões e cabeçalho. | `DropAsset.jsx`, `PriceInput.jsx` | 🟢 Mitigado no input em `c0ccdc3` (`font-pixel text-2xl`; label corrigida em `3ecb59c`) |
| 9 | `layout apenas considerando mobile.jpeg` | Em viewport desktop de `DropAsset.jsx`, a barra superior (`INÍCIO`..`PERFIL`) sofria corte lateral (`PERFI`) e o formulário ficava espremido em coluna única. | `DesktopNav.jsx`, `DropAsset.jsx` | 🟡 Parcial em 16/11 (`DesktopNav.jsx` criado; layout 2 colunas desktop concluído apenas em `3ecb59c` em 25/11) |
| 10 | `Mensagem de erro aparece ao fundo, mas está ilegível.jpeg` | No modal `NOVA CONTRAPROPOSTA` (`R$ 4` sobre `R$ 40`), o alerta vermelho de erro renderizava atrás do overlay escuro do modal, ficando ilegível. | `NegotiationDesk.jsx` | 🔴 Aberto em 16/11 (corrigido com erro dentro do modal em `3ecb59c`) |

### 2.3 Solicitações de Mudança Formais (`09_Registro_de_Mudancas_CR.md`)

| ID | Item / Alteração Solicitada | Motivo | Impacto (Prazo / Custo / EAP) | Submissão ao Patrocinador / Situação |
|:---:|---|---|---|---|
| **CR-01..03** | Incorporação dos itens Pós-MVP antecipados no M1 (`RF08` Chat, `RF09` Reputação, `RF10` Tickets) | Já haviam sido prototipados e integrados pela PSW; remoção geraria retrabalho maior que a manutenção. | Esforço absorvido dentro do bloco M1 (`350h`) e ajustes finais pós-M2 (`3ecb59c`). | Registrados no M1; regularizados após conclusão do fluxo principal (S15). |
| **CR-04** | Inclusão de **Área Administrativa (`/admin/*`)**, **Reembolsos PIX (`refunds`)** e **Auditoria (`/admin/audit`)** | Indispensável para moderação de denúncias, tickets, catálogo e confirmação manual de pagamentos/estornos PIX sem duplicidade. | **`+14,0h`** técnicas da PSW entre `03/11` e `30/11` (Matheus `8h` + Bernardo `3h` + Luciano `3h`), dentro do BAC (`490h` + reserva). | Submetida para homologação formal do Patrocinador no encerramento. |
| **CR-05** | Reprogramação da entrega do **Marco 2** de `02/11/2026` para `16/11/2026` (+14 dias) e encerramento em `01/12/2026` | Recuperação de `ISS-01` a `ISS-06`, construção da API Express e migração para PostgreSQL dentro da janela até `07/12/2026`. | `+2 semanas` no corte de M2; sem aumento do BAC (`R$ 24.500,00`). | 🟢 Aprovada em `DEC-02` e aplicada em SR2–SR4. |
| **CR-06** | **Reconciliação da EAP (`395h → 490h`), Regra Única de EV (`0/100`) e Série Oficial Única de Horas (`493,5h`)** | Eliminar divergência histórica (`204h`, `171,5h`, `367,5h`, `179,5h`) e unificar `PV = AC = 350,0h` até AV1 + horas reais pós-AV1. | Alinha `BAC = R$ 24.500,00` (490h) e `AC` acumulado até `16/11` em `481,5h` (`R$ 24.075,00`). | 🟢 Aplicada em toda a documentação em revisão de 08/12/2026. |

---

## 3. Análise de Valor Agregado (EVA) — Regra `0/100` por Pacote (Corte 16/11/2026)

Em `16/11/2026`, aplicam-se rigorosamente a **regra `0/100`** sobre os 34 pacotes do `05_Dicionario_da_EAP.md` (`490,0h = R$ 24.500,00`) e o cômputo de **`350,0h` planejadas até a AV1 (`05/10`) + horas reais registradas pós-AV1**:

- **Pacotes concluídos até `16/11` (`355,0h` $\rightarrow$ 100% na regra `0/100`):** Os `312,0h` de M1 + SR2 somados aos `+43,0h` concluídos em S13–S14: `4.4.2` (8h — filtros em `8c18211`), `4.7.2` (10h — `"Minhas compras"` em `c0ccdc3`), `5.1` (15h — 74 casos de teste em `api.test.mjs`, `catalog.test.mjs`, `seguranca.test.mjs`) e `5.3` (10h — validação do fluxo principal executável no PostgreSQL; as correções de defeitos de UI/UX encontradas seguem em pacote específico `5.4`). Total: **`28 pacotes = 355,0h`**.
- **Pacotes ainda abertos em `16/11` (`135,0h` $\rightarrow$ R$ 0,00 na regra `0/100`):** `1.3` (85h — acompanhamento contínuo até SR4), `1.4` (30h — monitoramento contínuo de riscos até encerramento), `5.2` (4h — fechamento responsivo desktop de 2 colunas concluído apenas em `3ecb59c` conforme defeito `#9`), `5.4` (5h — correção dos defeitos de `Feedbacks/`), `5.5` (4h — versão final após `3ecb59c`–`9cf7cc5`) e `5.6` (7h — documentação e encerramento). Total em aberto: **`6 pacotes = 135,0h`**.

| Indicador | Sigla | Valor Apurado (`16/11`) | Memória de Cálculo / Interpretação |
|---|:---:|:---:|---|
| **Orçamento no Término** | $ONT$ ($BAC$) | **R$ 24.500,00** | Soma de todos os 34 pacotes folha da EAP reconciliada (`490,0h × R$ 50,00/h`). |
| **Valor Planejado** | $VP$ ($PV$) | **R$ 24.500,00** | 100% dos pacotes previstos até S14 (`490,0h × R$ 50,00/h`). |
| **Valor Agregado** | $VA$ ($EV$) | **R$ 17.750,00** | Soma pela regra **0/100** dos **28 pacotes concluídos** (`355,0h × R$ 50,00/h`). |
| **Custo Real Acumulado** | $CR$ ($AC$) | **R$ 24.075,00** | `350,0h` (AV1 como planejadas) + `74,5h` (SR2) + `57,0h` (SR3) = **`481,5h` × R$ 50,00/h**. |
| **Variação de Custo** | $VC$ ($CV$) | **-R$ 6.325,00** | $VA - CR = 17.750 - 24.075$ (Pacotes contínuos `1.3` [85h], `1.4` [30h], `5.2` [4h] e `5.4`–`5.6` [16h] pontuam zero até o fechamento final). |
| **Variação de Prazo** | $VPr$ ($SV$) | **-R$ 6.750,00** | $VA - PV = 17.750 - 24.500$ (Reflete os `135,0h` dos 6 pacotes ainda abertos em `16/11`). |
| **Índice de Custo** | $IDC$ ($CPI$) | **0,74** | $VA / CR = 17.750 / 24.075$ (`0,7373`). |
| **Índice de Prazo** | $IDP$ ($SPI$) | **0,72** | $VA / VP = 17.750 / 24.500$ (`0,7245`). |
| **Estimativa p/ Término (Típica)** | $EPT_{\text{típ}}$ | **R$ 9.155,28** | Premissa de continuidade ($IDC = 0,737279$): $(24.500 - 17.750) / 0,737279$. |
| **Estimativa no Término (Típica)** | $ENT_{\text{típ}}$ | **R$ 33.230,28** | $CR + EPT_{\text{típ}} = 24.075 + 9.155,28$. |
| **Estimativa p/ Término (Atípica)** | $EPT_{\text{atíp}}$ | **R$ 6.750,00** | Saldo dos 6 pacotes restantes a custo planejado (`135,0h × R$ 50,00/h`). |
| **Estimativa no Término (Atípica)** | $ENT_{\text{atíp}}$ | **R$ 30.825,00** | $CR + (ONT - VA) = 24.075 + 6.750$. |

---

## 4. Apontamento de Horas Reais no Período S13–S14 e Reconciliação Contábil (`CR-06`)

> [!IMPORTANT]
> **Reconciliação de Apontamento (Qual número substitui qual — `CR-06`):**  
> - **Antes desta reconciliação**, os relatórios apresentavam quatro totais incompatíveis: `204,0h` no SR1 antigo, `367,5h` no SR3 antigo, `171,5h`/`179,5h` sem horas até AV1 e `395,0h` no Dicionário antigo contra `490,0h` no Plano.  
> - **Números oficiais vigentes em toda a pasta `[GERÊNCIA DE TI]/`:**  
>   1. **Baseline da EAP ($ONT$ / $BAC$):** **`490,0h` = R$ 24.500,00** (`05_Dicionario_da_EAP.md`);  
>   2. **Até a AV1 (`05/10/2026`):** **`350,0h` = R$ 17.500,00** (regra: horas até a AV1 entram como planejadas = `50,0h/membro`);  
>   3. **Acumulado até `16/11` (SR3):** **`481,5h` = R$ 24.075,00** (`350,0h` AV1 + `74,5h` SR2 + `57,0h` SR3), substituindo oficialmente `367,5h`, `171,5h` e `167,5h`.  
>   4. **GPTI síncrono:** `20,0h/integrante` no semestre (`9h` dentro das `50h` da AV1 + `7h` SR2 + `3h` SR3 + `1h` SR4).

| Integrante | Papel | Atividades no Período S13–S14 (`03/11` a `16/11`) | Horas S13–S14 | Acumulado (`AV1 + SR2 + SR3`) | Custo Acumulado |
|---|---|---|:---:|:---:|:---:|
| **Matheus Dinis Francellino** | PSW | Admin (`8h`), Segurança/Testes (`6h`), DesktopNav (`4h`), Filtros (`3h`), Toasts (`2h`), Concorrência (`4h`), Endereço (`3h`), BRL (`2h`), Minhas compras (`2h`) | **34,0h** | 113,0h (`50+29+34`) | R$ 5.650,00 |
| **Bernardo Dias Borio** | PSW | `server/catalog.js`, `catalog.test.mjs`, `AdminGames.jsx` (`6166ec8`) | **3,0h** | 61,5h (`50+8,5+3`) | R$ 3.075,00 |
| **Luciano Cunha Damaso Mello** | PSW | Modelagem relacional (`03/11`, 2h), PostgreSQL (`6bd70e6`, 5h) e `.env.example` (`ef91041`, 1h) | **8,0h** | 67,0h (`50+9+8`) | R$ 3.350,00 |
| **Gustavo Andrade de Souza** | GPTI | Reunião síncrona de apuração/fechamento M2 (`16/11`, 3h) | **3,0h** | 60,0h (`50+7+3`) | R$ 3.000,00 |
| **Letícia Mendonça dos Santos** | GPTI | Reunião síncrona (`16/11`, 3h), conferência EAP e redistribuição M2 | **3,0h** | 60,0h (`50+7+3`) | R$ 3.000,00 |
| **Maria Clara Mousinho de Salles** | GPTI | Reunião síncrona (`16/11`, 3h) e levantamento de defeitos (`Feedbacks/`) | **3,0h** | 60,0h (`50+7+3`) | R$ 3.000,00 |
| **Rafael Barrionuevo de Souza** | GPTI | Reunião síncrona (`16/11`, 3h) e conferência de riscos/testes | **3,0h** | 60,0h (`50+7+3`) | R$ 3.000,00 |
| **Subtotal S13–S14** | **7 membros** | `45,0h` PSW + `12,0h` GPTI | **57,0h** | — | R$ 2.850,00 (período) |
| **TOTAL ACUMULADO (`16/11`)** | **7 membros** | **`350,0h` AV1 + `74,5h` SR2 + `57,0h` SR3** | — | **481,5h** | **R$ 24.075,00** |

---

## 5. Matriz de Rastreabilidade (EAP × Requisitos × Evidência no Código `c0ccdc3`)

| Requisito | Entregas EAP | Situação em 16/11 | Evidência Técnica no Código (`c0ccdc3` e ciclos anteriores) |
|:---:|:---:|:---:|---|
| **RF01** | 4.1 | 🟢 **Concluído** | `POST /usuarios` com hash `bcryptjs` e endereço (`IBGE/ViaCEP/Nominatim`); `POST /login` com JWT e troca de senha (`server/auth.js`). |
| **RF02** | 4.2 / 4.3 | 🟢 **Concluído** | `server/catalog.js` (22+ títulos), `DropAsset.jsx` assistido e `OwnerActions.jsx` com bloqueio em item reservado. |
| **RF03** | 4.4.1 / 4.4.2 | 🟢 **Concluído** | Busca com tolerância a digitação (Sørensen-Dice), filtros por plataforma/preço/condição (`8c18211`) e alertas de preço (`server/alerts.js`). |
| **RF04** | 4.4.3 | 🟢 **Concluído** | `ProductDetails.jsx` com fotos, metadados de conservação, bloqueio de autocompra e referência externa. |
| **RF05** | 4.5 | 🟢 **Concluído** | CheapShark + AwesomeAPI (`USD→BRL`) com cache de 24h em `PriceBenchmark.jsx` (`9465dc2`). |
| **RF06** | 4.6 | 🟢 **Concluído** | `NegotiationDesk.jsx` com bloqueio de autoaceite e proteção contra condição de corrida no PostgreSQL (`c0ccdc3`). |
| **RF07** | 4.7 | 🟢 **Concluído** | `CartContext.jsx`, `Checkout.jsx` com PIX simulado, entidade `orders` e aba `"Minhas compras"` em `OperativeProfile.jsx` (`c0ccdc3`). |
| **RF08–RF10** | CR-01..03 | 🟢 **Regularizado** | Chat (`NegotiationDesk.jsx`), reputação/reviews (`OperativeProfile.jsx`) e tickets (`SupportTicket.jsx`) mantidos pós-MVP (`09_Registro_de_Mudancas_CR.md`). |
| **CR-04** | Adm. / Audit | 🟢 **Concluído** *(auditoria final em S15)* | Rotas `/admin/*`, moderação (`AdminReports.jsx`, `AdminTickets.jsx`), catálogo admin (`AdminGames.jsx`) e reembolsos. |
| **RNF01–06** | 3 / 5 | 🟡 **Concluído c/ ressalva de UI (`5.2`/`5.4`)** | PostgreSQL (`6bd70e6`), `bcryptjs`, Helmet/CSP, rate limit (`server/rateLimit.js`), `DesktopNav.jsx` e 74 casos em `server/tests/` (layout desktop 2 colunas e defeitos de `Feedbacks/` concluídos pós-M2 em `3ecb59c`). |

---

## 6. Gerenciamento das Partes Interessadas (Engajamento até 16/11 e Ações Corretivas)

Critério adotado para evidência no repositório: participação verificável por commits substanciais na branch `main` ou atas/documentos versionados. **Integrante sem commit próprio na `main` até `16/11/2026` é classificado como neutro/sem evidência de commit no repositório naquela data.**

| Pessoa / Papel | Engajamento Planejado | Engajamento Atual em `16/11/2026` | Evidência Verificável na `main` até `16/11` | Ação Executada e Prova Posterior de Cumprimento |
|---|---|---|---|---|
| **Matheus Dinis Francellino** (PSW) | Apoiador / Engajado | 🟢 **Apoiador** | Commits contínuos (`f814d52`, `5509a36`, `dacbc42`..`c0ccdc3` em `11/11`) | Corrigiu defeitos de `Feedbacks/` e layout 2 colunas em `3ecb59c` (`25/11`) e README (`9447569`, `01/12`). |
| **Luciano Cunha Damaso Mello** (PSW) | Apoiador / Engajado | 🟢 **Apoiador** | Commits `df073d1` (20/09), `d43fc9c` (31/10), `fc8d1a9` (02/11), `6bd70e6` e `ef91041` (10/11) | Concluiu PIX admin/auditoria (`c9ef151`, `d97ad86`, `9cf7cc5` em `01/12`). |
| **Bernardo Dias Borio** (PSW) | Apoiador / Engajado | 🟢 **Apoiador** | Ausente em commits no M1; regularizou participação em SR2/SR3 (`9465dc2` em `31/10`, `6166ec8` em `06/11`) | Acompanhado pós-M2 para correções finais (**Prova:** `f27dc89` em `24/11` e `bd0f63d` em `27/11`). |
| **Gustavo Andrade de Souza** (GP / GPTI — *usuário Git: `semdoce`*) | Apoiador / Líder | 🟢 **Apoiador** | Commits de conteúdo documental `d9b9bb6` e `ef7bd58` (`13/10`) e `bfe79df` (`27/10`) sob usuário `semdoce` | Conduziu fechamento final e reconciliação `CR-06` (**Prova:** `9d79935` em `01/12` e `cdd0eda` em `02/12`). |
| **Letícia Mendonça dos Santos** (GPTI) | Apoiador / Engajado | 🟡 **Neutro no repo (Sem commit até `16/11`)** | Presente nas calls (`04/10`, `27/10`, `16/11`), porém zero commits próprios na `main` até `16/11/2026` | **Ação em `16/11`:** atribuída atualização de Artefato 07 + SR2 até `22/11`. **Prova:** commit `cad23dd` em `21/11/2026`. |
| **Maria Clara Mousinho de Salles** (GPTI) | Apoiador / Engajado | 🟡 **Neutro no repo (Sem commit até `16/11`)** | Presente nas calls (`04/10`, `27/10`, `16/11`), porém zero commits próprios na `main` até `16/11/2026` | **Ação em `16/11`:** atribuída verificação visual (`Feedbacks/`) + SR3 até `22/11`. **Prova:** commits `12aef3f` e `8d08241` em `22/11/2026`. |
| **Rafael Barrionuevo de Souza** (GPTI) | Apoiador / Engajado | 🟡 **Neutro no repo (Sem commit até `16/11`)** | Presente nas calls (`04/10`, `27/10`, `16/11`), porém zero commits próprios na `main` até `16/11/2026` | **Ação em `16/11`:** atribuída atualização do Relatório M1 + SR1 até `22/11`. **Prova:** commit `26ff4b3` em `21/11/2026`. |
| **Prof. Diogo Mendonça** (Patrocinador) | Apoiador / Decisor | 🟡 **Sem resposta arquivada no repo** | Devolutiva da AV1 recebida e tratada (`bfe79df`); **sem print/e-mail formal de resposta** no repositório para decisões de SR1/SR2 | **Lacuna mantida:** sem anexo/print de resposta do patrocinador arquivado no repositório. |

---

## 7. Gerenciamento das Comunicações (Eventos e Lacunas de Comprovação)

Em conformidade com o Plano de Comunicações (`03_Plano_do_Projeto.md`, Seção 3.9), registram-se abaixo **exclusivamente** os eventos reais ocorridos, distinguindo o que possui prova arquivada do que ainda carece de evidência externa no repositório:

| Data | O que foi Comunicado / Evento | Emissor $\rightarrow$ Destinatário | Meio Utilizado | Situação da Prova Documental |
|:---:|---|---|---|:---|
| `04/10/2026` | Maratona Business Case (Overleaf) e roteiro do Marco 1 | Equipe GPTI (interna) | Discord / Overleaf | 🟢 **Documentado:** `atas/2026-10-04.md` *(ata formalizada na revisão de encerramento)*. |
| `13/10/2026` | Publicação inicial dos artefatos de gerenciamento | Gustavo (`semdoce`) $\rightarrow$ Equipe / Repositório | GitHub (`main`) | 🟢 **Comprovado no Git:** commits `d9b9bb6` e `ef7bd58`. |
| `27/10/2026` | Análise da devolutiva AV1 e reestruturação dos 6 artefatos pós-AV1 + prioridades `ISS-01..06` | GPTI $\rightarrow$ PSW / Patrocinador | Discord / WhatsApp / GitHub | 🟢 **Comprovado no Git + Ata:** commit `bfe79df` + `atas/2026-10-27.md`. |
| `02/11/2026` | Consolidação técnica da transição (`fc8d1a9`) e reprogramação M2 (`CR-05`) | PSW $\leftrightarrow$ GPTI | WhatsApp / Call / GitHub | 🟡 **Parcial:** comprovado por commits `0c659df`..`fc8d1a9` e `Status_Report_02.md`; não há print de WhatsApp arquivado. |
| `16/11/2026` | Reunião síncrona (20h00–22h30) de apuração de horas nominais e divisão das entregas finais | GPTI $\leftrightarrow$ PSW (7 membros) | Discord + GitHub posterior | 🟢 **Documentado + Prova posterior:** `atas/2026-11-16.md` *(formalizada na consolidação final)* + commits `26ff4b3`, `cad23dd`, `12aef3f`, `8d08241` em `21–22/11`. |
| `AV1 / M1 / SR2` | Envio de Reports e solicitações de decisão (`DEC-01`, `DEC-02`) ao Patrocinador | GPTI $\rightarrow$ Prof. Diogo Mendonça | Teams / E-mail | 🔴 **Sem comprovante externo arquivado:** não constam prints ou e-mails salvos no repositório com data de envio ou resposta assinada. |

---

## 8. Gerenciamento e Situação Atualizada dos Riscos (S13–S14)

Acompanhamento completo dos **8 riscos planejados** (`03_Plano_do_Projeto.md`, Seção 3.8) e dos **3 riscos novos** identificados na execução, avaliados no pretérito quanto à resposta executada e eficácia:

| Risco (Seção 3.8 / Novo) | Resp. | Situação em `16/11` | Resposta Executada e Eficácia Observada |
|---|---|:---:|---|
| **Dependência de fontes externas** *(Ameaça — Alta)* | Bernardo | 🟢 **Ocorreu e foi mitigado** | Em M1, o benchmark inexistia (`ISS-05`). Foi implementada consulta server-side CheapShark + AwesomeAPI com **cache de 24h** (`9465dc2`) e catálogo estruturado `server/catalog.js` (`6166ec8`). Planejado reforço de cache de falha (`#31`) para pós-M2. **Eficácia alta.** |
| **Informações incorretas** *(Ameaça — Alta)* | Maria Clara | 🟢 **Ocorreu e foi mitigado** | Em M1, campo livre permitia anúncios sem padrão (`"Estatistica games"`). Criaram-se catálogo oficial (`games`), seleção guiada em `DropAsset.jsx`, Zod e moderação de denúncias (`AdminReports.jsx`). **Eficácia alta.** |
| **Baixa adesão** *(Ameaça — Média)* | Letícia | 🟡 **Não aplicável a prod.** | Cadastrados 22 jogos base e anúncios/usuários semente; sem abertura pública em produção durante o período acadêmico. |
| **Fraudes e conflitos** *(Ameaça — Média)* | Rafael | 🟢 **Ocorreu e foi mitigado** | Em M1 era possível auto-aceite (`OFF-MUSSLE5D`). Foram implementadas travas server-side, reserva/concorrência em PostgreSQL, denúncias e moderação administrativa (`c0ccdc3`). **Eficácia alta.** |
| **Crescimento do escopo** *(Ameaça — Alta)* | Gustavo | 🔴 **Ocorreu (formalizado via CR)** | Chat (`RF08`), reputação (`RF09`), tickets (`RF10`), área admin e reembolsos (`CR-04`) entraram fora da EAP original. A resposta preventiva falhou no M1 e a contingência "cortar RF08–RF10" **não foi acionada** porque os módulos já estavam integrados e decidiu-se incorporá-los via `CR-01..04` (`atas/2026-11-16.md`). **Eficácia parcial** (atrasou M1/M2). |
| **Segurança e privacidade** *(Ameaça — Média)* | Matheus | 🟢 **Ocorreu e foi mitigado** | Senhas em texto plano no M1 foram substituídas por `bcryptjs`, JWT, Helmet/CSP, rate limiting, troca de senha com revogação de tokens e 16 testes em `seguranca.test.mjs` (`8c18211`). **Eficácia alta.** |
| **Atraso por curva de aprendizado** *(Ameaça — Média)* | Luciano | 🟢 **Ocorreu e foi mitigado** | Atraso inicial (`SPI = 0,61`) foi revertido com pair programming (`28–31/10`), concentração na migração PostgreSQL (`6bd70e6`) e alinhamento direto no WhatsApp, restando apenas reprogramação de 14 dias (`CR-05`). **Eficácia alta.** |
| **Adoção por comunidades** *(Oportunidade — Alta)* | Letícia | ⚪ **Não explorada** | Equipe priorizou estabilização técnica e fechamento acadêmico antes de divulgação externa. |
| **Risco Novo 1: Rastreamento de `.env` no Git** | Matheus / Luciano | 🟢 **Ocorreu e foi resolvido** | Arquivo de ambiente versionado até `10/11` foi removido e substituído por `.env.example` no commit `ef91041`. **Eficácia total.** |
| **Risco Novo 2: Condições de corrida / duplo clique** | Matheus | 🟢 **Ocorreu e foi resolvido** | Índices únicos e travas condicionais adicionados no PostgreSQL (`c0ccdc3`) para impedir duplicidade de avaliações, denúncias e aceites. **Eficácia alta.** |
| **Risco Novo 3: Defeitos visuais e de fluxo pós-entrega (`Feedbacks/`)** | Matheus / Bernardo | 🟡 **Em tratamento até `01/12`** | 10 capturas levantadas na auditoria de `Feedbacks/` (como bloqueio/sumiço de chat, label pequena e layout 1 coluna desktop); correções concluídas em `3ecb59c` (`25/11`) e `bd0f63d` (`27/11`). |

### 8.1 Balanço da Reserva de Contingência até `16/11/2026`
- **Reserva de Contingência prevista no TAP (`02`, Seção 2.10):** **`48,0 horas = R$ 2.400,00`** (separada do $ONT$ de `R$ 24.500,00`).
- **Consumo observado até `16/11`:** Com `481,5h` acumuladas contra o teto de `490,0h` do $ONT$, todo o esforço adicional dos ciclos SR2 e SR3 ainda cabia dentro da baseline orçamentária original (**`0,0h` sacadas da reserva até `16/11`**; saldo disponível de `8,5h` no $ONT$ + `48,0h` intactas da reserva antes das `12,0h` finais do SR4).

---

## 9. Próximos Passos para o Fechamento (`Status_Report_04.md`)

| Ação | Responsável | Prazo |
|---|---|---|
| Corrigir os defeitos de UI/chat/modal/label/layout apontados em `Feedbacks/` (`3ecb59c`) e validar índice único / lookup / rate limit (`bd0f63d`) + PIX/auditoria (`c9ef151`–`9cf7cc5`) | Matheus Dinis, Bernardo Borio, Luciano Damaso | 30/11/2026 |
| Realizar call final (`atas/2026-11-30.md`), emitir `Status_Report_04.md` e consolidar `08_Relatorio_de_Encerramento_do_Projeto.md` | Gustavo Andrade / Equipe GPTI | 01/12/2026 |
| Arquivar eventuais prints de execução verde do `npm test` (com Postgres local configurado), re-capturas pós-`3ecb59c` e comprovantes de envio/aceite do Patrocinador caso obtidos | Gustavo Andrade de Souza | 08/12/2026 |
