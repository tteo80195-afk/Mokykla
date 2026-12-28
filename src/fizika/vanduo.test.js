import test from 'node:test';
import assert from 'node:assert/strict';
import * as V from './vanduo.js';
const arti = (a, b, t) => assert.ok(Math.abs(a - b) <= t, `${a} ≠ ${b} ± ${t}`);

test('vandens stulpelio slėgis', () => { arti(V.stulpelioSlegis(10000), 0.981, 1e-6); arti(V.uztvara(50).laikoPa, 490.5, 0.01); });
test('ištekėjimas auga pagal šaknį iš slėgio', () => {
  assert.equal(V.istekejimas(1, 0), 0);
  arti(V.istekejimas(1, 4) / V.istekejimas(1, 1), 2, 1e-9);
  arti(V.istekejimas(1, 3), 0.882, 0.001); // 0,6·1e-6·24,49 m/s·60000
});
test('sandūra: neužveržta varva, užveržta sandari, pertempta varva', () => {
  const s = (sukta, k = {}) => V.sandura({ sukta, ...k });
  assert.equal(s(0).sandari, false); assert.equal(s(0.25).sandari, true); assert.equal(s(0.875).sandari, false);
  assert.equal(s(0.25, { tarpine: false }).sandari, false);
  assert.equal(s(0.25, { taisyklinga: false }).sandari, false);
  assert.ok(V.nuotekis(s(0), 3) > 0); assert.equal(V.nuotekis(s(0.25), 3), 0);
  assert.ok(V.nuotekis(s(-1), 3) > V.nuotekis(s(0), 3));
});
test('nuolydis ir greitis', () => {
  arti(V.nuolydis(6, 300), 2, 1e-9);
  assert.equal(V.nuotekuGreitis(36, 0), 0); assert.equal(V.nuotekuGreitis(36, -2), 0);
  assert.ok(V.nuotekuGreitis(36, 4) > V.nuotekuGreitis(36, 2));
});
test('sifono užtvara', () => {
  assert.equal(V.uztvara(50, 400).islaiko, true); assert.equal(V.uztvara(50, 600).islaiko, false); assert.equal(V.uztvara(0).islaiko, false);
  assert.equal(V.uztvaraPoGaravimo(50, 60, 1), 0);
});
test('mišinys ir srautas', () => { arti(V.misinys(55, 10, 0.5), 32.5, 1e-9); arti(V.srautas(3), 6, 1e-9); assert.equal(V.srautas(0), 0); assert.equal(V.pilnejimoLaikas(6, 6), 60); });
