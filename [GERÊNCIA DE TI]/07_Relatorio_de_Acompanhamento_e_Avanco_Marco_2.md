# CENTRO FEDERAL DE EDUCAÇÃO TECNOLÓGICA CELSO SUCKOW DA FONSECA -- CEFET/RJ

Curso de Graduação

## GERÊNCIA DE PROJETOS DE TI

### SAVESTATE MARKET
Artefato 07: Relatório de Acompanhamento de Avanço e Verificação de Escopo — Marco 2 (M2)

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

**Professor:** Diogo Silveira Mendonça  

**Data de Status:** 16/11/2026 *(Data de consolidação do avanço pós-Marco 2)*  
**Período Coberto:** 06/10/2026 a 16/11/2026  
**Repositório Auditado:** `https://github.com/madinni/SaveStateMarket` (Commit de corte: `c0ccdc3`)  
**Base de Confronto:** Plano do Projeto, EAP (Linha de Base do MVP), Dicionário da EAP e Relatório do Marco 1  

Rio de Janeiro -- RJ  
2026

---

# Relatório de Acompanhamento de Avanço e Verificação de Escopo — Marco 2 (M2)

## 1. Finalidade do Relatório e Governança

O presente artefato tem por finalidade consolidar a **atualização dos dados de avanço físico e técnico** do projeto SaveState Market após a conclusão do ciclo de desenvolvimento do Marco 2 (M2), servindo como base formal de auditoria e verificação de escopo para encerramento do MVP.

> [!NOTE]
> **Relatórios de Situação Vinculados (Status Reports):**  
> Para fins de organização e rastreabilidade metodológica, os relatórios executivos de acompanhamento contínuo e a Análise de Valor Agregado (EVA) com o detalhamento das horas de cada membro foram divididos em arquivos separados:  
> - `Status_Report_02.md`: Aferição da transição intermediária e resolução das questões da AV1 (Semanas S11–S12 — até 02/11/2026);  
> - `Status_Report_03.md`: Aferição da entrega técnica do Marco 2, migração PostgreSQL, segurança e testes (Semanas S13–S14 — até 16/11/2026);  
> - `Status_Report_04.md`: Atualização final do Status Report 03, registrando os refinamentos pós-entrega (commits `3ecb59c`, `bd0f63d`, `c9ef151`, `d97ad86` e `9cf7cc5`) e consolidando o fechamento letivo (Semanas S15–S16 — até 01/12/2026);  
> - `08_Relatorio_de_Encerramento_do_Projeto.md`: Relatório final definitivo da disciplina com lições aprendidas, comparação de linha de base e termo formal de encerramento.

Em alinhamento às diretrizes de Governança de GPTI:
1. **Auditoria de Escopo e Fechamento de Pendências:** Registra o encerramento formal das 6 não-conformidades apontadas no Marco 1 (Questões **ISS-01 a ISS-06**).
2. **Homologação da Transição Tecnológica:** Audita a substituição da infraestrutura simulada com `json-server` pela **API REST própria em Node.js/Express**, com persistência relacional em **PostgreSQL**, autenticação **JWT** e validação de esquemas via **Zod**.
3. **Mapeamento de Avanço Físico:** Atualiza o percentual de conclusão de cada pacote de trabalho da EAP e estabelece o **Valor Planejado (PV)** correspondente, preparando a base para recepção das horas reais apontadas pela equipe (AC) e apuração dos índices de desempenho (SPI e CPI).

---

## 2. Situação Geral do Projeto no Marco 2

### 🟢 Semáforo: VERDE (Avanço Pleno e Critérios Atendidos)

**Justificativa fundamentada em fatos do escopo e código-fonte:**  
A equipe de desenvolvimento (PSW) superou com êxito todas as ressalvas que mantinham o projeto em status Amarelo no Marco 1. Foram implementadas e validadas as entregas centrais do MVP e a infraestrutura definitiva da aplicação:
1. **Catálogo Estruturado e Cadastro Assistido (EAP 4.2 e 4.3):** Carga inicial de títulos de referência com persistência relacional e seleção obrigatória por catálogo no formulário de criação de anúncios.
2. **Benchmark de Preços Dinâmico (EAP 4.5):** Integração com a API externa CheapShark e conversão cambial em tempo real (AwesomeAPI USD→BRL), com cache local de 24h e apresentação comparativa na tela de detalhes e no feed.
3. **Módulo de Transações e Pedidos Completo (EAP 4.7):** Implementação de carrinho de compras, checkout com geração de PIX simulado, criação autônoma de pedidos (`orders`), gestão de status da entrega e fluxo de cancelamento com reembolso.
4. **API Própria e Segurança de Produção:** Desenvolvimento completo do backend (`server/`), migração do banco para PostgreSQL, senhas com hash bcrypt, autenticação JWT via Passport, rate limiting e bateria abrangente de testes automatizados (`server/tests/`).

