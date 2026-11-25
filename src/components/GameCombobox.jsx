import React, { forwardRef, useEffect, useId, useMemo, useState } from "react";
import { normalizeText, suggestTitles } from "../utils/search";

const MAX_TITLES = 8; // títulos distintos sugeridos (cada um pode ter várias plataformas)

const sortGames = (games) =>
  [...games].sort(
    (a, b) => a.title.localeCompare(b.title, "pt-BR") || String(a.platform).localeCompare(String(b.platform), "pt-BR"),
  );

const gameLabel = (game) => (game ? `${game.title} — ${game.platform}` : "");

// Seleção de jogo do catálogo com busca (padrão ARIA combobox + listbox, como a busca do feed).
// Funciona como campo controlado do react-hook-form: `value` e `onChange` trafegam só o game_id.
const GameCombobox = forwardRef(function GameCombobox(
  { id, games = [], value, onChange, onBlur, invalid = false, disabled = false, placeholder = "Busque pelo título do jogo..." },
  ref,
) {
  const listId = useId();
  const selected = games.find((g) => g.id === value) || null;
  const [query, setQuery] = useState(gameLabel(selected));
  const [dirty, setDirty] = useState(false); // true enquanto o usuário digita (antes de escolher)
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);

  // Valor trocado de fora (reset ao editar, catálogo carregado): o texto acompanha a seleção.
  useEffect(() => {
    if (!dirty) setQuery(gameLabel(selected));
  }, [selected, dirty]);

  const sorted = useMemo(() => sortGames(games), [games]);
  const term = dirty ? query : "";

  // Sem termo: catálogo inteiro em ordem alfabética. Com termo: títulos mais parecidos primeiro
  // (suggestTitles, tolera erro de digitação), cada um expandido para todas as plataformas.
  const options = useMemo(() => {
    if (!normalizeText(term)) return sorted;
    const titles = suggestTitles(games.map((g) => g.title), term, MAX_TITLES);
    return titles.flatMap((title) => sorted.filter((g) => normalizeText(g.title) === normalizeText(title)));
  }, [games, sorted, term]);

  // Nenhum título contém o termo exato: as opções são aproximadas ("você quis dizer…").
  const isFuzzy =
    options.length > 0 &&
    Boolean(normalizeText(term)) &&
    !games.some((g) => normalizeText(g.title).includes(normalizeText(term)));

  const showList = open && options.length > 0;
  const showEmpty = open && options.length === 0 && Boolean(normalizeText(term));

  // Nova lista: destaca o jogo já escolhido (se estiver nela) ou nenhum.
  useEffect(() => {
    setActive(options.findIndex((g) => g.id === value));
  }, [options]);

  // Mantém a opção destacada visível ao navegar pelo teclado numa lista longa.
  useEffect(() => {
    if (showList && active >= 0) {
      document.getElementById(`${listId}-opt-${active}`)?.scrollIntoView({ block: "nearest" });
    }
  }, [active, showList, listId]);

  const pick = (game) => {
    onChange(game.id);
    setQuery(gameLabel(game));
    setDirty(false);
    setOpen(false);
  };

  const restore = () => {
    setQuery(gameLabel(selected));
    setDirty(false);
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      if (options.length) setActive((i) => (i + 1) % options.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setOpen(true);
      if (options.length) setActive((i) => (i <= 0 ? options.length - 1 : i - 1));
    } else if (e.key === "Enter") {
      // Enter nunca envia o formulário a partir daqui: escolhe a opção destacada (ou a única).
      if (showList && (active >= 0 || options.length === 1)) {
        e.preventDefault();
        pick(options[active >= 0 ? active : 0]);
      } else if (open) {
        e.preventDefault();
        setOpen(false);
      }
    } else if (e.key === "Escape") {
      if (open) {
        e.preventDefault();
        setOpen(false);
      } else if (dirty) {
        restore();
      }
    }
  };

  return (
    <div className="relative min-w-0">
      <input
        id={id}
        ref={ref}
        type="text"
        role="combobox"
        aria-expanded={showList}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={showList && active >= 0 ? `${listId}-opt-${active}` : undefined}
        aria-invalid={invalid || undefined}
        autoComplete="off"
        disabled={disabled}
        value={query}
        placeholder={placeholder}
        onChange={(e) => {
          setQuery(e.target.value);
          setDirty(true);
          setOpen(true);
          // Texto digitado sem escolher da lista não vale como jogo: o Zod acusa no envio.
          if (value) onChange("");
        }}
        onFocus={(e) => {
          setOpen(true);
          if (!dirty) e.target.select();
        }}
        onBlur={() => {
          setOpen(false);
          onBlur?.();
        }}
        onKeyDown={onKeyDown}
        className={`w-full bg-noir-900 border px-3 py-2.5 text-sm text-white placeholder-slate-500 font-code focus:outline-none focus:border-neon-pink disabled:opacity-50 ${
          invalid ? "border-neon-pink" : "border-noir-700"
        }`}
      />

      {showList && (
        <ul
          id={listId}
          role="listbox"
          aria-label="Jogos do catálogo"
          className="absolute z-30 left-0 right-0 mt-1 max-h-72 overflow-y-auto bg-noir-900 border border-neon-cyan/60 glow-cyan font-code text-sm"
        >
          {isFuzzy && (
            <li role="presentation" className="px-3 pt-2 pb-1 text-xs text-neon-amber">
              Você quis dizer…
            </li>
          )}
          {options.map((game, index) => (
            <li
              key={game.id}
              id={`${listId}-opt-${index}`}
              role="option"
              aria-selected={game.id === value}
              // mousedown (antes do blur) para o clique não fechar a lista sem escolher
              onMouseDown={(e) => {
                e.preventDefault();
                pick(game);
              }}
              onMouseEnter={() => setActive(index)}
              className={`px-3 py-2.5 cursor-pointer flex items-center justify-between gap-2 min-w-0 ${
                index === active ? "bg-noir-700 text-neon-cyan" : "text-slate-200"
              }`}
            >
              <span className="truncate min-w-0">
                {game.id === value && <span aria-hidden="true">✓ </span>}
                {game.title}
              </span>
              <span className="shrink-0 text-xs text-neon-mint border border-neon-mint/40 px-1.5 py-0.5 chamfer-tag">
                {game.platform}
              </span>
            </li>
          ))}
        </ul>
      )}

      {showEmpty && (
        <p role="status" className="absolute z-30 left-0 right-0 mt-1 bg-noir-900 border border-noir-700 px-3 py-2.5 text-xs text-slate-400">
          Nenhum jogo do catálogo corresponde a “{query.trim()}”.
        </p>
      )}
    </div>
  );
});

export default GameCombobox;
