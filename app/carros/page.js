import { supabase } from "../../lib/supabase";
import { lista, nCarros } from "../../lib/format";
import { Topo } from "../../components/Praia";
import { cargaDe } from "../../lib/carros";
import { CarroBancos, CarroDeLado } from "../../components/Carro";

export const revalidate = 0;

export default async function Page() {
  const [{ data: veic }, { data: pass }, { data: carga }] = await Promise.all([
    supabase.from("veiculos").select("*").order("id"),
    supabase.from("passageiros").select("*").order("id"),
    supabase.from("carga").select("*").order("id"),
  ]);
  const ids = new Set((veic || []).map((v) => v.id));
  const semCarro = cargaDe((carga || []).filter((c) => !ids.has(c.veiculo_id)));

  return (
    <main>
      <Topo cena="carros" titulo="Quem vai em qual carro">
        {nCarros(veic?.length ?? 0)}, com quem vai em cada um e o que cada um leva.
      </Topo>
      <div className="bg-sand">
        <div className="wrap grid gap-14 py-14 lg:grid-cols-[repeat(auto-fit,minmax(420px,1fr))]">
          {(veic || []).map((v) => {
            const ps = (pass || []).filter((p) => p.veiculo_id === v.id);
            const cg = cargaDe((carga || []).filter((c) => c.veiculo_id === v.id));
            return (
              <section key={v.id}>
                <div className="flex h-[150px] items-end"><CarroDeLado nome={v.nome} /></div>
                <div className="mt-5 flex items-baseline justify-between gap-4" style={{ maxWidth: 400 }}>
                  <h2 className="h2">{v.nome}</h2>
                  <span>{ps.length} de {v.lugares || 5} lugares</span>
                </div>
                <CarroBancos nome={v.nome} passageiros={ps} className="mt-4" />
                {ps.length > 0
                  ? <ul className="mt-3 flex flex-wrap gap-2">{ps.map((p) => <li key={p.id} className="rounded-[10px] bg-white px-3.5 py-2 font-semibold">{p.nome}</li>)}</ul>
                  : <p className="mt-3">Passageiros a definir.</p>}
                <p className="mt-4 text-lg">{cg.length ? <>Leva <strong>{lista(cg)}</strong></> : "Sem carga definida"}</p>
              </section>
            );
          })}
        </div>
        {semCarro.length > 0 && <p className="wrap pb-14 text-lg">Ainda sem carro para levar: <strong>{lista(semCarro)}</strong></p>}
      </div>
    </main>
  );
}
