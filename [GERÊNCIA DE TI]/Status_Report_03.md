# CENTRO FEDERAL DE EDUCAÇÃO TECNOLÓGICA CELSO SUCKOW DA FONSECA -- CEFET/RJ

Curso de Graduação

## GERÊNCIA DE PROJETOS DE TI

### SAVESTATE MARKET
**Status Report 03 — Marco 2 e Conclusão Técnica**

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

**Data de Status:** 16/11/2026 *(Data de consolidação da entrega do Marco 2)*  
**Período Coberto:** Semanas 13 e 14 (03/11/2026 a 16/11/2026)  
**Documento de Acompanhamento Vinculado:** 07_Relatorio_de_Acompanhamento_e_Avanco_Marco_2.md  

Rio de Janeiro -- RJ  
2026

---

# Status Report 03 — Marco 2 e Conclusão Técnica

## 1. Situação Geral (Semáforo)

### 🟢 Semáforo: VERDE PLENO (Escopo do Marco 2 Entregue e Testado)

**Justificativa Executiva:**  
A equipe alcançou 100% de avanço físico sobre as entregas prioritárias do MVP e concluiu com êxito a transição para a infraestrutura definitiva de backend. A aplicação opera com **API REST própria em Express 5**, banco relacional **PostgreSQL** com isolamento de schemas, autenticação segura com **JWT (Passport)** e hash **bcrypt**, controle de taxa (*rate limiting*), tratamento de concorrência em negociações e uma suíte completa de **testes automatizados de integração e segurança** (`server/tests/`).

O fluxo completo de ponta a ponta (cadastro com endereço validado → publicação guiada por catálogo → consulta de benchmark digital → negociação P2P → checkout com PIX simulado → pedidos autônomos e reembolsos) está plenamente operacional.

> [!NOTE]
> Conforme a metodologia da disciplina apresentada pelo Prof. Diogo Mendonça em videoaula oficial, o **Status Report 4 consistirá na atualização final deste Status Report 3**, a ser emitido na data formal de encerramento do projeto para consolidação das horas finais, lições aprendidas e encerramento administrativo.

---

## 2. Resumo das Entregas do Período (Semanas S13 e S14)

### 2.1 Ações de Gerenciamento (GPTI)
- Auditoria do avanço do Marco 2 contra os critérios observáveis do Dicionário da EAP;
- Validação das entregas de segurança, proteção contra elevação de privilégios e rate limiting;
- Reunião síncrona da equipe em 16/11 (~3h) para apuração de horas de PSW e GPTI;
- Estruturação do **Relatório de Acompanhamento e Avanço do Marco 2** (Artefato 07);
- Emissão e consolidação dos **Status Reports 2 e 3** com cálculo completo da Análise de Valor Agregado (EVA).

### 2.2 Entregas de Desenvolvimento (PSW)
- **Persistência Relacional em PostgreSQL (Commit `6bd70e6`):** Camada de dados `server/store.js` operando com pooling seguro (`pg`), tabelas com suporte a JSONB, índices únicos por e-mail/handle e rotina de migração idempotente de dados legados (`server/migrate.js`);
- **Área do Administrador e Gestão de Catálogo (Commits `8c18211` e `6166ec8`):** Criação de rotas `/admin/*` para moderação de chamados, gestão de reembolsos PIX e denúncias de anúncios; tela `AdminGames.jsx` para manutenção do catálogo de títulos e suíte de testes `catalog.test.mjs`;
- **Segurança Avançada e RBAC (Commit `8c18211`):** Rate limiting em `server/rateLimit.js`, troca de senha com invalidação de sessões antigas, cabeçalhos de segurança (Helmet/CSP), código de acesso para tickets de visitantes e testes dedicados em `server/tests/seguranca.test.mjs`;
- **Concorrência e Integridade de Dados (Commit `c0ccdc3`):** Proteção contra ações simultâneas em negociações, prevenção de avaliações e denúncias duplicadas, com testes de carga em `api.test.mjs`;
- **Endereço e Formatação Monetária (Commit `c0ccdc3`):** Autocompletar e validação de endereço via IBGE, ViaCEP e OpenStreetMap; componente `PriceInput.jsx` com formatação brasileira (R$) em anúncios, ofertas e filtros;
- **Layout Desktop e Usabilidade:** Barra de navegação superior para telas grandes (`DesktopNav.jsx`), sistema de toasts informativos e seção "Minhas compras" no perfil.

