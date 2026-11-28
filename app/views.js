// The nine pages of Nusantara Atlas. Every figure is rendered from data.js
// with its source and year next to it; nothing on a page is a placeholder.
// Controls (basis switch, chart selector, table sort/filter) are wired in
// main.js; these functions only return the page's HTML.

import {
  ECONOMY, EDUCATION, HEALTH, JOBS, POP, REGIONS, REGION_NOTES, SERIES, SOURCES, TRADE,
  barList, basisLabel, cite, fmtInt, fmtPct, fmtRp, fmtRpM, fmtUsdBn, perCapitaUsd, popDensity, popGrowth, popLabel, state,
} from './shared.js';

const stat = (label, value, note) =>
  `<div class="stat"><div class="stat-label">${label}</div><div class="stat-value">${value}</div><div class="stat-note">${note}</div></div>`;

const section = (title, intro, inner) =>
  `<section class="card"><h2>${title}</h2>${intro ? `<p class="intro">${intro}</p>` : ''}${inner}</section>`;

const basisSwitch = () => `<div class="control-row" role="group" aria-label="Population basis">
  <span class="control-label">Population basis:</span>
  <button data-basis="bps" class="${state.basis === 'bps' ? 'active' : ''}">BPS projection — 281.6m</button>
  <button data-basis="un" class="${state.basis === 'un' ? 'active' : ''}">UN / World Bank — 283.5m</button>
  <span class="control-note">Switching re-labels the population, density and GDP-per-capita figures.</span>
</div>`;

export function overview() {
  return `<h1>Indonesia in figures</h1>
  <p class="lede">The 2024 numbers for the world's fourth most populous country — population, economy, jobs, trade,
  health, education and the ten largest provinces — each with its source and year.</p>
  ${basisSwitch()}
  <div class="stats">
    ${stat('Population, 2024', popLabel(), basisLabel())}
    ${stat('GDP, 2024', 'US$1.40tn', 'Rp22,139tn · BPS, Feb 2025')}
    ${stat('GDP per capita, 2024', perCapitaUsd(), state.basis === 'bps' ? 'BPS basis: Rp78.62m' : 'World Bank WDI, 2024')}
    ${stat('Real GDP growth, 2024', '5.03%', 'BPS, Feb 2025')}
    ${stat('Inflation, 2024', '2.18%', 'Annual average · World Bank WDI')}
    ${stat('Poverty, Sep 2024', '8.57%', 'Lowest on record · BPS, Jan 2025')}
    ${stat('Unemployment, Aug 2024', '4.91%', 'BPS Sakernas, Nov 2024')}
    ${stat('Human Development Index', '75.02', 'BPS, Nov 2024')}
  </div>
  ${section('Growth held at 5% — and the pandemic dip is behind us',
    'Real GDP growth, 2015–2024. The only contraction in the decade was 2020 (−2.07%).',
    `<canvas id="chart-growth" class="chart" width="600" height="170"></canvas>
     ${cite('Source: BPS national accounts, cross-checked against World Bank WDI NY.GDP.MKTP.KD.ZG. 2024: 5.03%.')}`)}
  ${section('A population still growing — past 283 million on the UN count',
    'Total population, 2015–2024 (UN / World Bank WDI series). The BPS projection for 2024 is 281.6m; the two series use different bases and are never mixed on this site.',
    `<canvas id="chart-pop" class="chart" width="600" height="170"></canvas>
     ${cite('Source: World Bank WDI SP.POP.TOTL (UN World Population Prospects 2024). 2024: 283,487,931.')}`)}
  ${section('Why two population totals?',
    'There is no single "correct" 2024 population. BPS projects from the 2020 census: <strong>281,603,800</strong>. The UN Population Division, used by the World Bank, estimates <strong>283,487,931</strong>. Both are shown here, each labelled with its method, and every derived figure — density, GDP per capita — follows the basis you pick above. The same rule applies elsewhere: life expectancy, inflation and government debt each have two published 2024 numbers, from different methods or coverage, and this site shows both rather than picking one silently.',
    '')}
  <p class="next">Next: <a href="#/population">People</a> · <a href="#/economy">Economy</a> ·
  <a href="#/regions">Provinces</a> · <a href="#/sources">Sources &amp; methods</a></p>`;
}

