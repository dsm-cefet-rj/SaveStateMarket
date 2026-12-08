# Relatório de Encerramento do Projeto — SaveState Market
**CEFET/RJ — Disciplinas de Programação Web (PSW) e Gerência de Projetos de TI (GPTI)**

---

## 1. Identificação e Contexto do Projeto

| Campo | Descrição |
|---|---|
| **Nome do Projeto** | **SaveState Market** *(Grupo 3 / Grupo D — codinome de interface: NULL//EXCHANGE)* |
| **Tipo de Projeto** | Marketplace P2P/C2C Web Mobile-First para Jogos Retrô e Mídias Físicas |
| **Professor / Patrocinador** | **Prof. Dr. Diogo Silveira Mendonça** |
| **Gerente de Projeto (GP)** | **Gustavo Andrade de Souza** |
| **Equipe de Gerenciamento (GPTI)** | Gustavo Andrade de Souza, Letícia Mendonça dos Santos, Maria Clara Mousinho de Salles, Rafael Barrionuevo de Souza |
| **Equipe de Desenvolvimento (PSW)** | Bernardo Dias Borio, Luciano Cunha Damaso Mello, Matheus Dinis Francellino |
| **Data de Início Formal** | 01/08/2026 |
| **Data de Conclusão / Encerramento** | 01/12/2026 *(Saneamento documental consolidado em 08/12/2026)* |
| **Repositório Oficial** | `https://github.com/madinni/SaveStateMarket` |

### 1.1 Objetivo do Projeto
O SaveState Market foi concebido no Business Case (`01_Business_Case.md`) e formalizado no Termo de Abertura do Projeto (`02_Termo_de_Abertura_do_Projeto.md`) com o propósito de oferecer uma plataforma web confiável para compra, venda e negociação de mídias físicas usadas de jogos clássicos no Brasil, com cadastro assistido por catálogo oficial, diagnóstico de conservação, benchmark externo de preços, negociação direta e registro estruturado de pedidos.

---

## 2. Verificação dos Critérios de Sucesso do Termo de Abertura (Seção 2.8)

Confrontam-se abaixo **todos os 6 critérios exatos de sucesso** estabelecidos na Seção 2.8 do `02_Termo_de_Abertura_do_Projeto.md`, registrando fielmente quais foram cumpridos e qual critério foi descumprido durante a execução:

| Objetivo (TAP Seção 2.8) | Critério de Sucesso Original do TAP | Parecer no Encerramento | Causa e Evidência Documental |
|---|---|---|---|
| **Entregar o MVP funcional dentro do prazo acadêmico** | O fluxo completo de publicação, pesquisa, benchmark e negociação está operacional até a data de entrega da disciplina. | 🟡 **Cumprido com reprogramação de prazo (`CR-05`)** | No prazo original (`02/11`), faltavam filtros de preço/condição (`4.4.2`), acompanhamento pós-venda (`4.7.2`) e testes (`5.1`–`5.5`). Reprogramado para `16/11` (Marco 2) e refinado até `01/12` dentro do teto letivo de `07/12/2026`. |
| **Garantir zero custo de infraestrutura na Fase 1** | Toda a hospedagem e banco de dados utilizam planos gratuitos ou recursos acadêmicos. | 🟢 **Cumprido** | Execução 100% local (Node.js + PostgreSQL + Vite) com APIs públicas gratuitas (CheapShark, AwesomeAPI, IBGE, ViaCEP, Nominatim), sem desembolso financeiro em nuvem paga. |
| **Alcançar cobertura de 100% dos requisitos do MVP** | Todos os requisitos RF01 a RF07 possuem funcionalidade implementada, testada e validada. | 🟡 **Cumprido no código (ressalva de evidência de testes conforme §3.4)** | Todos os requisitos RF01 a RF07 estão implementados no backend Express/PostgreSQL (`server/`) e frontend React (`src/`) até o Marco 2 (`Status_Report_03.md` e `04.md`); porém, sem log salvo da execução de `npm test` em banco `TEST_DATABASE_URL` no repositório (§3.4). |
| **Manter o escopo controlado** | **Nenhuma funcionalidade de Pós-MVP é adicionada antes da conclusão e validação do fluxo principal.** | 🔴 **NÃO CUMPRIDO no prazo original (Regularizado via `CR-01`..`04`)** | **Causa:** Antes de concluir catálogo, benchmark e pedidos no Marco 1 (`50a71da`), a equipe de PSW implementou Chat (`RF08`), Reputação (`RF09`) e Tickets (`RF10`), conforme registrado em `CR-01` a `CR-03` no `06_Relatorio_de_Verificacao_de_Escopo_Marco_1.md`. Posteriormente incorporou-se também a Área Administrativa/Reembolsos/Auditoria (`CR-04`), regularizada formalmente em `09_Registro_de_Mudancas_CR.md`. |
| **Validar a integração com fonte externa de preços** | A plataforma exibe referências de preço externas para pelo menos uma plataforma de jogos. | 🟢 **Cumprido** | Integração CheapShark + AwesomeAPI (USD→BRL) com cache de 24h (`server/catalog.js`, `PriceBenchmark.jsx`) e fallback manual em `/admin/games`. |
| **Obter aprovação acadêmica do projeto** | O projeto é aprovado na disciplina de Gerência de Projetos de TI. | 🟡 **Em avaliação pelo Patrocinador** | Sujeito à apreciação docente deste Termo de Encerramento e dos relatórios consolidados em `[GERÊNCIA DE TI]/`. |

---

## 3. Avaliação das Seis Áreas do Projeto (Planejado vs. Realizado e Parecer Final)

### 3.1 Escopo — Parecer: 🟢 Entregue com Adições via Mudança (`CR-01`–`CR-04`) e Ressalva Parcial no `UC09`

#### A. Funcionalidades Entregues no Sistema (Compradores, Vendedores e Administrador)
1. **Usuários, Segurança e Senhas (`server/auth.js`, `Entrar.jsx`, `Cadastrar.jsx`, `OperativeProfile.jsx`):**
   - Cadastro com endereço completo validado via APIs do **IBGE**, **ViaCEP** e **OpenStreetMap/Nominatim** (`ShippingAddressFields.jsx`);
   - Autenticação JWT (Passport, expiração 1h), hashing `bcryptjs`, troca de senha com revogação de tokens anteriores (`PATCH /usuarios/me/senha`) e fluxo de senha temporária gerada por admin (`must_change_password`, `PasswordChangeBanner.jsx`);
   - Perfis públicos sanitizados (sem exposição de e-mail, endereço ou hash).
2. **Catálogo Oficial e Anúncios (`server/catalog.js`, `DropAsset.jsx`, `GameCombobox.jsx`, `OwnerActions.jsx`):**
   - Catálogo base persistido no PostgreSQL com índice único de título + plataforma (`bd0f63d`);
   - Publicação assistida via combobox com autocompletar (`GameCombobox.jsx`), checklist físico, compressão de imagem no navegador e edição/exclusão exclusivas pelo dono (bloqueadas com `409` se o item estiver reservado em checkout).
3. **Descoberta, Benchmark e Alertas (`MarketFeed.jsx`, `PriceBenchmark.jsx`, `server/alerts.js`):**
   - Busca textual com tolerância a erros (Sørensen-Dice, até 6 sugestões), filtros combinados por plataforma, preço (`PriceInput.jsx` em BRL) e condição física;
   - Benchmark externo CheapShark + AwesomeAPI com cache de 24h, lookup controlado por catálogo com cache de falha (`refkey.js`, `bd0f63d`) e preços manuais cadastrados pelo admin;
   - Alertas de preço-alvo e central de notificações geradas exclusivamente pelo servidor.
4. **Negociação, Carrinho, Checkout PIX e Reembolsos (`NegotiationDesk.jsx`, `Checkout.jsx`, `server/resources.js`, `server/store.js`):**
   - Propostas e contrapropostas com travas contra condição de corrida e bloqueio de autoaceite; chat mantido aberto em `ACCEPTED` para combinar envio/pagamento e somente leitura em `REJECTED`, preservando histórico aceito mesmo após exclusão/venda do anúncio (`3ecb59c`);
   - Reserva atômica de anúncios por 15 minutos no checkout PIX (código EMV de demonstração e QR Code), com aprovação vinculada à confirmação do administrador (`c9ef151`, `d97ad86`);
   - Cancelamento de entrega pelo vendedor gerando reembolso PIX (`refunds`) com bloqueio preventivo da conta até liberação administrativa; avaliações pós-compra (1 por par com pedido `approved`, índice único) e denúncias (`POST /reports`).
5. **Painel Administrativo e Proteções (`server/admin.js`, `Admin*.jsx`, `server/app.js`, `server/rateLimit.js`):**
   - Páginas `/admin/pagamentos`, `/admin/reembolsos` (`pending` $\rightarrow$ `paid` $\rightarrow$ `released`), `/admin/auditoria` (trilha transacional imutável no PostgreSQL), `/admin/tickets`, `/admin/denuncias`, `/admin/games` e `/admin/senhas`;
   - Helmet (CSP rigorosa e remoção de `X-Powered-By`), validação integral via Zod no servidor, limites de payload (100 KB / 2 MB) e rate limiting por IP/rota.

#### B. O que Ficou Fora ou Parcialmente Atendido (com Condição e Causa)
- **UC09 — Sistema de Rastreio (`Prototipagem_Refinamento.md`):** **🟡 Atendido parcialmente.**  
  - *Condição entregue:* Acompanhamento interno do status do pedido (`pending` / `approved` / `cancelled` / reembolso) na aba `"MINHAS COMPRAS"` de `OperativeProfile.jsx` e via notificações no servidor.  
  - *O que ficou fora e causa:* **Não há integração com código de rastreio nem API de transportadora externa (ex.: Correios / Melhor Envio)**, em decorrência da restrição de orçamento zero para integrações pagas (TAP Seção 2.7) e priorização do fluxo principal de negociação e checkout dentro do semestre.

#### C. Registro Consolidado de Solicitações de Mudança (`09_Registro_de_Mudancas_CR.md`)

| ID | Descrição da Mudança | Motivo | Impacto / Tratamento no Projeto |
|:---:|---|---|---|
| **CR-01..03** | Incorporação de **RF08 (Chat)**, **RF09 (Reputação)** e **RF10 (Tickets)** ao produto final | Antecipados pela PSW no M1 (`50a71da`); remoção comprometeria a coesão das telas já prontas. | Esforço absorvido dentro do bloco M1 (`350h`) e ajustes finais pós-M2 (`3ecb59c`); **submetidos retroativamente sem aprovação prévia em M1**. |
| **CR-04** | Inclusão da **Área Administrativa (`/admin/*`)**, **Reembolsos PIX (`refunds`)** e **Auditoria (`/admin/audit`)** | Necessidade operacional de moderação, suporte, confirmação manual de pagamentos/estornos PIX e rastreabilidade transacional. | `+14,0h` da PSW entre `03/11` e `30/11` (Matheus `8h` + Bernardo `3h` + Luciano `3h`), dentro da baseline orçamentária + reserva. |
| **CR-05** | Reprogramação do **Marco 2** de `02/11/2026` para `16/11/2026` e encerramento até `01/12/2026` | Absorver atraso inicial de M1 (`ISS-01`–`ISS-06`), API Express e migração PostgreSQL. | +14 dias no corte de M2; encerramento concluído 6 dias antes de `07/12/2026`. |
| **CR-06** | **Reconciliação Contábil (`395h → 490h` EAP, Regra `0/100` e Série Oficial de `493,5h`)** | Eliminar divergência histórica (`204h`, `171,5h`, `367,5h`, `179,5h`, `395h` vs `490h`) e unificar `PV = AC = 350,0h` até AV1 + horas reais pós-AV1. | Consolida toda a série em uma régua única: **`BAC = R$ 24.500,00` (`490h`)** e **`AC = R$ 24.675,00` (`493,5h`)**. |

---

### 3.2 Tempo (Prazos) — Parecer: 🟡 Entregue com Atraso Intermediário de 14 Dias no M2 (Fechamento dentro da Janela Letiva)
- **Planejado (`03_Plano_do_Projeto.md`):** Conclusão em `02/11/2026`.
- **Realizado e Causa:** O Marco 1 (`05/10`) fechou com $IDP = 0,61$ devido às falhas `ISS-01` a `ISS-06` e dispersão em itens pós-MVP. Em `02/11` (`fc8d1a9`), restavam `4.4.2`, `4.7.2` e o Pacote 5 ($IDP = 0,74$), motivando a reprogramação do Marco 2 para `16/11` (+14 dias via `CR-05`, alcançando $IDP = 0,72$ enquanto `1.3`, `1.4`, `5.2` e `5.4`–`5.6` permaneciam abertos na regra `0/100`). Com as correções finais de `25/11` a `01/12`, todos os 34 pacotes fecharam em **`01/12/2026`** ($IDP = \mathbf{1,00}$), dentro do prazo-limite de `07/12/2026`.

---

### 3.3 Custo / Análise de Valor Agregado (EVA Final) — Parecer: 🟢 Entregue Dentro do Orçamento Total + Reserva de Contingência

Utiliza-se **exclusivamente uma única regra e coluna oficial de realizado** em todo o projeto (conforme `CR-06`): **soma dos 34 pacotes da EAP reconciliada pela regra `0/100`** ($ONT = 490,0\text{ h} = \text{R\$ } 24.500,00$), com as **horas até a AV1 entrando como planejadas (`350,0h = R$ 17.500,00`)** somadas às horas reais pós-AV1 (`143,5h = R$ 7.175,00`).

| Indicador de EVA | Planejado (`05_Dicionario_da_EAP.md`) | Realizado Oficial no Encerramento (`01/12`) | Interpretação Final |
|---|---:|---:|---|
| **$ONT$ ($BAC$)** | R$ 24.500,00 | R$ 24.500,00 | Soma exata dos 34 pacotes folha da EAP (`490,0h × R$ 50,00/h`). |
| **$VP$ ($PV$)** | R$ 24.500,00 | R$ 24.500,00 | 100% dos pacotes previstos no cronograma. |
| **$VA$ ($EV$)** | — | **R$ 24.500,00** | Soma pela regra **0/100** dos 34 pacotes concluídos (`490,0h × R$ 50,00/h`). |
| **$CR$ ($AC$)** | — | **R$ 24.675,00** | `350,0h` (AV1 planejadas) + `143,5h` reais pós-AV1 = **`493,5h`**. |
| **$VC$ ($CV$)** | — | **-R$ 175,00** | $VA - CR$ (Desvio de `3,5h` = `0,7%` acima do $BAC$, coberto pela Reserva de Contingência). |
| **$VPr$ ($SV$)** | — | **R$ 0,00** | Todos os 34 pacotes da EAP concluídos (`IDP = 1,00`). |
| **$IDC$ ($CPI$)** | 1,00 | **0,99** | Equilíbrio virtual entre esforço planejado e realizado (`24.500 / 24.675`). |
| **$IDP$ ($SPI$)** | 1,00 | **1,00** | 100% do escopo da EAP entregue ao término. |
| **$EPT$ ($ETC$)** | — | **R$ 0,00** | Nenhum pacote remanescente ($ONT - VA = 0$). |
| **$ENT$ ($EAC$)** | R$ 24.500,00 | **R$ 24.675,00** | Custo real definitivo no encerramento ($VNT = -\text{R\$ } 175,00$, absorvido pela reserva de `R$ 2.400,00`). |

#### Consolidação Final de Horas por Integrante (`493,5h = R$ 24.675,00`):

| Integrante | Papel | AV1 (`05/10`, Planejadas) | Pós-AV1 (`06/10`–`01/12`, Reais) | Total Oficial (AC) | Custo Total (R$ 50/h) | Fonte / Evidência |
|---|---|:---:|:---:|:---:|:---:|---|
| **Matheus Dinis Francellino** | Dev / PSW | 50,0h | 66,0h | **116,0h** | R$ 5.800,00 | `Relatorio_Atividades.docx` (`63h`) + `3ecb59c` (`3h` interface/bugs); `9447569` README (`0h`) |
| **Bernardo Dias Borio** | Dev / PSW | 50,0h | 13,5h | **63,5h** | R$ 3.175,00 | Pair programming (`5,5h`) + commits `9465dc2` (`3h`), `6166ec8` (`3h`), `bd0f63d` (`2h`) |
| **Luciano Cunha Damaso Mello** | Dev / PSW | 50,0h | 20,0h | **70,0h** | R$ 3.500,00 | Sessões nominais `27/10`–`10/11` (`17h`) + `30/11` `11:30–14:30` (`3h`, `c9ef151`..`9cf7cc5`) |
| **Gustavo Andrade de Souza** | GP / GPTI | 50,0h | 11,0h | **61,0h** | R$ 3.050,00 | Bloco AV1 (`50h`, incl. `9h` síncronas) + reuniões síncronas pós-AV1 (`11h`) |
| **Letícia Mendonça dos Santos** | Gerência / GPTI | 50,0h | 11,0h | **61,0h** | R$ 3.050,00 | Bloco AV1 (`50h`, incl. `9h` síncronas) + reuniões síncronas pós-AV1 (`11h`) + `cad23dd` |
| **Maria Clara Mousinho de Salles** | Gerência / GPTI | 50,0h | 11,0h | **61,0h** | R$ 3.050,00 | Bloco AV1 (`50h`, incl. `9h` síncronas) + reuniões síncronas pós-AV1 (`11h`) + `12aef3f`/`8d08241` |
| **Rafael Barrionuevo de Souza** | Gerência / GPTI | 50,0h | 11,0h | **61,0h** | R$ 3.050,00 | Bloco AV1 (`50h`, incl. `9h` síncronas) + reuniões síncronas pós-AV1 (`11h`) + `26ff4b3` |
| **TOTAL DO PROJETO** | **7 integrantes** | **350,0h** | **143,5h** | **493,5h** | **R$ 24.675,00** | **`490,0h` ($ONT$) + `3,5h` da Reserva de Contingência** |

---

### 3.4 Qualidade — Parecer: 🟡 Entregue com Ressalva de Evidência de Execução de Testes e Re-capturas Visuais

- **Suíte de Testes Automatizados (`server/tests/`):** A equipe de PSW implementou **74 casos de teste** com `node:test` (`43` em `api.test.mjs`, `15` em `catalog.test.mjs` e `16` em `seguranca.test.mjs`).
  - *Ressalva / Lacuna:* **Não há log nem captura de tela arquivados no repositório comprovando a execução verde da suíte contra um banco `TEST_DATABASE_URL`** (ao rodar localmente no estado atual do repositório com o `.env` de exemplo, ocorre erro de autenticação PostgreSQL `28P01` para o usuário placeholder `"usuario"`). Recomenda-se anexar print/log da execução verde caso exigido na homologação.
- **Defeitos Observados e Resolvidos:** Foram documentados **10 defeitos visuais e funcionais** na pasta `[GERÊNCIA DE TI]/Feedbacks/` (conforme tabela completa no `Status_Report_03.md`, Seção 2.2), destacando-se: chat bloqueando após aceite, chat sumindo após aceite, `<select>` sem autocompletar, erro de modal oculto atrás do backdrop, validação Zod apenas no console, campo numérico quebrando placeholder, rótulo/campo de preço pequeno e overflow na barra desktop. Todos os defeitos críticos funcionais foram corrigidos no código até `01/12/2026` (`c0ccdc3`, `3ecb59c`, `d97ad86`), porém **faltam prints pós-correção** comprovando visualmente o reteste de todas as telas.

---

### 3.5 Comunicações — Parecer: 🟡 Parcialmente Entregue (Atas Consolidadas Tardiamente e Sem Prints Externos do Patrocinador)

- **Avaliação frente ao Plano (`03_Plano_do_Projeto.md`, Seção 3.9):** As entregas técnicas e documentais foram comunicadas via GitHub (`d9b9bb6`, `bfe79df`, `26ff4b3`, `cad23dd`, `12aef3f`, `9d79935`, `cdd0eda`), e as deliberações das reuniões síncronas (`04/10`, `27/10`, `16/11` e `30/11`) foram consolidadas nos arquivos `[GERÊNCIA DE TI]/atas/2026-10-04.md` a `2026-11-30.md`.
- **O que faltou e causa:** Durante a execução corrente, as reuniões ocorreram por voz e WhatsApp sem registro imediato das atas na data (formalizadas apenas na revisão de fechamento) e **não foram arquivados no repositório prints ou comprovantes de envio/resposta com o Patrocinador (e-mail/Teams) nem aceite assinado anterior ao encerramento**.

---

### 3.6 Riscos — Parecer: 🟢 Gerenciado e Encerrado (Todos os Riscos do Plano Fechados)

| # | Risco do Plano (`03`, Seção 3.8) / Risco Novo | Tipo / Resp. | Situação Final | Resposta Executada e Eficácia no Fechamento |
|:-:|:---|---|:---:|---|
| 1 | **Dependência de fontes externas** | Ameaça / Bernardo | 🟢 **Fechado** | CheapShark + AwesomeAPI com cache de 24h (`9465dc2`), cache de falha e rate limit (`bd0f63d`) + preços manuais no admin. **Eficaz.** |
| 2 | **Informações incorretas** | Ameaça / Maria Clara | 🟢 **Fechado** | Catálogo oficial com índice único (`bd0f63d`), `GameCombobox.jsx` (`3ecb59c`), checklist físico obrigatório e denúncias. **Eficaz.** |
| 3 | **Baixa adesão** | Ameaça / Letícia | 🟢 **Fechado (Escopo local)** | Carga inicial de 22 jogos e perfis/anúncios semente em `db.json` importada ao PostgreSQL. |
| 4 | **Fraudes e conflitos** | Ameaça / Rafael | 🟢 **Fechado** | Bloqueio de autoaceite/autocompra, reserva atômica 15 min, bloqueio de vendedor em reembolso e auditoria transacional (`d97ad86`). **Eficaz.** |
| 5 | **Crescimento do escopo** | Ameaça / Gustavo | 🟡 **Ocorreu e encerrado via CR** | Pós-MVP (`RF08`–`RF10`), Admin, Reembolsos e Auditoria entraram sem pedido prévio; contingência de corte não acionada; regularizado por `CR-01`..`04`. |
| 6 | **Segurança e privacidade** | Ameaça / Matheus | 🟢 **Fechado** | Hash `bcryptjs`, JWT, revogação na troca de senha (`PATCH /usuarios/me/senha`), Helmet/CSP, Zod, rate limit e `seguranca.test.mjs`. **Eficaz.** |
| 7 | **Atraso por curva de aprendizado** | Ameaça / Luciano | 🟢 **Ocorreu e encerrado** | Causou atraso de M1 e reprogramação de 14 dias em M2; resolvido via pair programming (`28–31/10`), concentração PostgreSQL (`6bd70e6`) e comunicação direta. |
| 8 | **Adoção por comunidades de colecionadores** | Oportunidade / Letícia | ⚪ **Não explorada** | Aplicação mantida em ambiente acadêmico local sem deploy aberto ao público. |
| 9 | **Risco Novo: `.env` rastreado no Git** | Ameaça / Matheus e Luciano | 🟢 **Fechado** | Removido do versionamento recente e substituído por `.env.example` no commit `ef91041`. **Eficaz.** |
| 10 | **Risco Novo: Condições de corrida / duplo clique** | Ameaça / Matheus e Luciano | 🟢 **Fechado** | Índices únicos e transações condicionais no PostgreSQL (`c0ccdc3`, `bd0f63d`, `d97ad86`). **Eficaz.** |
| 11 | **Risco Novo: Defeitos visuais e fluxo (`Feedbacks/`)** | Ameaça / Matheus e Bernardo | 🟢 **Tratado no código** | 10 defeitos catalogados em `16/11` e tratados até `3ecb59c`/`bd0f63d`/`d97ad86` *(pendente apenas arquivamento de prints pós-correção)*. |

- **Reserva de Contingência Final (`02_Termo_de_Abertura_do_Projeto.md`, Seção 2.10):** Da reserva prevista de **48,0 horas (`R$ 2.400,00`)**, foram consumidas **`3,5 horas` (`R$ 175,00`)** para cobrir o excedente final entre `493,5h` realizadas e `490,0h` do $ONT$, restando **`44,5 horas` (`R$ 2.225,00`) de saldo positivo na reserva** (além da Reserva Gerencial de `R$ 500,00` intacta).

---

## 4. Registro de Lições Aprendidas (Fato — Causa — Ação / Ativos de Processos)

### Lição 1: Verificação Contínua por Pacote da EAP para Evitar *Scope Creep* Precoce
- **Fato:** Na auditoria do Marco 1 (`06_Relatorio_de_Verificacao_de_Escopo_Marco_1.md`), seis entregas nucleares do MVP — catálogo de jogos (`ISS-01`), cadastro assistido (`ISS-02`), gerenciamento de anúncios (`ISS-03`), filtros (`ISS-04`), benchmark (`ISS-05`) e pedidos (`ISS-06`) — não haviam sido implementadas, enquanto funcionalidades classificadas como Pós-MVP (chat, perfil/reputação e tickets) já estavam funcionais no protótipo.
- **Causa:** A ausência de verificação semanal guiada pelos critérios de aceite do `05_Dicionario_da_EAP.md` e a falta de portão formal de aprovação entre a equipe técnica e a gerência de escopo permitiram o avanço sobre itens fora da baseline antes da conclusão dos pacotes 4.2 a 4.7.
- **Ação / Recomendação (Ativos de Processos):** Instituir portão semanal obrigatório de conferência contra o Dicionário da EAP antes de liberar qualquer card ou branch de escopo complementar ou não formalizado em Solicitação de Mudança.

### Lição 2: Coerência entre Matriz de Capacidade, Dicionário da EAP e Medição desde a Semana 1
- **Fato:** Durante a execução até a revisão final, coexistiram divergências de linha de base (`395h` somadas no Dicionário da EAP original vs. `490h` no Plano do Projeto) e quatro séries distintas de horas acumuladas (`204h`, `171,5h`, `367,5h` e `179,5h`), além de ausência de apontamentos nominais nas 10 primeiras semanas (AV1) e forte assimetria de carga pós-AV1 entre desenvolvimento (`99,5h`, com Matheus concentrando `66,0h`) e gerência síncrona (`44,0h`).
- **Causa:** Planejamento inicial baseado em capacidade fixa uniforme (`5h/semana`) sem validação cruzada automática da soma dos pacotes folha e sem rito de apontamento semanal por tarefa desde o início do projeto.
- **Ação / Recomendação (Ativos de Processos):** Exigir validação cruzada automática entre as somas de esforço da EAP, do Plano e do Cronograma na aprovação da baseline, acompanhada de medição semanal real por entrega a partir da Semana 1 (reconciliada neste fechamento por `CR-06`).

### Lição 3: Rastreabilidade de Comunicações e Atas Formais no Repositório
- **Fato:** Decisões operacionais importantes (como a repartição de entrega em `16/11` e ajustes de prazo entre `02/11` e `01/12`) ocorreram em chamadas de voz e WhatsApp sem registro imediato em ata versionada e sem arquivamento dos comprovantes de envio/resposta com o patrocinador.
- **Causa:** Preferência por comunicação instantânea informal sem designar secretário rotativo para publicar ata curta ao final de cada call.
- **Ação / Recomendação (Ativos de Processos):** Padronizar o template em `atas/AAAA-MM-DD.md` ao término de toda reunião síncrona e salvar comprovante/print de envio e devolutiva de cada marco ao patrocinador no repositório.

### Lição 4: Registro Contínuo de Horas e Evidências de Teste por Pull Request
- **Fato:** Parte dos apontamentos nominais da PSW precisou ser recomposta tardiamente por commits e sessões, e as evidências de execução dos testes (`npm test`) e retestes visuais pós-correção (`Feedbacks/`) não foram salvas junto aos commits de encerramento.
- **Causa:** Falta de checklist obrigatório de *Definition of Done* vinculando horas reais, pacote EAP e print/log de verificação em cada entrega.
- **Ação / Recomendação (Ativos de Processos):** Adotar como regra operacional que toda entrega técnica ou Pull Request registre horas por pacote da EAP e anexe evidência de execução dos testes/telas alteradas.

---

## 5. Transição do Produto para Operação e Sustentação (`README.md`)

1. **Pré-requisitos:** Node.js **20+** (`node --watch`, `node --test`), npm e PostgreSQL **14+** em execução;
2. **Clonagem e Instalação:** `git clone https://github.com/madinni/SaveStateMarket.git`, `cd SaveStateMarket`, `npm install`;
3. **Banco e Variáveis (`.env` a partir de `.env.example`):** Criar banco `savestate_market` no PostgreSQL (e `savestate_market_test` opcional para testes) e configurar `DATABASE_URL`, `SEGREDO` (mínimo 32 caracteres), `ADMIN_EMAIL` e `ADMIN_PASSWORD` (mínimo 12 caracteres);
4. **Execução e Migração Automática:** `npm run full-dev` (ou `npm run server` na porta `3001` e `npm run dev` na porta `5173`). Na primeira execução, `server/migrate.js` cria tabelas/índices idempotentemente e importa `db.json` uma única vez;
5. **Testes e Build de Produção:** Definir `$env:TEST_DATABASE_URL` apontando para `savestate_market_test` e rodar `npm test`; rodar `npm run build` para gerar `dist/` com CSP via `vite.config.js`.

---

## 6. Desmobilização, Arquivamento e Documentos Vivos do GitHub (`main`)

Com a conclusão das atividades em `01/12/2026` (e revisão documental de saneamento em `08/12/2026`), desmobilizam-se formalmente os integrantes de PSW (Bernardo Dias Borio, Luciano Cunha Damaso Mello, Matheus Dinis Francellino) e de GPTI (Gustavo Andrade de Souza, Letícia Mendonça dos Santos, Maria Clara Mousinho de Salles, Rafael Barrionuevo de Souza).

### 6.1 Documentos Vivos Consolidados no Repositório (`[GERÊNCIA DE TI]/`)

| Artefato / Documento Vivo | Link Direto no GitHub (`main`) |
|---|---|
| **Business Case** | [`01_Business_Case.md`](https://github.com/madinni/SaveStateMarket/blob/main/%5BGER%C3%8ANCIA%20DE%20TI%5D/01_Business_Case.md) |
| **Termo de Abertura (TAP)** | [`02_Termo_de_Abertura_do_Projeto.md`](https://github.com/madinni/SaveStateMarket/blob/main/%5BGER%C3%8ANCIA%20DE%20TI%5D/02_Termo_de_Abertura_do_Projeto.md) |
| **Plano do Projeto (atualizado com CR-05/CR-06 e comunicações)** | [`03_Plano_do_Projeto.md`](https://github.com/madinni/SaveStateMarket/blob/main/%5BGER%C3%8ANCIA%20DE%20TI%5D/03_Plano_do_Projeto.md) |
| **EAP e Matriz de Rastreabilidade (atualizada)** | [`04_Estrutura_Analitica_do_Projeto_EAP.md`](https://github.com/madinni/SaveStateMarket/blob/main/%5BGER%C3%8ANCIA%20DE%20TI%5D/04_Estrutura_Analitica_do_Projeto_EAP.md) |
| **Dicionário da EAP (reconciliado em 490h + regra `0/100`)** | [`05_Dicionario_da_EAP.md`](https://github.com/madinni/SaveStateMarket/blob/main/%5BGER%C3%8ANCIA%20DE%20TI%5D/05_Dicionario_da_EAP.md) |
| **Verificação de Escopo — Marco 1** | [`06_Relatorio_de_Verificacao_de_Escopo_Marco_1.md`](https://github.com/madinni/SaveStateMarket/blob/main/%5BGER%C3%8ANCIA%20DE%20TI%5D/06_Relatorio_de_Verificacao_de_Escopo_Marco_1.md) |
| **Acompanhamento — Transição (02/11) e Marco 2 (16/11)** | [`07_Relatorio_de_Acompanhamento_e_Avanco_Marco_2.md`](https://github.com/madinni/SaveStateMarket/blob/main/%5BGER%C3%8ANCIA%20DE%20TI%5D/07_Relatorio_de_Acompanhamento_e_Avanco_Marco_2.md) |
| **Relatório de Encerramento do Projeto** | [`08_Relatorio_de_Encerramento_do_Projeto.md`](https://github.com/madinni/SaveStateMarket/blob/main/%5BGER%C3%8ANCIA%20DE%20TI%5D/08_Relatorio_de_Encerramento_do_Projeto.md) |
| **Registro de Mudanças (`CR-01` a `CR-06`)** | [`09_Registro_de_Mudancas_CR.md`](https://github.com/madinni/SaveStateMarket/blob/main/%5BGER%C3%8ANCIA%20DE%20TI%5D/09_Registro_de_Mudancas_CR.md) |
| **Status Reports 01 a 04** | [`Status_Report_01.md`](https://github.com/madinni/SaveStateMarket/blob/main/%5BGER%C3%8ANCIA%20DE%20TI%5D/Status_Report_01.md) · [`Status_Report_02.md`](https://github.com/madinni/SaveStateMarket/blob/main/%5BGER%C3%8ANCIA%20DE%20TI%5D/Status_Report_02.md) · [`Status_Report_03.md`](https://github.com/madinni/SaveStateMarket/blob/main/%5BGER%C3%8ANCIA%20DE%20TI%5D/Status_Report_03.md) · [`Status_Report_04.md`](https://github.com/madinni/SaveStateMarket/blob/main/%5BGER%C3%8ANCIA%20DE%20TI%5D/Status_Report_04.md) |
| **Atas de Reunião e Evidências de Qualidade** | [`atas/`](https://github.com/madinni/SaveStateMarket/tree/main/%5BGER%C3%8ANCIA%20DE%20TI%5D/atas) · [`Feedbacks/`](https://github.com/madinni/SaveStateMarket/tree/main/%5BGER%C3%8ANCIA%20DE%20TI%5D/Feedbacks) |
| **Documentação Técnica e Prototipação** | [`README.md`](https://github.com/madinni/SaveStateMarket/blob/main/README.md) · [`Prototipagem_Refinamento.md`](https://github.com/madinni/SaveStateMarket/blob/main/Prototipagem_Refinamento.md) |

---

## 7. Termo Formal de Encerramento e Aceite do Patrocinador

### Declaração de Encerramento e Submissão ao Aceite:
Submetemos ao Patrocinador o projeto **SaveState Market**, concluído tecnicamente no branch `main` e documentado com registro transparente do cumprimento e desvios frente aos critérios originais do Termo de Abertura (incluindo o descumprimento inicial do critério de escopo controlado na Seção 2.8), entregas parciais (`UC09`), solicitações de mudança (`CR-01` a `CR-06`), análise de valor agregado por pacote da EAP (`05_Dicionario_da_EAP.md` = `490,0h`, série oficial `AC = 493,5h`), rastreamento dos 10 defeitos em `Feedbacks/` e ressalvas documentais remanescentes (ausência de prints externos de envio/resposta com o patrocinador, re-capturas pós-correção e log salvo de execução do `npm test`).

Rio de Janeiro, 01 de dezembro de 2026 *(revisão documental de consolidação: 08/12/2026)*.

<br>

____________________________________________________  
**Gustavo Andrade de Souza**  
*Gerente de Projeto — GPTI*

<br>

____________________________________________________  
**Prof. Dr. Diogo Silveira Mendonça**  
*Professor / Patrocinador do Projeto — CEFET/RJ*
