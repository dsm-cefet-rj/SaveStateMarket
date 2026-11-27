// Testes de integração: catálogo (UC13) e referência de preço (UC03), em schema PostgreSQL isolado.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "savestate-catalog-"));
if (!process.env.TEST_DATABASE_URL) throw new Error("Defina TEST_DATABASE_URL para executar os testes com PostgreSQL.");
process.env.DATABASE_URL = process.env.TEST_DATABASE_URL;
process.env.DB_SCHEMA = `savestate_test_catalog_${process.pid}`;
process.env.NODE_ENV = "test";
process.env.DB_PATH = path.join(tmp, "db.json");
process.env.SEGREDO = crypto.randomBytes(48).toString("hex");

const store = await import("../store.js");
const { createApp } = await import("../app.js");
const { resetFalhasLookup } = await import("../catalog.js");
const { resetAllLimiters } = await import("../rateLimit.js");
const { refKey } = await import("../refKey.js");
const bcrypt = (await import("bcryptjs")).default;

const realFetch = globalThis.fetch;
let externalCalls = 0;
let cheapSharkFails = false;
let cheapSharkBody = [{ gameID: "178613", steamAppID: "613830", cheapest: "14.99", external: "CHRONO TRIGGER" }];

let server;
let base;
let adminToken;
let userToken;

