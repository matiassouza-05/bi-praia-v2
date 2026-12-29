// O que o carro leva, em texto; "outros" fica por último
export const cargaDe = (carga) =>
  carga.map((c) => (c.categoria === "Outros" ? "outros itens" : c.categoria.toLowerCase()))
    .sort((a, b) => (a === "outros itens") - (b === "outros itens"));
