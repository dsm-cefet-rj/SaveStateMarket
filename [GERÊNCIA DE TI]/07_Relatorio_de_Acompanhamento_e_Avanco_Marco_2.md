# CENTRO FEDERAL DE EDUCAÇÃO TECNOLÓGICA CELSO SUCKOW DA FONSECA -- CEFET/RJ

Curso de Graduação

## GERÊNCIA DE PROJETOS DE TI

### SAVESTATE MARKET
Artefato 07: Relatório de Acompanhamento de Avanço e Verificação de Escopo — Transição (02/11) e Marco 2 (16/11)

---

**Grupo:** Grupo 3 (Grupo D)

**Integrantes de Desenvolvimento (PSW):**
- Bernardo Dias Borio  
- Luciano Cunha Damaso Mello  
- Matheus Dinis Francellino  

**Gerente de Projeto:** Gustavo Andrade de Souza

**Equipe de Gerenciamento (GPTI):**
- Gustavo Andrade de Souza  
- Letícia Mendonça dos Santos  
- Maria Clara Mousinho de Salles  
- Rafael Barrionuevo de Souza  

**Professor / Patrocinador:** Diogo Silveira Mendonça  

**Datas de Corte Auditadas:**  
- **Corte Intermediário (Status Report 2):** `02/11/2026` — Commit na `main`: `fc8d1a9`  
- **Corte do Marco 2 (Status Report 3):** `16/11/2026` — Commit na `main`: `c0ccdc3` *(integrado em 11/11/2026)*  
**Período Coberto:** 06/10/2026 a 16/11/2026 *(com consolidação posterior até 01/12/2026 em `Status_Report_04.md`)*  
**Base de Confronto:** Plano do Projeto (`03`), EAP (`04`), Dicionário da EAP (`05` — reconciliado em `490h` via `CR-06`), Relatório do Marco 1 (`06`) e Registro de Mudanças (`09`)

Rio de Janeiro -- RJ  
2026

---

# Relatório de Acompanhamento de Avanço e Verificação de Escopo — Marco 2 (M2)

## 1. Finalidade do Relatório e Regras de Apuração (EVA 0/100)

Este artefato consolida o **acompanhamento físico, de prazos, de esforço e de escopo** da fase pós-Marco 1 em dois pontos de corte formais: **02/11/2026** (base do `Status_Report_02.md`) e **16/11/2026** (base do `Status_Report_03.md`), encerrando as pendências da AV1 e auditando a entrega do Marco 2.

> [!NOTE]
> **Relatórios de Situação Vinculados:**
> - `Status_Report_02.md`: Corte de `02/11/2026` (commit `fc8d1a9`, Semanas S11–S12);
> - `Status_Report_03.md`: Corte de `16/11/2026` (commit `c0ccdc3`, Semanas S13–S14);
> - `Status_Report_04.md`: Atualização pós-entrega até `01/12/2026` (commits `3ecb59c`, `bd0f63d`, `c9ef151`, `d97ad86`, `9cf7cc5`, `9447569`);
> - `08_Relatorio_de_Encerramento_do_Projeto.md`: Encerramento formal do projeto.

### Regras Metodológicas Únicas (`CR-06`)
1. **Regra de Crédito de Valor Agregado (`0/100`):** Cada pacote folha da EAP (`05_Dicionario_da_EAP.md`, soma total = `490,0h` = `BAC` de `R$ 24.500,00`) só credita `horas planejadas × R$ 50,00` ao `EV` quando cumpre **100% do seu critério observável** na data de corte. Pacotes "Em andamento" ou "Pendentes" recebem **R$ 0,00**.
2. **Horas até a AV1 na Linha de Base (`PV = AC` em M1):** Conforme diretriz da disciplina, as horas até a AV1 (`350,0h = R$ 17.500,00`, S1–S10) entram integralmente como planejadas na série acumulada de `PV` e `AC`.
3. **Série Oficial Única de Horas (`AC` pós-AV1 + AV1):** Sobre os `350,0h` da AV1, somam-se estritamente as horas nominais pós-M1 (`74,5h` em SR2 + `57,0h` em SR3 + `12,0h` em SR4 = **`493,5h` totais / `R$ 24.675,00`** no encerramento).

---

## 2. Síntese dos Cortes Auditados (02/11 vs. 16/11)

