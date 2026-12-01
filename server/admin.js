// Rotas exclusivas do administrador (UC12, UC13, UC15 e UC16): tickets, reembolsos
// denúncias de anúncio e recuperação de senha (senha temporária). Todas passam por exigeAdmin (401 sem token, 403 usuário comum)
// e seguem a ordem 404 → 409.
import { Router } from "express";
import { randomInt } from "node:crypto";
import bcrypt from "bcryptjs";
import * as store from "./store.js";
import { exigeAdmin, liberarLimitesDaConta, BCRYPT_CUSTO } from "./auth.js";
import { fail, parse, sameId, now, applyQuery, exigeGravado } from "./http.js";
import { notify } from "./notify.js";
import { exigeItem, removeProductCascade, brl, semSegredoTicket } from "./resources.js";
import * as S from "./schemas.js";

const router = Router();
router.use("/admin", exigeAdmin);

const TICKET_STATUS_LABEL = { OPEN: "aberto", IN_PROGRESS: "em andamento", CLOSED: "fechado" };

const criarRegistroAuditoria = (req, action, entity_type, entity_id, details = {}) => ({
  id: store.newId("AUD-"),
  actor_id: req.user.id,
  action,
  entity_type,
  entity_id: String(entity_id),
  details,
  created_at: now(),
});

async function registrarAcaoAdmin(req, action, entity_type, entity_id, details = {}) {
  await store.insert("admin_audit", criarRegistroAuditoria(req, action, entity_type, entity_id, details));
}

router.get("/admin/audit", async (req, res) => {
  res.json(applyQuery(await store.list("admin_audit"), req.query));
});

// ---------------------------------------------------------------- Pagamentos de pedidos
router.get("/admin/orders", async (req, res) => {
  await store.expirePendingOrders();
  const rows = (await store.list("orders")).map((order) => ({
    id: order.id,
    total: order.total,
    status: order.status,
    buyer_id: order.buyer_id,
    buyer_handle: order.buyer_handle,
    item_titles: (order.items || []).map((item) => item.title),
    created_at: order.created_at,
    pending_expires_at: order.pending_expires_at ?? null,
    approved_at: order.approved_at ?? null,
  }));
  res.json(applyQuery(rows, req.query));
});

router.patch("/admin/orders/:id/confirmar-pagamento", async (req, res) => {
  await store.expirePendingOrders();
  const order = await exigeItem("orders", req.params.id, "Pedido");
  const confirmedAt = now();
  const updated = await store.confirmOrderPaymentAndAudit(
    order.id,
    req.user.id,
    confirmedAt,
    criarRegistroAuditoria(req, "ORDER_PAYMENT_CONFIRMED", "order", order.id, { total: order.total }),
  );
  if (!updated) fail(409, "Este pedido não está aguardando pagamento ou a reserva expirou.");
  for (const item of order.items || []) await removeProductCascade(item.product_id);
  for (const sellerId of new Set((order.items || []).map((item) => String(item.seller_id)))) {
    const titles = order.items.filter((item) => sameId(item.seller_id, sellerId)).map((item) => item.title);
    await notify(sellerId, {
      type: "ORDER",
      title: "Pagamento confirmado",
      body: `${order.buyer_handle} pagou via PIX: ${titles.join(", ")}. Prepare o envio.`,
      link: "/profile",
    });
  }
  res.json(updated);
});

// ---------------------------------------------------------------- Tickets
router.get("/admin/tickets", async (req, res) => {
  // O hash do código de consulta do visitante nunca é exposto, nem ao admin.
  res.json(applyQuery(await store.list("tickets"), req.query).map(semSegredoTicket));
});

router.patch("/admin/tickets/:id", async (req, res) => {
  const ticket = await exigeItem("tickets", req.params.id, "Ticket");
  const body = parse(S.adminTicketUpdateSchema, req.body);
  if (body.status === undefined && body.admin_reply === undefined) {
    fail(400, "Informe o novo status ou uma resposta.", "status");
  }

  const patch = { ...body, updated_at: now() };
  if (body.admin_reply !== undefined) {
    patch.replied_at = patch.updated_at;
    patch.replied_by = req.user.id;
  }
  const updated = semSegredoTicket(exigeGravado(
    await store.updateWhereAndAudit(
      "tickets",
      ticket.id,
      patch,
      {},
      criarRegistroAuditoria(req, "TICKET_UPDATED", "ticket", ticket.id, {
        status: body.status ?? ticket.status,
        replied: body.admin_reply !== undefined,
      }),
    ),
    "Ticket",
  ));

  // Visitante (GUEST_SESSION) não tem conta: o admin usa o contact_email exibido na tela.
  if (ticket.author_id && ticket.author_id !== "GUEST_SESSION") {
    const partes = [];
    if (body.status) partes.push(`Status: ${TICKET_STATUS_LABEL[body.status]}.`);
    if (body.admin_reply) partes.push(`Resposta: ${body.admin_reply}`);
    await notify(ticket.author_id, {
      type: "TICKET",
      title: `Ticket ${ticket.id} atualizado`,
      body: `${ticket.subject}. ${partes.join(" ")}`.slice(0, 500),
      link: "/support",
    });
  }
  res.json(updated);
});

