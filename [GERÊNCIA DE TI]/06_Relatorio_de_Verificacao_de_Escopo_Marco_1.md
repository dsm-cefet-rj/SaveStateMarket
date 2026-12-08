# CENTRO FEDERAL DE EDUCAÇÃO TECNOLÓGICA CELSO SUCKOW DA FONSECA -- CEFET/RJ

Curso de Graduação

## GERÊNCIA DE PROJETOS DE TI

### SAVESTATE MARKET
Artefato 06: Relatório de Verificação de Escopo — Marco 1 (M1)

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

**Professor / Patrocinador:** Diogo Silveira Mendonça  

**Data de Status:** 05/10/2026 *(Data oficial de corte da entrega do Marco 1 da disciplina)*  
**Período Coberto:** 01/08/2026 a 05/10/2026  
**Repositório Auditado:** `https://github.com/madinni/SaveStateMarket` (Commit de corte na `main`: `50a71da` — 03/10/2026, após `5509a36` "Versão AV1")  
**Base de Confronto:** Declaração de Escopo (`02_Termo_de_Abertura_do_Projeto.md`), EAP (`04_Estrutura_Analitica_do_Projeto_EAP.md`) e Dicionário da EAP (`05_Dicionario_da_EAP.md`)

Rio de Janeiro -- RJ  
2026

---

# Relatório de Verificação de Escopo — Marco 1 (M1)

## 1. Finalidade do Relatório e Regras de Governança

O presente relatório tem como objetivo confrontar rigorosamente o software entregue pela equipe de Programação Web (PSW) no commit `50a71da` contra a **Linha de Base de Escopo** homologada pelo planejamento de GPTI.

> [!NOTE]
> **Relatório de Situação Vinculado (Status Report):**  
> Os dados executivos de acompanhamento contínuo, a alocação de horas planejadas até a AV1 e os cálculos da Análise de Valor Agregado (EVA) correspondentes a este Marco 1 encontram-se registrados em `Status_Report_01.md`.

Conforme as diretrizes metodológicas da disciplina:
* **Papel de GPTI (Verificação):** A equipe de gerenciamento realiza a inspeção técnica no commit `50a71da` e sobre a base `db.json` em execução local (`json-server` na porta 3001 + frontend Vite), executando os fluxos passo a passo e confrontando cada entrega com os critérios observáveis do Dicionário da EAP para **emitir uma recomendação fundamentada** ao patrocinador.
* **Papel do Patrocinador (Aceite):** O aceite formal é decisão soberana do Patrocinador, após apreciação deste relatório e de sua própria verificação independente. **Nenhum item neste documento é declarado como "aceito" pela equipe de gerência.**
* **Escopo Tecnológico do Marco 1:** Frontend operável e responsivo entregue pela PSW sobre backend simulado via `json-server` (`http://localhost:3001`). A implementação da API própria em Express e banco de dados relacional é escopo do Marco 2.
* **Observação sobre Evidências Visuais e Devolutiva PSW:** Não foram arquivadas capturas de tela (prints) específicas da verificação do Marco 1 na época da entrega (`Feedbacks/` contém apenas capturas do ciclo do Marco 2), nem consta no repositório o parecer/nota individual atribuído pela disciplina de PSW à AV1 para confronto direto.

---

## 2. Situação Geral do Marco 1

### 🟡 Semáforo: AMARELO (Aceite Condicional Recomendado)

**Justificativa fundamentada em fatos do escopo:**  
A equipe de desenvolvimento da PSW entregou um protótipo frontend funcional, com identidade visual coesa (*neo-noir / cyberpunk* CRT), roteamento client-side completo e integração ativa com as rotas REST do `json-server` (`50a71da`). Foram verificados na aplicação em execução os fluxos de cadastro/login em `AuthLogin.jsx`, a publicação de anúncio em `DropAsset.jsx`, a listagem em `MarketFeed.jsx` e o fluxo de propostas em `NegotiationDesk.jsx`.

