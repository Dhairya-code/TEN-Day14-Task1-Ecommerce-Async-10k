/**
 * Expands fetched API seed records to N (default 10,000) product records safely.
 * @param {unknown} seedList
 * @param {number} [targetCount=10000]
 */
export function expandTo10kProducts(seedList, targetCount = 10000) {
  try {
    if (!Array.isArray(seedList) || seedList.length === 0) {
      return [];
    }
    const n = typeof targetCount === 'number' && targetCount > 0 ? Math.min(Math.floor(targetCount), 50000) : 0;
    const out = new Array(n);
    for (let i = 0; i < n; i++) {
      const base = seedList[i % seedList.length] || {};
      out[i] = {
        id: `SKU-${10000 + i}`,
        name: `${typeof base.name === 'string' ? base.name : 'Nova Item'} #${i + 1}`,
        category: typeof base.species === 'string' ? base.species : 'General',
        price: Number((24.99 + (i % 75) * 1.25).toFixed(2)),
        image: typeof base.image === 'string' ? base.image : ''
      };
    }
    return out;
  } catch (err) {
    console.error('[Expand10kError]', err);
    return [];
  }
}

/**
 * Filters 10,000+ records safely and returns a windowed slice.
 */
export function filter10kProducts(products, { query = '', maxVisible = 24, maxQueryLength = 100 } = {}) {
  if (!Array.isArray(products)) return { visible: [], totalMatched: 0, error: 'Dataset must be an array.' };
  const rawQuery = typeof query === 'string' ? query.trim() : '';
  if (rawQuery.length > maxQueryLength) {
    return { visible: [], totalMatched: 0, error: `Query exceeds ${maxQueryLength} characters.` };
  }
  const q = rawQuery.toLowerCase();
  const visible = [];
  let totalMatched = 0;
  for (let i = 0; i < products.length; i++) {
    const p = products[i];
    if (!p || typeof p !== 'object') continue;
    if (q && !`${p.id ?? ''} ${p.name ?? ''} ${p.category ?? ''}`.toLowerCase().includes(q)) continue;
    totalMatched++;
    if (visible.length < maxVisible) visible.push(p);
  }
  return { visible, totalMatched };
}
