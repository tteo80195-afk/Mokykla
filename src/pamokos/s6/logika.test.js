import test from 'node:test';
import assert from 'node:assert/strict';
import L, { SK, slegisGerai, nuotekosGerai, reikia } from './logika.js';
import bandymai from './klaidos.bandymai.js';
import duom from '../../../data/pamokos/S6.json' with { type: 'json' };
import { kelias, Eiga, baigtaBusena } from '../../variklis/variklis.js';

const iki = (id) => kelias(L, L.pradine(), L.zingsniai.slice(0, L.zingsniai.findIndex((q) => q.id === id))).s, ids = (r) => r.ivykiai.filter((i) => i.tipas === 'klaida').map((i) => i.id);
const tikrinkParametra = (s, v) => {
  const p = L.parametras(s, v); assert.equal(!!p, v.kiek !== undefined, JSON.stringify(v));
  if (p?.tipas === 'pasirinkimas') assert.ok(p.variantai.some((x) => x.v === v.kiek), JSON.stringify(v));
  else if (p) assert.ok(v.kiek >= p.min - 1e-9 && v.kiek <= p.max + 1e-9 && Math.abs((v.kiek - p.min) / p.zingsnis - Math.round((v.kiek - p.min) / p.zingsnis)) < 1e-6, JSON.stringify(v));
};
const kiek = (p, ats) => (p.tipas === 'pasirinkimas' ? p.variantai[ats(p.variantai.length)].v : Math.round((p.min + p.zingsnis * ats(Math.round((p.max - p.min) / p.zingsnis) + 1)) * 10) / 10);

