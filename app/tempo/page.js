import TempoView from "../../components/TempoView";

export const revalidate = 1800;
const WD = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

async function getWeather() {
  const url = "https://api.open-meteo.com/v1/forecast?latitude=-23.99&longitude=-46.26&timezone=America%2FSao_Paulo&forecast_days=7" +
    "&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,precipitation_sum,wind_speed_10m_max,uv_index_max,weather_code" +
    "&hourly=temperature_2m,precipitation_probability";
  try {
    const r = await fetch(url, { next: { revalidate: 1800 } });
    if (!r.ok) return null;
    return await r.json();
  } catch (e) {
    return null;
  }
}

export default async function Page() {
  const w = await getWeather();
  let days = [];
  if (w && w.daily) {
    days = w.daily.time.map((date, i) => {
      const hrs = [];
      w.hourly.time.forEach((t, j) => {
        if (t.startsWith(date)) {
          const hour = +t.slice(11, 13);
          if ([6, 9, 12, 15, 18, 21].includes(hour))
            hrs.push({ h: hour + "h", t: Math.round(w.hourly.temperature_2m[j]), r: w.hourly.precipitation_probability[j] ?? 0 });
        }
      });
      const dow = new Date(date + "T12:00:00").getDay();
      return {
        date, label: WD[dow],
        tmax: Math.round(w.daily.temperature_2m_max[i]),
        tmin: Math.round(w.daily.temperature_2m_min[i]),
        rain: w.daily.precipitation_probability_max[i] ?? 0,
        precip: w.daily.precipitation_sum[i] ?? 0,
        wind: Math.round(w.daily.wind_speed_10m_max[i]),
        uv: Math.round(w.daily.uv_index_max[i]),
        code: w.daily.weather_code[i],
        hours: hrs,
      };
    });
  }
  return (
    <>
      <h1 className="font-disp text-2xl font-bold mb-1">Clima em Guarujá</h1>
      <p className="text-muted mb-4">Previsão hora a hora (dados reais, atualizados automaticamente).</p>
      <TempoView days={days} />
      <div className="rounded-2xl bg-white border border-line p-5 mt-4">
        <h2 className="font-disp font-semibold mb-3">Onde é — Praia de Pernambuco, Guarujá</h2>
        <iframe
          title="Mapa da Praia de Pernambuco, Guarujá"
          src="https://www.google.com/maps?q=-23.9986,-46.2187&z=14&output=embed"
          width="100%"
          height="320"
          style={{ border: 0, borderRadius: 16 }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </>
  );
}