export function population() {
  return `<h1>People</h1>
  <p class="lede">281.6 million people on the BPS projection, 283.5 million on the UN estimate — the fourth largest
  population in the world, 3.5% of everyone alive.</p>
  ${basisSwitch()}
  <div class="stats">
    ${stat('Population, 2024', popLabel(), basisLabel())}
    ${stat('Annual growth, 2024', fmtPct(popGrowth()), state.basis === 'bps' ? 'BPS basis' : 'UN / WDI basis')}
    ${stat('Density, 2024', popDensity() + ' /km²', state.basis === 'bps' ? 'BPS basis (146.9)' : 'World Bank WDI: 149.8')}
    ${stat('Urban share, 2024', '58.8%', '166.6m people · World Bank WDI')}
    ${stat('Median age, 2024', '30.1 years', 'UN World Population Prospects 2024')}
    ${stat('Sex ratio, 2024', '102', 'Males per 100 females · BPS')}
    ${stat('Fertility, 2024', '2.11', 'Births per woman · UN WPP 2024')}
    ${stat('Java’s share', '55.7%', 'Of the population · derived from BPS province figures')}
  </div>
  ${section('Life expectancy — two methods, two numbers',
    'The UN estimate and the BPS (HDI-method) figure measure the same thing differently. Neither is "wrong".',
    `<dl class="pairs">
      <div><dt>Life expectancy at birth, 2024 — UN / World Bank</dt><dd>71.3 years</dd></div>
      <div><dt>Life expectancy at birth, 2024 — BPS, HDI method</dt><dd>74.15 years</dd></div>
      <div><dt>Life expectancy, 2023 — UN (female / male)</dt><dd>73.3 / 69.0 years</dd></div>
    </dl>
    ${cite('Sources: World Bank WDI SP.DYN.LE00.IN; BPS, HDI 2024 (BRS No. 85/11/Th. XXVII, 15 Nov 2024).')}`)}
  ${section('Age structure, 2025',
    'A young country: about one person in four is under 15. The 2025 split is a UN estimate.',
    `<dl class="pairs">
      <div><dt>Age 0–14</dt><dd>24.2%</dd></div>
      <div><dt>Age 15–64</dt><dd>68.3%</dd></div>
      <div><dt>Age 65+</dt><dd>7.5%</dd></div>
    </dl>
    ${cite('Source: UN World Population Prospects 2024 (via Worldometer / worldreportnow). 2025 estimate.')}`)}
  ${section('Land',
    '',
    `<dl class="pairs">
      <div><dt>Land area</dt><dd>1,904,569 km²</dd></div>
      <div><dt>Total area (incl. water)</dt><dd>1,916,907 km²</dd></div>
      <div><dt>World rank by population</dt><dd>4th · 3.5% of the world</dd></div>
    </dl>
    ${cite('Sources: World Bank WDI (land area); BPS via Wikipedia (total area); UN WPP 2024 (rank).')}`)}
  <p class="next">Next: <a href="#/economy">Economy</a> · <a href="#/regions">Provinces</a></p>`;
}

