import test from 'node:test';
import assert from 'node:assert/strict';
import L, { tinklas, LAIDAI } from './logika.js';
import bandymai from './klaidos.bandymai.js';
import { kelias, Eiga, baigtaBusena } from '../../variklis/variklis.js';

const ids = (r) => r.ivykiai.filter((i) => i.tipas === 'klaida').map((i) => i.id);
const iki = (zid) => { const z = L.zingsniai, n = z.findIndex((q) => q.id === zid); return kelias(L, L.pradine(), z.slice(0, n)).s; };
const daryk = (s, ...v) => { const e = new Eiga(L, 'pats', { pradine: s }); let r; for (const [d, t, t2, kiek] of v) { r = e.daryk({ d, t, t2, kiek }); } return { e, r, id: r ? ids(r) : [] }; };

test('teisingas kelias: išlaikyta 100', () => {
  const e = new Eiga(L, 'pats'); let n = 0;
  while (e.zingsnis()) { const r = e.daryk(e.zingsnis().v); assert.deepEqual(r.ivykiai.filter((i) => ['klaida', 'negalima'].includes(i.tipas)), []); assert.ok(++n < 100); }
  const v = e.vertinti(); assert.equal(v.balas, 100); assert.equal(v.iskaityta, true);
});
test('grandinė: 10 W lempa, PE be srovės, išjungus kontaktai be įtampos', () => {
  const s = baigtaBusena(L), a = tinklas(s, { ijungta: true, on: true });
  assert.ok(Math.abs(a.galia - 10) < 0.1); assert.ok(Math.abs(a.skirtumas) < 1e-6); assert.equal(a.rel.gali, false); assert.equal(a.aut.gali, false);
  const b = tinklas(s, { ijungta: true, on: false }); assert.ok(Math.abs(b.v.SL) < 1); assert.equal(b.sviesa, 0);
});
test('sauga: kiekvienas praleistas žingsnis sustabdo', () => {
  assert.deepEqual(daryk(L.pradine(), ['zniples', 'dezute', null, 11]).id, ['neatjungta']);
  assert.deepEqual(daryk(iki('uzrakinti'), ['zniples', 'dezute', null, 11]).id, ['neuzrakinta']);
  for (const z of ['indPries', 'nera', 'indPo']) assert.deepEqual(daryk(iki(z), ['zniples', 'dezute', null, 11]).id, ['nepatikrinta'], z);
  assert.deepEqual(daryk(iki('valyti'), ['zniples', 'dezute', null, 11]).id, []);
  const { e } = daryk(L.pradine(), ['zniples', 'dezute', null, 11]); assert.equal(e.kritine, 'neatjungta'); assert.ok(e.stabdo); assert.equal(e.vertinti().iskaityta, false); e.atgal(); assert.equal(e.stabdo, null);
});
test('neteisingas automatas: indikatorius rodo 230 V', () => {
  const { r } = daryk(L.pradine(), ['rankos', 'autC'], ['indikatorius', 'tL', 'tN']); assert.equal(r.ivykiai.find((i) => i.tipas === 'rodmuo').tekstas, '230 V');
});
test('indikatorius nepatikrintas – nuliai neįskaitomi', () => {
  const { e } = daryk(iki('indPries'), ['indikatorius', 'tL', 'tN']); assert.ok(!e.s.patikra.LN);
});
test('užrakinto automato pakelti negalima', () => { const { r } = daryk(iki('nera'), ['rankos', 'autA']); assert.equal(r.ivykiai[0].tipas, 'negalima'); });
const jungta = (...poros) => { const s = iki('dezute'); return daryk(s, ...poros.map(([a, b]) => ['gnybtas', a, b])).e.s; };
test('paslėptos klaidos dėžutėje', () => {
  const b = (...p) => L.bukle(jungta(...p)).sort();
  assert.deepEqual(b(['tPE', 'sPE'], ['tPE', 'jPE'], ['tN', 'sN'], ['tL', 'jL'], ['j1', 'sL']), []);
  assert.deepEqual(b(['tPE', 'sN']), ['peSuDarbiniu']);
  assert.deepEqual(b(['tL', 'sL']), ['apeitasJungiklis']);
  assert.deepEqual(b(['tL', 'sL'], ['tN', 'jL'], ['j1', 'sN']), ['apeitasJungiklis', 'jungiklisNulyje']);
  assert.deepEqual(b(['tL', 'tN']), ['fazeSuNuliu']);
  assert.deepEqual(b(['tL', 'jL'], ['tN', 'j1']), ['fazeSuNuliu']);
  assert.deepEqual(b(['tL', 'j1'], ['jL', 'sL']), ['sumaisytaSpalva']);
});
test('galų ilgis, jungiklis, šviestuvas', () => {
  assert.deepEqual(L.bukle(daryk(iki('valyti'), ['zniples', 'dezute', null, 6]).e.s), ['perTrumpai']);
  assert.deepEqual(L.bukle(daryk(iki('valyti'), ['zniples', 'dezute', null, 18]).e.s), ['perIlgai']);
  assert.deepEqual(L.bukle(daryk(iki('jungiklis'), ['rankos', 'jgL', 'jung1']).e.s), ['sumaisytaSpalva']);
  assert.deepEqual(L.bukle(daryk(iki('sviestuvas'), ['rankos', 'svL', 'svgN']).e.s), ['sviestuveSukeista']);
  assert.deepEqual(L.bukle(daryk(iki('sviestuvas'), ['rankos', 'svPE', 'svgN']).e.s), ['peSuDarbiniu']);
  const t = daryk(iki('valyti'), ['zniples', 'dezute', null, 6], ['gnybtas', 'tN', 'sN'], ['rankos', 'patD']); assert.deepEqual(t.id, ['perTrumpai']); assert.deepEqual(t.e.s.jungtys.find((g) => g.includes('tN')), ['tN']);
});
test('įjungimas: atviri laidai, be PE, nematuota, nepatempta, neužveržta', () => {
  assert.deepEqual(daryk(iki('uzdaryti'), ['rankos', 'uzr'], ['rankos', 'autA']).id, ['atviri']);
  const s = iki('ijungti'); s.uzraktas = false;
  assert.deepEqual(daryk({ ...s, svies: { ...s.svies, PE: null } }, ['rankos', 'autA']).id, ['beApsaugos']);
  assert.deepEqual(daryk({ ...s, izol: {} }, ['rankos', 'autA']).id, ['laisvasGalas']);
  assert.deepEqual(daryk({ ...s, galai: { ...s.galai, dezute: 18 } }, ['rankos', 'autA']).id, ['perIlgai']);
  assert.deepEqual(daryk({ ...s, matuota: {} }, ['rankos', 'autA']).id, ['nematuota']);
  assert.deepEqual(daryk({ ...s, patempta: {} }, ['rankos', 'autA']).id, ['nepatempta']);
  assert.deepEqual(daryk({ ...s, sukta: false }, ['rankos', 'autA']).id, ['neuzverzta']);
});
test('įjungus klaidą atlieka fizika', () => {
  const s = iki('ijungti'); s.uzraktas = false; s.on = false;
  const f = (k, ...v) => daryk({ ...s, ...k }, ['rankos', 'autA'], ...v);
  let q = f({ jungtys: [['tL', 'jL'], ['tPE', 'sPE', 'jPE'], ['tN', 'sN', 'j1']] }, ['rankos', 'klavisas']); assert.deepEqual(q.id, ['fazeSuNuliu']); assert.equal(q.e.s.automatas, false);
  q = f({ svies: { L: 'svL', N: 'svPE', PE: 'svN' } }, ['rankos', 'klavisas']); assert.equal(q.e.s.rele, false);
  q = f({ jungtys: [['tN', 'sN'], ['tPE', 'sPE'], ['tL', 'jL', 'sL']] }); assert.deepEqual(q.id, ['apeitasJungiklis']);
});
test('kiekvienos klaidos pasekmė parodoma', () => {
  const rasta = new Set();
  for (const [id, z, v, pat] of bandymai) { const e = new Eiga(L, 'pats', { pradine: { ...iki(z), ...pat } }), m = []; for (const [d, t, kiek, t2] of v) { m.push(...ids(e.daryk({ d, t, t2, kiek }))); if (e.stabdo) break; } if (!m.length) m.push(...e.vertinti().klaidos); assert.ok(m.includes(id), id + ' ' + JSON.stringify(m)); rasta.add(id); }
  assert.deepEqual(Object.keys(L.klaidos).filter((k) => !rasta.has(k)), []);
});
test('atkurti gedimo požymį – ne mokinio klaida', () => {
  for (const g of L.gedimai) { const e = new Eiga(L, 'gedimas', { gedimas: g }); for (const t of ['rele', 'autA', 'klavisas', 'klavisas', 'rele', 'autA', 'klavisas', 'klavisas']) if (L.galimi(e.s, 'rankos').includes(t)) e.daryk({ d: 'rankos', t }); e.vertinti(); assert.deepEqual([[...e.klaidos.keys()], e.kritine, e.stabdo], [[], null, null], g.id); }
});
test('visi gedimai: požymis tikras ir pataisoma', () => {
  assert.ok(L.gedimai.length >= 4);
  for (const g of L.gedimai) {
    const e = new Eiga(L, 'gedimas', { gedimas: g }); assert.ok(e.zingsnis(), g.id); let n = 0;
    while (e.zingsnis()) { const v = e.zingsnis().v, r = e.daryk(v); assert.deepEqual(r.ivykiai.filter((i) => ['klaida', 'negalima'].includes(i.tipas)), [], g.id + JSON.stringify(v)); assert.ok(++n < 80, g.id); }
    const w = e.vertinti(); assert.equal(w.iskaityta, true, g.id + JSON.stringify([w, e.s]));
  }
});
test('galimi taikiniai apima teisingą kelią, visi aprašyti', () => {
  let s = L.pradine(); const { veiksmai } = kelias(L, s);
  for (const { v } of veiksmai) { assert.ok(L.galimi(s, v.d).includes(v.t), JSON.stringify(v)); if (v.t2) assert.ok(L.antri(s, v.d, v.t).includes(v.t2)); else assert.equal(L.antri(s, v.d, v.t), null); s = L.atlikti(s, v).s; }
  for (const d of L.daiktai) for (const q of [L.pradine(), s]) for (const t of L.galimi(q, d.id)) assert.ok(L.taikiniai[t], t);
  assert.equal(Object.keys(LAIDAI).length, 10);
});
test('atsitiktinai spaudžiant neužstringama: bet kuri būsena taisoma', () => {
  let r = 12345; const ats = (n) => (r = (r * 48271) % 2147483647) % n;
  for (let k = 0; k < 150; k++) {
    const e = new Eiga(L, 'pats');
    for (let i = 0; i < 60; i++) {
      if (i % 3 === 0 && e.zingsnis()) { e.daryk(e.zingsnis().v); if (e.stabdo) e.atgal(); continue; }
      const d = L.daiktai[ats(L.daiktai.length)].id, t = L.galimi(e.s, d); if (!t.length) continue; const v = { d, t: t[ats(t.length)] }, a = L.antri(e.s, d, v.t); if (a?.length) v.t2 = a[ats(a.length)]; if (L.parametras(e.s, v)) v.kiek = 4 + ats(16);
      e.daryk(v); if (e.stabdo) e.atgal();
    }
    let n = 0; while (e.zingsnis()) { e.daryk(e.zingsnis().v); if (e.stabdo) e.tesk(); assert.ok(++n < 120, JSON.stringify(e.s) + JSON.stringify(e.zingsnis())); }
  }
});

test('kiekviena klaida turi paaiškinimą', () => { for (const [id, k] of Object.entries(L.klaidos)) for (const l of ['pav', 'pasekme', 'kodel', 'taisyti']) assert.ok(k[l]?.length > 5, id + l); });
