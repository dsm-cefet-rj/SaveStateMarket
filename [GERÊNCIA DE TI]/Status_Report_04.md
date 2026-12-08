# Status Report 04 — SaveState Market
**Ciclo de Atualização Pós-Marco 2 e Fechamento Final do Projeto**

---

## 1. Informações Gerais do Projeto

**Nome do Projeto:** SaveState Market *(Grupo 3 / Grupo D)*  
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
**Data de Status:** 01/12/2026 *(Atualização pós-Marco 2 e fechamento letivo dentro do prazo máximo de 07/12/2026)*  
**Período de Cobertura:** 17/11/2026 a 01/12/2026 *(Semanas S15–S16 / Atualização Pós-Marco 2)*  
**Commits Auditados no Período:** `3ecb59c`, `bd0f63d`, `c9ef151`, `d97ad86`, `9cf7cc5`, `9447569`, `9d79935`  
**Documento Base:** Atualização direta de encerramento do `Status_Report_03.md` e consolidação para `08_Relatorio_de_Encerramento_do_Projeto.md`.

---

## 2. Sumário Executivo

O presente **Status Report 04** atua estritamente como a **atualização final do Status Report 03**, consolidando as últimas entregas técnicas e documentais realizadas entre `17/11/2026` e `01/12/2026` para encerrar os **6 pacotes remanescentes (`1.3`, `1.4`, `5.2`, `5.4`, `5.5` e `5.6`)**:

1. **Commit `3ecb59c` (25/11/2026), por Matheus Dinis — +3,0h:** **1h00 em ajustes de design/interface** (`DropAsset.jsx` com layout responsivo em 2 colunas desktop e label `text-sm` concluindo `5.2`, `GameCombobox.jsx`, `NegotiationDesk.jsx` preservando chat após aceite, `SupportTicket.jsx`) e **2h00 na correção de bugs** (substituição do `<select>` por `GameCombobox.jsx`, exibição de erros dentro do modal de contraproposta e recuperação de senha com `AdminPasswordReset.jsx`, `PasswordChangeBanner.jsx` e `seguranca.test.mjs`).
2. **Commit `bd0f63d` (27/11/2026), por Bernardo Borio (Bygarde) — +2,0h:** Índice único de jogos no PostgreSQL (`#42`), lookup restrito ao catálogo com cache de falha (`#31`) e rate limiting em `/price_references/lookup` (`#43`).
3. **Sessão de 30/11/2026 (11:30–14:30) / Commits `c9ef151`, `d97ad86` e `9cf7cc5`, por Luciano Damaso — +3,0h:** Confirmação administrativa de pagamentos PIX e reembolsos (`AdminPayments.jsx`), reserva atômica de 15 minutos no checkout com liberação automática por expiração, trilha de auditoria transacional (`AdminAudit.jsx`, `/admin/audit`), filtros administrativos (`AdminListFilters.jsx`) e correção do caminho de importação do módulo `refkey.js`.
4. **Commits de GPTI (`26ff4b3`, `cad23dd`, `12aef3f`, `8d08241` em `21–22/11`) e Call Final (`30/11`, `atas/2026-11-30.md`) — +4,0h (`1,0h/membro`):** Publicação dos relatórios de M1/M2 e `Feedbacks/`, revisão de rastreabilidade/riscos e call síncrona final de encerramento (`9d79935`, `cdd0eda`).
5. **Commit `9447569` (01/12/2026), por Matheus Dinis — 0,0h:** Atualização final do `README.md` (não contabilizada em horas por diretriz da gerência).

---

## 3. Análise de Valor Agregado (EVA) — Fechamento Oficial (`CR-06`)

Com a conclusão da responsividade desktop (`5.2`), das correções (`5.4`), da versão final na `main` (`5.5`), da documentação final (`5.6`) e do fechamento contínuo (`1.3`, `1.4`), **todos os 34 pacotes folha da EAP (`05_Dicionario_da_EAP.md` = `490,0h`)** atingiram 100% na **regra `0/100`**, sob a **série oficial única de horas (`CR-06`: `350,0h` AV1 + `143,5h` pós-AV1 = `493,5h`)**:

| Indicador | Sigla | Valor Oficial (`01/12`) | Memória de Cálculo / Interpretação |
|---|:---:|:---:|---|
| **Orçamento no Término** | $ONT$ ($BAC$) | **R$ 24.500,00** | Soma integral dos 34 pacotes da EAP reconciliada (`490,0h × R$ 50,00/h`). |
| **Valor Planejado** | $VP$ ($PV$) | **R$ 24.500,00** | 100% da EAP prevista até o término (`490,0h × R$ 50,00/h`). |
| **Valor Agregado** | $VA$ ($EV$) | **R$ 24.500,00** | Todos os 34 pacotes concluídos pela regra `0/100` (`490,0h × R$ 50,00/h`). |
| **Custo Real Acumulado** | $CR$ ($AC$) | **R$ 24.675,00** | `350,0h` (AV1 planejadas) + `143,5h` reais pós-AV1 (`74,5h` SR2 + `57,0h` SR3 + `12,0h` SR4) = **`493,5h`**. |
| **Variação de Custo** | $VC$ ($CV$) | **-R$ 175,00** | $VA - CR = 24.500 - 24.675$ (Excedente de **3,5h**, equivalente a `0,7%` acima do $BAC$). |
| **Variação de Prazo** | $VPr$ ($SV$) | **R$ 0,00** | $VA - PV = 24.500 - 24.500$ (Cronograma reprogramado via `CR-05` cumprido dentro da janela letiva). |
| **Índice de Custo** | $IDC$ ($CPI$) | **0,99** | $VA / CR = 24.500 / 24.675$ (`0,9929` — virtualmente no orçamento previsto). |
| **Índice de Prazo** | $IDP$ ($SPI$) | **1,00** | $VA / VP = 24.500 / 24.500$ (100% do escopo concluído no encerramento). |
| **Estimativa p/ Término** | $EPT$ ($ETC$) | **R$ 0,00** | Não há pacotes restantes na EAP ($ONT - VA = 0$). |
| **Estimativa no Término** | $ENT$ ($EAC$) | **R$ 24.675,00** | Custo real definitivo apurado no encerramento ($VNT = -\text{R\$ } 175,00$). |
| **Consumo da Reserva de Contingência** | — | **3,5h (R$ 175,00)** | Absorvido integralmente pela Reserva de Contingência (`48,0h`), restando **`44,5h` (`R$ 2.225,00`)**. |

