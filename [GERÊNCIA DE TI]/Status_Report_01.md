# CENTRO FEDERAL DE EDUCAÇÃO TECNOLÓGICA CELSO SUCKOW DA FONSECA -- CEFET/RJ

Curso de Graduação

## GERÊNCIA DE PROJETOS DE TI

### SAVESTATE MARKET
**Status Report 01 — Marco 1 (M1)**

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

**Data de Status:** 05/10/2026 *(Data de corte oficial do Marco 1)*  
**Período Coberto:** Semanas 1 a 10 (01/08/2026 a 05/10/2026)  
**Commit Auditado na `main`:** `50a71da` *(03/10/2026, após `5509a36` "Versão AV1")*  
**Documento de Referência de Escopo:** `06_Relatorio_de_Verificacao_de_Escopo_Marco_1.md`  

Rio de Janeiro -- RJ  
2026

---

# Status Report 01 — Marco 1 (M1)

## 1. Situação Geral (Semáforo)

### 🟡 Semáforo: AMARELO (Aceite Condicional Recomendado)

**Justificativa Executiva:**  
A equipe atingiu com sucesso os objetivos de iniciação, especificação e prototipação da interface, entregando um protótipo frontend navegável operando sobre mock REST com `json-server` (`db.json` no commit `50a71da`). Foram executados e verificados os fluxos de cadastro/login em texto plano (`AuthLogin.jsx`), publicação básica de anúncios (`DropAsset.jsx`), pesquisa por texto e filtro por plataforma (`MarketFeed.jsx`) e envio/aceite/recusa de ofertas (`NegotiationDesk.jsx`).

Entretanto, o status é **AMARELO** em decorrência de 4 desvios técnicos impeditivos de um parecer verde pleno:
1. Ausência de catálogo estruturado `/games` no `db.json` e de cadastro assistido (EAP 4.2 e 4.3.1 / `ISS-01`, `ISS-02`);
2. Ausência do benchmark externo de preços na tela de detalhes do produto `ProductDetails.jsx` (EAP 4.5 / `ISS-05`);
3. Inexistência de entidade autônoma `/orders` após aceite de oferta (EAP 4.7 / `ISS-06`), além da falta de edição/exclusão de anúncios (`ISS-03`) e de filtros por preço/condição (`ISS-04`);
4. Ocorrência de *scope creep* (`CR-01` a `CR-03`: antecipação não homologada de Chat P2P RF08, Perfil/Reputação RF09 e Tickets RF10 antes do término do MVP).

---

## 2. Resumo das Entregas do Período (Semanas S1 a S10)

### 2.1 Gerenciamento e Escopo (GPTI)
- Elaboração e aprovação do **Termo de Abertura do Projeto (TAP)** e do **Plano do Projeto** (Artefatos 02 e 03);
- Estruturação da **EAP** e do **Dicionário da EAP** (Artefatos 04 e 05, reconciliados via `CR-06` para **490 horas** = `R$ 24.500,00`);
- Elaboração do **Business Case** e diagramação em LaTeX/Overleaf (projeto *Business Case - VF*, 04/10, ata em `atas/2026-10-04.md`);
- Estruturação inicial do quadro de acompanhamento no **Pipefy Kanban** e alinhamento via WhatsApp;
- Emissão do **Relatório de Verificação de Escopo do Marco 1** (`06_Relatorio_de_Verificacao_de_Escopo_Marco_1.md`).

### 2.2 Desenvolvimento do Protótipo (PSW — Commit `50a71da`)
- Stack frontend: React 18, Vite 5, Tailwind CSS v3 e layout mobile-first (`max-w-md`) com estética CRT;
- Cadastro e login em `AuthLogin.jsx` persistindo em `/profiles` (`json-server`, senhas em texto plano nesta fase de protótipo);
- Formulário `DropAsset.jsx` com campo de título em texto livre, checklist de conservação (`has_box`, `has_manual`, `is_functional`) e upload de imagem em base64;
- `MarketFeed.jsx` com 5 anúncios iniciais, busca textual simples e botões de filtro por plataforma (`ALL`, `SNES`, `N64`, `PS1`, `PS2`, `XBOX`, `SWITCH`);
- `NegotiationDesk.jsx` com propostas, contrapropostas, aceite/recusa e troca de mensagens (`/messages`).

---

## 3. Análise de Valor Agregado (EVA) — Marco 1 (Regra 0/100 por Pacote da EAP)

