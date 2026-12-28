import test from 'node:test';
import assert from 'node:assert/strict';
import L, { veikia, tinklas, PADETYS, BEN } from './logika.js';
import bandymai from './klaidos.bandymai.js';
import { kelias, Eiga, baigtaBusena } from '../../variklis/variklis.js';
const iki = (id) => kelias(L, L.pradine(), L.zingsniai.slice(0, L.zingsniai.findIndex((q) => q.id === id))).s, ids = (r) => r.ivykiai.filter((i) => i.tipas === 'klaida').map((i) => i.id);
const sviesa = (s, A, B) => tinklas(s, { ijungta: true, kl: { A, B } });
test('teisingas kelias: 100', () => {
  const e = new Eiga(L, 'pats'); let n = 0;
  while (e.zingsnis()) {
    const { z, v } = e.zingsnis(); assert.ok(L.galimi(e.s, v.d).includes(v.t), z.id + JSON.stringify(v)); if (v.t2) assert.ok(L.antri(e.s, v.d, v.t).includes(v.t2), JSON.stringify(v));
    const p = L.parametras(e.s, v); assert.equal(!!p, v.kiek !== undefined, JSON.stringify(v)); if (p) assert.ok(p.variantai.some((x) => x.v === v.kiek));
    assert.deepEqual(e.daryk(v).ivykiai.filter((i) => ['klaida', 'negalima'].includes(i.tipas)), [], z.id); assert.ok(++n < 80);
  }
  assert.deepEqual([e.vertinti().balas, e.vertinti().iskaityta], [100, true]);
});
test('kiekvienos klaidos pasekmė parodoma', () => {
  const rasta = new Set();
  for (const [id, z, v, pat] of bandymai) { const e = new Eiga(L, 'pats', { pradine: { ...iki(z), ...pat } }), m = []; for (const [d, t, kiek, t2] of v) { const r = e.daryk({ d, t, t2, kiek }); assert.ok(!r.ivykiai.some((i) => i.tipas === 'negalima'), id + JSON.stringify(r.ivykiai)); m.push(...ids(r)); if (e.stabdo) break; } assert.ok(m.includes(id), id + ' ' + JSON.stringify(m)); rasta.add(id); }
  assert.deepEqual(Object.keys(L.klaidos).filter((k) => !rasta.has(k)), []);
});
test('fizika: šviesa keičiasi nuo bet kurio klavišo, išjungus šviestuve fazės nelieka', () => {
  const s = baigtaBusena(L); assert.ok(veikia(s)); assert.equal(PADETYS.filter(([A, B]) => sviesa(s, A, B).sviesa > 0.9).length, 2);
  for (const [A, B] of PADETYS) { const n = sviesa(s, A, B); assert.ok(Math.abs(n.iL - n.iN) < 1e-3); if (n.sviesa < 0.1) assert.ok(Math.abs(n.v.SL) < 12, `${A}${B} ${n.v.SL}`); }
  // bet viena iš tarpinių gyslų įtampą turi visose padėtyse
  for (const [A, B] of PADETYS) { const n = sviesa(s, A, B); assert.ok(Math.max(n.v.aj, n.v.ap) > 200); }
});
test('fizika: neteisingos schemos daro tai, kas parašyta pasekmėse', () => {
  const s = baigtaBusena(L), su = (pat) => ({ ...structuredClone(s), ...pat }), dega = (x) => PADETYS.filter(([A, B]) => sviesa(x, A, B).sviesa > 0.5).length;
  // dvipolė schema: yra padėtis, kai nedega, o abu šviestuvo galai su faze; yra ir tokia, kai dega
  const dv = su({ jungtys: [['tL', 'ar', 'bj'], ['tN', 'aj', 'bp'], ['ap', 'sL'], ['br', 'sN'], ['tPE', 'sPE', 'ag', 'bg']] }); assert.ok(dega(dv) < 4);
  const nul = su({ jungtys: [['tL', 'sN'], ['tN', 'ar'], ['aj', 'bj'], ['ap', 'bp'], ['br', 'sL'], ['tPE', 'sPE', 'ag', 'bg']] }); assert.ok(PADETYS.some(([A, B]) => { const n = sviesa(nul, A, B); return n.sviesa < 0.1 && n.v.SL > 200; }));
  const be = su({ jungtys: s.jungtys.filter((q) => !q.includes('ap')) }); assert.equal(dega(be), 1);
  const tr = su({ jungtys: s.jungtys.filter((q) => !q.includes('aj')).map((q) => (q.includes('tN') ? [...q, 'aj'] : q)) }); assert.equal(PADETYS.filter(([A, B]) => sviesa(tr, A, B).aut.tikrai).length, 2);
  for (const k of ['A', 'B']) { const x = structuredClone(s), kt = ['1', '2', '3'].find((q) => q !== BEN[k]); [x.gn[k][BEN[k]], x.gn[k][kt]] = [x.gn[k][kt], x.gn[k][BEN[k]]]; assert.equal(veikia(x), false, k); }
});
test('visi gedimai pataisomi be naujų klaidų', () => {
  for (const g of L.gedimai) {
    const a = new Eiga(L, 'gedimas', { gedimas: g }); assert.equal(a.vertinti().iskaityta, false, g.id);
    const b = new Eiga(L, 'gedimas', { gedimas: g }); for (const t of ['klavA', 'klavB', 'klavA', 'klavB']) b.daryk({ d: 'rankos', t }); assert.deepEqual([[...b.klaidos.keys()], b.kritine], [[], null], g.id);
    for (const e of [new Eiga(L, 'gedimas', { gedimas: g }), b]) { let n = 0; assert.ok(e.zingsnis()); while (e.zingsnis()) { const v = e.zingsnis().v, r = e.daryk(v); assert.deepEqual(r.ivykiai.filter((i) => ['klaida', 'negalima'].includes(i.tipas)), [], g.id + JSON.stringify(v)); assert.ok(++n < 90, g.id); } assert.equal(e.vertinti().iskaityta, true, g.id); }
  }
});
test('atsitiktinai spaudžiant neužstringama: iš bet kur yra kelias iki galo', () => {
  let r = 777; const ats = (n) => (r = (r * 48271) % 2147483647) % n;
  for (let k = 0; k < 300; k++) {
    const e = new Eiga(L, 'pats');
    for (let i = 0; i < 70; i++) { if (i % 3 !== 1 && e.zingsnis()) { e.daryk(e.zingsnis().v); if (e.stabdo) e.atgal(); continue; } const d = L.daiktai[ats(L.daiktai.length)].id, t = L.galimi(e.s, d); if (!t.length) { assert.ok(d === 'rankos' || L.kodelNe(e.s, d), d); continue; } const v = { d, t: t[ats(t.length)] }, p = L.parametras(e.s, v), a = L.antri(e.s, d, v.t); assert.ok(L.taikiniai[v.t]); if (a?.length) v.t2 = a[ats(a.length)]; if (p) v.kiek = p.variantai[ats(p.variantai.length)].v; e.daryk(v); if (e.stabdo) e.atgal(); }
    const b = new Eiga(L, 'pats', { pradine: e.s }); let n = 0; while (b.zingsnis()) { const q = b.zingsnis(), o = b.daryk(q.v); assert.ok(!o.ivykiai.some((i) => i.tipas === 'negalima') && !b.stabdo, q.z.id + JSON.stringify([q.v, o.ivykiai, b.s])); assert.ok(++n < 120, 'sukasi ratu ' + q.z.id + JSON.stringify([q.v, b.s])); }
  }
});
