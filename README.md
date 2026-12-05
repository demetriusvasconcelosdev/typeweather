# TypeWeather

Find a city and show its current conditions and five-day temperature forecast.

## Run locally

Install Node 24.18+ and run `npm install`, `npm run dev` or `npm run build` for a type-checked production bundle.

Requires internet access for Open-Meteo geocoding and weather data.

## Project structure

`src/domain/forecast.ts` owns the model rules. The React screen lives in `src/ui` and the entry point mounts it. Browser integration lives in `src/infrastructure`.

## Verification

Run `npm test` and `npm run build` with Node 24 or newer.
