// IndoStat charts: small canvas chart helpers written for this site.
// No library is used: every chart is drawn with the canvas 2D API so the
// first load stays tiny and the site works with no network request.

const PALETTE = ['#0e7c7b', '#f2a33c', '#0f2a43', '#c96f4a', '#5b8c5a', '#7a6aa8', '#2e86ab', '#b3543f'];
const INK = '#1d2b36';
const GRID = '#e3ddd2';
const MUTED = '#6b7280';

function setupCanvas(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  const w = Math.max(280, Math.round(rect.width));
  const h = canvas.dataset.height ? Number(canvas.dataset.height) : 260;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  canvas.style.height = h + 'px';
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.font = '12px system-ui, -apple-system, "Segoe UI", sans-serif';
  return { ctx, w, h };
}

function niceMax(v) {
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  const n = v / p;
  const m = n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10;
  return m * p;
}

function drawAxes(ctx, pad, w, h, max, ticks, fmt) {
  ctx.strokeStyle = GRID;
  ctx.fillStyle = MUTED;
  ctx.lineWidth = 1;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (let i = 0; i <= ticks; i++) {
    const val = (max / ticks) * i;
    const y = pad.t + (h - pad.t - pad.b) * (1 - i / ticks);
    ctx.beginPath();
    ctx.moveTo(pad.l, y);
    ctx.lineTo(w - pad.r, y);
    ctx.stroke();
    ctx.fillText(fmt(val), pad.l - 8, y);
  }
}

// Vertical bar chart. points: [{label, v}], fmt formats the axis values.
export function barChart(canvas, points, opts = {}) {
  const { ctx, w, h } = setupCanvas(canvas);
  const pad = { t: 26, r: 12, b: 34, l: 52 };
  const fmt = opts.fmt || ((v) => String(Math.round(v)));
  const max = niceMax(Math.max(...points.map((p) => p.v)) * 1.08);
  const color = opts.color || PALETTE[0];
  drawAxes(ctx, pad, w, h, max, 4, fmt);
  const innerW = w - pad.l - pad.r;
  const innerH = h - pad.t - pad.b;
  const slot = innerW / points.length;
  const bw = Math.min(46, slot * 0.62);
  ctx.textAlign = 'center';
  points.forEach((p, i) => {
    const x = pad.l + slot * i + slot / 2;
    const bh = (p.v / max) * innerH;
    const y = pad.t + innerH - bh;
    ctx.fillStyle = i === (opts.highlight ?? -1) ? PALETTE[1] : color;
    ctx.beginPath();
    ctx.roundRect(x - bw / 2, y, bw, bh, [4, 4, 0, 0]);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.textBaseline = 'bottom';
    ctx.fillText(opts.valueFmt ? opts.valueFmt(p.v) : fmt(p.v), x, y - 4);
    ctx.fillStyle = MUTED;
    ctx.textBaseline = 'top';
    ctx.fillText(p.label, x, pad.t + innerH + 8);
  });
}

