import { supabase } from "../../lib/supabase";
import { brl, fmtQtd } from "../../lib/format";
import ComprasView from "../../components/ComprasView";
import { Topo } from "../../components/Praia";

export const revalidate = 0;

export default async function Page() {
  const { data } = await supabase.from("compras").select("*").order("ordem");
  const byCat = {};
  (data || []).forEach((r) => { (byCat[r.categoria] = byCat[r.categoria] || []).push(r); });
  const cats = Object.entries(byCat).map(([name, rows]) => ({
    name,
    total: rows.reduce((s, r) => s + Number(r.subtotal), 0),
    items: rows.map((r) => ({ id: r.id, item: r.item, qtd: fmtQtd(r), subtotal: Number(r.subtotal) })),
  })).sort((a, b) => b.total - a.total);
  const total = cats.reduce((s, c) => s + c.total, 0);

  return (
    <main>
      <Topo cena="compras" titulo="Lista de compras">
        São {data?.length ?? 0} itens, {brl(total)} no total. Toque numa categoria para ver o que comprar.
      </Topo>
      <div className="wrap py-12"><ComprasView cats={cats} /></div>
    </main>
  );
}