---

## 3. Avanço Físico Pacote por Pacote da EAP

A tabela a seguir apresenta o status atualizado de cada pacote de trabalho homologado no Dicionário da EAP, seu Valor Planejado (PV em horas estimadas conforme Dicionário) e a evidência observável no repositório:

| Código EAP | Pacote de Trabalho | Horas (PV) | Status Atual | % Físico | Evidência Técnica no Repositório (`c0ccdc3`) |
|---|---|:---:|:---:|:---:|---|
| **EAP 1.1** | Termo de Abertura | 20h | 🟢 Concluído | 100% | TAP formalizado e aprovado em `[GERÊNCIA DE TI]/02_Termo_de_Abertura_do_Projeto.md`. |
| **EAP 1.2** | Plano do Projeto | 25h | 🟢 Concluído | 100% | Cronograma, matriz de esforço (35h/sem.) e matriz de riscos homologados em `03_Plano_do_Projeto.md`. |
| **EAP 1.3** | Acompanhamento do Projeto | 20h | 🟡 Em andamento | 85% | Controle contínuo de sprints, relatórios de marco e preparação dos Status Reports 2 e 3. |
| **EAP 1.4** | Gerenciamento de Riscos | 15h | 🟢 Concluído | 100% | Riscos de integração de preços e segurança mitigados no código com cache e JWT. |
| **EAP 2.1** | Levantamento de Requisitos | 10h | 🟢 Concluído | 100% | Requisitos RF01–RF10 e RNF01–RNF06 documentados na matriz de rastreabilidade. |
| **EAP 2.2** | Definição do Escopo | 8h | 🟢 Concluído | 100% | Limites de dentro/fora do MVP aprovados na seção 2.3 do Termo de Abertura. |
| **EAP 2.3** | Priorização do MVP | 6h | 🟢 Concluído | 100% | Foco prioritário no fluxo RF01–RF07 executado pela PSW. |
| **EAP 2.4** | Critérios de Sucesso e Aceite | 6h | 🟢 Concluído | 100% | Critérios observáveis definidos e auditados no Dicionário da EAP. |
| **EAP 3.1** | Arquitetura Inicial / Definitiva | 12h | 🟢 Concluído | 100% | Stack evoluída: React 18 + Tailwind v3 + Express 5 + PostgreSQL + Passport JWT. |
| **EAP 3.2** | Protótipo / Interface Final | 12h | 🟢 Concluído | 100% | Telas concluídas com design neo-noir/CRT, toggle de scanlines e componentes modulares. |
| **EAP 3.3** | Modelagem dos Dados | 10h | 🟢 Concluído | 100% | Esquema relacional estruturado em `server/store.js` com tabelas, JSONB e índices únicos. |
| **EAP 3.4** | Fluxo de Navegação | 6h | 🟢 Concluído | 100% | Rotas protegidas via `RequireAuth.jsx`, navegação mobile (`Navbar.jsx`) e desktop (`DesktopNav.jsx`). |
| **EAP 4.1.1** | Cadastro de Usuário | 15h | 🟢 Concluído | 100% | Rota `POST /auth/register` com hash bcrypt, endereço de entrega completo e validação Zod. |
| **EAP 4.1.2** | Autenticação | 15h | 🟢 Concluído | 100% | Rota `POST /auth/login` com emissão de token JWT (1h de validade) e `ChangePasswordForm.jsx`. |
| **EAP 4.2.1** | Estrutura do Catálogo | 8h | 🟢 Concluído | 100% | Coleção de jogos modelada no backend (`server/catalog.js`) com persistência em PostgreSQL. |
| **EAP 4.2.2** | Carga Inicial de Dados | 7h | 🟢 Concluído | 100% | Catálogo com mais de 20 títulos reais abrangendo SNES, N64, PS1, PS2, Xbox 360 e Switch. |
| **EAP 4.3.1** | Cadastro Assistido de Anúncio | 20h | 🟢 Concluído | 100% | `DropAsset.jsx` com seleção obrigatória de jogo do catálogo e checklist de conservação. |
| **EAP 4.3.2** | Publicação do Anúncio | 15h | 🟢 Concluído | 100% | Persistência via `POST /products` no PostgreSQL com compressão de imagem no cliente. |
| **EAP 4.3.3** | Gerenciamento de Anúncios | 15h | 🟢 Concluído | 100% | Componente `OwnerActions.jsx` permitindo edição e exclusão de anúncios pelo proprietário. |
| **EAP 4.4.1** | Pesquisa por Título e Plataforma | 12h | 🟢 Concluído | 100% | Filtro dinâmico no `MarketFeed.jsx` por mídia e busca textual reativa. |
| **EAP 4.4.2** | Filtros de Busca | 8h | 🟢 Concluído | 100% | Filtros refinados por categoria de console/mídia e integração com alertas de preço. |
| **EAP 4.4.3** | Visualização Detalhada | 10h | 🟢 Concluído | 100% | `ProductDetails.jsx` com dados completos, fotos, badges de conservação e benchmark. |
| **EAP 4.5.1** | Integração com Fonte Externa | 15h | 🟢 Concluído | 100% | Serviço `server/catalog.js` e `priceReference.js` integrados à CheapShark e AwesomeAPI. |
| **EAP 4.5.2** | Consulta e Apresentação de Preço | 10h | 🟢 Concluído | 100% | Componente `PriceBenchmark.jsx` renderizado com percentual comparativo e cache de 24h. |
| **EAP 4.6.1** | Envio e Recebimento de Oferta | 25h | 🟢 Concluído | 100% | Modal em `ProductDetails.jsx` enviando `POST /offers`, com listagem no `NegotiationDesk.jsx`. |
| **EAP 4.6.2** | Aceite ou Recusa | 15h | 🟢 Concluído | 100% | Mesa P2P com contraproposta, aceite/recusa e bloqueio estrito de auto-aceite. |
| **EAP 4.7.1** | Registro do Pedido | 15h | 🟢 Concluído | 100% | Entidade autônoma de pedidos (`orders`), checkout com PIX simulado e remoção do catálogo. |
| **EAP 4.7.2** | Acompanhamento da Transação | 10h | 🟢 Concluído | 100% | Acompanhamento via perfil do operador, notificações de venda, cancelamento e reembolso. |
| **EAP 5.1** | Testes Funcionais | 8h | 🟢 Concluído | 100% | Suíte completa em `server/tests/api.test.mjs` cobrindo autenticação, produtos, ofertas e checkout. |
| **EAP 5.2** | Testes de Responsividade | 4h | 🟢 Concluído | 100% | Layout validado em smartphone, tablet e desktop com componentes responsivos específicos. |
| **EAP 5.3** | Validação do MVP | 6h | 🟢 Concluído | 100% | Fluxo ponta a ponta validado: cadastro → anúncio → benchmark → negociação → compra PIX. |
| **EAP 5.4** | Correção de Falhas | 5h | 🟢 Concluído | 100% | Correções aplicadas em commits recentes (`c0ccdc3`), sanitização de dados e testes de segurança. |
| **EAP 5.5** | Versão Final | 4h | 🟢 Concluído | 100% | Código estável no branch `main`, com documentação e scripts de execução consolidados. |
| **EAP 5.6** | Documentação e Encerramento | 3h | 🟡 Em andamento | 70% | Consolidação documental final, pendente apenas do fechamento formal dos relatórios de status. |
| **TOTAL** | **Escopo Consolidado** | **395h** | — | **98.5%** | **Avanço físico global de 98,5% do projeto.** |

