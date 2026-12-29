"use client";
import { useEffect, useRef } from "react";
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
  const nav = useRef(null);

  // no celular o menu rola de lado: deixa a tela atual à vista
  useEffect(() => {
    const n = nav.current, a = n?.querySelector("[aria-current]");
    if (a) n.scrollLeft = a.offsetLeft - n.offsetLeft - 24;
  }, [p]);

  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <div className="wrap flex flex-col gap-3 pt-5 md:flex-row md:items-center md:gap-7">
        <Link href="/" className="shrink-0 whitespace-nowrap font-disp text-2xl font-extrabold text-white">Vamo pra Praia</Link>
        <nav ref={nav} aria-label="Telas" className="flex min-w-0 max-w-full gap-1 self-start overflow-x-auto rounded-[14px] bg-ink p-1" style={{ scrollbarWidth: "none" }}>
          {TABS.map(([href, label]) => (
            <Link key={href} href={href} aria-current={p === href ? "page" : undefined}
              className={"flex min-h-[44px] shrink-0 items-center whitespace-nowrap rounded-[10px] px-3.5 font-semibold text-white " + (p === href ? "bg-sea" : "hover:bg-deep")}>
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
