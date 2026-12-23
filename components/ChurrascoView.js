"use client";
import { useState } from "react";
import { brl, brl0 } from "../lib/format";

export default function ChurrascoView({ cuts, precoCarne, pessoas, churrascos }) {
  const [g, setG] = useState(400);
  const kg = (g / 1000) * pessoas * churrascos;
  const cortes = cuts.filter((c) => !c.corte.startsWith("Média")).sort((a, b) => b.preco_kg - a.preco_kg);
  const media = cuts.find((c) => c.corte.startsWith("Média"));
  const max = Math.max(...cortes.map((c) => Number(c.preco_kg)), 1);

  return (
    <>
      <section className="wrap grid gap-10 py-14 md:grid-cols-2 md:gap-16">
        <div>
          <label htmlFor="gramas" className="text-lg font-semibold">Carne por pessoa em cada churrasco</label>
          <div className="num text-[56px] leading-tight">{g} g</div>
          <input id="gramas" type="range" min="250" max="600" step="25" value={g} onChange={(e) => setG(+e.target.value)}
            aria-valuetext={`${g} gramas`} className="slider" />
          <div className="flex justify-between text-muted"><span>250 g</span><span>600 g</span></div>
        </div>
        <div aria-live="polite" className="grid content-center gap-6 sm:grid-cols-2">
          <div>
            <div className="font-semibold">Carne no total</div>
            <div className="num text-[44px] leading-tight">{kg.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} kg</div>
            <div className="text-muted">{pessoas} pessoas em {churrascos} churrascos</div>
          </div>
          <div>
            <div className="font-semibold">Custo do grupo</div>
            <div className="num text-[44px] leading-tight">{brl0(kg * precoCarne)}</div>
            <div className="text-muted">a {brl0(precoCarne)} o quilo</div>
          </div>
        </div>
      </section>

      <section className="bg-mist">
        <div className="wrap pb-16 pt-14">
          <h2 className="h2 mb-2">Preço do quilo por corte</h2>
          {media && <p className="mb-6 text-muted">A média dos melhores cortes fica em {brl0(media.preco_kg)}.</p>}
          <div className="flex flex-col gap-3">
            {cortes.map((c) => (
              <div key={c.id} className="grid grid-cols-[132px_minmax(0,1fr)_76px] items-center gap-3 sm:grid-cols-[220px_minmax(0,1fr)_88px] sm:gap-4">
                <span className="font-semibold leading-snug">{c.corte}</span>
                <span className="h-6 rounded-md bg-coral" style={{ width: (c.preco_kg / max) * 100 + "%" }} />
                <span className="text-right font-bold tabular-nums">{brl(c.preco_kg)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
