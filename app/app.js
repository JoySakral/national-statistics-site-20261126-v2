// IndoStat app: hash routing, section tabs, chart wiring and boot.
// The site is one static page with seven sections; each section is reached
// by a link in the header nav, so the browser back button works too.

import {
  KPI, GDP_GROWTH, GDP_SECTORS, GDP_EXPENDITURE, POPULATION_YEAR,
  TRADE_YEAR, EMPLOYMENT_SECTORS, UNEMPLOYMENT, INFLATION, META,
} from './data.js';
import { barChart, lineChart, donutChart, hbarChart, redrawOnResize } from './charts.js';
import {
  renderAgeGroups, renderDemographics, renderProvinces, renderTrade,
  renderLabour, renderPrices, renderSources, wireDownloads,
} from './views.js';

const ROUTES = ['overview', 'population', 'economy', 'trade', 'regions', 'labour', 'prices'];
const TITLES = {
  overview: 'Overview — Indonesia at a glance',
  population: 'Population & demographics',
  economy: 'Economy & GDP',
  trade: 'Trade & exports',
  regions: 'Regions & provinces',
  labour: 'Labour & livelihoods',
  prices: 'Prices & inflation',
};

// One-sentence introduction per section, shown under the page title.
const LEDES = {
  overview: 'Indonesia\u2019s key numbers in one place \u2014 population, the economy, trade, work and prices \u2014 with the source and year on every figure.',
  population: 'Indonesia counted 281.6 million people in 2024 \u2014 the world\u2019s fourth-largest population, spread across more than 17,000 islands. Java alone holds 56% of them on 7% of the land.',
  economy: 'Indonesia\u2019s economy was worth Rp22,139 trillion (US$1.40 trillion) in 2024, growing 5.03% in real terms. Household consumption is the engine \u2014 just over half of all spending.',
  trade: 'Indonesia exported US$264.7 billion of goods in 2024 and imported US$233.7 billion \u2014 a surplus of US$31.0 billion, the fifth in a row. Coal, steel and palm oil lead exports; China is the largest partner in both directions.',
  regions: 'All 38 provinces, from West Java\u2019s 49.9 million people to North Kalimantan\u2019s 0.73 million. Search by name or capital, sort any column, and download the table as a spreadsheet.',
  labour: '153.05 million Indonesians were in the labour force in February 2025; 145.77 million were working. Open unemployment was 4.76% \u2014 the lowest since the pandemic \u2014 but 57.9% of workers are still informal.',
  prices: 'Consumer prices rose 1.57% in the year to December 2024 \u2014 the lowest December reading in the series \u2014 inside Bank Indonesia\u2019s 2.5% \u00b1 1 percentage point target. Food is a quarter of the CPI basket, so rice and chilli prices move the headline.',
};

function currentRoute() {
  const hash = location.hash.replace(/^#\/?/, '').split('?')[0];
  return ROUTES.includes(hash) ? hash : 'overview';
}

function showRoute(route) {
  document.querySelectorAll('.page-section').forEach((s) => {
    s.hidden = s.id !== 'section-' + route;
  });
  document.querySelectorAll('.nav-link').forEach((a) => {
    const r = a.dataset.route;
    const active = r === route;
    a.classList.toggle('active', active);
    if (active) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  const title = document.getElementById('page-title');
  if (title) title.textContent = TITLES[route];
  const lede = document.getElementById('page-lede');
  if (lede) lede.textContent = LEDES[route];
  document.title = TITLES[route] + ' · IndoStat';
  window.scrollTo({ top: 0, behavior: 'instant' });
  // Charts are sized to their visible container, so redraw after the switch.
  requestAnimationFrame(drawCharts);
}

// Tabs inside a section: buttons with data-tab switch panels with data-panel.
function wireTabs() {
  document.querySelectorAll('[data-tabs]').forEach((group) => {
    const buttons = [...group.querySelectorAll('[data-tab]')];
    const scope = group.closest('section') || document;
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        buttons.forEach((b) => {
          b.classList.toggle('active', b === btn);
          b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
        });
        scope.querySelectorAll('[data-panel]').forEach((panel) => {
          panel.hidden = panel.dataset.panel !== btn.dataset.tab;
        });
        requestAnimationFrame(drawCharts);
      });
    });
  });
}

