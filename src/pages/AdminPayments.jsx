import React, { useState } from "react";
import Header from "../components/Header";
import AdminTabs from "../components/AdminTabs";
import AdminListFilters from "../components/AdminListFilters";
import { useAdminOrders, useConfirmOrderPayment } from "../hooks/useAdmin";
import { formatBRL } from "../utils/format";
import { filterAdminRows } from "../utils/adminFilters";

const when = (iso) => (iso ? new Date(iso).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" }) : "—");

export default function AdminPayments() {
  const { data: orders = [], isLoading, isError, error } = useAdminOrders();
  const confirmPayment = useConfirmOrderPayment();
  const [feedback, setFeedback] = useState({ id: "", type: "", text: "" });
  const [filters, setFilters] = useState({ query: "", status: "ALL", dateFrom: "", dateTo: "" });
  const setFilter = (key) => (value) => setFilters((current) => ({ ...current, [key]: value }));

  const confirm = async (order) => {
    setFeedback({ id: order.id, type: "", text: "" });
    try {
      await confirmPayment.mutateAsync(order.id);
      setFeedback({ id: order.id, type: "ok", text: "Pagamento PIX confirmado." });
    } catch (err) {
      setFeedback({ id: order.id, type: "error", text: err.message });
    }
  };

  const sorted = [...orders].sort(
    (a, b) => Number(a.status !== "pending") - Number(b.status !== "pending")
      || String(b.created_at || "").localeCompare(String(a.created_at || "")),
  );
  const visible = filterAdminRows(sorted, {
    ...filters,
    textOf: (order) => `${order.id} ${order.buyer_handle} ${order.buyer_id} ${(order.item_titles || []).join(" ")}`,
  });

  return (
    <div className="min-h-screen pb-nav text-slate-100 bg-noir-950 font-code">
      <Header title="NULL" titleHighlight="PAGAMENTOS" subtitle="CONSOLE DO ADMINISTRADOR // PIX" backLink="/admin" badgeText="ROOT" badgeType="pink" />
      <main className="max-w-lg mx-auto px-4 pt-4 space-y-4">
        <AdminTabs />
        <p className="text-[10px] text-slate-400 bg-noir-900 border border-slate-800 p-3">
          Confirme somente após verificar o recebimento da chave PIX <strong className="text-neon-cyan">ba88157c-f033-4bdc-ac7e-60acedba7d1a</strong>.
        </p>
        <AdminListFilters search={filters.query} status={filters.status}
          dateFrom={filters.dateFrom} dateTo={filters.dateTo}
          onSearch={setFilter("query")} onStatus={setFilter("status")}
          statuses={[{ value: "pending", label: "Aguardando pagamento" }, { value: "approved", label: "Confirmado" }, { value: "expired", label: "Expirado" }]}
          onDateFrom={setFilter("dateFrom")} onDateTo={setFilter("dateTo")} />
        <p className="text-[10px] text-slate-500">Exibindo {visible.length} de {orders.length} pedidos.</p>
        {isLoading ? (
          <p className="text-xs text-neon-cyan animate-pulse">CARREGANDO_PAGAMENTOS...</p>
        ) : isError ? (
          <p role="alert" className="text-xs font-bold text-neon-pink">⚠ {error.message}</p>
        ) : (
          visible.length === 0 ? (
            <p className="bg-noir-900 border border-dashed border-slate-700 p-4 text-center text-xs text-slate-500">NENHUM PEDIDO ENCONTRADO.</p>
          ) : visible.map((order) => (
            <article key={order.id} className="bg-noir-900 border border-slate-700 p-3 chamfer-box space-y-2 text-xs">
              <div className="flex justify-between gap-3">
                <div>
                  <p className="font-black text-white">{order.id}</p>
                  <p className="text-[10px] text-slate-400">{order.buyer_handle} // {when(order.created_at)}</p>
                </div>
                <p className="font-pixel text-lg text-neon-mint">{formatBRL(order.total)}</p>
              </div>
              {order.item_titles?.length > 0 && <p className="text-[10px] text-slate-400">{order.item_titles.join(", ")}</p>}
              {order.status === "pending" ? (
                <button type="button" onClick={() => confirm(order)}
                  disabled={confirmPayment.isPending}
                  className="w-full py-2.5 bg-neon-mint text-noir-950 font-black text-[10px] disabled:opacity-50">
                  CONFIRMAR RECEBIMENTO PIX
                </button>
              ) : order.status === "expired" ? (
                <p className="text-[10px] text-neon-amber">RESERVA EXPIRADA // nenhum pagamento foi confirmado.</p>
              ) : (
                <p className="text-[10px] text-neon-mint">PAGAMENTO CONFIRMADO // {when(order.approved_at)}</p>
              )}
              {feedback.id === order.id && feedback.text && (
                <p role={feedback.type === "error" ? "alert" : "status"}
                  className={`text-[10px] font-bold ${feedback.type === "error" ? "text-neon-pink" : "text-neon-mint"}`}>
                  {feedback.type === "error" ? "⚠" : "✓"} {feedback.text}
                </p>
              )}
            </article>
          ))
        )}
      </main>
    </div>
  );
}
