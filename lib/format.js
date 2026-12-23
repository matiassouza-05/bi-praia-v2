export const brl = (n) =>
  "R$ " + Number(n ?? 0).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const brl0 = (n) => "R$ " + Math.round(Number(n ?? 0)).toLocaleString("pt-BR");
// centavos só quando existem
export const brlx = (n) => (Number.isInteger(Number(n ?? 0)) ? brl0(n) : brl(n));

export function fmtQtd(r) {
  const pacote = /^(\d+)kg$/.exec(r.unidade || "");
  if (pacote && +pacote[1] > 1) return `${Number(r.qtd_comprar)} de ${pacote[1]} kg`; // ex.: um pacote de arroz de 5 kg
  const u = (r.unidade || "").includes("kg") ? "kg" : "un";
  const q = Number(r.qtd_comprar);
  return (Number.isInteger(q) ? q : q.toLocaleString("pt-BR")) + " " + u;
}

export const lista = (xs) => new Intl.ListFormat("pt-BR").format(xs);

const NUM = ["Nenhum", "Um", "Dois", "Três", "Quatro", "Cinco"];
export const nCarros = (n) => `${NUM[n] ?? n} ${n === 1 ? "carro" : "carros"}`;
