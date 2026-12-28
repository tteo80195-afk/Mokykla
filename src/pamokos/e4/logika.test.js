import test from 'node:test';
import assert from 'node:assert/strict';
import L, { releSroves, NUOT, IDN } from './logika.js';
import bandymai from './klaidos.bandymai.js';
import { kelias, Eiga, baigtaBusena } from '../../variklis/variklis.js';
const iki = (id) => kelias(L, L.pradine(), L.zingsniai.slice(0, L.zingsniai.findIndex((q) => q.id === id))).s, ids = (r) => r.ivykiai.filter((i) => i.tipas === 'klaida').map((i) => i.id);
test('teisingas kelias: 100', () => {
  const e = new Eiga(L, 'pats'); let n = 0;
  while (e.zingsnis()) { const z = e.zingsnis(), v = z.v; assert.ok(L.galimi(e.s, v.d).includes(v.t), z.z.id + JSON.stringify(v)); const p = L.parametras(e.s, v); assert.equal(!!p, v.kiek !== undefined, JSON.stringify(v)); if (p?.tipas === 'pasirinkimas') assert.ok(p.variantai.some((x) => x.v === v.kiek)); else if (p) assert.ok(v.kiek >= p.min && v.kiek <= p.max && Number.isInteger((v.kiek - p.min) / p.zingsnis)); const r = e.daryk(v); assert.deepEqual(r.ivykiai.filter((i) => ['klaida', 'negalima'].includes(i.tipas)), [], z.z.id + JSON.stringify(v)); assert.ok(++n < 80); }
  assert.deepEqual([e.vertinti().balas, e.vertinti().iskaityta], [100, true]);
});
test('kiekvienos klaidos pasekmė parodoma', () => {
  const rasta = new Set(); for (const [id, z, v, pat] of bandymai) { const e = new Eiga(L, 'pats', { pradine: { ...iki(z), ...pat } }), m = []; for (const [d, t, kiek, t2] of v) { const r = e.daryk({ d, t, t2, kiek }); assert.ok(!r.ivykiai.some((i) => i.tipas === 'negalima'), id + JSON.stringify(r.ivykiai)); m.push(...ids(r)); if (e.stabdo) break; } if (!m.includes(id)) m.push(...e.vertinti().klaidos); assert.ok(m.includes(id), id + ' ' + JSON.stringify(m)); rasta.add(id); }
  assert.deepEqual(Object.keys(L.klaidos).filter((k) => !rasta.has(k)), []);
});
test('visi gedimai pataisomi be naujų klaidų, požymio atkūrimas neskaičiuojamas', () => {
  for (const g of L.gedimai) {
    const a = new Eiga(L, 'gedimas', { gedimas: g }); for (const t of ['nRele', 'nA3', 'nT', 'bApkr', 'nA1', 'nRele']) if (L.galimi(a.s, 'rankos').includes(t)) a.daryk({ d: 'rankos', t }); a.vertinti(); if (g.id === 'kvapas') assert.equal(a.kritine, 'kaista'); else assert.deepEqual([[...a.klaidos.keys()], a.kritine, a.stabdo], [[], null, null], g.id);
    const e = new Eiga(L, 'gedimas', { gedimas: g }); let n = 0; assert.ok(e.zingsnis()); while (e.zingsnis()) { const v = e.zingsnis().v, r = e.daryk(v); assert.deepEqual(r.ivykiai.filter((i) => ['klaida', 'negalima'].includes(i.tipas)), [], g.id + JSON.stringify(v)); assert.ok(++n < 90, g.id); }
    assert.equal(e.vertinti().iskaityta, true, g.id);
  }
});
test('atsitiktinai spaudžiant neužstringama: iš bet kur yra kelias iki galo', () => {
  let r = 4242; const ats = (n) => (r = (r * 48271) % 2147483647) % n;
  for (let k = 0; k < 300; k++) {
    const e = new Eiga(L, 'pats');
    for (let i = 0; i < 60; i++) { if (i % 3 !== 1 && e.zingsnis()) { e.daryk(e.zingsnis().v); if (e.stabdo) e.atgal(); continue; } const d = L.daiktai[ats(L.daiktai.length)].id, t = L.galimi(e.s, d); if (!t.length) continue; const v = { d, t: t[ats(t.length)] }, p = L.parametras(e.s, v); assert.ok(L.taikiniai[v.t]); if (p) v.kiek = p.tipas === 'pasirinkimas' ? p.variantai[ats(p.variantai.length)].v : p.min + p.zingsnis * ats(Math.round((p.max - p.min) / p.zingsnis) + 1); e.daryk(v); if (e.stabdo) e.atgal(); }
    const b = new Eiga(L, 'pats', { pradine: e.s }); let n = 0, pask; while (b.zingsnis()) { pask = b.zingsnis(); const q = b.daryk(pask.v); assert.ok(!q.ivykiai.some((i) => i.tipas === 'negalima'), pask.z.id + JSON.stringify([pask.v, q.ivykiai, b.s])); assert.ok(!b.stabdo, pask.z.id + JSON.stringify([pask.v, b.stabdo, b.s])); assert.ok(++n < 120, 'sukasi ratu ' + pask.z.id + JSON.stringify([pask.v, b.s])); }
  }
});
test('relės srovės: teisingai sujungus skirtumo nėra, nulį aplenkus – yra', () => {
  const s = baigtaBusena(L), q = releSroves(s); assert.ok(Math.abs(q.L - 8.7) < 0.2, String(q.L)); assert.ok(q.skirtumas < 0.001, String(q.skirtumas));
  for (const [i, k, t] of [[1, 'N', 'N0'], [1, 'N', 'PE'], [0, 'PE', 'N1']]) { const b = structuredClone(s); b.g[i][k] = t; assert.ok(releSroves(b).skirtumas > 0.03, k + t); }
  assert.ok(NUOT.reduce((a, b) => a + b) > IDN / 3); assert.ok(NUOT[0] + NUOT[1] < IDN / 3 && NUOT[2] + NUOT[3] < IDN / 3);
});
test('nustatytas gedimas: be skambučio ar priežasties neįskaitoma', () => {
  for (const g of L.gedimai) { const e = new Eiga(L, 'gedimas', { gedimas: g }); assert.equal(e.vertinti().iskaityta, false, g.id); }
});
test('stende: be kištuko ištraukimo ir trijų matavimų dirbti neleidžiama', () => {
  let s = kelias(L, L.pradine(), L.zingsniai.slice(0, L.zingsniai.findIndex((z) => z.id === 'kistukas'))).s; const kl = (v) => L.atlikti(s, v).ivykiai.filter((i) => i.tipas === 'klaida').map((i) => i.id), d = (d, t) => { s = L.atlikti(s, { d, t }).s; }, jun = { d: 'jungtuvas', t: 'v1' };
  assert.deepEqual(kl(jun), ['tinkle']); d('indikatorius', 'stG'); assert.equal(s.ind.st, false); d('rankos', 'kist'); assert.deepEqual(kl(jun), ['nepatikrinta']);
  d('indikatorius', 'stG'); assert.equal(s.ind.st, false); d('indikatorius', 'lizS'); d('indikatorius', 'stG'); assert.deepEqual(kl(jun), ['nepatikrinta']); d('indikatorius', 'lizS'); assert.deepEqual(kl(jun), []);
});
test('gedimas „automatas“: kelti į trumpąjį antrą kartą – klaida, ištraukus šildytuvą – ne', () => {
  const g = L.gedimai.find((x) => x.id === 'automatas'), kl = (r) => r.ivykiai.filter((i) => i.tipas === 'klaida').map((i) => i.id), k = { d: 'rankos', t: 'nA3' }, sild = { d: 'rankos', t: 'prSild' };
  const a = new Eiga(L, 'gedimas', { gedimas: g }); assert.deepEqual(kl(a.daryk(k)), []); assert.equal(a.s.n.a[3], false); assert.deepEqual(kl(a.daryk(k)), ['kelia']); assert.equal(a.s.n.a[3], false);
  a.daryk(sild); assert.deepEqual(kl(a.daryk(k)), []); assert.equal(a.s.n.a[3], true); assert.equal(a.s.z.rasta, true);
  const b = new Eiga(L, 'gedimas', { gedimas: g }); b.daryk(k); b.daryk(sild); assert.deepEqual(kl(b.daryk(k)), []); while (b.zingsnis()) b.daryk(b.zingsnis().v); assert.equal(b.vertinti().balas, 100);
});
