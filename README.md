# TypeWeather

Find a city and show its current conditions and five-day temperature forecast.

## Run locally

Install Node 24.18+ and run `npm install`, `npm run dev` or `npm run build` for a type-checked production bundle.

Requires internet access for Open-Meteo geocoding and weather data.

## Project structure

`src/domain/forecast.ts` owns the model rules. The React screen lives in `src/ui` and the entry point mounts it. Browser integration lives in `src/infrastructure`.

## Verification

Run `npm test` and `npm run build` with Node 24 or newer.

<!-- fluxo -->
## Fluxo da aplicação

Digite Curitiba e consulte a previsão. A página resolve a localização e apresenta as temperaturas recebidas da Open-Meteo no momento da consulta.

**1. Pesquisa de cidade**

![Pesquisa de cidade](docs/fluxo/1.png)

**2. Resultado e previsão por dia**

![Resultado e previsão por dia](docs/fluxo/2.png)
<!-- /fluxo -->