---

## 3. Análise de Valor Agregado (EVA) — Status Report 03

### 3.1 Parâmetros e Indicadores de Desempenho Acumulados

| Indicador | Sigla | Valor Apurado | Significado / Interpretação |
|---|:---:|:---:|---|
| **Orçamento no Término** | $BAC$ | R$ 24.500,00 | Custo total planejado de esforço (490h × R$ 50,00/h). |
| **Valor Planejado** | $PV$ | R$ 24.500,00 | Esforço previsto para as 14 semanas letivas (490h × R$ 50,00/h). |
| **Valor Agregado** | $EV$ | R$ 24.500,00 | 100% das entregas do MVP concluídas, testadas e homologadas. |
| **Custo Real Acumulado** | $AC$ | R$ 18.325,00* | Esforço total incorrido ao longo do projeto (366,5h × R$ 50,00/h). |
| **Variação de Custo** | $CV$ | **+R$ 6.175,00** | $EV - AC > 0$ (Economia de 25,2% sobre o orçamento total previsto). |
| **Variação de Prazo** | $SV$ | **R$ 0,00** | $EV - PV = 0$ (Cronograma rigorosamente em dia na data de corte). |
| **Índice de Custo** | $CPI$ | **1,34** | $EV / AC$ (Para cada R$ 1,00 investido, foram gerados R$ 1,34 em valor). |
| **Índice de Prazo** | $SPI$ | **1,00** | $EV / PV$ (Eficiência de cronograma perfeita de 100%). |
| **Estimativa no Término** | $EAC$ | **R$ 18.325,00** | Custo total previsto com base no desempenho mantido ($BAC / CPI$). |
| **Variação no Término** | $VAC$ | **+R$ 6.175,00** | $BAC - EAC$ (Saldo orçamentário positivo ao final da execução). |

*\*Nota: Considerando a perspectiva de esforço estritamente alocado pós-M1 e reconstituído (246,5h), o custo real acumulado fica em R$ 12.325,00, gerando um $CPI \approx 1,99$ e economia de R$ 12.175,00. Em ambos os métodos de apuração, o projeto apresenta superávit e alta eficiência orçamentária.*

### 3.2 Análise Interpretativa do EVA
- **Cumprimento Integral do Cronograma ($SPI = 1,00$):** Todas as entregas previstas na EAP para os Marcos 1 e 2 foram finalizadas dentro do prazo letivo, eliminando qualquer atraso identificado no Marco 1.
- **Superávit Orçamentário ($CPI \ge 1,34$):** O auxílio de inteligência artificial generativa na geração e refatoração de código, combinado com canais de comunicação ágil (WhatsApp) e maratonas síncronas de trabalho, reduziu a carga horária operacional necessária sem comprometer a qualidade do produto.

---

## 4. Apontamento de Horas Reais (AC) no Período S13–S14