Entretanto, o status **AMARELO** é determinado por quatro fatos impeditivos de um parecer verde pleno:
1. **Inexistência do Catálogo de Jogos (EAP 4.2 / RF02):** Não há coleção estruturada `games` com 20 títulos no `db.json`; o formulário de anúncio opera via campo de texto livre.
2. **Ausência do Benchmark de Preços (EAP 4.5 / RF05):** A tela `ProductDetails.jsx` não exibe referência externa de preço de mercado ao lado do valor anunciado.
3. **Falta de Coleção Dedicada de Pedidos/Transações (EAP 4.7.1 / RF07):** O aceite da oferta altera apenas o estado do registro em `/offers`, sem materializar pedido em `/orders`.
4. **Desvio de Escopo (*Scope Creep* não solicitado):** Foram implementadas funcionalidades pertencentes à Fase 2 (Pós-MVP) — Chat P2P (RF08), Perfil de Reputação (RF09) e Chamados de Suporte (RF10) — antes da conclusão dos requisitos obrigatórios da baseline do MVP.

---

## 3. Verificação Pacote por Pacote (Passos Executados, Resultados Observados e Defeitos)

Cada pacote de trabalho previsto até o Marco 1 é confrontado com seu critério observável homologado no `05_Dicionario_da_EAP.md`, registrando **o passo executado sobre a versão `50a71da`**, **os dados utilizados**, **o resultado observado**, **eventuais defeitos de qualidade constatados** e a recomendação ao patrocinador.

