# CENTRO FEDERAL DE EDUCAÇÃO TECNOLÓGICA CELSO SUCKOW DA FONSECA -- CEFET/RJ

Curso de Graduação

## GERÊNCIA DE PROJETOS DE TI

### SAVESTATE MARKET
Artefato 09: Registro Integrado de Solicitações de Mudança (Change Log — CR-01 a CR-06)

---

**Grupo:** Grupo 3 (Grupo D)  
**Gerente de Projeto:** Gustavo Andrade de Souza  
**Professor / Patrocinador:** Prof. Dr. Diogo Silveira Mendonça  
**Documentos Vinculados:** `03_Plano_do_Projeto.md`, `04_Estrutura_Analitica_do_Projeto_EAP.md`, `05_Dicionario_da_EAP.md`, `Status_Report_01.md` a `Status_Report_04.md`, `08_Relatorio_de_Encerramento_do_Projeto.md`

---

## 1. Controle Integrado de Mudanças

Em observância à Seção 3.11 do Plano do Projeto (`03_Plano_do_Projeto.md`), toda alteração de escopo, cronograma, linha de base de orçamento/EAP ou critério de apuração de esforço exige registro formal com justificativa, análise de impacto, alternativa avaliada e decisão do Patrocinador / Gerência.

| ID | Data do Registro | Origem / Solicitante | Descrição da Mudança | Motivo / Causa | Impacto em Escopo, Prazo e Esforço (Horas / R$) | Decisão / Status |
|:---:|:---:|---|---|---|---|---|
| **CR-01** | 05/10/2026 | Auditoria M1 (PSW antecipou no código) | **Chat P2P em Tempo Real (`RF08`)** em `NegotiationDesk.jsx` (`/messages`) | Antecipação de item pós-MVP pela PSW antes da conclusão de catálogo e benchmark no M1 (`50a71da`). | **Escopo:** +1 módulo fora da baseline M1.<br>**Prazo:** contribuiu para atraso do M1 (`SPI = 0,61`).<br>**Esforço:** absorvido pela PSW sem acréscimo ao BAC (`490h`); +2h posteriores de ajuste (`3ecb59c`). | 🟡 Não homologado no M1; mantido como incremento pós-MVP e regularizado após conclusão do fluxo principal (S15). |
| **CR-02** | 05/10/2026 | Auditoria M1 (PSW antecipou no código) | **Perfil Público com Reputação e Avaliações (`RF09`)** em `OperativeProfile.jsx` | Antecipação de item pós-MVP na fase de prototipação inicial (`50a71da`). | **Escopo:** +1 módulo fora da baseline M1.<br>**Prazo:** sem impacto adicional pós-M1.<br>**Esforço:** absorvido no esforço da PSW; restringido a pedidos `approved` no backend. | 🟡 Não homologado no M1; regularizado após validação do MVP. |
| **CR-03** | 05/10/2026 | Auditoria M1 (PSW antecipou no código) | **Central de Suporte e Tickets (`RF10`)** em `SupportTicket.jsx` (`/ticket`) | Antecipação de item pós-MVP para atendimento de usuários e visitantes (`50a71da`). | **Escopo:** +1 módulo fora da baseline M1.<br>**Prazo:** sem atraso pós-M1.<br>**Esforço:** integrado ao fluxo de recuperação de senha (`3ecb59c`). | 🟡 Não homologado no M1; regularizado após validação do MVP. |
| **CR-04** | 02/11/2026 *(consolidado em 16/11 e 30/11)* | Equipe PSW / GPTI (necessidade de segurança e governança do checkout PIX) | **Área Administrativa, Gestão de Reembolsos PIX e Trilha de Auditoria Transacional** (`/admin/*`, `AdminPayments.jsx`, `AdminRefunds.jsx`, `AdminAudit.jsx`, `AdminGames.jsx`, `AdminReports.jsx`, `AdminTickets.jsx`, `AdminPasswordReset.jsx`) | O checkout PIX simulado (`ISS-06`) e a moderação de denúncias/catálogo exigiram painel administrativo com confirmação financeira, bloqueio automático de vendedor em cancelamento e trilha imutável de auditoria para evitar fraudes e duplicidade. | **Escopo:** adiciona camada administrativa completa não prevista na EAP original.<br>**Prazo:** executado entre 03/11 e 30/11 dentro da janela letiva.<br>**Esforço:** +14h técnicas da PSW dentro do teto do BAC (Matheus 8h em 03/11 + Bernardo 3h em 06/11 + Luciano 3h em 30/11), sem custo adicional (`+R$ 0` no BAC). | 🟢 Aprovada em alinhamento gerencial e submetida para homologação final do Patrocinador no Termo de Encerramento. |
| **CR-05** | 02/11/2026 *(atualizada em 16/11)* | Gerência de Projetos (GPTI) | **Reprogramação dos Marcos de Transição e Marco 2** | A recuperação das pendências da AV1 (`ISS-01` a `ISS-06`) ocorreu até 02/11 (corte do SR2), exigindo estender o corte formal do Marco 2 (PostgreSQL, segurança e testes) para **16/11/2026** (SR3) e a janela de refinamentos pós-entrega para **01/12/2026** (SR4/Encerramento), preservando a data-limite da disciplina (07/12/2026). | **Escopo:** inalterado no MVP.<br>**Prazo:** Marco 2 movido de `02/11/2026` para `16/11/2026` (+2 semanas); encerramento em `01/12/2026`.<br>**Esforço:** mantém teto de `490h` / `R$ 24.500,00`. | 🟢 Aprovada e aplicada nos Status Reports 2, 3 e 4. |
| **CR-06** | 02/12/2026 *(revisão de saneamento documental)* | Gerência de Projetos (GPTI) em atendimento à devolutiva da AV2 | **Reconciliação da EAP (`395h → 490h`), Regra Única de EV (`0/100`) e Série Oficial Única de Horas (`493,5h`)** | (1) A soma dos pacotes do Dicionário da EAP (`395h`) divergia do `BAC` do Plano (`490h`); (2) o `EV` vinha sendo estimado por % global em vez de regra por pacote; (3) os documentos misturavam 4 totais distintos de horas (`204h`, `171,5h`, `367,5h` e `179,5h`); e (4) pela diretriz da avaliação, as horas até a AV1 devem entrar como planejadas na apuração acumulada de `AC`. | **Escopo:** sem alteração de funcionalidades.<br>**EAP/BAC:** pacotes `1.3` (`20h→85h`), `1.4` (`15h→30h`), `5.1` (`8h→15h`), `5.3` (`6h→10h`) e `5.6` (`3h→7h`) ajustados em `+95h` para fechar `490h` (`R$ 24.500,00`).<br>**Regra de EV:** regra única `0/100` por pacote folha.<br>**AC Oficial:** unificado em **`493,5h` (`R$ 24.675,00`)** = `350,0h` planejadas até a AV1 (`S1–S10`) + `143,5h` reais apontadas pós-AV1 (`74,5h` SR2 + `57,0h` SR3 + `12,0h` SR4), consumindo **`3,5h` (`R$ 175,00`)** da Reserva de Contingência de `48,0h`. | 🟢 Aplicada em toda a documentação em revisão de 08/12/2026. |

