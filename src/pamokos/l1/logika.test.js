import test from 'node:test';
import assert from 'node:assert/strict';
import L, { SK, langas, tikrasTarpas, sraigtai } from './logika.js';
import bandymai from './klaidos.bandymai.js';
import { kelias, Eiga } from '../../variklis/variklis.js';
import { didziausiasTarpas } from '../../fizika/langas.js';
const iki = (id) => kelias(L, L.pradine(), L.zingsniai.slice(0, L.zingsniai.findIndex((q) => q.id === id))).s;
const blogi = (r) => r.ivykiai.filter((i) => ['klaida', 'negalima'].includes(i.tipas));
const eik = (e, riba) => { let n = 0; while (e.zingsnis()) { const { z, v } = e.zingsnis(), p = L.parametras(e.s, v); assert.ok(L.galimi(e.s, v.d).includes(v.t), z.id + JSON.stringify(v)); assert.equal(!!p, v.kiek !== undefined, JSON.stringify(v)); if (p?.tipas === 'pasirinkimas') assert.ok(p.variantai.some((x) => x.v === v.kiek)); else if (p) assert.ok(v.kiek >= p.min && v.kiek <= p.max && Number.isInteger((v.kiek - p.min) / p.zingsnis)); assert.deepEqual(blogi(e.daryk(v)), [], z.id + JSON.stringify(v)); assert.ok(++n < riba); } return n; };
test('teisingas kelias: 100', () => { const e = new Eiga(L, 'pats'); eik(e, 60); assert.deepEqual([e.vertinti().balas, e.vertinti().iskaityta], [100, true]); });
test('langas telpa siauriausioje vietoje, sraigtai – pagal atstumus', () => { const s = kelias(L, L.pradine()).s; assert.deepEqual(langas(s), { w: 1266, h: 1366 }); assert.equal(tikrasTarpas(s), 15); for (const l of Object.values(langas(s))) { const t = sraigtai(s, l); assert.ok(t[0] >= SK.kampMin && t[0] <= SK.kampMax); assert.ok(didziausiasTarpas(t) <= SK.zingsnis); assert.ok(didziausiasTarpas(sraigtai({ ...s, sraig: 'keturi' }, l)) > SK.zingsnis); } });
test('kiekvienos klaidos pasekmė parodoma', () => {
  const rasta = new Set(); for (const [id, z, v, pat] of bandymai) { const e = new Eiga(L, 'pats', { pradine: { ...iki(z), ...pat } }), m = []; for (const [d, t, kiek, t2] of v) { const r = e.daryk({ d, t, t2, kiek }); assert.ok(!r.ivykiai.some((i) => i.tipas === 'negalima'), id + JSON.stringify(r.ivykiai)); m.push(...blogi(r).map((i) => i.id)); if (e.stabdo) break; } m.push(...e.vertinti().liko); assert.ok(m.includes(id), id + ' ' + JSON.stringify(m)); rasta.add(id); }
  assert.deepEqual(Object.keys(L.klaidos).filter((k) => !rasta.has(k)), []);
});
test('po metų paslėptos klaidos pasirodo', () => {
  const b = kelias(L, L.pradine()).s, po = (pat) => blogi(L.atlikti({ ...structuredClone(b), metai: false, ...pat }, { d: 'rankos', t: 'kalend' })).map((i) => i.id);
  assert.deepEqual([po({}), po({ uzL: false }), po({ uzV: false }), po({ palL: 0 }), po({ pl: true }), po({ kal: false })], [[], ['putosSauleje'], ['juostos'], ['palange'], ['pleistaiPalikti'], ['beKaladeliu']]);
});
test('matavimas gulsčiuku nieko nesugadina', () => { const b = kelias(L, L.pradine()).s, r = L.atlikti(b, { d: 'gulsciukas', t: 'sonas' }); assert.equal(r.s.kr, b.kr); assert.equal(r.s.var2, b.var2); });
test('visi gedimai pataisomi be naujų klaidų', () => { for (const g of L.gedimai) { const e = new Eiga(L, 'gedimas', { gedimas: g }); assert.equal(e.vertinti().iskaityta, false, g.id); const f = new Eiga(L, 'gedimas', { gedimas: g }), n = eik(f, 45); assert.ok(n > 2, g.id + n); assert.equal(f.vertinti().iskaityta, true, g.id); } });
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
