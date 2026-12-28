import test from 'node:test';
import assert from 'node:assert/strict';
import L, { nuotekiai, SK } from './logika.js';
import { kelias, Eiga, baigtaBusena } from '../../variklis/variklis.js';
const ids = (r) => r.ivykiai.filter((i) => i.tipas === 'klaida').map((i) => i.id);
const iki = (id) => kelias(L, L.pradine(), L.zingsniai.slice(0, L.zingsniai.findIndex((q) => q.id === id))).s;
const po = (id) => kelias(L, L.pradine(), L.zingsniai.slice(0, L.zingsniai.findIndex((q) => q.id === id) + 1)).s;
const daryk = (s, ...v) => { const e = new Eiga(L, 'pats', { pradine: s }); let r; for (const [d, t, kiek, t2] of v) r = e.daryk({ d, t, kiek, t2 }); return { e, r, id: r ? ids(r) : [] }; };

test('teisingas kelias: išlaikyta 100, jokio nuotėkio', () => {
  const e = new Eiga(L, 'pats'); let n = 0;
  while (e.zingsnis()) { const v = e.zingsnis().v, r = e.daryk(v); assert.deepEqual(r.ivykiai.filter((i) => ['klaida', 'negalima'].includes(i.tipas)), [], JSON.stringify(v)); assert.ok(++n < 100); }
  assert.deepEqual([e.vertinti().balas, e.vertinti().iskaityta], [100, true]);
  assert.ok(Object.values(nuotekiai(e.s, true)).every((x) => x === 0));
});
test('kiekviena klaida pasiekiama ir turi pasekmę', () => {
  const rasta = new Set(), tik = (id, r) => { assert.ok(r.id.includes(id) || L.bukle(r.e.s).includes(id), id + ' ' + JSON.stringify(r.id) + JSON.stringify(L.bukle(r.e.s))); rasta.add(id); };
  tik('neuzsuktas', daryk(L.pradine(), ['raktas', 'ventK']));
  tik('beKibiro', daryk(iki('slegis'), ['raktas', 'ventK']));
  tik('atviras', daryk(iki('zarneles'), ['rankos', 'ventK', 'letai']));
  tik('zarneleReplemis', daryk(iki('maisytuvas'), ['raktas', 'mlK']));
  tik('zarneleLaisva', daryk(iki('zarneles'), ['zarnele', 'mlK', -0.5]));
  tik('bePado', daryk(iki('maisytuvas'), ['maisytuvas', 'anga']));
  tik('maisytuvasSukiojasi', daryk(iki('tvirtinti'), ['tvirtinimas', 'smeige'], ['vraktas', 'smeige', 0.125]));
  tik('keramika', daryk(iki('tvirtinti'), ['tvirtinimas', 'smeige'], ['vraktas', 'smeige', 1.5]));
  tik('sukeistos', daryk(iki('ventiliai'), ['tarpine', 'galasK'], ['rankos', 'galasK', 'prilaiko', 'ventS']));
  tik('susukta', daryk(iki('ventiliai'), ['tarpine', 'galasK'], ['rankos', 'galasK', 'sukasi', 'ventK']));
  tik('beTarpines', daryk(iki('ventiliai'), ['rankos', 'galasK', 'prilaiko', 'ventK']));
  tik('neuzverzta', daryk(iki('voztuvas'), ['vtarpine', 'skyle'], ['voztuvas', 'skyle'], ['vtarpine', 'skyleAp'], ['vverzle', 'skyleAp', 0]));
  tik('perverzta', daryk(po('ventiliai'), ['raktas', 'jK', 1]));
  tik('beVoztTarpines', daryk(iki('voztuvas'), ['voztuvas', 'skyle']));
  tik('beKugines', daryk(iki('sifonas'), ['sifonas', 'voztGalas', 4]));
  tik('kugineAtvirksciai', daryk(iki('sifonas'), ['kugine', 'sifGalas', 'atvirksciai']));
  tik('priesnuolydis', daryk(iki('sifonas'), ['kugine', 'sifGalas', 'gerai'], ['sifonas', 'voztGalas', -3]));
  tik('beSifono', daryk(iki('sifonas'), ['tiesus', 'voztGalas']));
  tik('beNuotekos', daryk(iki('sifonas'), ['rankos', 'ventS', 'letai'], ['rankos', 'svirtis']));
  tik('staigiai', daryk(iki('slegisBand'), ['rankos', 'ventS', 'staigiai']));
  tik('purkstukas', daryk(iki('purkstukas'), ['rankos', 'svirtis']));
  const np = iki('slegisBand'); np.plauta = { K: false, S: false }; tik('neplauta', daryk(np));
  assert.deepEqual(Object.keys(L.klaidos).filter((k) => !rasta.has(k)), []);
});
test('neužveržta jungtis varva, popierius tai parodo, priveržus – sausa', () => {
  const s = iki('slegisBand'); s.zv.K.sukta = 0;
  const { e, id } = daryk(s, ['rankos', 'ventS', 'letai'], ['rankos', 'ventK', 'letai'], ['popierius', 'jK']); assert.deepEqual(id, ['neuzverzta']); assert.ok(nuotekiai(e.s).ventK > 0);
  e.daryk({ d: 'raktas', t: 'jK', kiek: 0.25 }); assert.deepEqual(ids(e.daryk({ d: 'popierius', t: 'jK' })), []); assert.equal(e.s.sausa.jK, true);
});
test('sutraiškytos tarpinės priveržimas nepadeda – reikia naujos', () => {
  const { e } = daryk(po('ventiliai'), ['raktas', 'jK', 1], ['rankos', 'ventK', 'letai'], ['raktas', 'jK', 0.25]); assert.ok(nuotekiai(e.s).ventK > 0); assert.ok(L.bukle(e.s).includes('perverzta'));
});
test('užtvara ne mažesnė kaip 50 mm', () => { assert.ok(SK.uztvara >= SK.uztvaraMin); assert.equal(baigtaBusena(L).uztvara, SK.uztvara); });
test('visi gedimai pataisomi be naujų klaidų', () => {
  for (const g of L.gedimai) {
    const e = new Eiga(L, 'gedimas', { gedimas: g }); let n = 0; assert.ok(e.zingsnis());
    while (e.zingsnis()) { const v = e.zingsnis().v, r = e.daryk(v); const kl = r.ivykiai.filter((i) => ['negalima', 'klaida'].includes(i.tipas)); assert.deepEqual(kl, [], g.id + JSON.stringify(v)); assert.ok(++n < 80, g.id + JSON.stringify(v)); }
    const w = e.vertinti(); assert.equal(w.iskaityta, true, g.id + JSON.stringify(w));
  }
});
test('galimi taikiniai apima teisingą kelią, visi aprašyti', () => {
  let s = L.pradine();
  for (const { v } of kelias(L, s).veiksmai) {
    assert.ok(L.galimi(s, v.d).includes(v.t), JSON.stringify(v)); const a = L.antri(s, v.d, v.t); if (v.t2) assert.ok(a.includes(v.t2)); else assert.equal(a, null);
    const p = L.parametras(s, v); assert.equal(!!p, v.kiek !== undefined, JSON.stringify(v)); if (p?.tipas === 'pasirinkimas') assert.ok(p.variantai.some((x) => x.v === v.kiek)); else if (p) assert.ok(v.kiek >= p.min && v.kiek <= p.max); s = L.atlikti(s, v).s;
  }
  for (const d of L.daiktai) for (const q of [L.pradine(), iki('ventiliai'), s]) for (const t of L.galimi(q, d.id)) assert.ok(L.taikiniai[t], t);
});
test('atsitiktinai spaudžiant neužstringama', () => {
  let r = 777; const ats = (n) => (r = (r * 48271) % 2147483647) % n;
  for (let k = 0; k < 250; k++) {
    const e = new Eiga(L, 'pats');
    for (let i = 0; i < 80; i++) {
      if (i % 3 !== 1 && e.zingsnis()) { e.daryk(e.zingsnis().v); if (e.stabdo) e.atgal(); continue; }
      const d = L.daiktai[ats(L.daiktai.length)].id, t = L.galimi(e.s, d); if (!t.length) continue; const v = { d, t: t[ats(t.length)] }, a = L.antri(e.s, d, v.t); if (a?.length) v.t2 = a[ats(a.length)];
      const p = L.parametras(e.s, v); if (p) v.kiek = p.tipas === 'pasirinkimas' ? p.variantai[ats(p.variantai.length)].v : p.min + p.zingsnis * ats(Math.round((p.max - p.min) / p.zingsnis) + 1);
      e.daryk(v); if (e.stabdo) e.atgal();
    }
    let n = 0; while (e.zingsnis()) { const v = e.zingsnis().v; e.daryk(v); if (e.stabdo) e.tesk(); assert.ok(++n < 120, JSON.stringify(v) + JSON.stringify(e.s)); }
  }
});
