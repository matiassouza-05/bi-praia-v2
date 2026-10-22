import { supabase } from "../lib/supabase";
import { brl, brl0, CAT_COLORS } from "../lib/format";

export const revalidate = 0;

export default async function Home() {
  if (!supabase) return <p className="text-muted">Falta configurar o .env.local.</p>;

  const [{ data: compras }, { data: custos }, { data: params }] = await Promise.all([
    supabase.from("compras").select("categoria,subtotal"),
    supabase.from("custos_fixos").select("*"),
    supabase.from("parametros").select("*").maybeSingle(),
  ]);

  const pessoas = params?.pessoas ?? 11;
  const porCat = {};
  (compras ?? []).forEach((r) => { porCat[r.categoria] = (porCat[r.categoria] || 0) + Number(r.subtotal); });
  const cats = Object.entries(porCat).sort((a, b) => b[1] - a[1]);
  const comida = cats.reduce((s, [, v]) => s + v, 0);
  const casa = Number(custos?.find((c) => c.tipo === "Casa")?.valor_total ?? 0);
  const gas = Number(custos?.find((c) => c.tipo === "Gasolina")?.valor_total ?? 0);
  const total = comida + casa + gas;
  const perPessoa = pessoas ? total / pessoas : 0;
  const maxCat = Math.max(...cats.map(([, v]) => v), 1);

  return (
    <>
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
        <div className="sm:col-span-3 rounded-2xl p-5 text-white" style={{ background: "linear-gradient(135deg,#1f6feb,#0a3d8f)" }}>
          <div className="text-sm opacity-90 font-semibold">Total da viagem</div>
          <div className="font-disp text-4xl">{brl0(total)}</div>
          <div className="text-sm opacity-90">comida + casa + gasolina · {brl(perPessoa)} por pessoa</div>
        </div>
        <CostCard label="Comida" value={comida} color="#ec7a1c" per={comida / pessoas} />
        <CostCard label="Casa" value={casa} color="#0fb5a6" per={casa / pessoas} />
        <CostCard label="Gasolina (est.)" value={gas} color="#ffc23d" per={gas / pessoas} />
      </section>

      <section className="rounded-2xl bg-white border border-line p-5">
        <h2 className="font-disp font-semibold mb-4">Comida por categoria</h2>
        <div className="flex flex-col gap-3">
          {cats.map(([name, val]) => (
            <div key={name} className="grid grid-cols-[90px_1fr_auto] items-center gap-3">
              <span className="font-semibold text-sm">{name}</span>
              <span className="h-3 rounded-full bg-paper overflow-hidden">
                <span className="block h-full rounded-full" style={{ width: (val / maxCat * 100) + "%", background: CAT_COLORS[name] || "#1f6feb" }} />
              </span>
              <span className="font-bold text-sm tabular-nums">{brl0(val)}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function CostCard({ label, value, color, per }) {
  return (
    <div className="rounded-2xl bg-white border border-line p-4" style={{ borderTop: `5px solid ${color}` }}>
      <div className="text-sm text-muted font-semibold">{label}</div>
      <div className="font-disp text-2xl">{brl0(value)}</div>
      <div className="text-xs text-muted">{brl(per)} / pessoa</div>
    </div>
  );
}