// ---- Charts: one draw function per canvas, redrawn on resize and on route change.
function drawCharts() {
  const visible = (id) => {
    const c = document.getElementById(id);
    return c && c.offsetParent !== null ? c : null;
  };
  let c;
  const gdpGrowth = (id) => {
    const el2 = visible(id);
    if (el2) lineChart(el2, GDP_GROWTH.map((p) => ({ label: String(p.year), v: p.v })), {
      fmt: (v) => v.toFixed(1) + '%', showValues: false, zeroBase: false,
    });
  };
  gdpGrowth('chart-gdp-growth');
  gdpGrowth('chart-gdp-growth-overview');
  const popChart = (id) => {
    const el2 = visible(id);
    if (el2) barChart(el2, POPULATION_YEAR.map((p) => ({ label: String(p.year).slice(2), v: p.v })), {
      fmt: (v) => Math.round(v) + 'm', highlight: POPULATION_YEAR.length - 1,
    });
  };
  popChart('chart-population');
  popChart('chart-population-overview');
  if ((c = visible('chart-sectors'))) {
    donutChart(c, GDP_SECTORS.map((s) => ({ label: s.name, v: s.share })), {
      centre: '18.9%', centreSub: 'manufacturing',
    });
  }
  if ((c = visible('chart-sectors-bar'))) {
    hbarChart(c, GDP_SECTORS.map((s) => ({ label: s.name, v: s.share })), {
      fmt: (v) => v.toFixed(1) + '%',
    });
  }
  if ((c = visible('chart-expenditure'))) {
    hbarChart(c, GDP_EXPENDITURE.map((s) => ({ label: s.name, v: Math.abs(s.share) })), {
      fmt: (v) => v.toFixed(1) + '%',
    });
  }
  if ((c = visible('chart-trade'))) {
    const pts = TRADE_YEAR.map((p) => ({ label: String(p.year), v: p.exp }));
    const imp = TRADE_YEAR.map((p) => ({ label: String(p.year), v: p.imp }));
    lineChart(c, pts, { fmt: (v) => '$' + Math.round(v) + 'bn', zeroBase: false, color: '#0e7c7b' });
    const c2 = visible('chart-trade-imports');
    if (c2) lineChart(c2, imp, { fmt: (v) => '$' + Math.round(v) + 'bn', zeroBase: false, color: '#c96f4a' });
  }
  if ((c = visible('chart-employment'))) {
    donutChart(c, EMPLOYMENT_SECTORS.map((s) => ({ label: s.name, v: s.share })), {
      centre: '28.5%', centreSub: 'agriculture',
    });
  }
  if ((c = visible('chart-unemployment'))) {
    lineChart(c, UNEMPLOYMENT.map((p) => ({
      label: p.period.replace('Aug ', "A'").replace('Feb ', "F'"), v: p.v,
    })), {
      fmt: (v) => v.toFixed(1) + '%', showValues: true, zeroBase: false, color: '#b3543f',
    });
  }
  if ((c = visible('chart-inflation'))) {
    lineChart(c, INFLATION.map((p) => ({ label: String(p.year), v: p.v })), {
      fmt: (v) => v.toFixed(1) + '%', showValues: true, zeroBase: false, color: '#f2a33c',
    });
  }
}

// ---- KPI cards on the overview, built from data.js so numbers stay in one place.
function renderKpis() {
  const host = document.getElementById('kpi-grid');
  if (!host) return;
  host.replaceChildren();
  KPI.forEach((k) => {
    const a = document.createElement('a');
    a.className = 'kpi-card';
    a.href = k.href;
    const value = document.createElement('div');
    value.className = 'kpi-value';
    value.textContent = k.value;
    const label = document.createElement('div');
    label.className = 'kpi-label';
    label.textContent = k.label;
    const sub = document.createElement('div');
    sub.className = 'kpi-sub';
    sub.textContent = k.sub;
    const delta = document.createElement('div');
    delta.className = 'kpi-delta';
    delta.textContent = k.delta;
    a.append(value, label, sub, delta);
    host.appendChild(a);
  });
}

function boot() {
  const updated = document.getElementById('updated-date');
  if (updated) updated.textContent = META.updated;
  const updated2 = document.getElementById('updated-date-2');
  if (updated2) updated2.textContent = META.updated;
  renderKpis();
  renderAgeGroups();
  renderDemographics();
  renderProvinces();
  renderTrade();
  renderLabour();
  renderPrices();
  renderSources();
  wireTabs();
  wireDownloads();
  redrawOnResize([drawCharts]);
  window.addEventListener('hashchange', () => showRoute(currentRoute()));
  showRoute(currentRoute());
  // Search box in the header filters the province table and jumps there.
  const quick = document.getElementById('quick-search');
  if (quick) {
    quick.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return;
      const q = quick.value.trim();
      if (!q) return;
      location.hash = '#/regions';
      const target = document.getElementById('province-search');
      if (target) {
        target.value = q;
        target.dispatchEvent(new Event('input', { bubbles: true }));
        target.focus();
      }
    });
  }
}

document.addEventListener('DOMContentLoaded', boot);
