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

**Professor:** Diogo Silveira Mendonça  

**Data de Status:** 02/11/2026 *(Data de corte do ciclo de transição e início da AV2)*  
**Período Coberto:** Semanas 11 e 12 (06/10/2026 a 02/11/2026)  
**Documento de Acompanhamento Vinculado:** 07_Relatorio_de_Acompanhamento_e_Avanco_Marco_2.md  

Rio de Janeiro -- RJ  
2026

---

# Status Report 02 — Transição e Resolução AV1

## 1. Situação Geral (Semáforo)

### 🟢 Semáforo: VERDE (Recuperação do Cronograma e Resolução de Ressalvas)

**Justificativa Executiva:**  
A equipe recuperou com vigor o alinhamento com a Linha de Base do MVP durante as semanas 11 e 12. Todas as 6 não-conformidades herdadas do Marco 1 (Questões **ISS-01 a ISS-06**) foram integralmente resolvidas no código-fonte. Destacam-se a integração da API de benchmark externo de preços (CheapShark + AwesomeAPI), a estruturação do catálogo com 22 títulos de jogos, a implementação do checkout com PIX simulado e o início do desenvolvimento da **API REST própria em Node.js/Express com autenticação JWT**, eliminando a dependência do mock server.

---

## 2. Resumo das Entregas do Período (Semanas S11 e S12)

### 2.1 Ações de Gerenciamento (GPTI)
- Análise crítica da devolutiva da AV1 do professor Diogo Mendonça;
- Maratona síncrona em 27/10 para revisão estrutural e commit (`bfe79df`) dos 6 artefatos homologados;
- Reuniões semanais e acompanhamento ágil via WhatsApp focadas no fechamento imediato das pendências da AV1;
- Manutenção do backlog no Pipefy Kanban e alinhamento com a PSW para transição de arquitetura.

### 2.2 Entregas de Desenvolvimento (PSW)
- **ISS-01 e ISS-02 (Catálogo Base & Cadastro Assistido):** Inclusão de 22 jogos estruturados no `db.json` e reformulação do `DropAsset.jsx` com seleção guiada por `<select>` categorizado por plataforma;
- **ISS-03 (Gestão de Anúncios):** Criação do componente `OwnerActions.jsx` e rota `/sell/:id/edit`, permitindo ao vendedor atualizar ou excluir seus anúncios ativos com validação de titularidade;
- **ISS-04 (Filtros de Busca):** Refinamento do `MarketFeed.jsx` com filtros reativos e criação do módulo de alertas de preço-alvo (`PriceAlertBox.jsx`);
- **ISS-05 (Benchmark de Preços):** Desenvolvimento de `priceReference.js` integrado à API da CheapShark e conversão cambial em tempo real (AwesomeAPI USD→BRL), exibido dinamicamente no `PriceBenchmark.jsx`;
- **ISS-06 (Transações e Pedidos):** Criação do carrinho de compras (`CartContext.jsx`), tela de `Checkout.jsx` com geração de PIX simulado "copia e cola" e persistência da coleção `orders`;
- **Início da API Própria (Marco 2):** Criação do servidor Express em `server/`, rotas de cadastro/login com hash bcrypt, emissão de tokens JWT (Passport), validação Zod no servidor e primeiros testes de integração (`api.test.mjs`).

---

## 3. Análise de Valor Agregado (EVA) — Status Report 02

### 3.1 Parâmetros e Indicadores de Desempenho Acumulados

| Indicador | Sigla | Valor Apurado | Significado / Interpretação |
|---|:---:|:---:|---|
| **Orçamento no Término** | $BAC$ | R$ 24.500,00 | Custo total planejado de esforço (490h × R$ 50,00/h). |
| **Valor Planejado** | $PV$ | R$ 21.000,00 | Esforço previsto para as 12 semanas acumuladas (420h × R$ 50,00/h). |
| **Valor Agregado** | $EV$ | R$ 19.000,00 | Valor das entregas fisicamente concluídas (~90% do escopo do MVP consolidado). |
| **Custo Real Acumulado** | $AC$ | R$ 14.725,00 | Esforço real total despendido (294,5h acumuladas × R$ 50,00/h). |
| **Variação de Custo** | $CV$ | **+R$ 4.275,00** | $EV - AC > 0$ (Economia expressiva de esforço decorrente de produtividade com IA). |
| **Variação de Prazo** | $SV$ | **-R$ 2.000,00** | $EV - PV$ (Desvio de prazo reduzido em mais de 67% em relação ao Marco 1). |
| **Índice de Custo** | $CPI$ | **1,29** | $EV / AC$ (Para cada R$ 1,00 gasto, foram gerados R$ 1,29 de valor agregado). |
| **Índice de Prazo** | $SPI$ | **0,90** | $EV / PV$ (Forte recuperação de cronograma, saindo de 0,65 em M1 para 0,90). |

