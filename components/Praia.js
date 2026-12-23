// Desenhos da praia vista de cima. Tudo parte da mesma ideia: luz vindo do alto à esquerda, sombra para baixo à direita.
const S = "#b98f55";

export function GuardaSol({ x = 0, y = 0, r = 60, cor = "#f0563d" }) {
  const meio = r / 2, fatia = (2 * Math.PI * meio) / 8;
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={r * 0.35} cy={r * 0.45} rx={r} ry={r * 0.96} fill={S} opacity=".45" />
      <circle r={r} fill="#fff" />
      <circle r={meio} fill="none" stroke={cor} strokeWidth={r} strokeDasharray={`${fatia.toFixed(3)} ${fatia.toFixed(3)}`} />
      <circle r={Math.max(3, r * 0.08)} fill="#0e2f36" />
    </g>
  );
}

export function Canga({ x = 0, y = 0, giro = 0, cor = "#f0563d", faixa = "#ffd9cf", escala = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${giro}) scale(${escala})`}>
      <rect x="6" y="8" width="44" height="88" rx="4" fill={S} opacity=".4" />
      <rect width="44" height="88" rx="4" fill={cor} />
      <rect y="14" width="44" height="7" fill={faixa} />
      <rect y="67" width="44" height="7" fill={faixa} />
    </g>
  );
}

function Prancha({ x, y, giro }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${giro})`}>
      <ellipse cx="9" cy="12" rx="15" ry="54" fill="#054650" opacity=".45" />
      <ellipse rx="15" ry="54" fill="#fff" />
      <rect x="-2" y="-50" width="4" height="100" fill="#f0563d" />
    </g>
  );
}

function Mar({ id }) {
  return (
    <>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2=".35">
          <stop offset="0" stopColor="#075864" /><stop offset=".55" stopColor="#0a6c78" /><stop offset="1" stopColor="#138b90" />
        </linearGradient>
      </defs>
      <rect width="1440" height="560" fill="#f3d9a4" />
      <path d="M0 0H1130C1090 90 1150 150 1080 240C1020 320 1060 400 980 470C950 500 940 530 930 560H0Z" fill="#e2bf82" />
      <path className="mare" d="M0 0H1096C1056 90 1116 150 1046 240C986 320 1026 400 946 470C916 500 906 530 896 560H0Z" fill="#fff" />
      <path d="M0 0H1076C1034 92 1092 150 1024 238C962 318 1002 398 922 468C892 500 882 530 872 560H0Z" fill="#7fd6cb" />
      <path d="M0 0H1000C960 90 1012 160 940 240C880 312 916 392 836 466C806 498 800 530 790 560H0Z" fill="#35aea9" />
      <path d="M0 0H900C864 96 906 164 830 244C772 312 800 396 716 470C690 500 680 530 672 560H0Z" fill={`url(#${id})`} />
      <g fill="none" stroke="#fff" strokeLinecap="round" strokeWidth="5" opacity=".75">
        <path d="M960 60C940 110 966 150 930 196" /><path d="M884 300C868 336 878 370 846 408" />
      </g>
    </>
  );
}

function MarCelular({ h, children }) {
  return (
    <svg viewBox={`0 0 390 ${h}`} preserveAspectRatio="xMidYMax slice" aria-hidden="true" className="absolute inset-x-0 bottom-0 w-full md:hidden" style={{ height: h }}>
      <path d={`M0 24C70 6 120 44 200 30C280 16 320 48 390 26V${h}H0Z`} fill="#35aea9" />
      <path d={`M0 48C70 30 130 68 210 52C290 36 330 70 390 50V${h}H0Z`} fill="#7fd6cb" />
      <path className="mare-y" d={`M0 72C70 54 130 92 210 76C290 60 330 94 390 74V${h + 8}H0Z`} fill="#fff" />
      <path d={`M0 82C70 64 130 102 210 86C290 70 330 104 390 84V${h}H0Z`} fill="#e2bf82" />
      <path d={`M0 94C70 76 130 114 210 98C290 82 330 116 390 96V${h}H0Z`} fill="#f3d9a4" />
      {children}
    </svg>
  );
}

const DESK = "absolute inset-y-0 left-0 hidden h-full w-full overflow-visible md:left-[160px] md:block lg:left-[90px] xl:left-0";

export function CenaPraia() {
  return (
    <>
      <svg viewBox="0 0 1440 560" preserveAspectRatio="xMaxYMid slice" aria-hidden="true" className={DESK}>
        <Mar id="mar-home" />
        <Prancha x={800} y={170} giro={24} />
        <Canga x={1168} y={60} giro={12} /><Canga x={1238} y={72} giro={12} cor="#0a6c78" faixa="#7fd6cb" />
        <GuardaSol x={1330} y={96} r={64} />
        <Canga x={1102} y={318} giro={-18} cor="#fff" faixa="#f0563d" />
        <GuardaSol x={1236} y={300} r={74} cor="#0a6c78" />
        <Canga x={1346} y={268} giro={-8} cor="#ffc83d" faixa="#fff" />
        <GuardaSol x={1080} y={490} r={52} cor="#ffc83d" />
        <GuardaSol x={1376} y={474} r={66} />
        <Canga x={1200} y={436} giro={30} faixa="#fff" />
      </svg>
      <MarCelular h={250}>
        <GuardaSol x={74} y={176} r={42} />
        <Canga x={146} y={138} giro={12} escala={0.75} cor="#0a6c78" faixa="#7fd6cb" />
        <Canga x={194} y={147} giro={12} escala={0.75} />
        <GuardaSol x={312} y={182} r={46} cor="#0a6c78" />
      </MarCelular>
    </>
  );
}

