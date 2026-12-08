# CENTRO FEDERAL DE EDUCAÇÃO TECNOLÓGICA CELSO SUCKOW DA FONSECA -- CEFET/RJ

Curso de Graduação

## GERÊNCIA DE PROJETOS DE TI

### SAVESTATE MARKET
**Status Report 02 — Transição e Resolução AV1**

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

**Data de Status:** 02/11/2026 *(Data de corte do ciclo de transição pós-M1)*  
**Período Coberto:** Semanas 11 e 12 (06/10/2026 a 02/11/2026)  
**Commit de Corte na `main`:** `fc8d1a9` *(02/11/2026, 21:37)*  
**Documento de Acompanhamento Vinculado:** `07_Relatorio_de_Acompanhamento_e_Avanco_Marco_2.md`

Rio de Janeiro -- RJ  
2026

---

# Status Report 02 — Transição e Resolução AV1

## 1. Situação Geral (Semáforo)

### 🟡 Semáforo: AMARELO (Recuperação Parcial e Reprogramação do Marco 2)

**Justificativa Executiva:**  
Durante as semanas S11 e S12 (`06/10/2026` a `02/11/2026`), a equipe concentrou esforços na resolução das não-conformidades herdadas do Marco 1 (`ISS-01` a `ISS-06`), entregando o catálogo estruturado de 22 jogos (`/games`), seleção guiada em `DropAsset.jsx`, edição/exclusão em `OwnerActions.jsx`, benchmark externo (CheapShark + AwesomeAPI em `PriceBenchmark.jsx`), registro de pedidos/checkout PIX simulado (`orders` em `6e7a156`/`5dcf2de`) e o início da API própria em Express com JWT/bcrypt e os primeiros 13 testes automatizados (`5dcf2de`, `server/tests/api.test.mjs`).

Entretanto, o semáforo permanece **AMARELO** na data de corte `02/11/2026` (`fc8d1a9`) porque:
1. Os filtros de faixa de preço e condição física (`ISS-04` / EAP `4.4.2`) ainda não estavam presentes no `MarketFeed.jsx` até `fc8d1a9`;
2. O acompanhamento pós-venda completo do comprador (`EAP 4.7.2` — aba `"Minhas compras"` em `OperativeProfile.jsx`) ainda estava em construção no corte de `02/11` (concluído em `c0ccdc3`);
3. A migração integral para PostgreSQL, a ampliação das suítes de testes (`5.1`–`5.5`) e a validação final exigiram reprogramar o corte formal do Marco 2 de `02/11/2026` para **`16/11/2026`** (`CR-05`);
4. A necessidade de moderação de denúncias, catálogo e confirmação de pagamentos/reembolsos PIX evidenciou a demanda pela Área Administrativa (`CR-04`), submetida para decisão.

---

## 2. Confronto Planejado vs. Realizado até 02/11/2026 (`fc8d1a9`)

### 2.1 Ações de Gerenciamento (GPTI)
- Análise da devolutiva da AV1 e maratona síncrona de revisão estrutural em **27/10/2026** (`bfe79df`, ata `atas/2026-10-27.md`), reorganizando `[GERÊNCIA DE TI]/`;
- Alinhamento com a PSW para priorizar `ISS-01` a `ISS-06` e planejar a substituição do `json-server` por Express + PostgreSQL.

### 2.2 Entregas de Desenvolvimento (PSW até `fc8d1a9`)
- **Concluídos no corte (`02/11`):**
  - `ISS-01` / `ISS-02` (EAP `3.3`, `4.2.1`, `4.2.2`, `4.3.1`): 22 jogos em `db.json` e seleção guiada no `DropAsset.jsx` (`dacbc42`, `9465dc2`);
  - `ISS-03` (EAP `4.3.3`): `OwnerActions.jsx` com edição e remoção de anúncio pelo proprietário (`dacbc42`);
  - `ISS-05` (EAP `4.5.1`, `4.5.2`): `priceReference.js` (CheapShark + AwesomeAPI) e `PriceBenchmark.jsx` (`9465dc2`);
  - `ISS-06` (EAP `4.7.1`): `CartContext.jsx`, `Checkout.jsx`, PIX simulado e coleção `orders` (`6e7a156`, `5dcf2de`, `fc8d1a9`);
  - Início da API Express (`5dcf2de`): login JWT, hash bcrypt, validação Zod e 13 testes iniciais em `server/tests/api.test.mjs`.
