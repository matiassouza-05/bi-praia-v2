"use client";
import { useState } from "react";
import { brl, brl0 } from "../lib/format";

export default function ChurrascoView({ cuts, precoCarne, pessoas, churrascos }) {
  const [g, setG] = useState(400);
  const kg = (g / 1000) * pessoas * churrascos;
  return (
    <>
      <div className="rounded-2xl bg-white border border-line p-5 mb-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Tile label="Total de carne" value={kg.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + " kg"} color="#0fb5a6" />
          <Tile label="Custo estimado (grupo)" value={brl0(kg * precoCarne)} color="#1f6feb" />
        </div>
        <div className="mt-5">
          <div className="flex justify-between text-sm text-muted mb-1">
            <span>Carne por pessoa: <b className="text-ink">{g} g</b></span>
            <span>{pessoas} pessoas × {churrascos} churrascos</span>
          </div>
          <input type="range" min="250" max="600" step="25" value={g} onChange={(e) => setG(+e.target.value)} className="w-full" style={{ accentColor: "#1f6feb" }} />
        </div>
      </div>
      <div className="rounded-2xl bg-white border border-line p-5">
        <h2 className="font-disp font-semibold mb-3">Cortes (R$/kg)</h2>
        <table className="w-full text-sm">
          <tbody>
            {cuts.map((c, i) => (
              <tr key={i} className="border-t border-line first:border-0">
                <td className="py-2">{c.corte}</td>
                <td className="py-2 text-right tabular-nums font-semibold">{brl(c.preco_kg)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
function Tile({ label, value, color }) {
  return (
    <div className="rounded-xl bg-paper p-5 text-center">
      <div className="text-sm text-muted font-semibold">{label}</div>
      <div className="font-disp text-4xl mt-1" style={{ color }}>{value}</div>
    </div>
  );
}
