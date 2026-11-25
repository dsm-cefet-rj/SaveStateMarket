import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Aviso persistente para quem entrou com a senha temporária gerada pelo administrador.
// O campo must_change_password vem de /usuarios/me e some quando a senha é trocada.
// Não bloqueia a navegação: só leva à seção de troca de senha do perfil.
export default function PasswordChangeBanner() {
  const { user } = useAuth();
  if (!user?.must_change_password) return null;

  return (
    <div role="alert" className="border-t border-neon-amber/60 bg-noir-900">
      <div className="max-w-6xl mx-auto px-4 py-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 font-code text-xs">
        <p className="text-neon-amber font-bold">⚠ Você entrou com uma senha temporária. Troque sua senha agora.</p>
        <Link to="/profile?trocar-senha" className="shrink-0 py-1 text-neon-cyan underline font-bold hover:text-white">
          TROCAR SENHA &gt;&gt;
        </Link>
      </div>
    </div>
  );
}
