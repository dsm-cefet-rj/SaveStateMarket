// Normaliza um título para comparar e para usar como chave: sem acento, minúsculo, só letras
// e números separados por um espaço. "Chrono Trigger!" e "chrono  trigger" viram "chrono trigger".
// Fica à parte para o store.js (índice único dos jogos) e o catalog.js usarem a mesma regra.
export const refKey = (text) =>
  String(text || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();