- **Em andamento / Pendentes em `02/11` (previstos até 02/11 na linha de base original):**
  - `ISS-04` (EAP `4.4.2` — Filtros de busca por preço e condição): `MarketFeed.jsx` em `fc8d1a9` possuía apenas busca textual e chips de plataforma (`ALL`, `SNES`, `N64`, etc.);
  - `EAP 4.7.2` (Acompanhamento completo da transação): fluxo inicial de checkout operacional, faltando a aba dedicada de compras/pós-venda no perfil (`OperativeProfile.jsx`, adicionada em `c0ccdc3`);
  - Pacotes de encerramento e qualidade (`5.1` em andamento com apenas 1 suíte parcial; `5.2` a `5.6` pendentes), além de `1.3` e `1.4` contínuos.

---

## 3. Análise de Valor Agregado (EVA) — Corte 02/11/2026

> **Regra Única (`0/100`) e Série Oficial `CR-06`:**  
> Sobre a base da AV1 (`PV = AC = 350,0h = R$ 17.500,00`), somam-se as `74,5h` reais apontadas em S11–S12 (`AC = 424,5h = R$ 21.225,00`). Na regra `0/100`, o `EV` soma os `212,0h` do M1 mais `100,0h` dos 8 pacotes concluídos integralmente até `fc8d1a9` (`3.3`, `4.2.1`, `4.2.2`, `4.3.1`, `4.3.3`, `4.5.1`, `4.5.2`, `4.7.1`) = **`312,0h` (`R$ 15.600,00`)**. Permanecem zerados (`R$ 0,00`) os pacotes `4.4.2` (8h), `4.7.2` (10h), `5.1`–`5.6` (45h), `1.3` (85h) e `1.4` (30h), totalizando `178,0h` ainda não encerradas.

### 3.1 Parâmetros e Indicadores Acumulados em `02/11/2026`

| Indicador | Sigla | Valor Apurado | Memória de Cálculo / Interpretação |
|---|:---:|:---:|---|
| **Orçamento no Término** | $ONT$ ($BAC$) | **R$ 24.500,00** | Orçamento total planejado na EAP reconciliada (`490,0h × R$ 50,00/h`). |
| **Valor Planejado** | $VP$ ($PV$) | **R$ 21.000,00** | Esforço previsto até S12 / `02/11/2026` (`420,0h × R$ 50,00/h`). |
| **Valor Agregado** | $VA$ ($EV$) | **R$ 15.600,00** | Soma pela regra `0/100` dos pacotes 100% concluídos (`312,0h × R$ 50,00/h`). |
| **Custo Real Acumulado** | $CR$ ($AC$) | **R$ 21.225,00** | `350,0h` (AV1 planejadas) + `74,5h` (SR2 reais) = `424,5h × R$ 50,00/h`. |
| **Variação de Custo** | $VC$ ($CV$) | **-R$ 5.625,00** | $VA - CR = 15.600 - 21.225$ (Estouro moderado por retrabalho pós-AV1 e pacotes em andamento). |
| **Variação de Prazo** | $VPr$ ($SV$) | **-R$ 5.400,00** | $VA - PV = 15.600 - 21.000$ (Reflete `4.4.2`, `4.7.2`, `5.1`–`5.6`, `1.3` e `1.4` ainda abertos em `02/11`). |
| **Índice de Custo** | $IDC$ ($CPI$) | **0,73** | $VA / CR = 15.600 / 21.225$ (`0,7350`; subiu frente a `0,61` do M1). |
| **Índice de Prazo** | $IDP$ ($SPI$) | **0,74** | $EV / PV = 15.600 / 21.000$ (`0,7429`; recuperando de `0,61` no M1). |
| **Estimativa p/ Término (Típica)** | $EPT_{\text{típ}}$ | **R$ 12.109,13** | Se mantido o índice atual: $(ONT - VA) / IDC = 8.900 / 0,734982$. |
| **Estimativa no Término (Típica)** | $ENT_{\text{típ}}$ | **R$ 33.334,13** | $CR + EPT_{\text{típ}} = 21.225 + 12.109,13$. |
| **Estimativa p/ Término (Atípica)** | $EPT_{\text{atíp}}$ | **R$ 8.900,00** | Saldo dos pacotes ao valor planejado: $ONT - VA$ (`178,0h × R$ 50,00/h`). |
| **Estimativa no Término (Atípica)** | $ENT_{\text{atíp}}$ | **R$ 30.125,00** | $CR + (ONT - VA) = 21.225 + 8.900$. |

