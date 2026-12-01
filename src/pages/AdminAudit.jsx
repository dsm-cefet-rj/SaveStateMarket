import React, { useState } from "react";
import Header from "../components/Header";
import AdminTabs from "../components/AdminTabs";
import AdminListFilters from "../components/AdminListFilters";
import { useAdminAudit } from "../hooks/useAdmin";
import { filterAdminRows } from "../utils/adminFilters";

const ACTION_LABELS = {
  ORDER_PAYMENT_CONFIRMED: "Pagamento de pedido confirmado",
  REFUND_PAYMENT_CONFIRMED: "Pagamento de reembolso confirmado",
  REFUND_RELEASED: "Reembolso liberado",
  TICKET_UPDATED: "Ticket atualizado",
  USER_PASSWORD_RESET: "Senha de usuário redefinida",
  REPORT_DISMISSED: "Denúncia arquivada",
  PRODUCT_REMOVED: "Anúncio removido",
};
const when = (iso) => (iso ? new Date(iso).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" }) : "—");

export default function AdminAudit() {
  const { data: entries = [], isLoading, isError, error } = useAdminAudit();
  const [filters, setFilters] = useState({ query: "", status: "ALL", dateFrom: "", dateTo: "" });
  const setFilter = (key) => (value) => setFilters((current) => ({ ...current, [key]: value }));
  const sorted = [...entries].sort((a, b) => String(b.created_at || "").localeCompare(String(a.created_at || "")));
  const visible = filterAdminRows(sorted, {
    ...filters,
    textOf: (entry) => `${entry.action} ${entry.actor_id} ${entry.entity_type} ${entry.entity_id}`,
  });

  return (
    <div className="min-h-screen pb-nav text-slate-100 bg-noir-950 font-code">
      <Header title="NULL" titleHighlight="AUDITORIA" subtitle="CONSOLE DO ADMINISTRADOR // HISTÓRICO" backLink="/admin" badgeText="ROOT" badgeType="pink" />
      <main className="max-w-lg mx-auto px-4 pt-4 space-y-4">
        <AdminTabs />
        <AdminListFilters search={filters.query} status="ALL" dateFrom={filters.dateFrom} dateTo={filters.dateTo}
          onSearch={setFilter("query")} onStatus={() => {}}
          onDateFrom={setFilter("dateFrom")} onDateTo={setFilter("dateTo")} />
        <p className="text-[10px] text-slate-500">Exibindo {visible.length} de {entries.length} ações administrativas.</p>
        {isLoading ? (
          <p className="text-xs text-neon-cyan animate-pulse">CARREGANDO_AUDITORIA...</p>
        ) : isError ? (
          <p role="alert" className="text-xs font-bold text-neon-pink">⚠ {error.message}</p>
        ) : visible.length === 0 ? (
          <p className="bg-noir-900 border border-dashed border-slate-700 p-4 text-center text-xs text-slate-500">NENHUMA AÇÃO ENCONTRADA.</p>
        ) : visible.map((entry) => (
          <article key={entry.id} className="bg-noir-900 border border-slate-700 p-3 chamfer-box space-y-1">
            <p className="text-xs font-bold text-neon-cyan">{ACTION_LABELS[entry.action] || entry.action}</p>
            <p className="text-[10px] text-slate-300">{entry.entity_type} {entry.entity_id}</p>
            <p className="text-[10px] text-slate-400">ADMIN {entry.actor_id} // {when(entry.created_at)}</p>
            {Object.keys(entry.details || {}).length > 0 && (
              <p className="text-[10px] text-slate-500">{Object.entries(entry.details).map(([key, value]) => `${key}: ${value}`).join(" · ")}</p>
            )}
          </article>
        ))}
      </main>
    </div>
  );
}
