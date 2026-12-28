import test from 'node:test';
import assert from 'node:assert/strict';
import L, { nuotekis, nuolydis, SK } from './logika.js';
import bandymai from './klaidos.bandymai.js';
import { kelias, Eiga, baigtaBusena } from '../../variklis/variklis.js';
const iki = (id) => kelias(L, L.pradine(), L.zingsniai.slice(0, L.zingsniai.findIndex((q) => q.id === id))).s, ids = (r) => r.ivykiai.filter((i) => i.tipas === 'klaida').map((i) => i.id);
test('teisingas kelias: 100, sausa', () => {
  const e = new Eiga(L, 'pats'); let n = 0;
  while (e.zingsnis()) { const z = e.zingsnis(), v = z.v; assert.ok(L.galimi(e.s, v.d).includes(v.t), z.z.id + JSON.stringify(v)); const p = L.parametras(e.s, v); assert.equal(!!p, v.kiek !== undefined, JSON.stringify(v)); if (p?.tipas === 'pasirinkimas') assert.ok(p.variantai.some((x) => x.v === v.kiek)); else if (p) assert.ok(v.kiek >= p.min && v.kiek <= p.max && Number.isInteger((v.kiek - p.min) / p.zingsnis)); const r = e.daryk(v); assert.deepEqual(r.ivykiai.filter((i) => ['klaida', 'negalima'].includes(i.tipas)), [], z.z.id + JSON.stringify(v)); assert.ok(++n < 80); }
  assert.deepEqual([e.vertinti().balas, e.vertinti().iskaityta], [100, true]); assert.ok(!nuotekis(e.s).A && !nuotekis(e.s).P); assert.ok(nuolydis(e.s) >= SK.nuolMin && nuolydis(e.s) <= SK.nuolMax);
});
test('kiekvienos klaidos pasekmė parodoma', () => {
  const rasta = new Set(); for (const [id, z, v, pat] of bandymai) { const e = new Eiga(L, 'pats', { pradine: { ...iki(z), ...pat } }), m = []; for (const [d, t, kiek, t2] of v) { const r = e.daryk({ d, t, t2, kiek }); assert.ok(!r.ivykiai.some((i) => i.tipas === 'negalima'), id + JSON.stringify(r.ivykiai)); m.push(...ids(r)); if (e.stabdo) break; } if (!m.includes(id)) m.push(...e.vertinti().klaidos); assert.ok(m.includes(id), id + ' ' + JSON.stringify(m)); rasta.add(id); }
  assert.deepEqual(Object.keys(L.klaidos).filter((k) => !rasta.has(k)), []);
});
test('visi gedimai pataisomi be naujų klaidų, požymio atkūrimas neskaičiuojamas', () => {
  for (const g of L.gedimai) {
    const a = new Eiga(L, 'gedimas', { gedimas: g }); for (const t of ['ciaupas', 'nuleidimas']) if (L.galimi(a.s, 'rankos').includes(t)) a.daryk({ d: 'rankos', t }); a.vertinti(); assert.deepEqual([[...a.klaidos.keys()], a.kritine, a.stabdo], [[], null, null], g.id);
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
test('baigta būsena: vanduo įjungtas, uždengta su durelėmis', () => { const s = baigtaBusena(L); assert.ok(s.iv && s.apd === 'dureles' && s.vozt === 'stacias'); });
test('naujoko radiniai M48–M59: burbuliukas, žiedas, apkaba, pravala, vamzdis, žinutės', async () => {
  const PZ = await import('./piesiniai.js'), cx = (x) => +/ellipse cx="([\d.]+)"/.exec(PZ.gulsciukas(x))[1];
  assert.ok(cx(3) < 120 && cx(-2) > 120, 'burbuliukas eina į aukštesnį galą');
  const t = (s, d, taik, kiek) => L.atlikti(s, { d, t: taik, kiek }), neg = (r) => r.ivykiai.find((i) => i.tipas === 'negalima')?.tekstas, inf = (r) => r.ivykiai.filter((i) => i.tipas === 'info').map((i) => i.tekstas).join(' ');
  assert.match(neg(t(iki('ziedas'), 'tepalas', 'movaA')), /žiedo nėra/);
  const b = iki('bandyti'); // surinkta, neišbandyta, vanduo užsuktas
  assert.match(neg(t(b, 'rankos', 'movaA')), /apkaba/); assert.equal(t(t(b, 'rankos', 'a1').s, 'rankos', 'movaA').s.ivest, false);
  assert.ok(ids(t({ ...b, iv: true }, 'rankos', 'pradzia')).includes('neuzsukta'));
  assert.ok(ids(t({ ...b, iv: true, prav: null }, 'rankos', 'ciaupas')).includes('atvira'), 'be pravalos vanduo išbėga');
  const p = iki('trisakis'); assert.match(neg(t(p, 'vamzdis', 'atvadas', 50)), /jau paruoštas/);
  const u = t(b, 'apdaila', 'siena', 'dureles').ivykiai.find((i) => i.id === 'uzdengta'); assert.match(u.rodmuo, /trūksta: vandens iš maišytuvo/);
  const l = t({ ...b, iv: true, nuol: 2 }, 'rankos', 'ciaupas'); assert.ok(ids(l).includes('mazasNuol')); assert.doesNotMatch(inf(l), /Vanduo nubėga/);
  for (const d of L.daiktai) if (!L.galimi(L.pradine(), d.id).length) assert.ok(L.kodelNe(L.pradine(), d.id), `kodelNe: ${d.id}`);
});
test('M75: matavimas gulsčiuku nesugadina įrengto nuolydžio', () => {
  const s = iki('bandyti'), p = L.parametras(s, { d: 'gulsciukas', t: 'galasP' });
  assert.ok(s.nuol > 0); assert.equal(p.pradzia, s.nuol, 'slankiklis prasideda nuo esamo nuolydžio');
  const r = L.atlikti({ ...s, band: { ...s.band, vanduo: true } }, { d: 'gulsciukas', t: 'galasP', kiek: s.nuol });
  assert.equal(r.s.nuol, s.nuol); assert.equal(r.s.band.vanduo, true, 'matavimas neanuliuoja bandymo');
  assert.ok(r.ivykiai.some((i) => i.tipas === 'rodmuo'));
});
test('faktai 4–5: DN 40 tinka, stačias trišakis į stovą virš grindų – ne klaida', () => {
  const p = L.parametras(iki('vamzdis'), { d: 'vamzdis', t: 'atvadas' });
  assert.ok(p.variantai.some((x) => x.v === 40), 'DN 40 galima pasirinkti');
  assert.ok(!L.bukle({ ...iki('bandyti'), dn: 40 }).includes('mazas'));
  const k = L.bukle({ ...iki('bandyti'), tris: '87' });
  assert.ok(!k.includes('status') && !('status' in L.klaidos));
});
test('„Pats“ su DN 40 ir su stačiu trišakiu (87°) baigiamas 100 – žingsniai priima tą patį, ką leidžia tekstas', () => {
  for (const [dn, tris] of [[40, '45'], [50, '87'], [40, '87']]) {
    const e = new Eiga(L, 'pats'); let n = 0;
    while (e.zingsnis()) {
      let v = e.zingsnis().v; if (v.d === 'vamzdis' && v.t === 'atvadas') v = { ...v, kiek: dn }; if (v.d === 'trisakis') v = { ...v, kiek: tris };
      const r = e.daryk(v); assert.deepEqual(r.ivykiai.filter((i) => ['klaida', 'negalima'].includes(i.tipas)), [], `${dn}/${tris} ${JSON.stringify(v)}`); assert.ok(++n < 80, `${dn}/${tris}: stringa ties ${e.zingsnis()?.z.id}`);
    }
    const x = e.vertinti(); assert.deepEqual([x.balas, x.iskaityta, e.s.dn, e.s.tris], [100, true, dn, tris]);
  }
});
