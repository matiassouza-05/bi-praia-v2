import { supabase } from "../lib/supabase";
import { lista, nCarros } from "../lib/format";
import VisaoGeral from "../components/VisaoGeral";
import { cargaDe } from "../lib/carros";
import { CarroDeLado } from "../components/Carro";

export const revalidate = 0;

const DIAS = [
  ["Quinta", "Saída às 18h", ["Várzea Paulista até Guarujá, cerca de 2h30", "Janta fora, no centrinho"], true],
  ["Sexta", "Churrasco à noite", ["Café em casa e almoço fora"], false],
  ["Sábado", "Hambúrguer à noite", ["Café em casa e almoço fora"], false],
  ["Domingo", "Volta às 16h", ["Café em casa e almoço fora", "Chegada por volta de 18h30"], true],
];

export default async function Home() {
  if (!supabase) return <main className="wrap pt-40">Falta configurar o .env.local.</main>;

  const [{ data: compras }, { data: custos }, { data: params }, { data: veic }, { data: pass }, { data: carga }] = await Promise.all([
    supabase.from("compras").select("categoria,subtotal"),
    supabase.from("custos_fixos").select("*"),
    supabase.from("parametros").select("*").maybeSingle(),
    supabase.from("veiculos").select("*").order("id"),
    supabase.from("passageiros").select("*").order("id"),
    supabase.from("carga").select("*").order("id"),
  ]);

  const porCat = {};
  (compras ?? []).forEach((r) => {
    const c = (porCat[r.categoria] ??= { nome: r.categoria, valor: 0, itens: 0 });
    c.valor += Number(r.subtotal);
    c.itens += 1;
  });
  const custo = (tipo) => Number(custos?.find((c) => c.tipo === tipo)?.valor_total ?? 0);

  return (
    <main>
      <VisaoGeral
        cats={Object.values(porCat).sort((a, b) => b.valor - a.valor)}
        casa={custo("Casa")} gasolina={custo("Gasolina")}
        pessoas={params?.pessoas ?? 10} dias={params?.dias ?? 3} />

      <section className="bg-mist">
        <div className="wrap py-14">
          <h2 className="h2 mb-7">De quinta a domingo</h2>
          <div className="grid gap-x-5 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
            {DIAS.map(([dia, titulo, notas, viagem]) => (
              <div key={dia} className={"flex flex-col gap-1.5 border-t-[6px] pt-4 " + (viagem ? "border-solid border-coral" : "border-dotted border-sea")}>
                <div className="font-semibold text-muted">{dia}</div>
                <h3 className="font-disp text-2xl font-bold leading-tight">{titulo}</h3>
                {notas.map((n) => <p key={n} className="text-muted">{n}</p>)}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand">
        <div className="wrap pb-[72px] pt-14">
          <h2 className="h2 mb-6">{nCarros(veic?.length ?? 0)} na estrada</h2>
          <div className="grid gap-8 md:grid-cols-[repeat(auto-fit,minmax(280px,1fr))]">
            {(veic ?? []).map((v) => {
              const ps = (pass ?? []).filter((p) => p.veiculo_id === v.id);
              const cg = cargaDe((carga ?? []).filter((c) => c.veiculo_id === v.id));
              return (
                <div key={v.id} className="flex flex-col justify-end gap-2">
                  <CarroDeLado nome={v.nome} className="mb-2" />
                  <h3 className="font-disp text-2xl font-bold">{v.nome}</h3>
                  <p>{ps.length ? lista(ps.map((p) => p.nome)) : "Passageiros a definir"}</p>
                  {cg.length > 0 && <p>Leva {lista(cg)}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