> [!NOTE]
> **Regras Oficiais de Apuração (CR-06 e Diretriz AV1):**  
> 1. **Linha de Base Reconciliada (`490h`):** Todos os 34 pacotes folha de `05_Dicionario_da_EAP.md` somam **490,0 horas** (`BAC = R$ 24.500,00` a `R$ 50,00/h`).  
> 2. **Horas até a AV1 entram como planejadas:** Nas semanas S1–S10 (`01/08/2026` a `05/10/2026`), aplicam-se as horas planejadas (`10 sem. × 35h/sem. = 350,0h`), resultando em **`PV = AC = 350,0h = R$ 17.500,00`**. A partir de `06/10/2026` (ciclo SR2 em diante), passam a valer estritamente as horas reais registradas nominalmente.  
> 3. **Regra Única de EV (`0/100`):** Apenas os **16 pacotes folha 100% concluídos** na verificação de `50a71da` (`1.1`, `1.2`, `2.1`–`2.4`, `3.1`, `3.2`, `3.4`, `4.1.1`, `4.1.2`, `4.3.2`, `4.4.1`, `4.4.3`, `4.6.1`, `4.6.2` = **212,0h**) creditam valor. Pacotes reprovados (`3.3`, `4.2.x`, `4.3.1`, `4.3.3`, `4.4.2`, `4.5.x`, `4.7.x`), contínuos até o fechamento (`1.3`, `1.4`) e testes finais (`5.x`) creditam `R$ 0,00` neste corte.

### 3.1 Parâmetros e Indicadores de Desempenho

| Indicador | Sigla | Valor Apurado | Memória de Cálculo / Interpretação |
|---|:---:|:---:|---|
| **Orçamento no Término** | $ONT$ ($BAC$) | **R$ 24.500,00** | Custo total planejado da EAP reconciliada (`490,0h × R$ 50,00/h`). |
| **Valor Planejado** | $VP$ ($PV$) | **R$ 17.500,00** | Alocação planejada de S1–S10 (`10 sem. × 35h/sem. = 350,0h × R$ 50,00/h`). |
| **Valor Agregado** | $VA$ ($EV$) | **R$ 10.600,00** | Soma pela regra **0/100** dos 16 pacotes folha concluídos (`212,0h × R$ 50,00/h`). |
| **Custo Real** | $CR$ ($AC$) | **R$ 17.500,00** | Horas até a AV1 entram conforme o planejado (`350,0h × R$ 50,00/h`). |
| **Variação de Custo** | $VC$ ($CV$) | **-R$ 6.900,00** | $VA - CR = 10.600 - 17.500$ (Desvio negativo pelas falhas nos pacotes de M1). |
| **Variação de Prazo** | $VPr$ ($SV$) | **-R$ 6.900,00** | $VA - VP = 10.600 - 17.500$ (Entregas pendentes `ISS-01` a `ISS-06` e pacotes contínuos `1.3`/`1.4`). |
| **Índice de Custo** | $IDC$ ($CPI$) | **0,61** | $VA / CR = 10.600 / 17.500$ (`0,6057`). |
| **Índice de Prazo** | $IDP$ ($SPI$) | **0,61** | $VA / VP = 10.600 / 17.500$ (`60,6%` do planejado agregado até AV1). |
| **Estimativa p/ Término (Típica)** | $EPT_{\text{típ}}$ | **R$ 22.948,11** | Se mantido o índice atual: $(ONT - VA) / IDC = 13.900 / 0,605714$. |
| **Estimativa no Término (Típica)** | $ENT_{\text{típ}}$ | **R$ 40.448,11** | $CR + EPT_{\text{típ}}$ (Projeção crítica caso não haja correção de rota). |
| **Estimativa p/ Término (Atípica)** | $EPT_{\text{atíp}}$ | **R$ 13.900,00** | Saldo restante ao ritmo planejado: $ONT - VA$ (`278,0h × R$ 50,00/h`). |
| **Estimativa no Término (Atípica)** | $ENT_{\text{atíp}}$ | **R$ 31.400,00** | $CR + (ONT - VA)$ (Cenário de retomada após ajuste de escopo pós-M1). |

### 3.2 Análise Interpretativa do EVA
- **Desempenho de Prazo e Custo ($SPI = CPI = 0,61$):** Como as horas até a AV1 entram como planejadas (`AC = PV = 350h`), ambos os índices refletem diretamente os pacotes que falharam na regra `0/100` (`3.3`, `4.2.1`, `4.2.2`, `4.3.1`, `4.3.3`, `4.4.2`, `4.5`, `4.7`), somados aos pacotes contínuos de gerenciamento/riscos (`1.3` = `85h`, `1.4` = `30h`) ainda em andamento no corte de `05/10/2026`.
- **Ação Corretiva Imediata:** Redirecionar integralmente a equipe PSW para fechar `ISS-01` a `ISS-06` nas Sprints S11–S12 (revertendo a dispersão causada por `CR-01` a `CR-03`) e instituir apontamento nominal de horas reais a partir de `06/10/2026`.

---

## 4. Alocação das Horas até a AV1 (Semanas S1 a S10 — Série Oficial CR-06)

