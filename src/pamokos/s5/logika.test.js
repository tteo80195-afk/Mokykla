import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import L, { SK, telpa, kritimas, nuotakoProc, grinduProc, praleidimai } from './logika.js';
import bandymai from './klaidos.bandymai.js';
import { kelias, Eiga, baigtaBusena } from '../../variklis/variklis.js';
const duom = JSON.parse(readFileSync(new URL('../../../data/pamokos/S5.json', import.meta.url)));
const iki = (id) => kelias(L, L.pradine(), L.zingsniai.slice(0, L.zingsniai.findIndex((q) => q.id === id))).s, ids = (r) => r.ivykiai.filter((i) => i.tipas === 'klaida').map((i) => i.id);
const tikrinkVeiksma = (s, v) => {
  assert.ok(L.galimi(s, v.d).includes(v.t), JSON.stringify(v)); assert.ok(L.taikiniai[v.t]);
  const p = L.parametras(s, v); assert.equal(!!p, v.kiek !== undefined, JSON.stringify(v));
  if (p?.variantai) assert.ok(p.variantai.some((x) => x.v === v.kiek), JSON.stringify(v));
  if (p?.tipas === 'slankiklis') { assert.ok(v.kiek >= p.min && v.kiek <= p.max && Math.abs((v.kiek - p.min) / p.zingsnis - Math.round((v.kiek - p.min) / p.zingsnis)) < 1e-9, JSON.stringify(v)); for (const x of [p.min, v.kiek, p.max]) { p.rodyti(x); if (p.piesinys) assert.match(p.piesinys(x), /^<svg/); } }
};
test('teisingas kelias: 100, žingsniai ir duomenys sutampa', () => {
  const e = new Eiga(L, 'pats'); let n = 0;
  while (e.zingsnis()) { const { z, v } = e.zingsnis(); tikrinkVeiksma(e.s, v); assert.deepEqual(e.daryk(v).ivykiai.filter((i) => ['klaida', 'negalima'].includes(i.tipas)), [], z.id); assert.ok(++n < 90); }
  assert.deepEqual([e.vertinti().balas, e.vertinti().iskaityta, L.bukle(e.s)], [100, true, []]);
  const yra = new Set(L.zingsniai.flatMap((z) => z.nr)); for (const q of duom.zingsniai) assert.ok(yra.has(q.nr), 'duomenų žingsnis ' + q.nr);
});
test('su pagalba: tas pats kelias be klaidų ir be sustabdymų', () => {
  const e = new Eiga(L, 'pagalba'); while (e.zingsnis()) { const { z, v } = e.zingsnis(); assert.deepEqual(ids(e.daryk(v)), [], z.id); assert.equal(e.stabdo, null, z.id); }
});
test('kiekvienos klaidos pasekmė parodoma, o po jos yra kelias iki galo', () => {
  const rasta = new Set();
  for (const [id, z, v, pat] of bandymai) {
    const e = new Eiga(L, 'pats', { pradine: { ...iki(z), ...pat } }), m = [];
    for (const [d, t, kiek] of v) { const r = e.daryk({ d, t, kiek }); assert.ok(!r.ivykiai.some((i) => i.tipas === 'negalima'), id + ' ' + d + ' ' + t + JSON.stringify(r.ivykiai)); m.push(...ids(r)); if (e.stabdo) break; }
    assert.ok(m.includes(id), id + ' ' + JSON.stringify(m)); rasta.add(id);
    const k = L.klaidos[id]; assert.ok(k.pav && k.pasekme && k.kodel && k.taisyti, id);
    if (k.kritine) { assert.ok(e.stabdo, id); e.atgal(); }
    // kelias pirmyn: nei aklavietės, nei naujo sustabdymo, o pabaigoje nelieka paslėptų klaidų
    if (pat?.lubos) continue;
    const b = new Eiga(L, 'pats', { pradine: e.s }); let n = 0;
    while (b.zingsnis()) { const q = b.zingsnis(), o = b.daryk(q.v); assert.ok(!o.ivykiai.some((i) => i.tipas === 'negalima') && !b.stabdo, id + ' ' + q.z.id + JSON.stringify([q.v, o.ivykiai])); assert.ok(++n < 140, id + ' sukasi ratu ' + q.z.id + JSON.stringify(b.s)); }
    assert.deepEqual(L.bukle(b.s), [], id);
  }
  assert.deepEqual(Object.keys(L.klaidos).filter((k) => !rasta.has(k)), []);
});
test('fizika: skaičiai iš šaltinių ir bandymas parodo tik tai, ką vanduo pasiekia', () => {
  assert.deepEqual(Object.keys(SK.trapai).filter(telpa), ['B', 'C']);
  assert.ok(nuotakoProc(SK.nuotMin * SK.trasa) >= 1.8 - 1e-9 && nuotakoProc(2.5) < 1.8);
  assert.ok(grinduProc(SK.nuolMin) >= 1 && grinduProc(SK.nuolMax) <= 2 && grinduProc(4) < 1 && grinduProc(10) > 2);
  assert.ok(kritimas(0) === 0 && kritimas(0.1) > 1 && kritimas(0.1) < kritimas(0.3) && kritimas(100) === SK.gylis);
  const s = iki('bandymas'); assert.deepEqual(praleidimai(s), []);
  assert.deepEqual(praleidimai({ ...s, aukst: 100 }), [], 'sienų aukščio užpylimas netikrina');
  assert.deepEqual(praleidimai({ ...s, manzT: false }), ['junge']);
});
test('gulsčiuko burbuliukas eina į aukštesnį galą', () => {
  const cx = (svg) => +svg.match(/ellipse cx="([\d.]+)"/)[1];
  for (const t of ['lygisX', 'lygisZ']) { const p = L.parametras({ ...L.pradine(), trapas: 'B' }, { d: 'gulsciukas', t }); assert.ok(cx(p.piesinys(2)) > 120 && cx(p.piesinys(-2)) < 120 && cx(p.piesinys(0)) === 120); }
});
test('uždrausti veiksmai paaiškinami, o ant nesančios dalies nieko neuždėsi', () => {
  const s = L.pradine();
  for (const d of L.daiktai) if (!L.galimi(s, d.id).length) assert.ok((L.kodelNe(s, d.id) || '').length > 15, d.id);
  for (const d of ['volelis', 'juosta', 'manzetes', 'manzeteT', 'silikonas', 'glaistas', 'plyteles', 'vamzdis', 'maisytuvas', 'ideklas']) assert.deepEqual(L.galimi(s, d), [], d);
  const r = L.atlikti(s, { d: 'volelis', t: 'sienos', kiek: 200 }); assert.equal(r.ivykiai[0].tipas, 'negalima'); assert.ok(r.ivykiai[0].tekstas.length > 15);
});
test('visi gedimai (≥ 4) pataisomi be naujų klaidų', () => {
  assert.ok(L.gedimai.length >= 4);
  for (const g of L.gedimai) {
    const a = new Eiga(L, 'gedimas', { gedimas: g }); assert.equal(a.vertinti().iskaityta, false, g.id); assert.equal(a.kritine, null, g.id);
    const e = new Eiga(L, 'gedimas', { gedimas: g }); let n = 0; assert.ok(e.zingsnis(), g.id);
    while (e.zingsnis()) { const v = e.zingsnis().v; tikrinkVeiksma(e.s, v); const r = e.daryk(v); assert.deepEqual(r.ivykiai.filter((i) => ['klaida', 'negalima'].includes(i.tipas)), [], g.id + JSON.stringify(v) + JSON.stringify(r.ivykiai)); assert.ok(++n < 60, g.id); }
    const r = e.vertinti(); assert.deepEqual([r.iskaityta, r.liko], [true, []], g.id);
  }
});
test('atsitiktinai spaudžiant neužstringama: iš bet kur yra kelias iki galo', () => {
  let r = 777; const ats = (n) => (r = (r * 48271) % 2147483647) % n;
  const pradzios = ['vanduoU', 'trapas', 'misinys', 'sandariklis', 'hi2', 'bandymas', 'plyteles', 'maisytuvas', 'galas'];
  for (let k = 0; k < 600; k++) {
    const e = new Eiga(L, 'pats', { pradine: iki(pradzios[k % pradzios.length]) });
    for (let i = 0; i < 60; i++) {
      if (i % 3 === 0 && e.zingsnis()) { e.daryk(e.zingsnis().v); if (e.stabdo) e.atgal(); continue; }
      const d = L.daiktai[ats(L.daiktai.length)].id, t = L.galimi(e.s, d);
      if (!t.length) { assert.ok(d === 'rankos' || L.kodelNe(e.s, d), d + JSON.stringify(e.s)); continue; }
      const v = { d, t: t[ats(t.length)] }, p = L.parametras(e.s, v); assert.ok(L.taikiniai[v.t], v.t);
      if (p) v.kiek = p.variantai ? p.variantai[ats(p.variantai.length)].v : p.min + p.zingsnis * ats(Math.round((p.max - p.min) / p.zingsnis) + 1);
      e.daryk(v); if (e.stabdo) e.atgal();
    }
    const b = new Eiga(L, 'pats', { pradine: e.s }); let n = 0;
    while (b.zingsnis()) { const q = b.zingsnis(), o = b.daryk(q.v); assert.ok(!o.ivykiai.some((i) => i.tipas === 'negalima') && !b.stabdo, q.z.id + JSON.stringify([q.v, o.ivykiai, b.s])); assert.ok(++n < 140, 'sukasi ratu ' + q.z.id + JSON.stringify([q.v, b.s])); }
    assert.deepEqual(L.bukle(b.s), [], 'liko klaidų ' + JSON.stringify(b.s));
  }
});
test('paslėptos klaidos savarankiškai pasimato baigus, o su pagalba – iš karto', () => {
  for (const [id, z, v] of [['uztvara', 'trapas', ['trapas', 'duobe', 'C']], ['nuotakas', 'nuotakas', ['vamzdis', 'trasa', 1]]]) {
    const a = new Eiga(L, 'pats', { pradine: iki(z) }); assert.deepEqual(ids(a.daryk({ d: v[0], t: v[1], kiek: v[2] })), []); assert.ok(a.vertinti().liko.includes(id), id);
    const b = new Eiga(L, 'pagalba', { pradine: iki(z) }); assert.deepEqual(ids(b.daryk({ d: v[0], t: v[1], kiek: v[2] })), [id]); assert.ok(b.stabdo);
  }
});
test('atgal ir iš naujo veikia, balas skaičiuojamas', () => {
  const e = new Eiga(L, 'pats'); e.daryk(e.zingsnis().v); assert.ok(e.atgal()); assert.deepEqual(e.s, L.pradine());
  assert.ok(baigtaBusena(L).plyt === 'gerai');
});