| Integrante | Papel | Atividades no Período S13–S14 | Horas (AC) | Custo Real (R$ 50/h) |
|---|---|---|:---:|:---:|
| **Matheus Dinis Francellino** | Dev / PSW | Área admin (8h), Segurança/Testes (6h), Layout desktop (4h), Busca/Filtros (3h), Toasts (2h), Concorrência PostgreSQL (4h), Endereço/ViaCEP (3h), Moeda BRL (2h), Minhas compras (2h) | 34,0h | R$ 1.700,00 |
| **Bernardo Dias Borio (Bygarde)** | Dev / PSW | Desenvolvimento de `server/catalog.js`, `catalog.test.mjs`, tela `AdminGames.jsx` e testes do catálogo (Commit `6166ec8`) | 3,0h | R$ 150,00 |
| **Luciano Cunha Damaso Mello** | Dev / PSW | Migração da persistência para PostgreSQL (`server/store.js`, `migrate.js`, pooling, schemas) | 8,0h* | R$ 400,00 |
| **Gustavo Andrade de Souza** | GP / GPTI | Reunião síncrona (16/11), elaboração dos Status Reports 2 e 3 e Relatório M2 | 7,0h | R$ 350,00 |
| **Letícia Mendonça dos Santos** | Gerência / GPTI | Reunião síncrona (16/11), conferência da EAP e preparação da documentação final | 7,0h | R$ 350,00 |
| **Maria Clara Mousinho de Salles** | Gerência / GPTI | Reunião síncrona (16/11), validação dos critérios de aceite finais do MVP | 7,0h | R$ 350,00 |
| **Rafael Barrionuevo de Souza** | Gerência / GPTI | Reunião síncrona (16/11), acompanhamento dos testes de segurança e mitigação de riscos | 7,0h | R$ 350,00 |
| **Subtotal Período S13–S14** | **7 integrantes** | — | **73,0h** | **R$ 3.650,00** |
| **Acumulado M1 (S1–S10)** | **7 integrantes** | — | **204,0h** | **R$ 10.200,00** |
| **Acumulado SR2 (S11–S12)** | **7 integrantes** | — | **89,5h** | **R$ 4.475,00** |
| **TOTAL ACUMULADO GERAL** | **7 integrantes** | **Semanas S1 a S14** | **366,5h** | **R$ 18.325,00** |

*\*Nota: Horas de Luciano Damaso registradas provisoriamente com base na entrega do commit `6bd70e6`, sujeitas a ajuste fino após envio do log nominal pelo desenvolvedor.*

---

## 5. Matriz de Situação das Entregas (EAP e Requisitos)

| Requisito | Entregas da EAP | Situação Atual | Evidência Técnica |
|:---:|:---:|:---:|---|
| **RF01** | 4.1 Módulo de Usuários | 🟢 **Concluído** | Rota `/auth/register` com hash bcrypt e validação de endereço; `/auth/login` com JWT. |
| **RF02** | 4.2 / 4.3 Anúncios e Catálogo | 🟢 **Concluído** | Catálogo base com 22 títulos, cadastro assistido via `<select>` e edição/exclusão pelo dono. |
| **RF03** | 4.4 Pesquisa e Descoberta | 🟢 **Concluído** | Busca tolerante a digitação, filtros de categoria e sistema de alertas de preço-alvo. |
| **RF04** | 4.4.3 Visualização Detalhada | 🟢 **Concluído** | Dossiê completo com fotos, badges de conservação, bloqueio de autocompra e benchmark. |
| **RF05** | 4.5 Benchmark de Preços | 🟢 **Concluído** | CheapShark API + AwesomeAPI (USD→BRL) com cache de 24h e cálculo percentual dinâmico. |
| **RF06** | 4.6 Ofertas e Negociação | 🟢 **Concluído** | Propostas, contrapropostas, aceite/recusa com bloqueio estrito de auto-aceite. |
| **RF07** | 4.7 Transações e Pedidos | 🟢 **Concluído** | Carrinho de compras, Checkout com PIX simulado, pedidos (`orders`) e histórico pós-venda. |
| **RNF01–06** | 3 / 5 Requisitos Não-Funcionais | 🟢 **Concluído** | Mobile-first e DesktopNav, PostgreSQL, senhas em hash bcrypt, privacidade de dados e rate limiting. |

---

## 6. Próximos Passos e Transição para o Status Report 04

1. Receber os apontamentos nominais definitivos de Luciano Damaso para ajuste fino na Seção 4;
2. Disponibilizar a base de código estável no branch `main` para homologação final do patrocinador e professor;
3. Emitir o **Status Report 04 na data final do projeto**, consolidando a atualização de encerramento do Status Report 03 com as lições aprendidas, balanço orçamentário definitivo e termo formal de encerramento do projeto.