---

## 4. Recursos e Capacidade até o Marco 2 (`03/11` a `16/11/2026`)

| Integrante | Papel | Atividades no Período (06/10 a 02/11) | Horas SR2 | Acum. (AV1+SR2) | Prev. p/ M2 (`16/11`) | Análise de Capacidade até `16/11` |
|---|---|---|:---:|:---:|:---:|---|
| **Matheus Dinis Francellino** | Dev / PSW | Zod (`5h`), TanStack (`7h`), Alertas (`6h`), Express (`10h`), README (`1h`) | 29,0h | 79,0h (`50+29`) | ~34,0h | Sobrecarga concentrada (>5h/sem); mitigada em `DEC-02`/`DEC-04` delegando catálogo/admin a **Bernardo** (`+3h`, `06/11`) e PostgreSQL/`.env` a **Luciano** (`+8h`, `03–10/11`), estendendo M2 para `16/11`. |
| **Bernardo Dias Borio** | Dev / PSW | Pair prog. catálogo/benchmark (`5,5h`), CheapShark + câmbio (`3h`) | 8,5h | 58,5h (`50+8,5`) | ~3,0h | Ampla folga no ciclo pós-M1 (`11,5h` pós-AV1 até M2). |
| **Luciano Cunha Damaso Mello** | Dev / PSW | Checkout PIX/carrinho (`5h`), endereço (`4h`) | 9,0h | 59,0h (`50+9`) | ~8,0h | Ampla folga no ciclo pós-M1 (`17,0h` pós-AV1 até M2). |
| **Gustavo Andrade de Souza** | GP / GPTI | Maratona 27/10 (`5h`) + acompanhamento API (`2h`) | 7,0h | 57,0h (`50+7`) | ~3,0h | Cabe com folga até 16/11 (`19,0h` síncronas acum.). |
| **Letícia Mendonça dos Santos** | Gerência / GPTI | Maratona 27/10 (`5h`) + controle escopo/Pipefy (`2h`) | 7,0h | 57,0h (`50+7`) | ~3,0h | Cabe com folga até 16/11 (`19,0h` síncronas acum.). |
| **Maria Clara Mousinho de Salles** | Gerência / GPTI | Maratona 27/10 (`5h`) + validação ISS-01..06 (`2h`) | 7,0h | 57,0h (`50+7`) | ~3,0h | Cabe com folga até 16/11 (`19,0h` síncronas acum.). |
| **Rafael Barrionuevo de Souza** | Gerência / GPTI | Maratona 27/10 (`5h`) + riscos API e testes (`2h`) | 7,0h | 57,0h (`50+7`) | ~3,0h | Cabe com folga até 16/11 (`19,0h` síncronas acum.). |
| **TOTAL** | **7 integrantes** | **Período SR2 (`R$ 3.725,00`) / Acum. (`R$ 21.225,00`)** | **74,5h** | **424,5h** | **~57,0h** | **Total previsto até 16/11 (`481,5h`) cabe dentro do BAC (`490h`).** |

---

## 5. Situação das Questões da AV1 em 02/11/2026 (`fc8d1a9`)

