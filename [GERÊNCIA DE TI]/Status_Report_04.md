# Status Report 04 — SaveState Market
**Ciclo de Atualização Pós-Marco 2 e Fechamento Final do Projeto**

---

## 1. Informações Gerais do Projeto

**Nome do Projeto:** SaveState Market  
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
**Data de Status:** 01/12/2026 *(Atualização pós-Marco 2 e fechamento final dentro da janela letiva)*  
**Período de Cobertura:** 17/11/2026 a 01/12/2026 *(Semanas S15–S16 / Atualização Pós-Marco 2)*  
**Documento Base:** Atualização direta e consolidação de encerramento do `Status_Report_03.md`.

---

## 2. Sumário Executivo

O presente **Status Report 04** cumpre a diretriz metodológica apresentada pelo Prof. Diogo Mendonça, atuando como a **atualização final do Status Report 03** para registrar exclusivamente os incrementos técnicos e horas realizados após a entrega do Marco 2 (16/11/2026) até o encerramento definitivo do projeto:

1. **Commit `3ecb59c` (25/11/2026), por Matheus Dinis — +3,0h:** Dedicação de **1h00 em ajustes de design e interface** (`DropAsset.jsx`, `GameCombobox.jsx`, `NegotiationDesk.jsx`, `SupportTicket.jsx`) e **2h00 na resolução de bugs** e hardening do fluxo de recuperação de senha (`AdminPasswordReset.jsx`, `PasswordChangeBanner.jsx`, `seguranca.test.mjs`).
2. **Commit `bd0f63d` (27/11/2026), por Bernardo Borio (Bygarde) — +2,0h:** Implementação de índice único de jogos no PostgreSQL (`#42`), mecanismo de lookup restrito ao catálogo oficial com cache de falha (`#31`) e limitação de taxa / rate limiting (`#43`).
3. **Sessão de 30/11/2026 (11:30–14:30) / Commits `c9ef151`, `d97ad86` e `9cf7cc5`, por Luciano Damaso (LumeMello) — +3,0h:** Implementação da confirmação administrativa de pagamentos PIX e reembolsos (`AdminPayments.jsx`), reserva atômica de 15 minutos com expiração automática no checkout, trilha de auditoria administrativa transacional (`AdminAudit.jsx`, `/admin/audit`), filtros em listas administrativas (`AdminListFilters.jsx`) e correção de importação do módulo `refkey.js`.
4. **Commit `9447569` (01/12/2026), por Matheus Dinis — 0,0h contabilizadas:** Atualização completa da documentação técnica do projeto no `README.md` (sem acréscimo de horas no apontamento por decisão gerencial).
5. **Alinhamento Ético das Horas de GPTI:** Mantido o cômputo estrito do tempo despendido em reuniões síncronas conjuntas e decisões diretas do grupo (**20,0h por membro de GPTI**, totalizando 80,0h na gerência), sem inflar horas individuais com atividades operacionais isoladas (como o setup do Pipefy realizado pelo GP).

O status global do projeto encerra-se classificado como 🟢 **Verde**, sem alterações no mapa de riscos e com 100% das entregas validadas.

---

## 3. Análise de Valor Agregado (EVA) — Atualização Final

### 3.1 Indicadores Acumulados de Desempenho

| Indicador | Sigla | Linha de Base Teórica | Perspectiva Real Efetiva (Horas Síncronas) | Interpretação no Encerramento |
|---|:---:|:---:|:---:|---|
| **Orçamento no Término** | $BAC$ | R$ 24.500,00 | R$ 24.500,00 | Orçamento total planejado (490h × R$ 50,00/h). |
| **Valor Planejado** | $PV$ | R$ 24.500,00 | R$ 24.500,00 | Esforço total previsto para as semanas letivas. |
| **Valor Agregado** | $EV$ | R$ 24.500,00 | R$ 24.500,00 | 100% das entregas do MVP concluídas e testadas. |
| **Custo Real Acumulado** | $AC$ | **R$ 18.775,00** | **R$ 8.975,00** | Esforço real despendido ao longo do projeto. |
| **Variação de Custo** | $CV$ | **+R$ 5.725,00** | **+R$ 15.525,00** | $EV - AC > 0$ (Superávit de 63,4% sobre o $BAC$). |
| **Variação de Prazo** | $SV$ | **R$ 0,00** | **R$ 0,00** | $EV - PV = 0$ (Cronograma rigorosamente em dia). |
| **Índice de Custo** | $CPI$ | **1,30** | **2,73** | Para cada R$ 1,00 gasto, gerou-se R$ 2,73 de valor agregado. |
| **Índice de Prazo** | $SPI$ | **1,00** | **1,00** | Eficiência de cronograma perfeita (100%). |
| **Estimativa no Término** | $EAC$ | **R$ 18.775,00** | **R$ 8.975,00** | Custo final realizado do projeto. |
| **Variação no Término** | $VAC$ | **+R$ 5.725,00** | **+R$ 15.525,00** | Saldo orçamentário positivo no encerramento. |