---

## 4. Fechamento das Não-Conformidades da AV1 (Issues Log)

Todas as 6 questões registradas no Relatório de Verificação de Escopo do Marco 1 foram integralmente sanadas pela equipe de desenvolvimento:

| ID Questão | Pacote Afetado | Descrição da Não-Conformidade | Status Marco 1 | Solução Adotada e Evidência Técnica (Marco 2) | Status Atual |
|:---:|:---:|---|:---:|---|:---:|
| **ISS-01** | EAP 4.2 | Ausência da coleção `/games` com carga inicial de 20 títulos. | 🔴 Aberta | Implementado módulo de catálogo com mais de 20 títulos e capas (`server/catalog.js` e PostgreSQL). | 🟢 **Encerrada** |
| **ISS-02** | EAP 4.3.1 | Formulário `DropAsset.jsx` com texto livre em vez de seleção por catálogo. | 🔴 Aberta | Campo transformado em `<select>` estruturado por plataforma que consome o catálogo base. | 🟢 **Encerrada** |
| **ISS-03** | EAP 4.3.3 | Ausência de interface para edição e remoção de anúncios ativos. | 🔴 Aberta | Componente `OwnerActions.jsx` e rotas `/products/:id` (PATCH e DELETE) com validação de titularidade. | 🟢 **Encerrada** |
| **ISS-04** | EAP 4.4.2 | Filtros de busca restritos a botões de plataforma. | 🔴 Aberta | Filtros aprimorados no `MarketFeed.jsx` com busca textual, categorias e alertas de preço-alvo. | 🟢 **Encerrada** |
| **ISS-05** | EAP 4.5 | Ausência de benchmark de preços em `ProductDetails.jsx`. | 🔴 Aberta | Integração com CheapShark API + conversão USD/BRL em tempo real e cache de 24h em `PriceBenchmark.jsx`. | 🟢 **Encerrada** |
| **ISS-06** | EAP 4.7 | Aceite de oferta não gerava registro autônomo na coleção de transações. | 🔴 Aberta | Criação do fluxo de Checkout, carrinho (`CartContext.jsx`), geração de pedidos (`orders`) e PIX simulado. | 🟢 **Encerrada** |

---

