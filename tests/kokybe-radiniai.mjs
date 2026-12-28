// KOKYBĖ: rasti gedimai kaip trumpi atkartojimai (KRENTA – dar nepataisyta; pataisius turi praeiti). node tests/kokybe-radiniai.mjs
import { Eiga, kelias, baigtaBusena, klonas } from '../src/variklis/variklis.js';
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
// --- 2026-12-28 (kurimas eaa3bf9): S2, E2, S3 ir likę S1 / E1 radiniai ---
const S2 = (await import('../src/pamokos/s2/logika.js')).default, E2 = (await import('../src/pamokos/e2/logika.js')).default, S3 = (await import('../src/pamokos/s3/logika.js')).default;
// kaip Eiga.zingsnis(): pirmas neatliktas žingsnis; siūlomą veiksmą sąsaja turi leisti ir jis neturi būti klaida
const veda = (L, s, zs = L.zingsniai) => { for (let i = 0; i < 300; i++) { const z = zs.find((q) => !q.atlikta(s)); if (!z) return ''; const v = z.kitas(s), a = L.antri?.(s, v.d, v.t);
  if (!L.mygtukai?.[v.t] && (!L.galimi(s, v.d).includes(v.t) || (a && !a.includes(v.t2)))) return `„${z.id}“ siūlo ${v.d}→${v.t}${v.t2 ? '+' + v.t2 : ''}, o sąsaja to neleidžia`;
  const r = L.atlikti(s, v), k = r.ivykiai.find((q) => q.tipas === 'klaida' || q.tipas === 'negalima'); if (k) return `„${z.id}“ siūlo ${v.d}→${v.t} → ${k.id || k.tekstas}`; s = r.s; } return 'ratas'; };
// veiksmai per Eiga; grąžina klaidų kodus
const eik = (e, ...vv) => vv.flatMap((v) => { const r = e.daryk(v); e.tesk?.(); return r.ivykiai.filter((q) => q.tipas === 'klaida' || q.tipas === 'negalima').map((q) => q.id || q.tekstas); });
const veskIki = (e, id) => { while (e.zingsnis() && e.zingsnis().z.id !== id) eik(e, e.zingsnis().v); return e; };
const baik = (e) => { const kl = []; for (let i = 0; i < 200 && e.zingsnis(); i++) kl.push(...eik(e, e.zingsnis().v)); return kl; };
// 6 (SAUGA, E1 ir E2): įtampos nebuvimas „patikrintas“ dar neužrakinus – įskaitoma 100/100
for (const [kod, L, aut, ind, pr] of [['E1', E1, 'autA', 'lizdas', [V('rankos', 'autA')]], ['E2', E2, 'autB', 'veikia', [V('rankos', 'zymos', 'B'), V('rankos', 'autB'), V('rulete', 'vb'), V('uzraktas', 'autB'), V('rankos', 'vb'), V('rankos', 'uzr')]]]) {
  const e = new Eiga(L, 'pats'), m = (a, b) => ({ d: 'indikatorius', t: a, ...(b && { t2: b }) });
  const kl = [...eik(e, ...pr, m(ind), m('tL', 'tN'), m('tL', 'tPE'), m('tN', 'tPE'), m(ind), V('uzraktas', aut)), ...baik(e)], r = e.vertinti();
  chk(kl.length || !r.iskaityta, `${kod}: matavimai neužrakinus automato neįskaitomi`, `iskaityta, balas ${r.balas}, klaidų nėra`); }
