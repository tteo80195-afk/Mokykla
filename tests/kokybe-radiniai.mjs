// KOKYBĖ: rasti gedimai kaip trumpi atkartojimai (dabar krenta; pataisius turi praeiti). node tests/kokybe-radiniai.mjs
import { Eiga, kelias } from '../src/variklis/variklis.js';
const S1 = (await import('../src/pamokos/s1/logika.js')).default, E1 = (await import('../src/pamokos/e1/logika.js')).default;
let ok = 0, n = 0;
const chk = (s, pav, kas = '') => { n++; if (s) ok++; console.log(`${s ? 'OK    ' : 'KRENTA'} ${pav}${!s && kas ? ' – ' + kas : ''}`); };
const V = (d, t, kiek) => ({ d, t, ...(kiek !== undefined && { kiek }) });
const iki = (L, zingsnis) => kelias(L, L.pradine(), L.zingsniai.slice(0, L.zingsniai.findIndex((z) => z.id === zingsnis))).s;
const daryk = (L, s, ...vv) => vv.reduce((a, v) => L.atlikti(a, v).s, s);
// ar sekant siūlomais žingsniais pasiekiama pabaiga (be „negalima“, klaidos ar ciklo)
const galima = (L, s, zs = L.zingsniai) => { try { kelias(L, s, zs); return ''; } catch (e) { return e.message.slice(0, 110); } };

// 1 (KRITINĖ, E1 „Gedimas“): išjungus ir vėl įjungus automatą užuomina liepia lįsti prie laidų su įtampa
{ const blogi = [];
  for (const g of E1.gedimai) { const e = new Eiga(E1, 'gedimas', { gedimas: g }); e.daryk(V('rankos', 'autA')); e.tesk(); e.daryk(V('rankos', 'autA')); e.tesk(); if (e.stabdo || e.kritine) continue;
    const z = e.zingsnis(); if (!z) continue; const r = E1.atlikti(e.s, z.v), k = r.ivykiai.find((i) => i.tipas === 'klaida'); if (k && E1.klaidos[k.id].kritine) blogi.push(`${g.id}: ${z.v.d}→${z.v.t} = ${k.id}`); }
  chk(!blogi.length, `E1 gedimas: po automato išj./įj. užuomina neveda į kritinę klaidą`, `${blogi.length}/${E1.gedimai.length}: ${blogi.join('; ')}`); }
// 2 (E1): paskutiniame žingsnyje išjungus automatą „su pagalba“ sukasi ratu
{ const s = daryk(E1, iki(E1, 'bandyti'), V('rankos', 'autA')); const k = galima(E1, s); chk(!k, 'E1 „Išbandyk“: išjungus automatą pagalba jį vėl liepia įjungti', k); }
// 3 (S1): „Išbandyk pilnu praustuvu“ – atsukta svirtis ir užsukti ventiliai: pagalba be galo siūlo svirtį
{ const s = daryk(S1, iki(S1, 'pilnas'), V('rankos', 'svirtis'), V('rankos', 'ventK'), V('rankos', 'ventS')); const k = galima(S1, s); chk(!k, 'S1 „pilnas“: užsukus ventilius pagalba liepia juos atsukti', k); }
// 4 (S1 „Gedimas“ letaiBega): atsukus maišytuvą užuomina siūlo veiksmą, kurį programa atmeta
{ const g = S1.gedimai.find((x) => x.id === 'letaiBega'), e = new Eiga(S1, 'gedimas', { gedimas: g }); e.daryk(V('rankos', 'svirtis')); e.tesk(); const k = galima(S1, e.s, g.zingsniai); chk(!k, 'S1 gedimas „lėtai bėga“: atsukus maišytuvą užuomina lieka įvykdoma', k); }
// 5 (S1): pripylus praustuvą nuimamas sifonas ir dugno vožtuvo veržlė – vanduo turėtų išbėgti (klaida), dabar nieko
{ let s = iki(S1, 'pilnas'); if (s.svirtis) s = daryk(S1, s, V('rankos', 'svirtis')); s = daryk(S1, s, V('rankos', 'kamstis'), V('rankos', 'svirtis')); const pilnas = s.dubuo, kl = [];
  for (const v of [V('rankos', 'sifVerzle'), V('rankos', 'skyleAp'), V('rankos', 'skyle')]) { const r = S1.atlikti(s, v); kl.push(...r.ivykiai.filter((i) => i.tipas === 'klaida').map((i) => i.id)); s = r.s; }
  chk(pilnas > 0 && kl.some((id) => id !== 'beKibiro'), 'S1: ardant dugno vožtuvą su pilnu praustuvu yra pasekmė', `praustuve ${pilnas} l, klaidos: ${kl.join(',') || 'jokios'}`); }
console.log(`KOKYBĖ radiniai: ${ok}/${n}`);
process.exit(ok === n ? 0 : 1);