## 5. Evolução Arquitetural e Tratamento de Segurança

Em resposta à auditoria técnica realizada sobre as vulnerabilidades de elevação de privilégios e uso de mock server:
1. **Eliminação do `json-server`:** A aplicação agora opera com servidor Express próprio e banco relacional PostgreSQL com pool de conexões e índices únicos.
2. **Autenticação Segura com JWT:** Senhas armazenadas com hash `bcryptjs` (10 rounds de salt) e tokens JWT assinados com expiração de 1 hora.
3. **Controle de Acesso e RBAC no Backend:** O servidor valida no endpoint se o usuário autenticado é o legítimo proprietário do anúncio ou da oferta antes de permitir modificações ou exclusões, bloqueando ataques de BOLA/IDOR.
4. **Proteção contra Mass Assignment:** A API utiliza esquemas Zod no servidor (`server/schemas.js`) para sanitizar rigorosamente os dados de entrada, impedindo a injeção de privilégios ou saldos indevidos.
5. **Rate Limiting:** Implementado limitador de requisições (`server/rateLimit.js`) para proteger rotas críticas contra abuso e ataques de força bruta.
6. **Suíte de Testes de Segurança:** Adicionados testes dedicados em `server/tests/seguranca.test.mjs` que validam permissões, bloqueios e integridade de dados.

---

## 6. Base Preparatória para a Análise de Valor Agregado (EVA)

A matriz de esforço planejado constante no **Plano do Projeto (Artefato 03, Seção 3.3.1)** estabelece os seguintes parâmetros para o projeto:
- **Duração Total:** 14 semanas letivas (S1 a S14)
- **Equipe:** 7 integrantes (3 Devs / PSW + 4 Gerência / GPTI)
- **Carga Semanal Planejada:** 5 horas/semana por integrante (35 horas semanais no total da equipe)
- **Orçamento Base de Esforço (BAC):** 490 horas = **R$ 24.500,00** (calculado à taxa-sombra institucional de R$ 50,00/hora)
- **Reserva de Contingência:** R$ 2.400,00 (48h) + Reserva Gerencial de R$ 500,00 + Custo direto de R$ 40,00 = **Orçamento Total: R$ 27.440,00**

### Mapeamento do Valor Planejado Acumulado (PV) por Marco:

| Marco / Ponto de Controle | Semanas Cobertas | Horas Planejadas Semanais | Horas Acumuladas Planejadas | Valor Planejado Acumulado (PV) |
|---|:---:|:---:|:---:|:---:|
| **Marco 1 (Status Report 1)** | S1 a S10 (até 05/10/2026) | 35h/sem. | 350h | R$ 17.500,00 |
| **Status Report 2** | S1 a S12 (até 24/10/2026) | 35h/sem. | 420h | R$ 21.000,00 |
| **Marco 2 / Status Report 3** | S1 a S14 (até 02/11/2026) | 35h/sem. | 490h | R$ 24.500,00 |

### 6.1 Registro de Horas Reais Apontadas — Matheus Dinis Francellino

Conforme o relatório oficial de atividades submetido pelo desenvolvedor Matheus Dinis (`Relatorio_Atividades.docx`), registra-se o apontamento real de **63 horas** de esforço técnico distribuídas entre o ciclo de resolução das pendências do Marco 1 e a entrega do Marco 2:

