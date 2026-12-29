"use client";
import { useState } from "react";
import { Sun, CloudSun, CloudFog, CloudRain, CloudLightning } from "@phosphor-icons/react";

function desc(c) {
  if (c === 0) return ["Céu limpo", Sun];
  if (c <= 3) return ["Sol com nuvens", CloudSun];
  if (c <= 48) return ["Névoa", CloudFog];
  if (c <= 67) return ["Chuva", CloudRain];
  if (c <= 82) return ["Pancadas de chuva", CloudRain];
  return ["Tempestade", CloudLightning];
}

// Curva da temperatura, com a chance de chuva escrita embaixo de cada hora
function Curva({ hours }) {
  if (!hours || hours.length < 2) return null;
  const ts = hours.map((h) => h.t);
  const mn = Math.min(...ts), mx = Math.max(...ts), n = hours.length;
  const x = (i) => ((i + 0.5) / n) * 100;
  const y = (t) => 78 - ((t - mn) / (mx - mn || 1)) * 46;
  const pts = hours.map((h, i) => `${x(i)},${y(h.t)}`);
  return (
    <div>
      <div className="relative h-[180px]">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 h-full w-full">
          <polygon points={`${x(0)},100 ${pts.join(" ")} ${x(n - 1)},100`} fill="#7fd6cb" opacity=".45" />
          <polyline points={pts.join(" ")} fill="none" stroke="#0a6c78" strokeWidth="3" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        </svg>
        {hours.map((h, i) => (
          <div key={h.h} className="absolute -translate-x-1/2" style={{ left: x(i) + "%", top: y(h.t) + "%" }}>
            <span className="absolute -left-1.5 -top-1.5 h-3 w-3 rounded-full border-2 border-white bg-sea" />
            <span className="num absolute -top-9 left-0 -translate-x-1/2 text-lg">{h.t}°</span>
          </div>
        ))}
      </div>
      <div className="mt-2 grid text-center" style={{ gridTemplateColumns: `repeat(${n},1fr)` }}>
        {hours.map((h) => <div key={h.h}><div className="font-semibold">{h.h}</div><div className="text-sm text-muted">{h.r}%</div></div>)}
      </div>
      <p className="mt-2 text-sm text-muted">Abaixo de cada hora, a chance de chuva.</p>
    </div>
  );
}

export default function TempoView({ days }) {
  const [i, setI] = useState(0);
  if (!days || days.length === 0)
    return <p className="wrap py-14 text-lg">Não deu para carregar a previsão agora. Recarregue a página em alguns minutos.</p>;
  const d = days[i];
  const [texto, Icone] = desc(d.code);
  const dados = [
    ["Mínima e máxima", `${d.tmin}° e ${d.tmax}°`],
    ["Chuva", `${d.rain}%, ${Number(d.precip).toLocaleString("pt-BR")} mm`],
    ["Vento", `${d.wind} km/h`],
    ["Índice UV", d.uv],
  ];
  return (
    <section className="wrap py-12">
      <div role="group" aria-label="Dia" className="grid grid-cols-4 gap-2 sm:grid-cols-7">
        {days.map((x, k) => {
          const Ic = desc(x.code)[1];
          return (
            <button key={x.date} type="button" aria-pressed={k === i} onClick={() => setI(k)}
              className={"flex flex-col items-center gap-1 rounded-[14px] px-1 py-3 " + (k === i ? "bg-ink text-white" : "bg-mist hover:bg-foam")}>
              <span className="font-semibold">{x.label} {x.date.slice(8, 10)}</span>
              <Ic size={28} weight="fill" aria-hidden="true" />
              <span className="num text-lg">{x.tmax}°</span>
            </button>
          );
        })}
      </div>
      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
        <div>
          <div className="flex items-center gap-5">
            <Icone size={84} weight="fill" aria-hidden="true" className="text-sea" />
            <div>
              <div className="num text-[64px] leading-none">{d.tmax}°</div>
              <div className="text-lg font-semibold">{texto}</div>
            </div>
          </div>
          <dl className="mt-7 grid grid-cols-2 gap-5">
            {dados.map(([k, v]) => <div key={k}><dt className="text-muted">{k}</dt><dd className="num text-[22px]">{v}</dd></div>)}
          </dl>
        </div>
        <div>
          <h2 className="h2 mb-3">Ao longo do dia</h2>
          <Curva hours={d.hours} />
        </div>
      </div>
      <p className="mt-8 text-sm text-muted">Fonte: Open-Meteo.</p>
    </section>
  );
}
