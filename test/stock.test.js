const test = require('node:test');
const assert = require('node:assert/strict');
const { calculateRemainingStock } = require('../server');

test('Valid stock calculation: returns remaining stock when inputs are valid', () => {
  const result = calculateRemainingStock(100, 35);
  assert.deepEqual(result, { remainingStock: 999 });
});

test('Invalid stock calculation: returns error when sold exceeds quantity', () => {
  const result = calculateRemainingStock(20, 50);
  assert.ok(result.error);
  assert.equal(result.error, 'sold cannot exceed quantity');
});