| ID | Pacote | Situação no SR1 | Situação em 02/11 (`fc8d1a9`) | Evidência Técnica / Pendência |
|:---:|:---:|:---:|:---:|---|
| **ISS-01** | EAP 4.2 | 🔴 Aberta | 🟢 **Encerrada** | Coleção `games` com 22 títulos e capas (`9465dc2`). |
| **ISS-02** | EAP 4.3.1 | 🔴 Aberta | 🟢 **Encerrada** | Seleção guiada por catálogo em `DropAsset.jsx` (`dacbc42`). |
| **ISS-03** | EAP 4.3.3 | 🔴 Aberta | 🟢 **Encerrada** | `OwnerActions.jsx` e edição/exclusão por titularidade (`dacbc42`). |
| **ISS-04** | EAP 4.4.2 | 🔴 Aberta | 🟡 **Em aberto** | Em `fc8d1a9`, `MarketFeed.jsx` ainda não possui filtro por faixa de preço e condição; prazo movido para `07/11`. |
| **ISS-05** | EAP 4.5 | 🔴 Aberta | 🟢 **Encerrada** | CheapShark + AwesomeAPI em `PriceBenchmark.jsx` (`9465dc2`). |
| **ISS-06** | EAP 4.7 | 🔴 Aberta | 🟡 **Parcial (`4.7.1` OK; `4.7.2` pendente)** | Pedido e PIX criados em `6e7a156`/`5dcf2de`; falta painel completo `"Minhas compras"` em `OperativeProfile.jsx` (`c0ccdc3`). |

---

## 6. Decisões Abertas, Mudanças e Próximos Passos (com Dono, Prazo e Impacto)

| ID / Tipo | Decisão Aberta e Opções Avaliadas | Impacto em Horas / Prazo | Responsável | Prazo |
|---|---|---|---|---|
| **DEC-01 (`CR-04`)** | **Área Administrativa (`/admin/*`), Reembolsos PIX e Auditoria:**<br>• *Opção A (Recomendada):* Aprovar inclusão via CR-04 para governança de PIX, moderação de denúncias/tickets e catálogo.<br>• *Opção B:* Postergar painel administrativo para Pós-MVP. | **Opção A:** `+14,0h` da PSW absorvidas no teto de `490h` (`+R$ 0` no BAC).<br>**Opção B:** `0h`, porém mantém risco alto de fraude/reembolso sem moderação. | **Gustavo Andrade de Souza** *(submissão ao Patrocinador)* | **06/11/2026** |
| **DEC-02 (`CR-05`)** | **Data de corte do Marco 2 (PostgreSQL + Segurança + Testes):**<br>• *Opção A (Recomendada):* Reprogramar Marco 2 de `02/11` para `16/11/2026`.<br>• *Opção B:* Fechar Marco 2 em `02/11` apenas com `db.json` e 13 testes. | **Opção A:** `+2 semanas` no cronograma (preservando margem até `07/12/2026`).<br>**Opção B:** `0 sem.`, mantendo falta de persistência relacional e cobertura de segurança. | **Gustavo Andrade de Souza** *(aprovação do Patrocinador)* | **03/11/2026** |
| **DEC-03 (`ISS-04`/`4.7.2`)** | Concluir filtros combinados de preço/condição (`ISS-04`), layout desktop (`DesktopNav.jsx`) e aba `"Minhas compras"` (`4.7.2`). | `+9,0h` estimadas (7h filtros/desktop + 2h perfil) dentro da janela S13–S14. | **Matheus Dinis Francellino** | **11/11/2026** |
| **DEC-04 (M2)** | Migrar persistência para PostgreSQL (`server/store.js`, `migrate.js`), rate limiting e finalizar suítes `catalog.test.mjs` e `seguranca.test.mjs`. | `+15,0h` estimadas (Luciano 8h + Bernardo 3h + Matheus 4h), auditoria de **Rafael Barrionuevo**. | **Luciano Damaso / Bernardo Borio / Matheus Dinis** | **11/11/2026** |
