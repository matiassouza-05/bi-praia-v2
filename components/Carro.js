import { CarroCorpo } from "./Praia";
import { desenhoDe } from "../lib/carros";

// Bancos vistos de cima: frente à direita, dois na frente e três atrás
const lugaresDe = (L) => {
  const tras = Math.max(L - 164, 64);
  return [[L - 124, 34], [L - 124, 66], [tras, 26], [tras, 50], [tras, 74]];
};

export default function Carro({ nome, passageiros, className = "" }) {
  const { cor, vidro, L } = desenhoDe(nome);
  return (
    <svg viewBox={`0 0 ${L} 104`} aria-hidden="true" className={"block h-auto w-full " + className} style={{ maxWidth: L * 1.6 }}>
      <CarroCorpo cor={cor} vidro={vidro} L={L}>
        {passageiros && lugaresDe(L).map(([x, y], i) => {
          const p = passageiros[i];
          return (
            <g key={i}>
              <circle cx={x} cy={y} r="11" fill={p ? "#ffc83d" : "none"} stroke={p ? "#0e2f36" : vidro} strokeWidth="1.5" strokeDasharray={p ? undefined : "3 3"} />
              {p && <text x={x} y={y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="#0e2f36">{p.nome[0]}</text>}
            </g>
          );
        })}
      </CarroCorpo>
    </svg>
  );
}
