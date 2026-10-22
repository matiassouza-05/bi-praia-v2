"use client";
import { useState } from "react";

function desc(c) {
  if (c === 0) return ["Céu limpo", "#f3a24b"];
  if (c <= 3) return ["Sol com nuvens", "#f3a24b"];
  if (c <= 48) return ["Névoa", "#9aa5a3"];
  if (c <= 67) return ["Chuva", "#2f8fd6"];
  if (c <= 77) return ["Neve", "#7fc1e8"];
  if (c <= 82) return ["Pancadas de chuva", "#2f8fd6"];
  return ["Tempestade", "#6a5acd"];
}

function Curve({ hours }) {
  if (!hours || hours.length < 2) return null;
  const W = 280, H = 96, pad = 20;
  const ts = hours.map((h) => h.t);
  const mn = Math.min(...ts) - 1, mx = Math.max(...ts) + 1;
  const xs = (i) => pad + i * (W - 2 * pad) / (hours.length - 1);
  const ys = (t) => H - pad - (t - mn) / (mx - mn || 1) * (H - 2 * pad);
  const pts = hours.map((h, i) => [xs(i), ys(h.t)]);
  const line = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
  const area = `M${pts[0][0].toFixed(1)} ${H - pad} ` + pts.map((p) => "L" + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ") + ` L${pts[pts.length - 1][0].toFixed(1)} ${H - pad} Z`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
      <path d={area} fill="#0fb5a6" opacity="0.15" />
      <path d={line} fill="none" stroke="#0fb5a6" strokeWidth="2" strokeLinejoin="round" />
      {pts.map((p, i) => (
        <g key={i}>
          <circle cx={p[0]} cy={p[1]} r="2.6" fill="#0fb5a6" />
          <text x={p[0]} y={p[1] - 6} fontSize="8" textAnchor="middle" fill="#60716f">{hours[i].t}°</text>
          <text x={p[0]} y={H - 4} fontSize="7.5" textAnchor="middle" fill="#60716f">{hours[i].h}</text>
        </g>
      ))}
    </svg>
  );
}

export default function TempoView({ days }) {
  const [i, setI] = useState(0);
  if (!days || days.length === 0)
    return <p className="text-muted">Não consegui carregar a previsão agora. Tente recarregar a página.</p>;
  const d = days[i];
  const [dtext, dcolor] = desc(d.code);
  const metrics = [
    ["Precipitação", `${d.precip} mm · ${d.rain}%`],
    ["Vento", `~${d.wind} km/h`],
    ["Índice UV", d.uv],
    ["Mín / Máx", `${d.tmin}° / ${d.tmax}°`],
  ];
  return (
    <>
      <div className="flex gap-2 flex-wrap mb-4">
        {days.map((x, k) => (
          <button key={k} onClick={() => setI(k)}
            className={"rounded-full px-4 py-2 text-sm font-semibold border " + (k === i ? "bg-teal text-white border-teal" : "bg-white text-muted border-line")}>
            {x.label} {x.date.slice(8, 10)}/{x.date.slice(5, 7)}
          </button>
        ))}
      </div>
      <div className="rounded-2xl bg-white border border-line p-5">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="w-4 h-4 rounded-full" style={{ background: dcolor }} />
          <div className="font-disp text-4xl">{d.tmax}°</div>
          <div className="text-muted">{dtext}</div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-4">
          {metrics.map(([k, v], j) => (
            <div key={j} className="rounded-xl bg-paper p-3">
              <div className="text-xs text-muted font-semibold">{k}</div>
              <div className="font-disp text-lg tabular-nums">{v}</div>
            </div>
          ))}
        </div>
        {d.hours.length > 0 && (
          <div className="mt-4">
            <div className="text-xs text-muted font-semibold mb-1">Temperatura ao longo do dia</div>
            <Curve hours={d.hours} />
          </div>
        )}
      </div>
      <div className="mt-3 rounded-xl bg-paper border border-line p-3 text-sm text-muted">
        Dados reais da Open-Meteo para Guarujá (−23.99, −46.26).
      </div>
    </>
  );
}
