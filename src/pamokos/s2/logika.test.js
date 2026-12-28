import test from 'node:test';
import assert from 'node:assert/strict';
import L, { nuotekiai, SK, ILGIS } from './logika.js';
import bandymai from './klaidos.bandymai.js';
import { kelias, Eiga, baigtaBusena } from '../../variklis/variklis.js';
const iki = (id) => kelias(L, L.pradine(), L.zingsniai.slice(0, L.zingsniai.findIndex((q) => q.id === id))).s, ids = (r) => r.ivykiai.filter((i) => i.tipas === 'klaida').map((i) => i.id);
test('teisingas kelias: 100, sausa', () => {
  const e = new Eiga(L, 'pats'); let n = 0;
  while (e.zingsnis()) { const z = e.zingsnis(), v = z.v; assert.ok(L.galimi(e.s, v.d).includes(v.t), z.z.id + JSON.stringify(v)); const p = L.parametras(e.s, v); assert.equal(!!p, v.kiek !== undefined, JSON.stringify(v)); if (p?.tipas === 'pasirinkimas') assert.ok(p.variantai.some((x) => x.v === v.kiek)); else if (p) assert.ok(v.kiek >= p.min && v.kiek <= p.max && Number.isInteger((v.kiek - p.min) / p.zingsnis)); const r = e.daryk(v); assert.deepEqual(r.ivykiai.filter((i) => ['klaida', 'negalima'].includes(i.tipas)), [], z.z.id + JSON.stringify(v)); assert.ok(++n < 80); }
  assert.deepEqual([e.vertinti().balas, e.vertinti().iskaityta], [100, true]); assert.ok(Object.values(nuotekiai(e.s)).every((x) => x === 0)); assert.ok(ILGIS > SK.a + SK.b);
});
test('kiekvienos klaidos pasekmė parodoma', () => {
  const rasta = new Set(); for (const [id, z, v, pat] of bandymai) { const e = new Eiga(L, 'pats', { pradine: { ...iki(z), ...pat } }), m = []; for (const [d, t, kiek, t2] of v) { const r = e.daryk({ d, t, t2, kiek }); assert.ok(!r.ivykiai.some((i) => i.tipas === 'negalima'), id + JSON.stringify(r.ivykiai)); m.push(...ids(r)); if (e.stabdo) break; } if (!m.includes(id)) m.push(...e.vertinti().klaidos); assert.ok(m.includes(id), id + ' ' + JSON.stringify(m)); rasta.add(id); }
  assert.deepEqual(Object.keys(L.klaidos).filter((k) => !rasta.has(k)), []);
});
test('visi gedimai pataisomi be naujų klaidų, požymio atkūrimas neskaičiuojamas', () => {
  for (const g of L.gedimai) {
    const a = new Eiga(L, 'gedimas', { gedimas: g }); for (const t of ['ventN', 'manometras']) if (L.galimi(a.s, 'rankos').includes(t)) a.daryk({ d: 'rankos', t }); a.vertinti(); assert.deepEqual([[...a.klaidos.keys()], a.kritine, a.stabdo], [[], null, null], g.id);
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
test('baigta būsena: vanduo įjungtas, uždengta su durelėmis', () => { const s = baigtaBusena(L); assert.ok(s.iv && s.apd === 'dureles'); });
test('nesupresuota mova pastumiama ar nuimama ranka, darbas neprarandamas (Naujoko M31)', () => {
  const e = new Eiga(L, 'pagalba', { pradine: iki('istumti') }), n = structuredClone(e.s.n); e.daryk({ d: 'rankos', t: 'mova', kiek: 40 });
  assert.equal(e.zingsnis().z.id, 'istumti'); assert.deepEqual(e.zingsnis().v, { d: 'rankos', t: 'ivoreK', kiek: 100 }); assert.ok(e.zingsnis().z.dabar(e.s));
  assert.equal(L.atlikti(e.s, { d: 'zirkles', t: 'jungMova' }).ivykiai[0].tipas, 'negalima');
  const b = L.atlikti(e.s, { d: 'rankos', t: 'jungMova' }).s; assert.equal(b.jung, null); assert.deepEqual(b.n, n); assert.equal(b.sen.kal, true);
  e.daryk(e.zingsnis().v); assert.deepEqual(e.zingsnis().v, { d: 'rankos', t: 'galasA', kiek: 100 }); assert.deepEqual(e.s.n, n);
});