// ---- objetos de cada tela, desenhados em volta de 0,0 (uns 240 x 200)

function Limao({ x, y, r = 24, cor = "#8fbf3f", polpa = "#dceda0" }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill={cor} /><circle r={r * 0.84} fill="#f8fbe8" />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <path key={a} transform={`rotate(${a})`} d={`M0 ${-r * 0.1}L${r * 0.32} ${-r * 0.66}Q0 ${-r * 0.86} ${-r * 0.32} ${-r * 0.66}Z`} fill={polpa} />
      ))}
    </g>
  );
}

function Piquenique() {
  return (
    <g transform="rotate(-8)">
      <rect x="-108" y="-78" width="232" height="172" rx="6" fill={S} opacity=".45" />
      <rect x="-120" y="-90" width="232" height="172" rx="6" fill="#fff" />
      {[0, 1, 2, 3].map((i) => <rect key={"v" + i} x={-120 + i * 58} y="-90" width="29" height="172" fill="#f0563d" opacity=".55" />)}
      {[0, 1, 2].map((i) => <rect key={"h" + i} x="-120" y={-90 + i * 58} width="232" height="29" fill="#f0563d" opacity=".55" />)}
      <ellipse cx="-42" cy="8" rx="50" ry="46" fill="#0e2f36" opacity=".18" /><circle cx="-48" cy="0" r="46" fill="#fff" /><circle cx="-48" cy="0" r="34" fill="#d9f1ec" />
      <Limao x={-62} y={-6} r={19} polpa="#cfe58a" /><Limao x={-32} y={8} r={17} cor="#f2a51f" polpa="#ffc83d" />
      <rect x="36" y="-46" width="52" height="96" rx="26" fill="#0e2f36" opacity=".18" /><rect x="28" y="-54" width="52" height="96" rx="26" fill="#d9964a" />
      {[-30, -8, 14].map((y) => <path key={y} d={`M40 ${y}q14 -10 28 0`} fill="none" stroke="#f6cf8e" strokeWidth="6" strokeLinecap="round" />)}
    </g>
  );
}

function Churrasqueira() {
  return (
    <g>
      <circle cx="16" cy="20" r="92" fill={S} opacity=".5" />
      <circle r="92" fill="#0e2f36" /><circle r="80" fill="#c43c26" />
      {[[-34, 20], [22, -40], [38, 30], [-10, 54]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="16" fill="#ff8a4c" />)}
      {[-60, -45, -30, -15, 0, 15, 30, 45, 60].map((x) => { const h = Math.sqrt(80 * 80 - x * x); return <path key={x} d={`M${x} ${-h}V${h}`} stroke="#c9d3d5" strokeWidth="4" />; })}
      <path d="M-52 -34q26 -26 52 -4q14 18 -8 32q-34 14 -46 -4q-8 -12 2 -24Z" fill="#7a3322" /><path d="M-44 -28q20 -16 36 -2" fill="none" stroke="#e9b9a0" strokeWidth="6" strokeLinecap="round" />
      <rect x="10" y="-14" width="58" height="18" rx="9" fill="#b5482e" transform="rotate(14)" /><rect x="6" y="14" width="58" height="18" rx="9" fill="#b5482e" transform="rotate(14)" />
      <path d="M-42 26q22 -14 38 4q6 18 -14 22q-26 2 -24 -26Z" fill="#d98b3f" />
    </g>
  );
}

function Estrada() {
  return (
    <g>
      <path d="M-110 200C-110 60 -80 -10 0 -10S70 -120 260 -120" fill="none" stroke={S} strokeWidth="62" opacity=".35" transform="translate(5 7)" />
      <path d="M-110 200C-110 60 -80 -10 0 -10S70 -120 260 -120" fill="none" stroke="#31525a" strokeWidth="58" />
      <path d="M-110 200C-110 60 -80 -10 0 -10S70 -120 260 -120" fill="none" stroke="#ffc83d" strokeWidth="4" strokeDasharray="18 14" />
      <g transform="translate(-85 42) rotate(-63) scale(.34) translate(-118 -50)"><CarroCorpo cor="#f0563d" vidro="#7a2417" L={236} /></g>
    </g>
  );
}

