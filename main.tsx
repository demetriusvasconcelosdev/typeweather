import "./style.css";
import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";

function useSaved<T>(name: string, initial: T) {
  const [state, set] = useState<T>(
    () => JSON.parse(localStorage.getItem(name) || "null") ?? initial,
  );
  useEffect(
    () => localStorage.setItem(name, JSON.stringify(state)),
    [name, state],
  );
  return [state, set] as const;
}
function money(amount: number) {
  return amount.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
function App() {
  type Forecast = {
    city: string;
    current: {
      temperature_2m: number;
      wind_speed_10m: number;
      relative_humidity_2m: number;
    };
    daily: {
      time: string[];
      temperature_2m_min: number[];
      temperature_2m_max: number[];
    };
  };
  const [weather, set] = useState<Forecast>(),
    [message, show] = useState("");

  return (
    <>
      <header>
        <b>◈　TypeWeather</b>
        
      </header>
      <h1>Tempo agora</h1>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          const city = String(new FormData(e.currentTarget).get("city"));
          show("Consultando…");
          try {
            const place = (
              await (
                await fetch(
                  "https://geocoding-api.open-meteo.com/v1/search?count=1&name=" +
                    encodeURIComponent(city),
                )
              ).json()
            ).results[0];
            const response = await fetch(
              "https://api.open-meteo.com/v1/forecast?latitude=" +
                place.latitude +
                "&longitude=" +
                place.longitude +
                "&current=temperature_2m,wind_speed_10m,relative_humidity_2m&daily=temperature_2m_max,temperature_2m_min&forecast_days=5&timezone=auto",
            );
            if (!response.ok) throw Error();
            set({ city: place.name, ...(await response.json()) });
            show("");
          } catch {
            show("Não foi possível consultar essa cidade.");
          }
        }}
      >
        <label>
          Cidade
          <input required name="city" />
        </label>
        <button>Consultar</button>
      </form>
      <output>{message}</output>
      {weather && (
        <>
          <article>
            <small>{weather.city}</small>
            <h1>{weather.current.temperature_2m}°C</h1>Vento{" "}
            {weather.current.wind_speed_10m} km/h • Umidade{" "}
            {weather.current.relative_humidity_2m}%
          </article>
          {weather.daily.time.map((t, i) => (
            <article key={t} className="row">
              {t}
              <strong>
                {weather.daily.temperature_2m_min[i]}° —{" "}
                {weather.daily.temperature_2m_max[i]}°
              </strong>
            </article>
          ))}
        </>
      )}
      <a href="https://open-meteo.com">Dados de Open-Meteo</a>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
