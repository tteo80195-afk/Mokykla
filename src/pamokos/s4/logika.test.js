import test from 'node:test';
import assert from 'node:assert/strict';
import L, { isbandyta, nuotekis, SK } from './logika.js';
import bandymai from './klaidos.bandymai.js';
import duom from '../../../data/pamokos/S4.json' with { type: 'json' };
import { kelias, Eiga, baigtaBusena } from '../../variklis/variklis.js';

const iki = (id) => kelias(L, L.pradine(), L.zingsniai.slice(0, L.zingsniai.findIndex((q) => q.id === id))).s, ids = (r) => r.ivykiai.filter((i) => i.tipas === 'klaida').map((i) => i.id);
const tikrinkParametra = (s, v) => {
  const p = L.parametras(s, v); assert.equal(!!p, v.kiek !== undefined, JSON.stringify(v));
  if (p?.tipas === 'pasirinkimas') assert.ok(p.variantai.some((x) => x.v === v.kiek), JSON.stringify(v));
  else if (p) assert.ok(v.kiek >= p.min && v.kiek <= p.max && Number.isInteger((v.kiek - p.min) / p.zingsnis), JSON.stringify(v));
};

test('teisingas kelias: 100 balų, be nuotėkių, uždengta tik išbandžius', () => {
  const e = new Eiga(L, 'pats'); let n = 0, uzdengta = null;
  while (e.zingsnis()) {
    const z = e.zingsnis(), v = z.v; assert.ok(L.galimi(e.s, v.d).includes(v.t), z.z.id + JSON.stringify(v)); tikrinkParametra(e.s, v);
    if (v.d === 'plokste') uzdengta = isbandyta(e.s);
    const r = e.daryk(v); assert.deepEqual(r.ivykiai.filter((i) => ['klaida', 'negalima'].includes(i.tipas)), [], z.z.id + JSON.stringify(v)); assert.ok(++n < 80);
  }
  assert.equal(uzdengta, true);
  assert.deepEqual([e.vertinti().balas, e.vertinti().iskaityta], [100, true]);
  assert.deepEqual(Object.values(nuotekis(e.s)), [false, false, false, false]);
});
test('pirmas vandens darbas – užsukti ir išleisti slėgį, pabaigoje sandarumo bandymas prieš apdailą', () => {
  const z = L.zingsniai.map((q) => q.id), po = (a, b) => assert.ok(z.indexOf(a) < z.indexOf(b), a + ' prieš ' + b);
  po('uzsukti', 'vanduo'); po('vanduo', 'bandyti'); po('bandyti', 'plokste'); po('plokste', 'plyteles'); po('plyteles', 'kabinti'); po('kabinti', 'galas'); po('ieskoti', 'grezti');
  assert.equal(L.parametras(iki('vanduo'), { d: 'vamzdis', t: 'jungtisV' }).variantai.length, 3);
});
test('su pagalba teisingas kelias neparodo nė vienos klaidos', () => {
  const e = new Eiga(L, 'pagalba');
  while (e.zingsnis()) { const v = e.zingsnis().v; e.daryk(v); assert.equal(e.stabdo, null, JSON.stringify(v)); assert.equal(e.klaidos.size, 0, JSON.stringify([v, [...e.klaidos]])); }
});
test('su pagalba teisingu keliu nė vienas vėlesnis žingsnis neatrodo padarytas anksčiau laiko', () => {
  const Z = L.zingsniai, p = L.pradine(); let s = L.pradine();
  for (let n = 0; n < 100; n++) {
    const i = Z.findIndex((z) => !z.atlikta(s)); if (i < 0) return;
    assert.deepEqual(Z.slice(i + 1).filter((z) => z.atlikta(s) && !z.atlikta(p)).map((z) => z.id), [], `ties žingsniu ${Z[i].id}`);
    s = L.atlikti(s, Z[i].kitas(s)).s;
  }
  assert.fail('kelias nesibaigia');
});
test('visi duomenų žingsniai panaudoti, žingsnių numeriai teisingi', () => {
  const nr = new Set(L.zingsniai.flatMap((z) => z.nr));
  assert.deepEqual(duom.zingsniai.map((q) => q.nr).filter((n) => !nr.has(n)), []);
  for (const n of nr) assert.ok(duom.zingsniai.some((q) => q.nr === n), String(n));
  assert.equal(SK.smeiges, 180);
});
test('visi duomenų gedimai ir klaidos yra pamokoje', () => {
  assert.ok(L.gedimai.length >= 4);
  for (const t of ['bega', 'letai', 'slapia', 'juda', 'mygtukas']) assert.ok(L.gedimai.some((x) => x.id === t), t);
  for (const id of ['juodos', 'kreivas', 'gipsas', 'grezta', 'uzdengta', 'anga', 'beTarpines', 'perverzta', 'neistumta', 'netepta', 'pusiau']) assert.ok(L.klaidos[id], id);
  assert.equal(duom.klaidos.filter((k) => k.kritine).length > 0, true);
  for (const id of ['gipsas', 'grezta', 'uzdengta', 'beTarpines', 'perverzta', 'neistumta', 'netepta']) assert.equal(L.klaidos[id].kritine, true, id);
});
test('kiekvienos klaidos pasekmė parodoma', () => {
  const rasta = new Set();
  for (const [id, z, v, pat] of bandymai) {
    const e = new Eiga(L, 'pats', { pradine: { ...iki(z), ...pat } }), m = [];
    for (const [d, t, kiek, t2] of v) { const veiksmas = { d, t, t2, ...(kiek !== undefined && { kiek }) }; const r = e.daryk(veiksmas); assert.ok(!r.ivykiai.some((i) => i.tipas === 'negalima'), id + JSON.stringify([veiksmas, r.ivykiai])); m.push(...ids(r)); if (e.stabdo) break; }
    if (!m.includes(id)) m.push(...e.vertinti().klaidos);
    assert.ok(m.includes(id), id + ' ' + JSON.stringify(m)); rasta.add(id);
  }
  assert.deepEqual(Object.keys(L.klaidos).filter((k) => !rasta.has(k)), []);
});
test('su pagalba kiekviena klaida pasirodo iš karto', () => {
  for (const [id, z, v] of bandymai) {
    const e = new Eiga(L, 'pagalba', { pradine: iki(z) }), m = [];
    for (const [d, t, kiek] of v) { const r = e.daryk({ d, t, ...(kiek !== undefined && { kiek }) }); m.push(...ids(r)); if (e.stabdo) break; }
    assert.ok(m.includes(id), id + ' ' + JSON.stringify(m)); assert.ok(e.stabdo, id);
  }
});
test('visi gedimai pataisomi be naujų klaidų, požymio atkūrimas neskaičiuojamas', () => {
  for (const g of L.gedimai) {
    const a = new Eiga(L, 'gedimas', { gedimas: g });
    for (const [d, t] of [['rankos', 'nuleidimas'], ['rankos', 'puodasT'], ['servetele', 'poPuodu']]) if (L.galimi(a.s, d).includes(t)) a.daryk({ d, t });
    a.vertinti(); assert.deepEqual([[...a.klaidos.keys()], a.kritine, a.stabdo], [[], null, null], g.id);
    const e = new Eiga(L, 'gedimas', { gedimas: g }); let n = 0; assert.ok(e.zingsnis(), g.id);
    while (e.zingsnis()) { const v = e.zingsnis().v; tikrinkParametra(e.s, v); const r = e.daryk(v); assert.deepEqual(r.ivykiai.filter((i) => ['klaida', 'negalima'].includes(i.tipas)), [], g.id + JSON.stringify(v)); assert.ok(++n < 40, g.id); }
    assert.equal(e.vertinti().iskaityta, true, g.id);
  }
});
test('atsitiktinai spaudžiant neužstringama: iš bet kur yra kelias iki galo', () => {
  let r = 4242; const ats = (n) => (r = (r * 48271) % 2147483647) % n;
  for (let k = 0; k < 500; k++) {
    const e = new Eiga(L, 'pats', { pradine: k % 2 ? baigtaBusena(L) : null });
    for (let i = 0; i < 90; i++) {
      if (i % 3 !== 1 && e.zingsnis()) { e.daryk(e.zingsnis().v); if (e.stabdo) e.atgal(); continue; }
      const d = L.daiktai[ats(L.daiktai.length)].id, t = L.galimi(e.s, d); if (!t.length) continue; const v = { d, t: t[ats(t.length)] }, p = L.parametras(e.s, v); assert.ok(L.taikiniai[v.t], v.t);
      if (p) v.kiek = p.tipas === 'pasirinkimas' ? p.variantai[ats(p.variantai.length)].v : p.min + p.zingsnis * ats(Math.round((p.max - p.min) / p.zingsnis) + 1);
      const q = e.daryk(v); assert.ok(!q.ivykiai.some((x) => x.tipas === 'negalima'), JSON.stringify([v, q.ivykiai, e.s])); if (e.stabdo) e.atgal();
    }
    const b = new Eiga(L, 'pats', { pradine: e.s }); let n = 0;
    while (b.zingsnis()) { const pask = b.zingsnis(); assert.ok(L.galimi(b.s, pask.v.d).includes(pask.v.t), pask.z.id + JSON.stringify([pask.v, b.s])); const q = b.daryk(pask.v); assert.ok(!q.ivykiai.some((i) => i.tipas === 'negalima'), pask.z.id + JSON.stringify([pask.v, q.ivykiai, b.s])); assert.ok(!b.stabdo, pask.z.id + JSON.stringify([pask.v, b.stabdo, b.s])); assert.ok(++n < 150, 'sukasi ratu ' + pask.z.id + JSON.stringify([pask.v, b.s])); }
  }
});
test('baigta būsena: vanduo įjungtas, puodas pakabintas, anga palikta', () => { const s = baigtaBusena(L); assert.ok(s.iv && s.puodas && s.plokste === 'dvi' && s.plokstele === 'gerai' && s.kamp === 100 && !s.bandJ); });