| Código EAP | Pacote de Trabalho | Critério Observável do Dicionário | Passo Executado e Resultado Observado (Dados Reais de `50a71da` / `db.json`) | Defeitos / Observações de Qualidade | Resultado | Recomendação ao Patrocinador |
|---|---|---|---|---|:---:|---|
| **EAP 1.1** | Termo de Abertura | TAP formalizado, revisado e disponível no repositório. | Verificação do arquivo `02_Termo_de_Abertura_do_Projeto.md` versionado na pasta de gerência. | Campo de assinatura do patrocinador em aberto aguardando homologação formal. | 🟢 **Passou** | Recomenda-se aceitar |
| **EAP 1.2** | Plano do Projeto | Plano com cronograma, riscos, comunicações e recursos definidos. | Conferência da tabela de cronograma (3.3), matriz de alocação (3.3.1), riscos (3.8) e comunicação (3.9). | Soma dos pacotes no Dicionário (395h) divergia da alocação nominal (490h); reconciliado posteriormente via `CR-06` (`09_Registro_de_Mudancas_CR.md`). | 🟢 **Passou** | Recomenda-se aceitar |
| **EAP 1.3** | Acompanhamento do Projeto | Registros de acompanhamento atualizados ao longo do projeto. | Verificação contínua em curso no Pipefy Kanban e preparo deste relatório de corte M1. | Pacote contínuo até o encerramento do projeto (`Status_Report_04` / Artefato 08); ainda sem atas formais até 05/10. | 🟡 **Em andamento** | Acompanhar até fechamento |
| **EAP 1.4** | Gerenciamento de Riscos | Riscos com responsável, estratégia e contingência definidos. | Conferência da matriz com 7 ameaças e 1 oportunidade no Plano do Projeto (`03`, Seção 3.8). | Matriz inicial definida, porém pacote permanece contínuo em execução/monitoramento até o encerramento (risco de escopo já materializado em M1). | 🟡 **Em andamento** | Acompanhar até fechamento |
| **EAP 2.1** | Levantamento de Requisitos | Requisitos RF01–RF10 e RNF01–RNF06 documentados. | Conferência da especificação completa de requisitos no Plano (`03`) e Matriz de Rastreabilidade (`04`). | Definição documental completa para confronto de M1 e M2. | 🟢 **Passou** | Recomenda-se aceitar |
| **EAP 2.2** | Definição do Escopo | Escopo definido com limites de dentro e fora aprovados. | Conferência da Seção 2.3 do TAP (`02`) com limites claros de produto, MVP e pós-MVP. | Separação explícita MVP (`RF01–RF07`) vs. Pós-MVP (`RF08–RF10`). | 🟢 **Passou** | Recomenda-se aceitar |
| **EAP 2.3** | Priorização do MVP | Priorização aprovada com RF01–RF07 como linha de base. | Conferência das matrizes de priorização do TAP e Plano (`03`) mantendo RF01–RF07 como linha de base. | Critério de priorização respeitado na baseline documental. | 🟢 **Passou** | Recomenda-se aceitar |
| **EAP 2.4** | Critérios de Sucesso e Aceite | Cada entrega do MVP possui critério de aceite observável. | Conferência dos critérios observáveis pacote a pacote em `05_Dicionario_da_EAP.md` e Seção 2.8 do TAP. | Critérios observáveis completos para confrontação em M1 e M2. | 🟢 **Passou** | Recomenda-se aceitar |
| **EAP 3.1** | Arquitetura Inicial | Arquitetura documentada e stack tecnológica operacional. | Execução local do Vite + `json-server` na porta 3001 carregando `db.json` com 6 coleções (`profiles`, `products`, `profile_reviews`, `tickets`, `offers`, `messages`). | Ausência de backend próprio e dependência de mock REST sem validação de integridade. | 🟢 **Passou** | Recomenda-se aceitar |
| **EAP 3.2** | Protótipo da Interface | Protótipo navegável cobre o fluxo principal do MVP. | Navegação pelas 8 páginas em `src/pages/`: `MarketFeed`, `ProductDetails`, `DropAsset`, `NegotiationDesk`, `OperativeProfile`, `AuthLogin`, `SupportTicket`, `SystemGuide`. | Estética restrita à largura mobile (`max-w-md`), sem barra dedicada de desktop. | 🟢 **Passou** | Recomenda-se aceitar |
| **EAP 3.3** | Modelagem dos Dados | Modelo suporta todas as entidades do MVP (usuário, jogo, catálogo, anúncio, oferta, transação). | Inspeção de `GET /games` e `GET /orders` no `db.json` de `50a71da`: retornaram `404` pois as coleções não existem no JSON. | Modelagem incompleta: existem `profiles`, `products`, `offers`, `messages`, `tickets` e `profile_reviews`, mas faltam `games` e `orders`. | 🔴 **Falhou** | Recomenda-se rejeitar |
| **EAP 3.4** | Fluxo de Navegação | Todas as telas conectadas no mapa com fluxos claros. | Clique sequencial pelos links da `Navbar.jsx`, `Header.jsx` e cards do feed; todas as rotas respondem sem tela quebrada. | — | 🟢 **Passou** | Recomenda-se aceitar |
| **EAP 4.1.1** | Cadastro de Usuário | Usuário cria conta com nome/handle, e-mail e senha. | Abertura de `AuthLogin.jsx` em modo registro, envio de formulário; grava novo registro em `POST /profiles`. | **Defeito de segurança/qualidade:** senha gravada em texto plano no campo `password_hash` (ex.: `"123456"` para `@Lume`, `"supersecretpassword"` para `@K3nji_Zero`) e sem validação de campos por feedback inline (apenas `alert()`). | 🟢 **Passou (M1)** | Recomenda-se aceitar para M1 |
| **EAP 4.1.2** | Autenticação | Usuário cadastrado autentica e mantém sessão ativa. | Login em `AuthLogin.jsx` com `k3nji@null-exchange.net` / `supersecretpassword`; consulta `GET /profiles?email=...&password_hash=...` e salva usuário em `localStorage`, redirecionando para `/profile`. | Consulta expõe credencial na query string; sessão apenas client-side sem JWT (a ser substituída no M2). | 🟢 **Passou (M1)** | Recomenda-se aceitar para M1 |
| **EAP 4.2.1** | Estrutura do Catálogo | Estrutura aceita títulos com campos obrigatórios no `db.json`. | Inspeção de `db.json` e hooks do frontend: não existe endpoint nem estrutura `/games`. | Funcionalidade ausente na entrega M1 (`ISS-01`). | 🔴 **Falhou** | Recomenda-se rejeitar |
| **EAP 4.2.2** | Carga Inicial de Dados | Catálogo populado com pelo menos 20 títulos reais. | Listagem de `products` no `db.json` retornou apenas 5 anúncios avulsos (incluindo anúncio de teste `"Estatistica games"`, N64, R$ 6.464,00) e zero catálogo base de jogos. | Carga insuficiente e não estruturada (`ISS-01`). | 🟡 **Não demonstrado** | Recomenda-se rejeitar |
| **EAP 4.3.1** | Cadastro Assistido do Anúncio | Vendedor cria anúncio selecionando jogo do catálogo e condição. | Abertura de `/sell` (`DropAsset.jsx`): campo de título é `<input type="text">` livre (pré-preenchido com `"SUPER MARIO WORLD"`), sem combo/lista do catálogo; checkboxes de caixa, manual e funcionamento operam normalmente. | Permite cadastro de títulos fora de padrão como `"Estatistica games"` (`ISS-02`). | 🔴 **Falhou** | Recomenda-se rejeitar |
| **EAP 4.3.2** | Publicação do Anúncio | Anúncio publicado aparece na listagem com fotos e preço. | Preenchimento em `DropAsset.jsx` com upload JPEG convertido em canvas (`600x400`) e submissão `POST /products`; item aparece no topo do `MarketFeed.jsx`. | Imagens grandes ou erros não têm validação estruturada por campo. | 🟢 **Passou** | Recomenda-se aceitar |
| **EAP 4.3.3** | Gerenciamento de Anúncios | Vendedor consegue listar, editar e remover anúncios ativos. | Abertura do perfil `/profile` (`OperativeProfile.jsx`) logado como `@K3nji_Zero` e abertura de `ProductDetails.jsx` do próprio anúncio (`SUPER MARIO WORLD`, R$ 95): há listagem, mas **não existem botões nem rotas para editar ou excluir** o anúncio. | Impossibilidade de correção de preço ou remoção após venda (`ISS-03`). | 🔴 **Falhou** | Recomenda-se rejeitar |
| **EAP 4.4.1** | Pesquisa por Título e Plataforma | Busca retorna anúncios correspondentes ao título e plataforma. | Digitação de `"Mario"` na barra de busca de `MarketFeed.jsx` e seleção do filtro de plataforma `SNES`: lista filtra corretamente para `"SUPER MARIO WORLD"`. | Busca case-insensitive simples via `includes()`, sem tolerância a erros de digitação. | 🟢 **Passou** | Recomenda-se aceitar |
| **EAP 4.4.2** | Filtros de Busca | Usuário refina resultados por condição da mídia e faixa de preço. | Inspeção da barra de filtros em `MarketFeed.jsx`: exibe apenas chips de plataforma (`ALL`, `SNES`, `N64`, etc.), sem campos de preço mínimo/máximo nem filtro por caixa/manual. | Filtros de preço e condição inexistentes (`ISS-04`). | 🔴 **Falhou** | Recomenda-se rejeitar |
| **EAP 4.4.3** | Visualização Detalhada | Informações completas do produto, fotos e condição exibidas. | Clique no card `"Minecraft"` (R$ 85,00, `XBOX 360`, `@K3nji_Zero`) abrindo `/product/44dc661e-...` (`ProductDetails.jsx`): renderiza foto, badges `[CIB // 9.0]`, caixa, funcionamento e descrição dinâmica. | Não exibe o benchmark de preço de mercado na tela (`ISS-05`). | 🟢 **Passou** | Recomenda-se aceitar |
| **EAP 4.5.1** | Integração com Fonte Externa | Sistema consulta e obtém dados de preço de mercado. | Busca no código-fonte de `50a71da` por chamadas de API externa de preços (ex.: CheapShark): nenhuma integração implementada. | Funcionalidade não conectada no M1 (`ISS-05`). | 🟡 **Não demonstrado** | Recomenda-se rejeitar |
| **EAP 4.5.2** | Consulta e Apresentação da Referência | Preço anunciado exibido ao lado da referência com fonte. | Inspeção de `ProductDetails.jsx` em `"Minecraft"` (R$ 85) e `"SUPER MARIO WORLD"` (R$ 95): exibe somente o preço do vendedor, sem bloco de benchmark comparativo. | Ausência de referência externa comparativa (`ISS-05`). | 🔴 **Falhou** | Recomenda-se rejeitar |
| **EAP 4.6.1** | Envio e Recebimento de Oferta | Comprador envia oferta e vendedor recebe/visualiza. | Em `ProductDetails.jsx` logado como `@Lume`, envio de oferta de R$ 50,00 para `"Minecraft"` (original R$ 85,00); gerou registro `OFF-MUSSLE5D` em `/offers` com status `PENDING` (depois recusado). | **Defeito funcional observado:** em `OFF-MUSSLE5D`, `@Lume` conseguiu recusar a própria oferta (`last_action_by: "8f31c92a..."`), sem bloqueio de autoação no mock. | 🟢 **Passou** | Recomenda-se aceitar com ressalva |
| **EAP 4.6.2** | Aceite ou Recusa | Vendedor aceita ou recusa oferta e status reflete para o comprador. | Em `NegotiationDesk.jsx`, aceite da oferta `OFF-101` (`Chrono Trigger`, R$ 200 de R$ 350, `@RetroCollector`): status em `/offers` mudou para `ACCEPTED` (`2026-10-03T19:30:20Z`) com mensagem `[SISTEMA]: Estado alterado para ACCEPTED`. | O aceite muda o status em `/offers`, mas **nenhum registro aparece em `/orders`**, além de aceitar múltiplas trocas de estado (`REJECTED` $\leftrightarrow$ `ACCEPTED`) em sequência no log de `OFF-101`. | 🟢 **Passou** | Recomenda-se aceitar |
| **EAP 4.7.1** | Registro do Pedido | Oferta aceita gera pedido com ID único e dados das partes. | Após aceitar `OFF-101` em `NegotiationDesk.jsx`, consulta a `GET /orders`: retornou `404 Not Found`; não existe carrinho nem entidade de pedidos no `db.json`. | Sem encadeamento de oferta aceita para transação formal (`ISS-06`). | 🔴 **Falhou** | Recomenda-se rejeitar |
| **EAP 4.7.2** | Acompanhamento da Transação | Comprador e vendedor visualizam e atualizam status da transação. | Inspeção de `OperativeProfile.jsx` e `NegotiationDesk.jsx`: há apenas lista de ofertas/mensagens e avaliações estáticas no perfil (`@CyberGhost`, `@VoxelKnight`), sem painel de acompanhamento de pedidos. | Fluxo de acompanhamento transacional ausente (`ISS-06`). | 🔴 **Falhou** | Recomenda-se rejeitar |

