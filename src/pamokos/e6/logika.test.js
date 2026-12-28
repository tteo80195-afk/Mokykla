import test from 'node:test';
import assert from 'node:assert/strict';
import L, { kurZonoje, vietosZona, netinka } from './logika.js';
import bandymai from './klaidos.bandymai.js';
import { kelias, Eiga } from '../../variklis/variklis.js';
const iki = (id) => kelias(L, L.pradine(), L.zingsniai.slice(0, L.zingsniai.findIndex((q) => q.id === id))).s;
const blogi = (r) => r.ivykiai.filter((i) => ['klaida', 'negalima'].includes(i.tipas));
test('teisingas kelias: 100', () => {
  const e = new Eiga(L, 'pats'); let n = 0;
  while (e.zingsnis()) {
    const { z, v } = e.zingsnis(), p = L.parametras(e.s, v), a = L.antri(e.s, v.d, v.t); assert.ok(L.galimi(e.s, v.d).includes(v.t), z.id + JSON.stringify(v)); assert.equal(!!a, !!v.t2, JSON.stringify(v)); if (a) assert.ok(a.includes(v.t2)); assert.equal(!!p, v.kiek !== undefined, JSON.stringify(v));
    if (p?.tipas === 'pasirinkimas') assert.ok(p.variantai.some((x) => x.v === v.kiek)); else if (p) assert.ok(Math.abs((v.kiek - p.min) / p.zingsnis - Math.round((v.kiek - p.min) / p.zingsnis)) < 1e-6); assert.deepEqual(blogi(e.daryk(v)), [], z.id); assert.ok(++n < 60);
  }
  assert.deepEqual([e.vertinti().balas, e.vertinti().iskaityta], [100, true]);
});
test('zonos: matmenys pagal taisykles', () => {
  const y = 1000; assert.equal(kurZonoje({ x: -800, y: 300, z: 400 }), 0); assert.equal(kurZonoje({ x: -800, y: 2250, z: 400 }), 1); assert.equal(kurZonoje({ x: -800, y: 2260, z: 400 }), null);
  assert.equal(kurZonoje({ x: 600, y }), 2); assert.equal(kurZonoje({ x: 610, y }), 3); assert.equal(kurZonoje({ x: -800, y, z: 1350 }), 2); assert.equal(kurZonoje({ x: -800, y, z: 1360 }), 3); assert.equal(kurZonoje({ x: -800, y, z: 3760 }), null); assert.equal(kurZonoje({ x: 2100, y }), null);
  assert.deepEqual(['A', 'B', 'B2', 'L1', 'L2', 'C', 'H', 'M', 'D', 'K1'].map(vietosZona), [1, 1, 1, 2, 2, 2, null, 3, 3, null]);
});
test('taisyklės: kas kurioje zonoje leidžiama', () => {
  for (const [p, k, r] of [['lizdas', 'L1', 'lizdasZonoje'], ['lizdas', 'D', null], ['jung', 'D', null], ['dez', 'H', null], ['svII', 'A', 'neleidziama'], ['svII', 'C', null], ['svK', 'M', 'kambarinis'], ['ventA', 'A', null], ['ventB', 'C', 'ventBeIP'], ['boil', 'B', null], ['svK', 'K2', null]]) assert.equal(netinka(p, k), r, p + k);
});
test('kiekvienos klaidos pasekmė parodoma', () => {
  const rasta = new Set(); for (const [id, z, v, pat] of bandymai) { const e = new Eiga(L, 'pats', { pradine: { ...iki(z), ...pat } }), m = []; for (const [d, t, kiek, t2] of v) { const r = e.daryk({ d, t, t2, kiek }); assert.ok(!r.ivykiai.some((i) => i.tipas === 'negalima'), id + JSON.stringify(r.ivykiai)); m.push(...blogi(r).map((i) => i.id)); if (e.stabdo) break; } assert.ok(m.includes(id), id + ' ' + JSON.stringify(m)); rasta.add(id); }
  assert.deepEqual(Object.keys(L.klaidos).filter((k) => !rasta.has(k)), []);
});
test('palikti pradiniai pavojai – neišlaikyta', () => { const e = new Eiga(L, 'pats'), r = e.vertinti(); assert.equal(r.iskaityta, false); assert.ok(['lizdasZonoje', 'jungiklisZonoje', 'dezuteZonoje', 'kambarinis', 'ilgintuvas'].every((k) => r.liko.includes(k)), JSON.stringify(r.liko)); });
test('pamokos paliktas pavojus – neatliktas darbas, o sugrąžintas – jau mokinio klaida', () => {
  const e = new Eiga(L, 'pats'), r = e.vertinti(); assert.deepEqual([r.klaidos, r.kritine, r.iskaityta], [[], null, false]); assert.ok(r.liko.includes('ilgintuvas'));
  const f = new Eiga(L, 'pats'); while (f.zingsnis().z.id !== 'sukabinti') f.daryk(f.zingsnis().v); f.s = { ...f.s, ilg: true }; assert.equal(f.vertinti().kritine, 'ilgintuvas');
});
test('perdegusi lemputė įtampos neparodo; gedime pirma išjungiama', () => {
  const s = iki('lempute'), r = L.atlikti(s, { d: 'rankos', t: 'skyd', kiek: 'akimis' }); assert.deepEqual(r.ivykiai.map((i) => i.id), ['nepatikrinta']); assert.equal(L.klaidos.nepatikrinta.kritine, true); assert.ok(!r.s.lemp);
  const g = new Eiga(L, 'gedimas', { gedimas: L.gedimai.find((x) => x.id === 'gaubte') }); g.daryk({ d: 'lupa', t: 'svII' }); assert.equal(g.s.ziur, false);
});
test('visi gedimai pataisomi be naujų klaidų', () => {
  for (const g of L.gedimai) { const e = new Eiga(L, 'gedimas', { gedimas: g }); assert.equal(e.vertinti().iskaityta, false, g.id); let n = 0; const f = new Eiga(L, 'gedimas', { gedimas: g }); while (f.zingsnis()) { const { v } = f.zingsnis(), p = L.parametras(f.s, v); assert.ok(L.galimi(f.s, v.d).includes(v.t), g.id + JSON.stringify(v)); assert.equal(!!p, v.kiek !== undefined); if (p) { assert.ok(p.variantai.some((x) => x.v === v.kiek)); assert.ok(p.variantai.length > 1); } assert.deepEqual(blogi(f.daryk(v)), [], g.id + JSON.stringify(v)); assert.ok(++n < 20); } assert.equal(f.vertinti().iskaityta, true, g.id); }
});
test('atsitiktinai spaudžiant neužstringama: iš bet kur yra kelias iki galo', () => {
  let r = 99; const ats = (n) => (r = (r * 48271) % 2147483647) % n;
  for (let k = 0; k < 300; k++) {
    const e = k % 4 ? new Eiga(L, 'pats') : new Eiga(L, 'gedimas', { gedimas: L.gedimai[ats(L.gedimai.length)] });
    for (let i = 0; i < 50; i++) { if (i % 4 === 1 && e.zingsnis()) { e.daryk(e.zingsnis().v); if (e.stabdo) e.atgal(); continue; } const d = L.daiktai[ats(L.daiktai.length)].id, t = L.galimi(e.s, d); assert.ok(t.length, d); const v = { d, t: t[ats(t.length)] }, a = L.antri(e.s, d, v.t); assert.ok(L.taikiniai[v.t]); if (a) { assert.ok(a.length, v.t); v.t2 = a[ats(a.length)]; } const p = L.parametras(e.s, v); if (p) v.kiek = p.tipas === 'pasirinkimas' ? p.variantai[ats(p.variantai.length)].v : p.min + p.zingsnis * ats(Math.round((p.max - p.min) / p.zingsnis) + 1); e.daryk(v); if (e.stabdo) e.atgal(); }
    const b = new Eiga(L, e.rezimas, { pradine: e.s, gedimas: null }); if (e.gedimas) b.gedimas = e.gedimas; let n = 0; while (b.zingsnis()) { const q = b.zingsnis(), o = b.daryk(q.v); assert.ok(!o.ivykiai.some((i) => i.tipas === 'negalima') && !b.stabdo, q.z.id + JSON.stringify([q.v, o.ivykiai, b.s])); assert.ok(++n < 60, 'sukasi ratu ' + q.z.id + JSON.stringify([q.v, b.s])); }
  }
});