// 7 (E2 „su pagalba“): PE laidas įkištas į lizdą anksčiau nei sujungtas dėžutėje – pagalba nebeįvykdoma
{ const e = veskIki(new Eiga(E2, 'pagalba'), 'dezute'); const kl = eik(e, { d: 'rankos', t: 'gPE', t2: 'lPE' }); const k = kl.length ? '' : veda(E2, e.s); chk(!k, 'E2 „su pagalba“: po ankstyvo PE įkišimo į lizdą pagalba įvykdoma', k); }
// 8 (S2 „su pagalba“): žiedas uždėtas anksčiau už veržlę, kai vamzdis jau movoje
{ const e = veskIki(new Eiga(S2, 'pagalba'), 'uzmauti'); const kl = eik(e, V('rankos', 'mova', 100), V('rankos', 'galasA', 100), V('ziedas', 'galasB', 1)); const k = kl.length ? '' : veda(S2, e.s); chk(!k, 'S2 „su pagalba“: po ankstyvo žiedo pagalba įvykdoma', k); }
// 9 (KRITINĖ, S2): atsukta veržlė (galas atviras), o slėgio bandymas „išlaikomas“ ir vamzdis maunamas su slėgiu be klaidos
{ const e = veskIki(new Eiga(S2, 'pats'), 'bandyti'); for (let i = 0; i < 20 && !(e.zingsnis().v.d === 'pompa' && e.zingsnis().v.t === 'pompaS'); i++) eik(e, e.zingsnis().v);
  eik(e, V('rankos', 'verzleB'), V('pompa', 'pompaS', 9), V('rankos', 'manometras'), V('rankos', 'manometras'));
  chk(!(e.s.band.s30 && e.s.band.s120), 'S2: bandymas neišlaikomas, kai užveržiama jungtis atjungta', `B=${JSON.stringify(e.s.B)}, slėgis ${e.s.bar?.toFixed(1)} bar, bandymas išlaikytas`);
  const bar = e.s.bar; const kl = eik(e, V('ziedas', 'galasB', 1), V('rankos', 'atvamzdis', 100));
  chk(!(bar > 0 && !kl.length && e.s.B), 'S2: vamzdžio jungti su slėgiu linijoje be klaidos negalima', `prijungta su ${bar?.toFixed(1)} bar`); }
// 10 (E1 „su pagalba“): nuėmus spynelę prie uždarytų, bet nebaigtų darbų, pagalba veda į kritinę klaidą
{ const e = veskIki(new Eiga(E1, 'pagalba'), 'uzdaryti'); const kl = eik(e, V('atsuktuvas', 'svVarztai'), V('dangtis', 'dezute'), V('atsuktuvas', 'jungiklis'), V('remelis', 'jungiklis'), V('gaubtas', 'sviestuvas'), V('rankos', 'uzr'));
  const k = kl.length ? '' : veda(E1, e.s); chk(!k, 'E1 „su pagalba“: nuėmus spynelę pagalba neveda į klaidą', k); }
// 11 (S1 „Gedimas“ letaiBega): nusukus visą sifoną užuomina siūlo nebesantį dugną
{ const g = S1.gedimai.find((x) => x.id === 'letaiBega'), e = new Eiga(S1, 'gedimas', { gedimas: g }); eik(e, V('kibiras', 'grindys'), V('rankos', 'sifVerzle')); const k = veda(S1, e.s, g.zingsniai); chk(!k, 'S1 gedimas „lėtai bėga“: nuėmus sifoną užuomina įvykdoma', k); }
// 12 (S1): pamiršus apatinę tarpinę ir pripylus praustuvą, užuomina liepia atsukti dugno vožtuvą neišleidus vandens
{ const e = veskIki(new Eiga(S1, 'pats'), 'voztuvas'); eik(e, V('vtarpine', 'skyle'), V('voztuvas', 'skyle'), V('vverzle', 'skyleAp', 0.25));
  for (const id of ['sifonas', 'slegisBand', 'purkstukas', 'pilnas']) { const z = S1.zingsniai.find((q) => q.id === id); for (let i = 0; i < 25 && !z.atlikta(e.s) && !(id === 'pilnas' && e.s.dubuo); i++) eik(e, z.kitas(e.s)); }
  const pilnas = e.s.dubuo; let kl = []; for (let i = 0; i < 8 && !kl.length && e.zingsnis(); i++) kl = eik(e, e.zingsnis().v);
  chk(pilnas > 0 && !kl.includes('pilnasArdomas'), 'S1: užuomina pilno praustuvo neliepia ardyti', `praustuve ${pilnas} l, užuomina → ${kl.join(',')}`); }