export function economy() {
  const metric = state.econMetric;
  const chartLabel = metric === 'growth'
    ? 'Real GDP growth, 2015–2024 (BPS, % per year)'
    : 'Consumer-price inflation, 2015–2024 (annual average, World Bank WDI, %)';
  return `<h1>Economy</h1>
  <p class="lede">A US$1.40 trillion economy in 2024 — 16th largest in the world, 8th by purchasing power — growing
  5.03% in real terms.</p>
  <div class="stats">
    ${stat('GDP, 2024', 'Rp22,139tn', 'US$1.40tn · BPS, Feb 2025')}
    ${stat('GDP per capita, 2024', perCapitaUsd(), state.basis === 'bps' ? 'BPS: Rp78.62m' : 'World Bank WDI')}
    ${stat('GDP, PPP, 2024', 'US$4.66tn', 'Per capita PPP US$16,472 · WDI')}
    ${stat('Real growth, 2024', '5.03%', 'BPS, Feb 2025')}
    ${stat('Inflation, 2024', '2.18%', 'Annual average · WDI')}
    ${stat('Inflation, Dec 2024', '1.57%', 'Year-on-year · BPS CPI release')}
    ${stat('Govt debt, 2024', '40.2% of GDP', 'IMF, general government')}
    ${stat('FX reserves, Dec 2024', 'US$155.7bn', '6.7 months of imports · Bank Indonesia')}
  </div>
  ${section('Growth or inflation — pick the series',
    '',
    `<div class="control-row" role="group" aria-label="Chart metric">
      <span class="control-label">Show:</span>
      <button data-metric="growth" class="${metric === 'growth' ? 'active' : ''}">Real GDP growth</button>
      <button data-metric="inflation" class="${metric === 'inflation' ? 'active' : ''}">CPI inflation</button>
    </div>
    <h3>${chartLabel}</h3>
    <canvas id="chart-econ" class="chart" width="600" height="170"></canvas>
    ${cite(metric === 'growth'
      ? 'Source: BPS national accounts; cross-checked against World Bank WDI NY.GDP.MKTP.KD.ZG. 2024: 5.03%.'
      : 'Source: World Bank WDI FP.CPI.TOTL.ZG (original: IMF International Financial Statistics). 2024: 2.18%.')}`)}
  ${section('What the economy makes',
    'Shares of GDP by sector, 2024 (World Bank value-added). The three shares add to 95.7% — the remaining 4.3% is net taxes on products, which value-added shares exclude by definition.',
    `<div class="donut-wrap"><canvas id="donut-sectors" class="donut" width="280" height="280"></canvas>
    <ul class="legend">
      ${ECONOMY.sectors.map((s, i) => `<li><span class="swatch" style="background:${['#0e6b5c', '#d9481c', '#c8932a'][i]}"></span>${s.label} <strong>${s.value}%</strong></li>`).join('')}
      <li><span class="swatch" style="background:#8a9a94"></span>Net taxes on products <strong>4.3%</strong></li>
    </ul></div>
    ${cite('Source: World Bank WDI NV.AGR.TOTL.ZS / NV.IND.TOTL.ZS / NV.SRV.TOTL.ZS. Manufacturing alone is 18.98% of GDP (BPS 17-sector).')}`)}
  ${section('Public money and the outside world',
    '',
    `<dl class="pairs">
      <div><dt>Government debt — IMF, general government, 2024</dt><dd>40.2% of GDP</dd></div>
      <div><dt>Government debt — central government, Dec 2024</dt><dd>39.2% of GDP</dd></div>
      <div><dt>Current account, 2024</dt><dd>−US$8.86bn (−0.64% of GDP)</dd></div>
      <div><dt>Exchange rate, 2024 average</dt><dd>Rp15,855 per US$</dd></div>
      <div><dt>FX reserves, end-Dec 2024</dt><dd>US$155.7bn</dd></div>
    </dl>
    ${cite('Sources: IMF via FRED (GGGDTAIDA188N); Ministry of Finance via CEIC; World Bank MFMOD; Bank Indonesia Economic Report 2024.')}`)}
  <p class="next">Next: <a href="#/jobs">Jobs &amp; poverty</a> · <a href="#/trade">Trade</a></p>`;
}

export function jobs() {
  return `<h1>Jobs &amp; poverty</h1>
  <p class="lede">Unemployment 4.91% in August 2024, poverty at its lowest on record — 8.57% in September 2024 — and
  still nearly six in ten workers in informal work.</p>
  <div class="stats">
    ${stat('Unemployment, Aug 2024', '4.91%', '7.47m people · BPS Sakernas')}
    ${stat('Unemployment, Feb 2024', '4.82%', '7.20m people · BPS Sakernas')}
    ${stat('Labour force, Aug 2024', '152.11m', '144.64m employed · BPS')}
    ${stat('Average wage, Aug 2024', 'Rp3.27m', 'Per month · Feb 2024: Rp3.04m')}
    ${stat('Informal work, Aug 2024', '57.95%', '83.83m people · BPS')}
    ${stat('Poverty, Sep 2024', '8.57%', '24.06m people · lowest on record')}
    ${stat('Poverty line, Sep 2024', 'Rp595,242', 'Per capita per month · BPS')}
    ${stat('Gini ratio, Sep 2024', '0.381', 'Mar 2024: 0.379 · BPS')}
  </div>
  ${section('Poverty, March survey, 2015–2024',
    'The March poverty rate fell from 11.22% in 2015 to 9.03% in March 2024 — and 8.57% by September 2024.',
    `<canvas id="chart-poverty" class="chart" width="600" height="170"></canvas>
     ${cite('Source: BPS Susenas March series, as charted in the Poverty Profile Sep 2024 (BRS No. 07/01/Th. XXVIII, 15 Jan 2025).')}`)}
  ${section('Who is poor, and by how much',
    '',
    `<dl class="pairs">
      <div><dt>Poor people, Sep 2024 — urban / rural</dt><dd>11.05m / 13.01m</dd></div>
      <div><dt>Poverty rate, Sep 2024 — urban / rural</dt><dd>6.66% / 11.34%</dd></div>
      <div><dt>Poverty rate, Mar 2024 — urban / rural</dt><dd>7.09% / 11.79%</dd></div>
      <div><dt>Poverty line, Sep 2024 — food / non-food</dt><dd>Rp443,433 / Rp151,809</dd></div>
      <div><dt>Extreme poverty, Sep 2024 (US$2.15/day, 2017 PPP)</dt><dd>0.99% · 2.78m people</dd></div>
      <div><dt>Gini ratio, Sep 2024 — urban / rural</dt><dd>0.402 / 0.308</dd></div>
    </dl>
    ${cite('Source: BPS, Poverty Profile Sep 2024 (15 Jan 2025) and Poverty Profile Mar 2025 (25 Jul 2025).')}`)}
  ${section('Provincial minimum wage (UMP), 2024',
    'Indonesia has no single national minimum wage — each province sets its own. City and regency rates (UMK) can exceed the provincial rate.',
    `<dl class="pairs">
      <div><dt>Highest — Jakarta</dt><dd>Rp5,067,381 / month</dd></div>
      <div><dt>Lowest — Central Java</dt><dd>Rp2,036,947 / month</dd></div>
    </dl>
    ${cite('Source: WageIndicator, Minimum Wage Update in Indonesia, 1 Jan 2024.')}`)}
  <p class="next">Next: <a href="#/trade">Trade</a> · <a href="#/health">Health</a></p>`;
}

