import MapClient from "../../components/MapClient";

export const revalidate = 0;

const TRIP = new Set([12, 13, 14, 15]);
const H0 = 7, H1 = 22;
const DAYHEAD = [["Qui", "12"], ["Sex", "13"], ["Sáb", "14"], ["Dom", "15"]];
const EV = [
  { d: 0, s: 18, e: 21, l: "Trajeto VP→Guarujá ~2h30", bg: "#8b5cf6", tc: "#fff" },
  { d: 0, s: 21, e: 22, l: "Janta fora · centrinho", bg: "#eef0ea", tc: "#60716f" },
  { d: 1, s: 8, e: 9, l: "Café", bg: "#0fb5a6", tc: "#fff" },
  { d: 1, s: 12, e: 13, l: "Almoço fora", bg: "#eef0ea", tc: "#60716f" },
  { d: 1, s: 20, e: 22, l: "Churrasco", bg: "#ec7a1c", tc: "#fff" },
  { d: 2, s: 8, e: 9, l: "Café", bg: "#0fb5a6", tc: "#fff" },
  { d: 2, s: 12, e: 13, l: "Almoço fora", bg: "#eef0ea", tc: "#60716f" },
  { d: 2, s: 20, e: 22, l: "Hambúrguer", bg: "#ffc23d", tc: "#3a2600" },
  { d: 3, s: 8, e: 9, l: "Café", bg: "#0fb5a6", tc: "#fff" },
  { d: 3, s: 13, e: 14, l: "Almoço (volta)", bg: "#eef0ea", tc: "#60716f" },
  { d: 3, s: 16, e: 19, l: "Volta p/ casa ~2h30", bg: "#8b5cf6", tc: "#fff" },
];

export default function Page() {
  const hours = Array.from({ length: H1 - H0 + 1 }, (_, k) => H0 + k);
  return (
    <>
      <h1 className="font-disp text-2xl font-bold mb-1">Os dias e as refeições</h1>
      <p className="text-muted mb-4">Almoço sempre fora · café da manhã sempre em casa. As jantas mudam.</p>

      <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-4 mb-4">
        <div className="rounded-2xl bg-white border border-line p-5">
          <h2 className="font-disp font-semibold mb-3">Novembro <span className="text-muted font-normal text-sm">(datas de exemplo)</span></h2>
          <div className="grid grid-cols-7 gap-1">
            {["D", "S", "T", "Q", "Q", "S", "S"].map((w, i) => (<div key={i} className="text-center text-xs text-muted font-bold">{w}</div>))}
            {Array.from({ length: 30 }, (_, idx) => {
              const day = idx + 1, trip = TRIP.has(day);
              return (
                <div key={day} className={"aspect-square flex items-center justify-center rounded-lg text-sm tabular-nums " + (trip ? "text-white font-bold" : "text-muted")}
                  style={trip ? { background: "#1f6feb", boxShadow: "0 4px 10px rgba(31,111,235,.35)" } : { background: "#eef0ea", opacity: 0.45 }}>
                  {day}
                </div>
              );
            })}
          </div>
          <p className="text-xs text-muted mt-3">Dias da viagem em destaque · quinta a domingo.</p>
        </div>

        <div className="rounded-2xl bg-white border border-line p-5">
          <h2 className="font-disp font-semibold mb-3">Resumo do trajeto</h2>
          {[["Saída", "Quinta, 18h · Várzea Paulista"], ["Trajeto", "~2h30 · ~140 km"], ["Chegada", "~20h30 · Guarujá"], ["Volta", "Domingo ~16h → ~18h30 em casa"], ["Transporte", "3 carros · 11 pessoas"]].map(([k, v], i) => (
            <div key={i} className="flex justify-between gap-3 py-2.5 border-b border-dashed border-line last:border-0 text-sm">
              <span className="text-muted">{k}</span><span className="font-semibold text-right">{v}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl bg-white border border-line p-5 mb-4">
        <h2 className="font-disp font-semibold mb-3">Mapa da rota — Várzea Paulista → Guarujá</h2>
        <MapClient center={[-23.6, -46.55]} zoom={8}
          markers={[
            { pos: [-23.2107, -46.8231], label: "Várzea Paulista", color: "#0fb5a6" },
            { pos: [-23.9935, -46.2565], label: "Guarujá", color: "#ec7a1c" },
          ]}
          line={[[-23.2107, -46.8231], [-23.5505, -46.6333], [-23.9608, -46.3336], [-23.9935, -46.2565]]}
          height={340} />
      </div>

      <div className="rounded-2xl bg-white border border-line p-5">
        <h2 className="font-disp font-semibold mb-3">Semana — visão de agenda</h2>
        <div className="overflow-x-auto">
          <div style={{ display: "grid", gridTemplateColumns: "46px repeat(4,minmax(96px,1fr))", gridAutoRows: "30px", minWidth: "560px" }}>
            <div style={{ gridColumn: 1, gridRow: 1 }} />
            {DAYHEAD.map((d, i) => (
              <div key={i} className="text-center font-disp font-semibold text-sm border-b border-line" style={{ gridColumn: i + 2, gridRow: 1, paddingBottom: 4 }}>
                {d[0]}<div className="text-xs text-muted font-normal">{d[1]}</div>
              </div>
            ))}
            {hours.map((h, k) => (<div key={"t" + h} className="text-xs text-muted text-right pr-1" style={{ gridColumn: 1, gridRow: k + 2, transform: "translateY(-7px)" }}>{h}h</div>))}
            {hours.flatMap((h, k) => [0, 1, 2, 3].map((dd) => (<div key={"c" + k + "-" + dd} className="border-t border-l border-line" style={{ gridColumn: dd + 2, gridRow: k + 2 }} />)))}
            {EV.map((e, i) => (
              <div key={"e" + i} className="m-0.5 rounded-lg px-2 py-1 text-xs font-semibold overflow-hidden"
                style={{ gridColumn: e.d + 2, gridRow: `${e.s - H0 + 2}/${e.e - H0 + 2}`, background: e.bg, color: e.tc, zIndex: 2 }}>
                {e.l}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
