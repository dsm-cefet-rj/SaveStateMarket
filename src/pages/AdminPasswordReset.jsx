import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Header from "../components/Header";
import AdminTabs from "../components/AdminTabs";
import FieldError from "../components/FieldError";
import { useAdminResetPassword, useAdminSearchUsers } from "../hooks/useAdmin";
import { adminUserSearchSchema } from "../schemas";
import { notify } from "../utils/toast";

const ACCOUNT_STATUS = {
  active: { label: "[ATIVA]", style: "border-neon-mint text-neon-mint" },
  refund_pending: { label: "[REEMBOLSO PENDENTE]", style: "border-neon-amber text-neon-amber" },
};
const when = (iso) => (iso ? new Date(iso).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" }) : "—");
const input =
  "w-full bg-noir-950 border-2 border-slate-600 text-slate-100 text-sm font-code px-3 py-2.5 placeholder-slate-500 focus:outline-none focus:border-neon-cyan";

// Conta encontrada + geração da senha temporária (mostrada uma única vez).
function AccountCard({ account }) {
  const resetPassword = useAdminResetPassword();
  const [temporary, setTemporary] = useState("");
  const isAdmin = account.role === "admin";
  const status = ACCOUNT_STATUS[account.account_status] || {
    label: `[${String(account.account_status || "—").toUpperCase()}]`,
    style: "border-slate-500 text-slate-300",
  };

  const onGenerate = async () => {
    const ok = window.confirm(
      `Gerar uma senha temporária para ${account.handle}? A senha atual deixa de valer e as sessões abertas dessa conta são encerradas.`,
    );
    if (!ok) return;
    try {
      const result = await resetPassword.mutateAsync(account.id);
      setTemporary(result?.temporary_password || "");
      notify.success(result?.message || "Senha temporária gerada.");
    } catch (err) {
      notify.error(err);
    }
  };

  const copy = () =>
    navigator.clipboard
      ?.writeText(temporary)
      .then(() => notify.info("Senha temporária copiada."))
      .catch(() => notify.error("Não foi possível copiar. Anote a senha."));

  return (
    <article className="bg-noir-900 border-2 border-slate-700 p-4 chamfer-box space-y-3 text-xs">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="font-black text-white text-sm break-words">{account.handle}</p>
          {account.name && <p className="text-slate-300 break-words">{account.name}</p>}
          <p className="text-slate-400 break-all">{account.email}</p>
        </div>
        <span className={`shrink-0 border px-2 py-0.5 text-xs font-bold ${status.style}`}>{status.label}</span>
      </div>
      <p className="text-slate-400">
        PERFIL: <span className="text-slate-200 font-bold">{isAdmin ? "ADMINISTRADOR" : "USUÁRIO"}</span>
        {" · "}CRIADA EM: {when(account.created_at)}
      </p>

      {temporary ? (
        <div role="status" className="bg-noir-950 border-2 border-neon-amber p-3 space-y-2">
          <p className="text-sm font-bold text-neon-amber">⚠ SENHA TEMPORÁRIA</p>
          <p className="font-pixel text-3xl text-white tracking-widest text-center break-all select-all">{temporary}</p>
          <p className="text-xs text-slate-300 leading-relaxed">
            Repasse ao usuário pela resposta do ticket. Ela não será exibida de novo. No próximo acesso, o
            usuário será orientado a trocar a senha.
          </p>
          <button type="button" onClick={copy}
            className="w-full py-2.5 border border-neon-amber text-neon-amber text-xs font-bold chamfer-tag hover:bg-neon-amber/10">
            [COPIAR SENHA]
          </button>
        </div>
      ) : (
        <>
          <button type="button" onClick={onGenerate} disabled={isAdmin || resetPassword.isPending}
            className="w-full py-3 bg-neon-pink text-white font-black chamfer-tag text-xs tracking-wider glow-pink disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none">
            {resetPassword.isPending ? "GERANDO..." : "GERAR SENHA TEMPORÁRIA"}
          </button>
          {isAdmin && (
            <p className="text-xs text-slate-400">
              Contas de administrador não podem receber senha temporária. Troque a senha do admin pelo{" "}
              <Link to="/admin" className="text-neon-cyan underline">painel</Link>.
            </p>
          )}
          {resetPassword.isError && (
            <p role="alert" className="text-xs font-bold text-neon-pink">⚠ {resetPassword.error.message}</p>
          )}
        </>
      )}
    </article>
  );
}

export default function AdminPasswordReset() {
  const [email, setEmail] = useState("");
  const search = useAdminSearchUsers(email);
  const { register, handleSubmit, setError, formState: { errors } } = useForm({
    resolver: zodResolver(adminUserSearchSchema),
    defaultValues: { email: "" },
  });

  // A busca roda pela query (enabled quando há e-mail); refetch garante dados novos ao repetir o mesmo e-mail.
  const onSubmit = ({ email: value }) => {
    if (value.toLowerCase() === email.toLowerCase()) search.refetch();
    else setEmail(value);
  };

  // 400 com field "email" vai para o campo; o resto aparece no bloco de erro.
  const fieldError = search.isError && search.error.field === "email";
  useEffect(() => {
    if (fieldError) setError("email", { message: search.error.message });
  }, [fieldError, search.error, setError]);

  const account = search.data?.[0];

  return (
    <div className="min-h-screen pb-nav text-slate-100 bg-noir-950 font-code">
      <Header title="NULL" titleHighlight="SENHAS" subtitle="CONSOLE DO ADMINISTRADOR // RECUPERAR SENHA" backLink="/admin" badgeText="ROOT" badgeType="pink" />
      <main className="max-w-md md:max-w-3xl lg:max-w-6xl mx-auto px-4 pt-4 space-y-4">
        <AdminTabs />

        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-6 lg:items-start space-y-4 lg:space-y-0">
          <div className="space-y-4 min-w-0">
            <p className="text-xs text-slate-300 bg-noir-900 border border-slate-800 p-3 leading-relaxed">
              Quando um usuário esquecer a senha, ele abre um ticket como visitante informando o e-mail da conta.
              Busque a conta aqui, gere uma senha temporária e envie-a na resposta do{" "}
              <Link to="/admin/tickets" className="text-neon-cyan underline">ticket</Link>.
            </p>

            <form onSubmit={handleSubmit(onSubmit)} noValidate className="bg-noir-900 border-2 border-neon-cyan/50 p-4 chamfer-box space-y-3 text-xs">
              <div>
                <label htmlFor="reset-email" className="block text-xs text-slate-200 font-bold mb-1">// E-MAIL DA CONTA</label>
                <input id="reset-email" type="text" inputMode="email" autoCapitalize="none" autoComplete="off"
                  placeholder="usuario@exemplo.com" {...register("email")} className={input} />
                <FieldError error={errors.email} />
              </div>
              <button type="submit" disabled={search.isFetching}
                className="w-full py-2.5 bg-neon-cyan text-noir-950 font-black chamfer-tag text-xs tracking-wider disabled:opacity-50">
                {search.isFetching ? "BUSCANDO..." : "BUSCAR CONTA >>"}
              </button>
            </form>
          </div>

          <section aria-label="Resultado da busca" aria-live="polite" className="space-y-3 min-w-0">
            {!email ? (
              <p className="text-xs text-slate-500 bg-noir-900/40 border border-dashed border-noir-800 p-4 text-center">
                Informe o e-mail para localizar a conta.
              </p>
            ) : search.isLoading ? (
              <p className="text-xs text-neon-cyan animate-pulse">BUSCANDO_CONTA...</p>
            ) : search.isError ? (
              !fieldError && <p role="alert" className="text-xs font-bold text-neon-pink">⚠ {search.error.message}</p>
            ) : !account ? (
              <p className="text-xs text-slate-300 bg-noir-900/40 border border-dashed border-noir-800 p-4 text-center">
                Nenhuma conta com esse e-mail.
              </p>
            ) : (
              // key: trocar de conta descarta a senha temporária exibida.
              <AccountCard key={account.id} account={account} />
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