// 13 (S3 gedimas „dangtelis“): pravala nuimama neužsukus vandens – jokios pasekmės
{ const g = S3.gedimai.find((x) => x.id === 'dangtelis'), e = new Eiga(S3, 'gedimas', { gedimas: g }), iv = e.s.iv; const kl = eik(e, V('rankos', 'pradzia')); chk(!iv || kl.length > 0, 'S3: pravalos nuėmimas neužsukus vandens turi pasekmę', 'klaidų nėra'); }
// --- 2026-12-28 (kurimas a0d65b1): E4 ---
const E4 = (await import('../src/pamokos/e4/logika.js')).default;
const g4 = (id) => new Eiga(E4, 'gedimas', { gedimas: E4.gedimai.find((x) => x.id === id) });
// 14 (SAUGA, E4 gedimas „nulis“): stende perjungiami laidai šiame bandyme nė karto nepaėmus indikatoriaus
{ const e = g4('nulis'); const kl = eik(e, V('kab2', 'N1', 'N'), V('dinam', 'vSyn', 'mom'), V('rankos', 'laidai'), V('multimetras', 'N1'), V('multimetras', 'PE'), V('rankos', 'bApkr'), V('rankos', 'bPerk', 'aut'), V('rankos', 'bNuot', 'rele')), r = e.vertinti();
  chk(kl.length || !r.iskaityta, 'E4 gedimas „nulis“: be įtampos patikros stende dirbti neįskaitoma', `balas ${r.balas}, įskaityta, klaidų nėra`); }
// 15 (E4 gedimas „kvapas“): į rusenantį skydelį vėl įjungiama įtampa – jokios klaidos
{ const e = g4('kvapas'); const kl = eik(e, V('rankos', 'nIv'), V('rankos', 'nIv'), V('rankos', 'nIv'), V('telefonas', 'skamb', 'elektrikas')), r = e.vertinti();
  chk(kl.length || r.balas < 100, 'E4 gedimas „kvapas“: vėl įjungus įtampą yra klaida', `balas ${r.balas}, įskaityta=${r.iskaityta}`); }
// 16 (E4 gedimas „automatas“): įvadiniu jungtuvu (ar rele) paduodama įtampa į trumpai sujungusį šildytuvą – automatas neiššoka
{ const e = g4('automatas'); eik(e, V('rankos', 'nIv'), V('rankos', 'nA3'), V('rankos', 'nIv')); chk(!(e.s.sild && e.s.n.iv && e.s.n.rele && e.s.n.a[3]), 'E4 gedimas „automatas“: trumpas šildytuve išmuša automatą, kad ir kaip paduodama įtampa', 'šildytuvas prijungtas, 4 automatas įjungtas ir laikosi'); }
// 17, 18 (S1 gedimas „kvapas“, rodoma pamoka): užuomina sukasi ratu arba veda į klaidą
{ const g = S1.gedimai.find((x) => x.id === 'kvapas');
  for (const [pav, v] of [['uždarius dugno vožtuvą', V('rankos', 'kamstis')], ['nusukus sifoną', V('rankos', 'sifVerzle')]]) { const e = new Eiga(S1, 'gedimas', { gedimas: g }); eik(e, v); const k = veda(S1, e.s, g.zingsniai); chk(!k, `S1 gedimas „kvapas“: ${pav} užuomina veda iki galo`, k); } }
