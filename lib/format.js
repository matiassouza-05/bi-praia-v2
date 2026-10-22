export const brl = (n) =>
  "R$ " + Number(n ?? 0).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const brl0 = (n) => "R$ " + Math.round(Number(n ?? 0)).toLocaleString("pt-BR");
export const CAT_COLORS = { "Café": "#f0a019", "Janta": "#0fb5a6", "Churrasco": "#ec7a1c", "Bebidas": "#2f8fd6", "Outros": "#8b5cf6" };
export function fmtQtd(r) {
  const u = (r.unidade || "").includes("kg") ? "kg" : "un";
  const q = Number(r.qtd_comprar);
  return (Number.isInteger(q) ? q : q.toLocaleString("pt-BR")) + " " + u;
}
