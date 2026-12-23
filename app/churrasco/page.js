import { supabase } from "../../lib/supabase";
import ChurrascoView from "../../components/ChurrascoView";
import { Topo } from "../../components/Praia";

export const revalidate = 0;

export default async function Page() {
  const [{ data: cuts }, { data: carne }, { data: params }] = await Promise.all([
    supabase.from("cortes_carne").select("*").order("ordem"),
    supabase.from("compras").select("preco_unit").eq("item", "Carne (churrasco)").maybeSingle(),
    supabase.from("parametros").select("*").maybeSingle(),
  ]);
  return (
    <main>
      <Topo cena="churrasco" titulo="Quanta carne levar">
        Escolha os gramas por pessoa e veja o peso e o custo na hora.
      </Topo>
      <ChurrascoView cuts={cuts || []} precoCarne={Number(carne?.preco_unit ?? 60)} pessoas={params?.pessoas ?? 11} churrascos={params?.churrascos ?? 2} />
    </main>
  );
}
