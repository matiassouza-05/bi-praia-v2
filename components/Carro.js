// Up e New Fiesta desenhados em centímetros reais, com a frente à direita.
// Up: 360 x 164, 150 de altura. New Fiesta: 397 x 172, 146 de altura.
const TINTA = "#17343a", SOMBRA = "#b98f55", LUZ = "#fff3c4", LANTERNA = "#d63a24";

function Roda({ x, y, r, raios }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill="#0e2f36" /><circle r={r * 0.66} fill="#dfe7e8" /><circle r={r * 0.56} fill="#5d757a" />
      {Array.from({ length: raios }, (_, i) => (
        <path key={i} transform={`rotate(${(360 / raios) * i})`} d={`M-3.4 0L-2.4 ${-r * 0.6}H2.4L3.4 0Z`} fill="#dfe7e8" />
      ))}
      <circle r={r * 0.16} fill="#dfe7e8" />
    </g>
  );
}

const MODELOS = {
  Up: {
    L: 360, W: 164, H: 150, cor: "#ffffff", baixo: "#d5e0e1", risco: "#9fb3b6",
    lado: ({ cor, baixo, risco }) => (
      <>
        {/* carroceria: traseira reta, teto longo e capô curto */}
        <path d="M6 116Q3 96 7 74L17 28Q21 9 40 6Q120 -3 186 5Q208 8 221 19L272 58Q318 62 341 74Q354 82 356 100L357 122Q356 131 346 131H14Q6 130 6 116Z" fill={cor} />
        <path d="M6 108H357L357 122Q356 131 346 131H14Q6 130 6 116Z" fill={baixo} />
        {/* tampa traseira toda em vidro preto, marca do Up */}
        <path d="M7 74L17 28Q20 14 30 10L38 12L23 74Z" fill={TINTA} />
        <path d="M5 78H20L19 100H5Q4 88 5 78Z" fill={LANTERNA} />
        {/* janelas: a de trás sobe no fim */}
        <path d="M49 40Q53 18 66 16L124 13V58H72Q58 56 49 40Z" fill={TINTA} />
        <path d="M132 13L184 15Q200 17 211 26L252 58H132Z" fill={TINTA} />
        <path d="M146 58L172 15L184 15L160 58Z" fill="#fff" opacity=".16" />
        <g fill="none" stroke={risco} strokeWidth="2"><path d="M128 14V122M250 62Q256 92 250 122M66 60Q70 84 90 98" /><path d="M24 74Q140 66 300 72" /></g>
        <g fill={risco}><rect x="98" y="72" width="20" height="5" rx="2.5" /><rect x="222" y="72" width="20" height="5" rx="2.5" /></g>
        <path d="M241 50Q258 46 262 56Q262 65 246 64Z" fill={cor} stroke={risco} strokeWidth="2" />
        {/* farol grande e arredondado, "sorriso" preto no para-choque */}
        <path d="M322 74Q344 74 353 92Q352 101 340 99Q324 95 322 74Z" fill={LUZ} stroke={risco} strokeWidth="2" />
        <path d="M330 110H357V121Q344 124 330 110Z" fill={TINTA} />
        <path d="M24 131A36 36 0 0 1 96 131ZM266 131A36 36 0 0 1 338 131Z" fill="#0b252b" />
        <Roda x={60} y={121} r={29} raios={4} /><Roda x={302} y={121} r={29} raios={4} />
      </>
    ),
    cima: ({ cor, baixo, risco }) => (
      <>
        <path d="M22 5H296Q340 7 352 32Q360 54 360 82T352 132Q340 157 296 159H22Q5 157 3 138Q0 110 0 82T3 26Q5 7 22 5Z" fill={cor} />
        <path d="M4 24Q14 18 26 18V146Q14 146 4 140Q1 110 1 82T4 24Z" fill={TINTA} />
        <path d="M10 6H30V16L6 20Q6 8 10 6ZM10 158H30V148L6 144Q6 156 10 158Z" fill={LANTERNA} />
        {/* capô curto e quase quadrado */}
        <path d="M288 24Q322 26 340 40M288 140Q322 138 340 124" fill="none" stroke={risco} strokeWidth="2" />
        <path d="M208 22Q240 14 274 15Q290 48 290 82T274 149Q240 150 208 142Q216 112 216 82T208 22Z" fill={TINTA} />
        <path d="M50 11L190 11L206 17L196 21H52ZM50 153L190 153L206 147L196 143H52Z" fill={TINTA} />
        <path d="M32 22H202Q210 52 210 82T202 142H32Q28 112 28 82T32 22Z" fill={baixo} />
        <path d="M322 12Q346 16 353 38L340 42Q334 24 318 20ZM322 152Q346 148 353 126L340 122Q334 140 318 144Z" fill={LUZ} stroke={risco} strokeWidth="1.5" />
        <circle cx="352" cy="82" r="6" fill={risco} />
      </>
    ),
    frente: 178, tras: 82, espelho: 250,
  },
  "New Fiesta": {
    L: 397, W: 172, H: 146, cor: "#0a6c78", baixo: "#075864", risco: "#04343b",
    lado: ({ cor, baixo, risco }) => (
      <>
        {/* carroceria em cunha: para-brisa bem deitado e cintura que sobe para trás */}
        <path d="M4 108Q3 88 11 70Q18 56 34 36L42 16Q36 12 28 12Q34 6 52 6Q130 -4 190 4Q214 8 236 20L302 57Q350 62 376 78Q392 89 394 106L395 118Q393 127 382 127H14Q5 126 4 108Z" fill={cor} />
        <path d="M4 104H394L395 118Q393 127 382 127H14Q5 126 4 104Z" fill={baixo} />
        {/* lanterna alta na coluna */}
        <path d="M14 66Q20 54 34 40L42 44Q36 62 34 76L13 82Q11 74 14 66Z" fill={LANTERNA} />
        {/* janelas afinando para trás */}
        <path d="M60 36Q68 18 92 14L140 11V48L74 43Q62 42 60 36Z" fill={TINTA} />
        <path d="M148 11L186 13Q210 16 228 27L278 58L148 49Z" fill={TINTA} />
        <path d="M166 50L190 14L202 16L180 52Z" fill="#fff" opacity=".16" />
        <g fill="none" stroke={risco} strokeWidth="2"><path d="M144 12V120M266 62Q276 92 268 120M80 46Q80 74 100 92" /><path d="M36 58Q170 62 330 80" /><path d="M108 106Q190 100 272 110" /></g>
        <g fill={risco}><rect x="108" y="66" width="22" height="5" rx="2.5" /><rect x="234" y="73" width="22" height="5" rx="2.5" /></g>
        <path d="M262 50Q282 48 284 58Q282 67 266 65Z" fill={cor} stroke={risco} strokeWidth="2" />
        {/* farol esticado e grade hexagonal baixa */}
        <path d="M330 68Q366 70 386 92Q384 98 372 95Q346 88 330 68Z" fill={LUZ} stroke={risco} strokeWidth="2" />
        <path d="M384 96L394 100L395 116L380 114Z" fill={TINTA} />
        <path d="M28 127A37 37 0 0 1 102 127ZM277 127A37 37 0 0 1 351 127Z" fill="#04232a" />
        <Roda x={65} y={116} r={30} raios={5} /><Roda x={314} y={116} r={30} raios={5} />
      </>
    ),
    cima: ({ cor, baixo, risco }) => (
      <>
        <path d="M26 8Q90 3 150 4H300Q352 8 378 40Q397 62 397 86T378 132Q352 164 300 168H150Q90 169 26 164Q8 160 4 134Q0 110 0 86T4 38Q8 12 26 8Z" fill={cor} />
        <path d="M14 34Q26 24 48 26Q42 56 42 86T48 146Q26 148 14 138Q9 112 9 86T14 34Z" fill={TINTA} />
        <path d="M8 26Q14 10 34 9L50 14L24 26Q14 30 6 40ZM8 146Q14 162 34 163L50 158L24 146Q14 142 6 132Z" fill={LANTERNA} />
        {/* capô longo, com vincos fechando no bico */}
        <path d="M312 34Q352 42 382 70M312 138Q352 130 382 102" fill="none" stroke={risco} strokeWidth="2.5" />
        <path d="M224 26Q262 14 296 18Q314 52 314 86T296 154Q262 158 224 146Q232 116 232 86T224 26Z" fill={TINTA} />
        <path d="M72 14L206 10L226 18L212 23L78 23ZM72 158L206 162L226 154L212 149L78 149Z" fill={TINTA} />
        <path d="M54 25H218Q226 56 226 86T218 147H54Q48 116 48 86T54 25Z" fill={baixo} />
        <path d="M326 17Q362 26 382 52L374 56Q350 36 322 30ZM326 155Q362 146 382 120L374 116Q350 136 322 142Z" fill={LUZ} stroke={risco} strokeWidth="1.5" />
        <ellipse cx="390" cy="86" rx="4" ry="8" fill={LUZ} />
      </>
    ),
    frente: 194, tras: 100, espelho: 270,
  },
};

