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

**Professor:** Diogo Silveira Mendonça  

**Data de Status:** 05/10/2026 *(Data de corte oficial do Marco 1)*  
**Período Coberto:** Semanas 1 a 10 (01/08/2026 a 05/10/2026)  
**Documento de Referência de Escopo:** 06_Relatorio_de_Verificacao_de_Escopo_Marco_1.md  

Rio de Janeiro -- RJ  
2026

---

# Status Report 01 — Marco 1 (M1)

## 1. Situação Geral (Semáforo)

### 🟡 Semáforo: AMARELO (Aceite Condicional)

**Justificativa Executiva:**  
A equipe atingiu com sucesso os objetivos de iniciação, especificação e prototipação da interface, entregando uma plataforma frontend funcional e responsiva operando sobre mock REST com `json-server`. Foram validados os fluxos de autenticação local (EAP 4.1), publicação básica de anúncios com diagnóstico de conservação física (EAP 4.3), busca textual e filtro de plataforma no feed (EAP 4.4) e a mesa de negociação P2P (EAP 4.6).

Entretanto, o status é **AMARELO** em decorrência de 4 não-conformidades técnicas impeditivas de um parecer verde pleno:
1. Ausência de catálogo estruturado de jogos no `db.json` (EAP 4.2 / ISS-01 e ISS-02);
2. Ausência do benchmark de preços na tela de detalhes do produto (EAP 4.5 / ISS-05);
3. Inexistência de entidade autônoma de pedidos/transações após aceite de oferta (EAP 4.7 / ISS-06);
4. Ocorrência de *scope creep* (antecipação não homologada de Chat P2P, Reputação e Tickets).

---

## 2. Resumo das Entregas do Período (Semanas S1 a S10)

### 2.1 Gerenciamento e Escopo (GPTI)
- Elaboração e aprovação do **Termo de Abertura do Projeto (TAP)** e do **Plano do Projeto** (Artefatos 02 e 03);
- Estruturação da **EAP** e do **Dicionário da EAP** (Artefatos 04 e 05);
- Elaboração do **Business Case** e diagramação em LaTeX/Overleaf (projeto *Business Case - VF*, 04/10);
- Setup do quadro de acompanhamento no **Pipefy Kanban** e alinhamento ágil contínuo via WhatsApp;
- Emissão e formalização do **Relatório de Verificação de Escopo do Marco 1** (Artefato 06).

### 2.2 Desenvolvimento do Protótipo (PSW)
- Definição da stack frontend: React 18, Vite 5, Tailwind CSS v3 e layout mobile-first;
- Identidade visual neo-noir / cyberpunk CRT com classes temáticas e overlay;
- Módulo de login e registro de operador com persistência em `profiles` (`json-server`);
- Formulário de anúncio `DropAsset.jsx` com checklist físico de mídia (caixa, manual, teste);
- Feed de anúncios com filtro por plataforma (`CART`, `DISC`) e busca textual;
- Mesa de negociação `NegotiationDesk.jsx` com propostas, contrapropostas e recusa.

---

## 3. Análise de Valor Agregado (EVA) — Marco 1

### 3.1 Parâmetros e Indicadores de Desempenho

| Indicador | Sigla | Valor Apurado | Significado / Interpretação |
|---|:---:|:---:|---|
| **Orçamento no Término** | $BAC$ | R$ 24.500,00 | Custo total planejado de esforço (490h × R$ 50,00/h). |
| **Valor Planejado** | $PV$ | R$ 17.500,00 | Esforço previsto para as 10 primeiras semanas (350h × R$ 50,00/h). |
| **Valor Agregado** | $EV$ | R$ 11.375,00 | Valor das entregas fisicamente concluídas (~65% das entregas previstas para M1). |
| **Custo Real** | $AC$ | R$ 10.200,00 | Esforço real despendido no período (204h incorridas × R$ 50,00/h). |
| **Variação de Custo** | $CV$ | **+R$ 1.175,00** | $EV - AC > 0$ (Economia de 10,3% sobre o esforço incorrido). |
| **Variação de Prazo** | $SV$ | **-R$ 6.125,00** | $EV - PV < 0$ (Desvio negativo decorrente das pendências do MVP). |
| **Índice de Custo** | $CPI$ | **1,12** | $EV / AC$ (Cada R$ 1,00 gasto gerou R$ 1,12 de valor agregado). |
| **Índice de Prazo** | $SPI$ | **0,65** | $EV / PV$ (Ritmo de agregação física abaixo do planejado para a baseline M1). |

