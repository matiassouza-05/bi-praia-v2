// Cor e comprimento do desenho de cada carro
const CARROS = {
  "New Fiesta": { cor: "#0a6c78", vidro: "#04343b", L: 246 },
  Up: { cor: "#ffffff", vidro: "#17343a", L: 216 },
  Sandero: { cor: "#f0563d", vidro: "#7a2417", L: 236 },
};
export const desenhoDe = (nome) => CARROS[nome] ?? { cor: "#ffc83d", vidro: "#17343a", L: 230 };

// O que o carro leva, em texto; "outros" fica por último
export const cargaDe = (carga) =>
  carga.map((c) => (c.categoria === "Outros" ? "outros itens" : c.categoria.toLowerCase()))
    .sort((a, b) => (a === "outros itens") - (b === "outros itens"));
