import test from 'node:test';
import assert from 'node:assert/strict';
import { eile, atraiza, siules, poslinkis, paskutineEile, pletimasis, kauburys } from './grindys.js';
test('eilė: gabalai sudaro visą ilgį', () => { assert.deepEqual(eile(2980, 1200, 1200), [1200, 1200, 580]); assert.deepEqual(eile(2980, 620, 1200), [620, 1200, 1160]); assert.deepEqual(eile(2400, 1200, 1200), [1200, 1200]); for (const p of [300, 620, 777]) assert.equal(eile(2980, p, 1200).reduce((a, b) => a + b), 2980); });
test('atraiža tinka kitai eilei', () => { assert.equal(atraiza(eile(2980, 1200, 1200), 1200), 620); assert.equal(atraiza(eile(2980, 620, 1200), 1200), 40); });
test('siūlių perstūmimas', () => { assert.deepEqual(siules([1200, 1200, 580]), [1200, 2400]); assert.equal(poslinkis(eile(2980, 1200, 1200), eile(2980, 1200, 1200)), 0); assert.equal(poslinkis(eile(2980, 1200, 1200), eile(2980, 620, 1200)), 580); });
test('paskutinės eilės plotis', () => { assert.equal(paskutineEile(1640, 200, 200), 40); assert.equal(paskutineEile(1640, 120, 200), 120); assert.equal(paskutineEile(1600, 200, 200), 200); });
test('plėtimasis ir kauburys', () => { assert.equal(pletimasis(10000), 15); assert.equal(kauburys(1000, 0), 0); assert.equal(kauburys(1000, -2), 0); const h = kauburys(1000, 4.5); assert.ok(h > 40 && h < 42); // lanko ilgis su tokiu aukščiu iš tikrųjų 4,5 mm ilgesnis už stygą
  let L = 0; const y = (x) => 4 * h * (x / 1000) * (1 - x / 1000); for (let i = 0; i < 1000; i++) L += Math.hypot(1, y(i + 1) - y(i)); assert.ok(Math.abs(L - 1000 - 4.5) < 0.1); });