### 3.2 Análise Interpretativa do EVA
- **Recuperação de Cronograma ($SPI = 0,90$):** O esforço concentrado em maratonas de desenvolvimento (dias 28, 30 e 31/10 e 02/11) permitiu eliminar os atrasos da AV1 e antecipar entregas críticas do Marco 2 (API Express, Checkout e Autenticação JWT).
- **Eficiência Orçamentária ($CPI = 1,29$):** O projeto mantém folga orçamentária consistente ($CV = +\text{R\$ } 4.275,00$). A cooperação técnica via pair programming e o uso de IA permitiram entregar funcionalidades complexas com menos horas do que a estimativa tradicional.

---

## 4. Apontamento de Horas Reais (AC) no Período S11–S12

| Integrante | Papel | Atividades no Período S11–S12 | Horas (AC) | Custo Real (R$ 50/h) |
|---|---|---|:---:|:---:|
| **Matheus Dinis Francellino** | Dev / PSW | Formulários Zod (5h), TanStack Query (7h), Notificações/Alertas (6h), API Express JWT (10h), README (1h) | 29,0h | R$ 1.450,00 |
| **Bernardo Dias Borio (Bygarde)** | Dev / PSW | Pair programming em catálogo/benchmark (5,5h), Implementação CheapShark + câmbio + `PriceBenchmark` (3h) | 8,5h | R$ 425,00 |
| **Luciano Cunha Damaso Mello** | Dev / PSW | Checkout com PIX, carrinho (`d43fc9c`) e melhorias no fluxo de endereço (`6c3b767`) | 9,0h | R$ 450,00 |
| **Gustavo Andrade de Souza** | GP / GPTI | Maratona de artefatos pós-AV1 (27/10), alinhamento ágil e acompanhamento das pendências | 11,0h | R$ 550,00 |
| **Letícia Mendonça dos Santos** | Gerência / GPTI | Revisão de escopo dos 6 artefatos, alinhamento com a PSW e controle Pipefy | 11,0h | R$ 550,00 |
| **Maria Clara Mousinho de Salles** | Gerência / GPTI | Validação dos critérios de aceite das issues ISS-01 a ISS-06 | 11,0h | R$ 550,00 |
| **Rafael Barrionuevo de Souza** | Gerência / GPTI | Monitoramento de riscos de integração externa e planejamento de testes da API | 11,0h | R$ 550,00 |
| **Subtotal Período S11–S12** | **7 integrantes** | — | **90,5h** | **R$ 4.525,00** |
| **Acumulado M1 (S1–S10)** | **7 integrantes** | — | **204,0h** | **R$ 10.200,00** |
| **TOTAL ACUMULADO (AC)** | **7 integrantes** | **Semanas S1 a S12** | **294,5h** | **R$ 14.725,00** |

*\*Nota: Horas de Luciano Damaso consolidadas com base no apontamento nominal oficial (sessões de 27/10: 3h, 31/10: 2h e 02/11: 4h).*

---

## 5. Fechamento das Questões da AV1 (Issues Log)

| ID | Pacote | Descrição da Não-Conformidade | Situação no SR1 | Solução Adotada (SR2) | Situação Atual |
|:---:|:---:|---|:---:|---|:---:|
| **ISS-01** | EAP 4.2 | Ausência de coleção de jogos com 20 títulos. | 🔴 Aberta | Coleção `games` populada com 22 títulos e capas no backend. | 🟢 **Encerrada** |
| **ISS-02** | EAP 4.3.1 | Texto livre em `DropAsset.jsx`. | 🔴 Aberta | Seleção guiada por `<select>` estruturado por plataforma. | 🟢 **Encerrada** |
| **ISS-03** | EAP 4.3.3 | Sem edição/exclusão de anúncios ativos. | 🔴 Aberta | Componente `OwnerActions.jsx` e rota `/sell/:id/edit`. | 🟢 **Encerrada** |
| **ISS-04** | EAP 4.4.2 | Filtros de busca restritos a plataforma. | 🔴 Aberta | Filtros aprimorados e sistema de alertas de preço-alvo. | 🟢 **Encerrada** |
| **ISS-05** | EAP 4.5 | Sem benchmark de preços na tela do produto. | 🔴 Aberta | CheapShark + AwesomeAPI integrados no `PriceBenchmark.jsx`. | 🟢 **Encerrada** |
| **ISS-06** | EAP 4.7 | Falta de registro autônomo de pedidos. | 🔴 Aberta | Módulo de Checkout, pedidos (`orders`) e PIX simulado. | 🟢 **Encerrada** |

---

## 6. Próximos Passos para o Período S13–S14 (Status Report 3)

1. Concluir a migração da persistência do backend para banco relacional **PostgreSQL**;
2. Implementar a camada administrativa (`/admin/*`) para moderação de tickets, denúncias e reembolsos;
3. Aplicar medidas de segurança e proteção no backend (rate limiting, headers de segurança, testes de segurança);
4. Executar a suíte de testes automatizados de integração (`api.test.mjs`, `seguranca.test.mjs`, `catalog.test.mjs`);
5. Consolidar a documentação final de encerramento do Marco 2 e da disciplina.