### 3.2 Análise Interpretativa do EVA
- **Desempenho de Custo ($CPI = 1,12$):** A equipe operou dentro do orçamento previsto, com custo real abaixo do valor gerado graças ao uso de ferramentas modernas e comunicação direta via WhatsApp.
- **Desempenho de Prazo ($SPI = 0,65$):** O desvio de prazo reflete com exatidão as pendências apontadas nas issues ISS-01 a ISS-06. Parte do esforço da PSW foi disperso em funcionalidades pós-MVP (chat, reputação, tickets), deixando o catálogo e o benchmark pendentes na data de corte.

---

## 4. Apontamento de Horas Reais (AC) — Semanas S1 a S10

| Subequipe / Membro | Atividades Principais no Marco 1 | Horas (AC) | Custo Real (R$ 50/h) |
|---|---|:---:|:---:|
| **Gustavo Andrade de Souza** (GP) | TAP, Plano do Projeto, Setup Pipefy, Relatório Marco 1 | 21,0h | R$ 1.050,00 |
| **Letícia Mendonça dos Santos** | Requisitos, Escopo, Maratona Business Case Overleaf | 21,0h | R$ 1.050,00 |
| **Maria Clara Mousinho de Salles** | TAP, Critérios de Aceite, Dicionário da EAP | 21,0h | R$ 1.050,00 |
| **Rafael Barrionuevo de Souza** | Matriz de Riscos, Arquitetura Inicial, Auditoria M1 | 21,0h | R$ 1.050,00 |
| **Subtotal GPTI** | **4 integrantes da gerência** | **84,0h** | **R$ 4.200,00** |
| **Bernardo Dias Borio** (PSW) | Modelagem inicial de dados, apoio a telas e mock server | 40,0h | R$ 2.000,00 |
| **Luciano Cunha Damaso Mello** (PSW) | Estruturação de navegação, layout base e fluxo de ofertas | 40,0h | R$ 2.000,00 |
| **Matheus Dinis Francellino** (PSW) | Telas de autenticação, feed, perfil e integração json-server | 40,0h | R$ 2.000,00 |
| **Subtotal PSW** | **3 desenvolvedores** | **120,0h** | **R$ 6.000,00** |
| **TOTAL GERAL (AC)** | **7 integrantes da equipe** | **204,0h** | **R$ 10.200,00** |

---

## 5. Registro de Questões em Aberto (Issues Log Marco 1)

| ID | Pacote | Descrição da Não-Conformidade | Responsável | Prazo Acordado |
|:---:|:---:|---|:---:|:---:|
| **ISS-01** | EAP 4.2 | Ausência da coleção `/games` no `db.json` com carga inicial de 20 títulos. | Luciano / Bernardo | 17/10/2026 |
| **ISS-02** | EAP 4.3.1 | `DropAsset.jsx` usa texto livre em vez de seleção estruturada por catálogo. | Luciano | 17/10/2026 |
| **ISS-03** | EAP 4.3.3 | Falta de interface e botões para edição e exclusão de anúncios do vendedor. | Luciano | 24/10/2026 |
| **ISS-04** | EAP 4.4.2 | Filtros de busca restritos a botões de plataforma, sem preço e condição. | Matheus | 17/10/2026 |
| **ISS-05** | EAP 4.5 | Benchmark de preços inexistente na tela `ProductDetails.jsx`. | Bernardo | 24/10/2026 |
| **ISS-06** | EAP 4.7 | Aceite de oferta não gera registro autônomo na coleção de pedidos/transações. | Luciano | 24/10/2026 |

---

## 6. Próximos Passos para o Período S11–S12 (Status Report 2)

1. Prioridade absoluta na resolução das questões **ISS-01, ISS-02 e ISS-05** na primeira sprint pós-M1;
2. Conectar a consulta de benchmark externo (CheapShark) para atender ao requisito diferencial RF05;
3. Incorporar botões de edição e exclusão nos anúncios do vendedor (ISS-03);
4. Planejar a arquitetura da API própria em Node.js/Express para substituir o `json-server` no Marco 2.

