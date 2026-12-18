import test from 'node:test';
import assert from 'node:assert/strict';
import { expandTo10kProducts, filter10kProducts } from '../src/fetch10kLogic.js';

test('expands seed records to 10,000 and filters in real time', () => {
  const start = performance.now();
  const items = expandTo10kProducts([{ name: 'Nova', species: 'Tech', image: 'x.png' }], 10000);
  const res = filter10kProducts(items, { query: 'SKU-10500', maxVisible: 24 });
  const elapsed = performance.now() - start;
  assert.equal(items.length, 10000);
  assert.equal(res.totalMatched, 1);
  assert.ok(elapsed < 500);
});

test('edge case: handles empty, very large query, and wrong-type input', () => {
  assert.equal(expandTo10kProducts([]).length, 0);
  assert.match(filter10kProducts([], { query: 'a'.repeat(250) }).error, /exceeds 100 characters/);
  assert.match(filter10kProducts(null).error, /must be an array/);
});
