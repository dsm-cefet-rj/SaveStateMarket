import React, { useState, useEffect } from "react";
import CrtToggle from "../components/CrtToggle";
import DesktopNav from "../components/DesktopNav";
import { useNavigate, useParams, Link, Navigate } from "react-router-dom";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuth } from "../context/AuthContext";
import { useProduct, useProducts, useCreateProduct, useUpdateProduct } from "../hooks/useProducts";
import { useGames } from "../hooks/useGames";
import { usePriceReference } from "../hooks/usePriceReference";
import { normalizeTitle } from "../services/priceReference";
import { formatBRL } from "../utils/format";
import { productSchema } from "../schemas";
import FieldError from "../components/FieldError";
import PriceInput, { parsePrice } from "../components/PriceInput";
import GameCombobox from "../components/GameCombobox";
import { notify } from "../utils/toast";

const DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80";

const buildConditionTag = ({ is_functional, has_box }) => {
  if (!is_functional) return "[DEFECTIVE]";
  return has_box ? "[CIB // 9.5]" : "[USED]";
};

// Recorta ao centro (cover) em 600x400 sem distorcer a imagem original.
function resizeImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Não foi possível ler o arquivo."));
    reader.onload = (event) => {
      const img = new Image();
      img.onerror = () => reject(new Error("Arquivo de imagem inválido."));
      img.onload = () => {
        const W = 600;
        const H = 400;
        const scale = Math.max(W / img.width, H / img.height);
        const sw = W / scale;
        const sh = H / scale;
        const canvas = document.createElement("canvas");
        canvas.width = W;
        canvas.height = H;
        canvas
          .getContext("2d")
          .drawImage(img, (img.width - sw) / 2, (img.height - sh) / 2, sw, sh, 0, 0, W, H);
        resolve(canvas.toDataURL("image/jpeg", 0.75));
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  });
}