- **No corte de 02/11/2026 (`fc8d1a9` — Status Report 2):** Semáforo **AMARELO**. Foram sanadas 4 questões integrais da AV1 (`ISS-01`, `ISS-02`, `ISS-03`, `ISS-05`) e iniciada a cobrança/registro de pedidos (`ISS-06` / `4.7.1`), além do início da API própria em Express com JWT/bcrypt e 13 testes em `api.test.mjs`. Permaneceram em aberto os filtros de preço/condição (`ISS-04` / `4.4.2`), a visão de acompanhamento do comprador (`4.7.2`), a migração PostgreSQL, a suíte completa de testes (`5.1`–`5.5`) e os pacotes contínuos (`1.3`, `1.4`, `5.6`).
- **No corte de 16/11/2026 (`c0ccdc3` — Status Report 3 / M2):** Semáforo **AMARELO (Entrega Técnica Principal Concluída com Defeitos de UI e Documentação Final Pendentes)** — alinhado integralmente ao `Status_Report_03.md`. Concluíram-se os filtros de preço/condição (`ISS-04`), a aba `"Minhas compras"` (`4.7.2`), a migração PostgreSQL (`6bd70e6`), a camada administrativa (`CR-04`), os 74 casos de teste em 3 suítes (`5.1`) e a validação executável do fluxo principal do MVP (`5.3`). Permaneceram abertos até `01/12/2026` o fechamento responsivo em 2 colunas desktop (`5.2`, defeito #9 concluído em `3ecb59c`), a correção dos defeitos catalogados em `Feedbacks/` (`5.4`), o congelamento da versão final (`5.5`), o fechamento documental (`5.6`) e os pacotes contínuos (`1.3`, `1.4`).

---

## 3. Acompanhamento Pacote por Pacote (Prazo, Escopo, Restante e EV 0/100)

A tabela abaixo confronta todos os **34 pacotes folha da EAP** (`490,0h` totais), indicando responsável, datas planejadas vs. reais, horas restantes em `16/11`, motivo dos desvios e o `EV` apurado pela **regra 0/100** em `02/11` e `16/11`:

| Cód. | Pacote | Responsável | PV (h) | Plan. (Início–Fim) | Real / Prev. (Início–Fim) | Status 02/11 (`fc8d1a9`) | Status 16/11 (`c0ccdc3`) | Rest. (16/11) | Motivo do Atraso / Desvio | EV 02/11 (0/100) | EV 16/11 (0/100) |
|---|---|---|---:|---|---|---|---:|---:|---|---:|---:|
| **1.1** | Termo de Abertura | Maria Clara | 20h | 01/08–15/08 | 01/08–20/08 | 🟢 Concluído | 🟢 Concluído | 0h | Ajuste fino de alinhamento inicial | R$ 1.000 | R$ 1.000 |
| **1.2** | Plano do Projeto | Gustavo | 25h | 16/08–29/08 | 16/08–05/09 | 🟢 Concluído | 🟢 Concluído | 0h | Alinhamento com EAP e riscos | R$ 1.250 | R$ 1.250 |
| **1.3** | Acompanhamento do Projeto | Letícia | 85h | 30/08–02/11 | 30/08–01/12 | 🟡 Em and. | 🟡 Em and. | 4h | Contínuo até SR4/Encerramento (`CR-05`) | R$ 0 | R$ 0 |
| **1.4** | Gerenciamento de Riscos | Rafael | 30h | 01/08–02/11 | 01/08–01/12 | 🟡 Em and. | 🟡 Em and. | 1h | Monitoramento contínuo até fechamento | R$ 0 | R$ 0 |
| **2.1** | Levantamento de Requisitos | Letícia | 10h | 16/08–22/08 | 16/08–25/08 | 🟢 Concluído | 🟢 Concluído | 0h | Sem desvio relevante | R$ 500 | R$ 500 |
| **2.2** | Definição do Escopo | Letícia | 8h | 23/08–29/08 | 23/08–05/09 | 🟢 Concluído | 🟢 Concluído | 0h | Detalhamento de limites MVP/Pós-MVP | R$ 400 | R$ 400 |
| **2.3** | Priorização do MVP | Gustavo | 6h | 25/08–29/08 | 25/08–05/09 | 🟢 Concluído | 🟢 Concluído | 0h | Sem desvio relevante | R$ 300 | R$ 300 |
| **2.4** | Critérios de Sucesso/Aceite | Maria Clara | 6h | 30/08–05/09 | 30/08–05/09 | 🟢 Concluído | 🟢 Concluído | 0h | No prazo | R$ 300 | R$ 300 |
| **3.1** | Arquitetura Inicial / Definitiva | Rafael | 12h | 30/08–12/09 | 30/08–12/09 | 🟢 Concluído | 🟢 Concluído | 0h | M1 entregue no prazo; evolução M2 via Express/PG | R$ 600 | R$ 600 |
| **3.2** | Protótipo da Interface | Matheus | 12h | 30/08–12/09 | 30/08–20/09 | 🟢 Concluído | 🟢 Concluído | 0h | Ajuste de estética CRT no protótipo | R$ 600 | R$ 600 |
| **3.3** | Modelagem dos Dados | Bernardo | 10h | 30/08–12/09 | 13/09–02/11 | 🟢 Concluído | 🟢 Concluído | 0h | Faltavam `games`/`orders` no M1 (`ISS-01`/`06`) | R$ 500 | R$ 500 |
| **3.4** | Fluxo de Navegação | Luciano | 6h | 30/08–12/09 | 30/08–20/09 | 🟢 Concluído | 🟢 Concluído | 0h | Pequeno atraso na integração inicial | R$ 300 | R$ 300 |
| **4.1.1** | Cadastro de Usuário | Matheus | 15h | 13/09–20/09 | 13/09–03/10 | 🟢 Concluído | 🟢 Concluído | 0h | Protótipo M1 entregue; hardened em M2 | R$ 750 | R$ 750 |
| **4.1.2** | Autenticação | Matheus | 15h | 20/09–26/09 | 20/09–03/10 | 🟢 Concluído | 🟢 Concluído | 0h | Protótipo M1; JWT/bcrypt em 02/11 | R$ 750 | R$ 750 |
| **4.2.1** | Estrutura do Catálogo | Luciano | 8h | 13/09–20/09 | 28/10–02/11 | 🟢 Concluído | 🟢 Concluído | 0h | Atraso M1 (`ISS-01`): priorização prévia de `CR-01..03` | R$ 400 | R$ 400 |
| **4.2.2** | Carga Inicial de Dados | Bernardo | 7h | 20/09–26/09 | 28/10–31/10 | 🟢 Concluído | 🟢 Concluído | 0h | Atraso M1 (`ISS-01`): 22 títulos incluídos em `9465dc2` | R$ 350 | R$ 350 |
| **4.3.1** | Cadastro Assistido Anúncio | Luciano | 20h | 27/09–01/10 | 28/10–02/11 | 🟢 Concluído | 🟢 Concluído | 0h | Dependia de 4.2 (`ISS-02`) | R$ 1.000 | R$ 1.000 |
| **4.3.2** | Publicação do Anúncio | Luciano | 15h | 27/09–03/10 | 20/09–03/10 | 🟢 Concluído | 🟢 Concluído | 0h | Concluído no M1 | R$ 750 | R$ 750 |
| **4.3.3** | Gerenciamento de Anúncios | Luciano | 15h | 01/10–05/10 | 28/10–30/10 | 🟢 Concluído | 🟢 Concluído | 0h | Atraso M1 (`ISS-03`): `OwnerActions.jsx` entregue pós-AV1 | R$ 750 | R$ 750 |
| **4.4.1** | Pesquisa Título/Plataforma | Matheus | 12h | 27/09–02/10 | 20/09–03/10 | 🟢 Concluído | 🟢 Concluído | 0h | Concluído no M1 | R$ 600 | R$ 600 |
| **4.4.2** | Filtros de Busca | Matheus | 8h | 02/10–05/10 | 03/11–07/11 | 🟡 Em and. | 🟢 Concluído | 0h | Em `02/11` (`fc8d1a9`) faltavam preço e condição (`ISS-04`), entregues em `8c18211` | R$ 0 | R$ 400 |
| **4.4.3** | Visualização Detalhada | Matheus | 10h | 02/10–05/10 | 20/09–03/10 | 🟢 Concluído | 🟢 Concluído | 0h | Concluído no M1 | R$ 500 | R$ 500 |
| **4.5.1** | Integração Fonte Externa | Bernardo | 15h | 06/10–12/10 | 29/10–31/10 | 🟢 Concluído | 🟢 Concluído | 0h | Atraso pós-M1 (`ISS-05`): CheapShark + AwesomeAPI em `9465dc2` | R$ 750 | R$ 750 |
| **4.5.2** | Apresentação de Preço | Bernardo | 10h | 12/10–17/10 | 30/10–31/10 | 🟢 Concluído | 🟢 Concluído | 0h | Entregue em `PriceBenchmark.jsx` (`9465dc2`) | R$ 500 | R$ 500 |
| **4.6.1** | Envio/Recebimento Oferta | Luciano | 25h | 11/10–17/10 | 20/09–03/10 | 🟢 Concluído | 🟢 Concluído | 0h | Antecipado no M1 | R$ 1.250 | R$ 1.250 |
| **4.6.2** | Aceite ou Recusa | Luciano | 15h | 17/10–23/10 | 20/09–03/10 | 🟢 Concluído | 🟢 Concluído | 0h | Antecipado no M1 | R$ 750 | R$ 750 |
| **4.7.1** | Registro do Pedido | Luciano | 15h | 18/10–22/10 | 27/10–02/11 | 🟢 Concluído | 🟢 Concluído | 0h | Atraso M1 (`ISS-06`): `/orders` + PIX em `6e7a156`/`5dcf2de` | R$ 750 | R$ 750 |
| **4.7.2** | Acompanhamento Transação | Luciano | 10h | 22/10–26/10 | 31/10–11/11 | 🟡 Em and. | 🟢 Concluído | 0h | Aba `"Minhas compras"` em `OperativeProfile.jsx` só entrou em `c0ccdc3` | R$ 0 | R$ 500 |
| **5.1** | Testes Funcionais | Rafael | 15h | 25/10–30/10 | 02/11–11/11 | 🟡 Em and. | 🟢 Concluído | 0h | Em `02/11` só havia 13 testes em `api.test.mjs`; 3 suítes concluídas até 11/11 (`c0ccdc3`) | R$ 0 | R$ 750 |
| **5.2** | Testes de Responsividade | Matheus | 4h | 25/10–28/10 | 03/11–25/11 | 🔴 Pendente | 🟡 Em and. | 2h | `DesktopNav.jsx` entrou em `8c18211`, mas defeito #9 (`layout apenas considerando mobile.jpeg`) exigiu layout 2 colunas desktop até `3ecb59c` (`25/11`) | R$ 0 | R$ 0 |
| **5.3** | Validação do MVP | Gustavo | 10h | 28/10–30/10 | 11/11–16/11 | 🔴 Pendente | 🟢 Concluído | 0h | Fluxo principal (`RF01–RF07`) executável no PostgreSQL (`6bd70e6`/`c0ccdc3`); correções de UI/UX registradas em `5.4` | R$ 0 | R$ 500 |
| **5.4** | Correção de Falhas | Bernardo | 5h | 28/10–30/10 | 11/11–27/11 | 🔴 Pendente | 🟡 Em and. | 5h | Defeitos de UI/fluxo levantados em `Feedbacks/` corrigidos pós-M2 (`3ecb59c`, `bd0f63d`) | R$ 0 | R$ 0 |
| **5.5** | Versão Final | Luciano | 4h | 28/10–02/11 | 16/11–01/12 | 🔴 Pendente | 🟡 Em and. | 3h | Aguardava correções pós-M2 (`3ecb59c`, `c9ef151`, `d97ad86`, `9447569`) | R$ 0 | R$ 0 |
| **5.6** | Documentação/Encerramento | Maria Clara | 7h | 30/10–02/11 | 16/11–01/12 | 🔴 Pendente | 🟡 Em and. | 4h | Aguardava SR4 e Artefato 08 finais (`CR-05`) | R$ 0 | R$ 0 |
| **TOTAL** | **EAP Reconciliada (`CR-06`)** | **Equipe** | **490h** | — | — | **312h concl.** | **355h concl.** | **19h** | — | **R$ 15.600** | **R$ 17.750** |

### Caminho Crítico e Data Prevista do Marco 2
- **Caminho Crítico até o Marco 2 (`16/11/2026`):** `1.1 → 2.1 → 2.2 → 2.3 → 2.4 → 3.1 → 3.3 → 4.2.1 → 4.2.2 → 4.3.1 → 4.3.2 → 4.3.3 → 4.4.1 → 4.4.2 → 4.6.1 → 4.6.2 → 4.7.1 → 4.7.2 → 5.1 → 5.3` (reprogramado via `CR-05` de `02/11/2026` para **`16/11/2026`**), prosseguindo em `5.4 → 5.5 → 5.6` até o encerramento definitivo em **`01/12/2026`**.

---

## 4. Fechamento das Não-Conformidades da AV1 (Issues Log)

| ID Questão | Pacote Afetado | Situação em 02/11 (`fc8d1a9`) | Situação em 16/11 (`c0ccdc3`) | Evidência Técnica no Código |
|:---:|:---:|:---:|:---:|---|
| **ISS-01** | EAP 4.2 | 🟢 Encerrada | 🟢 Encerrada | Catálogo com 22 títulos (`9465dc2`) e `server/catalog.js` + PostgreSQL (`6166ec8`, `6bd70e6`). |
| **ISS-02** | EAP 4.3.1 | 🟢 Encerrada | 🟢 Encerrada | `DropAsset.jsx` com seleção obrigatória por catálogo (`dacbc42`, `9465dc2`). |
| **ISS-03** | EAP 4.3.3 | 🟢 Encerrada | 🟢 Encerrada | `OwnerActions.jsx` e rotas `PATCH`/`DELETE /products/:id` (`dacbc42`). |
| **ISS-04** | EAP 4.4.2 | 🟡 **Em aberto** *(só busca/plataforma)* | 🟢 **Encerrada** *(em 07/11)* | Filtros combinados por plataforma, faixa de preço e condição física entregues em `8c18211`. |
| **ISS-05** | EAP 4.5 | 🟢 Encerrada | 🟢 Encerrada | CheapShark + AwesomeAPI com cache de 24h em `PriceBenchmark.jsx` (`9465dc2`). |
| **ISS-06** | EAP 4.7 | 🟡 **Parcial** (`4.7.1` OK; `4.7.2` pendente) | 🟢 **Encerrada** *(em 11/11)* | Checkout PIX (`6e7a156`, `5dcf2de`) + aba `"Minhas compras"` em `OperativeProfile.jsx` (`c0ccdc3`). |

---

## 5. Evolução Arquitetural e Tratamento de Segurança (Marco 2)

1. **Eliminação do `json-server` (`6bd70e6`):** Servidor Express 5 próprio + PostgreSQL com pool de conexões e índices únicos.
2. **Autenticação Segura (`5dcf2de`):** Senhas em `bcryptjs` e tokens JWT (validade 1h).
3. **RBAC e Integridade (`8c18211`, `c0ccdc3`):** Validação de titularidade no backend, esquemas Zod em `server/schemas.js` e controle de concorrência em negociações.
4. **Rate Limiting e Testes (`8c18211`, `6166ec8`):** Limitador em `server/rateLimit.js` e 74 casos de teste estáticos organizados em 3 suítes (`api.test.mjs`, `catalog.test.mjs`, `seguranca.test.mjs`).

---

## 6. Base Preparatória e Consolidação da Análise de Valor Agregado (EVA)

A matriz de esforço planejado no **Plano do Projeto (Seção 3.3.1)** estabelece `490,0h` (`BAC = R$ 24.500,00` à taxa-sombra de `R$ 50,00/h`), agora integralmente reconciliadas com os pacotes da EAP (`CR-06`). **As horas planejadas até a AV1 (`350,0h = R$ 17.500,00`) entram integralmente como Valor Planejado (`PV`) e Custo Real (`AC`) iniciais até S10.**

### Mapeamento Padronizado do Valor Planejado (PV) por Marco

| Marco / Status Report | Semanas Cobertas | Data de Corte Oficial | Horas Acumuladas Planejadas | PV Acumulado |
|---|---|---|:---:|:---:|
| **Marco 1 (`Status_Report_01.md`)** | S1 a S10 | **05/10/2026** | 350,0h | R$ 17.500,00 |
| **Status Report 2** | S1 a S12 | **02/11/2026** | 420,0h | R$ 21.000,00 |
| **Marco 2 (`Status_Report_03.md`)** | S1 a S14 | **16/11/2026** *(reprog. `CR-05`)* | 490,0h | R$ 24.500,00 |

### 6.1 Registro de Horas Reais pós-AV1 — Matheus Dinis Francellino (`63,0h` de 06/10 a 16/11)

| Data | Funcionalidade Entregue | Horas (AC) | Pacotes EAP | Período |
|:---:|---|:---:|:---:|:---:|
| 28/10/2026 | Formulários `react-hook-form` + Zod e `OwnerActions` (`dacbc42`) | 5h | 4.1.1, 4.1.2, 4.3.1, 4.3.3 | SR2 |
| 30/10/2026 | Integração TanStack Query, detalhes e negociação (`6868c28`) | 7h | 3.2, 4.4.1, 4.4.3, 4.6.1, 4.6.2 | SR2 |
| 02/11/2026 | Notificações, alertas de preço, exclusão em cascata e toggle CRT (`0c659df`) | 6h | 3.2, 4.4.2, 5.4 | SR2 |
| 02/11/2026 | API Express própria, JWT, bcrypt, Zod, pedidos e PIX (`5dcf2de`) | 10h | 3.1, 4.1.1, 4.1.2, 4.7.1, 5.1 | SR2 |
| 02/11/2026 | Atualização do `README.md` (`063f9f9`) | 1h | 5.6 | SR2 |
| **Subtotal SR2** | — | **29,0h** | — | **R$ 1.450,00** |
| 03/11/2026 | Área do Administrador `/admin/*` (`00b7082` — `CR-04`) | 8h | CR-04 / 5.1 | SR3 |
| 07/11/2026 | Segurança, rate limiting e `seguranca.test.mjs` (`8c18211`) | 6h | 4.1.2, 5.1, 5.4 | SR3 |
| 07/11/2026 | Layout Desktop (`DesktopNav.jsx`) e responsividade (`8c18211`) | 4h | 3.2, 5.2 | SR3 |
| 07/11/2026 | Busca tolerante a digitação e filtros de preço/condição (`8c18211`) | 3h | 4.4.1, 4.4.2 | SR3 |
| 07/11/2026 | Feedback visual (toasts) e ajustes de UI (`8c18211`) | 2h | 3.2, 5.4 | SR3 |
| 11/11/2026 | Concorrência PostgreSQL e testes (`c0ccdc3`) | 4h | 3.3, 5.1, 5.4 | SR3 |
| 11/11/2026 | Endereço integrado IBGE/ViaCEP/OpenStreetMap (`c0ccdc3`) | 3h | 4.1.1, 4.7.1 | SR3 |
| 11/11/2026 | Formatação monetária BRL (`PriceInput.jsx`, `c0ccdc3`) | 2h | 4.3.1, 4.4.2, 4.6.1 | SR3 |
| 11/11/2026 | Aba "Minhas compras" e histórico pós-venda (`c0ccdc3`) | 2h | 4.6.2, 4.7.2 | SR3 |
| **Subtotal SR3** | — | **34,0h** | — | **R$ 1.700,00** |
| **TOTAL pós-AV1 até 16/11** | *(somado a `50,0h` AV1 = `113,0h`; `+3,0h` SR4 = `116,0h`)* | **63,0h** | — | **R$ 3.150,00** |

### 6.2 Registro de Horas Reais pós-AV1 — Bernardo Dias Borio (`11,5h` de 06/10 a 16/11)

| Data | Atividade Realizada | Horas (AC) | Pacotes EAP | Período |
|:---:|---|:---:|:---:|:---:|
| 28/10/2026 | Alinhamento da estrutura do catálogo com Zod | 1,0h | 4.2.1, 4.3.1 | SR2 |
| 29/10/2026 | Pesquisa CheapShark e cálculo cambial | 1,5h | 4.5.1 | SR2 |
| 30/10/2026 | Preparação do catálogo de 22 jogos e benchmark | 3,0h | 4.2.2, 4.5.2 | SR2 |
| 31/10/2026 | `priceReference.js`, `PriceBenchmark.jsx` e 22 jogos (`9465dc2`) | 3,0h | 4.2.2, 4.5.1, 4.5.2 | SR2 |
| **Subtotal SR2** | — | **8,5h** | — | **R$ 425,00** |
| 06/11/2026 | `server/catalog.js`, `catalog.test.mjs`, `AdminGames.jsx` (`6166ec8`) | 3,0h | 4.2.1, CR-04, 5.1 | SR3 |
| **TOTAL pós-AV1 até 16/11** | *(somado a `50,0h` AV1 = `61,5h`; `+2,0h` SR4 = `63,5h`)* | **11,5h** | — | **R$ 575,00** |

### 6.3 Registro de Horas Reais pós-AV1 — Luciano Cunha Damaso Mello (`17,0h` de 06/10 a 16/11)

| Sessão | Data | Atividade e Commits Associados | Horas (AC) | Pacotes EAP | Período |
|:---:|:---:|---|:---:|:---:|:---:|
| 1 | 27/10/2026 | Modelagem do fluxo de pedidos e checkout | 3,0h | 4.6.1, 4.7.1 | SR2 |
| 2 | 31/10/2026 | Compras e pagamentos PIX provisórios (`6e7a156`, `d43fc9c`) | 2,0h | 4.6.2, 4.7.2 | SR2 |
| 3 | 02/11/2026 | Melhoria e validação do endereço de entrega (`6c3b767`, `fc8d1a9`) | 4,0h | 4.1.2, 4.7.1 | SR2 |
| **Subtotal SR2** | — | — | **9,0h** | — | **R$ 450,00** |
| 4 | 03/11/2026 | Modelagem relacional PostgreSQL | 2,0h | 3.1, 3.3 | SR3 |
| 5 | 10/11/2026 | Migração PostgreSQL: pool, schemas, `store.js` (`6bd70e6`) | 5,0h | 3.1, 3.3, 5.1 | SR3 |
| 6 | 10–11/11 | `.env.example` e variáveis seguras (`ef91041`) | 1,0h | 3.1, 5.4 | SR3 |
| **Subtotal SR3** | — | — | **8,0h** | — | **R$ 400,00** |
| **TOTAL pós-AV1 até 16/11** | — | *(somado a `50,0h` AV1 = `67,0h`; `+3,0h` SR4 = `70,0h`)* | **17,0h** | — | **R$ 850,00** |

### 6.4 Registro de Horas Síncronas — Equipe de GPTI (`20,0h/membro = 80,0h` no projeto)

| Sessão / Evidência | Período | Horas/Membro | Total GPTI (4 membros) |
|---|---|:---:|:---:|
| Maratona Business Case Overleaf (`atas/2026-10-04.md`) + alinhamentos M1 *(inclusas no bloco planejado AV1)* | M1 (até 05/10) | 9,0h | **36,0h** *(dentro dos 50h/membro da AV1)* |
| Maratona pós-AV1 (`atas/2026-10-27.md`, `bfe79df`) + acompanhamento transição API | SR2 (06/10–02/11) | 7,0h | **28,0h** (`R$ 1.400,00`) |
| Reunião síncrona de apuração de horas e verificação M2 (`atas/2026-11-16.md`) | SR3 (03/11–16/11) | 3,0h | **12,0h** (`R$ 600,00`) |
| **Subtotal pós-AV1 GPTI até Marco 2 (`06/10`–`16/11`)** | **SR2 + SR3** | **10,0h** | **40,0h** (`R$ 2.000,00`) |
| Call final de encerramento e validação documental (`atas/2026-11-30.md`) | SR4 (17/11–01/12) | 1,0h | **4,0h** (`R$ 200,00`) |
| **TOTAL SÍNCRONO GPTI NO PROJETO** | **S1–S16** | **20,0h** | **80,0h** *(44h pós-AV1 + 36h na AV1)* |

### 6.5 Reconciliação de Capacidade e Consolidação EVA nos Dois Cortes (Regra `0/100` + Série Oficial `CR-06`)

> **Reconciliação de Capacidade Individual (AV1 + Pós-AV1):** Ao computar as `50,0h/integrante` planejadas até a AV1 (`350,0h` totais), **Matheus Dinis Francellino** atinge `50,0h + 29,0h (SR2) + 34,0h (SR3) = 113,0h` até `16/11/2026` (`116,0h` no fechamento em `01/12`), caracterizando sobrecarga individual de `+43,0h` até o M2 (`+46,0h` no fechamento frente ao teto individual de `70,0h`). Essa sobrecarga foi absorvida pela folga orçamentária dos demais 6 integrantes (`48,5h` de saldo conjunto em `16/11`, mantendo o total acumulado em `481,5h ≤ 490,0h` do BAC; no fechamento em `01/12`, o excedente líquido de `3,5h` em `493,5h` é coberto pela Reserva de Contingência de `48,0h`, restando `44,5h`).

| Integrante | Papel | AV1 (`S1–S10` Plan.) | SR2 (`02/11`) | SR3 (`16/11`) | Acum. até 16/11 | Teto Plan. | Saldo até M2 / Reconciliação de Capacidade |
|---|---|:---:|:---:|:---:|:---:|:---:|---|
| **Matheus Dinis Francellino** | Dev / PSW | 50,0h | 29,0h | 34,0h | **113,0h** | 70,0h | Sobrecarga individual (`+43,0h` até M2; `116,0h` no fim) compensada pela folga da equipe e reserva |
| **Bernardo Dias Borio** | Dev / PSW | 50,0h | 8,5h | 3,0h | **61,5h** | 70,0h | Folga de `8,5h` em 16/11 (`63,5h` no fechamento, folga final de `6,5h`) |
| **Luciano Cunha Damaso Mello** | Dev / PSW | 50,0h | 9,0h | 8,0h | **67,0h** | 70,0h | Folga de `3,0h` em 16/11 (`70,0h` exatas no fechamento) |
| **Gustavo Andrade de Souza** | GP / GPTI | 50,0h | 7,0h | 3,0h | **60,0h** | 70,0h | Folga de `10,0h` em 16/11 (`61,0h` no fechamento, folga final de `9,0h`) |
| **Letícia Mendonça dos Santos** | Gerência / GPTI | 50,0h | 7,0h | 3,0h | **60,0h** | 70,0h | Folga de `10,0h` em 16/11 (`61,0h` no fechamento, folga final de `9,0h`) |
| **Maria Clara Mousinho de Salles** | Gerência / GPTI | 50,0h | 7,0h | 3,0h | **60,0h** | 70,0h | Folga de `10,0h` em 16/11 (`61,0h` no fechamento, folga final de `9,0h`) |
| **Rafael Barrionuevo de Souza** | Gerência / GPTI | 50,0h | 7,0h | 3,0h | **60,0h** | 70,0h | Folga de `10,0h` em 16/11 (`61,0h` no fechamento, folga final de `9,0h`) |
| **TOTAL ACUMULADO (`CR-06`)** | **7 integrantes** | **350,0h** | **74,5h** | **57,0h** | **481,5h** | **490,0h** | **Saldo de `8,5h` até M2 (`481,5h ≤ 490,0h`); fechamento em `493,5h` (`3,5h` da reserva)** |

| Indicador EVA (Regra `0/100`) | Corte SR2 (`02/11/2026` — `fc8d1a9`) | Corte SR3 / Marco 2 (`16/11/2026` — `c0ccdc3`) |
|---|:---:|:---:|
| **$ONT$ ($BAC$ — Orçamento no Término)** | R$ 24.500,00 (490,0h) | R$ 24.500,00 (490,0h) |
| **$VP$ ($PV$ — Valor Planejado Acumulado)** | R$ 21.000,00 (420,0h) | R$ 24.500,00 (490,0h) |
| **$VA$ ($EV$ — Valor Agregado, soma `0/100`)** | **R$ 15.600,00** (312,0h concluídas) | **R$ 17.750,00** (355,0h concluídas) |
| **$CR$ ($AC$ — Custo Real Acumulado `CR-06`)** | **R$ 21.225,00** (424,5h) | **R$ 24.075,00** (481,5h) |
| **$VC$ ($CV = VA - CR$)** | **-R$ 5.625,00** | **-R$ 6.325,00** |
| **$VPr$ ($SV = VA - PV$)** | **-R$ 5.400,00** | **-R$ 6.750,00** |
| **$IDC$ ($CPI = VA / CR$)** | **0,73** | **0,74** |
| **$IDP$ ($SPI = VA / PV$)** | **0,74** | **0,72** |
| **$EPT_{\text{típ}}$ ($(ONT - VA) / IDC$)** | **R$ 12.109,13** | **R$ 9.155,28** |
| **$ENT_{\text{típ}}$ ($CR + EPT_{\text{típ}}$)** | **R$ 33.334,13** | **R$ 33.230,28** |
| **$EPT_{\text{atíp}}$ ($ONT - VA$)** | **R$ 8.900,00** | **R$ 6.750,00** |
| **$ENT_{\text{atíp}}$ ($CR + (ONT - VA)$)** | **R$ 30.125,00** | **R$ 30.825,00** |
