// Entry point: wires the search box, the category / store / discount
// filters, the sort order and the true-deals toggle to the deal list,
// then renders the list sorted by biggest discount first.
import { DEALS } from './deals.js';
import { filterDeals, sortDeals, uniqueValues } from './filters.js';
import { renderDeals, renderStats } from './render.js';

const grid = document.getElementById('deal-grid');
const stats = document.getElementById('stats');
const search = document.getElementById('search');
const category = document.getElementById('category');
const store = document.getElementById('store');
const minDiscount = document.getElementById('min-discount');
const sort = document.getElementById('sort');
const trueOnly = document.getElementById('true-only');

function fillSelect(select, values) {
  for (const value of values) {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  }
}

fillSelect(category, uniqueValues(DEALS, 'category'));
fillSelect(store, uniqueValues(DEALS, 'store'));

// A filtered view can be shared as a link: ?q=headphones&category=Audio
// &store=Amazon&min=50&sort=price-low&true=1 pre-fills the controls.
const params = new URLSearchParams(location.search);
if (params.get('q')) search.value = params.get('q');
if (params.get('category')) category.value = params.get('category');
if (params.get('store')) store.value = params.get('store');
if (params.get('min')) minDiscount.value = params.get('min');
if (params.get('sort')) sort.value = params.get('sort');
if (params.get('true') === '1') trueOnly.checked = true;

function refresh() {
  const shown = sortDeals(
    filterDeals(DEALS, {
      query: search.value,
      category: category.value,
      store: store.value,
      minDiscount: minDiscount.value,
      trueOnly: trueOnly.checked,
    }),
    sort.value,
  );
  renderDeals(grid, shown);
  renderStats(stats, shown, DEALS.length);
}

for (const control of [search, category, store, minDiscount, sort, trueOnly]) {
  control.addEventListener('input', refresh);
  control.addEventListener('change', refresh);
}

refresh();
