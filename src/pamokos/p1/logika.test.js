import test from 'node:test';
import assert from 'node:assert/strict';
import L, { SK, paskutine, gabalai, rastas, laisva, eilesKlaida } from './logika.js';
import bandymai from './klaidos.bandymai.js';
import { kelias, Eiga } from '../../variklis/variklis.js';
import { poslinkis, pletimasis } from '../../fizika/grindys.js';
const iki = (id) => kelias(L, L.pradine(), L.zingsniai.slice(0, L.zingsniai.findIndex((q) => q.id === id))).s;
const blogi = (r) => r.ivykiai.filter((i) => ['klaida', 'negalima'].includes(i.tipas));
const eik = (e, riba) => { let n = 0; while (e.zingsnis()) { const { z, v } = e.zingsnis(), p = L.parametras(e.s, v); assert.ok(L.galimi(e.s, v.d).includes(v.t), z.id + JSON.stringify(v)); assert.equal(!!p, v.kiek !== undefined, JSON.stringify(v)); if (p?.tipas === 'pasirinkimas') assert.ok(p.variantai.some((x) => x.v === v.kiek)); else if (p) assert.ok(v.kiek >= p.min && v.kiek <= p.max && Number.isInteger((v.kiek - p.min) / p.zingsnis)); assert.deepEqual(blogi(e.daryk(v)), [], z.id + JSON.stringify(v)); assert.ok(++n < riba); } return n; };
test('teisingas kelias: 100', () => { const e = new Eiga(L, 'pats'); eik(e, 60); assert.deepEqual([e.vertinti().balas, e.vertinti().iskaityta], [100, true]); });
test('planas: viso pločio pirma eilė palieka siaurą juostą', () => { assert.equal(paskutine(200), 40); assert.equal(paskutine(120), 120); });
test('raštas: visų eilių siūlės perstumtos bent 30 cm, gabalai ne trumpesni kaip 30 cm', () => {
  const r = rastas(kelias(L, L.pradine()).s); assert.equal(r.length, 9);
  r.forEach((st, i) => { assert.ok(Math.min(...gabalai(st)) >= SK.gabalas); assert.equal(gabalai(st).reduce((a, b) => a + b), 2980); if (i) assert.ok(poslinkis(gabalai(r[i - 1]), gabalai(st)) >= SK.poslinkis); });
  assert.equal(eilesKlaida(1200, 1200), 'siulesSutampa'); assert.equal(eilesKlaida(620, 40), 'trumpasGabalas'); assert.equal(eilesKlaida(1200, 620), null);
});
test('plėtimuisi užtenka vietos tik su tuščiu tarpu', () => { const s = kelias(L, L.pradine()).s; assert.ok(laisva(s) >= pletimasis(SK.L)); assert.equal(laisva({ ...s, tarp: 10 }), 0); assert.equal(laisva({ ...s, skyle: 22 }), 0); assert.equal(laisva({ ...s, tarpas: 0 }), 0); });
test('kiekvienos klaidos pasekmė parodoma', () => {
  const rasta = new Set(); for (const [id, z, v, pat] of bandymai) { const e = new Eiga(L, 'pats', { pradine: { ...iki(z), ...pat } }), m = []; for (const [d, t, kiek, t2] of v) { const r = e.daryk({ d, t, t2, kiek }); assert.ok(!r.ivykiai.some((i) => i.tipas === 'negalima'), id + JSON.stringify(r.ivykiai)); m.push(...blogi(r).map((i) => i.id)); if (e.stabdo) break; } m.push(...e.vertinti().liko); assert.ok(m.includes(id), id + ' ' + JSON.stringify(m)); rasta.add(id); }
  assert.deepEqual(Object.keys(L.klaidos).filter((k) => !rasta.has(k)), []);
});
test('po metų paslėptos klaidos pasirodo', () => {
  const b = kelias(L, L.pradine()).s, po = (pat) => blogi(L.atlikti({ ...structuredClone(b), metai: false, ...pat }, { d: 'rankos', t: 'kalend' })).map((i) => i.id);
  assert.deepEqual([po({}), po({ tarpas: 4 }), po({ tarp: 10 }), po({ siule: false }), po({ juoste: 'grindys' }), po({ skyle: 24 })], [[], ['beTarpo'], ['tarpikliaiPalikti'], ['siuleAtvira'], ['prieGrindu'], ['atremta']]);
});
test('visi gedimai pataisomi be naujų klaidų', () => { for (const g of L.gedimai) { const e = new Eiga(L, 'gedimas', { gedimas: g }); assert.equal(e.vertinti().iskaityta, false, g.id); const f = new Eiga(L, 'gedimas', { gedimas: g }), n = eik(f, 30); assert.ok(n > 2, g.id + n); assert.equal(f.vertinti().iskaityta, true, g.id); } });
test('atsitiktinai spaudžiant neužstringama: iš bet kur yra kelias iki galo', () => {
  let r = 99; const ats = (n) => (r = (r * 48271) % 2147483647) % n;
  for (let k = 0; k < 300; k++) {
    const e = k % 4 ? new Eiga(L, 'pats') : new Eiga(L, 'gedimas', { gedimas: L.gedimai[ats(L.gedimai.length)] });
    for (let i = 0; i < 60; i++) {
      if (i % 4 === 1 && e.zingsnis()) { e.daryk(e.zingsnis().v); if (e.stabdo) e.atgal(); continue; }
      const d = L.daiktai[ats(L.daiktai.length)].id, t = L.galimi(e.s, d); if (!t.length) { assert.ok(L.kodelNe(e.s, d), d); continue; }
      const v = { d, t: t[ats(t.length)] }, p = L.parametras(e.s, v); assert.ok(L.taikiniai[v.t], v.t); if (p) v.kiek = p.tipas === 'pasirinkimas' ? p.variantai[ats(p.variantai.length)].v : p.min + p.zingsnis * ats(Math.round((p.max - p.min) / p.zingsnis) + 1); e.daryk(v); if (e.stabdo) e.atgal();
    }
    const b = new Eiga(L, e.rezimas, { pradine: e.s }); if (e.gedimas) b.gedimas = e.gedimas; let n = 0;
    while (b.zingsnis()) { const q = b.zingsnis(), o = b.daryk(q.v); assert.ok(!o.ivykiai.some((i) => i.tipas === 'negalima') && !b.stabdo, q.z.id + JSON.stringify([q.v, o.ivykiai, b.s])); assert.ok(++n < 80, 'sukasi ratu ' + q.z.id + JSON.stringify([q.v, b.s])); }
  }
});