function Caixote() {
  const cx = [[-62, -34, "l"], [-10, -36, "t"], [42, -34, "l"], [-62, 18, "t"], [-10, 18, "l"], [42, 18, "t"]];
  return (
    <g transform="rotate(6)">
      <rect x="-94" y="-62" width="200" height="140" rx="8" fill={S} opacity=".5" />
      <rect x="-106" y="-76" width="200" height="140" rx="8" fill="#a8743a" /><rect x="-94" y="-64" width="176" height="116" rx="4" fill="#5e3d1c" />
      {cx.map(([x, y, t]) => t === "l"
        ? <g key={x + "," + y} transform={`translate(${x} ${y})`}><circle r="24" fill="#8fbf3f" /><circle cx="-8" cy="-8" r="6" fill="#c5e07f" /></g>
        : <g key={x + "," + y} transform={`translate(${x} ${y})`}><circle r="25" fill="#f0563d" /><path d="M0 0L-10 -8M0 0L11 -6M0 0L-7 10M0 0L8 9" stroke="#4e7a2a" strokeWidth="5" strokeLinecap="round" /></g>)}
    </g>
  );
}

function Chapeu() {
  return (
    <g>
      <ellipse cx="-22" cy="22" rx="84" ry="80" fill={S} opacity=".45" />
      <circle cx="-40" r="84" fill="#ffe7a6" /><circle cx="-40" r="66" fill="none" stroke="#e8bf62" strokeWidth="3" /><circle cx="-40" r="75" fill="none" stroke="#e8bf62" strokeWidth="3" />
      <circle cx="-40" r="46" fill="#f0563d" /><circle cx="-40" r="38" fill="#ffd97a" /><circle cx="-48" cy="-8" r="20" fill="#ffe7a6" />
      <g transform="translate(62 44) rotate(-18)">
        <rect x="6" y="9" width="92" height="32" rx="14" fill={S} opacity=".4" />
        <rect width="42" height="32" rx="14" fill="#0e2f36" /><rect x="50" width="42" height="32" rx="14" fill="#0e2f36" /><path d="M40 10h12" stroke="#0e2f36" strokeWidth="6" /><path d="M10 10l10 -2" stroke="#7fd6cb" strokeWidth="4" strokeLinecap="round" /><path d="M60 10l10 -2" stroke="#7fd6cb" strokeWidth="4" strokeLinecap="round" />
      </g>
    </g>
  );
}

function Estacionados() {
  return (
    <g>
      <g transform="translate(-120 -92) scale(.86)"><CarroCorpo cor="#f0563d" vidro="#7a2417" L={236} /></g>
      <g transform="translate(-70 12) scale(.86)"><CarroCorpo cor="#0a6c78" vidro="#04343b" L={246} /></g>
    </g>
  );
}

const OBJETOS = { compras: Piquenique, churrasco: Churrasqueira, roteiro: Estrada, insumos: Caixote, tempo: Chapeu, carros: Estacionados };

// Topo das telas internas: título no mar, o objeto da tela na areia
export function Topo({ cena, titulo, children }) {
  const Obj = OBJETOS[cena];
  return (
    <div className="relative overflow-hidden bg-sea text-white">
      <svg viewBox="0 150 1440 300" preserveAspectRatio="xMaxYMid slice" aria-hidden="true" className={DESK}>
        <Mar id={"mar-" + cena} />
        <g transform="translate(1262 312)"><Obj /></g>
      </svg>
      <MarCelular h={190}><g transform="translate(300 136) scale(.44)"><Obj /></g><GuardaSol x={62} y={146} r={26} cor="#0a6c78" /></MarCelular>
      <div className="wrap relative pb-[206px] pt-[148px] md:min-h-[300px] md:pb-12 md:pt-[124px]">
        <h1 className="max-w-[600px] font-disp text-[40px] font-extrabold leading-[1.05] md:max-w-[390px] lg:max-w-[600px] lg:text-[44px] xl:text-[52px]">{titulo}</h1>
        <p className="mt-3 max-w-[440px] text-lg md:max-w-[340px] lg:max-w-[440px]">{children}</p>
      </div>
    </div>
  );
}

// Carro visto de cima, frente para a direita
export function CarroCorpo({ cor, vidro, L, children }) {
  return (
    <>
      <rect x="10" y="14" width={L - 14} height="86" rx="28" fill={S} opacity=".4" />
      <g fill="#17343a">{[3, 87].flatMap((y) => [38, L - 74].map((x) => <rect key={x + "-" + y} x={x} y={y} width="32" height="10" rx="4" />))}</g>
      <rect x="4" y="8" width={L - 12} height="84" rx="28" fill={cor} />
      <path d={`M${L - 86} 20Q${L - 58} 50 ${L - 86} 80L${L - 104} 74Q${L - 92} 50 ${L - 104} 26Z`} fill={vidro} />
      <path d="M34 24Q22 50 34 76L48 72Q42 50 48 28Z" fill={vidro} />
      {children || <rect x="58" y="24" width={L - 172} height="52" rx="10" fill="#fff" opacity=".22" />}
      <rect x={L - 22} y="20" width="9" height="16" rx="4" fill="#fff3c4" /><rect x={L - 22} y="64" width="9" height="16" rx="4" fill="#fff3c4" />
    </>
  );
}