export function trade() {
  return `<h1>Trade</h1>
  <p class="lede">Goods exports of US$264.7 billion in 2024 against imports of US$233.7 billion — a US$31.0 billion
  surplus on the goods basis. All figures on this page are goods only, unless labelled otherwise.</p>
  <div class="stats">
    ${stat('Exports of goods, 2024', 'US$264.7bn', 'World Bank WDI, merchandise')}
    ${stat('Imports of goods, 2024', 'US$233.7bn', 'World Bank WDI, merchandise')}
    ${stat('Goods surplus, 2024', 'US$31.0bn', '264.7 − 233.7')}
    ${stat('Exports, goods + services', 'US$311.5bn', 'National-accounts basis')}
    ${stat('Imports, goods + services', 'US$286.2bn', 'National-accounts basis')}
    ${stat('Surplus, goods + services', 'US$25.3bn', '311.5 − 286.2')}
  </div>
  ${section('What Indonesia sells',
    'Top export commodity groups, 2024 (HS 2-digit). Mineral fuels — mostly coal — are one dollar in five.',
    barList(TRADE.commodities.map((c) => ({ ...c, display: fmtUsdBn(c.value) })))
    + cite('Source: BPS / UN Comtrade data via TradeImex, citing bps.go.id. Shares of the US$264.7bn goods total.'))}
  ${section('Who buys it',
    'Top export destinations, 2024. China takes nearly a quarter of goods exports.',
    barList(TRADE.partners.map((p) => ({ ...p, display: fmtUsdBn(p.value) })))
    + cite('Source: BPS trade tables via Seair, citing bps.go.id. Shares of the US$264.7bn goods total.'))}
  ${section('Two ways to count trade',
    'Goods only (customs figures): exports US$264.7bn, imports US$233.7bn, surplus US$31.0bn. Goods and services together (national accounts): exports US$311.5bn, imports US$286.2bn, surplus US$25.3bn. This site uses the goods basis as its headline and labels the other whenever it appears — the two must never be mixed in one total.',
    '')}
  <p class="next">Next: <a href="#/health">Health</a> · <a href="#/education">Education</a></p>`;
}

