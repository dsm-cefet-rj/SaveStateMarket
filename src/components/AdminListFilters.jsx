import React from "react";

export default function AdminListFilters({
  search,
  onSearch,
  status,
  onStatus,
  statuses,
  dateFrom,
  onDateFrom,
  dateTo,
  onDateTo,
}) {
  return (
    <div className="grid grid-cols-2 gap-2 border border-slate-800 bg-noir-900 p-3">
      <label className="col-span-2 text-[10px] text-slate-400">
        BUSCA
        <input value={search} onChange={(event) => onSearch(event.target.value)} placeholder="ID, usuário ou item"
          className="mt-1 w-full border border-slate-700 bg-noir-950 p-2 text-xs text-white" />
      </label>
      {statuses && (
        <label className="col-span-2 text-[10px] text-slate-400">
          STATUS
          <select value={status} onChange={(event) => onStatus(event.target.value)}
            className="mt-1 w-full border border-slate-700 bg-noir-950 p-2 text-xs text-white">
            <option value="ALL">Todos</option>
            {statuses.map((entry) => <option key={entry.value} value={entry.value}>{entry.label}</option>)}
          </select>
        </label>
      )}
      <label className="text-[10px] text-slate-400">
        DE
        <input type="date" value={dateFrom} onChange={(event) => onDateFrom(event.target.value)}
          className="mt-1 w-full border border-slate-700 bg-noir-950 p-2 text-xs text-white" />
      </label>
      <label className="text-[10px] text-slate-400">
        ATÉ
        <input type="date" value={dateTo} onChange={(event) => onDateTo(event.target.value)}
          className="mt-1 w-full border border-slate-700 bg-noir-950 p-2 text-xs text-white" />
      </label>
    </div>
  );
}
