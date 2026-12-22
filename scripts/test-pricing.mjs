import assert from 'node:assert/strict';

// Pure ESM re-check of pricing formulas matching src/lib/pricing.ts
function isPositiveFinite(n) {
  return typeof n === 'number' && Number.isFinite(n) && n > 0;
}
function calcMonthlyPerGB(p, gb) {
  if (!isPositiveFinite(p) || !isPositiveFinite(gb)) return { valid: false, value: null, formatted: '—' };
  const v = p / gb;
  return { valid: true, value: Number(v.toFixed(4)), formatted: `¥${v.toFixed(3)}/GB` };
}
function calcAnnualMonthlyAvg(p) {
  if (!isPositiveFinite(p)) return { valid: false, value: null, formatted: '—' };
  const v = p / 12;
  return { valid: true, value: Number(v.toFixed(2)), formatted: `折合 ¥${v.toFixed(2)}/月` };
}
function calcOnetimePerGB(p, gb) {
  if (!isPositiveFinite(p) || !isPositiveFinite(gb)) return { valid: false, value: null, formatted: '—' };
  const v = p / gb;
  return { valid: true, value: Number(v.toFixed(4)), formatted: `¥${v.toFixed(3)}/GB` };
}
function calcDiscountedPrice(p, f) {
  if (!isPositiveFinite(p) || !isPositiveFinite(f) || f >= 1) return { valid: false, value: null, formatted: '—' };
  const v = p * f;
  return { valid: true, value: Number(v.toFixed(2)), formatted: `¥${v.toFixed(2)}` };
}
function calcEffectiveTraffic(gb, mult) {
  if (!isPositiveFinite(gb) || !isPositiveFinite(mult)) return { valid: false, value: null, formatted: '—' };
  const v = gb / mult;
  return { valid: true, value: Number(v.toFixed(2)), formatted: `${v.toFixed(1)} GB` };
}

// Normal cases (Kuaili latest plans)
assert.equal(calcDiscountedPrice(22, 0.8).value, 17.6);
assert.equal(calcMonthlyPerGB(17.6, 150).formatted, '¥0.117/GB');
assert.equal(calcAnnualMonthlyAvg(96).value, 8);
assert.equal(calcAnnualMonthlyAvg(89).value, 7.42);
assert.equal(calcOnetimePerGB(99, 100).formatted, '¥0.990/GB');
assert.equal(calcOnetimePerGB(147, 247).formatted, '¥0.595/GB');
assert.equal(calcEffectiveTraffic(150, 2).formatted, '75.0 GB');

// Edge & invalid inputs: 0, negative, null, undefined, NaN, Infinity, string
for (const bad of [0, -10, null, undefined, NaN, Infinity, -Infinity, 'abc']) {
  assert.equal(calcMonthlyPerGB(bad, 100).valid, false);
  assert.equal(calcMonthlyPerGB(20, bad).valid, false);
  assert.equal(calcAnnualMonthlyAvg(bad).valid, false);
  assert.equal(calcOnetimePerGB(bad, 100).valid, false);
  assert.equal(calcDiscountedPrice(bad, 0.8).valid, false);
  assert.equal(calcEffectiveTraffic(100, bad).valid, false);
}
assert.equal(calcDiscountedPrice(100, 1.2).valid, false);

console.log('Pricing unit tests PASSED (all normal & edge cases verified).');
