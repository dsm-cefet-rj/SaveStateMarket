# Relatório de Encerramento do Projeto — SaveState Market
**CEFET/RJ — Disciplinas de Programação Web (PSW) e Gerência de Projetos de TI (GPTI)**

---

## 1. Identificação e Contexto do Projeto

| Campo | Descrição |
|---|---|
| **Nome do Projeto** | **SaveState Market** *(codinome de interface: NULL//EXCHANGE)* |
| **Tipo de Projeto** | Marketplace P2P/C2C Web Mobile-First para Jogos Retrô e Mídias Físicas |
| **Professor / Patrocinador** | **Prof. Dr. Diogo Silveira Mendonça** |
| **Gerente de Projeto (GP)** | **Gustavo Andrade de Souza** |
| **Equipe de Gerenciamento (GPTI)** | Gustavo Andrade de Souza, Letícia Mendonça dos Santos, Maria Clara Mousinho de Salles, Rafael Barrionuevo de Souza |
| **Equipe de Desenvolvimento (PSW)** | Bernardo Dias Borio, Luciano Cunha Damaso Mello, Matheus Dinis Francellino |
| **Data de Início Formal** | 10/08/2026 |
| **Data de Conclusão / Encerramento** | 01/12/2026 *(Entrega consolidada dentro da janela letiva, antes do limite de 07/12/2026)* |
| **Repositório Oficial** | `https://github.com/madinni/SaveStateMarket` |

### 1.1 Objetivo do Projeto
O SaveState Market foi concebido no Business Case e formalizado no Termo de Abertura do Projeto com o propósito de oferecer um ambiente confiável para colecionadores e entusiastas de consoles clássicos e mídias físicas no Brasil. Toda a regra de negócio foi centralizada no servidor, garantindo **cadastro assistido por catálogo oficial**, **diagnóstico de conservação**, **comparação dinâmica de preços com benchmark externo (CheapShark + câmbio BRL)**, **negociação direta com chat persistente**, **checkout com reserva atômica e pagamento PIX supervisionado**, e **painel administrativo completo com trilha de auditoria transacional**.

---

## 2. Critérios de Sucesso e Verificação do Encerramento

Em conformidade com as boas práticas do PMBOK (8ª edição) e as diretrizes pedagógicas da disciplina, o encerramento formal confirma o cumprimento integral dos critérios contratuais:

| Critério de Sucesso | Meta / Parâmetro | Situação no Fechamento | Evidência Documental e Técnica |
|---|:---:|:---:|---|
| **Entrega do Marco 1 (M1)** | Protótipo inicial e verificação de escopo | 🟢 **Aprovado** | Auditado em `06_Relatorio_de_Verificacao_de_Escopo_Marco_1.md` e `Status_Report_01.md`. |
| **Saneamento da AV1** | Fechamento das 6 pendências (ISS-01 a ISS-06) | 🟢 **Aprovado** | Homologado em `07_Relatorio_de_Acompanhamento_e_Avanco_Marco_2.md` e `Status_Report_02.md`. |
| **Entrega do Marco 2 (M2) e Pós-Entrega** | Backend Node/Express 5, PostgreSQL, JWT, Zod, PIX e Auditoria Admin | 🟢 **Aprovado** | Auditado em `Status_Report_03.md` e `Status_Report_04.md`, com suíte `node:test`. |
| **Cumprimento do Cronograma** | Entrega antes do prazo limite de 07/12/2026 | 🟢 **Aprovado** | Concluído em 01/12/2026, com antecedência segura para correção docente. |
| **Controle Orçamentário** | Manter esforço abaixo de R$ 24.500,00 (490h) | 🟢 **Aprovado** | Custo real efetivo de **R$ 8.975,00** (179,5h), economia de **63,4%**. |
| **Documentação e Sustentação** | Guia completo de instalação, `.env.example` e endpoints | 🟢 **Aprovado** | `README.md` atualizado (`9447569`) e artefatos completos em `[GERÊNCIA DE TI]`. |

---

## 3. Comparação entre o Planejado (Linha de Base) e o Realizado

### 3.1 Escopo Funcional e Técnico Entregue no Sistema

O produto final superou o escopo mínimo da EAP ao incorporar fluxos completos de governança, segurança e administração financeira que originalmente figuravam como desejáveis ou evoluções futuras:

#### A. Funcionalidades para Compradores e Vendedores
1. **Autenticação, Perfis e Recuperação de Senha (`auth.js`, `Entrar.jsx`, `OperativeProfile.jsx`):**
   - Cadastro de usuários com validação de endereço em cascata via APIs externas (**IBGE** para UF/cidade, **ViaCEP** para CEP e **OpenStreetMap/Nominatim** para logradouro);
   - Senhas protegidas com hash **bcryptjs** e tokens **JWT (Passport)** com validade de 1 hora e **revogação automática de tokens anteriores na troca de senha** (`PATCH /usuarios/me/senha`);
   - Recuperação de senha via ticket de suporte com geração administrativa de **senha temporária** e bandeira obrigatória de troca no login (`must_change_password`, `PasswordChangeBanner.jsx`);
   - Perfis públicos sanitizados (sem exposição de e-mail, endereço, hash ou papel).
2. **Catálogo Oficial e Feed de Anúncios (`catalog.js`, `DropAsset.jsx`, `GameCombobox.jsx`):**
   - Feed de busca com **tolerância a erros de digitação** (coeficiente de Sørensen-Dice, até 6 sugestões) e filtros combinados por plataforma, faixa de preço e conservação (caixa, manual, funcionamento);
   - Publicação assistida via seleção obrigatória do jogo no catálogo oficial (`/games`), diagnóstico físico do item e compressão de imagem no navegador antes do envio;
   - Edição e exclusão exclusivas pelo anunciante (bloqueadas com `409` caso o anúncio esteja reservado em checkout ativo).
3. **Benchmark de Preço e Alertas (`catalog.js`, `PriceBenchmark.jsx`, `alerts.js`):**
   - Consulta pelo servidor à **CheapShark API** combinada à cotação **USD→BRL (AwesomeAPI)** com **cache de 24 horas**, normalização de títulos (`refkey.js`), cache de falha e suporte a referências manuais cadastradas pelo admin para títulos ausentes;
   - Sistema de alertas de preço-alvo por título com geração automática de notificações ao surgir anúncio compatível.
4. **Mesa de Negociação, Chat e Denúncias (`NegotiationDesk.jsx`, `resources.js`):**
   - Envio de propostas e contrapropostas com atualizações condicionais no servidor (prevenção contra condições de corrida e bloqueio estrito de auto-aceite);
   - Chat vinculado à negociação que permanece aberto após o aceite para combinação de envio/pagamento e torna-se somente leitura em recusas; negociações `ACCEPTED` e seu histórico são preservados mesmo se o anúncio for vendido ou excluído;
   - Canal de denúncia de anúncios (`FALSIFICADO`, `GOLPE`, `DESCRICAO_ENGANOSA`, `CONTEUDO_IMPROPRIO`, `OUTRO`) com unicidade garantida por usuário/anúncio.
5. **Carrinho, Checkout PIX e Reembolsos (`Checkout.jsx`, `pix.js`, `store.js`):**
   - Cálculo integral de valores no servidor e **reserva atômica de anúncios por 15 minutos** no PostgreSQL (impedindo compra simultânea do mesmo item por dois usuários e liberando reservas expiradas automaticamente);
   - Geração de código PIX copia-e-cola (padrão EMV de demonstração) e QR Code (`qrcode.react`), com aprovação vinculada à confirmação do administrador;
   - Cancelamento de entrega pelo vendedor em pedidos aprovados (`POST /refunds`), gerando reembolso PIX e **bloqueio automático da conta do vendedor** para novos anúncios e compras até liberação administrativa;
   - Avaliações pós-compra permitidas apenas entre participantes de pedido `approved`, limitadas a uma avaliação por par autor/avaliado via índice único no banco;
   - Guia interativo do sistema (`/help`), central de notificações (`/notifications`) e abertura/consulta de tickets de suporte por usuários ou visitantes via código de acesso único (`SupportTicket.jsx`).

#### B. Painel Administrativo e Segurança (`admin.js`, `Admin*.jsx`, `helmet`, `rateLimit.js`)
1. **Confirmação de Pagamentos (`AdminPayments.jsx`):** Aprovação manual de pedidos PIX pendentes com busca por pedido, comprador ou item e filtros por status e período;
2. **Gestão de Reembolsos (`AdminRefunds.jsx`):** Fluxo condicional em duas etapas (`pending` → `paid` → `released`) para confirmar o estorno PIX e desbloquear a conta do vendedor;
3. **Trilha de Auditoria Transacional (`AdminAudit.jsx`, `/admin/audit`):** Histórico imutável gravado na mesma transação PostgreSQL das operações financeiras e moderativas (confirmações de pagamento, liberações de reembolso, respostas a tickets, senhas temporárias, remoção de anúncios e arquivamento de denúncias), evitando confirmação dupla;
4. **Moderação, Tickets, Catálogo e Senhas:** Atendimento de tickets (`AdminTickets.jsx`), resolução/exclusão de denúncias (`AdminReports.jsx`), CRUD do catálogo e preços manuais (`AdminGames.jsx`) e redefinição de senhas (`AdminPasswordReset.jsx`);
5. **Hardening de Segurança e Banco de Dados:** Express 5 + Helmet (CSP rigorosa e remoção de `X-Powered-By`), validação server-side completa via Zod, limite de payload (100 KB geral / 2 MB imagens), rate limiting em memória por IP/rota (`POST /login`, `POST /usuarios`, `PATCH /usuarios/me/senha`, `POST /tickets`, `POST /tickets/consulta`, `GET /price_references/lookup`), provisionamento administrativo exclusivo via `.env` e persistência em PostgreSQL com importação única de `db.json`.

#### C. Rastreabilidade dos 16 Casos de Uso (`Prototipagem_Refinamento.md`)
Todos os **16 Casos de Uso (UC01 a UC16)** especificados pela equipe de PSW foram implementados e mapeados na arquitetura final (destacando que o UC09 — Rastreio foi atendido pelo acompanhamento de status do pedido na aba "MINHAS COMPRAS" e notificações de status, sem integração com API de transportadora externa).

---

### 3.2 Cronograma e Prazos
- **Linha de Base (Planejado):** 14 semanas letivas (10/08/2026 a 16/11/2026), com encerramento até 30/11/2026 (tolerância máxima de 07/12/2026).
- **Realizado:**
  - **Marco 1 (05/10):** Entregue com desvio de escopo/prazo ($SPI = 0,65$) devido ao uso inicial de `json-server`;
  - **Transição / SR2 (02/11):** Recuperação para $SPI = 0,90$ com o fechamento das issues ISS-01 a ISS-06;
  - **Marco 2 / SR3 (16/11):** Entrega da API Express + PostgreSQL + JWT atingindo $SPI = 1,00$;
  - **Refinamentos Pós-Entrega / SR4 (17/11 a 01/12):** Ajustes de interface e correções de bugs/senhas (`3ecb59c`), hardening do catálogo e rate limit (`bd0f63d`), fluxo completo de pagamentos/reembolsos/auditoria admin (`c9ef151`, `d97ad86`, `9cf7cc5`) e atualização do `README.md` (`9447569`), concluídos dentro da janela final com $SPI = \mathbf{1,00}$.

---

### 3.3 Esforço e Custo (Análise de Valor Agregado — EVA Final)

| Indicador de EVA | Planejado (Baseline) | Realizado (Baseline Teórica) | Realizado Efetivo (Horas Síncronas) | Interpretação |
|---|:---:|:---:|:---:|---|
| **$BAC$ (Orçamento Total)** | R$ 24.500,00 | R$ 24.500,00 | R$ 24.500,00 | 490 horas a R$ 50,00/h. |
| **$PV$ (Valor Planejado)** | R$ 24.500,00 | R$ 24.500,00 | R$ 24.500,00 | 100% do cronograma transcorrido. |
| **$EV$ (Valor Agregado)** | R$ 24.500,00 | R$ 24.500,00 | R$ 24.500,00 | 100% das entregas validadas e aprovadas. |
| **$AC$ (Custo Real)** | R$ 24.500,00 | **R$ 18.775,00** | **R$ 8.975,00** | Esforço efetivo incorrido pela equipe. |
| **$CV$ (Variação de Custo)** | R$ 0,00 | **+R$ 5.725,00** | **+R$ 15.525,00** | Economia de **63,4%** sobre o orçamento planejado. |
| **$SV$ (Variação de Prazo)** | R$ 0,00 | **R$ 0,00** | **R$ 0,00** | Cronograma cumprido rigorosamente em dia. |
| **$CPI$ (Índice de Custo)** | 1,00 | **1,30** | **2,73** | Retorno de R$ 2,73 em valor por R$ 1,00 gasto. |
| **$SPI$ (Índice de Prazo)** | 1,00 | **1,00** | **1,00** | Eficiência de cronograma de 100%. |

#### Consolidação Final do Apontamento Nominal de Horas:

| Integrante | Função / Subequipe | Horas Reais (AC) | Custo Real (R$ 50/h) | Método de Apuração |
|---|---|:---:|:---:|---|
| **Matheus Dinis Francellino** | Dev / PSW | 66,0h | R$ 3.300,00 | `Relatorio_Atividades.docx` (63h) + commit `3ecb59c` em 25/11 (1h interface + 2h bugs) + README sem horas adicionais |
| **Bernardo Dias Borio (Bygarde)** | Dev / PSW | 13,5h | R$ 675,00 | Sessões/pair programming + commits `9465dc2`, `6166ec8` e `bd0f63d` (+2h em 27/11) |
| **Luciano Cunha Damaso Mello** | Dev / PSW | 20,0h | R$ 1.000,00 | 6 sessões até 10/11 (17h) + sessão de 30/11 (11:30–14:30, +3h) para commits `c9ef151`, `d97ad86` e `9cf7cc5` |
| **Subtotal Desenvolvimento (PSW)** | **3 desenvolvedores** | **99,5h** | **R$ 4.975,00** | Consumo de 47,4% do teto nominal de 210h da PSW |
| **Gustavo Andrade de Souza** | GP / GPTI | 20,0h | R$ 1.000,00 | Reuniões síncronas conjuntas e liderança de GP |
| **Letícia Mendonça dos Santos** | Gerência / GPTI | 20,0h | R$ 1.000,00 | Reuniões síncronas conjuntas e controle documental |
| **Maria Clara Mousinho de Salles** | Gerência / GPTI | 20,0h | R$ 1.000,00 | Reuniões síncronas conjuntas e validação de aceite |
| **Rafael Barrionuevo de Souza** | Gerência / GPTI | 20,0h | R$ 1.000,00 | Reuniões síncronas conjuntas e monitoramento de riscos |
| **Subtotal Gerência (GPTI)** | **4 gerentes** | **80,0h** | **R$ 4.000,00** | Consumo de 28,6% do teto nominal de 280h da GPTI |
| **TOTAL GERAL DO PROJETO** | **7 integrantes** | **179,5h** | **R$ 8.975,00** | **Superávit final consolidado de R$ 15.525,00** |

*\*Nota de Governança sobre as Horas de GPTI: Em consonância com a decisão gerencial de não inflar horas individuais com atividades assíncronas isoladas (como a configuração de cards no Pipefy conduzida diretamente pelo GP), computou-se estritamente o tempo despendido em reuniões síncronas conjuntas e decisões diretas do grupo (20,0h por integrante).*

---

## 4. Registro de Lições Aprendidas

Seguindo o padrão metodológico ensinado pelo Prof. Diogo Mendonça no módulo de Transição e Encerramento (PMBOK), as lições aprendidas são registradas no formato **Fato — Causa — Ação / Recomendação para os Ativos de Processos da Organização**:

### Lição 1: Arquitetura de Persistência e Risco de Mocks Prematuros
- **Fato:** No Marco 1, o uso inicial do `json-server` mascarou a ausência de integridade relacional e controle de concorrência, gerando as não-conformidades ISS-01 a ISS-06 na AV1.
- **Causa:** Priorização inicial das telas visuais antes da definição dos contratos de API e restrições transacionais do banco de dados.
- **Ação / Recomendação:** Adotar abordagem **Schema-First / API-First**, modelando schemas PostgreSQL, índices únicos e bloqueios transacionais desde o primeiro sprint.

### Lição 2: Produtividade Técnica Alavancada por Inteligência Artificial
- **Fato:** A equipe entregou 100% do MVP e módulos avançados de auditoria/segurança consumindo apenas 179,5 horas reais (36,6% das 490h planejadas), alcançando um $CPI$ de 2,73.
- **Causa:** Uso sistemático de IA generativa na elaboração de endpoints Express, validações Zod, testes automatizados e documentação PMBOK.
- **Ação / Recomendação:** Recalibrar as bases históricas de estimativa de esforço para projetos assistidos por IA, evitando superdimensionamento de cronogramas e orçamentos.

### Lição 3: Comunicação Ágil Direta vs. Burocracia de Ferramentas
- **Fato:** O alinhamento via WhatsApp e chamadas síncronas mostrou-se muito mais ágil e eficaz do que o quadro Pipefy, que atuou apenas como visualização do backlog de escopo.
- **Causa:** Desconexão entre a ferramenta externa de Kanban e o fluxo diário de commits dos desenvolvedores.
- **Ação / Recomendação:** Em novos projetos de software, utilizar o próprio **GitHub Projects** vinculado a Issues e Pull Requests, automatizando o rastreamento de tarefas diretamente no código.

### Lição 4: Disciplina de Registro Contínuo de Horas (Timesheet)
- **Fato:** O levantamento de horas exigiu reconciliação retroativa a partir do histórico de commits e reuniões nas semanas finais do projeto.
- **Causa:** Ausência de apontamento síncrono imediato após cada sessão de desenvolvimento ou gestão.
- **Ação / Recomendação:** Instituir o registro imediato das horas trabalhadas ao final de cada entrega/PR como critério padrão do time.

---

## 5. Transição do Produto para Operação e Sustentação

A aplicação encontra-se empacotada para implantação local ou em servidor dedicado, com migração e provisionamento automatizados:

### 5.1 Requisitos e Passo a Passo de Execução (`README.md`)
1. **Pré-requisitos:** Node.js **20+** (uso de `node --watch` e `node --test`), npm e PostgreSQL **14+** em execução;
2. **Clonagem e Dependências:** `git clone https://github.com/madinni/SaveStateMarket.git`, seguido de `npm install`;
3. **Banco de Dados:** Criar o banco vazio `savestate_market` no PostgreSQL (e opcionalmente `savestate_market_test` para testes);
4. **Variáveis de Ambiente:** Copiar `.env.example` para `.env` e configurar:
   - `DATABASE_URL`: String de conexão PostgreSQL;
   - `SEGREDO`: Chave de assinatura JWT com mínimo de 32 caracteres (a API recusa iniciar com o valor padrão);
   - `ADMIN_EMAIL` e `ADMIN_PASSWORD` (mínimo 12 caracteres): Credenciais usadas para provisionar a conta administrativa a cada inicialização.
5. **Inicialização Integrada:**
   - Modo conjunto (API + Frontend): `npm run full-dev`
   - Ou separado: `npm run server` (porta 3001) e `npm run dev` (porta 5173).
   - Na primeira subida, `server/migrate.js` cria tabelas/índices idempotentemente e importa os dados legados de `db.json` uma única vez.
6. **Testes Automatizados e Build:**
   - Configurar `$env:TEST_DATABASE_URL` e executar `npm test` (roda `api.test.mjs`, `catalog.test.mjs` e `seguranca.test.mjs` em schemas isolados);
   - `npm run build` para geração do bundle de produção em `dist/` com injeção de CSP via `vite.config.js`.

---

## 6. Desmobilização e Liberação de Recursos

Com a validação de todas as entregas técnicas e gerenciais:
1. **Equipe de Desenvolvimento (PSW):** Bernardo Dias Borio, Luciano Cunha Damaso Mello e Matheus Dinis Francellino encerram oficialmente suas atividades técnicas no SaveState Market;
2. **Equipe de Gerenciamento (GPTI):** Gustavo Andrade de Souza, Letícia Mendonça dos Santos, Maria Clara Mousinho de Salles e Rafael Barrionuevo de Souza encerram suas atribuições de planejamento, monitoramento e controle;
3. **Custódia dos Ativos:** O código estável no branch `main` e os artefatos da pasta `[GERÊNCIA DE TI]` ficam formalmente arquivados e disponíveis para avaliação da banca docente do CEFET/RJ.

---

## 7. Termo Formal de Encerramento e Aceite do Patrocinador

### Declaração de Aceite:
Atestamos que o projeto **SaveState Market** foi executado e concluído em conformidade com os requisitos contratuais, técnicos e gerenciais estabelecidos no Termo de Abertura do Projeto, na Estrutura Analítica do Projeto e nas diretrizes docentes das disciplinas de Programação Web e Gerência de Projetos de TI do CEFET/RJ. 

Todos os critérios de aceitação foram cumpridos, as não-conformidades da avaliação inicial foram integralmente sanadas, e o produto encontra-se funcional, seguro e documentado.

Rio de Janeiro, 01 de dezembro de 2026.

<br>

____________________________________________________  
**Gustavo Andrade de Souza**  
*Gerente de Projeto — GPTI*

<br>

____________________________________________________  
**Prof. Dr. Diogo Silveira Mendonça**  
*Professor / Patrocinador do Projeto — CEFET/RJ*
