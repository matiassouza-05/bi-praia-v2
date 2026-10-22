import { supabase } from "../../lib/supabase";

export const revalidate = 0;
const LENS = { "Sandero": 215, "New Fiesta": 225, "Up": 195 };

function Car({ len, occ }) {
  const sy = [70, 70, len - 60, len - 60, len - 60], sx = [40, 80, 32, 60, 88];
  return (
    <svg viewBox={`0 0 120 ${len}`} width="130" height="200" className="mx-auto my-2">
      <rect x="12" y="8" width="96" height={len - 16} rx="30" fill="#eef0ea" stroke="#0fb5a6" strokeWidth="2" />
      <path d="M28 46 q32 -22 64 0 v10 h-64 z" fill="#0fb5a6" opacity="0.2" />
      <path d={`M28 ${len - 46} q32 22 64 0 v-10 h-64 z`} fill="#0fb5a6" opacity="0.2" />
      {[0, 1, 2, 3, 4].map((i) => {
        const on = i < occ;
        return (
          <g key={i}>
            <rect x={sx[i] - 13} y={sy[i] - 13} width="26" height="30" rx="7" fill={on ? "#dbe8ff" : "#eef0ea"} stroke="#e2e5dd" />
            {on && <circle cx={sx[i]} cy={sy[i] - 2} r="6.5" fill="#1f6feb" />}
            {on && <rect x={sx[i] - 7} y={sy[i] + 5} width="14" height="9" rx="4" fill="#1f6feb" />}
          </g>
        );
      })}
    </svg>
  );
}

export default async function Page() {
  const [{ data: veic }, { data: pass }, { data: carga }] = await Promise.all([
    supabase.from("veiculos").select("*").order("id"),
    supabase.from("passageiros").select("*"),
    supabase.from("carga").select("*"),
  ]);
  return (
    <>
      <h1 className="font-disp text-2xl font-bold mb-1">Quem vai em qual carro</h1>
      <p className="text-muted mb-4">Vista de cima dos carros, pessoas nos bancos e a carga de cada um.</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {(veic || []).map((v) => {
          const ps = (pass || []).filter((p) => p.veiculo_id === v.id);
          const cg = (carga || []).filter((c) => c.veiculo_id === v.id).map((c) => c.categoria);
          return (
            <div key={v.id} className="rounded-2xl bg-white border border-line p-4 text-center">
              <div className="font-disp font-semibold">{v.nome}</div>
              <div className="text-xs text-muted">{ps.length} de {v.lugares || 5} lugares</div>
              <Car len={LENS[v.nome] || 210} occ={ps.length} />
              {ps.length > 0
                ? <div className="text-sm">{ps.map((p) => p.nome).join(", ")}</div>
                : <div className="text-xs text-muted">Passageiros ainda não definidos.</div>}
              <div className="flex flex-wrap gap-1 justify-center mt-2">
                {cg.map((t, i) => (<span key={i} className="text-xs font-semibold px-2 py-0.5 rounded-lg" style={{ background: "#dbe8ff", color: "#1f6feb" }}>{t}</span>))}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
