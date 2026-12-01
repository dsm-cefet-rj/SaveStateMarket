import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { adminApi } from "../services/api";

// Chaves do painel do administrador. Ficam separadas das listas do usuário comum
// (["tickets"], ["refunds"]), que o servidor filtra pelo dono do token.
export const adminKeys = {
  all: ["admin"],
  tickets: ["admin", "tickets"],
  refunds: ["admin", "refunds"],
  orders: ["admin", "orders"],
  audit: ["admin", "audit"],
  reports: ["admin", "reports"],
  users: (email) => ["admin", "users", String(email || "").trim().toLowerCase()],
};

const useAdminMutation = (mutationFn, keys) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn,
    onSuccess: () => keys.forEach((queryKey) => queryClient.invalidateQueries({ queryKey })),
  });
};

// ---- Tickets (UC12) ----
export const useAdminTickets = () =>
  useQuery({ queryKey: adminKeys.tickets, queryFn: adminApi.listTickets });

export const useAdminUpdateTicket = () =>
  useAdminMutation(({ id, data }) => adminApi.updateTicket(id, data), [adminKeys.tickets, ["tickets"], adminKeys.audit]);

// ---- Reembolsos (UC13) ----
export const useAdminRefunds = () =>
  useQuery({ queryKey: adminKeys.refunds, queryFn: adminApi.listRefunds });

// O servidor reativa a conta do vendedor quando não sobra reembolso em aberto.
export const useReleaseRefund = () =>
  useAdminMutation(adminApi.releaseRefund, [adminKeys.refunds, ["refunds"], ["profiles"], adminKeys.audit]);

export const useConfirmRefundPayment = () =>
  useAdminMutation(adminApi.confirmRefundPayment, [adminKeys.refunds, ["refunds"], ["profiles"], adminKeys.audit]);

// ---- Pagamentos de pedidos (PIX) ----
export const useAdminOrders = () =>
  useQuery({ queryKey: adminKeys.orders, queryFn: adminApi.listOrders });

export const useConfirmOrderPayment = () =>
  useAdminMutation(adminApi.confirmOrderPayment, [adminKeys.orders, ["orders"], ["products"], adminKeys.audit]);

export const useAdminAudit = () =>
  useQuery({ queryKey: adminKeys.audit, queryFn: adminApi.listAudit });

// ---- Denúncias (UC15/UC16) ----
export const useAdminReports = () =>
  useQuery({ queryKey: adminKeys.reports, queryFn: adminApi.listReports });

export const useDismissReport = () =>
  useAdminMutation((id) => adminApi.updateReport(id, { status: "DISMISSED" }), [adminKeys.reports, adminKeys.audit]);

// Remoção em cascata no servidor: anúncio → propostas → mensagens; denúncias abertas viram RESOLVED_REMOVED.
export const useAdminDeleteProduct = () =>
  useAdminMutation(adminApi.deleteProduct, [
    adminKeys.reports,
    ["products"],
    ["offers"],
    ["messages"],
    ["alerts"],
    adminKeys.audit,
  ]);

// ---- Recuperação de senha ----
// A busca só roda depois que o admin envia um e-mail (enabled).
export const useAdminSearchUsers = (email) =>
  useQuery({
    queryKey: adminKeys.users(email),
    queryFn: () => adminApi.searchUsers(email),
    enabled: Boolean(email),
  });

// A senha temporária vem só na resposta da mutation; nada é guardado em cache.
export const useAdminResetPassword = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: adminApi.resetPassword,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: adminKeys.audit }),
  });
};