const generico = { ...MODELOS["New Fiesta"], cor: "#f0563d", baixo: "#c43c26", risco: "#7a2417" };
export const modeloDe = (nome) => MODELOS[nome] ?? generico;

export function CarroDeLado({ nome, className = "" }) {
  const m = modeloDe(nome);
  return (
    <svg viewBox={`-6 -6 ${m.L + 12} ${m.H + 14}`} aria-hidden="true" className={"block h-auto w-full " + className} style={{ maxWidth: m.L }}>
      <ellipse cx={m.L / 2} cy={m.H} rx={m.L / 2} ry="7" fill={SOMBRA} opacity=".6" />
      {m.lado(m)}
    </svg>
  );
}

// Grupo solto, para entrar em outra cena
export function CarroCima({ nome, children }) {
  const m = modeloDe(nome);
  const e = m.espelho;
  return (
    <>
      <rect x="12" y="14" width={m.L - 8} height={m.W - 4} rx="34" fill={SOMBRA} opacity=".45" />
      {[[`M${e} 6L${e - 14} -9Q${e - 20} -13 ${e - 24} -7L${e - 16} 7Z`], [`M${e} ${m.W - 6}L${e - 14} ${m.W + 9}Q${e - 20} ${m.W + 13} ${e - 24} ${m.W + 7}L${e - 16} ${m.W - 7}Z`]].map(([d]) => (
        <path key={d} d={d} fill={m.cor} stroke={m.risco} strokeWidth="1.5" />
      ))}
      {m.cima(m)}
      {children}
    </>
  );
}

// Bancos: dois na frente e três atrás
export function CarroBancos({ nome, passageiros, className = "" }) {
  const m = modeloDe(nome), c = m.W / 2;
  const bancos = [[m.frente, c - 30], [m.frente, c + 30], [m.tras, c - 42], [m.tras, c], [m.tras, c + 42]];
  return (
    <svg viewBox={`-4 -16 ${m.L + 14} ${m.W + 32}`} aria-hidden="true" className={"block h-auto w-full " + className} style={{ maxWidth: m.L }}>
      <CarroCima nome={nome}>
        {bancos.map(([x, y], i) => {
          const p = passageiros[i];
          return (
            <g key={i}>
              <circle cx={x} cy={y} r="19" fill={p ? "#ffc83d" : "none"} stroke={p ? "#0e2f36" : m.risco} strokeWidth="2.5" strokeDasharray={p ? undefined : "5 5"} />
              {p && <text x={x} y={y + 6.5} textAnchor="middle" fontSize="18" fontWeight="700" fill="#0e2f36">{p.nome[0]}</text>}
            </g>
          );
        })}
      </CarroCima>
    </svg>
  );
}
