import { supabase } from "../../lib/supabase";
import ChurrascoView from "../../components/ChurrascoView";

export const revalidate = 0;

export default async function Page() {
  const [{ data: cuts }, { data: carne }, { data: params }] = await Promise.all([
    supabase.from("cortes_carne").select("*").order("ordem"),
    supabase.from("compras").select("preco_unit").eq("item", "Carne (churrasco)").maybeSingle(),
    supabase.from("parametros").select("*").maybeSingle(),
  ]);
  return (
    <>
      <h1 className="font-disp text-2xl font-bold mb-1">Carne &amp; cortes</h1>
      <p className="text-muted mb-4">Simule o quanto de carne por pessoa e veja kg e custo na hora.</p>
      <ChurrascoView cuts={cuts || []} precoCarne={Number(carne?.preco_unit ?? 60)} pessoas={params?.pessoas ?? 11} churrascos={params?.churrascos ?? 2} />
    </>
  );
}
