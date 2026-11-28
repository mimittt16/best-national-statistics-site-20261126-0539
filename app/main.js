// Nusantara Atlas: hash router plus the wiring that makes the pages work.
// Routes: #/ overview, #/population, #/economy, #/jobs, #/trade, #/health,
// #/education, #/regions, #/sources. window.__shotReady is false while a
// page renders and true once it is on screen, so a screenshot script knows
// when to capture.

import { HEALTH, SERIES, setBasis, setEconMetric, setRegionSort, state } from './shared.js';
import { donut, lineChart } from './shared.js';
import { economy, education, health, jobs, missing, overview, population, regions, sources, trade } from './views.js';

const app = document.getElementById('app');
let lastRoute = null;

function drawCharts() {
  const growth = document.getElementById('chart-growth');
  if (growth) lineChart(growth, SERIES.years, SERIES.growth, (v) => v.toFixed(2) + '%');
  const pop = document.getElementById('chart-pop');
  if (pop) lineChart(pop, SERIES.years, SERIES.population, (v) => (v / 1e6).toFixed(1) + 'm');
  const econ = document.getElementById('chart-econ');
  if (econ) {
    const values = state.econMetric === 'growth' ? SERIES.growth : SERIES.inflation;
    lineChart(econ, SERIES.years, values, (v) => v.toFixed(2) + '%');
  }
  const poverty = document.getElementById('chart-poverty');
  if (poverty) lineChart(poverty, SERIES.years, SERIES.poverty, (v) => v.toFixed(2) + '%');
  const stunting = document.getElementById('chart-stunting');
  if (stunting) {
    const years = HEALTH.stuntingSeries.map((p) => p.year);
    const values = HEALTH.stuntingSeries.map((p) => p.value);
    lineChart(stunting, years, values, (v) => v.toFixed(1) + '%');
  }
  const sectors = document.getElementById('donut-sectors');
  if (sectors) {
    donut(sectors, [
      { label: 'Agriculture', value: 12.6 },
      { label: 'Industry', value: 39.3 },
      { label: 'Services', value: 43.8 },
      { label: 'Net taxes', value: 4.3 },
    ]);
  }
}

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const [, page] = hash.match(/^#\/([^/?]*)/) || [];
  let html;
  let title = 'Nusantara Atlas — Indonesia in figures';
  if (!page) {
    html = overview();
    title = 'Nusantara Atlas — Indonesia in figures';
  } else if (page === 'population') {
    html = population();
    title = 'People | Nusantara Atlas';
  } else if (page === 'economy') {
    html = economy();
    title = 'Economy | Nusantara Atlas';
  } else if (page === 'jobs') {
    html = jobs();
    title = 'Jobs & poverty | Nusantara Atlas';
  } else if (page === 'trade') {
    html = trade();
    title = 'Trade | Nusantara Atlas';
  } else if (page === 'health') {
    html = health();
    title = 'Health | Nusantara Atlas';
  } else if (page === 'education') {
    html = education();
    title = 'Education | Nusantara Atlas';
  } else if (page === 'regions') {
    html = regions();
    title = 'Provinces | Nusantara Atlas';
  } else if (page === 'sources') {
    html = sources();
    title = 'Sources & methods | Nusantara Atlas';
  } else {
    html = missing();
    title = 'Not found | Nusantara Atlas';
  }
  document.title = title;
  app.innerHTML = html;
  for (const a of document.querySelectorAll('[data-nav]')) {
    a.classList.toggle('active', a.dataset.nav === (page || 'overview'));
  }
  drawCharts();
  const filter = document.getElementById('region-filter');
  if (filter) {
    filter.addEventListener('input', () => {
      const pos = filter.selectionStart;
      state.regionFilter = filter.value;
      render();
      const again = document.getElementById('region-filter');
      if (again) {
        again.focus();
        again.setSelectionRange(pos, pos);
      }
    });
  }
  // Only jump to the top when the route itself changed; re-renders from a
  // control keep the visitor where they were.
  if (hash !== lastRoute) {
    window.scrollTo(0, 0);
    lastRoute = hash;
  }
  window.__shotReady = true;
}

// The population-basis switch and the economy chart selector re-render the
// page in place; the region sort buttons do the same.
app.addEventListener('click', (event) => {
  const basis = event.target.closest('button[data-basis]');
  if (basis) {
    setBasis(basis.dataset.basis);
    render();
    return;
  }
  const metric = event.target.closest('button[data-metric]');
  if (metric) {
    setEconMetric(metric.dataset.metric);
    render();
    return;
  }
  const sort = event.target.closest('button[data-sort]');
  if (sort) {
    setRegionSort(sort.dataset.sort);
    render();
  }
});

window.addEventListener('hashchange', render);
render();
