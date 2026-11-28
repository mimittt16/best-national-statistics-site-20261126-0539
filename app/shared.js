// One place where the pages get everything they need: the figures, the
// session state, the formatters, and the charts. Pages import from here so
// no page has to know which file holds which helper.

import { ECONOMY, EDUCATION, HEALTH, JOBS, META, POP, REGIONS, REGION_NOTES, SERIES, SOURCES, TRADE } from './data.js';
export { ECONOMY, EDUCATION, HEALTH, JOBS, META, POP, REGIONS, REGION_NOTES, SERIES, SOURCES, TRADE };
import { setBasis, setEconMetric, setRegionSort, state } from './state.js';
export { setBasis, setEconMetric, setRegionSort, state };
export { barList, donut, lineChart } from './charts.js';

const commas = (n) => n.toLocaleString('en-US');

export const fmtInt = (n) => commas(Math.round(n));
export const fmtMillions = (n) => commas(Math.round(n / 1e6)) + 'm';
export const fmtPct = (n, dp = 2) => n.toFixed(dp) + '%';
export const fmtRp = (n) => 'Rp' + commas(n);
export const fmtRpM = (n) => 'Rp' + n.toFixed(2) + 'm';
export const fmtUsdBn = (n) => 'US$' + n.toFixed(1) + 'bn';

export const basisLabel = () =>
  state.basis === 'bps' ? 'BPS projection' : 'UN / World Bank estimate';
export const popLabel = () =>
  state.basis === 'bps' ? POP.bps.label : POP.un.label;
export const popGrowth = () =>
  state.basis === 'bps' ? POP.bps.growth : POP.un.growth;
export const popDensity = () =>
  state.basis === 'bps' ? POP.bps.density : POP.un.density;
export const perCapitaUsd = () =>
  state.basis === 'bps' ? 'US$4,960' : 'US$4,925';

// A small "Source: … · year" line under a figure, kept identical in style
// on every page so a reader can always check where a number came from.
export const cite = (text) => `<p class="cite">${text}</p>`;
