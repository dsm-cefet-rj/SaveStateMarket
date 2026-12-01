export function filterAdminRows(rows, { query, status, dateFrom, dateTo, textOf }) {
  const term = query.trim().toLocaleLowerCase("pt-BR");
  return rows.filter((row) => {
    if (status !== "ALL" && row.status !== status) return false;
    const date = String(row.created_at || "").slice(0, 10);
    if (dateFrom && (!date || date < dateFrom)) return false;
    if (dateTo && (!date || date > dateTo)) return false;
    return !term || textOf(row).toLocaleLowerCase("pt-BR").includes(term);
  });
}