// ---------------------------------------------------------------- Recuperação de senha
// O projeto não envia e-mail: o usuário abre um ticket de visitante, o admin acha a conta
// pelo e-mail, gera uma senha temporária e a repassa pela resposta do ticket. O usuário
// entra com ela e é induzido a trocar (must_change_password: true até o PATCH /usuarios/me/senha).

// Sem caracteres ambíguos (0/O, 1/l/I). 54 símbolos × 12 posições ≈ 69 bits.
const ALFABETO_SENHA = "ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
const TAMANHO_SENHA_TEMPORARIA = 12;

// crypto.randomInt é uniforme (sem viés de módulo) e usa o gerador criptográfico do Node.
function gerarSenhaTemporaria() {
  let senha = "";
  for (let i = 0; i < TAMANHO_SENHA_TEMPORARIA; i += 1) senha += ALFABETO_SENHA[randomInt(ALFABETO_SENHA.length)];
  return senha;
}

// Só o necessário para o admin conferir a conta: nada de hash, endereço, saldo etc.
const resumoConta = (p) => ({
  id: p.id,
  name: p.name ?? null,
  handle: p.handle,
  email: p.email,
  role: p.role === "admin" ? "admin" : "user",
  account_status: p.account_status ?? "active",
  created_at: p.created_at ?? null,
});

// Busca exata (sem diferenciar maiúsculas) por e-mail. Sem e-mail → 400: nunca lista todos.
router.get("/admin/usuarios", async (req, res) => {
  const { email } = parse(S.adminUserSearchSchema, req.query);
  const achados = await store.find("profiles", (p) => String(p.email ?? "").toLowerCase() === email);
  res.json(achados.slice(0, 1).map(resumoConta));
});

router.post("/admin/usuarios/:id/senha-temporaria", async (req, res) => {
  const alvo = await exigeItem("profiles", req.params.id, "Usuário");
  if (alvo.role === "admin") {
    fail(403, "Não é possível gerar senha temporária para um administrador. Use a troca de senha do próprio perfil.");
  }

  const temporary_password = gerarSenhaTemporaria();
  const password_hash = await bcrypt.hash(temporary_password, BCRYPT_CUSTO);
  // password_changed_at derruba todos os tokens emitidos antes (mesma regra da troca de senha).
  const atualizado = exigeGravado(
    await store.updateWhereAndAudit(
      "profiles",
      alvo.id,
      {
        password_hash,
        password_changed_at: now(),
        must_change_password: true,
      },
      {},
      criarRegistroAuditoria(req, "USER_PASSWORD_RESET", "profile", alvo.id),
    ),
    "Usuário",
  );
  liberarLimitesDaConta(atualizado);

  res.json({
    message: "Senha temporária gerada. Repasse ao usuário pela resposta do ticket: ela não será exibida de novo.",
    temporary_password,
  });
});

// ---------------------------------------------------------------- Reembolsos
router.get("/admin/refunds", async (req, res) => {
  res.json(applyQuery(await store.list("refunds"), req.query));
});

router.patch("/admin/refunds/:id/confirmar-pagamento", async (req, res) => {
  const refund = await exigeItem("refunds", req.params.id, "Reembolso");
  const confirmedAt = now();
  const updated = await store.updateWhereAndAudit(
    "refunds",
    refund.id,
    { status: "paid", paid_at: confirmedAt, paid_confirmed_by: req.user.id },
    { status: { eq: "pending" } },
    criarRegistroAuditoria(req, "REFUND_PAYMENT_CONFIRMED", "refund", refund.id, { amount: refund.amount }),
  );
  if (!updated) fail(409, "Este reembolso não está aguardando confirmação de pagamento.");
  await notify(refund.buyer_id, {
    type: "REFUND",
    title: "Reembolso confirmado",
    body: `O pagamento de ${brl(refund.amount)} referente a ${refund.item_titles.join(", ")} foi confirmado pelo administrador.`,
    link: "/profile",
  });
  await notify(refund.seller_id, {
    type: "REFUND",
    title: "Pagamento do reembolso confirmado",
    body: `O pagamento de ${brl(refund.amount)} foi confirmado. Sua conta aguarda a liberação do administrador.`,
    link: "/profile",
  });
  res.json(updated);
});