Conforme diretriz da disciplina e registro `CR-06` (`09_Registro_de_Mudancas_CR.md`), até o corte da AV1 (`05/10/2026`) **as horas realizadas entram exatamente como planejadas** na matriz semanal (`3.3.1` de `03_Plano_do_Projeto.md`: `5,0h/sem. × 10 semanas = 50,0h/integrante`, totalizando **350,0h = R$ 17.500,00**).

| Subequipe / Membro | Papel / Participação Principal até M1 (S1–S10) | Horas Planejadas = AC (S1–S10) | Custo Contabilizado (R$ 50/h) |
|---|---|:---:|:---:|
| **Gustavo Andrade de Souza** (GP / GPTI) | `1.2` Plano do Projeto, `2.3` Priorização, `1.3` Acompanhamento (inclui `9,0h` síncronas: maratona Overleaf 04/10 `4h` + alinhamentos M1 `5h`) | 50,0h | R$ 2.500,00 |
| **Letícia Mendonça dos Santos** (GPTI) | `2.1` Requisitos, `2.2` Escopo, `1.3` Acompanhamento (inclui `9,0h` síncronas em 04/10 e alinhamentos M1) | 50,0h | R$ 2.500,00 |
| **Maria Clara Mousinho de Salles** (GPTI) | `1.1` TAP, `2.4` Critérios de Aceite, `1.3` Acompanhamento (inclui `9,0h` síncronas em 04/10 e alinhamentos M1) | 50,0h | R$ 2.500,00 |
| **Rafael Barrionuevo de Souza** (GPTI) | `3.1` Arquitetura Inicial, `1.4` Riscos (inclui `9,0h` síncronas em 04/10 e auditoria M1) | 50,0h | R$ 2.500,00 |
| **Subtotal GPTI** | **4 integrantes (bloco planejado S1–S10; `36,0h` em sessões síncronas)** | **200,0h** | **R$ 10.000,00** |
| **Bernardo Dias Borio** (PSW) | `3.3` Modelagem, `4.2.2` Carga inicial, protótipo inicial M1 (`50a71da`) | 50,0h | R$ 2.500,00 |
| **Luciano Cunha Damaso Mello** (PSW) | `3.4` Navegação, `4.2.1` Catálogo, `4.3.x` Anúncios (`50a71da`) | 50,0h | R$ 2.500,00 |
| **Matheus Dinis Francellino** (PSW) | `3.2` Protótipo UI, `4.1.x` Usuários, `4.4.x` Pesquisa/Descoberta (`50a71da`) | 50,0h | R$ 2.500,00 |
| **Subtotal PSW** | **3 desenvolvedores (bloco planejado S1–S10)** | **150,0h** | **R$ 7.500,00** |
| **TOTAL GERAL (M1 / AV1)** | **7 integrantes da equipe (`PV = AC` até 05/10/2026)** | **350,0h** | **R$ 17.500,00** |

*Nota: A partir de 06/10/2026 (Semanas S11 em diante), encerrado o bloco da AV1, o apontamento de custo real passa a computar exclusivamente as horas nominais de sessões/commits da PSW e as reuniões síncronas da GPTI.*

---

## 5. Registro de Questões em Aberto (Issues Log Marco 1)

| ID | Pacote | Descrição da Não-Conformidade | Responsável | Prazo Acordado |
|:---:|:---:|---|:---:|:---:|
| **ISS-01** | EAP 4.2 | Ausência da coleção `/games` no `db.json` com carga inicial de 20 títulos. | Luciano / Bernardo | 17/10/2026 |
| **ISS-02** | EAP 4.3.1 | `DropAsset.jsx` usa texto livre em vez de seleção estruturada por catálogo. | Luciano | 17/10/2026 |
| **ISS-03** | EAP 4.3.3 | Falta de interface e botões para edição e exclusão de anúncios do vendedor. | Luciano | 24/10/2026 |
| **ISS-04** | EAP 4.4.2 | Filtros de busca restritos a botões de plataforma, sem preço e condição. | Matheus | 17/10/2026 |
| **ISS-05** | EAP 4.5 | Benchmark de preços inexistente na tela `ProductDetails.jsx`. | Bernardo | 24/10/2026 |
| **ISS-06** | EAP 4.7 | Aceite de oferta não gera registro autônomo em `/orders` ou `/transactions`. | Luciano | 24/10/2026 |

---

## 6. Próximos Passos para o Período S11–S12 (Status Report 2)

1. Prioridade absoluta na resolução das questões **ISS-01 a ISS-06** até as datas-limite definidas;
2. Conectar a consulta de benchmark externo (CheapShark) para atender ao requisito diferencial RF05 (EAP 4.5);
3. Incorporar edição e exclusão de anúncios do vendedor (`ISS-03`) e coleção dedicada de pedidos (`ISS-06`);
4. Planejar e iniciar a migração da API para Node.js/Express + PostgreSQL e instaurar apontamento nominal semanal de horas por integrante a partir de 06/10/2026.