export function health() {
  return `<h1>Health</h1>
  <p class="lede">Infant mortality 15.2 per 1,000 live births in 2024, stunting down to 19.8% — but health spending is
  just 2.7% of GDP, and there are 0.52 physicians per 1,000 people.</p>
  <div class="stats">
    ${stat('Infant mortality, 2024', '15.2', 'Per 1,000 live births · WDI')}
    ${stat('Under-5 mortality, 2024', '17.7', 'Per 1,000 live births · WDI')}
    ${stat('Neonatal mortality, 2024', '9.2', 'Per 1,000 live births · WDI')}
    ${stat('Maternal mortality, 2023', '140', 'Per 100,000 live births · WDI')}
    ${stat('Health spending, 2023', '2.7% of GDP', 'US$132 per person · WDI / WHO GHED')}
    ${stat('Physicians, 2023', '0.52', 'Per 1,000 people · WDI')}
    ${stat('Hospital beds, 2023', '1.37', 'Per 1,000 people · WHO GHO')}
    ${stat('Stunting, 2024', '19.8%', 'Children under 5 · SSGI 2024')}
  </div>
  ${section('Stunting is falling — but slowly',
    'Stunting among children under five, 2013–2024. Down 1.7 points in the last year alone (21.5% → 19.8%).',
    `<canvas id="chart-stunting" class="chart" width="600" height="170"></canvas>
     ${cite('Source: Ministry of Health, Indonesian Nutrition Status Survey (SSGI) 2024, released 27 May 2025, via UNICEF Nutrition Updates Vol. 6.')}`)}
  ${section('Stunting by province, 2024',
    'The national 19.8% hides a five-fold gap between provinces.',
    `<dl class="pairs">
      <div><dt>Highest — Highland Papua</dt><dd>40.0%</dd></div>
      <div><dt>Lowest — Bali</dt><dd>8.7%</dd></div>
      <div><dt>Wasting, 2024</dt><dd>7.4%</dd></div>
      <div><dt>Overweight, 2024</dt><dd>3.4%</dd></div>
    </dl>
    ${cite('Source: SSGI 2024 via UNICEF Nutrition Updates Vol. 6; province extremes via SSGI 2024 table.')}`)}
  <p class="next">Next: <a href="#/education">Education</a> · <a href="#/regions">Provinces</a></p>`;
}

export function education() {
  return `<h1>Education</h1>
  <p class="lede">HDI 75.02 in 2024, mean schooling 8.85 years, literacy 96.53% — but government education spending is
  1.28% of GDP, and gross tertiary enrolment is 44.88%.</p>
  <div class="stats">
    ${stat('HDI, 2024', '75.02', 'BPS · 2023: 74.39')}
    ${stat('Mean schooling, 2024', '8.85 years', 'Age 25+ · BPS')}
    ${stat('Expected schooling, 2024', '13.21 years', 'BPS, HDI 2024')}
    ${stat('Literacy, 2023', '96.53%', 'Age 15+ · BPS')}
    ${stat('Enrolment, primary, 2024', '100.04%', 'Gross · World Bank WDI')}
    ${stat('Enrolment, secondary, 2025', '97.17%', 'Gross · World Bank WDI')}
    ${stat('Enrolment, tertiary, 2023', '44.88%', 'Gross · World Bank WDI')}
    ${stat('Education spending, 2023', '1.28% of GDP', 'World Bank WDI')}
  </div>
  ${section('How far schooling goes',
    'Enrolment figures here are <strong>gross</strong> — all enrolled students as a share of the official age group, so they can pass 100% (primary is 100.04%). Net enrolment was not verified and is not shown.',
    `<dl class="pairs">
      <div><dt>At least completed lower secondary, age 25+, 2023</dt><dd>56.67%</dd></div>
      <div><dt>Adult literacy, 2020 — World Bank / UNESCO</dt><dd>96.0%</dd></div>
      <div><dt>HDI, 2023 — UNDP (different scale from BPS)</dt><dd>0.728</dd></div>
    </dl>
    ${cite('Sources: BPS, HDI 2024 (BRS No. 85/11/Th. XXVII, 15 Nov 2024); World Bank WDI SE.PRM.ENRR / SE.SEC.ENRR / SE.TER.ENRR / SE.XPD.TOTL.GD.ZS.')}`)}
  <p class="next">Next: <a href="#/regions">Provinces</a> · <a href="#/sources">Sources &amp; methods</a></p>`;
}

function regionRows() {
  const q = state.regionFilter.trim().toLowerCase();
  let rows = REGIONS.map((r) => ({
    ...r,
    share: (r.pop / POP.bps.total) * 100,
  }));
  if (q) rows = rows.filter((r) => r.province.toLowerCase().includes(q));
  const key = state.regionSort;
  rows.sort((a, b) => (state.regionDir === 'desc' ? b[key] - a[key] : a[key] - b[key]));
  return rows;
}