---

## 4. Requisitos no Marco 1: Entrega Parcial (Todos em Aberto para Consolidação no M2)

> [!IMPORTANT]
> **Regra de Verificação de Requisitos no Marco 1:**  
> Nenhum requisito funcional ou não funcional é encerrado como "Atendido definitivamente" no Marco 1, pois toda a implementação desta etapa ainda depende do backend próprio em Express/PostgreSQL, validações seguras no servidor e adequações planejadas para o Marco 2 (ex.: senhas em texto plano no RNF03 ainda aguardam migração para `bcrypt`).

| ID Requisito | Descrição do Requisito | Pacotes EAP | Situação no Marco 1 | O que foi Entregue no M1 (`50a71da`) | O que Permanece Aberto para o Marco 2 |
|:---:|---|:---:|:---:|---|---|
| **RF01** | Cadastro e autenticação de usuários | 4.1.1, 4.1.2 | 🟡 **Em aberto (Entrega parcial M1)** | Telas de login/registro em `AuthLogin.jsx` operando sobre `/profiles` no `json-server`. | Substituir `json-server` por API Express com JWT, hash seguro de senhas, validação Zod e endereço completo de entrega. |
| **RF02** | Publicação e gerenciamento de anúncios | 4.2, 4.3 | 🟡 **Em aberto (Entrega parcial M1)** | Criação e listagem de anúncios com diagnóstico físico e foto em `DropAsset.jsx`. | Criar catálogo `/games` (20+ títulos), combobox/select guiado e interface de edição/exclusão (`ISS-01`, `ISS-02`, `ISS-03`). |
| **RF03** | Pesquisa e filtragem de anúncios | 4.4.1, 4.4.2 | 🟡 **Em aberto (Entrega parcial M1)** | Busca textual simples e botões de filtro por plataforma no `MarketFeed.jsx`. | Implementar filtros por faixa de preço e condição física, além de busca tolerante a erros (`ISS-04`). |
| **RF04** | Visualização detalhada dos produtos | 4.4.3 | 🟡 **Em aberto (Entrega parcial M1)** | `ProductDetails.jsx` exibe fotos, metadados de conservação e descrição dinâmica. | Integrar o bloco comparativo de benchmark de preços e regras de checkout/bloqueio no servidor (`ISS-05`). |
| **RF05** | Benchmark de preços de mercado | 4.5.1, 4.5.2 | 🔴 **Em aberto (Não entregue em M1)** | Nenhuma integração externa entregue na tela do produto em `50a71da`. | Implementar integração CheapShark + conversão USD/BRL com cache e exibição no detalhe do anúncio (`ISS-05`). |
| **RF06** | Envio e recebimento de ofertas | 4.6.1, 4.6.2 | 🟡 **Em aberto (Entrega parcial M1)** | `NegotiationDesk.jsx` envia, recebe, contrapropõe, aceita e recusa ofertas em `/offers`. | Impedir auto-aceite/auto-recusa no backend (visto em `OFF-MUSSLE5D`), travar condições de corrida e vincular ao pedido (`ISS-06`). |
| **RF07** | Registro de pedidos e transações | 4.7.1, 4.7.2 | 🔴 **Em aberto (Não entregue em M1)** | Não há entidade `/orders`, carrinho nem tela de acompanhamento de compra/venda. | Criar modelo de pedidos, checkout PIX, reserva atômica e tela de acompanhamento (`ISS-06`). |
| **RNF01** | Web Mobile-First e Responsiva | 3.2, 3.4 | 🟡 **Em aberto (Entrega parcial M1)** | Layout mobile funcional em largura estreita (`max-w-md`) com Tailwind CSS. | Adaptar navegação e grade responsiva dedicada para tablet e desktop. |
| **RNF02** | Tempo de Carregamento (< 3s local) | 3.1 | 🟡 **Em aberto (Entrega parcial M1)** | Resposta local rápida sobre mock `json-server` com 5 produtos. | Validar desempenho com banco PostgreSQL real e cache de APIs externas no Marco 2. |
| **RNF03** | Segurança de senhas | 4.1.1 | 🔴 **Em aberto (Provisório em M1)** | Por limitação do `json-server`, senhas são salvas em texto plano no `db.json` (ex.: `"123456"`). | Implementar hashing obrigatório com `bcryptjs` no servidor no Marco 2. |
| **RNF04** | Privacidade de dados e contato | 4.1, 4.6 | 🟡 **Em aberto (Entrega parcial M1)** | Feed não exibe e-mail publicamente na UI. | O mock `GET /profiles` ainda retorna `email` e `password_hash` na resposta JSON; blindar endpoints privados na API do Marco 2. |
| **RNF05** | Disponibilidade em ambiente local | 3.1 | 🟡 **Em aberto (Entrega parcial M1)** | Scripts Vite + `json-server` executam localmente na porta 3001. | Consolidar inicialização automática com Express + PostgreSQL e tratamento de erros no Marco 2. |
| **RNF06** | Usabilidade e feedback visual | 3.2 | 🟡 **Em aberto (Entrega parcial M1)** | Interface temática CRT clara e navegável em fluxo feliz. | Substituir `alert()` nativos por feedback inline por campo (Zod), toasts visuais e modais legíveis no Marco 2. |

