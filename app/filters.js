// Filtering, searching and sorting for the deal list. Pure functions so
// the behaviour is easy to test: given the full deal array and the
// current controls, return the deals to show, in display order.

export function discountPct(deal) {
  return Math.round((1 - deal.sale / deal.was) * 100);
}

export function savedAmount(deal) {
  return Math.round((deal.was - deal.sale) * 100) / 100;
}

// Honest verdict from the size of the cut plus the note's evidence.
// A small cut on a rarely-discounted product is labelled routine, not
// dressed up as a bargain.
export function verdictFor(deal) {
  const pct = discountPct(deal);
  if (pct >= 50) return { label: 'True deal', cls: 'verdict-true' };
  if (pct >= 30) return { label: 'Strong deal', cls: 'verdict-strong' };
  if (pct >= 20) return { label: 'Solid deal', cls: 'verdict-solid' };
  return { label: 'Routine sale', cls: 'verdict-routine' };
}

export function filterDeals(deals, opts) {
  const q = (opts.query || '').trim().toLowerCase();
  return deals.filter((deal) => {
    if (q && !`${deal.product} ${deal.store} ${deal.category}`.toLowerCase().includes(q)) return false;
    if (opts.category && opts.category !== 'All' && deal.category !== opts.category) return false;
    if (opts.store && opts.store !== 'All' && deal.store !== opts.store) return false;
    if (opts.minDiscount && discountPct(deal) < Number(opts.minDiscount)) return false;
    if (opts.trueOnly && discountPct(deal) < 50) return false;
    return true;
  });
}

export function sortDeals(deals, mode) {
  const list = [...deals];
  if (mode === 'discount') return list.sort((a, b) => discountPct(b) - discountPct(a));
  if (mode === 'price-low') return list.sort((a, b) => a.sale - b.sale);
  if (mode === 'price-high') return list.sort((a, b) => b.sale - a.sale);
  if (mode === 'save-most') return list.sort((a, b) => savedAmount(b) - savedAmount(a));
  return list;
}

export function uniqueValues(deals, key) {
  return [...new Set(deals.map((deal) => deal[key]))].sort();
}
