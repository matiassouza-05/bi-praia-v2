"use client";
import { useState } from "react";
import { brl, CAT_COLORS } from "../lib/format";

export default function InsumosView({ rows }) {
  const [q, setQ] = useState("");
  const f = rows.filter((r) => r.item.toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar insumo… (ex.: carvão, queijo)"
        className="w-full rounded-xl border border-line bg-white px-3 py-2 mb-4 outline-none focus:border-accent" />
      <div className="rounded-2xl bg-white border border-line overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-muted">
              <th className="p-3 font-semibold">Item</th><th className="font-semibold">Categoria</th>
              <th className="font-semibold">Unid.</th><th className="text-right p-3 font-semibold">Preço</th>
            </tr>
          </thead>
          <tbody>
            {f.map((r, i) => (
              <tr key={i} className="border-t border-line">
                <td className="p-3">{r.item}</td>
                <td><span className="text-xs font-bold text-white px-2 py-0.5 rounded-full" style={{ background: CAT_COLORS[r.categoria] || "#1f6feb" }}>{r.categoria}</span></td>
                <td>{r.unidade || "—"}</td>
                <td className="text-right p-3 tabular-nums">{r.preco_unit == null ? "—" : brl(r.preco_unit)}</td>
              </tr>
            ))}
            {f.length === 0 && <tr><td colSpan="4" className="p-3 text-muted">Nada encontrado.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