---

## 2. Trilha de Reconciliação da Apuração de Horas (AC) — CR-06

Para eliminar qualquer ambiguidade para auditoria externa e seguir a diretriz oficial de que **as horas até a AV1 entram como planejadas** (`350,0h` = `10 semanas × 35h/semana`, equivalentes a `50,0h/membro` nas semanas S1–S10), registra-se a substituição formal das séries anteriores pela série oficial única de **`493,5 horas` (`R$ 24.675,00`)**:

| Período / Marco | Data de Corte | Registro Anterior (Substituído) | Registro Oficial Unificado (CR-06) | Composição Nominal | Motivo da Substituição |
|---|:---:|---|---|---|---|
| **Marco 1 (SR1 — AV1)** | 05/10/2026 | `204,0h` (`R$ 10.200,00`) no texto anterior / `36,0h` em rascunho intermediário | **350,0h** (**R$ 17.500,00**) | **Planejado S1–S10 (`50,0h/membro × 7`):** `350,0h` (inclui `9h/membro` de maratona Overleaf 04/10 e alinhamentos síncronos de M1 da GPTI dentro do bloco planejado até AV1) | Regra de corte da disciplina ("as horas até a AV1 entram como planejadas"): consolida `PV = AC = 350,0h` na S10, eliminando tanto a subcontagem de rascunho (`36h`) quanto a estimativa avulsa anterior (`204h`). |
| **SR2 (Transição AV1)** | 02/11/2026 | `90,5h` no período (`294,5h` acum. com M1 antigo) / `74,5h` com `110,5h` acum. em rascunho | **74,5h** no período / **424,5h** acumuladas (**R$ 21.225,00**) | **PSW:** `46,5h` (Matheus `29,0h` + Bernardo `8,5h` + Luciano `9,0h`)<br>**GPTI:** `28,0h` (`4 × 7,0h` — maratona 27/10 + acompanhamento API) | Soma as horas nominais de PSW e o esforço síncrono estrito da GPTI (`7h/membro`) sobre a base fechada de `350,0h` da AV1. |
| **SR3 (Marco 2)** | 16/11/2026 | `367,5h` acumuladas (inconsistente com `204h`) / `171,5h` e `167,5h` em rascunhos | **57,0h** no período / **481,5h** acumuladas (**R$ 24.075,00**) | **PSW:** `45,0h` (Matheus `34,0h` + Bernardo `3,0h` + Luciano `8,0h`)<br>**GPTI:** `12,0h` (`4 × 3,0h` — reunião síncrona de apuração em 16/11) | Remove a soma duplicada da série antiga (`204h` + `44h` vs `28h` GPTI) e separa exatamente a reunião de 16/11 (`3h/membro`) da call final de 30/11 (`1h/membro`). |
| **SR4 / Encerramento** | 01/12/2026 | `179,5h` (`R$ 8.975,00`) exibido ao lado de `R$ 18.775,00` ("Linha de Base Teórica") | **12,0h** no período / **493,5h** acumuladas (**R$ 24.675,00**) | **PSW:** `8,0h` (Matheus `3,0h` em `3ecb59c` + Bernardo `2,0h` em `bd0f63d` + Luciano `3,0h` em `c9ef151`/`d97ad86`/`9cf7cc5`)<br>**GPTI:** `4,0h` (`4 × 1,0h` — call de fechamento em 30/11) | Elimina a segunda coluna ambígua (`R$ 18.775,00`) e consolida **493,5h (R$ 24.675,00)** como único Custo Real (`AC`) válido, com saldo excedente de **3,5h (R$ 175,00)** absorvido pela Reserva de Contingência (`48,0h` → `44,5h` restantes). |

> **Observação sobre o esforço síncrono da equipe GPTI:** Ao longo de todo o projeto, os quatro integrantes de Gerência de TI atuaram em reuniões síncronas, maratonas de documentação e decisões diretas totalizando exatamente **20,0 horas por integrante** (`80,0h` totais de GPTI: `9h` dentro do bloco planejado da AV1 + `7h` no SR2 + `3h` no SR3 + `1h` no SR4), evitando qualquer inflação por atividades individuais em ferramentas externas.
