// IndoStat views: build the tables and lists of each section from data.js.
// Every table is sortable by clicking its headers; the regions table also
// has live search and a sort control, so every control on the page does work.

import {
  PROVINCES, AGE_GROUPS, DEMOGRAPHICS, TOP_EXPORTS, TOP_PARTNERS,
  LABOUR_FACTS, PROVINCE_UNEMPLOYMENT, MIN_WAGES, EVERYDAY_PRICES,
  ADMINISTERED_PRICES, KEY_RATES, CPI_GROUPS_2024, SOURCES,
} from './data.js';

const fmtNum = (v, d = 2) => v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const fmtInt = (v) => v.toLocaleString('en-US');

function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
}

// Build a sortable table. columns: [{key, label, align, fmt}] rows: objects.
// Clicking a header sorts by that column; a second click reverses it.
export function sortableTable(columns, rows, { caption } = {}) {
  const wrap = el('div', 'table-wrap');
  const table = el('table', 'data-table');
  const thead = el('thead');
  const headRow = el('tr');
  let sortKey = null;
  let sortDir = 1;
  const tbody = el('tbody');

  function renderRows(data) {
    tbody.replaceChildren();
    data.forEach((row) => {
      const tr = el('tr');
      columns.forEach((c) => {
        const td = el('td', c.align === 'right' ? 'num' : '');
        td.textContent = c.fmt ? c.fmt(row[c.key], row) : String(row[c.key]);
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
  }

  columns.forEach((c) => {
    const th = el('th', c.align === 'right' ? 'num' : '');
    const btn = el('button', 'sort-btn', c.label);
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Sort by ' + c.label);
    btn.addEventListener('click', () => {
      if (sortKey === c.key) sortDir *= -1;
      else { sortKey = c.key; sortDir = 1; }
      const sorted = [...rows].sort((a, b) => {
        const av = a[c.key]; const bv = b[c.key];
        if (typeof av === 'number' && typeof bv === 'number') return (av - bv) * sortDir;
        return String(av).localeCompare(String(bv)) * sortDir;
      });
      headRow.querySelectorAll('.sort-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      btn.textContent = c.label + (sortDir === 1 ? ' ▲' : ' ▼');
      renderRows(sorted);
    });
    th.appendChild(btn);
    headRow.appendChild(th);
  });
  thead.appendChild(headRow);
  table.appendChild(thead);
  table.appendChild(tbody);
  if (caption) {
    const cap = el('caption', '', caption);
    table.prepend(cap);
  }
  renderRows(rows);
  wrap.appendChild(table);
  return wrap;
}

export function renderAgeGroups() {
  const host = document.getElementById('age-groups');
  if (!host) return;
  host.replaceChildren();
  AGE_GROUPS.forEach((g) => {
    const row = el('div', 'age-row');
    row.appendChild(el('span', 'age-label', g.group));
    const bar = el('div', 'age-bar');
    const fill = el('div', 'age-fill');
    fill.style.width = g.pct + '%';
    bar.appendChild(fill);
    row.appendChild(bar);
    row.appendChild(el('span', 'age-pct', g.pct.toFixed(1) + '%'));
    row.appendChild(el('span', 'age-note', g.note));
    host.appendChild(row);
  });
}

export function renderDemographics() {
  const host = document.getElementById('demographics');
  if (!host) return;
  host.replaceChildren();
  DEMOGRAPHICS.forEach((d) => {
    const card = el('div', 'fact-card');
    card.appendChild(el('div', 'fact-value', d.value));
    card.appendChild(el('div', 'fact-label', d.label));
    card.appendChild(el('div', 'fact-source', d.source));
    host.appendChild(card);
  });
}

// Regions: searchable + sortable province table with density computed live.
export function renderProvinces() {
  const host = document.getElementById('province-table');
  const search = document.getElementById('province-search');
  const sortSel = document.getElementById('province-sort');
  const count = document.getElementById('province-count');
  if (!host) return;
  const rows = PROVINCES.map((p) => ({
    ...p,
    density: p.pop * 1e6 / p.area,
  }));
  const columns = [
    { key: 'name', label: 'Province' },
    { key: 'capital', label: 'Capital' },
    { key: 'pop', label: 'Population (m)', align: 'right', fmt: (v) => fmtNum(v) },
    { key: 'area', label: 'Area (km²)', align: 'right', fmt: (v) => fmtInt(v) },
    { key: 'density', label: 'Density (/km²)', align: 'right', fmt: (v) => fmtInt(Math.round(v)) },
    { key: 'grdpPc', label: 'GRDP per capita (Rp m)', align: 'right', fmt: (v) => fmtNum(v, 1) },
  ];
  let current = [...rows];
  function draw() {
    host.replaceChildren();
    host.appendChild(sortableTable(columns, current));
    if (count) count.textContent = current.length + ' of 38 provinces shown';
  }
  function apply() {
    const q = (search ? search.value : '').trim().toLowerCase();
    current = rows.filter((p) => !q || p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q));
    const key = sortSel ? sortSel.value : 'pop';
    current.sort((a, b) => (key === 'name' ? a.name.localeCompare(b.name) : b[key] - a[key]));
    draw();
  }
  if (search) search.addEventListener('input', apply);
  if (sortSel) sortSel.addEventListener('change', apply);
  apply();
}

// ---- Trade, labour, prices, sources ----
export function renderTrade() {
  const host = document.getElementById('exports-table');
  if (host) {
    host.replaceChildren();
    host.appendChild(sortableTable(
      [
        { key: 'name', label: 'Commodity group' },
        { key: 'value', label: 'Exports (US$ bn)', align: 'right', fmt: (v) => fmtNum(v, 1) },
        { key: 'share', label: 'Share of exports', align: 'right', fmt: (v) => fmtNum(v, 1) + '%' },
      ],
      TOP_EXPORTS,
      { caption: 'Top export commodity groups, 2024 (BPS)' },
    ));
  }
  const partners = document.getElementById('partners-table');
  if (partners) {
    partners.replaceChildren();
    partners.appendChild(sortableTable(
      [
        { key: 'name', label: 'Trading partner' },
        { key: 'exports', label: 'Exports to (US$ bn)', align: 'right', fmt: (v) => fmtNum(v, 1) },
        { key: 'imports', label: 'Imports from (US$ bn)', align: 'right', fmt: (v) => fmtNum(v, 1) },
        { key: 'note', label: 'Note' },
      ],
      TOP_PARTNERS,
      { caption: 'Largest trading partners, 2024 (BPS)' },
    ));
  }
}

export function renderLabour() {
  const host = document.getElementById('labour-facts');
  if (host) {
    host.replaceChildren();
    LABOUR_FACTS.forEach((d) => {
      const card = el('div', 'fact-card');
      card.appendChild(el('div', 'fact-value', d.value));
      card.appendChild(el('div', 'fact-label', d.label));
      card.appendChild(el('div', 'fact-source', d.source));
      host.appendChild(card);
    });
  }
  const unemp = document.getElementById('province-unemployment');
  if (unemp) {
    unemp.replaceChildren();
    unemp.appendChild(sortableTable(
      [
        { key: 'name', label: 'Province' },
        { key: 'rate', label: 'Unemployment (%)', align: 'right', fmt: (v) => fmtNum(v) },
      ],
      PROVINCE_UNEMPLOYMENT,
      { caption: 'Selected provinces, August 2024 (BPS). National rate then: 4.91%.' },
    ));
  }
  const wages = document.getElementById('wages-table');
  if (wages) {
    wages.replaceChildren();
    wages.appendChild(sortableTable(
      [
        { key: 'province', label: 'Province' },
        { key: 'wage', label: 'Monthly minimum wage 2025 (Rp)', align: 'right', fmt: (v) => 'Rp' + fmtInt(v) },
      ],
      MIN_WAGES,
      { caption: 'Provincial minimum wages (UMP), 2025 — selected provinces.' },
    ));
  }
}

export function renderPrices() {
  const host = document.getElementById('everyday-prices');
  if (host) {
    host.replaceChildren();
    host.appendChild(sortableTable(
      [
        { key: 'item', label: 'Item' },
        { key: 'price', label: 'Average price', align: 'right' },
        { key: 'change', label: 'Change', align: 'right' },
        { key: 'source', label: 'Source' },
      ],
      EVERYDAY_PRICES,
      { caption: 'Average retail prices, national average (BPS, October 2025).' },
    ));
  }
  const admin = document.getElementById('administered-prices');
  if (admin) {
    admin.replaceChildren();
    admin.appendChild(sortableTable(
      [
        { key: 'item', label: 'Item' },
        { key: 'price', label: 'Price', align: 'right' },
        { key: 'note', label: 'Note' },
      ],
      ADMINISTERED_PRICES,
      { caption: 'Regulated and administered prices, 2025.' },
    ));
  }
  const groups = document.getElementById('cpi-groups');
  if (groups) {
    groups.replaceChildren();
    groups.appendChild(sortableTable(
      [
        { key: 'name', label: 'CPI expenditure group' },
        { key: 'weight', label: 'Weight (%)', align: 'right', fmt: (v) => fmtNum(v, 1) },
        { key: 'change', label: 'Price change 2024 (%)', align: 'right', fmt: (v) => (v > 0 ? '+' : '') + fmtNum(v) },
      ],
      CPI_GROUPS_2024,
      { caption: 'CPI basket weights and 2024 price change by group (BPS).' },
    ));
  }
  const rates = document.getElementById('key-rates');
  if (rates) {
    rates.replaceChildren();
    KEY_RATES.forEach((d) => {
      const card = el('div', 'fact-card');
      card.appendChild(el('div', 'fact-value', d.value));
      card.appendChild(el('div', 'fact-label', d.label));
      card.appendChild(el('div', 'fact-source', d.source));
      rates.appendChild(card);
    });
  }
}

export function renderSources() {
  const host = document.getElementById('source-list');
  if (!host) return;
  host.replaceChildren();
  SOURCES.forEach((s) => {
    const li = el('li');
    const b = el('strong', '', s.short + ' — ');
    li.appendChild(b);
    li.appendChild(document.createTextNode(s.full));
    host.appendChild(li);
  });
}

// Download the page's data as a CSV the visitor can open in a spreadsheet.
// Works fully offline: the CSV is built from data.js and offered as a blob.
export function wireDownloads() {
  document.querySelectorAll('[data-download]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const kind = btn.dataset.download;
      let csv = '';
      if (kind === 'provinces') {
        csv = 'Province,Capital,Population (million),Area (km2),GRDP per capita (Rp million)\n'
          + PROVINCES.map((p) => [p.name, p.capital, p.pop, p.area, p.grdpPc].join(',')).join('\n');
      } else if (kind === 'gdp') {
        csv = 'Year,Real GDP growth (%)\n'
          + [4.88, 5.03, 5.07, 5.17, 5.02, -2.07, 3.70, 5.31, 5.05, 5.03]
            .map((v, i) => (2015 + i) + ',' + v).join('\n');
      }
      const blob = new Blob([csv], { type: 'text/csv' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'indostat-' + kind + '.csv';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });
  });
}
