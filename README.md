# national-statistics-site-20261126-v2

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/JoySakral/national-statistics-site-20261126-v2/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/JoySakral/national-statistics-site-20261126-v2/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

IndoStat — Indonesia's numbers in one place: population, GDP, inflation, unemployment, trade, provinces and prices, with real figures, sources and years, charts drawn by hand, and sortable, searchable tables. A static site that works fully offline.

## What's inside

- **Overview** — eight key indicators, GDP growth and population charts
- **Population** — age structure, demographic facts, population by year
- **Economy** — growth, sectors and spending tabs with charts
- **Trade** — exports and imports 2019–2024, top commodities and partners
- **Regions** — all 38 provinces: search, sort, and download as CSV
- **Labour** — unemployment trend, employment by sector, minimum wages
- **Prices** — inflation trend, everyday and regulated prices, CPI basket

All charts are drawn with the site's own canvas code (`app/charts.js`); all figures live in `app/data.js` with their source and year shown next to them.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 — or open `app/index.html` directly in a browser. No build step, no network request: every file the site loads is under `app/`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=tvfbjxfd&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
