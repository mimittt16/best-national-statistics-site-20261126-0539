// Session state for Nusantara Atlas. The visitor's choices live here for
// the visit only: which population basis the figures use, which economy
// chart is shown, and how the regions table is sorted and filtered.
// Nothing is stored in the browser; closing the page resets everything.

export const state = {
  // 'bps' (281.6m) or 'un' (283.5m). Every derived figure re-labels itself.
  basis: 'bps',
  // Economy chart metric: 'growth' or 'inflation'.
  econMetric: 'growth',
  // Regions table: 'pop' or 'grdpPc'; 'asc' or 'desc'.
  regionSort: 'pop',
  regionDir: 'desc',
  regionFilter: '',
};

export function setBasis(basis) {
  if (basis === 'bps' || basis === 'un') state.basis = basis;
}

export function setEconMetric(metric) {
  if (metric === 'growth' || metric === 'inflation') state.econMetric = metric;
}

export function setRegionSort(key) {
  if (state.regionSort === key) {
    state.regionDir = state.regionDir === 'desc' ? 'asc' : 'desc';
  } else {
    state.regionSort = key;
    state.regionDir = 'desc';
  }
}