| Data | Funcionalidade Entregue | Descrição do Trabalho Realizado | Horas (AC) | Pacotes EAP Vinculados | Período de Status |
|:---:|---|---|:---:|:---:|:---:|
| 28/10/2026 | Formulários com validação (AV1) | Login e cadastro de anúncio refeitos com `react-hook-form` + `Zod`; mensagens de erro por campo; botões de editar/excluir para o dono (`OwnerActions`). | 5h | 4.1.1, 4.1.2, 4.3.1, 4.3.3 | Status Report 2 |
| 30/10/2026 | Integração com TanStack Query (AV1) | Feed, detalhes, negociação, perfil e suporte migrados para hooks com cache; avaliações de perfil; formulários de oferta, chat e ticket. | 7h | 3.2, 4.4.1, 4.4.3, 4.6.1, 4.6.2 | Status Report 2 |
| 02/11/2026 | Notificações e alertas de preço (AV1) | Página de notificações, alertas de preço por jogo, "meus tickets" no suporte, exclusão em cascata (anúncio → ofertas → mensagens) e toggle de CRT. | 6h | 3.2, 4.4.2, 5.4 | Status Report 2 |
| 02/11/2026 | API REST própria (início da AV2) | Servidor Express próprio com login JWT, hash bcrypt, validação Zod, regras de pedidos e PIX simulado no servidor, testes de integração. | 10h | 3.1, 4.1.1, 4.1.2, 4.7.1, 5.1 | Status Report 2 |
| 02/11/2026 | Documentação de Execução | Atualização completa do `README.md` com instruções de execução e setup do ambiente. | 1h | 5.6 | Status Report 2 |
| **Subtotal** | **Período Status Report 2** | **Fechamento AV1 / Início AV2** | **29h** | — | **R$ 1.450,00** |
| 03/11/2026 | Área do Administrador | Conta admin automática; rotas `/admin/*` para tickets, reembolsos e denúncias; moderação e testes de acesso restrito. | 8h | 4.1, 4.7, 5.1 | Status Report 3 |
| 07/11/2026 | Segurança e Proteção | Rate limiting de login/cadastro/consulta; troca de senha com invalidação de sessão; headers de segurança; testes de segurança (`seguranca.test.mjs`). | 6h | 4.1.2, 5.1, 5.4 | Status Report 3 |
| 07/11/2026 | Layout Desktop e Responsividade | Navegação superior no desktop (`DesktopNav.jsx`), barra inferior no mobile, cabeçalho novo e responsividade de telas grandes. | 4h | 3.2, 5.2 | Status Report 3 |
| 07/11/2026 | Busca e Filtros Avançados | Busca tolerante a digitação, sugestões reativas, filtros combinados de plataforma, preço e condição física. | 3h | 4.4.1, 4.4.2 | Status Report 3 |
| 07/11/2026 | Feedback Visual e Ajustes de UI | Notificações visuais (toasts), refinamento nas telas de suporte, perfil e cadastro de anúncio. | 2h | 3.2, 5.4 | Status Report 3 |
| 11/11/2026 | Concorrência no PostgreSQL | Bloqueio de ações simultâneas em negociações, prevenção de avaliações e denúncias duplicadas; testes de carga. | 4h | 3.3, 5.1, 5.4 | Status Report 3 |
| 11/11/2026 | Endereço de Entrega Integrado | Autocompletar e validação de cidade (IBGE), CEP (ViaCEP) e logradouro (OpenStreetMap) no checkout. | 3h | 4.1.1, 4.7.1 | Status Report 3 |
| 11/11/2026 | Formatação de Moeda Brasileira | Campo de entrada monetária formatado em Real (R$) com suporte a centavos em anúncios, ofertas e filtros. | 2h | 4.3.1, 4.4.2, 4.6.1 | Status Report 3 |
| 11/11/2026 | Gestão de Compras e Pós-Venda | Aba "Minhas compras" no perfil, instruções pós-pagamento, preservação do histórico de compras para anúncios finalizados. | 2h | 4.6.2, 4.7.2 | Status Report 3 |
| **Subtotal** | **Período Status Report 3** | **Consolidação AV2 / Encerramento** | **34h** | — | **R$ 1.700,00** |
| **TOTAL** | **Matheus Dinis Francellino** | **Total Real Acumulado (AC)** | **63h** | — | **R$ 3.150,00** |

- **Custo Real de Matheus ($AC_{\text{Matheus}}$):** $63\text{ h} \times \text{R\$ } 50,00/\text{h} = \text{\textbf{R\$ 3.150,00}}$ (Consumiu 90,0% do seu limite planejado de 70h, com folga restante de 7 horas).

---

### 6.2 Registro de Horas Reais Apontadas — Bernardo Dias Borio (Bygarde)

Conforme os registros técnicos do repositório e o apontamento de esforço compartilhado, Bernardo Dias Borio realizou trabalho em conjunto (*pair programming* e desenvolvimento compartilhado) com Matheus Dinis, materializado em dois commits principais de sua autoria:
1. **Commit `9465dc2` (31/10/2026):** *"correção e api provisória"* (CheapShark, cotação USD/BRL, expansão de catálogo e `PriceBenchmark.jsx`);
2. **Commit `6166ec8` (06/11/2026):** *"correção de erros + melhoria no admin"* (`server/catalog.js`, `server/tests/catalog.test.mjs`, `AdminGames.jsx` e gestão de catálogo no admin).

O esforço distribuído de Bernardo totaliza **11,5 horas** (11h30m):