---

## 5. Registro de Questões (Issues Log do Marco 1)

Cada critério não atendido da baseline foi formalizado como uma **Questão**, contendo identificador, descrição do impacto, responsável nominal e data-limite de correção para o Marco 2:

| ID Questão | Pacote Afetado | Descrição da Não-Conformidade | Impacto no Projeto | Responsável | Prazo de Correção |
|:---:|:---:|---|---|:---:|:---:|
| **ISS-01** | EAP 4.2 | Ausência da coleção `/games` no `db.json` com carga inicial de 20 títulos. | Compromete a padronização e o conceito de cadastro assistido. | Luciano Cunha Damaso Mello / Bernardo Dias Borio | 17/10/2026 |
| **ISS-02** | EAP 4.3.1 | Formulário `DropAsset.jsx` utiliza campo de texto livre em vez de seleção de catálogo. | Risco de inconsistência cadastral de mídias usadas (ex.: `"Estatistica games"`). | Luciano Cunha Damaso Mello | 17/10/2026 |
| **ISS-03** | EAP 4.3.3 | Ausência de interface e rotas para edição e remoção de anúncios ativos do vendedor. | Vendedor não consegue desativar item já vendido ou corrigir preço. | Luciano Cunha Damaso Mello | 24/10/2026 |
| **ISS-04** | EAP 4.4.2 | Filtros de busca restritos a botões de plataforma, sem filtro de preço e condição. | Reduz a capacidade do comprador de refinar itens desejados. | Matheus Dinis Francellino | 17/10/2026 |
| **ISS-05** | EAP 4.5 | Benchmark de preços inexistente na tela `ProductDetails.jsx`. | Falha no diferencial central do produto definido no Business Case. | Bernardo Dias Borio | 24/10/2026 |
| **ISS-06** | EAP 4.7 | Aceite de oferta não gera registro autônomo na coleção de pedidos/transações. | Impede o encadeamento contábil e o rastreamento formal de vendas. | Luciano Cunha Damaso Mello | 24/10/2026 |