export default function DropAsset() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const { user, isProfileSynced } = useAuth();
  const navigate = useNavigate();

  const [previewImg, setPreviewImg] = useState(null);
  const [submitError, setSubmitError] = useState("");
  // Enquanto a foto é comprimida o preview fica em P&B; pronta, aparece em cores.
  const [processingImage, setProcessingImage] = useState(false);

  const { data: product, isLoading: loadingProduct, isError: productError } = useProduct(id);
  const { data: games = [], isError: gamesError } = useGames();
  const { data: allProducts = [] } = useProducts();
  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    control,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(productSchema),
    defaultValues: {
      game_id: "",
      price: "",
      has_box: true,
      has_manual: true,
      is_functional: true,
    },
  });

  const selectedGame = games.find((g) => g.id === watch("game_id")) || null;
  const watchBox = watch("has_box");
  const watchFunctional = watch("is_functional");
  const previewPrice = parsePrice(watch("price"));
  const { data: reference, isLoading: loadingRef, isError: refError } = usePriceReference(selectedGame?.title);

  // UC01: média dos anúncios ativos do mesmo jogo/plataforma (exceto o que está sendo editado).
  const sameGame = selectedGame
    ? allProducts.filter(
        (p) =>
          String(p.id) !== String(id) &&
          normalizeTitle(p.title) === normalizeTitle(selectedGame.title) &&
          p.platform === selectedGame.platform,
      )
    : [];
  const avgListed = sameGame.length
    ? sameGame.reduce((sum, p) => sum + Number(p.price || 0), 0) / sameGame.length
    : null;

  // Preenche o formulário ao editar (anúncios antigos sem game_id são casados pelo título).
  useEffect(() => {
    if (!product || games.length === 0) return;
    const game =
      games.find((g) => g.id === product.game_id) ||
      games.find(
        (g) => normalizeTitle(g.title) === normalizeTitle(product.title) && g.platform === product.platform,
      );
    reset({
      game_id: game?.id ?? "",
      price: product.price,
      has_box: Boolean(product.has_box),
      has_manual: Boolean(product.has_manual),
      is_functional: product.is_functional !== false,
    });
    setPreviewImg(product.image_url || null);
  }, [product, games, reset]);

  if (!user) return <Navigate to="/login" replace />;
  if (!isProfileSynced) {
    return <div className="p-10 text-center font-code text-xs text-neon-cyan animate-pulse">SINCRONIZANDO_STATUS_DA_CONTA...</div>;
  }
  if (!isEdit && user.account_status === "refund_pending") {
    return (
      <div className="min-h-screen p-8 text-center font-code text-xs text-neon-amber space-y-4">
        <p role="alert">CONTA BLOQUEADA PARA NOVOS ANÚNCIOS ATÉ A QUITAÇÃO DO REEMBOLSO PIX.</p>
        <Link to="/profile" className="text-neon-cyan underline">ACOMPANHAR REEMBOLSO</Link>
      </div>
    );
  }

  const isOwner =
    !product ||
    String(product.seller_id) === String(user.id) ||
    product.seller_handle === user.handle;

  const handleImage = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setProcessingImage(true);
    try {
      setPreviewImg(await resizeImage(file));
      setSubmitError("");
    } catch (err) {
      setSubmitError(err.message);
      notify.error(err);
    } finally {
      setProcessingImage(false);
    }
  };

  const onSubmit = async ({ game_id, ...values }) => {
    setSubmitError("");
    if (!isEdit && user.account_status === "refund_pending") {
      setSubmitError("Conta bloqueada para novos anúncios até a quitação do reembolso PIX.");
      return;
    }
    const game = games.find((g) => g.id === game_id);
    if (!game) {
      setSubmitError("Jogo não encontrado no catálogo.");
      return;
    }

    const payload = {
      ...values,
      game_id: game.id,
      title: game.title,
      platform: game.platform,
      condition_tag: buildConditionTag(values),
      image_url: previewImg || game.cover_url || DEFAULT_IMAGE,
    };

    try {
      if (isEdit) {
        await updateProduct.mutateAsync({ id, data: payload });
        notify.success("Anúncio atualizado.");
        navigate(`/product/${id}`);
      } else {
        await createProduct.mutateAsync({
          ...payload,
          seller_handle: user.handle,
          seller_id: user.id,
          created_at: new Date().toISOString(),
        });
        notify.success("Anúncio publicado.");
        navigate("/");
      }
    } catch (err) {
      setSubmitError(err.message || "Falha na transmissão do ativo.");
      notify.error(err.message || "Não foi possível salvar o anúncio.");
    }
  };

  if (isEdit && loadingProduct) {
    return <div className="p-10 text-center font-code text-neon-cyan animate-pulse">CARREGANDO_ANÚNCIO...</div>;
  }
  if (isEdit && (productError || !product)) {
    return <div className="p-10 text-center font-code text-neon-pink">⚠ ANÚNCIO NÃO ENCONTRADO.</div>;
  }
  if (isEdit && !isOwner) {
    return (
      <div className="p-10 text-center font-code text-neon-pink space-y-3">
        <p>⚠ APENAS O ANUNCIANTE PODE EDITAR ESTE ANÚNCIO.</p>
        <Link to={`/product/${id}`} className="text-neon-cyan underline">&lt;&lt; VOLTAR</Link>
      </div>
    );
  }

  const field = "w-full bg-noir-900 border border-noir-700 px-3 py-2 text-xs text-white focus:outline-none focus:border-neon-pink";

  return (
    <div className="min-h-screen pb-nav text-slate-200">
      <header className="sticky top-0 z-40 bg-noir-950/90 backdrop-blur-md border-b border-noir-700/70">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Link to={isEdit ? `/product/${id}` : "/"} className="text-neon-cyan hover:text-white text-xs font-code">[ESC]</Link>
          <div className="h-4 w-px bg-noir-700"></div>
          <h1 className="font-pixel text-xl tracking-widest text-white leading-none">
            {isEdit ? "EDIT" : "UPLOAD"}<span className="text-neon-pink">//</span>ASSET
          </h1>
        </div>
        <div className="flex items-center space-x-2">
          <CrtToggle />
          <span className="font-code text-xs text-neon-mint border border-neon-mint/30 px-2 py-0.5 chamfer-tag bg-noir-900">
            SEC_LVL: 04
          </span>
        </div>
        </div>
        {/* Desktop (lg+): mesma navegação principal do Header. */}
        <div className="hidden lg:block border-t border-noir-800/80">
          <DesktopNav className="max-w-6xl mx-auto px-4" />
        </div>
      </header>

      <main className="max-w-md md:max-w-3xl lg:max-w-6xl mx-auto px-4 pt-4 space-y-4 font-code">
        <div className="bg-noir-900/80 border border-noir-700 p-2.5 chamfer-box flex items-center space-x-2 text-xs">
          <span className="w-2 h-2 bg-neon-mint animate-pulse"></span>
          <span className="text-slate-400">VENDEDOR:</span>
          <span className="text-neon-cyan font-bold">{user.handle}</span>
        </div>

        {/* lg+: formulário à esquerda e painel fixo (prévia, sugestão de preço e envio) à direita.
            Abaixo do lg tudo fica em uma coluna, na ordem do preenchimento. */}
        <form onSubmit={handleSubmit(onSubmit)} noValidate
          className="space-y-4 lg:space-y-0 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:gap-6 lg:items-start">
          <div className="space-y-4 min-w-0">
            <div>
              <label htmlFor="asset-photo" className="block text-xs text-slate-400 uppercase mb-1">[01] Foto da mídia</label>
              <input type="file" id="asset-photo" accept="image/*" className="hidden" onChange={handleImage} />
              <div
                onClick={() => document.getElementById("asset-photo").click()}
                className="w-full aspect-[16/9] lg:aspect-[2/1] border-2 border-dashed border-noir-700 hover:border-neon-pink bg-noir-900/60 chamfer-box flex items-center justify-center cursor-pointer overflow-hidden"
              >
                {previewImg ? (
                  <img src={previewImg} alt="Preview da foto do anúncio"
                    className={`w-full h-full object-cover transition ${processingImage ? "grayscale opacity-60" : ""}`} />
                ) : processingImage ? (
                  <p className="text-xs text-slate-400 animate-pulse">PROCESSANDO FOTO...</p>
                ) : (
                  <div className="text-center px-3">
                    <p className="text-sm text-white font-bold">+ ENVIAR FOTO</p>
                    <p className="text-xs text-slate-500 mt-1">Toque para selecionar (opcional: sem foto, usa a capa do catálogo)</p>
                  </div>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="asset-game" className="block text-xs text-slate-400 uppercase mb-1">[02] Jogo (catálogo)</label>
              <Controller
                name="game_id"
                control={control}
                render={({ field: { ref, value, onChange, onBlur } }) => (
                  <GameCombobox
                    id="asset-game"
                    ref={ref}
                    games={games}
                    value={value}
                    onChange={onChange}
                    onBlur={onBlur}
                    invalid={Boolean(errors.game_id)}
                  />
                )}
              />
              <FieldError error={errors.game_id} />
              {gamesError && (
                <p role="alert" className="mt-1 text-xs font-bold text-neon-pink">⚠ Não foi possível carregar o catálogo de jogos.</p>
              )}
              {selectedGame && (
                <p className="mt-1 text-xs text-slate-500">
                  PLATAFORMA: {selectedGame.platform} // REGIÃO: {selectedGame.region}
                </p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <label className="flex items-center space-x-2 bg-noir-900 border border-noir-700 p-2 min-h-[40px] cursor-pointer">
                <input type="checkbox" {...register("has_box")} className="accent-neon-pink" />
                <span>Caixa original</span>
              </label>
              <label className="flex items-center space-x-2 bg-noir-900 border border-noir-700 p-2 min-h-[40px] cursor-pointer">
                <input type="checkbox" {...register("has_manual")} className="accent-neon-pink" />
                <span>Manual incluso</span>
              </label>
              <label className="flex items-center space-x-2 bg-noir-900 border border-neon-mint/60 p-2 min-h-[40px] cursor-pointer col-span-2">
                <input type="checkbox" {...register("is_functional")} className="accent-neon-mint" />
                <span className="text-neon-mint font-bold">✓ MÍDIA TESTADA E FUNCIONANDO</span>
              </label>
            </div>

            <div>
              <label htmlFor="asset-price" className="block text-sm font-bold text-slate-300 uppercase mb-1">[03] Preço pedido (R$)</label>
              <PriceInput id="asset-price" placeholder="0,00" {...register("price")}
                className={`${field} font-pixel text-2xl`} />
              <FieldError error={errors.price} />
            </div>
          </div>

          <aside className="space-y-4 min-w-0 sticky-panel">
            {/* Prévia do card no feed: só no lg+, onde há espaço ao lado do formulário. */}
            <div className="hidden lg:block bg-noir-900 border border-noir-700 chamfer-box overflow-hidden">
              <p className="px-3 pt-2.5 pb-2 text-xs font-bold text-slate-400">// PRÉVIA DO ANÚNCIO</p>
              <img
                src={previewImg || selectedGame?.cover_url || DEFAULT_IMAGE}
                alt=""
                className={`w-full aspect-[3/2] object-cover ${processingImage ? "grayscale opacity-60" : ""}`}
              />
              <div className="p-3 space-y-1.5">
                <p className="text-sm font-bold text-white truncate">{selectedGame?.title || "Selecione um jogo"}</p>
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  {selectedGame && <span className="text-slate-400">{selectedGame.platform}</span>}
                  <span className="text-neon-amber border border-neon-amber/40 px-1.5 py-0.5 chamfer-tag">
                    {buildConditionTag({ is_functional: watchFunctional, has_box: watchBox })}
                  </span>
                </div>
                <p className="font-pixel text-3xl text-neon-mint leading-none">
                  {previewPrice !== null ? formatBRL(previewPrice) : "R$ —"}
                </p>
              </div>
            </div>

            {selectedGame && (
              <div className="bg-noir-900 border border-neon-cyan/40 p-3 chamfer-box text-xs space-y-2">
                <p className="text-sm text-neon-cyan font-bold">// SUGESTÃO DE PREÇO</p>
                {loadingRef ? (
                  <p className="text-slate-400 animate-pulse">CONSULTANDO_BENCHMARK...</p>
                ) : refError ? (
                  <p className="text-slate-500">Benchmark externo indisponível no momento.</p>
                ) : reference?.found ? (
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-300 min-w-0">
                      Referência digital ({reference.source}):{" "}
                      <strong className="text-neon-mint">{formatBRL(reference.price_brl)}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => setValue("price", reference.price_brl, { shouldValidate: true })}
                      className="shrink-0 px-3 py-2 bg-noir-800 border border-neon-cyan text-neon-cyan font-bold chamfer-tag hover:bg-neon-cyan hover:text-noir-950"
                    >
                      [USAR]
                    </button>
                  </div>
                ) : (
                  <p className="text-slate-500">Sem referência externa para este título.</p>
                )}
                {avgListed !== null && (
                  <p className="text-slate-300">
                    Média dos anúncios ativos deste jogo:{" "}
                    <strong className="text-white">{formatBRL(avgListed)}</strong> ({sameGame.length})
                  </p>
                )}
              </div>
            )}

            {submitError && (
              <div role="alert" className="bg-noir-900 border-2 border-neon-pink p-3 chamfer-box text-xs text-neon-pink font-bold">
                ⚠ {submitError}
              </div>
            )}

            <button type="submit" disabled={isSubmitting}
              className="w-full bg-neon-pink hover:bg-neon-pink/90 text-white font-bold py-3 text-xs uppercase chamfer-box glow-pink tracking-widest disabled:opacity-50">
              {isSubmitting ? "TRANSMITINDO..." : isEdit ? "SALVAR_ALTERAÇÕES >>" : "TRANSMIT_TO_NETWORK >>"}
            </button>
          </aside>
        </form>
      </main>
    </div>
  );
}