async function call(method, url, { token, body } = {}) {
  const res = await realFetch(base + url, {
    method,
    headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const text = await res.text();
  return { status: res.status, body: text ? JSON.parse(text) : null };
}

// Como o servidor grava: o jogo guarda o título normalizado em ref_key.
const game = (id, title, platform) => ({ id, title, platform, region: "NTSC-U", cover_url: "", ref_key: refKey(title) });

before(async () => {
  await store.initialize();
  // O servidor usa o fetch global para falar com a CheapShark: aqui ele é trocado por um stub.
  globalThis.fetch = async (url) => {
    const target = String(url);
    if (target.includes("cheapshark.com")) {
      externalCalls += 1;
      if (cheapSharkFails) throw new Error("CheapShark fora do ar");
      return Response.json(cheapSharkBody);
    }
    if (target.includes("awesomeapi.com.br")) return Response.json({ USDBRL: { bid: "5.00" } });
    throw new Error(`fetch inesperado: ${target}`);
  };

  const hash = await bcrypt.hash("senha-teste", 4);
  await store.reset({
    profiles: [
      { id: "u-admin", handle: "@adm", email: "adm@teste.io", password_hash: hash, role: "admin", account_status: "active" },
      { id: "u-user", handle: "@user", email: "user@teste.io", password_hash: hash, account_status: "active" },
    ],
    games: [
      game("game-001", "Super Mario World", "SNES (CART)"),
      game("game-002", "Chrono Trigger", "SNES (CART)"),
      game("game-003", "Super Metroid", "SNES (CART)"),
      game("game-004", "Halo 3", "XBOX 360"),
      game("game-005", "Hollow Knight", "SWITCH (CART)"),
    ],
    products: [
      { id: "prod-halo", game_id: "game-004", title: "Halo 3", platform: "XBOX 360", price: 50, seller_id: "u-user" },
    ],
  });

  await new Promise((resolve) => {
    server = createApp().listen(0, resolve);
  });
  base = `http://127.0.0.1:${server.address().port}`;

  adminToken = (await call("POST", "/login", { body: { email: "adm@teste.io", password: "senha-teste" } })).body.token;
  userToken = (await call("POST", "/login", { body: { email: "user@teste.io", password: "senha-teste" } })).body.token;
});

after(async () => {
  globalThis.fetch = realFetch;
  if (server) {
    server.closeAllConnections?.();
    await new Promise((resolve) => server.close(resolve));
  }
  await store.close({ dropSchema: true });
  fs.rmSync(tmp, { recursive: true, force: true });
});

const newGame = { title: "Zelda de Teste", platform: "N64 (CART)", region: "PAL", cover_url: "https://exemplo.com/capa.jpg" };

test("UC13: escrita em /games exige token (401) e papel de admin (403)", async () => {
  assert.equal((await call("POST", "/games", { body: newGame })).status, 401);
  assert.equal((await call("POST", "/games", { token: userToken, body: newGame })).status, 403);
  assert.equal((await call("PATCH", "/games/game-001", { token: userToken, body: { region: "PAL" } })).status, 403);
  assert.equal((await call("DELETE", "/games/game-001", { token: userToken })).status, 403);
});

test("UC13: admin cria jogo; duplicado, plataforma inválida e capa insegura são recusados", async () => {
  const created = await call("POST", "/games", { token: adminToken, body: newGame });
  assert.equal(created.status, 201);
  assert.equal(created.body.title, "Zelda de Teste");
  assert.equal(created.body.region, "PAL");
  assert.equal(created.body.ref_key, "zelda de teste");

  const duplicate = await call("POST", "/games", { token: adminToken, body: { ...newGame, title: "  zelda de TESTE " } });
  assert.equal(duplicate.status, 409);

  const badPlatform = await call("POST", "/games", { token: adminToken, body: { ...newGame, title: "Outro", platform: "ATARI" } });
  assert.equal(badPlatform.status, 400);
  assert.equal(badPlatform.body.field, "platform");

  const badCover = await call("POST", "/games", {
    token: adminToken,
    body: { ...newGame, title: "Outro", cover_url: "javascript:alert(1)" },
  });
  assert.equal(badCover.status, 400);
});

test("UC13: PATCH renomeia o jogo e atualiza os anúncios ligados a ele", async () => {
  const created = (await call("POST", "/games", { token: adminToken, body: { title: "Jogo Antigo", platform: "PS2 (DISC)" } })).body;
  await store.insert("products", { id: "prod-antigo", game_id: created.id, title: "Jogo Antigo", platform: "PS2 (DISC)", price: 10, seller_id: "u-user" });

  const patched = await call("PATCH", `/games/${created.id}`, { token: adminToken, body: { title: "Jogo Novo" } });
  assert.equal(patched.status, 200);
  assert.equal(patched.body.title, "Jogo Novo");
  assert.equal(patched.body.ref_key, "jogo novo"); // a chave acompanha o título
  assert.equal(patched.body.platform, "PS2 (DISC)"); // o que não veio fica como está

  const product = await call("GET", "/products/prod-antigo");
  assert.equal(product.body.title, "Jogo Novo");

  assert.equal((await call("PATCH", "/games/naoexiste", { token: adminToken, body: { region: "PAL" } })).status, 404);
});

test("UC13: DELETE é bloqueado (409) enquanto houver anúncio ligado ao jogo", async () => {
  const blocked = await call("DELETE", "/games/game-004", { token: adminToken });
  assert.equal(blocked.status, 409);

  await store.remove("products", "prod-halo");
  const ok = await call("DELETE", "/games/game-004", { token: adminToken });
  assert.equal(ok.status, 200);
  assert.equal((await call("GET", "/games/game-004")).status, 404);
});

// #42: três criações iguais em paralelo → um 201 e dois 409; só um jogo gravado (índice único).
test("#42: criações iguais em paralelo dão 201 + 409 + 409 e só um jogo fica gravado", async () => {
  const body = { title: "Jogo Corrida", platform: "PS2 (DISC)" };
  const respostas = await Promise.all([1, 2, 3].map(() => call("POST", "/games", { token: adminToken, body })));
  assert.deepEqual(respostas.map((r) => r.status).sort(), [201, 409, 409]);
  for (const r of respostas.filter((x) => x.status === 409)) {
    assert.equal(r.body.message, "Este jogo já existe no catálogo para esta plataforma.");
    assert.equal(r.body.field, "title");
  }
  const gravados = await store.find("games", (g) => g.title === "Jogo Corrida");
  assert.equal(gravados.length, 1);

  // O índice também barra gravação direta; outra plataforma do mesmo título é outro jogo.
  await assert.rejects(
    store.insert("games", game("game-direto", "JOGO corrida", "PS2 (DISC)")),
    (error) => error.code === "23505" && error.constraint === store.GAME_UNIQUE_INDEX,
  );
  const outraPlataforma = await call("POST", "/games", { token: adminToken, body: { ...body, platform: "XBOX 360" } });
  assert.equal(outraPlataforma.status, 201);
});

test("#42: PATCH para o título de outro jogo responde 409", async () => {
  const res = await call("PATCH", "/games/game-001", { token: adminToken, body: { title: "chrono trigger", platform: "SNES (CART)" } });
  assert.equal(res.status, 409);
  assert.equal(res.body.field, "title");
  assert.equal((await store.get("games", "game-001")).title, "Super Mario World");
});

test("#42: jogos repetidos de antes do índice são unificados e os anúncios passam para o que ficou", async () => {
  // Jogos legados: sem ref_key, então o índice ainda não os enxerga.
  await store.insert("games", { id: "legado-1", title: "Jogo Legado", platform: "N64 (CART)" });
  await store.insert("games", { id: "legado-2", title: "jogo  LEGADO", platform: "N64 (CART)" });
  await store.insert("products", { id: "prod-legado-2", game_id: "legado-2", title: "Jogo Legado", platform: "N64 (CART)", price: 10, seller_id: "u-user" });

  await store.ensureGameUniqueIndex();

  const restantes = await store.find("games", (g) => /legado/i.test(g.title));
  assert.equal(restantes.length, 1);
  assert.equal(restantes[0].id, "legado-1"); // a mais antiga fica
  assert.equal(restantes[0].ref_key, "jogo legado");
  assert.equal((await store.get("products", "prod-legado-2")).game_id, "legado-1");

  // Rodar de novo não muda nada.
  await store.ensureGameUniqueIndex();
  assert.equal((await store.find("games", (g) => /legado/i.test(g.title))).length, 1);
});

test("#5: escrita em /price_references exige token, papel de admin e schema", async () => {
  assert.equal((await call("POST", "/price_references", { body: { ref_key: "x", lixo: "<script>" } })).status, 401);
  assert.equal((await call("PATCH", "/price_references/qualquer", { body: { price_brl: 0.01 } })).status, 401);
  assert.equal((await call("POST", "/price_references", { token: userToken, body: { title: "Chrono Trigger", price_brl: 100 } })).status, 403);

  const junk = await call("POST", "/price_references", { token: adminToken, body: { title: "Chrono Trigger", lixo: "<script>" } });
  assert.equal(junk.status, 400);
  const outside = await call("POST", "/price_references", { token: adminToken, body: { title: "Jogo Inexistente", price_brl: 100 } });
  assert.equal(outside.status, 404);
});

test("UC03: lookup recusa título vazio (400) e fora do catálogo (404) sem chamar a CheapShark", async () => {
  const callsBefore = externalCalls;
  assert.equal((await call("GET", "/price_references/lookup")).status, 400);
  assert.equal((await call("GET", "/price_references/lookup?title=Jogo%20Inventado")).status, 404);
  assert.equal(externalCalls, callsBefore);
});

// #31: o lookup só vale para jogos do catálogo, não para títulos de anúncios legados.
test("#31: título que existe só num anúncio (fora do catálogo) responde 404 sem chamar a CheapShark", async () => {
  await store.insert("products", { id: "prod-fora", title: "Título Só No Anúncio", platform: "SNES (CART)", price: 20, seller_id: "u-user" });
  const callsBefore = externalCalls;
  const res = await call("GET", "/price_references/lookup?title=T%C3%ADtulo%20S%C3%B3%20No%20An%C3%BAncio");
  assert.equal(res.status, 404);
  assert.equal(externalCalls, callsBefore);
  assert.equal((await store.find("price_references", (r) => r.ref_key === "titulo so no anuncio")).length, 0);
});

test("UC03: lookup consulta a CheapShark uma vez e depois responde pelo cache", async () => {
  const first = await call("GET", "/price_references/lookup?title=chrono%20trigger");
  assert.equal(first.status, 200);
  assert.equal(first.body.found, true);
  assert.equal(first.body.price_usd, 14.99);
  assert.equal(first.body.price_brl, 74.95); // 14.99 × 5,00
  assert.equal(first.body.fx_estimated, false);
  assert.equal(externalCalls, 1);

  const second = await call("GET", "/price_references/lookup?title=Chrono%20Trigger");
  assert.equal(second.status, 200);
  assert.equal(second.body.id, first.body.id);
  assert.equal(externalCalls, 1);
});

test("UC03: título sem versão digital volta found=false (não é erro)", async () => {
  cheapSharkBody = [];
  const res = await call("GET", "/price_references/lookup?title=Super%20Metroid");
  assert.equal(res.status, 200);
  assert.equal(res.body.found, false);
  assert.equal(res.body.price_brl, null);
});

// #31: se a CheapShark cai, o servidor responde 502 e não insiste a cada requisição.
test("#31: falha da CheapShark vira 502 e não é repetida de imediato; depois volta a funcionar", async () => {
  resetFalhasLookup();
  cheapSharkFails = true;
  const callsBefore = externalCalls;
  const first = await call("GET", "/price_references/lookup?title=Hollow%20Knight");
  assert.equal(first.status, 502);
  assert.equal(first.body.message, "Benchmark externo indisponível no momento.");
  assert.equal(externalCalls, callsBefore + 1);

  // Mais três tentativas seguidas: respondem 502 sem chamar a CheapShark.
  for (let i = 0; i < 3; i += 1) {
    assert.equal((await call("GET", "/price_references/lookup?title=Hollow%20Knight")).status, 502);
  }
  assert.equal(externalCalls, callsBefore + 1);
  assert.equal((await store.find("price_references", (r) => r.ref_key === "hollow knight")).length, 0);

  // Passada a janela de falha, a consulta volta a ser feita e o resultado é guardado.
  cheapSharkFails = false;
  cheapSharkBody = [{ gameID: "1", steamAppID: "2", cheapest: "10.00", external: "Hollow Knight" }];
  resetFalhasLookup();
  const depois = await call("GET", "/price_references/lookup?title=Hollow%20Knight");
  assert.equal(depois.status, 200);
  assert.equal(depois.body.found, true);
});

test("UC03: referência manual do admin vale mais que a CheapShark e não expira", async () => {
  const callsBefore = externalCalls;
  const manual = await call("POST", "/price_references", { token: adminToken, body: { title: "Super Mario World", price_brl: 250 } });
  assert.equal(manual.status, 201);
  assert.equal(manual.body.source, "MANUAL");

  const res = await call("GET", "/price_references/lookup?title=Super%20Mario%20World");
  assert.equal(res.body.source, "MANUAL");
  assert.equal(res.body.price_brl, 250);
  assert.equal(externalCalls, callsBefore);

  const patched = await call("PATCH", `/price_references/${manual.body.id}`, { token: adminToken, body: { price_brl: 300 } });
  assert.equal(patched.body.price_brl, 300);

  assert.equal((await call("DELETE", `/price_references/${manual.body.id}`, { token: adminToken })).status, 200);
  const semMais = await call("PATCH", `/price_references/${manual.body.id}`, { token: adminToken, body: { price_brl: 10 } });
  assert.equal(semMais.status, 404);
  assert.equal(semMais.body.message, "Referência não encontrada.");
});

// #43: a rota pública de consulta tem limite por IP.
test("#43: lookup tem limite de consultas por IP (429 depois de 300 por minuto)", async () => {
  resetAllLimiters();
  try {
    for (let i = 0; i < 300; i += 1) {
      assert.equal((await call("GET", "/price_references/lookup")).status, 400);
    }
    const bloqueado = await call("GET", "/price_references/lookup");
    assert.equal(bloqueado.status, 429);
    assert.equal(bloqueado.body.message, "Muitas consultas de benchmark. Tente novamente em instantes.");
  } finally {
    resetAllLimiters();
  }
});