---

## 6. Registro de Mudanças / Escopo Não Homologado (*Scope Creep*)

A verificação constatou que a equipe da PSW entregou código e telas para três funcionalidades que constam formalmente **fora da linha de base do MVP (Fase 2 — Pós-MVP)**. Em observância ao princípio de que *"gostar da tela não aprova escopo novo"*, tais itens são registrados abaixo como escopo não solicitado na baseline do Marco 1:

| ID Mudança | Funcionalidade Entregue | Arquivos e Rotas Identificados (`50a71da`) | Situação na Linha de Base | Parecer da Gerência de Projetos |
|:---:|---|---|:---:|---|
| **CR-01** | Chat P2P Interativo em Tempo Real (RF08) | `NegotiationDesk.jsx`, coleção `/messages` | Pós-MVP | **Escopo antecipado não autorizado.** Consumiu esforço antes da consolidação do Benchmark de Preços e Catálogo. |
| **CR-02** | Perfil de Reputação e Reviews (RF09) | `OperativeProfile.jsx`, `/profiles`, `/profile_reviews` | Pós-MVP | **Escopo antecipado não autorizado.** Métricas de reputação e saldo foram implementadas antes do fluxo de pedidos do MVP. |
| **CR-03** | Central de Suporte e Tickets (RF10) | `SupportTicket.jsx`, rota `/ticket`, `/tickets` | Pós-MVP | **Escopo antecipado não autorizado.** Módulo de atendimento ao cliente não compõe a linha de base do Marco 1. |