// Fluxo pending → paid (administrador confirma) → released (administrador libera a conta).
router.patch("/admin/refunds/:id/liberar", async (req, res) => {
  const refund = await exigeItem("refunds", req.params.id, "Reembolso");
  const releasedAt = now();
  const updated = await store.updateWhereAndAudit(
    "refunds",
    refund.id,
    { status: "released", released_at: releasedAt, released_by: req.user.id },
    { status: { eq: "paid" } },
    criarRegistroAuditoria(req, "REFUND_RELEASED", "refund", refund.id, { amount: refund.amount }),
  );
  if (!updated) fail(409, "Só é possível liberar reembolsos já confirmados pelo administrador.");
  const emAberto = await store.find(
    "refunds",
    (r) => sameId(r.seller_id, refund.seller_id) && (r.status === "pending" || r.status === "paid"),
  );
  const seller = await store.get("profiles", refund.seller_id);
  if (seller && !emAberto.length) await store.update("profiles", seller.id, { account_status: "active" });

  await notify(refund.seller_id, {
    type: "REFUND",
    title: "Reembolso liberado",
    body: emAberto.length
      ? `O administrador liberou o reembolso ${refund.id} (${brl(refund.amount)}). Ainda há reembolso(s) em aberto na sua conta.`
      : `O administrador liberou o reembolso ${refund.id} (${brl(refund.amount)}). Sua conta foi desbloqueada.`,
    link: "/profile",
  });
  res.json(updated);
});

// ---------------------------------------------------------------- Denúncias
// Abertas primeiro (e, dentro de cada grupo, as mais recentes). Com _sort, vale o pedido.
router.get("/admin/reports", async (req, res) => {
  const products = await store.list("products");
  const productIds = new Set(products.map((p) => String(p.id)));
  const rows = (await store.list("reports")).map((r) => ({ ...r, product_exists: productIds.has(String(r.product_id)) }));
  let result = applyQuery(rows, req.query);
  if (!req.query._sort) {
    result = [...result].sort((a, b) => {
      const aberto = Number(b.status === "OPEN") - Number(a.status === "OPEN");
      if (aberto) return aberto;
      return String(b.created_at || "").localeCompare(String(a.created_at || ""));
    });
  }
  res.json(result);
});

router.patch("/admin/reports/:id", async (req, res) => {
  const report = await exigeItem("reports", req.params.id, "Denúncia");
  parse(S.adminReportUpdateSchema, req.body);
  if (report.status !== "OPEN") fail(409, "Esta denúncia já foi resolvida.");
  const updated = await store.updateWhereAndAudit(
    "reports",
    report.id,
    { status: "DISMISSED", resolved_at: now(), resolved_by: req.user.id },
    { status: { eq: "OPEN" } },
    criarRegistroAuditoria(req, "REPORT_DISMISSED", "report", report.id),
  );
  if (!updated) {
    if (!await store.get("reports", report.id)) fail(404, "Denúncia não encontrado.");
    fail(409, "Esta denúncia já foi resolvida.");
  }
  res.json(exigeGravado(updated, "Denúncia"));
});

// UC15: o admin remove o anúncio (cascata de negociações e mensagens) e fecha as denúncias abertas dele.
router.delete("/admin/products/:id", async (req, res) => {
  const product = await exigeItem("products", req.params.id, "Anúncio");
  await removeProductCascade(product.id);
  await registrarAcaoAdmin(req, "PRODUCT_REMOVED", "product", product.id, { title: product.title });

  const resolved_at = now();
  const abertas = await store.find("reports", (r) => sameId(r.product_id, product.id) && r.status === "OPEN");
  for (const report of abertas) {
    await store.update("reports", report.id, { status: "RESOLVED_REMOVED", resolved_at, resolved_by: req.user.id });
  }

  await notify(product.seller_id, {
    type: "MODERATION",
    title: "Anúncio removido",
    body: `Seu anúncio "${product.title}" foi removido pelo administrador por violar as regras do marketplace.`,
    link: "/profile",
  });
  res.json({ resolved_reports: abertas.length });
});

export default router;