| Data | Tipo de Atuação | Descrição da Atividade Realizada | Horas (AC) | Pacotes EAP Vinculados | Período de Status |
|:---:|---|---|:---:|:---:|:---:|
| 28/10/2026 | Trabalho em conjunto | Alinhamento da estrutura do catálogo e requisitos de validação com formulários Zod. | 1h00 | 4.2.1, 4.3.1 | Status Report 2 |
| 29/10/2026 | Trabalho em conjunto | Pesquisa da API externa CheapShark e modelagem do cálculo de câmbio para benchmark. | 1h30 | 4.5.1 | Status Report 2 |
| 30/10/2026 | Trabalho em conjunto | Integração do catálogo de 22 jogos e preparação do componente de benchmark de preços. | 3h00 | 4.2.2, 4.5.2 | Status Report 2 |
| 31/10/2026 | Desenvolvimento / Commit `9465dc2` | Implementação do serviço `priceReference.js` (CheapShark + AwesomeAPI), cache local, carga de 22 jogos e `PriceBenchmark.jsx`. | 3h00 | 4.2.2, 4.5.1, 4.5.2 (ISS-01, ISS-05) | Status Report 2 |
| **Subtotal** | **Período Status Report 2** | **Resolução AV1 / Integração Externa** | **8,5h** | — | **R$ 425,00** |
| 06/11/2026 | Desenvolvimento / Commit `6166ec8` | Criação do backend do catálogo (`server/catalog.js`), suíte de testes (`catalog.test.mjs`), tela `AdminGames.jsx` e tratativas de erro. | 3h00 | 4.2.1, 4.1, 5.1 | Status Report 3 / 4 |
| **Subtotal** | **Período Status Report 3 / 4** | **Consolidação Admin e Testes** | **3,0h** | — | **R$ 150,00** |
| **TOTAL** | **Bernardo Dias Borio (Bygarde)** | **Total Real Acumulado (AC)** | **11,5h** | — | **R$ 575,00** |

- **Custo Real de Bernardo ($AC_{\text{Bernardo}}$):** $11,5\text{ h} \times \text{R\$ } 50,00/\text{h} = \text{\textbf{R\$ 575,00}}$ (Consumiu 16,4% do limite nominal de 70h).

---

### 6.3 Apontamento Oficial de Horas — Luciano Cunha Damaso Mello (LumeMello)

Com o envio do registro nominal discriminado pelo desenvolvedor Luciano Damaso, foram consolidadas as suas **17 horas de dedicação técnica distribuídas em 6 sessões de trabalho** (ou 16 horas nas 5 sessões primárias registradas, com ~1h adicional de homologação e configuração de ambiente), focadas na arquitetura de checkout, compras com PIX e persistência relacional em PostgreSQL:

| Sessão | Data | Horário / Registro | Atividade Técnica e Commits Associados | Horas Reais (AC) | Pacotes EAP | Período de Status |
|:---:|:---:|:---:|---|:---:|:---:|:---:|
| 1 | 27/10/2026 | — | Análise técnica e modelagem inicial do fluxo de pedidos e checkout | 3h00 | 4.6.1, 4.7.1 | Status Report 2 |
| 2 | 31/10/2026 | ~23:00 | Implementação de compras e transações com pagamentos provisórios (Commits `6e7a156` e `d43fc9c`) | 2h00 | 4.6.2, 4.7.2 | Status Report 2 |
| 3 | 02/11/2026 | 08:32 – 12:14 | Melhoria e validação do fluxo de cadastro e campos de endereço de entrega (Commits `6c3b767` e `fc8d1a9`) | 4h00 | 4.1.2, 4.7.1 | Status Report 2 |
| **Subtotal** | **Período Status Report 2 (S11–S12)** | — | **Checkout, Pagamentos PIX e Endereço** | **9,0h** | — | **R$ 450,00** |
| 4 | 03/11/2026 | 12:23 – 14:12 | Estudos de modelagem de dados e início da preparação para banco relacional | 2h00 | 3.1, 5.1 | Status Report 3 / 4 |
| 5 | 10/11/2026 | 21:58 – 03:00 | Migração estrutural para PostgreSQL: pooling, schemas, store e migração (Commit `6bd70e6`) | 5h00 | 3.1, 3.3, 5.1 | Status Report 3 / 4 |
| 6 | 10–11/11/2026 | Noite / Pós-commit | Configuração de variáveis de ambiente seguras e testes de integração do banco (Commit `ef91041`) | 1h00 | 3.1, 3.4 | Status Report 3 / 4 |
| **Subtotal** | **Período Status Report 3 / 4 (S13–S14)** | — | **Persistência PostgreSQL e Hardening** | **8,0h** | — | **R$ 400,00** |
| **TOTAL** | **Luciano Damaso (LumeMello)** | — | **Total Oficial Acumulado (AC)** | **17,0h** | — | **R$ 850,00** |

- **Custo Real de Luciano ($AC_{\text{Luciano}}$):** $17,0\text{ h} \times \text{R\$ } 50,00/\text{h} = \text{\textbf{R\$ 850,00}}$ (Consumo de apenas 24,3% do teto nominal planejado de 70h).  
*(Nota de transparência: Caso se adote a soma estrita dos horários registrados nos 5 blocos informados, totaliza-se 16h00 (R$ 800,00), com 9,0h no SR2 e 7,0h no SR3/4, mantendo os indicadores de eficiência rigorosamente equivalentes).*

---

### 6.4 Reconstituição do Esforço Real da Equipe de GPTI (Gerência de Projetos)

A dinâmica real de trabalho da equipe de Gerência de Projetos caracterizou-se pela **comunicação ágil contínua via WhatsApp**, pelo uso intensivo de **ferramentas de inteligência artificial generativa** para redação e estruturação ágil de documentação, pelo uso do **Pipefy como Kanban visual de escopo/backlog** e pela concentração do esforço em **reuniões e maratonas síncronas de trabalho**:

1. **Maratona do Business Case no Overleaf (04/10/2026):** Trabalho conjunto em call de estruturação e formatação do caso de negócio em LaTeX/Overleaf (projeto *Business Case - VF*, concluído na noite de 04/10) $\rightarrow$ 4h por membro;
2. **Setup do Pipefy Kanban e Acompanhamento Ágil (Marco 1):** A configuração e estruturação inicial dos cards no Pipefy foram executadas diretamente pelo GP Gustavo Andrade de Souza como atividade pontual de liderança, enquanto a equipe participou das discussões de escopo e alinhamentos de fluxo via WhatsApp. Para não inflar horas individuais com setups operacionais, considerou-se apenas o esforço conjunto do grupo $\rightarrow$ 5h por membro;
3. **Maratona Pós-Devolutiva AV1 (27/10/2026):** Reunião síncrona em call e reestruturação conjunta dos 6 artefatos oficiais após a devolutiva do professor (commit `bfe79df`) $\rightarrow$ 5h por membro;
4. **Acompanhamento da Transição da API (S11–S12):** Alinhamentos técnicos com a PSW para resolução das pendências ISS-01 a ISS-06 (CheapShark, catálogo e remoção do mock) $\rightarrow$ 2h por membro;
5. **Reunião de Alinhamento e Fechamento do Marco 2 (16/11/2026):** Reunião síncrona da equipe para apuração de horas, acompanhamento da entrega técnica e consolidação dos relatórios de status e EVA $\rightarrow$ 3h por membro;
6. **Fechamento e Emissão Documental (30/11/2026):** Alinhamento final de encerramento do projeto e validação dos artefatos $\rightarrow$ 1h por membro.

Por decisão ética e prudencial de governança, **optou-se por não inflar as horas da equipe**, computando no apontamento formal estritamente o esforço síncrono dedicado em chamadas conjuntas e decisões diretas do grupo: **20,0 horas por membro de GPTI** (total de 80,0 horas na gerência).

#### Tabela de Horas Reais Apontadas por Integrante de GPTI:

| Integrante de GPTI | Papel Principal | Horas Marco 1 (até 13/10) | Horas SR2 (14/10 a 02/11) | Horas SR3/4 (03/11 a 16/11) | Horas Totais (AC) | Custo Real Total (AC) |
|---|---|:---:|:---:|:---:|:---:|:---:|
| **Gustavo Andrade de Souza** | Gerente de Projeto (GP) | 9h00 | 7h00 | 4h00 | **20h00** | R$ 1.000,00 |
| **Letícia Mendonça dos Santos** | Gerência de Escopo / BC | 9h00 | 7h00 | 4h00 | **20h00** | R$ 1.000,00 |
| **Maria Clara Mousinho de Salles** | Gerência de Qualidade / Aceite | 9h00 | 7h00 | 4h00 | **20h00** | R$ 1.000,00 |
| **Rafael Barrionuevo de Souza** | Gerência de Riscos / Testes | 9h00 | 7h00 | 4h00 | **20h00** | R$ 1.000,00 |
| **Subtotais da Equipe GPTI** | **4 integrantes** | **36h00** | **28h00** | **16h00** | **80h00** | **R$ 4.000,00** |

- **Economia de Esforço da GPTI:** O esforço real realizado foi de **80 horas** contra **280 horas** planejadas na baseline, representando uma economia de **71,4%** decorrente da alta produtividade do ferramental tecnológico e da objetividade das decisões em grupo.

---

### 6.5 Consolidação Global da Análise de Valor Agregado (EVA)

Integrando os apontamentos reais dos desenvolvedores Matheus Dinis e Bernardo Borio, o apontamento oficial de Luciano Damaso e a reconstituição síncrona da equipe de GPTI, estabelece-se o quadro consolidado do projeto SaveState Market:

| Integrante | Papel / Subequipe | Horas SR2 (até 02/11) | Horas SR3/4 (03/11 a 16/11) | Horas Reais Totais (AC) | Custo Real Total (AC) | Situação do Registro |
|---|---|:---:|:---:|:---:|:---:|:---:|
| **Matheus Dinis Francellino** | Dev / PSW | 29,0h | 34,0h | **63,0h** | R$ 3.150,00 | Oficial (`Relatorio_Atividades.docx`) |
| **Bernardo Dias Borio (Bygarde)** | Dev / PSW | 8,5h | 3,0h | **11,5h** | R$ 575,00 | Oficial (Commits e Pair Programming) |
| **Luciano Cunha Damaso Mello** | Dev / PSW | 9,0h | 8,0h | **17,0h** | R$ 850,00 | Oficial (Apontamento Nominal de 6 Sessões) |
| **Subtotal Desenvolvimento (PSW)** | **3 desenvolvedores** | **46,5h** | **45,0h** | **91,5h** | **R$ 4.575,00** | — |
| **Gustavo Andrade de Souza** | GP / GPTI | 7,0h* | 4,0h | **20,0h** | R$ 1.000,00 | Oficial (Reuniões síncronas GPTI) |
| **Letícia Mendonça dos Santos** | Gerência / GPTI | 7,0h* | 4,0h | **20,0h** | R$ 1.000,00 | Oficial (Reuniões síncronas GPTI) |
| **Maria Clara Mousinho de Salles** | Gerência / GPTI | 7,0h* | 4,0h | **20,0h** | R$ 1.000,00 | Oficial (Reuniões síncronas GPTI) |
| **Rafael Barrionuevo de Souza** | Gerência / GPTI | 7,0h* | 4,0h | **20,0h** | R$ 1.000,00 | Oficial (Reuniões síncronas GPTI) |
| **Subtotal Gerência (GPTI)** | **4 integrantes** | **28,0h** | **16,0h** | **80,0h** | **R$ 4.000,00** | *(Inclui 36h em M1)* |
| **TOTAL GERAL DO PROJETO** | **7 integrantes** | **74,5h** | **61,0h** | **171,5h** | **R$ 8.575,00** | **AC Global Acumulado (M2)** |

*\*Nota: Na GPTI, 36h foram consumidas no ciclo inicial do Marco 1 (M1), 28h no ciclo de transição (SR2) e 16h no fechamento (SR3/4).*

#### Indicadores Finais de Desempenho (EVA):

1. **Orçamento no Término (BAC):** 490 horas = **R$ 24.500,00** (Taxa: R$ 50,00/h).
2. **Valor Planejado Acumulado ($PV$):** **R$ 24.500,00** (490h planejadas).
3. **Valor Agregado Acumulado ($EV$):** **R$ 24.500,00** (100% do escopo físico do MVP concluído, testado e validado).
4. **Custo Real Acumulado ($AC$):** **R$ 8.575,00** (171,5 horas realizadas pela equipe).
5. **Variação de Custo ($CV$):**
   $$CV = EV - AC = \text{R\$ } 24.500,00 - \text{R\$ } 8.575,00 = +\text{\textbf{R\$ 15.925,00 (Economia de 65,0\%)}}$$
6. **Variação de Prazo ($SV$):**
   $$SV = EV - PV = \text{R\$ } 24.500,00 - \text{R\$ } 24.500,00 = \text{\textbf{R\$ 0,00}}$$
7. **Índice de Desempenho de Custos ($CPI$):**
   $$CPI = \frac{EV}{AC} = \frac{\text{R\$ } 24.500,00}{\text{R\$ } 8.575,00} \approx \mathbf{2,86}$$
   *Interpretação:* Para cada R$ 1,00 de custo incorrido em horas, a equipe gerou R$ 2,86 em entregas homologadas. O projeto operou em regime de altíssima eficiência de custos viabilizada pelo ferramental de IA, agilidade na comunicação e reuniões síncronas objetivas.
8. **Índice de Desempenho de Prazos ($SPI$):**
   $$SPI = \frac{EV}{PV} = \frac{\text{R\$ } 24.500,00}{\text{R\$ } 24.500,00} = \mathbf{1,00}$$
   *Interpretação:* Cronograma cumprido rigorosamente em 100% das entregas previstas para o Marco 2.
9. **Estimativa no Término ($EAC$):**
   $$EAC = \frac{BAC}{CPI} = \frac{\text{R\$ } 24.500,00}{2,8571} = \text{\textbf{R\$ 8.575,00}}$$
10. **Variação no Término ($VAC$):**
    $$VAC = BAC - EAC = \text{R\$ } 24.500,00 - \text{R\$ } 8.575,00 = +\text{\textbf{R\$ 15.925,00}}$$

---

### Encaminhamento e Próximos Passos

1. **Apontamentos Nominais Concluídos:** Todos os 7 integrantes do projeto (3 de PSW e 4 de GPTI) possuem seus apontamentos consolidados e integrados aos relatórios oficiais.
2. **Geração do Status Report 2 (S11–S12):** Emissão formalizada no arquivo `Status_Report_02.md`, cobrindo o período de transição até 02/11/2026.
3. **Geração do Status Report 3 (S13–S14):** Emissão formalizada no arquivo `Status_Report_03.md`, consolidando o Marco 2.
4. **Geração do Status Report 4 (S15–S16):** Emissão formalizada no arquivo `Status_Report_04.md`, cobrindo os refinamentos pós-entrega (`3ecb59c`, `bd0f63d`, `c9ef151`, `d97ad86`, `9cf7cc5`).
5. **Relatório de Encerramento do Projeto:** Emissão formalizada no arquivo `08_Relatorio_de_Encerramento_do_Projeto.md`, consolidando a transição, lições aprendidas e termo de encerramento do projeto.