---

## 7. Próximas Ações e Decisões Pedidas ao Patrocinador

Com base na auditoria realizada, a equipe de Gerência de Projetos (GPTI) submete ao **Patrocinador** as seguintes deliberações com prazo de resposta até **12/10/2026**:

1. **Decisão sobre o Aceite do Marco 1:**
   * **Recomendação da Gerência:** **Aceite Condicional.**  
   * *Condição:* O patrocinador concede o aceite do Marco 1 mediante o compromisso formal da equipe de desenvolvimento (PSW) de sanar as Questões **ISS-01, ISS-02 e ISS-05** (Catálogo e Benchmark) na primeira sprint do Marco 2.
2. **Decisão sobre o Escopo Não Homologado (CR-01, CR-02, CR-03):**
   * **Recomendação da Gerência:** Não incorporar automaticamente os itens Pós-MVP sem avaliação formal de impacto, priorizando exclusivamente o fechamento do fluxo principal (`ISS-01` a `ISS-06`) ou formalizando sua inclusão mediante Solicitação de Mudança posterior caso o MVP esteja completo.
3. **Instrução Operacional para o Marco 2 (Status Report 2):**
   * Iniciar a partir da semana S11 (06/10/2026) o **apontamento individual de horas reais por atividade** para os 7 integrantes (entrando o período até a AV1 como planejado), preparando a base para o cálculo de Valor Agregado por pacote da EAP no Status Report 2.

---

### Encaminhamento e Assinaturas

**Pela Equipe de Gerência de Projetos (GPTI):**

**Gustavo Andrade de Souza**  
*Gerente de Projeto — Grupo 3 (Grupo D — SaveState Market)*  

**Assinatura:** __________________________________________________  
**Data:** 05 / 10 / 2026  

<br>

**Pela Equipe de Gerenciamento:**  
- Maria Clara Mousinho de Salles  
- Letícia Mendonça dos Santos  
- Rafael Barrionuevo de Souza  

---

### Decisão Formal do Patrocinador

( ) Aceite Pleno  
( ) Aceite Condicional (com base nas ressalvas ISS-01 a ISS-06)  
( ) Rejeição do Marco 1  

**Patrocinador:** Prof. Dr. Diogo Silveira Mendonça *(Papel de Validação e Aceite Formal)*  
**Assinatura:** __________________________________________________  
**Data:** ____ / ____ / ________