### 3.2 Interpretação dos Indicadores
- **Prazo Integralmente Cumprido ($SPI = 1,00$ / $SV = \text{R\$ } 0,00$):** Entregas técnicas e documentais finalizadas dentro da janela de conclusão prevista, garantindo antecedência segura frente ao prazo limite de 07/12/2026.
- **Eficiência Orçamentária Excepcional ($CPI = 2,73$):** Somando os últimos incrementos da equipe de PSW (+3,0h de Matheus Dinis em 25/11, +2,0h de Bernardo Borio em 27/11 e +3,0h de Luciano Damaso em 30/11), o custo real efetivo manteve-se em **R$ 8.975,00** (179,5 horas), gerando economia de **63,4%** frente ao orçamento base de R$ 24.500,00.

---

## 4. Apontamento de Horas Reais (AC) Pós-Marco 2 e Consolidado Final

| Integrante | Papel | Atividades Pós-Marco 2 (17/11 a 01/12) | Horas Período | Horas Totais (AC) | Custo Real Total (R$ 50/h) |
|---|---|---|:---:|:---:|:---:|
| **Matheus Dinis Francellino** | Dev / PSW | Commit `3ecb59c` (25/11): design/interface (1h) + correção de bugs (2h); atualização do `README.md` (`9447569`, 0h) | 3,0h | **66,0h** | R$ 3.300,00 |
| **Bernardo Dias Borio (Bygarde)** | Dev / PSW | Índice único (`#42`), lookup com cache (`#31`) e limite de taxa (`#43`) no Commit `bd0f63d` | 2,0h | **13,5h** | R$ 675,00 |
| **Luciano Cunha Damaso Mello** | Dev / PSW | Sessão 30/11 (11:30–14:30): pagamento PIX/reembolso admin, reserva atômica, auditoria e `refKey` (`c9ef151`, `d97ad86`, `9cf7cc5`) | 3,0h | **20,0h** | R$ 1.000,00 |
| **Subtotal Desenvolvimento (PSW)** | **3 devs** | — | **8,0h** | **99,5h** | **R$ 4.975,00** |
| **Gustavo Andrade de Souza** | GP / GPTI | Call final de encerramento e consolidação documental | 1,0h | **20,0h** | R$ 1.000,00 |
| **Letícia Mendonça dos Santos** | Gerência / GPTI | Call final de encerramento e conferência da documentação | 1,0h | **20,0h** | R$ 1.000,00 |
| **Maria Clara Mousinho de Salles** | Gerência / GPTI | Call final de encerramento e validação de critérios de aceite | 1,0h | **20,0h** | R$ 1.000,00 |
| **Rafael Barrionuevo de Souza** | Gerência / GPTI | Call final de encerramento e verificação de segurança | 1,0h | **20,0h** | R$ 1.000,00 |
| **Subtotal Gerência (GPTI)** | **4 gerentes** | — | **4,0h** | **80,0h** | **R$ 4.000,00** |
| **TOTAL GERAL DO PROJETO** | **7 integrantes** | **Semanas S1 a S16 (Encerramento)** | **12,0h** | **179,5h** | **R$ 8.975,00** |

### 4.1 Resumo das Horas Pós-Entrega na PSW
- **Matheus Dinis:** 29,0h (SR2) + 34,0h (SR3) + **3,0h (SR4 — 25/11: 1h interface + 2h bugs)** = **66,0h** (R$ 3.300,00);
- **Bernardo Borio (Bygarde):** 8,5h (SR2) + 3,0h (SR3) + **2,0h (SR4 — 27/11)** = **13,5h** (R$ 675,00);
- **Luciano Damaso (LumeMello):** 9,0h (SR2) + 8,0h (SR3) + **3,0h (SR4 — 30/11, 11:30–14:30)** = **20,0h** (R$ 1.000,00).

---

## 5. Riscos e Questões Abertas

Sem alterações em relação ao `Status_Report_03.md` — **nenhum risco em aberto ou nova ameaça identificada**. Os últimos incrementos técnicos reforçaram ainda mais a estabilidade da interface, a recuperação segura de senha (`3ecb59c`) e a proteção contra concorrência dupla em pagamentos (`bd0f63d`, `c9ef151`, `d97ad86`), consolidando a trilha de auditoria administrativa e o bloqueio automático de reservas expiradas.

---

## 6. Conclusão e Encaminhamento

Com este **Status Report 04**, conclui-se o ciclo de relatórios de acompanhamento periódico do SaveState Market. Toda a consolidação técnica do sistema desenvolvido, análise comparativa de linha de base, lições aprendidas, guia de sustentação e o termo formal de aceite encontram-se no relatório final:
- `08_Relatorio_de_Encerramento_do_Projeto.md`.
