"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  ["/", "Visão geral"],
  ["/compras", "Compras"],
  ["/churrasco", "Churrasco"],
  ["/roteiro", "Roteiro"],
  ["/insumos", "Insumos"],
  ["/tempo", "Tempo"],
  ["/carros", "Carros"],
];

export default function SiteHeader() {
  const p = usePathname();
  return (
    <header className="sticky top-0 z-20 bg-white border-b border-line">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex items-center gap-3 py-3">
          <div className="w-9 h-9 rounded-xl shrink-0" style={{ background: "linear-gradient(140deg,#1f6feb,#ffc23d)" }} />
          <div>
            <div className="font-disp font-bold leading-none">Vamo pra Praia</div>
            <div className="text-xs text-muted">Guarujá · 11 pessoas · 3 dias</div>
          </div>
        </div>
        <nav className="flex gap-1 overflow-x-auto pb-2" style={{ scrollbarWidth: "none" }}>
          {TABS.map(([href, label]) => {
            const active = p === href;
            return (
              <Link key={href} href={href}
                className={"shrink-0 rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap " + (active ? "bg-ink text-white" : "text-muted hover:bg-paper")}>
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
