// Charts drawn on canvas and plain CSS — no chart library, no network.
// A line chart for the 2015–2024 series, a donut for the sector shares, and
// horizontal bars for trade commodities and partners.

const TEAL = '#0e6b5c';
const CORAL = '#d9481c';
const GOLD = '#c8932a';
const INK = '#14201e';
const GRID = '#d7dedb';

function setup(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth || 600;
  const h = canvas.clientHeight || 240;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  return { ctx, w, h };
}

// Line chart with year labels and value labels at both ends.
// `values` and `years` are parallel arrays; `unit` formats a value.
export function lineChart(canvas, years, values, unit) {
  const { ctx, w, h } = setup(canvas);
  const padL = 44, padR = 14, padT = 16, padB = 26;
  const min = Math.min(0, ...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const x = (i) => padL + (i * (w - padL - padR)) / (years.length - 1);
  const y = (v) => padT + (1 - (v - min) / span) * (h - padT - padB);
  ctx.strokeStyle = GRID;
  ctx.lineWidth = 1;
  ctx.font = '11px system-ui, sans-serif';
  ctx.fillStyle = '#5a6b66';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (let t = 0; t <= 4; t++) {
    const v = min + (span * t) / 4;
    ctx.beginPath();
    ctx.moveTo(padL, y(v));
    ctx.lineTo(w - padR, y(v));
    ctx.stroke();
    ctx.fillText(unit(v), padL - 6, y(v));
  }
  if (min < 0) {
    ctx.strokeStyle = '#9aa8a3';
    ctx.beginPath();
    ctx.moveTo(padL, y(0));
    ctx.lineTo(w - padR, y(0));
    ctx.stroke();
  }
  ctx.strokeStyle = TEAL;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  values.forEach((v, i) => (i === 0 ? ctx.moveTo(x(i), y(v)) : ctx.lineTo(x(i), y(v))));
  ctx.stroke();
  values.forEach((v, i) => {
    ctx.beginPath();
    ctx.arc(x(i), y(v), 3.5, 0, Math.PI * 2);
    ctx.fillStyle = i === values.length - 1 ? CORAL : TEAL;
    ctx.fill();
  });
  ctx.fillStyle = INK;
  ctx.font = '700 12px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(unit(values[0]), x(0) + 2, y(values[0]) - 12);
  ctx.textAlign = 'right';
  ctx.fillText(unit(values[values.length - 1]), x(values.length - 1) - 2, y(values[values.length - 1]) - 12);
  ctx.fillStyle = '#5a6b66';
  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  years.forEach((yr, i) => {
    if (i % 2 === 0 || i === years.length - 1) ctx.fillText(String(yr), x(i), h - 18);
  });
}

// Donut of the three sector shares; the remainder (net taxes) is a slice too.
export function donut(canvas, slices) {
  const { ctx, w, h } = setup(canvas);
  const total = slices.reduce((s, x) => s + x.value, 0);
  const size = Math.min(w, h);
  const cx = w / 2;
  const cy = h / 2;
  const r = size / 2 - 4;
  const inner = r * 0.6;
  const colors = [TEAL, CORAL, GOLD, '#8a9a94'];
  let a = -Math.PI / 2;
  slices.forEach((s, i) => {
    const sweep = (s.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, a, a + sweep);
    ctx.closePath();
    ctx.fillStyle = colors[i % colors.length];
    ctx.fill();
    a += sweep;
  });
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fillStyle = '#f2f5f3';
  ctx.fill();
  ctx.fillStyle = INK;
  ctx.font = '700 20px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('100%', cx, cy - 8);
  ctx.font = '12px system-ui, sans-serif';
  ctx.fillStyle = '#5a6b66';
  ctx.fillText('of GDP', cx, cy + 12);
}

// Horizontal bars: label, value and share, scaled to the largest value.
export function barList(rows, maxValue) {
  const max = maxValue || Math.max(...rows.map((r) => r.value));
  return `<ul class="bars">${rows
    .map(
      (r) => `<li>
        <div class="bar-head"><span>${r.label}</span><span><strong>${r.display}</strong>${r.share ? ` · ${r.share}%` : ''}</span></div>
        <div class="bar-track"><div class="bar-fill" style="width:${((r.value / max) * 100).toFixed(1)}%"></div></div>
      </li>`,
    )
    .join('')}</ul>`;
}
