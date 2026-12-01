// Ajusta os registros (incluindo os importados do antigo db.json) na primeira execução:
// - senhas em texto puro viram hash bcrypt (a aula pede senhaHash, nunca a senha);
// - perfis sem account_status ficam "active";
// - alertas antigos (por anúncio) passam a ser alertas por título;
// - reembolsos antigos "paid" (que já desbloqueavam a conta) passam a "released";
// Tudo é idempotente: rodar de novo não altera nada.
import bcrypt from "bcryptjs";
import * as store from "./store.js";
import { now } from "./http.js";
import { createDemoPixPayload } from "./pix.js";

// Provisiona o administrador somente pelas variáveis ADMIN_EMAIL e ADMIN_PASSWORD.
// Sem elas, nenhum perfil conhecido do código recebe acesso administrativo.
export async function garantirAdmin() {
  const profiles = await store.list("profiles");
  const adminEmail = String(process.env.ADMIN_EMAIL || "").trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || "";
  if (!adminEmail || !adminPassword) {
    let revoked = false;
    for (const profile of profiles.filter((p) => p.role === "admin")) {
      await store.update("profiles", profile.id, { role: "user" });
      revoked = true;
    }
    return revoked;
  }
  if (adminPassword.length < 12) throw new Error("ADMIN_PASSWORD deve ter pelo menos 12 caracteres.");

  const reservado = profiles.find((p) => String(p.email).toLowerCase() === adminEmail);
  let changed = false;
  for (const profile of profiles.filter((p) => p.role === "admin")) {
    if (!reservado || String(profile.id) !== String(reservado.id)) {
      await store.update("profiles", profile.id, { role: "user" });
      changed = true;
    }
  }

  if (reservado) {
    const wasLegacyPassword = await bcrypt.compare("admin", reservado.password_hash || "");
    const wrongConfiguredPassword = reservado.password_hash
      ? !(await bcrypt.compare(adminPassword, reservado.password_hash))
      : true;
    const needsProvisioning = reservado.role !== "admin" || wasLegacyPassword || wrongConfiguredPassword;
    if (needsProvisioning) {
      const password_hash = await bcrypt.hash(adminPassword, 10);
      await store.update("profiles", reservado.id, {
        role: "admin",
        account_status: "active",
        password_hash,
        password_changed_at: now(),
      });
      return true;
    }
    return changed;
  }

  const password_hash = await bcrypt.hash(adminPassword, 10);

  const handleEmUso = (h) => profiles.some((p) => String(p.handle).toLowerCase() === h.toLowerCase());
  const handle = handleEmUso("@admin") ? `@admin_${store.newId().slice(0, 4)}` : "@admin";
  await store.insert("profiles", {
    id: crypto.randomUUID(),
    handle,
    email: adminEmail,
    password_hash,
    shipping_address: null,
    role: "admin",
    account_status: "active",
    reputation: 5,
    total_transactions: 0,
    success_rate: 100,
    vault_balance: 0,
    clearance_level: "LEVEL_3",
    created_at: now(),
  });
  return true;
}

const isBcrypt = (value) => /^\$2[aby]\$\d{2}\$/.test(String(value || ""));

export async function migrate() {
  let changed = 0;

  for (const order of await store.list("orders")) {
    const pix_copy_paste = createDemoPixPayload(order.total, order.id);
    const patch = {};
    if (order.pix_copy_paste !== pix_copy_paste) patch.pix_copy_paste = pix_copy_paste;
    if (order.status === "pending" && !order.pending_expires_at) {
      patch.status = "expired";
      patch.expired_at = now();
    }
    if (Object.keys(patch).length) {
      await store.update("orders", order.id, patch);
      changed += 1;
    }
  }
  for (const refund of await store.list("refunds")) {
    const pix_copy_paste = createDemoPixPayload(refund.amount, refund.id);
    if (refund.pix_copy_paste !== pix_copy_paste) {
      await store.update("refunds", refund.id, { pix_copy_paste });
      changed += 1;
    }
  }

  for (const profile of await store.list("profiles")) {
    const patch = {};
    if (profile.password_hash && !isBcrypt(profile.password_hash)) {
      patch.password_hash = await bcrypt.hash(String(profile.password_hash), 10);
    }
    if (!profile.account_status) patch.account_status = "active";
    if (Object.keys(patch).length) {
      await store.update("profiles", profile.id, patch);
      changed += 1;
    }
  }

  for (const alert of await store.list("price_alerts")) {
    if (alert.title) continue;
    const product = alert.product_id ? await store.get("products", alert.product_id) : null;
    await store.update("price_alerts", alert.id, {
      title: alert.product_title || product?.title || "Título desconhecido",
      platform: product?.platform ?? null,
    });
    changed += 1;
  }

  // Antes, "paid" já desbloqueava a conta. No fluxo novo (pending → paid → released) o
  // vendedor com reembolso "paid" continua refund_pending até o admin liberar. Por isso só
  // migra "paid" de vendedor que NÃO está bloqueado: é o legado, e rodar de novo não muda nada.
  for (const refund of await store.list("refunds")) {
    if (refund.status !== "paid") continue;
    const seller = await store.get("profiles", refund.seller_id);
    if (seller?.account_status === "refund_pending") continue;
    await store.update("refunds", refund.id, {
      status: "released",
      released_at: refund.paid_at || now(),
      released_by: "MIGRACAO",
    });
    changed += 1;
  }

  if (await garantirAdmin()) changed += 1;

  if (changed) console.log(`[migrate] ${changed} registro(s) atualizados no PostgreSQL.`);
}
