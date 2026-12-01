# 🕹️ SaveState Market // NULL//EXCHANGE

> **Plataforma P2P e marketplace para compra, venda e negociação de mídias físicas retrô e clássicas.**

Projeto desenvolvido para a disciplina de Programação Web (Grupo 3), com frontend em **React** + **Tailwind CSS** (mobile-first, com layout próprio para tablet e desktop) e uma **API REST própria em Node.js/Express**, com autenticação **JWT (Passport)**, validação com **Zod** e persistência em **PostgreSQL**.

---

## 🎯 Sobre o Projeto

O **SaveState Market** (codinome de interface *NULL//EXCHANGE*) é uma aplicação web para colecionadores de consoles antigos e jogos clássicos. O visual adota a estética *neo-noir / cyberpunk*, com linhas de varredura CRT (*scanlines*, que podem ser ligadas e desligadas), brilho em neon e cortes angulares nos elementos da interface.

Toda regra de negócio (valores de pedido, reservas, reembolsos, reputação, alertas, notificações e permissões) roda no servidor. O cliente envia só o necessário, como IDs de anúncios e quantidades.

### Principais Recursos

**Para quem compra e vende**
- **Cadastro e login com JWT:** conta com endereço de entrega (UF e cidade pelo IBGE, CEP pelo ViaCEP e rua escolhida na busca do OpenStreetMap/Nominatim), senha com hash bcrypt e token válido por 1 hora.
- **Feed de anúncios (Market Feed):** busca por título com tolerância a erros de digitação (coeficiente de Sørensen-Dice) e até 6 sugestões, mais filtros por plataforma, faixa de preço e conservação (caixa, manual, funcionamento).
- **Publicação de anúncios (Drop Asset):** escolha do jogo no catálogo com autocompletar, diagnóstico de conservação, compressão da imagem no navegador, prévia e sugestão de preço. O anunciante edita e exclui os próprios anúncios.
- **Benchmark de preço:** compara o valor anunciado com a cotação digital (CheapShark + câmbio USD→BRL), consultada pelo servidor com cache de 24h. O administrador pode informar um preço manual para títulos que a CheapShark não cobre.
- **Mesa de negociação (Negotiation Desk):** propostas e contrapropostas com chat por negociação. O chat continua aberto depois do aceite, para combinar envio e pagamento, e fica somente leitura se a proposta for recusada. Negociações aceitas são preservadas como histórico mesmo depois que o anúncio sai do ar.
- **Carrinho e checkout com PIX:** o servidor calcula os valores e reserva os anúncios por 15 minutos de forma atômica (dois compradores não reservam o mesmo item). Reservas expiradas são liberadas. O pedido só é aprovado quando o administrador confirma o recebimento do PIX.
- **Cancelamento de entrega e reembolso:** o vendedor pode cancelar a entrega de um pedido pago. O servidor gera um reembolso PIX e bloqueia a conta do vendedor para novas compras e anúncios até o administrador confirmar o pagamento e liberar a conta.
- **Perfil e avaliações:** histórico de compras (com destaque do pedido recém-pago), inventário, endereço, troca de senha e reputação calculada pelo servidor a partir das avaliações. Só avalia quem tem uma compra aprovada com a outra pessoa, e cada pessoa avalia a outra uma única vez.
- **Alertas de preço por título:** avisam quando surge um anúncio do jogo desejado pelo preço-alvo ou menos.
- **Notificações:** geradas pelo servidor para propostas, vendas, pagamentos, avaliações, alertas e reembolsos.
- **Denúncia de anúncio:** usuários logados denunciam anúncios de outras pessoas (falsificado, golpe, descrição enganosa, conteúdo impróprio ou outro).
- **Suporte (tickets):** chamados de usuários e de visitantes. O visitante recebe um código de acesso, mostrado uma única vez, para consultar o status e a resposta do ticket depois.
- **Recuperação de senha:** em "Esqueci a senha" o usuário abre um ticket. O administrador gera uma senha temporária, e no próximo login o sistema pede a troca.
- **Guia do sistema:** página `/help` com a explicação das funcionalidades.

**Para o administrador** (painel em `/admin`)
- **Pagamentos:** confirma o recebimento do PIX dos pedidos pendentes (com busca por pedido, comprador e item e filtros de status e período).
- **Reembolsos:** confirma o pagamento e libera a conta do vendedor (fluxo `pending` → `paid` → `released`).
- **Tickets:** muda o status e responde aos chamados.
- **Denúncias:** arquiva denúncias ou remove o anúncio denunciado.
- **Jogos:** mantém o catálogo de jogos e as referências de preço manuais.
- **Senhas:** encontra a conta pelo e-mail e gera uma senha temporária.
- **Auditoria:** histórico de confirmações e liberações de pagamento, atualizações de tickets, senhas temporárias, remoções de anúncios e arquivamento de denúncias. As transições financeiras são condicionais e gravadas com o registro de auditoria na mesma transação do PostgreSQL, o que impede confirmação dupla.

### Casos de uso atendidos

Os casos de uso estão descritos em `Prototipagem_Refinamento.md`.

| Caso de uso | Onde está no sistema |
| :--- | :--- |
| UC01: Sugerir preço de venda | Painel de sugestão de preço na tela de venda (`/sell`) |
| UC02: Pesquisar jogos | Busca e filtros do feed (`/`) |
| UC03: Comparar preço com benchmark externo | Benchmark no detalhe do anúncio e no feed; preços manuais em `/admin/games` |
| UC04: Visualizar detalhe e estado da mídia | Detalhe do anúncio (`/product/:id`) |
| UC05 e UC10: Fazer e enviar oferta | Mesa de negociação (`/offers`) |
| UC06: Registrar pedido de compra | Carrinho e checkout PIX (`/checkout`) |
| UC07: Avaliar o usuário | Avaliações no perfil, após compra aprovada |
| UC08: Chat entre vendedor e comprador | Chat de cada negociação (`/offers`) |
| UC09: Rastreio | Acompanhamento do status do pedido em "MINHAS COMPRAS" (`/profile`) e notificações. Não há integração com código de rastreio de transportadora. |
| UC11: Alerta de preço | Caixa de alerta no detalhe do anúncio e notificações |
| UC12: Abrir ticket de suporte | `/support` (usuário ou visitante) e `/admin/tickets` |
| UC13: Manter dados do jogo | `/admin/games` |
| UC14: Registrar anúncio | `/sell` e `/sell/:id/edit` |
| UC15: Deletar anúncio | Pelo anunciante (detalhe do anúncio) ou pelo administrador (`/admin/denuncias`) |
| UC16: Cancelar pedido de compra | Cancelamento de entrega pelo vendedor, com reembolso PIX (`/profile` e `/admin/reembolsos`) |

---

## 🛠️ Tecnologias Utilizadas

| Camada | Tecnologia | Finalidade |
| :--- | :--- | :--- |
| **Frontend** | [React 18](https://react.dev/) + [Vite 5](https://vitejs.dev/) | Interface em componentes e servidor de desenvolvimento com HMR |
| **Roteamento** | [React Router](https://reactrouter.com/) | Navegação client-side (SPA), rotas protegidas e rotas de administrador |
| **Dados no cliente** | [TanStack Query](https://tanstack.com/query) | Cache e sincronização das requisições à API |
| **Formulários** | [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/) | Formulários com validação no cliente |
| **Estilização** | [Tailwind CSS v3](https://tailwindcss.com/) | CSS utilitário e tema neo-noir customizado |
| **Avisos e PIX** | [React-Toastify](https://fkhadra.github.io/react-toastify/) e [qrcode.react](https://github.com/zpao/qrcode.react) | Notificações na tela e QR Code do PIX |
| **Estado global** | React Context API | Sessão, carrinho e efeito CRT |
| **Backend** | [Express 5](https://expressjs.com/) | API REST |
| **Autenticação** | [Passport](https://www.passportjs.org/) + `passport-jwt`, `jsonwebtoken`, `bcryptjs` | Login com JWT, hash de senhas e revogação de tokens na troca de senha |
| **Segurança HTTP** | [Helmet](https://helmetjs.github.io/) + limitador de tentativas próprio | Cabeçalhos de segurança, CSP e limites de login, cadastro e tickets |
| **Validação no servidor** | [Zod](https://zod.dev/) | A API valida todo corpo recebido |
| **Persistência** | PostgreSQL (`pg`) | Registros JSONB por coleção, com índices únicos e transações nos fluxos críticos; importa os dados legados de `db.json` uma única vez |
| **APIs externas** | CheapShark, AwesomeAPI (câmbio), IBGE, ViaCEP, Nominatim | Benchmark de preço (servidor) e endereço de entrega (navegador) |
| **Testes** | `node:test` | Testes de integração da API |
| **Concorrência** | [Concurrently](https://github.com/open-cli-tools/concurrently) | Sobe API e frontend em um único terminal |

---

## 📂 Estrutura de Diretórios

```
SaveStateMarket/
├── .env.example              # Modelo das variáveis de ambiente (copiar para .env)
├── db.json                   # Dados legados, importados uma única vez para o PostgreSQL
├── index.html                # Ponto de entrada HTML do Vite
├── package.json              # Dependências e scripts
├── postcss.config.js         # PostCSS para compilação do Tailwind
├── tailwind.config.js        # Paleta neo-noir e tipografia
├── vite.config.js            # Configuração do Vite (inclui a CSP do build)
├── Prototipagem_Refinamento.md  # Casos de uso, matriz CRUD e matriz perfil × funcionalidade
├── [GERÊNCIA DE TI]/         # Entregáveis de gerência do projeto (business case, EAP, relatórios, status reports)
├── server/                   # API REST (Express)
│   ├── index.js              # Inicialização: carrega .env, prepara o banco, roda a migração e sobe a API
│   ├── app.js                # Middlewares (helmet, CORS, JSON, Passport) e tratamento de erros
│   ├── auth.js               # Cadastro, login, JWT, troca de senha e perfis
│   ├── resources.js          # Anúncios, ofertas, mensagens, avaliações, tickets, pedidos, reembolsos, alertas, denúncias
│   ├── catalog.js            # Catálogo de jogos e referências de preço (CheapShark + câmbio)
│   ├── admin.js              # Rotas do administrador (/admin/*) e auditoria
│   ├── schemas.js            # Validação Zod do lado do servidor
│   ├── store.js              # Camada de dados PostgreSQL, índices, transações e importação do JSON legado
│   ├── migrate.js            # Migrações idempotentes e provisionamento do administrador
│   ├── rateLimit.js          # Limitador de tentativas em memória
│   ├── refkey.js             # Normalização de títulos (chave de comparação)
│   ├── alerts.js             # Regras dos alertas de preço
│   ├── notify.js             # Criação de notificações
│   ├── pix.js                # Gerador do PIX copia e cola (EMV) de demonstração
│   ├── http.js               # Erros HTTP, filtros de consulta e helpers
│   └── tests/
│       ├── api.test.mjs        # Fluxos principais da API
│       ├── catalog.test.mjs    # Catálogo de jogos e benchmark de preço
│       └── seguranca.test.mjs  # Autenticação, limites de tentativas e cabeçalhos
└── src/                      # Frontend (React)
    ├── App.jsx               # Rotas e providers globais
    ├── config.js             # URL da API
    ├── components/           # Header, Navbar, DesktopNav, GameCombobox, PriceBenchmark, ShippingAddressFields...
    ├── context/              # AuthContext, CartContext, CrtContext
    ├── hooks/                # Hooks de dados (useProducts, useOffers, useAdmin, useReports...)
    ├── pages/                # Telas da aplicação (inclui as páginas Admin*)
    ├── schemas/              # Schemas Zod dos formulários
    ├── services/             # Cliente da API, token, benchmark de preço
    └── utils/                # Preço pt-BR, busca, endereço, PIX, filtros, toasts
```

---

## 🚀 Como Executar a Aplicação

### Pré-requisitos
- [Node.js](https://nodejs.org/) **20 ou superior** (o script da API usa `node --watch` e os testes usam `node --test`).
- npm (instalado junto com o Node.js).
- [PostgreSQL](https://www.postgresql.org/download/) **14 ou superior**, instalado e em execução (local ou serviço gerenciado). Veja a etapa 3.

### 1. Clonar o repositório
```bash
git clone https://github.com/madinni/SaveStateMarket.git
cd SaveStateMarket
```

### 2. Instalar as dependências
```bash
npm install
```

### 3. Preparar o PostgreSQL
A API precisa de um PostgreSQL rodando e de um banco vazio para a aplicação. As tabelas são criadas sozinhas na primeira execução; você só precisa criar o banco.

1. Instale o PostgreSQL (no Windows, pelo instalador oficial; ele cria o serviço `postgresql-x64-<versão>`, que já inicia com o sistema, e pede uma senha para o usuário `postgres`, guarde-a). A porta padrão é `5432`.
2. Confira se o serviço está rodando:
   ```powershell
   # Windows (PowerShell)
   Get-Service *postgres*
   ```
   ```bash
   # Linux
   sudo systemctl status postgresql
   ```
3. Crie o banco da aplicação (será pedida a senha do usuário `postgres`):
   ```powershell
   # Windows (PowerShell); troque 18 pela versão instalada
   & "C:\Program Files\PostgreSQL\18\bin\createdb.exe" -U postgres savestate_market
   ```
   ```bash
   # Linux / macOS (ou Windows com o bin do PostgreSQL no PATH)
   createdb -U postgres savestate_market
   ```
   Também dá para criar pelo pgAdmin (clique direito em *Databases* → *Create* → *Database…*) ou pelo `psql` com `CREATE DATABASE savestate_market;`.
4. (Opcional, para rodar `npm test`) crie um segundo banco, só para os testes: `createdb -U postgres savestate_market_test`. Os testes criam e apagam schemas próprios nele; não use o banco da aplicação.

### 4. Configurar as variáveis de ambiente
Crie um arquivo `.env` na raiz do projeto a partir do modelo `.env.example`:

```bash
# Linux / macOS / Git Bash
cp .env.example .env

# Windows (PowerShell)
Copy-Item .env.example .env
```

No `.env`:
- Configure `DATABASE_URL` com a URL de conexão do PostgreSQL, no formato `postgresql://postgres:SUA_SENHA@localhost:5432/savestate_market` (se a senha tiver caracteres especiais, codifique-os: `@` → `%40`, `#` → `%23`, `:` → `%3A`, `/` → `%2F`, `%` → `%25`).
- Defina um valor próprio para `SEGREDO` (pelo menos 32 caracteres; a API não sobe com o valor de exemplo). Para gerar:
  ```bash
  node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
  ```
- Defina `ADMIN_EMAIL` e `ADMIN_PASSWORD` (pelo menos 12 caracteres) para ter uma conta de administrador. Veja a seção **Conta de administrador** abaixo.

| Variável | Obrigatória | Padrão | Descrição |
| :--- | :---: | :--- | :--- |
| `DATABASE_URL` | ✅ | — | URL de conexão PostgreSQL, por exemplo `postgresql://usuario:senha@localhost:5432/savestate_market`. |
| `SEGREDO` | ✅ | — | Segredo usado para assinar os tokens JWT. A API não inicia se ele faltar, for o valor de exemplo `troque-por-um-segredo` ou tiver menos de 32 caracteres. |
| `ADMIN_EMAIL` | | — | E-mail da conta de administrador. Sem ele (ou sem `ADMIN_PASSWORD`) não há administrador. |
| `ADMIN_PASSWORD` | | — | Senha do administrador, com pelo menos 12 caracteres (senão a API não sobe). |
| `PORT` | | `3001` | Porta da API. |
| `CORS_ORIGIN` | | `http://localhost:5173` | Origem do frontend autorizada a chamar a API. |
| `DB_PATH` | | `db.json` | Caminho do JSON legado a importar na primeira inicialização. Depois da importação, o backend usa somente o PostgreSQL. |
| `DB_SCHEMA` | | `public` | Schema do PostgreSQL usado pela aplicação (os testes usam um schema próprio por arquivo). |
| `TEST_DATABASE_URL` | só para `npm test` | — | Banco PostgreSQL descartável para os testes. |

> Se mudar a porta da API, atualize também `API_URL` em `src/config.js`.

### 5. Subir a API e o frontend
Para rodar os dois juntos em um único terminal:
```bash
npm run full-dev
```

Ou, se preferir, em dois terminais separados:
```bash
npm run server   # API Express em http://localhost:3001 (reinicia ao salvar arquivos)
npm run dev      # Frontend Vite em http://localhost:5173
```

Na primeira execução, a API cria as tabelas e os índices necessários e importa os dados de `db.json` (se o arquivo existir). A importação é registrada e não se repete. Em seguida são aplicadas as migrações de dados (hash de senhas, status de conta, alertas por título, reembolsos legados) e o provisionamento do administrador. Faça backup do banco antes de iniciar uma migração em produção.

> Se a API parar com `DATABASE_URL não definido`, falta a variável no `.env` (etapa 4). Se aparecer `password authentication failed`, a senha na URL está errada; se for `database "savestate_market" does not exist`, crie o banco (etapa 3); se for `ECONNREFUSED`, o serviço do PostgreSQL não está rodando ou a porta é outra.

### 6. Acessar no navegador
- **Interface Web:** [`http://localhost:5173`](http://localhost:5173)
- **API REST:** [`http://localhost:3001`](http://localhost:3001) (responde `{"api":"SaveState Market","status":"online"}`)

Crie uma conta em **/cadastrar** e depois entre em **/entrar** para usar as áreas protegidas (vender, negociar, checkout e notificações). Para o painel administrativo, entre com o `ADMIN_EMAIL` e o `ADMIN_PASSWORD` configurados; o administrador é levado direto para **/admin**.

### Outros scripts
| Comando | Descrição |
| :--- | :--- |
| `npm test` | Executa os testes de integração (`server/tests/*.test.mjs`); requer `TEST_DATABASE_URL`. Cada arquivo cria e remove o próprio schema. |
| `npm run build` | Gera o build de produção do frontend em `dist/`. |

No PowerShell, configure a URL do banco de testes antes de executar a suíte:
```powershell
$env:TEST_DATABASE_URL = "postgresql://usuario:senha@localhost:5432/savestate_market_test"
npm test
```

Para rodar um teste específico pelo nome:
```bash
node --test --test-name-pattern="aceite 02" "server/tests/*.test.mjs"
```

---

## 🛡️ Conta de administrador

A API não cria credenciais administrativas padrão. O administrador é provisionado a cada inicialização a partir de `ADMIN_EMAIL` e `ADMIN_PASSWORD`:

- Se não existir conta com esse e-mail, ela é criada com o papel de administrador (handle `@admin`).
- Se a conta existir, ela recebe o papel de administrador e a senha de `ADMIN_PASSWORD`. Para trocar a senha do administrador de forma permanente, altere `ADMIN_PASSWORD` no `.env` e reinicie a API (uma troca feita pelo perfil vale só até a próxima inicialização).
- Qualquer outro perfil com papel de administrador perde esse papel. Sem as duas variáveis, nenhum perfil fica como administrador.

O papel (`role`) nunca é definido pelo cliente.

---

## 🧭 Telas

| Rota | Tela | Acesso |
| :--- | :--- | :--- |
| `/` | Feed de anúncios com busca e filtros | Público |
| `/product/:id` | Detalhe do anúncio, benchmark, alerta de preço e denúncia | Público |
| `/profile` | Perfil, inventário, compras, endereço, avaliações e troca de senha | Público (dados pessoais só logado) |
| `/entrar`, `/cadastrar` | Login e cadastro | Público |
| `/support` (ou `/ticket`) | Abertura e consulta de tickets | Público |
| `/help` | Guia do sistema | Público |
| `/sell`, `/sell/:id/edit` | Publicar e editar anúncio | Logado |
| `/offers` (ou `/negotiation`) | Mesa de negociação e chat | Logado |
| `/checkout` | Carrinho e pagamento PIX | Logado |
| `/notifications` | Notificações | Logado |
| `/admin` | Painel e troca de senha do administrador | Administrador |
| `/admin/pagamentos`, `/admin/reembolsos` | Confirmação de pagamentos e reembolsos | Administrador |
| `/admin/tickets`, `/admin/denuncias` | Atendimento de tickets e denúncias | Administrador |
| `/admin/games`, `/admin/senhas`, `/admin/auditoria` | Catálogo de jogos, senhas temporárias e auditoria | Administrador |

---

## 🔌 Endpoints da API

Rotas marcadas com 🔒 exigem o cabeçalho `Authorization: Bearer <token>`; as marcadas com 🛡️ exigem também um usuário administrador. As rotas de listagem aceitam filtros `?campo=valor`, além de `_sort`, `_order` e `_limit`.

| Recurso | Endpoints |
| :--- | :--- |
| **Autenticação** | `POST /usuarios` (cadastro; senha de 8 a 72 bytes; 10 cadastros por IP por hora, depois `429`) · `POST /login` (após 5 falhas em 15 min para o mesmo IP + e-mail, ou 20 falhas do mesmo IP em qualquer e-mail, responde `429`; sucesso → `{ token, must_change_password }`) · 🔒 `GET/PATCH /usuarios/me` (`avatar_url` só `http(s)` ou `data:image/png\|jpeg\|webp\|gif;base64`, até 1,5 MB) · 🔒 `PATCH /usuarios/me/senha` (`{ current_password, new_password }`, nova com 8 a 72 bytes e diferente da atual; senha atual errada → `400` com `field: "current_password"`; 5 tentativas por usuário em 15 min, depois `429`; responde `{ message, token }`, **revoga todos os tokens anteriores** e zera `must_change_password`). O perfil do próprio usuário (`/usuarios/me`) traz `must_change_password`; o público não. |
| **Perfis públicos** | `GET /usuarios` · `GET /profiles` · `GET /profiles/:id` · 🔒 `PATCH /profiles/:id` (só o próprio). Perfis públicos não expõem e-mail, endereço, hash de senha nem papel. |
| **Anúncios** | `GET /products` · `GET /products/:id` · 🔒 `POST /products` (`game_id` do catálogo obrigatório; título e plataforma vêm do jogo; `image_url` com a mesma regra do `avatar_url`; conta com reembolso pendente → `403`) · 🔒 `PATCH/DELETE /products/:id` (só o anunciante; `PATCH` sem `game_id` mantém o jogo; anúncio reservado em checkout → `409`) |
| **Catálogo de jogos** | `GET /games` · `GET /games/:id` · 🛡️ `POST /games` · 🛡️ `PATCH/DELETE /games/:id` (título + plataforma únicos; duplicado → `409`) |
| **Referência de preço** | `GET /price_references` · `GET /price_references/lookup?title=` (só títulos do catálogo; consulta CheapShark + câmbio no servidor, cache de 24h; 300 consultas por IP por minuto) · 🛡️ `POST /price_references` (preço manual) · 🛡️ `PATCH/DELETE /price_references/:id` |
| **Avaliações** | `GET /profile_reviews` · 🔒 `POST /profile_reviews` · 🔒 `PATCH /profile_reviews/:id` (só com pedido `approved` entre as partes, senão `403`; uma avaliação por autor e avaliado, garantida por índice único: a segunda, mesmo em paralelo, responde `409`) |
| **Negociações** | 🔒 `GET/POST /offers` · 🔒 `GET/PATCH/DELETE /offers/:id` (`DELETE` de negociação `ACCEPTED` responde `409`; `PATCH` é condicional: em negociação encerrada responde `409` "Esta negociação já foi encerrada." e, se a outra parte gravou antes, `409` "A negociação foi atualizada pela outra parte. Recarregue e tente de novo."). Quando o anúncio sai do catálogo (venda ou exclusão), as negociações `ACCEPTED` e suas mensagens são preservadas com `product_title`, `product_price` e `product_removed: true`; as demais são apagadas. |
| **Mensagens** | 🔒 `GET/POST /messages` (`409` só em negociação recusada; mensagens não são editadas nem apagadas) |
| **Tickets** | `POST /tickets` (visitantes também, com `contact_email` obrigatório; o visitante recebe uma única vez `access_code` na resposta `201`; visitante: 5 tickets por IP por hora, depois `429`) · `POST /tickets/consulta` (`{ id, codigo }` → status e resposta do ticket; ticket inexistente ou código errado → `404`; 10 tentativas por IP em 15 min, depois `429`) · 🔒 `GET /tickets` · 🔒 `GET/PATCH/DELETE /tickets/:id` |
| **Notificações** | 🔒 `GET /notifications` · 🔒 `PATCH/DELETE /notifications/:id` (só o sistema cria notificações; `POST` → `403`) |
| **Alertas de preço** | 🔒 `GET/POST /price_alerts` · 🔒 `PATCH/DELETE /price_alerts/:id` |
| **Pedidos** | 🔒 `GET/POST /orders` · 🔒 `GET /orders/:id` (cada anúncio é reservado por 15 minutos e o prazo expirado libera a reserva; o comprador não altera o status do pagamento) |
| **Reembolsos** | 🔒 `GET/POST /refunds` (o vendedor cancela a entrega de um pedido aprovado; a conta fica bloqueada até o administrador confirmar e liberar) · 🔒 `PATCH /refunds/:id` (somente consulta) |
| **Denúncias** | 🔒 `POST /reports` (`reason`: `FALSIFICADO`, `GOLPE`, `DESCRICAO_ENGANOSA`, `CONTEUDO_IMPROPRIO` ou `OUTRO`; `403` no próprio anúncio, `409` se já houver denúncia aberta sua para o anúncio). Não há listagem pública. |
| **Administrador** | 🛡️ `GET /admin/orders` · 🛡️ `PATCH /admin/orders/:id/confirmar-pagamento` · 🛡️ `GET /admin/refunds` · 🛡️ `PATCH /admin/refunds/:id/confirmar-pagamento` · 🛡️ `PATCH /admin/refunds/:id/liberar` · 🛡️ `GET /admin/tickets` · 🛡️ `PATCH /admin/tickets/:id` (`status`, `admin_reply`) · 🛡️ `GET /admin/reports` · 🛡️ `PATCH /admin/reports/:id` (`{ "status": "DISMISSED" }`) · 🛡️ `DELETE /admin/products/:id` · 🛡️ `GET /admin/usuarios?email=` · 🛡️ `POST /admin/usuarios/:id/senha-temporaria` · 🛡️ `GET /admin/audit` |

As rotas de administrador respondem `401` sem token e `403` ("Acesso restrito ao administrador.") para usuários comuns.

Respostas de erro seguem o padrão `{ "message": "...", "field": "..." }`, com `400` (dados inválidos), `401` (sem token, token inválido ou emitido antes da última troca de senha), `403` (sem permissão), `404` (não encontrado), `409` (conflito), `413` (corpo grande demais: 100 KB em geral, 2 MB nas rotas com imagem), `429` (limite de tentativas) e `502` (benchmark externo indisponível).

---

## 🔐 Segurança

- Senhas com hash bcrypt; tokens JWT de 1 hora, revogados quando a senha muda.
- Limites de tentativas para login, troca de senha, cadastro, tickets de visitante, consulta de ticket e benchmark.
- Toda entrada validada com Zod no servidor; URLs de imagem restritas a `http(s)` e imagens raster em base64.
- O dono de cada registro vem sempre do token, nunca do corpo da requisição.
- A API desativa o `X-Powered-By` e usa o `helmet` (CSP `default-src 'none'`). O build do front (`npm run build`) injeta uma CSP no `index.html` (plugin em `vite.config.js`); se mudar a `API_URL` ou chamar outra API externa, atualize a lista de origens lá.
- Índices únicos e atualizações condicionais no PostgreSQL evitam duplicidades e condições de corrida (avaliações, denúncias, jogos, reservas, negociações e confirmações de pagamento).

> O PIX é de demonstração: o código copia e cola e o QR Code são gerados com uma chave fixa, e o pagamento é confirmado manualmente pelo administrador. Não há integração com banco ou gateway de pagamento.

---

## 👥 Equipe de Desenvolvimento

Projeto desenvolvido para fins acadêmicos como requisito de avaliação da disciplina de Programação Web (Grupo 3):

- **Bernardo Dias Borio**
- **Luciano Cunha Damaso Mello**
- **Matheus Dinis Francellino**

---

## 📜 Licença

Este projeto é de uso acadêmico e educacional, distribuído sob a licença **MIT**.
