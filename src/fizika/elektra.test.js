import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from './elektra.js';
const arti = (a, b, t) => assert.ok(Math.abs(a - b) <= t, `${a} ≠ ${b} ± ${t}`);

test('laido varža ir įtampos kritimas', () => {
  arti(E.laidoVarza(100, 1.5), 1.21, 1e-9);
  // 10 A, 20 m, 1,5 mm²: 2·10·0,242 = 4,84 V
  const k = E.itamposKritimas(10, 20, 1.5);
  arti(k.voltai, 4.84, 1e-9); arti(k.procentai, 2.104, 0.001);
  assert.throws(() => E.laidoVarza(1, 3));
});
test('mazgų metodas: Omo dėsnis ir daliklis', () => {
  const { v, sroves } = E.spresti([{ a: 'L', b: 'PE', u: 230, r: 0.001 }, { a: 'L', b: 'X', r: 100 }, { a: 'X', b: 'PE', r: 130 }]);
  arti(v.X, 130, 0.01); arti(sroves[1], 1, 0.001); arti(sroves[0], -1, 0.001);
});
test('mazgų metodas: laisvas laidas per lempą turi fazės potencialą', () => {
  const { v } = E.spresti([{ a: 'L', b: 'PE', u: 230, r: 0.1 }, { a: 'L', b: 'X', r: 5290 }]);
  arti(v.X, 230, 0.1);
});
test('automatas B10: IEC 60898-1 taškai', () => {
  assert.equal(E.automatas(10, 10).gali, false);
  assert.equal(E.automatas(11.3, 10).gali, false);
  assert.equal(E.automatas(13, 10).tikrai, false);
  assert.equal(E.automatas(14.5, 10).tikrai, true);
  assert.equal(E.automatas(25.5, 10).laikas, 60);
  assert.equal(E.automatas(50, 10).laikas, 0.1);
  assert.equal(E.automatas(50, 10, 'C').laikas, 60);
});
test('nuotėkio relė 30 mA', () => {
  assert.equal(E.nuotekioRele(0.015).gali, false);
  assert.equal(E.nuotekioRele(0.02).tikrai, false);
  assert.equal(E.nuotekioRele(0.03).laikas, 0.3);
  assert.equal(E.nuotekioRele(-0.06).laikas, 0.15);
  assert.equal(E.nuotekioRele(0.23).laikas, 0.04);
});
test('srovė per kūną', () => {
  const s = E.srovePerKuna(230);
  arti(s.mA, 230, 0.001); assert.ok(s.pavojinga);
  assert.equal(E.srovePerKuna(0).pavojinga, false);
});
test('blogas kontaktas kaista kvadratu nuo srovės', () => arti(E.kontaktoGalia(16, 0.5), 128, 1e-9));