// Line chart with area fill and dots. points: [{label, v}].
export function lineChart(canvas, points, opts = {}) {
  const { ctx, w, h } = setupCanvas(canvas);
  const pad = { t: 26, r: 16, b: 34, l: 52 };
  const fmt = opts.fmt || ((v) => String(Math.round(v)));
  const values = points.map((p) => p.v);
  let min = Math.min(...values);
  let max = Math.max(...values);
  if (opts.zeroBase !== false) min = Math.min(0, min);
  if (max - min < 1e-9) max = min + 1;
  const span = max - min;
  const top = max + span * 0.12;
  const bot = min - span * 0.12;
  const range = top - bot;
  const color = opts.color || PALETTE[0];
  const innerW = w - pad.l - pad.r;
  const innerH = h - pad.t - pad.b;
  const xAt = (i) => pad.l + (innerW * i) / (points.length - 1);
  const yAt = (v) => pad.t + innerH * (1 - (v - bot) / range);
  // gridlines
  ctx.strokeStyle = GRID;
  ctx.fillStyle = MUTED;
  ctx.lineWidth = 1;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (let i = 0; i <= 4; i++) {
    const val = bot + (range * i) / 4;
    const y = yAt(val);
    ctx.beginPath();
    ctx.moveTo(pad.l, y);
    ctx.lineTo(w - pad.r, y);
    ctx.stroke();
    ctx.fillText(fmt(val), pad.l - 8, y);
  }
  // area fill
  const grad = ctx.createLinearGradient(0, pad.t, 0, pad.t + innerH);
  grad.addColorStop(0, color + '33');
  grad.addColorStop(1, color + '00');
  ctx.beginPath();
  ctx.moveTo(xAt(0), yAt(points[0].v));
  points.forEach((p, i) => ctx.lineTo(xAt(i), yAt(p.v)));
  ctx.lineTo(xAt(points.length - 1), pad.t + innerH);
  ctx.lineTo(xAt(0), pad.t + innerH);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();
  // line
  ctx.beginPath();
  points.forEach((p, i) => (i === 0 ? ctx.moveTo(xAt(i), yAt(p.v)) : ctx.lineTo(xAt(i), yAt(p.v))));
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';
  ctx.stroke();
  // dots and values
  ctx.textAlign = 'center';
  points.forEach((p, i) => {
    ctx.beginPath();
    ctx.arc(xAt(i), yAt(p.v), 3.5, 0, Math.PI * 2);
    ctx.fillStyle = '#fff';
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.stroke();
    if (opts.showValues) {
      ctx.fillStyle = INK;
      ctx.textBaseline = 'bottom';
      ctx.fillText(opts.valueFmt ? opts.valueFmt(p.v) : fmt(p.v), xAt(i), yAt(p.v) - 8);
    }
    ctx.fillStyle = MUTED;
    ctx.textBaseline = 'top';
    ctx.fillText(p.label, xAt(i), pad.t + innerH + 8);
  });
}

// Donut chart with a centre label and a legend rendered next to it.
export function donutChart(canvas, slices, opts = {}) {
  const { ctx, w, h } = setupCanvas(canvas);
  const total = slices.reduce((s, p) => s + p.v, 0);
  const cx = w / 2;
  const cy = h / 2;
  const r = Math.min(w, h) / 2 - 14;
  const inner = r * 0.62;
  let a = -Math.PI / 2;
  slices.forEach((p, i) => {
    const sweep = (p.v / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, a, a + sweep);
    ctx.closePath();
    ctx.fillStyle = PALETTE[i % PALETTE.length];
    ctx.fill();
    a += sweep;
  });
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fillStyle = '#fff';
  ctx.fill();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = INK;
  ctx.font = 'bold 20px system-ui, -apple-system, "Segoe UI", sans-serif';
  ctx.fillText(opts.centre || '', cx, cy - 8);
  ctx.font = '12px system-ui, -apple-system, "Segoe UI", sans-serif';
  ctx.fillStyle = MUTED;
  ctx.fillText(opts.centreSub || '', cx, cy + 12);
}

// Horizontal bar chart, best for ranked lists and shares.
export function hbarChart(canvas, points, opts = {}) {
  const rowH = 34;
  const pad = { t: 8, r: 64, b: 8, l: 8 };
  // Height is known from the row count, so set it before the canvas is sized.
  canvas.dataset.height = String(pad.t + points.length * rowH + pad.b);
  const { ctx, w } = setupCanvas(canvas);
  const max = Math.max(...points.map((p) => p.v));
  const fmt = opts.fmt || ((v) => v.toFixed(1) + '%');
  const labelW = opts.labelWidth || 210;
  const barX = pad.l + labelW;
  const barW = w - barX - pad.r;
  ctx.font = '13px system-ui, -apple-system, "Segoe UI", sans-serif';
  points.forEach((p, i) => {
    const y = pad.t + i * rowH;
    const bw = Math.max(2, (p.v / max) * barW);
    ctx.fillStyle = INK;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(p.label, pad.l, y + 11);
    ctx.fillStyle = PALETTE[i % PALETTE.length];
    ctx.beginPath();
    ctx.roundRect(barX, y, bw, 22, [0, 4, 4, 0]);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.textAlign = 'left';
    ctx.fillText(fmt(p.v), barX + bw + 8, y + 11);
  });
}

// Resize-safe redraw helper: charts are redrawn when the window changes size.
export function redrawOnResize(drawFns) {
  let timer = null;
  window.addEventListener('resize', () => {
    clearTimeout(timer);
    timer = setTimeout(() => drawFns.forEach((fn) => fn()), 180);
  });
}
