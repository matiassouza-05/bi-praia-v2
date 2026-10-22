"use client";
import { useState } from "react";
import { brl, CAT_COLORS } from "../lib/format";

export default function ComprasView({ cats }) {
  const [open, setOpen] = useState(null);
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {cats.map((c, i) => (
        <button key={c.name} onClick={() => setOpen(open === i ? null : i)}
          className="text-left rounded-2xl bg-white border border-line p-4"
          style={{ borderLeft: `5px solid ${CAT_COLORS[c.name] || "#1f6feb"}` }}>
          <div className="flex justify-between items-center gap-2">
            <div>
              <div className="font-disp font-semibold">{c.name}</div>
              <div className="text-xs text-muted">{c.items.length} itens</div>
            </div>
            <div className="text-right">
              <div className="font-disp text-lg" style={{ color: CAT_COLORS[c.name] || "#1f6feb" }}>{brl(c.total)}</div>
              <div className="text-muted text-xs">{open === i ? "▾ fechar" : "▸ ver itens"}</div>
            </div>
          </div>
          {open === i && (
            <div className="mt-3 border-t border-line pt-2">
              {c.items.map((it, j) => (
                <div key={j} className="grid grid-cols-[1fr_auto_auto] gap-2 py-1 text-sm border-b border-dashed border-line last:border-0">
                  <span>{it.item}</span>
                  <span className="text-muted tabular-nums">{it.qtd}</span>
                  <span className="font-semibold tabular-nums text-right min-w-[76px]">{brl(it.subtotal)}</span>
                </div>
              ))}
            </div>
          )}
        </button>
      ))}
    </div>
  );
}