// --- 2026-12-28 (kurimas 6c770f6): E4 pakartota ---
// 19 (E4 gedimas „automatas“, fizika): išjungus įvadinį jungtuvą pakeltas automatas „laikosi“ ir gedimas laikomas nustatytu
{ const e = g4('automatas'); eik(e, V('rankos', 'nIv'), V('rankos', 'prSild'), V('rankos', 'nA3')); chk(!e.s.z.rasta, 'E4 gedimas „automatas“: be įtampos gedimas nenustatomas', 'rasta=true, rašoma „Automatas laikosi. Vadinasi, linija sveika“; toliau įjungus įvadinį – 100 iš 100'); }
// --- 2026-12-28 (kurimas 7e65acc): P1 gedimas „plysys“ ---
const P1 = (await import('../src/pamokos/p1/logika.js')).default;
const p1 = () => { const e = new Eiga(P1, 'gedimas', { gedimas: P1.gedimai.find((x) => x.id === 'plysys') }); eik(e, V('rankos', 'apsaug'), V('rankos', 'apacia'), V('rankos', 'eL'), V('rankos', 'e3'), V('rankos', 'e2'), V('rankos', 'e1')); return e; };
// 20: išrinkus visas eiles „Užuomina“ lūžta (TypeError), o balai nuskaičiuojami
{ const e = p1(); let k = ''; try { if (!e.uzuomina()) k = 'užuominos nėra'; } catch (x) { k = x.message; } chk(!k, 'P1 gedimas „plysys“: išrinkus visas eiles užuomina veikia', k); }
// 21: pirmą eilę paklojus su 16 mm tarpu, užuominos sukasi ratu (eilę klok – eilę išrink)
{ const e = p1(); eik(e, V('tarpikliai', 'sienaT', 16), V('pjuklas', 'kozl'), V('lenta', 'e1')); let k = '';
  try { const buvo = new Set(); for (let i = 0; i < 100; i++) { const z = e.zingsnis(); if (!z) break; const r = JSON.stringify(e.s); if (buvo.has(r)) { k = `ratas žingsnyje „${z.z.id}“`; break; } buvo.add(r); eik(e, z.v); } } catch (x) { k = x.message; }
  chk(!k, 'P1 gedimas „plysys“: po blogo tarpo užuominos veda iki galo', k); }
// --- 2026-12-28 (kurimas e7b062a): S6 ---
// 22 (S6): gedime „lėtai“ perkėlus praustuvą į vietą D užuomina be galo siūlo tą patį nuolydį
const S6 = (await import('../src/pamokos/s6/logika.js')).default;
{ const g = S6.gedimai.find((q) => q.id === 'letai'); let s = g.paruosti(klonas(baigtaBusena(S6)));
  for (const v of [V('rankos', 'danga'), V('rankos', 'atvP'), V('rankos', 'ventiliai'), V('rankos', 'linijos'), V('rankos', 'v' + s.viet.P), V('praustuvas', 'vD')]) s = S6.atlikti(s, v).s;
  let ratas = null; const buvo = new Set();
  for (let i = 0; i < 80 && !ratas; i++) { const z = g.zingsniai.find((q) => !q.atlikta(s)); if (!z) break; const k = JSON.stringify(s); if (buvo.has(k)) { ratas = z.id; break; } buvo.add(k); s = S6.atlikti(s, z.kitas(s)).s; }
  chk(!ratas, 'S6 gedimas „letai“: praustuvą perkėlus į D užuominos veda iki galo', `ratas žingsnyje „${ratas}“`); }
// 23 (S6): perdarius trišakį movos pripažįstamos sausomis, vandens iš naujo neįpylus
{ const e = new Eiga(S6, 'pats');
  for (let i = 0; i < 100; i++) { const z = S6.zingsniai.find((q) => !q.atlikta(e.s)); if (!z || z.id === 'foto') break; e.daryk(z.kitas(e.s)); }
  eik(e, V('rankos', 'sankirta'), V('trisakis', 'sankirta', '45'), V('servetele', 'movos'));
  chk(!e.s.movos, 'S6: perdarius trišakį movų patikra be naujo vandens neįskaitoma', 'movos pripažintos sausomis'); }
// --- 2026-12-28 (kurimas abdc72e): S4 atjungimas ---
// 26 (S4-2): užsukus ventilį, bet neišleidus slėgio, vamzdis atjungiamas be pasekmės (prijungimas – pataisytas, S4-1)
{ const S4 = (await import('../src/pamokos/s4/logika.js')).default;
  let s = kelias(S4, S4.pradine(), S4.zingsniai.slice(0, S4.zingsniai.findIndex((q) => q.id === 'vanduo') + 1)).s;
  for (const v of [V('rankos', 'ventilis'), V('rankos', 'ventilis')]) s = S4.atlikti(s, v).s; // atsukta ir vėl užsukta, neišleista
  const r = S4.atlikti(s, V('rankos', 'jungtisV'));
  chk(r.ivykiai.some((q) => q.tipas === 'klaida'), 'S4: vamzdžio atjungimas neišleidus slėgio turi pasekmę', r.ivykiai.map((q) => q.tekstas || q.id).join('; ')); }
console.log(`KOKYBĖ radiniai: ${ok}/${n}`);
process.exit(ok === n ? 0 : 1);
