"use client";
import { useState } from "react";
import { MagnifyingGlass } from "@phosphor-icons/react";
import { brl } from "../lib/format";

const norm = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export default function InsumosView({ rows }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("Todos");
  const cats = ["Todos", ...new Set(rows.map((r) => r.categoria))];
  const f = rows.filter((r) => (cat === "Todos" || r.categoria === cat) && norm(r.item).includes(norm(q.trim())));

  return (
    <div>
      <label htmlFor="busca" className="mb-2 block font-semibold">Buscar item</label>
      <div className="relative max-w-[520px]">
        <MagnifyingGlass size={20} weight="bold" aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2" />
        <input id="busca" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="carvão, queijo..."
          className="h-[52px] w-full rounded-[14px] border-2 border-sea bg-white pl-12 pr-4 placeholder:text-muted" />
      </div>
      <div role="group" aria-label="Categoria" className="mt-4 flex flex-wrap gap-2">
        {cats.map((c) => (
          <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)}
            className={"min-h-[44px] rounded-[10px] px-4 font-semibold " + (cat === c ? "bg-ink text-white" : "bg-mist text-ink hover:bg-foam")}>
            {c}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="mb-2 mt-8 text-muted">{f.length} {f.length === 1 ? "item" : "itens"}</p>
      {f.length > 0 ? (
        <table className="w-full">
          <thead>
            <tr className="text-left">
              <th className="rounded-l-[10px] bg-mist px-2 py-3 sm:px-3 font-semibold">Item</th>
              <th className="hidden bg-mist px-2 py-3 sm:px-3 font-semibold sm:table-cell">Categoria</th>
              <th className="bg-mist px-2 py-3 sm:px-3 font-semibold">Unidade</th>
              <th className="rounded-r-[10px] bg-mist px-2 py-3 sm:px-3 text-right font-semibold">Preço</th>
            </tr>
          </thead>
          <tbody>
            {f.map((r) => (
              <tr key={r.id} className="border-b border-mist last:border-0">
                <td className="px-2 py-3 font-semibold [overflow-wrap:anywhere] sm:px-3">{r.item}<span className="block text-sm font-normal text-muted sm:hidden">{r.categoria}</span></td>
                <td className="hidden px-2 py-3 sm:px-3 text-muted sm:table-cell">{r.categoria}</td>
                <td className="px-2 py-3 sm:px-3 text-muted">{r.unidade || "a definir"}</td>
                <td className="whitespace-nowrap px-2 py-3 sm:px-3 text-right font-bold tabular-nums">{r.preco_unit == null ? "a definir" : brl(r.preco_unit)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="py-4 text-lg">Nenhum item com esse nome. Tente outra palavra ou outra categoria.</p>
      )}
    </div>
  );
}
