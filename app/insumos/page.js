import { supabase } from "../../lib/supabase";
import InsumosView from "../../components/InsumosView";
import { Topo } from "../../components/Praia";

export const revalidate = 0;

export default async function Page() {
  const { data } = await supabase.from("compras").select("id,item,categoria,unidade,preco_unit").order("ordem");
  return (
    <main>
      <Topo cena="insumos" titulo="Preço de cada item">
        Procure um item ou filtre por categoria.
      </Topo>
      <div className="wrap py-12"><InsumosView rows={data || []} /></div>
    </main>
  );
}
