import { supabase } from "../../lib/supabase";
import InsumosView from "../../components/InsumosView";

export const revalidate = 0;

export default async function Page() {
  const { data } = await supabase.from("compras").select("item,categoria,unidade,preco_unit").order("ordem");
  return (
    <>
      <h1 className="font-disp text-2xl font-bold mb-1">Catálogo de preços</h1>
      <p className="text-muted mb-4">A lista-mestre. Pesquise um item; o preço vem do Supabase.</p>
      <InsumosView rows={data || []} />
    </>
  );
}
