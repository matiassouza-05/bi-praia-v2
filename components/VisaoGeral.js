"use client";
import { useState } from "react";
import { brl, brlx } from "../lib/format";
import { CenaPraia } from "./Praia";

export default function VisaoGeral({ cats, casa, gasolina, pessoas, dias }) {
  const [pp, setPp] = useState(false);
  const comida = cats.reduce((s, c) => s + c.valor, 0);
  const total = comida + casa + gasolina;
  const v = (n) => brlx(pp ? n / pessoas : n);
  const pct = (n) => Math.round((n / (total || 1)) * 100);
  const partes = [
    ["Casa", casa, "bg-sea", ""],
    ["Comida", comida, "bg-coral", ""],
    ["Gasolina", gasolina, "bg-sun", ", estimativa"],
  ];
  const max = Math.max(...cats.map((c) => c.valor), 1);

  return (
    <>
      <div className="relative overflow-hidden bg-sea text-white">
        <CenaPraia />
        <div className="wrap relative flex flex-col gap-2.5 pb-[274px] pt-[156px] md:pb-16 md:pt-[136px]">
          <h1 className="font-disp text-[30px] font-bold leading-[1.15]">{dias} dias no Guarujá custam</h1>
          <div aria-live="polite">
            <div className="font-disp text-[clamp(56px,8vw,96px)] font-extrabold leading-none tabular-nums">{v(total)}</div>
            <p className="mt-2.5 text-lg">{pp ? `por pessoa, dividido por ${pessoas}` : `para o grupo de ${pessoas} pessoas`}</p>
            <p className="text-lg font-semibold">{pp ? `${brlx(total)} no total do grupo` : `${brl(total / pessoas)} por pessoa`}</p>
          </div>
          <div role="group" aria-label="Ver valores" className="seg mt-3">
            <button type="button" aria-pressed={!pp} onClick={() => setPp(false)}>Grupo</button>
            <button type="button" aria-pressed={pp} onClick={() => setPp(true)}>Por pessoa</button>
          </div>
        </div>
      </div>

      <section className="wrap py-14">
        <h2 className="h2 mb-6">{casa > total / 2 ? "Mais da metade é a casa" : "Para onde vai o dinheiro"}</h2>
        <div role="img" aria-label={partes.map(([n, x]) => `${n} ${pct(x)}%`).join(", ")} className="mb-5 flex h-9 gap-1">
          {partes.map(([n, x, cor]) => <div key={n} className={"rounded-lg " + cor} style={{ flex: `${x} 1 0` }} />)}
        </div>
        <div className="grid gap-5 sm:grid-cols-3">
          {partes.map(([n, x, cor, nota]) => (
            <div key={n}>
              <div className="flex items-center gap-2 font-semibold"><span aria-hidden="true" className={"h-4 w-4 rounded-[5px] " + cor} />{n}</div>
              <div className="num text-[38px] leading-[1.15]">{v(x)}</div>
              <div className="text-muted">{pct(x)}% do total{nota}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap pb-16 pt-2">
        <h2 className="h2 mb-5">Na comida, {cats[0]?.nome.toLowerCase()} pesa mais</h2>
        <div className="flex flex-col gap-3.5">
          {cats.map((c) => (
            <div key={c.nome} className="grid grid-cols-[88px_minmax(0,1fr)_96px] items-center gap-4 sm:grid-cols-[96px_minmax(0,1fr)_104px]">
              <div className="font-semibold leading-snug">{c.nome}<div className="text-sm font-normal text-muted">{c.itens} itens</div></div>
              <div className="h-6 rounded-md bg-coral" style={{ width: (c.valor / max) * 100 + "%" }} />
              <div className="text-right font-bold tabular-nums">{v(c.valor)}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
