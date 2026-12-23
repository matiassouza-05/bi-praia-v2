"use client";
import { useState } from "react";
import { CaretDown } from "@phosphor-icons/react";
import { brl } from "../lib/format";

export default function ComprasView({ cats }) {
  const [open, setOpen] = useState(cats[0]?.name ?? null);
  return (
    <div className="flex flex-col gap-3">
      {cats.map((c) => {
        const on = open === c.name;
        return (
          <section key={c.name} className="rounded-[14px] bg-mist">
            <h2>
              <button type="button" aria-expanded={on} onClick={() => setOpen(on ? null : c.name)}
                className="flex min-h-[76px] w-full items-center gap-4 rounded-[14px] px-5 py-3 text-left">
                <span className="flex-1">
                  <span className="block font-disp text-2xl font-bold leading-tight">{c.name}</span>
                  <span className="text-muted">{c.items.length} itens</span>
                </span>
                <span className="num whitespace-nowrap text-xl sm:text-2xl">{brl(c.total)}</span>
                <CaretDown size={22} weight="bold" aria-hidden="true" className={"shrink-0 transition-transform motion-reduce:transition-none " + (on ? "rotate-180" : "")} />
              </button>
            </h2>
            {on && (
              <ul className="gap-x-10 px-5 pb-5 md:columns-2">
                {c.items.map((it) => (
                  <li key={it.id} className="grid break-inside-avoid grid-cols-[minmax(0,1fr)_auto_92px] gap-2 py-2">
                    <span className="font-semibold">{it.item}</span>
                    <span className="text-right tabular-nums text-muted">{it.qtd}</span>
                    <span className="text-right tabular-nums">{it.subtotal ? brl(it.subtotal) : "sem preço"}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        );
      })}
    </div>
  );
}