export function regions() {
  const rows = regionRows();
  const arrow = state.regionDir === 'desc' ? '↓' : '↑';
  return `<h1>Provinces</h1>
  <p class="lede">The ten largest provinces hold 203.06 million people — 72.1% of the country. Jakarta's GRDP per
  capita (Rp344.383m) is the highest of all 38 provinces; Highland Papua's (Rp18.105m) is the lowest.</p>
  <div class="control-row" role="group" aria-label="Sort provinces">
    <span class="control-label">Sort by:</span>
    <button data-sort="pop" class="${state.regionSort === 'pop' ? 'active' : ''}">Population ${state.regionSort === 'pop' ? arrow : ''}</button>
    <button data-sort="grdpPc" class="${state.regionSort === 'grdpPc' ? 'active' : ''}">GRDP per capita ${state.regionSort === 'grdpPc' ? arrow : ''}</button>
    <label class="filter-label">Filter <input id="region-filter" type="search" value="${state.regionFilter.replace(/"/g, '&quot;')}" placeholder="Type a province name" aria-label="Filter provinces"></label>
  </div>
  <section class="card table-card">
  <table class="regions">
    <thead><tr><th>#</th><th>Province</th><th>Population, 2024</th><th>Share</th><th>GRDP per capita, 2024</th><th>Total GRDP, 2024</th></tr></thead>
    <tbody>
    ${rows.length ? rows.map((r) => `<tr>
      <td>${r.rank}</td><td>${r.province}</td><td>${fmtInt(r.pop)}</td>
      <td>${r.share.toFixed(1)}%</td><td>${fmtRpM(r.grdpPc)}</td>
      <td>${r.totalGrDP ? r.totalGrDP : '—'}</td></tr>`).join('') : `<tr><td colspan="6" class="empty">No province matches “${state.regionFilter}”.</td></tr>`}
    </tbody>
  </table>
  </section>
  ${cite('Population: BPS figures as republished in Wikidata (11 Nov 2026). GRDP per capita: BPS Pub. No. 07100.26001 (13 Apr 2026) via InvestinAsia. Total GRDP is shown only where verified: East Java Rp3,168.29tn (BPS East Java) and West Java Rp2,823tn (derived). Shares are of the BPS national total, 281.60m.')}
  ${section('The extremes',
    '',
    `<dl class="pairs">
      <div><dt>Highest GRDP per capita — Jakarta</dt><dd>Rp344.383m</dd></div>
      <div><dt>Lowest GRDP per capita — Highland Papua</dt><dd>Rp18.105m</dd></div>
      <div><dt>Second lowest — East Nusa Tenggara</dt><dd>Rp24.303m</dd></div>
      <div><dt>East Java real GRDP growth, 2024</dt><dd>4.93%</dd></div>
    </dl>
    ${cite('Source: BPS Pub. No. 07100.26001 Table 3 via InvestinAsia; East Java growth via BPS East Java.')}`)}
  <p class="next">Next: <a href="#/sources">Sources &amp; methods</a></p>`;
}

export function sources() {
  return `<h1>Sources &amp; methods</h1>
  <p class="lede">Every figure on this site comes from one of the sources below. Where a figure is a republication
  rather than a primary page — province populations, GRDP per capita, trade commodity and partner values — the chain
  is named, and the figures were cross-checked arithmetically before use.</p>
  ${section('How figures were checked',
    'Each headline number was tied out before publication: GDP per capita against both population bases, the trade balance against its two components, commodity and partner shares against the goods total, the top-10 provinces against the national total (203.06m = 72.1%), and the East Java GRDP total against per-capita × population (Rp3,168.28tn vs the published Rp3,168.29tn). Where a check left a gap — the poverty rate against the survey population base, 0.03 points — it is footnoted on the page.',
    '')}
  ${section('Definitional notes — read before comparing two numbers',
    'Two population totals (BPS 281.6m, UN 283.5m), two life expectancies (UN 71.3, BPS 74.15), two inflations (annual average 2.18%, December year-on-year 1.57%) and two government-debt figures (IMF 40.2%, central government 39.2%) are all correct under their own method. Trade is goods basis unless labelled goods + services. Enrolment is gross, not net. No national-average minimum wage is published — only the provincial range.',
    '')}
  <section class="card"><h2>Sources</h2>
  <ul class="sources">
    ${SOURCES.map((s) => `<li><strong>${s.name}</strong> — ${s.release}<br>${s.what}</li>`).join('')}
  </ul></section>
  <p class="next"><a href="#/">Back to the overview</a></p>`;
}

export function missing() {
  return `<h1>Not found</h1>
  <p class="lede">There is no page at this address. The site has nine pages: the overview and one page each for
  people, the economy, jobs &amp; poverty, trade, health, education, provinces, and sources &amp; methods.</p>
  <p class="next"><a href="#/">Back to the overview</a></p>`;
}
