import { supabase } from "../../lib/supabase";
import { fmtQtd } from "../../lib/format";
import ComprasView from "../../components/ComprasView";

export const revalidate = 0;

export default async function Page() {
  const { data } = await supabase.from("compras").select("*").order("ordem");
  const byCat = {};
  (data || []).forEach((r) => { (byCat[r.categoria] = byCat[r.categoria] || []).push(r); });
  const cats = Object.entries(byCat).map(([name, rows]) => ({
    name,
    total: rows.reduce((s, r) => s + Number(r.subtotal), 0),
    items: rows.map((r) => ({ item: r.item, qtd: fmtQtd(r), subtotal: Number(r.subtotal) })),
  })).sort((a, b) => b.total - a.total);

  return (
    <>
      <h1 className="font-disp text-2xl font-bold mb-1">Lista por categoria</h1>
      <p className="text-muted mb-4">Toque numa categoria pra ver os produtos e quantas unidades comprar.</p>
      <ComprasView cats={cats} />
    </>
  );
}
