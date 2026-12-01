import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import pg from "pg";
import { refKey } from "./refKey.js";

const { Pool } = pg;
const DB_PATH = path.resolve(process.env.DB_PATH || "db.json");
const DB_SCHEMA = process.env.DB_SCHEMA || "public";
const schemaName = `"${DB_SCHEMA.replaceAll('"', '""')}"`;
const recordsTable = `${schemaName}.savestate_records`;
const metadataTable = `${schemaName}.savestate_metadata`;

const COLLECTIONS = [
  "profiles",
  "products",
  "games",
  "price_references",
  "profile_reviews",
  "offers",
  "messages",
  "tickets",
  "notifications",
  "price_alerts",
  "orders",
  "refunds",
  "reports",
  "admin_audit",
];

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
let initialized = false;

const assertCollection = (name) => {
  if (!COLLECTIONS.includes(name)) throw new Error(`Coleção desconhecida: ${name}`);
};

export const newId = (prefix = "") =>
  `${prefix}${crypto.randomUUID().replace(/-/g, "").slice(0, 12)}`;

export async function initialize() {
  if (initialized) return;
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL não definido. Configure a conexão com PostgreSQL no ambiente.");
  }
  if (!/^[a-z_][a-z0-9_]*$/i.test(DB_SCHEMA)) {
    throw new Error("DB_SCHEMA deve conter apenas letras, números e sublinhados.");
  }

  await pool.query(`CREATE SCHEMA IF NOT EXISTS ${schemaName}`);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS ${recordsTable} (
      sequence bigserial NOT NULL,
      collection text NOT NULL,
      id text NOT NULL,
      data jsonb NOT NULL,
      PRIMARY KEY (collection, id)
    );
    ALTER TABLE ${recordsTable} ADD COLUMN IF NOT EXISTS sequence bigserial;
    CREATE TABLE IF NOT EXISTS ${metadataTable} (
      key text PRIMARY KEY,
      value text NOT NULL
    );
    CREATE UNIQUE INDEX IF NOT EXISTS savestate_profiles_email_uq
      ON ${recordsTable} (lower(data->>'email'))
      WHERE collection = 'profiles' AND data->>'email' IS NOT NULL;
    CREATE UNIQUE INDEX IF NOT EXISTS savestate_profiles_handle_uq
      ON ${recordsTable} (lower(data->>'handle'))
      WHERE collection = 'profiles' AND data->>'handle' IS NOT NULL;
    CREATE INDEX IF NOT EXISTS savestate_orders_pending_expiration_idx
      ON ${recordsTable} ((data->>'pending_expires_at'))
      WHERE collection = 'orders' AND data->>'status' = 'pending'
  `);

  const { rows } = await pool.query(
    `SELECT value FROM ${metadataTable} WHERE key = $1`,
    ["legacy_json_imported"],
  );
  if (!rows.length) {
    const client = await pool.connect();
    try {
      await client.query("BEGIN");
      const imported = await fs.readFile(DB_PATH, "utf8").then((text) => JSON.parse(text)).catch((error) => {
        if (error.code === "ENOENT") return {};
        throw error;
      });
      if (!imported || typeof imported !== "object" || Array.isArray(imported)) {
        throw new Error("O JSON legado deve conter um objeto de coleções.");
      }
      for (const collection of COLLECTIONS) {
        const records = Array.isArray(imported[collection]) ? imported[collection] : [];
        for (const record of records) {
          if (!record || typeof record !== "object" || Array.isArray(record)) continue;
          const importedRecord = { ...record, id: record.id ?? newId() };
          await client.query(
            `INSERT INTO ${recordsTable} (collection, id, data) VALUES ($1, $2, $3::jsonb) ON CONFLICT (collection, id) DO NOTHING`,
            [collection, String(importedRecord.id), JSON.stringify(importedRecord)],
          );
        }
      }
      await client.query(
        `INSERT INTO ${metadataTable} (key, value) VALUES ($1, $2) ON CONFLICT (key) DO NOTHING`,
        ["legacy_json_imported", new Date().toISOString()],
      );
      await client.query("COMMIT");
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  }

  await ensureReviewUniqueIndex();
  await ensureReportUniqueIndex();
  await ensureGameUniqueIndex();
  initialized = true;
}

// Nome do índice único das avaliações (#40): as rotas tratam o 23505 dele como 409.
export const REVIEW_UNIQUE_INDEX = "savestate_profile_reviews_author_profile_uq";

// Uma avaliação por (autor, avaliado). O CREATE UNIQUE INDEX falharia se o banco já tivesse
// duplicatas (criadas pela corrida antiga), então, numa transação com trava exclusiva:
// 1) apaga as duplicatas mantendo a mais antiga (menor sequence = primeira gravada);
// 2) recalcula a reputação dos perfis afetados com a mesma regra de syncReputation
//    (média das notas com 2 casas); 3) cria o índice. Avaliações legadas sem author_id
//    (só author_handle) ficam fora do índice; a checagem da rota continua cobrindo-as.
async function ensureReviewUniqueIndex() {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query(`LOCK TABLE ${recordsTable} IN SHARE ROW EXCLUSIVE MODE`);
    const { rows: removed } = await client.query(
      `DELETE FROM ${recordsTable} r
        USING ${recordsTable} keep
        WHERE r.collection = 'profile_reviews' AND keep.collection = 'profile_reviews'
          AND r.data->>'author_id' IS NOT NULL
          AND r.data->>'author_id' = keep.data->>'author_id'
          AND r.data->>'profile_id' = keep.data->>'profile_id'
          AND keep.sequence < r.sequence
        RETURNING r.data->>'profile_id' AS profile_id`,
    );
    const affected = [...new Set(removed.map((row) => row.profile_id))];
    if (affected.length) {
      await client.query(
        `UPDATE ${recordsTable} p
            SET data = p.data || jsonb_build_object('reputation', avgs.reputation)
           FROM (
             SELECT data->>'profile_id' AS profile_id,
                    round(avg(CASE WHEN data->>'rating' ~ '^[0-9]+(\\.[0-9]+)?$'
                                   THEN (data->>'rating')::numeric ELSE 0 END), 2)::float8 AS reputation
               FROM ${recordsTable}
              WHERE collection = 'profile_reviews' AND data->>'profile_id' = ANY($1::text[])
              GROUP BY data->>'profile_id'
           ) avgs
          WHERE p.collection = 'profiles' AND p.id = avgs.profile_id`,
        [affected],
      );
      console.log(`[store] ${removed.length} avaliação(ões) duplicada(s) removida(s); reputação recalculada.`);
    }
    await client.query(
      `CREATE UNIQUE INDEX IF NOT EXISTS ${REVIEW_UNIQUE_INDEX}
         ON ${recordsTable} ((data->>'author_id'), (data->>'profile_id'))
         WHERE collection = 'profile_reviews' AND data->>'author_id' IS NOT NULL`,
    );
    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

// Nome do índice único parcial das denúncias (#41): POST /reports trata o 23505 dele como 409.
export const REPORT_UNIQUE_INDEX = "savestate_reports_reporter_product_open_uq";

// Uma só denúncia OPEN por (denunciante, anúncio). Denúncias resolvidas (DISMISSED,
// RESOLVED_REMOVED) saem do índice parcial, então quem teve a denúncia descartada pode
// denunciar de novo. Duplicatas antigas (da corrida) não são apagadas, porque o admin precisa
// do histórico: numa transação com trava exclusiva, a OPEN mais antiga (menor sequence) fica
// aberta e as demais viram DISMISSED com resolved_by "SISTEMA" e duplicate_of = id da mantida.
// Depois o índice é criado. Rodar de novo não muda nada (não sobram duplicatas OPEN).
// Exportada só para os testes; a API a chama via initialize().
export async function ensureReportUniqueIndex() {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query(`LOCK TABLE ${recordsTable} IN SHARE ROW EXCLUSIVE MODE`);
    const { rowCount } = await client.query(
      `UPDATE ${recordsTable} r
          SET data = r.data || jsonb_build_object(
                'status', 'DISMISSED',
                'resolved_at', $1::text,
                'resolved_by', 'SISTEMA',
                'duplicate_of', d.keep_id)
         FROM (
           SELECT id,
                  row_number() OVER w AS rn,
                  first_value(id) OVER w AS keep_id
             FROM ${recordsTable}
            WHERE collection = 'reports' AND data->>'status' = 'OPEN'
              AND data->>'reporter_id' IS NOT NULL AND data->>'product_id' IS NOT NULL
           WINDOW w AS (PARTITION BY data->>'reporter_id', data->>'product_id' ORDER BY sequence)
         ) d
        WHERE r.collection = 'reports' AND r.id = d.id AND d.rn > 1`,
      [new Date().toISOString()],
    );
    if (rowCount) console.log(`[store] ${rowCount} denúncia(s) OPEN duplicada(s) marcada(s) como DISMISSED.`);
    await client.query(
      `CREATE UNIQUE INDEX IF NOT EXISTS ${REPORT_UNIQUE_INDEX}
         ON ${recordsTable} ((data->>'reporter_id'), (data->>'product_id'))
         WHERE collection = 'reports' AND data->>'status' = 'OPEN'`,
    );
    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

// Nome do índice único dos jogos (#42): as rotas de /games tratam o 23505 dele como 409.
export const GAME_UNIQUE_INDEX = "savestate_games_key_platform_uq";

// Um só jogo por (título normalizado, plataforma). O título normalizado fica gravado no
// próprio jogo, em ref_key (o índice não consegue normalizar acentos sozinho). Numa transação
// com trava exclusiva, para cada jogo, na ordem em que foram gravados:
// 1) o primeiro de cada (ref_key, plataforma) fica e recebe o ref_key, se ainda não tiver;
// 2) os repetidos são apagados, e os anúncios que apontavam para eles (game_id) passam para
//    o que ficou, então nenhum anúncio perde o jogo; 3) o índice é criado.
// Rodar de novo não muda nada. Exportada só para os testes; a API a chama via initialize().
export async function ensureGameUniqueIndex() {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query(`LOCK TABLE ${recordsTable} IN SHARE ROW EXCLUSIVE MODE`);
    const { rows: games } = await client.query(
      `SELECT id, data->>'title' AS title, data->>'platform' AS platform, data->>'ref_key' AS ref_key
         FROM ${recordsTable}
        WHERE collection = 'games'
        ORDER BY sequence`,
    );

    const kept = new Map(); // "ref_key|plataforma" → id do jogo que ficou
    let merged = 0;
    for (const game of games) {
      const key = refKey(game.title);
      const group = `${key}|${game.platform}`;
      if (!kept.has(group)) {
        kept.set(group, game.id);
        if (game.ref_key !== key) {
          await client.query(
            `UPDATE ${recordsTable}
                SET data = data || jsonb_build_object('ref_key', $2::text)
              WHERE collection = 'games' AND id = $1`,
            [game.id, key],
          );
        }
        continue;
      }
      await client.query(
        `UPDATE ${recordsTable}
            SET data = data || jsonb_build_object('game_id', $2::text)
          WHERE collection = 'products' AND data->>'game_id' = $1`,
        [game.id, kept.get(group)],
      );
      await client.query(`DELETE FROM ${recordsTable} WHERE collection = 'games' AND id = $1`, [game.id]);
      merged += 1;
    }
    if (merged) console.log(`[store] ${merged} jogo(s) duplicado(s) unificado(s) no catálogo.`);

    await client.query(
      `CREATE UNIQUE INDEX IF NOT EXISTS ${GAME_UNIQUE_INDEX}
         ON ${recordsTable} ((data->>'ref_key'), (data->>'platform'))
         WHERE collection = 'games' AND data->>'ref_key' IS NOT NULL`,
    );
    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

export async function list(name) {
  assertCollection(name);
  const { rows } = await pool.query(
    `SELECT data FROM ${recordsTable} WHERE collection = $1 ORDER BY sequence`,
    [name],
  );
  return rows.map(({ data }) => data);
}

export async function find(name, predicate) {
  return (await list(name)).filter(predicate);
}

// Filtro por igualdade feito no SQL (#43): traz só as linhas que casam, em vez da coleção
// inteira com as imagens. filters: { campo: valor }; valor null/undefined exige campo ausente.
// Campos e valores vão sempre como parâmetros $n, comparados como texto (data->>'campo').
export async function findBy(name, filters = {}) {
  assertCollection(name);
  const params = [name];
  const clauses = Object.entries(filters).map(([field, value]) => {
    params.push(field);
    const key = `$${params.length}`;
    if (value === null || value === undefined) return `(data->>(${key}::text)) IS NULL`;
    params.push(String(value));
    return `(data->>(${key}::text)) = $${params.length}`;
  });
  const where = clauses.length ? ` AND ${clauses.join(" AND ")}` : "";
  const { rows } = await pool.query(
    `SELECT data FROM ${recordsTable} WHERE collection = $1${where} ORDER BY sequence`,
    params,
  );
  return rows.map(({ data }) => data);
}

export async function get(name, id) {
  assertCollection(name);
  const { rows } = await pool.query(
    `SELECT data FROM ${recordsTable} WHERE collection = $1 AND id = $2`,
    [name, String(id)],
  );
  return rows[0]?.data ?? null;
}

export async function insert(name, row) {
  assertCollection(name);
  const record = { ...row, id: row.id ?? newId() };
  await pool.query(
    `INSERT INTO ${recordsTable} (collection, id, data) VALUES ($1, $2, $3::jsonb)`,
    [name, String(record.id), JSON.stringify(record)],
  );
  return record;
}

export async function update(name, id, patch) {
  assertCollection(name);
  const safePatch = Object.fromEntries(
    Object.entries(patch).filter(([key, value]) => key !== "id" && value !== undefined),
  );
  const { rows } = await pool.query(
    `UPDATE ${recordsTable} SET data = data || $3::jsonb WHERE collection = $1 AND id = $2 RETURNING data`,
    [name, String(id), JSON.stringify(safePatch)],
  );
  return rows[0]?.data ?? null;
}

// Update condicional (#39): só grava se o registro ainda atender às condições, numa única
// instrução (sem janela entre ler e gravar). Devolve o registro atualizado, ou null se ele
// não existe mais ou não atende às condições. Campos e valores vão sempre como parâmetros $n.
// conditions: { campo: { in: [...] } | { notIn: [...] } | { eq: valor } }, comparados como texto
// (data->>'campo'); eq: null exige campo ausente/nulo; notIn aceita campo ausente.
export async function updateWhere(name, id, patch, conditions = {}) {
  assertCollection(name);
  const safePatch = Object.fromEntries(
    Object.entries(patch).filter(([key, value]) => key !== "id" && value !== undefined),
  );
  const params = [name, String(id), JSON.stringify(safePatch)];
  const param = (value) => {
    params.push(value);
    return `$${params.length}`;
  };
  const clauses = [];
  for (const [field, rule] of Object.entries(conditions)) {
    if (!rule || typeof rule !== "object") throw new Error(`Condição inválida para ${field}.`);
    const key = param(field);
    if (Array.isArray(rule.in)) {
      clauses.push(`(data->>(${key}::text)) = ANY(${param(rule.in.map(String))}::text[])`);
    } else if (Array.isArray(rule.notIn)) {
      clauses.push(`((data->>(${key}::text)) IS NULL OR NOT ((data->>(${key}::text)) = ANY(${param(rule.notIn.map(String))}::text[])))`);
    } else if ("eq" in rule) {
      clauses.push(
        rule.eq === null || rule.eq === undefined
          ? `(data->>(${key}::text)) IS NULL`
          : `(data->>(${key}::text)) = ${param(String(rule.eq))}`,
      );
    } else if ("gt" in rule) {
      clauses.push(`(data->>(${key}::text)) > ${param(String(rule.gt))}`);
    } else if ("lte" in rule) {
      clauses.push(`(data->>(${key}::text)) <= ${param(String(rule.lte))}`);
    } else {
      throw new Error(`Condição inválida para ${field}.`);
    }
  }
  const where = clauses.length ? ` AND ${clauses.join(" AND ")}` : "";
  const { rows } = await pool.query(
    `UPDATE ${recordsTable} SET data = data || $3::jsonb WHERE collection = $1 AND id = $2${where} RETURNING data`,
    params,
  );
  return rows[0]?.data ?? null;
}

export async function updateWhereAndAudit(name, id, patch, conditions, auditRecord) {
  assertCollection(name);
  const safePatch = Object.fromEntries(
    Object.entries(patch).filter(([key, value]) => key !== "id" && value !== undefined),
  );
  const params = [name, String(id), JSON.stringify(safePatch)];
  const param = (value) => {
    params.push(value);
    return `$${params.length}`;
  };
  const clauses = [];
  for (const [field, rule] of Object.entries(conditions)) {
    if (!rule || typeof rule !== "object") throw new Error(`Condição inválida para ${field}.`);
    const key = param(field);
    if (Array.isArray(rule.in)) {
      clauses.push(`(data->>(${key}::text)) = ANY(${param(rule.in.map(String))}::text[])`);
    } else if ("eq" in rule) {
      clauses.push(
        rule.eq === null || rule.eq === undefined
          ? `(data->>(${key}::text)) IS NULL`
          : `(data->>(${key}::text)) = ${param(String(rule.eq))}`,
      );
    } else if ("gt" in rule) {
      clauses.push(`(data->>(${key}::text)) > ${param(String(rule.gt))}`);
    } else if ("lte" in rule) {
      clauses.push(`(data->>(${key}::text)) <= ${param(String(rule.lte))}`);
    } else {
      throw new Error(`Condição inválida para ${field}.`);
    }
  }
  const where = clauses.length ? ` AND ${clauses.join(" AND ")}` : "";
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const { rows } = await client.query(
      `UPDATE ${recordsTable}
          SET data = data || $3::jsonb
        WHERE collection = $1 AND id = $2${where}
        RETURNING data`,
      params,
    );
    if (!rows.length) {
      await client.query("ROLLBACK");
      return null;
    }
    await client.query(
      `INSERT INTO ${recordsTable} (collection, id, data) VALUES ('admin_audit', $1, $2::jsonb)`,
      [String(auditRecord.id), JSON.stringify(auditRecord)],
    );
    await client.query("COMMIT");
    return rows[0].data;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

export async function insertOrderWithReservations(productIds, expiresAt, buildOrder) {
  const ids = [...new Set(productIds.map(String))].sort();
  if (ids.length !== productIds.length) return { status: "duplicate_product" };

  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const { rows } = await client.query(
      `SELECT id, data FROM ${recordsTable}
        WHERE collection = 'products' AND id = ANY($1::text[])
        ORDER BY id FOR UPDATE`,
      [ids],
    );
    if (rows.length !== ids.length) {
      await client.query("ROLLBACK");
      return { status: "missing_product" };
    }

    const now = new Date();
    const products = rows.map(({ data }) => data);
    for (const product of products) {
      if (product.removal_pending) {
        await client.query("ROLLBACK");
        return { status: "reserved" };
      }
      const reservedUntil = Date.parse(product.reserved_until || "");
      if (Number.isFinite(reservedUntil) && reservedUntil > now.getTime()) {
        await client.query("ROLLBACK");
        return { status: "reserved" };
      }
    }

    const order = buildOrder(products);
    for (const product of products) {
      await client.query(
        `UPDATE ${recordsTable}
            SET data = data || $2::jsonb
          WHERE collection = 'products' AND id = $1`,
        [String(product.id), JSON.stringify({
          reserved_order_id: String(order.id),
          reserved_buyer_id: String(order.buyer_id),
          reserved_until: expiresAt,
        })],
      );
    }
    await client.query(
      `INSERT INTO ${recordsTable} (collection, id, data) VALUES ('orders', $1, $2::jsonb)`,
      [String(order.id), JSON.stringify(order)],
    );
    await client.query("COMMIT");
    return { status: "created", order };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

export async function updateUnreservedProduct(id, patch) {
  const safePatch = Object.fromEntries(
    Object.entries(patch).filter(([key, value]) => key !== "id" && value !== undefined),
  );
  const now = new Date().toISOString();
  const { rows } = await pool.query(
    `UPDATE ${recordsTable}
        SET data = data || $2::jsonb
      WHERE collection = 'products' AND id = $1
        AND COALESCE(data->>'removal_pending', 'false') <> 'true'
        AND ((data->>'reserved_until') IS NULL OR (data->>'reserved_until') <= $3)
      RETURNING data`,
    [String(id), JSON.stringify(safePatch), now],
  );
  if (rows.length) return { status: "updated", product: rows[0].data };
  return (await get("products", id))
    ? { status: "reserved" }
    : { status: "missing" };
}

export async function claimProductRemoval(id) {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const { rows } = await client.query(
      `SELECT data FROM ${recordsTable} WHERE collection = 'products' AND id = $1 FOR UPDATE`,
      [String(id)],
    );
    if (!rows.length) {
      await client.query("ROLLBACK");
      return { status: "missing" };
    }
    const product = rows[0].data;
    const reservedUntil = Date.parse(product.reserved_until || "");
    if (Number.isFinite(reservedUntil) && reservedUntil > Date.now()) {
      await client.query("ROLLBACK");
      return { status: "reserved" };
    }
    const { rows: updated } = await client.query(
      `UPDATE ${recordsTable}
          SET data = data || jsonb_build_object('removal_pending', true)
        WHERE collection = 'products' AND id = $1 RETURNING data`,
      [String(id)],
    );
    await client.query("COMMIT");
    return { status: "claimed", product: updated[0].data };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

export async function confirmOrderPaymentAndAudit(orderId, actorId, confirmedAt, auditRecord) {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const { rows: orderRows } = await client.query(
      `SELECT data FROM ${recordsTable} WHERE collection = 'orders' AND id = $1 FOR UPDATE`,
      [String(orderId)],
    );
    const order = orderRows[0]?.data;
    if (!order || order.status !== "pending" || !(String(order.pending_expires_at || "") > confirmedAt)) {
      await client.query("ROLLBACK");
      return null;
    }

    const productIds = [...new Set((order.items || []).map((item) => String(item.product_id)))].sort();
    const { rows: productRows } = await client.query(
      `SELECT id, data FROM ${recordsTable}
        WHERE collection = 'products' AND id = ANY($1::text[])
        ORDER BY id FOR UPDATE`,
      [productIds],
    );
    if (productRows.length !== productIds.length || productRows.some(({ data }) =>
      String(data.reserved_order_id) !== String(order.id) ||
      !(String(data.reserved_until || "") > confirmedAt)
    )) {
      await client.query("ROLLBACK");
      return null;
    }

    const updatedOrder = {
      ...order,
      status: "approved",
      approved_at: confirmedAt,
      approved_by: String(actorId),
    };
    await client.query(
      `UPDATE ${recordsTable} SET data = $2::jsonb WHERE collection = 'orders' AND id = $1`,
      [String(orderId), JSON.stringify(updatedOrder)],
    );
    for (const product of productRows) {
      await client.query(
        `UPDATE ${recordsTable}
            SET data = data || jsonb_build_object(
              'removal_pending', true,
              'reserved_order_id', NULL,
              'reserved_buyer_id', NULL,
              'reserved_until', NULL)
          WHERE collection = 'products' AND id = $1`,
        [product.id],
      );
    }
    await client.query(
      `INSERT INTO ${recordsTable} (collection, id, data) VALUES ('admin_audit', $1, $2::jsonb)`,
      [String(auditRecord.id), JSON.stringify(auditRecord)],
    );
    await client.query("COMMIT");
    return updatedOrder;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

export async function expirePendingOrders() {
  const now = new Date().toISOString();
  const { rows } = await pool.query(
    `SELECT data FROM ${recordsTable}
      WHERE collection = 'orders' AND data->>'status' = 'pending'
        AND data->>'pending_expires_at' <= $1`,
    [now],
  );
  const pending = rows.map(({ data }) => data);
  const expired = [];
  for (const order of pending) {
    const updated = await updateWhere(
      "orders",
      order.id,
      { status: "expired", expired_at: now },
      { status: { eq: "pending" }, pending_expires_at: { lte: now } },
    );
    if (!updated) continue;
    for (const item of order.items || []) {
      await updateWhere(
        "products",
        item.product_id,
        { reserved_order_id: null, reserved_buyer_id: null, reserved_until: null },
        { reserved_order_id: { eq: order.id } },
      );
    }
    expired.push(updated);
  }
  return expired;
}

export async function remove(name, id) {
  assertCollection(name);
  const { rowCount } = await pool.query(
    `DELETE FROM ${recordsTable} WHERE collection = $1 AND id = $2`,
    [name, String(id)],
  );
  return rowCount > 0;
}

export async function removeWhere(name, predicate) {
  const rows = await find(name, predicate);
  if (!rows.length) return 0;
  const ids = rows.map((row) => String(row.id));
  const { rowCount } = await pool.query(
    `DELETE FROM ${recordsTable} WHERE collection = $1 AND id = ANY($2::text[])`,
    [name, ids],
  );
  return rowCount;
}

export async function reset(initial = {}) {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query(`DELETE FROM ${recordsTable}`);
    for (const name of COLLECTIONS) {
      const records = Array.isArray(initial[name]) ? initial[name] : [];
      for (const row of records) {
        const record = { ...row, id: row.id ?? newId() };
        await client.query(
          `INSERT INTO ${recordsTable} (collection, id, data) VALUES ($1, $2, $3::jsonb)`,
          [name, String(record.id), JSON.stringify(record)],
        );
      }
    }
    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

export async function close({ dropSchema = false } = {}) {
  if (dropSchema) {
    if (process.env.NODE_ENV !== "test") throw new Error("A remoção do schema só é permitida em testes.");
    if (initialized) await pool.query(`DROP SCHEMA ${schemaName} CASCADE`);
  }
  await pool.end();
}