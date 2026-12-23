import { supabase } from "../../lib/supabase";
import { nCarros } from "../../lib/format";
import MapClient from "../../components/MapClient";
import { Topo } from "../../components/Praia";

export const revalidate = 0;

const TRIP = new Set([12, 13, 14, 15]);
const H0 = 7, H1 = 22;
const DAYHEAD = [["Quinta", "12"], ["Sexta", "13"], ["Sábado", "14"], ["Domingo", "15"]];
const CASA = "bg-sea text-white", FORA = "bg-white text-ink", NOITE = "bg-coral text-ink", ESTRADA = "bg-ink text-white";
const EV = [
  { d: 0, s: 18, e: 21, l: "Ida para o Guarujá, cerca de 2h30", c: ESTRADA },
  { d: 0, s: 21, e: 22, l: "Janta no centrinho", c: FORA },
  { d: 1, s: 8, e: 9, l: "Café", c: CASA },
  { d: 1, s: 12, e: 13, l: "Almoço fora", c: FORA },
  { d: 1, s: 20, e: 22, l: "Churrasco", c: NOITE },
  { d: 2, s: 8, e: 9, l: "Café", c: CASA },
  { d: 2, s: 12, e: 13, l: "Almoço fora", c: FORA },
  { d: 2, s: 20, e: 22, l: "Hambúrguer", c: NOITE },
  { d: 3, s: 8, e: 9, l: "Café", c: CASA },
  { d: 3, s: 13, e: 14, l: "Almoço fora", c: FORA },
  { d: 3, s: 16, e: 19, l: "Volta para casa, cerca de 2h30", c: ESTRADA },
];
const LEGENDA = [["Estrada", ESTRADA], ["Café em casa", CASA], ["Fora de casa", FORA], ["Janta em casa", NOITE]];

export default async function Page() {
  const [{ data: veic }, { data: params }] = await Promise.all([
    supabase.from("veiculos").select("id"),
    supabase.from("parametros").select("pessoas").maybeSingle(),
  ]);
  const hours = Array.from({ length: H1 - H0 + 1 }, (_, k) => H0 + k);
  const trajeto = [
    ["Saída", "Quinta às 18h, de Várzea Paulista"],
    ["Chegada", "Por volta de 20h30, no Guarujá"],
    ["Distância", "Cerca de 140 km, 2h30 de estrada"],
    ["Volta", "Domingo às 16h, em casa por volta de 18h30"],
    ["Transporte", `${nCarros(veic?.length ?? 0)} para ${params?.pessoas ?? 11} pessoas`],
  ];

  return (
    <main>
      <Topo cena="roteiro" titulo="Os dias e as refeições">
        O café é sempre em casa e o almoço é sempre fora. As jantas mudam.
      </Topo>

      <section className="bg-mist">
        <div className="wrap py-14">
          <h2 className="h2 mb-4">Agenda</h2>
          <ul className="mb-6 flex flex-wrap gap-x-5 gap-y-2">
            {LEGENDA.map(([l, c]) => <li key={l} className="flex items-center gap-2"><span aria-hidden="true" className={"h-4 w-4 rounded-[5px] " + c} />{l}</li>)}
          </ul>

          {/* celular: um dia embaixo do outro */}
          <div className="flex flex-col gap-7 md:hidden">
            {DAYHEAD.map(([dia], i) => (
              <div key={dia}>
                <h3 className="mb-2 font-disp text-xl font-bold">{dia}</h3>
                <ul className="flex flex-col gap-2">
                  {EV.filter((e) => e.d === i).map((e) => (
                    <li key={e.s} className={"flex gap-4 rounded-[10px] px-4 py-3 font-semibold " + e.c}><span className="w-9 shrink-0 tabular-nums">{e.s}h</span>{e.l}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="hidden md:grid" style={{ gridTemplateColumns: "44px repeat(4,minmax(0,1fr))", gridTemplateRows: `44px repeat(${hours.length},32px)` }}>
            {DAYHEAD.map(([dia], i) => <h3 key={dia} className="px-1.5 font-disp text-xl font-bold" style={{ gridColumn: i + 2, gridRow: 1 }}>{dia}</h3>)}
            {hours.map((h, k) => (
              <div key={h} className="border-t border-foam text-sm text-muted" style={{ gridColumn: "1 / -1", gridRow: k + 2 }}>{h}h</div>
            ))}
            {EV.map((e) => (
              <div key={e.d + "-" + e.s} className={"z-[1] mx-1.5 my-0.5 overflow-hidden rounded-[10px] px-3 py-0.5 font-semibold leading-snug " + e.c}
                style={{ gridColumn: e.d + 2, gridRow: `${e.s - H0 + 2}/${e.e - H0 + 2}` }}>{e.l}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap grid gap-10 py-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
        <div>
          <h2 className="h2 mb-5">De Várzea Paulista ao Guarujá</h2>
          <dl className="flex flex-col gap-3.5">
            {trajeto.map(([k, v]) => <div key={k}><dt className="text-muted">{k}</dt><dd className="text-lg font-semibold leading-snug">{v}</dd></div>)}
          </dl>
        </div>
        <MapClient center={[-23.6, -46.55]} zoom={9}
          markers={[
            { pos: [-23.2107, -46.8231], label: "Várzea Paulista", color: "#0a6c78" },
            { pos: [-23.9935, -46.2565], label: "Guarujá", color: "#f0563d" },
          ]}
          line={[[-23.2107, -46.8231], [-23.5505, -46.6333], [-23.9608, -46.3336], [-23.9935, -46.2565]]}
          height={420} />
      </section>

      <section className="bg-sand">
        <div className="wrap py-14">
          <h2 className="h2 mb-1">Novembro</h2>
          <p className="mb-5">Datas de exemplo, de quinta a domingo.</p>
          <div className="grid max-w-[460px] grid-cols-7 gap-1 text-center tabular-nums">
            {["D", "S", "T", "Q", "Q", "S", "S"].map((w, i) => <div key={i} className="font-semibold">{w}</div>)}
            {Array.from({ length: 30 }, (_, i) => i + 1).map((d) => (
              <div key={d} className={"flex aspect-square items-center justify-center " + (TRIP.has(d) ? "bg-coral font-bold " + (d === 12 ? "rounded-l-[10px]" : d === 15 ? "rounded-[10px]" : d === 14 ? "rounded-r-[10px]" : "") : "")}>{d}</div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