---

## 4. Apontamento de Horas Reais no Período S15–S16 e Consolidado Final

| Integrante | Subequipe | AV1 (`05/10`, Planejadas) | SR2 (`06/10`–`02/11`) | SR3 (`03/11`–`16/11`) | SR4 (`17/11`–`01/12`) | Total Acumulado (AC) | Custo Total (R$ 50/h) |
|---|---|:---:|:---:|:---:|:---:|:---:|:---:|
| **Matheus Dinis Francellino** | PSW | 50,0h | 29,0h | 34,0h | 3,0h (`3ecb59c`) | **116,0h** | R$ 5.800,00 |
| **Bernardo Dias Borio** | PSW | 50,0h | 8,5h | 3,0h | 2,0h (`bd0f63d`) | **63,5h** | R$ 3.175,00 |
| **Luciano Cunha Damaso Mello** | PSW | 50,0h | 9,0h | 8,0h | 3,0h (`30/11`, 3 commits) | **70,0h** | R$ 3.500,00 |
| **Gustavo Andrade de Souza** | GPTI | 50,0h | 7,0h | 3,0h | 1,0h (`30/11`) | **61,0h** | R$ 3.050,00 |
| **Letícia Mendonça dos Santos** | GPTI | 50,0h | 7,0h | 3,0h | 1,0h (`30/11`) | **61,0h** | R$ 3.050,00 |
| **Maria Clara Mousinho de Salles** | GPTI | 50,0h | 7,0h | 3,0h | 1,0h (`30/11`) | **61,0h** | R$ 3.050,00 |
| **Rafael Barrionuevo de Souza** | GPTI | 50,0h | 7,0h | 3,0h | 1,0h (`30/11`) | **61,0h** | R$ 3.050,00 |
| **TOTAL GERAL** | **7 membros** | **350,0h** | **74,5h** | **57,0h** | **12,0h** | **493,5h** | **R$ 24.675,00** |

*Nota de decomposição pós-AV1 (`CR-06`):*  
- **PSW pós-AV1 (`06/10`–`01/12`):** Matheus `66,0h` + Bernardo `13,5h` + Luciano `20,0h` = **99,5h** (`R$ 4.975,00`).  
- **GPTI síncrono (`06/10`–`01/12`):** `11,0h` × 4 = **44,0h** (`R$ 2.200,00`), estritamente em reuniões síncronas conjuntas e decisões do grupo (que, somadas às `36,0h` síncronas dentro do bloco planejado da AV1, totalizam exatamente **20,0h síncronas por integrante = 80,0h** no semestre).  
- **Total Acumulado Oficial:** `350,0h` (AV1) + `99,5h` (PSW pós-AV1) + `44,0h` (GPTI pós-AV1) = **493,5h (`R$ 24.675,00`)**.

---

## 5. Atualização de Riscos, Qualidade e Partes Interessadas

- **Qualidade:** Dos 10 defeitos levantados em `[GERÊNCIA DE TI]/Feedbacks/`, os defeitos críticos funcionais de chat bloqueado/sumindo após aceite, erro ilegível no modal, ausência de autocomplete em `DropAsset` (`GameCombobox.jsx`), formatação BRL, feedback inline por campo, layout desktop e visibilidade básica foram corrigidos entre `c0ccdc3`, `3ecb59c` e `d97ad86` *(com ressalva transparente de que não constam re-capturas pós-correção em `Feedbacks/` nem log salvo de execução de `npm test` contra `TEST_DATABASE_URL`)*.
- **Partes Interessadas:** Todos os 7 integrantes (3 PSW + 4 GPTI) possuem evidência de commits na `main` ao final do projeto (`26ff4b3`, `cad23dd`, `12aef3f`, `8d08241`, `3ecb59c`, `bd0f63d`, `c9ef151`..`9cf7cc5`, `9447569`, `9d79935`, `cdd0eda`).
- **Riscos:** Todos os 8 riscos do Plano (`03`, Seção 3.8) e 3 riscos novos encerrados sem pendências abertas; saldo final da reserva de contingência em **`44,5h` (`R$ 2.225,00`)** após absorção do desvio de `3,5h`.

---

## 6. Conclusão e Encaminhamento

Este **Status Report 04** encerra o monitoramento periódico. A consolidação definitiva das seis áreas de conhecimento, lições aprendidas, verificação dos critérios do TAP, solicitações de mudança (`CR-01` a `CR-06`), links vivos no GitHub e Termo Formal de Aceite constam em:
- `08_Relatorio_de_Encerramento_do_Projeto.md`.
