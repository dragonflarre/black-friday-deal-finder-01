// Renders deal cards into the page. Each card shows everything a
// shopper needs to act: product, store, sale price against the usual
// price, the discount, how much is saved, the honest verdict, when the
// price was checked and where it was read, plus the store link.
import { discountPct, savedAmount, verdictFor } from './filters.js';
import { CHECKED_ON } from './deals.js';

export function money(n) {
  return '$' + n.toFixed(2).replace(/\.00$/, '');
}

function escapeHtml(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function cardHtml(deal) {
  const pct = discountPct(deal);
  const verdict = verdictFor(deal);
  return `<article class="card">
    <div class="card-top"><span class="store">${escapeHtml(deal.store)}</span><span class="category">${escapeHtml(deal.category)}</span></div>
    <h3>${escapeHtml(deal.product)}</h3>
    <div class="prices"><span class="sale">${money(deal.sale)}</span><span class="was">${money(deal.was)}</span><span class="pct">-${pct}%</span></div>
    <p class="save">You save ${money(savedAmount(deal))}</p>
    <p class="verdict ${verdict.cls}">${verdict.label}</p>
    <p class="note">${escapeHtml(deal.note)}</p>
    <p class="checked">Checked ${CHECKED_ON} &middot; via ${escapeHtml(deal.source)}</p>
    <a class="store-link" href="${escapeHtml(deal.url)}" target="_blank" rel="noopener">View at ${escapeHtml(deal.store)} &rarr;</a>
  </article>`;
}

export function renderDeals(container, deals) {
  if (!deals.length) {
    container.innerHTML = '<p class="empty">No deals match that search. Try a different word or clear a filter.</p>';
    return;
  }
  container.innerHTML = deals.map(cardHtml).join('');
}

export function renderStats(el, deals, total) {
  const pcts = deals.map(discountPct);
  const avg = deals.length ? Math.round(pcts.reduce((a, b) => a + b, 0) / deals.length) : 0;
  const best = deals.length ? Math.max(...pcts) : 0;
  el.innerHTML = `<strong>${deals.length}</strong> of ${total} deals shown &middot; average cut <strong>${avg}%</strong> &middot; deepest cut <strong>-${best}%</strong>`;
}