test('teisingas kelias: 100 balų, uždengta tik išbandžius ir nufotografavus', () => {
  const e = new Eiga(L, 'pats'); let n = 0, pries = null;
  while (e.zingsnis()) {
    const z = e.zingsnis(), v = z.v; assert.ok(L.galimi(e.s, v.d).includes(v.t), z.z.id + JSON.stringify(v)); tikrinkParametra(e.s, v);
    if (v.d === 'apdaila') pries = slegisGerai(e.s) && nuotekosGerai(e.s) && e.s.foto === 'gerai';
    const r = e.daryk(v); assert.deepEqual(r.ivykiai.filter((i) => ['klaida', 'negalima'].includes(i.tipas)), [], z.z.id + JSON.stringify(v)); assert.ok(++n < 80);
  }
  assert.equal(pries, true);
  assert.deepEqual([e.vertinti().balas, e.vertinti().iskaityta], [100, true]);
});
test('su pagalba teisingu keliu nė vienos klaidos ir nė vienas vėlesnis žingsnis nepadarytas anksčiau', () => {
  const e = new Eiga(L, 'pagalba'), p = L.pradine();
  while (e.zingsnis()) {
    const i = e.zingsnis().nr; assert.deepEqual(L.zingsniai.slice(i + 1).filter((z) => z.atlikta(e.s) && !z.atlikta(p)).map((z) => z.id), [], L.zingsniai[i].id);
    const v = e.zingsnis().v; e.daryk(v); assert.equal(e.stabdo, null, JSON.stringify(v)); assert.equal(e.klaidos.size, 0, JSON.stringify([v, [...e.klaidos]]));
  }
});
test('duomenų žingsniai, skaičiai, klaidos ir gedimai panaudoti', () => {
  const nr = new Set(L.zingsniai.flatMap((z) => z.nr));
  assert.deepEqual(duom.zingsniai.map((q) => q.nr).filter((n) => !nr.has(n)), []);
  for (const n of nr) assert.ok(duom.zingsniai.some((q) => q.nr === n), String(n));
  assert.equal(L.gedimai.length, duom.gedimai.length);
  assert.equal(SK.lankas, 80); assert.equal(SK.laikikliai, 1.2); assert.equal(SK.ilgisMax, 3); assert.equal(SK.bandymo, 1.5 * SK.darbinis);
  // duomenyse pažymėtos kritinės klaidos kritinės ir pamokoje
  for (const id of ['nuolydis', 'sukeisti', 'sriegine', 'sulenktas', 'beSlegio', 'stovas']) assert.equal(L.klaidos[id].kritine, true, id);
});
test('aukščio skaičiavimas: trapas vietoje B ir C telpa, D – netelpa', () => {
  const s = iki('aukstis'); assert.ok(reikia(s) <= SK.atsaka);
  assert.ok(reikia({ ...s, viet: { ...s.viet, T: 'D' }, nuol: { ...s.nuol, T: 2 } }) > SK.atsaka);
});
test('kiekvienos klaidos pasekmė parodoma', () => {
  const rasta = new Set();
  for (const [id, z, v, pat] of bandymai) {
    const e = new Eiga(L, 'pats', { pradine: { ...iki(z), ...pat } }), m = [];
    for (const [d, t, k] of v) { const veiksmas = { d, t, ...(k !== undefined && { kiek: k }) }; tikrinkParametra(e.s, veiksmas); const r = e.daryk(veiksmas); assert.ok(!r.ivykiai.some((i) => i.tipas === 'negalima'), id + JSON.stringify([veiksmas, r.ivykiai])); m.push(...ids(r)); if (e.stabdo) break; }
    if (!m.includes(id)) m.push(...e.vertinti().klaidos);
    assert.ok(m.includes(id), id + ' ' + JSON.stringify(m)); rasta.add(id);
  }
  assert.deepEqual(Object.keys(L.klaidos).filter((k) => !rasta.has(k)), []);
});
test('su pagalba kiekviena klaida pasirodo iš karto', () => {
  for (const [id, z, v, pat] of bandymai) {
    const e = new Eiga(L, 'pagalba', { pradine: { ...iki(z), ...pat } }), m = [];
    for (const [d, t, k] of v) { const r = e.daryk({ d, t, ...(k !== undefined && { kiek: k }) }); m.push(...ids(r)); if (e.stabdo) break; }
    assert.ok(m.includes(id), id + ' ' + JSON.stringify(m)); assert.ok(e.stabdo, id);
  }
});
test('visi gedimai pataisomi be naujų klaidų', () => {
  for (const g of L.gedimai) {
    const e = new Eiga(L, 'gedimas', { gedimas: g }); let n = 0; assert.ok(e.zingsnis(), g.id);
    while (e.zingsnis()) { const v = e.zingsnis().v; assert.ok(L.galimi(e.s, v.d).includes(v.t), g.id + JSON.stringify(v)); tikrinkParametra(e.s, v); const r = e.daryk(v); assert.deepEqual(r.ivykiai.filter((i) => ['klaida', 'negalima'].includes(i.tipas)), [], g.id + JSON.stringify(v)); assert.ok(++n < 40, g.id); }
    const r = e.vertinti(); assert.equal(r.iskaityta, true, g.id + JSON.stringify(r.liko));
  }
});
test('kiekvienam niekur netinkančiam daiktui pasakoma, kodėl; spaudžiant atsitiktinai neužstringama', () => {
  let r = 4242; const ats = (n) => (r = (r * 48271) % 2147483647) % n;
  for (let k = 0; k < 600; k++) {
    const e = new Eiga(L, 'pats', { pradine: k % 2 ? baigtaBusena(L) : null });
    for (let i = 0; i < 90; i++) {
      for (const q of L.daiktai) if (!L.galimi(e.s, q.id).length) assert.ok(L.kodelNe(e.s, q.id), q.id);
      if (i % 3 !== 1 && e.zingsnis()) { e.daryk(e.zingsnis().v); if (e.stabdo) e.atgal(); continue; }
      const d = L.daiktai[ats(L.daiktai.length)].id, t = L.galimi(e.s, d); if (!t.length) continue; const v = { d, t: t[ats(t.length)] }, p = L.parametras(e.s, v); assert.ok(L.taikiniai[v.t], v.t);
      if (p) v.kiek = kiek(p, ats);
      const q = e.daryk(v); assert.ok(!q.ivykiai.some((x) => x.tipas === 'negalima'), JSON.stringify([v, q.ivykiai, e.s])); if (e.stabdo) e.atgal();
    }
    const b = new Eiga(L, 'pats', { pradine: e.s }); let n = 0;
    while (b.zingsnis()) { const pask = b.zingsnis(); assert.ok(L.galimi(b.s, pask.v.d).includes(pask.v.t), pask.z.id + JSON.stringify([pask.v, b.s])); const q = b.daryk(pask.v); assert.ok(!q.ivykiai.some((i) => i.tipas === 'negalima'), pask.z.id + JSON.stringify([pask.v, q.ivykiai, b.s])); assert.ok(!b.stabdo, pask.z.id + JSON.stringify([pask.v, b.stabdo, b.s])); assert.ok(++n < 150, 'sukasi ratu ' + pask.z.id + JSON.stringify([pask.v, b.s])); }
  }
});
test('baigta būsena: išbandyta, nufotografuota, uždengta, vanduo atsuktas', () => { const s = baigtaBusena(L); assert.ok(s.uzd && s.vanduo && s.ciaupas && slegisGerai(s) && nuotekosGerai(s) && s.foto === 'gerai' && s.dur && s.schema === 'kol'); });
test('gedime kažką išardžius, „su pagalba“ kelias vis tiek pasiekia pabaigą', () => {
  for (const g of L.gedimai) {
    const e = new Eiga(L, 'gedimas', { gedimas: g }); let n = 0;
    for (const t of ['ventiliai', 'danga', 'linijos', 'atvP', 'atvT']) if (L.galimi(e.s, 'rankos').includes(t)) { if (t === 'linijos' && e.s.vanduo) e.daryk({ d: 'rankos', t: 'ventiliai' }); e.daryk({ d: 'rankos', t }); if (e.stabdo) e.atgal(); }
    while (e.zingsnis()) { const v = e.zingsnis().v; assert.ok(L.galimi(e.s, v.d).includes(v.t), g.id + JSON.stringify(v)); e.daryk(v); assert.equal(e.stabdo, null, g.id + JSON.stringify(v)); assert.ok(++n < 80, g.id); }
  }
});
test('naujoko radiniai 1, 2, 3, 5, 6, 17: žinutės sako tiesą ir ko trūksta', () => {
  const t = (s, d, taik, k) => L.atlikti(s, { d, t: taik, kiek: k }), inf = (r) => r.ivykiai.filter((i) => i.tipas === 'info').map((i) => i.tekstas).join(' ');
  const p0 = { ...L.pradine(), viet: { W: 'A', T: 'B', P: 'C' }, nuol: { W: 2, T: 2, P: 2 } };
  assert.match(t(p0, 'nuotakas', 'atvP').ivykiai.find((i) => i.id === 'beplano').rodmuo, /neišmatuotos rulete/);
  const wc = { ...L.pradine(), viet: { W: 'D', T: null, P: null } }; assert.doesNotMatch(inf(t(wc, 'planas', 'atvW', 2)), /telpa į ribas/);
  const b = iki('uzdengti'); assert.ok(b.prav);
  const be = t(b, 'rankos', 'atvP'); assert.match(inf(be), /pravala/);
  assert.doesNotMatch(inf(t({ ...b, prav: false }, 'apdaila', 'danga')), /dangtelis liko matomas/);
  const sl = { ...b, slegis: 4, lauk: false, uzd: false }; assert.match(inf(t(sl, 'laikrodis', 'manometras')), /nieko neįrodo/); assert.match(inf(t({ ...sl, lauk: true }, 'servetele', 'sujungimas')), /nieko neįrodo/);
  const l = { ...b, lin: null, iv: { P: null, D: null }, kol: true }; assert.equal(ids(t(l, 'vamzdis', 'linijos', 40))[0], 'sulenktas');
  const a = t({ ...L.pradine(), viet: { W: 'A', T: 'D', P: 'B' }, nuol: { W: 2, T: 2, P: 2 } }, 'planas', 'aukstis', 'gerai'); assert.doesNotMatch(inf(a), /mažink nuolydį/);
});
test('naujoko radiniai 18–21: žymėjimas nestabdo, rodmenys ir užduotys pasako, kas negerai', () => {
  const e = new Eiga(L, 'pats', { pradine: iki('ivadai') }), r = e.daryk({ d: 'zymeklis', t: 'ivP', kiek: 'sukeista' });
  assert.deepEqual([ids(r), e.stabdo, L.bukle(e.s).includes('sukeisti')], [[], null, false]);
  const l = L.atlikti({ ...iki('vamzdziai'), iv: { P: 'sukeista', D: 'gerai' } }, { d: 'vamzdis', t: 'linijos', kiek: 100 }); assert.deepEqual(ids(l), ['sukeisti']); assert.ok(L.bukle(l.s).includes('sukeisti'));
  const g = L.gedimai.find((x) => x.id === 'letai'), s = g.paruosti(structuredClone(baigtaBusena(L))); s.uzd = false;
  assert.equal(L.atlikti(s, { d: 'gulsciukas', t: 'atvP' }).ivykiai.find((i) => i.tipas === 'rodmuo').tekstas, 'nuolydis per mažas');
  const p = L.atlikti(L.atlikti(s, { d: 'rankos', t: 'atvP' }).s, { d: 'nuotakas', t: 'atvP' }); assert.match(p.ivykiai[0].tekstas, /netelpa į ribas/);
  for (const x of L.gedimai.filter((q) => q.id !== 'deme')) assert.match(x.uzduotis, /maišytuvas paleistas/, x.id); // „deme“ baigiasi meistro iškvietimu
});
test('telefono radiniai: „dėmė“ nesako, kad gedimas pašalintas; meistro žinutė dera su vandeniu', () => {
  const [a, b] = L.gedimai.find((x) => x.id === 'deme').pabaiga; assert.doesNotMatch(a + b, /Gedimas pašalintas/); assert.match(b, /dar nepašalintas/);
  const s = { ...baigtaBusena(L), deme: true }; assert.ok(s.vanduo); assert.match(L.atlikti(s, { d: 'rankos', t: 'meistras' }).ivykiai[0].tekstas, /užsuk buto ventilius/);
});
