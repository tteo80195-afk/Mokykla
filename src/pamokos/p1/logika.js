// P1 – laminatas plaukiojančiu būdu. Gryna logika; eiles, siūles ir plėtimąsi skaičiuoja src/fizika/grindys.js.
import * as F from '../../fizika/grindys.js';

const kl = (o) => structuredClone(o), sk = (x, n = 1) => String(Math.round(x * 10 ** n) / 10 ** n).replace('.', ',');
// Mokomasis kambarys ir lenta (mm). Ribos – iš P1.json.
export const SK = { L: 3000, D: 1660, lenta: 1200, plotis: 200, tarpas: 10, tarpMin: 8, tarpMax: 14, juoste: 16, poslinkis: 300, gabalas: 300, eile: 50, h: 48, cm: 1.7, cmRiba: 2, lygumas: 4, kaub: 6, duob: 7, vamzdis: 22, skyle: 42, plet: 1.5 };
const ILG = SK.L - 2 * SK.tarpas, PLO = SK.D - 2 * SK.tarpas;
export const paskutine = (pirma) => F.paskutineEile(PLO, pirma, SK.plotis);
export const gabalai = (st) => F.eile(ILG, st, SK.lenta);
export const EIL = ['e1', 'e2', 'e3', 'eL'];
// Visų eilių pradžios gabalai: nuo ketvirtos raštas kartojasi
export function rastas(s) { const n = 1 + Math.ceil((PLO - (s.eil.e1?.pl || SK.plotis)) / SK.plotis), r = []; for (let i = 0; i < n; i++) { const k = EIL[Math.min(i, 3)]; if (!s.eil[k]) break; r.push(i < 3 ? s.eil[k].st : s.eil[i % 2 ? 'e2' : 'e3'].st); } return r; }

export const pradine = () => ({
  instr: false, matuota: false, oras: false, laukta: null, cm: false, lyg: null, kaub: true, duob: true, apsaugos: false, trup: true,
  plev: null, siule: false, pakl: 0, atv: false, planas: null, pj: null, tarp: null, tarpas: null, eil: { e1: null, e2: null, e3: null, eL: null },
  skyle: null, stakta: null, durys: null, ieskota: false, juoste: null, pereita: false, metai: false, z: {},
});
const skyleGera = (s) => s.skyle !== null && (s.skyle - SK.vamzdis) / 2 >= SK.tarpMin;
const atremta = (s) => !skyleGera(s) || s.stakta !== 'trumpinta';
const tarpasGeras = (x) => x !== null && x >= SK.tarpMin && x <= SK.tarpMax;
const planasGeras = (p) => p !== null && p >= SK.eile && paskutine(p) >= SK.eile;
// Kas negerai su eile: per arti siūlės arba per trumpas gabalas
export function eilesKlaida(pries, st) { const g = gabalai(st); if (Math.min(...g) < SK.gabalas) return 'trumpasGabalas'; return pries !== null && F.poslinkis(gabalai(pries), g) < SK.poslinkis ? 'siulesSutampa' : null; }
const eKl = (s, k) => (s.eil[k] ? eilesKlaida(k === 'e2' ? s.eil.e1.st : s.eil.e2.st, s.eil[k].st) : null);
// Kiek grindims lieka vietos plėstis: siaurinasi iki mažiausio tarpo
export const laisva = (s) => (s.tarp !== null ? 0 : Math.min(s.tarpas ?? 0, atremta(s) ? 0 : (s.skyle - SK.vamzdis) / 2));
const spyna = (s) => ['e2', 'e3', 'eL'].some((k, i) => s.eil[k] && !s.eil[k].k && (s.juoste || (i < 2 && s.eil[EIL[i + 2]])));

export function bukle(s) {
  const k = new Set(), e = s.eil;
  if (e.e1 && s.laukta !== '48') k.add('beAklimatizacijos'); if (s.pakl && (s.kaub || s.duob)) k.add('nelygu'); if (s.plev && s.trup) k.add('trupiniai');
  if (s.plev === 'trumpa') k.add('pleveleTrumpa'); if (s.pakl && !s.siule && !s.atv) k.add('siuleAtvira'); if (s.pakl > 1) k.add('duPaklotai');
  if (e.e1 && !planasGeras(e.e1.pl)) k.add('siauraEile'); if (e.e1 && s.tarpas < SK.tarpMin) k.add('beTarpo'); if (e.e1 && s.tarpas > SK.tarpMax) k.add('perDidelis');
  for (const q of ['e2', 'e3']) { const x = eKl(s, q); if (x) k.add(x); }
  if (spyna(s)) k.add('spynaAtvira'); if (e.eL && atremta(s)) k.add('atremta'); if (s.durys === 'istisai') k.add('beSiules');
  if (s.juoste && s.tarp !== null) k.add('tarpikliaiPalikti'); if (s.juoste === 'grindys') k.add('prieGrindu');
  return [...k];
}
export const ispejimai = [];

export const daiktai = [
  { id: 'rankos', pav: 'Rankos', apie: 'imti, pakelti, pereiti' },
  { id: 'rulete', pav: 'Ruletė', apie: '' },
  { id: 'termometras', pav: 'Termometras su drėgmėmačiu', apie: 'kambario orui' },
  { id: 'cm', pav: 'Karbidinis drėgmės matuoklis', apie: 'pagrindo drėgmei' },
  { id: 'liniuote', pav: '2 m liniuotė', apie: 'pagrindo lygumui' },
  { id: 'slif', pav: 'Betono šlifuoklis', apie: 'kauburiams' },
  { id: 'siurblys', pav: 'Dulkių siurblys', apie: '' },
  { id: 'piestukas', pav: 'Pieštukas ir planas', apie: 'eilėms suplanuoti' },
  { id: 'pjuklas', pav: 'Pjūklas', apie: 'lentoms ir staktai' },
  { id: 'karuna', pav: 'Grąžtas su skylių karūna', apie: 'angai vamzdžiui' },
  { id: 'plaktukas', pav: 'Plaktukas ir smūginė trinkelė', apie: 'spynoms suspausti' },
  { id: 'ieskiklis', pav: 'Laidų ir vamzdžių ieškiklis', apie: '' },
  { id: 'misinys', pav: 'Išlyginamasis mišinys', apie: 'duobėms', detale: true },
  { id: 'plevele', pav: 'Drėgmės plėvelė', apie: '', detale: true },
  { id: 'lipni', pav: 'Lipni juosta', apie: 'plėvelės siūlei', detale: true },
  { id: 'paklotas', pav: 'Paklotas', apie: '', detale: true },
  { id: 'tarpikliai', pav: 'Tarpikliai', apie: 'tarpui prie sienos', detale: true },
  { id: 'lenta', pav: 'Laminato lentos', apie: '1200 × 200 mm', detale: true },
  { id: 'profilis', pav: 'Perėjimo profilis', apie: 'durims', detale: true },
  { id: 'juoste', pav: 'Grindjuostė', apie: '', detale: true },
];
export const taikiniai = {
  lapas: ['Lentų instrukcija', 'lapas'], term: ['Vieta termometrui', 'lapas'], planas: ['Eilių planas', 'lapas'], kalend: ['Kalendorius: po metų', 'lapas'],
  kamb: ['Kambario plotis', 'pagr'], pakai: ['Lentų pakai', 'pagr'], pagr: ['Pagrindas', 'pagr'], kaub: ['Kauburys', 'pagr'], duob: ['Duobė', 'pagr'], siule: ['Plėvelės siūlė', 'pagr'], atv: ['Pakloto kraštas', 'pagr'], grind: ['Pereiti grindis', 'pagr'],
  e1: ['Pirma eilė', 'pagr'], e2: ['Antra eilė', 'pagr'], e3: ['Trečia eilė', 'pagr'], eL: ['Likusios eilės', 'pagr'],
  sienaT: ['Tarpas prie sienos', 'krastas'], tarp: ['Tarpikliai prie sienos', 'krastas'], krast: ['Grindų kraštas', 'krastas'], siena: ['Siena virš grindų', 'krastas'], apacia: ['Vieta grindjuostei', 'krastas'],
  vamz: ['Vieta, kur lentą kerta vamzdis', 'vamz'], stakta: ['Durų staktos apačia', 'dur'], durys: ['Durų anga', 'dur'], kozl: ['Lenta ant ožio', 'pjov'], apsaug: ['Akiniai, respiratorius, ausinės', 'pjov'],
};
export const zonos = { lapas: 'Lapai', pagr: 'Grindys', krastas: 'Prie sienos', vamz: 'Vamzdis', dur: 'Durys', pjov: 'Pjovimas' };
const virsutine = (s) => [...EIL].reverse().find((k) => s.eil[k]);

export function galimi(s, d) {
  const t = [], e = s.eil, laisvas = !s.plev || s.atv;
  if (d === 'rankos') {
    if (!s.instr) t.push('lapas'); if (!s.apsaugos) t.push('apsaug'); if (s.laukta !== '48' && !e.e1 && !s.plev) t.push('pakai');
    if (s.juoste) t.push('apacia'); else { const v = virsutine(s); if (v) t.push(v); else if (s.plev) t.push('pagr'); }
    if (s.pakl && e.e1 && !e.eL) t.push('atv'); if (e.eL && s.tarp !== null && !s.juoste) t.push('tarp'); if (e.eL) t.push('grind'); if (s.juoste) t.push('kalend');
  }
  if (d === 'rulete' && !s.matuota) t.push('kamb'); if (d === 'termometras' && !s.oras) t.push('term'); if (d === 'cm' && !s.plev) t.push('pagr'); if (d === 'liniuote' && laisvas) t.push('pagr');
  if (d === 'slif' && s.kaub && s.lyg && !s.plev) t.push('kaub'); if (d === 'misinys' && s.duob && s.lyg && laisvas) t.push('duob'); if (d === 'siurblys' && laisvas) t.push('pagr');
  if (d === 'plevele' && !s.plev) t.push('pagr'); if (d === 'lipni' && s.plev && !s.siule && (!s.pakl || s.atv)) t.push('siule'); if (d === 'paklotas' && s.pakl < 2 && !e.e1) t.push('pagr');
  if (d === 'piestukas' && !e.e1) t.push('planas'); if (d === 'tarpikliai' && s.pakl && !e.e1) t.push('sienaT');
  if (d === 'pjuklas') { if (s.planas && !e.e1 && s.pj !== s.planas) t.push('kozl'); if (!e.eL && s.stakta !== 'trumpinta') t.push('stakta'); if (e.e1 && s.tarp === null && s.tarpas < SK.tarpMin && !s.juoste) t.push('krast'); }
  if (d === 'karuna' && !e.eL && !skyleGera(s)) t.push('vamz');
  if (d === 'lenta') { const n = EIL.find((k) => !e[k]); if (n && s.pakl) t.push(n); }
  if (d === 'plaktukas' && !s.juoste) t.push(...EIL.filter((k) => e[k] && !e[k].k));
  if (d === 'profilis' && e.eL && s.durys !== 'profilis') t.push('durys'); if (d === 'ieskiklis' && !s.ieskota) t.push('siena'); if (d === 'juoste' && e.eL && !s.juoste) t.push('apacia');
  return t;
}
export function kodelNe(s, d) {
  if (galimi(s, d).length) return null; // vieta yra, tik kitame vaizde
  const e = s.eil;
  return { rulete: 'Kambarys jau išmatuotas.', termometras: 'Oras jau pamatuotas.', cm: 'Pagrindas jau uždengtas plėvele: drėgmę reikėjo matuoti anksčiau.', liniuote: 'Pagrindas uždengtas. Kad pamatuotum, pirma jį atidenk.', slif: !s.lyg ? 'Pirma liniuote surask, kur pagrindas nelygus.' : s.kaub ? 'Kauburys po danga. Pirma ją nuimk.' : 'Kauburio nebėra.',
    misinys: !s.lyg ? 'Pirma liniuote surask, kur pagrindas nelygus.' : s.duob ? 'Duobė po danga. Pirma ją atidenk.' : 'Duobės nebėra.', siurblys: 'Pagrindas uždengtas, siurbti nėra ko.', plevele: 'Plėvelė jau patiesta.', lipni: !s.plev ? 'Dar nėra plėvelės, kurios siūlę klijuotum.' : s.siule ? 'Siūlė jau suklijuota.' : 'Siūlė po paklotu. Pirma jį atversk.',
    paklotas: 'Lentos jau klojamos, pakloto nebepakiši.', piestukas: 'Eilės jau klojamos. Kad pakeistum planą, pirma išrink lentas.', tarpikliai: !s.pakl ? 'Tarpikliai dedami, kai pagrindas, plėvelė ir paklotas paruošti.' : 'Pirma eilė jau paklota.',
    pjuklas: !s.planas && !e.e1 ? 'Pirma pieštuku suplanuok pirmos eilės plotį.' : 'Čia pjauti nebėra ko.', karuna: skyleGera(s) ? 'Anga vamzdžiui jau išgręžta.' : 'Lentos aplink vamzdį jau paklotos. Pirma jas išrink.', lenta: !s.pakl ? 'Po lentomis dar nėra pakloto.' : 'Visos eilės jau paklotos.',
    plaktukas: s.juoste ? 'Kraštą dengia grindjuostė. Pirma ją nuimk.' : 'Nėra eilės, kurią reikėtų suspausti.', profilis: s.durys ? 'Profilis jau uždėtas.' : 'Profilis dedamas, kai grindys paklotos iki durų.', ieskiklis: 'Siena jau patikrinta.', juoste: s.juoste ? 'Grindjuostė jau pritvirtinta.' : 'Grindjuostė dedama tik ant paklotų grindų.', rankos: 'Rankomis dabar nėra ką daryti: imk įrankį ar medžiagą.' }[d] || null;
}
export const antri = () => null;
const pas = (pav, variantai, apie) => ({ tipas: 'pasirinkimas', pav, variantai: variantai.map(([v, p, a = '']) => ({ v, pav: p, apie: a })), apie });
const PR = { sveika: () => SK.lenta, 400: () => 400, atraiza: (s, k) => F.atraiza(gabalai(s.eil[k === 'e2' ? 'e1' : 'e2'].st), SK.lenta) };
const variantai = (s, k) => ['atraiza', 'sveika', '400'].filter((v) => PR[v](s, k) > 0);
export function parametras(s, { d, t }) {
  const m = (pav, apie, min, max, zingsnis, pradzia, rodyti, mygtukas) => ({ tipas: 'slankiklis', pav, apie, min, max, zingsnis, pradzia, vnt: 'mm', rodyti, mygtukas });
  if (t === 'pakai') return pas('Neatidarytus pakus paguldei plokščius, toliau nuo sienų. Kiek lauksi?', [['0', 'Klosiu iš karto', ''], ['24', '24 valandas', ''], ['48', '48 valandas', '']]);
  if (d === 'plevele') return pas('Kaip patiesi plėvelę?', [['trumpa', 'Lygiai iki sienų', ''], ['lovio', 'Su užlaidomis ant sienų', 'kaip lovį']]);
  if (d === 'piestukas') return m('Kokio pločio bus pirma eilė?', `Kambaryje grindims lieka ${PLO} mm, sveika lenta – ${SK.plotis} mm.`, 40, 200, 10, 200, (x) => `paskutinė eilė bus ${paskutine(x)} mm`, 'Įrašyti į planą');
  if (d === 'tarpikliai') return { ...m('Kokio storio tarpiklius dėsi?', `Grindjuostė uždengia iki ${SK.juoste} mm.`, 0, 20, 2, 0, (x) => (x ? `iki sienos lieka ${x} mm` : 'lentos liečia sieną'), 'Dėti prie sienų'), gyvai: true };
  if (d === 'karuna') return m('Kokio skersmens angą gręši?', `Vamzdžio skersmuo – ${SK.vamzdis} mm.`, 22, 44, 2, 22, (x) => `aplink vamzdį lieka ${sk((x - SK.vamzdis) / 2)} mm`, 'Gręžti');
  if (d === 'pjuklas' && t === 'stakta') return pas('Lenta atsirems į durų staktą. Ką darysi?', [['aplink', 'Išpjausiu lentą tiksliai pagal staktą', ''], ['trumpinta', 'Patrumpinsiu staktą, lentą pakišiu po ja', '']]);
  if (d === 'lenta' && ['e2', 'e3'].includes(t)) return pas(`Nuo ko pradėsi ${t === 'e2' ? 'antrą' : 'trečią'} eilę?`, variantai(s, t).map((v) => (v === 'sveika' ? [v, 'Nuo sveikos lentos', `${SK.lenta} mm`] : v === 'atraiza' ? [v, 'Nuo praėjusios eilės atraižos', `${PR.atraiza(s, t)} mm`] : [v, 'Atsipjausiu trumpą gabalą', '400 mm'])));
  if (d === 'plaktukas') return pas('Kaip suspausi spyną?', [['briauna', 'Kalsiu plaktuku į lentos briauną', ''], ['trinkele', 'Kalsiu per trinkelę', '']]);
  if (d === 'profilis') return pas('Už durų – kitas kambarys su tokiomis pačiomis grindimis. Ką darysi?', [['istisai', 'Klosiu ištisai per duris', 'be jokios siūlės'], ['profilis', 'Duryse paliksiu tarpą ir uždengsiu profiliu', '']]);
  if (d === 'juoste') return pas('Kur suksi varžtus?', [['grindys', 'Į grindis', ''], ['siena', 'Į sieną', '']]);
  return null;
}

export function atlikti(sena, v) {
  const s = kl(sena), iv = [], { d, t, kiek } = v, e = s.eil;
  const ne = (tekstas) => ({ s: sena, ivykiai: [{ tipas: 'negalima', tekstas }] }), info = (tekstas) => iv.push({ tipas: 'info', tekstas }), klaida = (id, kita = {}) => iv.push({ tipas: 'klaida', id, ...kita }), ok = () => ({ s, ivykiai: iv }), rodmuo = (prietaisas, tekstas, taskai) => iv.push({ tipas: 'rodmuo', prietaisas, tekstas, taskai });
  const keista = () => { s.pereita = s.metai = false; }, be = () => { if (s.apsaugos) return false; klaida('beApsaugu'); return true; };
  if (d === 'rankos') {
    if (t === 'lapas') { s.instr = true; info(`Gamintojo ribos: laukti ${SK.h} h, oras 15–25 °C, cementinis pagrindas iki ${SK.cmRiba} % CM, nelygumai iki ${SK.lygumas} mm per 2 m, tarpas 8–10 mm, siūlių perstūmimas bent 30 cm.`); return ok(); }
    if (t === 'apsaug') { s.apsaugos = true; info('Akiniai, respiratorius ir ausinės užsidėti.'); return ok(); }
    if (t === 'pakai') { if (s.laukta === kiek) return ne('Tiek jau palaukei.'); s.laukta = kiek; info(kiek === '48' ? 'Praėjo 48 valandos. Lentos prisitaikė prie kambario oro.' : kiek === '24' ? 'Praėjo para. Instrukcijoje parašyta ilgiau.' : 'Pakai ką tik atnešti iš šalto sandėlio.'); return ok(); }
    if (t === 'apacia') { s.juoste = null; keista(); info(s.tarp !== null ? 'Grindjuostė nuimta. Tarpe prie sienos tebėra tarpikliai.' : `Grindjuostė nuimta. Nuo lentų iki sienos – ${s.tarpas} mm.`); return ok(); }
    if (t === 'tarp') { s.tarp = null; keista(); info('Visi tarpikliai išimti. Tarpas liko laisvas.'); return ok(); }
    if (t === 'atv') { s.atv = !s.atv; keista(); info(s.atv ? 'Paklotas ir plėvelė atversti, matyti pagrindas ir plėvelės siūlė.' : 'Plėvelė ir paklotas užversti atgal.'); return ok(); }
    if (EIL.includes(t)) { if (s.atv) return ne('Paklotas atverstas. Pirma užversk jį atgal.'); e[t] = null; if (t === 'eL') { s.durys = null; s.z.metai = false; } if (t === 'e1') { s.tarpas = null; s.pj = null; } keista(); info(t === 'eL' ? 'Likusios eilės išrinktos po vieną, nuo paskutinės.' : `${taikiniai[t][0]} išrinkta.`); return ok(); }
    if (t === 'pagr') { keista(); if (s.pakl) { s.pakl--; info('Paklotas nuimtas.'); } else { s.plev = null; s.siule = false; info('Plėvelė nuimta.'); } return ok(); }
    if (t === 'grind') {
      if (s.pereita) return ne('Ką tik perėjai: grindys tylios ir tvirtos.'); const b = bukle(s);
      if (['e2', 'e3', 'eL'].some((k) => !e[k].k)) { klaida('spynaAtvira', { rodmuo: 'Žengus siūlė prasiskyrė apie 2 mm.' }); return ok(); }
      for (const [id, r] of [['nelygu', `${s.duob ? 'Dešinėje' : 'Kairėje'}, arčiau tavęs, grindys įlinksta ir „bumbsi“.`], ['trupiniai', 'Vienoje vietoje traška.'], ['duPaklotai', 'Grindys spyruokliuoja.'], ...(s.z.metai ? [['siuleAtvira', 'Per vidurį lentų briaunos pakilusios: jaučiasi po koja.'], ['pleveleTrumpa', 'Lentų briaunos pakilusios: jaučiasi po koja.']] : [])]) if (b.includes(id)) { klaida(id, { rodmuo: r }); return ok(); }
      s.pereita = true; info('Perėjai skersai ir išilgai: negirgžda, neįlinksta, siūlės nejuda.'); return ok();
    }
    if (t === 'kalend') {
      if (s.metai) return ne('Metai jau praėjo, grindys lygios.'); s.z.metai = true; const p = F.pletimasis(SK.L, SK.plet), l = laisva(s), b = bukle(s);
      if (s.juoste === 'grindys') { klaida('prieGrindu', { ziurek: 'pagr', rodmuo: 'Prisuktas kraštas grindų nepaleido, siūlės viduryje prasiskyrė.' }); return ok(); }
      if (l < p) { klaida(s.tarp !== null ? 'tarpikliaiPalikti' : s.tarpas < SK.tarpMin ? 'beTarpo' : 'atremta', { efektas: 'kauburys', ziurek: 'pagr', rodmuo: `${SK.L / 1000} m grindims prie kiekvieno krašto reikia bent ${sk(p)} mm, o laisvi tik ${sk(l)} mm. Drėgną sezoną jos atsirėmė ir iškilo apie ${sk(F.kauburys(1000, p - l) / 10)} cm.` }); return ok(); }
      const g = ['siuleAtvira', 'pleveleTrumpa'].find((x) => b.includes(x)); if (g) { klaida(g, { efektas: 'briaunos', ziurek: 'pagr', rodmuo: 'Lentų briaunos pakilo.' }); return ok(); }
      s.metai = true; info(`Praėjo metai. Grindys plėtėsi ir vėl susitraukė. Prie kiekvieno krašto reikėjo bent ${sk(p)} mm, palikta ${sk(l)} mm, todėl niekas neiškilo.`); return ok();
    }
  }
  if (d === 'rulete') { s.matuota = true; rodmuo('Ruletė', `${SK.L} × ${SK.D} mm`, ['kamb']); info(`Plotas – ${sk((SK.L * SK.D) / 1e6, 2)} m². Lentų perkama su atsarga atraižoms.`); return ok(); }
  if (d === 'termometras') { s.oras = true; rodmuo('Termometras', '20 °C, 52 %', ['term']); info('Oras tinka: gamintojas leidžia 15–25 °C ir 30–85 % drėgmę. Šlapi darbai kambaryje baigti.'); return ok(); }
  if (d === 'cm') { if (s.cm) return ne(`Jau pamatuota: ${sk(SK.cm)} % CM.`); s.cm = true; rodmuo('CM matuoklis', `${sk(SK.cm)} % CM`, ['pagr']); info(`Cementinis pagrindas be šildymo gali turėti iki ${SK.cmRiba} %. Šis pakankamai sausas. Mėginį iš betono iškalk su akiniais, ten, kur nėra vamzdžių, o skylutę užtaisyk.`); return ok(); }
  if (d === 'liniuote') {
    if (s.atv && s.kaub && !s.duob) return ne('Kauburys šalia, po danga jo nepamatuosi. Pirma nuimk plėvelę.');
    if (s.kaub || s.duob) { if (s.lyg === 'rasta' && s.z.lyg === `${s.kaub}${s.duob}`) return ne('Nelygumai jau pažymėti pieštuku. Pirma juos sutvarkyk.'); s.lyg = 'rasta'; s.z.lyg = `${s.kaub}${s.duob}`; const x = [s.kaub && `kauburys ${SK.kaub} mm`, s.duob && `duobė ${SK.duob} mm`].filter(Boolean); rodmuo('Liniuotė', x.join(', '), [s.kaub ? 'kaub' : 'duob']); info(`Leidžiama iki ${SK.lygumas} mm per 2 m. Vietos pažymėtos raudonai.`); return ok(); }
    if (s.lyg === 'gerai') return ne('Pagrindas jau patikrintas, jis lygus.'); s.lyg = 'gerai'; rodmuo('Liniuotė', 'iki 2 mm', ['pagr']); info('Pagrindas lygus: tarpas po liniuote visur mažesnis kaip 4 mm.'); return ok();
  }
  if (d === 'slif') { if (be()) return ok(); s.kaub = false; s.trup = true; info('Kauburys nušlifuotas. Liko dulkių.'); return ok(); }
  if (d === 'misinys') { s.duob = false; keista(); info(s.plev ? 'Duobė užlyginta. Palaukta, kol mišinys išdžius.' : 'Duobė užlyginta. Palauk, kol mišinys visai išdžius, – laiką nurodo jo gamintojas.'); return ok(); }
  if (d === 'siurblys') { if (!s.trup) return ne('Čia jau švaru.'); s.trup = false; keista(); info('Dulkės ir akmenukai susiurbti.'); return ok(); }
  if (d === 'plevele') { if (!s.cm) { klaida('nepamatuota'); return ok(); } s.plev = kiek; s.siule = false; keista(); info(kiek === 'lovio' ? 'Plėvelė patiesta, kraštai užlenkti ant sienų. Per vidurį liko siūlė.' : 'Plėvelė patiesta iki sienų, be užlaidų.'); if (s.trup) klaida('trupiniai', { rodmuo: 'Po plėvele liko akmenukų ir dulkių.' }); return ok(); }
  if (d === 'lipni') { s.siule = true; keista(); info('Siūlė suklijuota per visą ilgį.'); return ok(); }
  if (d === 'paklotas') { if (!s.plev) { klaida('bePleveles'); return ok(); } s.pakl++; keista(); if (s.pakl > 1) klaida('duPaklotai'); else info('Paklotas patiestas vienu sluoksniu, kraštas prie krašto.'); if (s.pakl === 1 && (s.kaub || s.duob)) klaida('nelygu', { rodmuo: s.lyg ? 'Pažymėti nelygumai liko nesutvarkyti.' : 'Lygumo netikrinai: po paklotu liko kauburys ir duobė.' }); return ok(); }
  if (d === 'piestukas') { if (s.planas === kiek) return ne('Toks plotis jau įrašytas.'); s.planas = kiek; s.pj = null; const p = paskutine(kiek); if (!planasGeras(kiek)) klaida('siauraEile', { rodmuo: `Pirma eilė – ${kiek} mm, paskutinė – ${p} mm. Mažiausiai turi būti ${SK.eile} mm.` }); else info(`Planas: pirma eilė ${kiek} mm, paskutinė ${p} mm.`); return ok(); }
  if (d === 'tarpikliai') { if (s.tarp === kiek) return ne('Tokie tarpikliai jau sudėti.'); s.tarp = kiek; if (kiek < SK.tarpMin) klaida('beTarpo', { rodmuo: `Iki sienos ${kiek} mm, o reikia 8–10 mm.` }); else if (kiek > SK.tarpMax) klaida('perDidelis', { rodmuo: `Tarpas ${kiek} mm, o grindjuostė dengia ${SK.juoste} mm. Grindims susitraukus liks plyšys.` }); else info(`Tarpikliai sudėti palei visas sienas: tarpas ${kiek} mm.${kiek > SK.tarpas ? ' Instrukcijoje 8–10 mm. Tiek dar tinka, nes grindjuostė tarpą uždengs.' : ''}`); return ok(); }
  if (d === 'pjuklas') {
    if (be()) return ok();
    if (t === 'kozl') { s.pj = s.planas; info(s.planas < SK.plotis ? `Pirmos eilės lentos išilgai susiaurintos iki ${s.planas} mm. Nupjauta pusė bus prie sienos. Eilės galas atpjautas prieš siaurinant, todėl jo atraiža liko viso ${SK.plotis} mm pločio.` : 'Pirmos eilės siaurinti nereikia.'); return ok(); }
    if (t === 'stakta') { if (s.stakta === kiek) return ne('Lenta jau išpjauta.'); s.stakta = kiek; if (kiek === 'aplink') klaida('atremta', { rodmuo: 'Lenta priglunda prie staktos: tarpo nėra.' }); else info('Stakta patrumpinta lentos ir pakloto storiu. Lenta pasislenka po ja.'); return ok(); }
    s.tarpas = SK.tarpas; keista(); s.z.metai = false; info(`Kraštinės lentos nupjautos vietoje: tarpas prie sienos vėl ${SK.tarpas} mm.`); return ok();
  }
  if (d === 'karuna') { if (be()) return ok(); if (s.skyle >= kiek) return ne('Tokia ar didesnė anga jau išgręžta.'); s.skyle = kiek; const p = (kiek - SK.vamzdis) / 2; if (!skyleGera(s)) klaida('atremta', { rodmuo: `Aplink vamzdį lieka ${sk(p)} mm, o reikia 8–10 mm.` }); else info(`Anga ${kiek} mm: aplink vamzdį lieka ${sk(p)} mm. Tarpą uždengs rozetė.`); return ok(); }
  if (d === 'lenta') {
    if (s.atv) return ne('Paklotas atverstas. Pirma rankomis užversk jį atgal.');
    if (t === 'e1') {
      if (s.tarp === null) { klaida('beTarpo', { rodmuo: 'Tarpiklių nėra: lentos priglustų prie sienos.' }); return ok(); } if (s.planas && s.pj !== s.planas) return ne(`Pagal planą pirma eilė – ${s.planas} mm. Pirma ją nupjauk ant ožio.`);
      e.e1 = { st: SK.lenta, pl: s.planas || SK.plotis, k: true }; s.tarpas = s.tarp; keista(); info(`Pirma eilė paklota ir išlyginta pagal virvę: ${gabalai(SK.lenta).join(' + ')} mm.`); if (!planasGeras(e.e1.pl)) klaida('siauraEile', { rodmuo: `Paskutinei eilei liks tik ${paskutine(e.e1.pl)} mm.` }); if (s.laukta !== '48') klaida('beAklimatizacijos', { rodmuo: s.laukta === '24' ? 'Pakai patalpoje gulėjo tik parą.' : 'Pakai kambaryje neišgulėjo.' }); return ok();
    }
    if (t === 'eL') { e.eL = { k: false }; keista(); s.z.metai = false; info('Likusios eilės paklotos tuo pačiu raštu. Lentos dar tik sukabintos.'); if (atremta(s)) klaida('atremta', { rodmuo: s.skyle === null ? 'Lenta remiasi į vamzdį: angos nėra.' : !skyleGera(s) ? 'Anga vamzdžiui per maža.' : 'Lenta remiasi į durų staktą.' }); return ok(); }
    const st = PR[kiek](s, t), pr = s.eil[t === 'e2' ? 'e1' : 'e2'].st, b = eilesKlaida(pr, st); e[t] = { st, k: false }; keista();
    if (b) klaida(b, { rodmuo: b === 'trumpasGabalas' ? `Eilėje liko ${Math.min(...gabalai(st))} mm gabalas, o trumpiausias turi būti ${SK.gabalas} mm.` : `Siūlės perstumtos tik ${F.poslinkis(gabalai(pr), gabalai(st))} mm.` }); else info(`Eilė sukabinta kampu ir nuleista: ${gabalai(st).join(' + ')} mm. Siūlės perstumtos ${F.poslinkis(gabalai(pr), gabalai(st))} mm.`); return ok();
  }
  if (d === 'plaktukas') { if (s.atv) return ne('Paklotas atverstas. Pirma užversk jį atgal.'); if (kiek === 'briauna') { klaida('beTrinkeles'); return ok(); } e[t].k = true; keista(); info('Spynos suspaustos per visą ilgį: nei plyšio, nei laiptelio.'); return ok(); }
  if (d === 'profilis') { if (s.durys === kiek) return ne('Duryse grindys jau paklotos ištisai.'); s.durys = kiek; keista(); if (kiek === 'istisai') klaida('beSiules'); else info('Durų angoje palikta siūlė, ją dengia profilis. Kambariai juda atskirai.'); return ok(); }
  if (d === 'ieskiklis') { s.ieskota = true; rodmuo('Ieškiklis', 'laidas 30 cm aukštyje', ['siena']); info('Prie pat grindų laidų ir vamzdžių nėra. Pavojinga vieta pažymėta pieštuku.'); return ok(); }
  if (d === 'juoste') { if (!s.ieskota) { klaida('greztaAklai', { efektas: 'smugis' }); return ok(); } s.juoste = kiek; keista(); if (kiek === 'grindys') klaida('prieGrindu'); else info('Grindjuostė prisukta prie sienos, plėvelės perteklius virš jos nupjautas. Po ja grindys gali judėti.'); if (s.tarp !== null) klaida('tarpikliaiPalikti', { rodmuo: 'Už grindjuostės liko tarpikliai.' }); return ok(); }
  return ne('Su šiuo daiktu čia nieko nepadarysi.');
}

export const klaidos = {
  beAklimatizacijos: { pav: 'Lentos neišgulėjo patalpoje', pasekme: 'Po kelių savaičių siūlės prasiveria arba lentos pakyla.', kodel: 'Lentos prisitaiko prie kambario oro. Jei jos jau suspaustos, prisitaikydamos traukia viena kitą.', taisyti: `Išrink lentas ir palaikyk patalpoje ${SK.h} valandas, neatidarytuose pakuose.` },
  nepamatuota: { pav: 'Nepamatuota pagrindo drėgmė', kritine: true, pasekme: 'Lentų kraštai išbrinksta, po grindimis atsiranda pelėsis. Visas grindis tenka išmesti.', kodel: 'Betonas atrodo sausas, nors viduje dar drėgnas. Iš akies to nematyti.', taisyti: `Pamatuok karbidiniu matuokliu. Cementiniam pagrindui be šildymo – ne daugiau kaip ${SK.cmRiba} % CM.` },
  bePleveles: { pav: 'Ant betono nėra drėgmės plėvelės', kritine: true, pasekme: 'Garai iš betono patenka į lentas, briaunos išbrinksta.', kodel: 'Net sausas betonas visą laiką praleidžia šiek tiek garų. Juos sulaiko tik ištisinė plėvelė.', taisyti: 'Pirma ištiesk plėvelę su užlaidomis ir suklijuok siūlę, tada klok paklotą.' },
  pleveleTrumpa: { pav: 'Plėvelė be užlaidų', pasekme: 'Pro kraštus garai patenka į lentas, prie sienų pakyla briaunos.', kodel: 'Plėvelė veikia kaip lovys: kraštai turi būti pakelti ant sienų.', taisyti: 'Nuimk ir patiesk iš naujo, kraštus užlenk ant sienų.' },
  siuleAtvira: { pav: 'Nesuklijuota plėvelės siūlė', pasekme: 'Ties siūle garai patenka į lentas ir jų briaunos pakyla.', kodel: 'Garams užtenka ir siauro plyšio.', taisyti: 'Atidenk siūlę ir suklijuok ją lipnia juosta per visą ilgį.' },
  nelygu: { pav: 'Nelygus pagrindas', pasekme: 'Grindys įlinksta, girgžda, ilgainiui lūžta spynos.', kodel: 'Virš duobės lenta kabo ore, o ant kauburio svyruoja. Kiekvienas žingsnis lanksto spyną.', taisyti: `Kauburį nušlifuok, duobę užlygink mišiniu. Per 2 m gali likti iki ${SK.lygumas} mm.` },
  trupiniai: { pav: 'Ant pagrindo liko trupinių', pasekme: 'Einant traška, akmenukas praduria plėvelę.', kodel: 'Grindys guli visu paviršiumi, todėl jaučiasi net mažas akmenukas.', taisyti: 'Atidenk pagrindą ir išsiurbk.' },
  duPaklotai: { pav: 'Du paklotai', pasekme: 'Grindys spyruokliuoja, spynos lūžta.', kodel: 'Dvigubas paklotas sminga per giliai, ir lenta kaskart linksta ties spyna.', taisyti: 'Palik vieną sluoksnį.' },
  siauraEile: { pav: 'Per siaura kraštinė eilė', pasekme: 'Siaura juosta atsilaisvina ir juda.', kodel: 'Kraštinę eilę laiko tik viena spyna. Kuo juosta siauresnė, tuo mažesnis plotas ją prispaudžia.', taisyti: 'Plotį padalyk: susiaurink pirmą eilę, kad abi kraštinės būtų bent 50 mm.' },
  beTarpo: { pav: 'Nėra tarpo prie sienos', pasekme: 'Drėgną sezoną grindys plečiasi, atsiremia į sieną ir išsipučia.', kodel: 'Laminatas traukiasi ir plečiasi kartu su oro drėgme. Jam reikia laisvos vietos iš visų pusių.', taisyti: 'Tarp grindų ir sienos palik 8–10 mm. Jei jau paklota – kraštą nupjauk.' },
  perDidelis: { pav: 'Per didelis tarpas prie sienos', pasekme: 'Žiemą grindys susitraukia, ir iš po grindjuostės išlenda plyšys.', kodel: `Grindjuostė dengia tik ${SK.juoste} mm, o grindys dar juda.`, taisyti: 'Imk 8–10 mm tarpiklius.' },
  siulesSutampa: { pav: 'Galinės siūlės per arti', pasekme: 'Grindys netenka tvirtumo, siūlės išsiskiria.', kodel: 'Siūlę turi laikyti gretimos eilės sveika lenta. Kai siūlės sutampa, laikyti nėra kam.', taisyti: 'Eilę pradėk kito ilgio gabalu, kad siūlės būtų perstumtos bent 30 cm.' },
  trumpasGabalas: { pav: 'Per trumpas lentos gabalas', pasekme: 'Trumpas gabalas atsilaisvina ir kilnojasi.', kodel: 'Jo spyna per trumpa, kad išlaikytų žingsnį.', taisyti: 'Gabalas turi būti bent 30 cm. Trumpesnę atraižą palik kitam darbui.' },
  beTrinkeles: { pav: 'Kalta tiesiai į briauną', pasekme: 'Briauna aplūžo, spyna nebeužsifiksuos.', kodel: 'Plaktukas smogia į vieną tašką, o spynos liežuvėlis plonas.', taisyti: 'Kalk per trinkelę: ji smūgį paskirsto. Aplūžusią lentą pakeisk.' },
  spynaAtvira: { pav: 'Nesuspausta spyna', pasekme: 'Tarp lentų lieka plyšys, į jį krenta purvas ir vanduo.', kodel: 'Spyna laiko tik užsifiksavusi per visą ilgį. Kitos eilės jos nebesutrauks.', taisyti: 'Kiekvieną eilę suspausk per trinkelę iškart paklojęs.' },
  atremta: { pav: 'Lenta atremta į vamzdį ar staktą', pasekme: 'Vienas taškas sulaiko visas grindis: kitur jos kyla arba prasiveria.', kodel: 'Tarpas reikalingas aplink kiekvieną kietą daiktą, ne tik prie sienų.', taisyti: 'Aplink vamzdį palik 8–10 mm, staktą patrumpink ir lentą pakišk po ja.' },
  beSiules: { pav: 'Per duris klota be siūlės', pasekme: 'Kambariai juda skirtingai, ir grindys plyšta siauriausioje vietoje – duryse.', kodel: 'Dvi didelės plokštumos traukia siaurą tarpdurį į priešingas puses.', taisyti: 'Duryse palik siūlę ir uždenk ją profiliu.' },
  tarpikliaiPalikti: { pav: 'Neišimti tarpikliai', pasekme: 'Grindys remiasi į tarpiklius taip pat, kaip remtųsi į sieną.', kodel: 'Tarpikliai reikalingi tik klojant. Vėliau tarpas turi būti tuščias.', taisyti: 'Nuimk grindjuostę ir išimk visus tarpiklius.' },
  prieGrindu: { pav: 'Grindjuostė prisukta prie grindų', pasekme: 'Grindys nebegali judėti: juosta plyšta arba prasiveria siūlės.', kodel: 'Varžtas grindis prikala prie pagrindo.', taisyti: 'Grindjuostę tvirtink tik prie sienos.' },
  greztaAklai: { pav: 'Gręžta nepatikrinus sienos', kritine: true, pasekme: 'Grąžtas gali pataikyti į laidą ar vamzdį: nutrenks arba užlies.', kodel: 'Prie grindų dažnai eina šildymo vamzdžiai ir lizdų laidai, o sienoje jų nematyti.', taisyti: 'Pirma sieną patikrink ieškikliu. Pragręžus – išjunk elektrą ar vandenį ir kviesk meistrą.' },
  beApsaugu: { pav: 'Dirbta be akinių, respiratoriaus ir ausinių', kritine: true, pasekme: 'Skiedra į akį, dulkės į plaučius. Šlifuojamo betono dulkės ypač kenksmingos.', kodel: 'Pjūklas, šlifuoklis ir grąžtas drožles bei dulkes svaido į visas puses.', taisyti: 'Pirma užsidėk apsaugas – jos guli ant dėžės prie pjovimo vietos.' },
};

const V = (d, t, kiek) => ({ d, t, ...(kiek !== undefined && { kiek }) });
// Kitas ardymo veiksmas, kol nuimta viskas iki „iki“ (imtinai)
function ardyk(s, iki) {
  if (s.juoste) return V('rankos', 'apacia'); if (iki === 'juoste') return null; if (s.atv) return V('rankos', 'atv');
  for (const k of [...EIL].reverse()) { if (s.eil[k]) return V('rankos', k); if (k === iki) return null; }
  if (s.pakl) return V('rankos', 'pagr'); if (iki === 'pakl') return null; return s.plev ? V('rankos', 'pagr') : null;
}
const saugu = (s, v) => (s.apsaugos ? v : V('rankos', 'apsaug'));
const eOk = (s, k) => !!s.eil[k] && s.eil[k].k && !eKl(s, k);
const Z = {
  instr: { id: 'instr', nr: [1], pav: 'Perskaityk instrukciją ir išmatuok', zona: 'lapas', ka: 'Perskaityk lentų gamintojo lapą, tada rulete išmatuok kambarį.', kodel: 'Kiekvieno gamintojo ribos kitokios, o garantija galioja tik jų laikantis.', tikrinti: 'Žinai drėgmės, lygumo ir tarpų ribas bei kambario plotą.', atlikta: (s) => s.instr && s.matuota, kitas: (s) => (!s.instr ? V('rankos', 'lapas') : V('rulete', 'kamb')) },
  oras: { id: 'oras', nr: [2, 3], pav: 'Palauk, kol lentos apsipras', zona: 'pagr', ka: `Pamatuok oro temperatūrą ir drėgmę. Pakus paguldyk kambaryje ir palauk ${SK.h} valandas.`, kodel: 'Lentos turi prisitaikyti prie kambario prieš sukabinant, o ne po to.', tikrinti: 'Oras ribose, pakai neatidaryti gulėjo visą laiką.', atlikta: (s) => s.oras && s.laukta === '48', kitas: (s) => (!s.oras ? V('termometras', 'term') : ardyk(s, 'plev') || V('rankos', 'pakai', '48')) },
  dregme: { id: 'dregme', nr: [4], pav: 'Pamatuok pagrindo drėgmę', zona: 'pagr', ka: 'Karbidiniu matuokliu pamatuok betono drėgmę.', kodel: 'Drėgmė iš betono išpučia lentas, o iš akies jos nematyti.', tikrinti: `Ne daugiau kaip ${SK.cmRiba} % CM. Rezultatas užrašytas.`, atlikta: (s) => s.cm, kitas: () => V('cm', 'pagr') },
  lygumas: { id: 'lygumas', nr: [5], pav: 'Patikrink ir išlygink pagrindą', zona: 'pagr', ka: 'Liniuote surask nelygumus. Kauburį nušlifuok (su akiniais ir respiratoriumi), duobę užlygink mišiniu, tada patikrink dar kartą.', kodel: 'Ant kauburių ir duobių lentos svyruoja, girgžda, o spynos lūžta.', tikrinti: `Po 2 m liniuote tarpas ne didesnis kaip ${SK.lygumas} mm.`, atlikta: (s) => s.lyg === 'gerai' && !s.kaub && !s.duob, kitas: (s) => (s.kaub ? ardyk(s, 'plev') : ikiBetono(s)) || (!s.lyg ? V('liniuote', 'pagr') : s.kaub ? saugu(s, V('slif', 'kaub')) : s.duob ? V('misinys', 'duob') : V('liniuote', 'pagr')) },
  plevele: { id: 'plevele', nr: [6], pav: 'Išsiurbk ir ištiesk plėvelę', zona: 'pagr', ka: 'Išsiurbk pagrindą. Plėvelės kraštus užlenk ant sienų, siūlę suklijuok.', kodel: 'Plėvelė sulaiko iš betono kylančius garus, o trupiniai po grindimis traška.', tikrinti: 'Plėvelė dengia viską, kraštai pakelti, siūlė suklijuota.', atlikta: (s) => s.plev === 'lovio' && s.siule && !s.trup, kitas: (s) => (s.plev && (s.trup || s.plev !== 'lovio') ? ardyk(s, 'plev') : s.trup ? V('siurblys', 'pagr') : !s.plev ? V('plevele', 'pagr', 'lovio') : ardyk(s, 'pakl') || V('lipni', 'siule')) },
  planas: { id: 'planas', nr: [7], pav: 'Patiesk paklotą ir suplanuok eiles', zona: 'lapas', ka: 'Patiesk vieną pakloto sluoksnį. Plane parink pirmos eilės plotį taip, kad ir paskutinė nebūtų siaura.', kodel: 'Siaura kraštinė juosta neišsilaiko. Pirmos eilės plotis nulemia, kiek liks paskutinei.', tikrinti: `Pirma ir paskutinė eilės – bent ${SK.eile} mm.`, atlikta: (s) => s.pakl === 1 && planasGeras(s.planas) && (!s.eil.e1 || planasGeras(s.eil.e1.pl)), kitas: (s) => (s.pakl > 1 ? ardyk(s, 'pakl') : !s.pakl ? V('paklotas', 'pagr') : ardyk(s, 'e1') || V('piestukas', 'planas', 120)) },
  pirma: { id: 'pirma', nr: [8], pav: 'Paklok pirmą eilę su tarpikliais', zona: 'krastas', ka: `Prie sienų sudėk ${SK.tarpas} mm tarpiklius. Pirmos eilės lentas susiaurink pagal planą ir paklok.`, kodel: 'Grindys plaukioja: kur jos atsiremia, ten pučiasi.', tikrinti: 'Eilė tiesi, tarpas prie sienų vienodas.', atlikta: (s) => !!s.eil.e1 && tarpasGeras(s.tarpas) && s.eil.e1.pl === s.planas, kitas: (s) => {
    if (s.eil.e1 && s.tarpas < SK.tarpMin && s.eil.e1.pl === s.planas && s.tarp === null) return ardyk(s, 'juoste') || saugu(s, V('pjuklas', 'krast'));
    return ardyk(s, 'e1') || (!tarpasGeras(s.tarp) ? V('tarpikliai', 'sienaT', SK.tarpas) : s.pj !== s.planas ? saugu(s, V('pjuklas', 'kozl')) : V('lenta', 'e1')); } },
  eiles: { id: 'eiles', nr: [9], pav: 'Paklok antrą ir trečią eilę', zona: 'pagr', ka: 'Lentą kabink kampu ir nuleisk. Eilę pradėk tokiu gabalu, kad siūlės būtų perstumtos. Kiekvieną eilę suspausk per trinkelę.', kodel: 'Perstumtos siūlės laiko viena kitą, o neužsifiksavusi spyna vėliau prasiveria.', tikrinti: 'Siūlės perstumtos bent 30 cm, gabalai ne trumpesni kaip 30 cm, plyšių nėra.', atlikta: (s) => eOk(s, 'e2') && eOk(s, 'e3'), kitas: (s) => {
    for (const k of ['e2', 'e3']) { if (s.eil[k] && eKl(s, k)) return ardyk(s, k); if (!s.eil[k]) { if (s.atv) return V('rankos', 'atv'); const pr = s.eil[k === 'e2' ? 'e1' : 'e2'].st; return V('lenta', k, variantai(s, k).find((v) => !eilesKlaida(pr, PR[v](s, k)))); } if (!s.eil[k].k) return ardyk(s, 'juoste') || (s.atv ? V('rankos', 'atv') : V('plaktukas', k, 'trinkele')); } return null; } },
  kliutys: { id: 'kliutys', nr: [10], pav: 'Apeik vamzdį ir staktą', zona: 'vamz', ka: `Lentoje išgręžk ${SK.skyle} mm angą ${SK.vamzdis} mm vamzdžiui. Durų staktą patrumpink.`, kodel: 'Vietos judėti reikia aplink kiekvieną kietą daiktą.', tikrinti: 'Aplink vamzdį lieka 8–10 mm, lenta palenda po stakta.', atlikta: (s) => !atremta(s), kitas: (s) => ardyk(s, 'eL') || saugu(s, !skyleGera(s) ? V('karuna', 'vamz', SK.skyle) : V('pjuklas', 'stakta', 'trumpinta')) },
  likusios: { id: 'likusios', nr: [9], pav: 'Paklok likusias eiles', zona: 'pagr', ka: 'Tuo pačiu raštu paklok visas likusias eiles ir suspausk jas per trinkelę.', kodel: 'Raštas kartojasi, todėl siūlės lieka perstumtos per visą kambarį.', tikrinti: 'Grindys paklotos iki priešingos sienos, tarp lentų nėra plyšių.', atlikta: (s) => !!s.eil.eL && s.eil.eL.k, kitas: (s) => (s.atv ? V('rankos', 'atv') : !s.eil.eL ? V('lenta', 'eL') : ardyk(s, 'juoste') || V('plaktukas', 'eL', 'trinkele')) },
  durys: { id: 'durys', nr: [11], pav: 'Įrenk siūlę duryse', zona: 'dur', ka: 'Durų angoje palik tarpą ir uždenk jį perėjimo profiliu.', kodel: 'Du kambariai plečiasi skirtingai. Be siūlės grindys plyštų duryse.', tikrinti: 'Profilis dengia siūlę ir nespaudžia lentų.', atlikta: (s) => s.durys === 'profilis', kitas: () => V('profilis', 'durys', 'profilis') },
  apdaila: { id: 'apdaila', nr: [12], pav: 'Išimk tarpiklius, pritvirtink grindjuostę', zona: 'krastas', ka: 'Išimk visus tarpiklius. Sieną patikrink ieškikliu, tada grindjuostę prisuk prie sienos.', kodel: 'Prie grindų prisukta juosta ar likęs tarpiklis grindis sustabdo.', tikrinti: 'Tarpas tuščias, juosta jį dengia ir laikosi tik prie sienos.', atlikta: (s) => s.tarp === null && s.ieskota && s.juoste === 'siena', kitas: (s) => (s.juoste ? V('rankos', 'apacia') : s.tarp !== null ? V('rankos', 'tarp') : !s.ieskota ? V('ieskiklis', 'siena') : V('juoste', 'apacia', 'siena')) },
  bandyti: { id: 'bandyti', nr: [], pav: 'Išbandyk grindis', zona: 'pagr', ka: 'Pereik grindis skersai ir išilgai. Tada kalendoriumi prasuk metus: ar jos nepajudės keičiantis drėgmei?', kodel: 'Dauguma klojimo klaidų pasirodo ne tą pačią dieną, o po sezono.', tikrinti: 'Negirgžda, neįlinksta, po metų niekas neiškilo ir neprasivėrė.', atlikta: (s) => s.pereita && s.metai, kitas: (s) => (!s.pereita ? V('rankos', 'grind') : V('rankos', 'kalend')) },
};
export const zingsniai = Object.values(Z);

const gG = (pav, ka, kodel, tikrinti, atlikta, kitas) => ({ id: 'taisyti', nr: [], pav, zona: 'pagr', ka, kodel, tikrinti, atlikta, kitas });
const atidenk = (s) => (s.atv ? null : s.juoste ? V('rankos', 'apacia') : s.eil.eL ? V('rankos', 'eL') : s.eil.e1 ? V('rankos', 'atv') : s.pakl ? V('rankos', 'pagr') : null);
const ikiBetono = (s) => atidenk(s) || (!s.atv && s.plev ? V('rankos', 'pagr') : null);
const gAtid = (iki, pas_) => ({ id: 'atidengti', nr: [], pav: iki === 'juoste' ? 'Atidenk grindų kraštą' : 'Išrink lentas iki įtartinos vietos', zona: iki === 'juoste' ? 'krastas' : 'pagr', ka: iki === 'juoste' ? 'Nuimk grindjuostę ir pažiūrėk, ar yra tarpas.' : 'Nuimk grindjuostę, išrink eiles iki tos vietos ir atversk paklotą.', kodel: 'Priežastis slypi po danga. Spėti neverta – reikia pamatyti.', tikrinti: iki === 'juoste' ? 'Matyti grindų kraštas prie sienos.' : 'Matyti pagrindas ir plėvelė.', atlikta: (s) => pas_(s) || (iki === 'juoste' ? !s.juoste : s.atv || !s.pakl), kitas: (s) => (iki === 'juoste' ? V('rankos', 'apacia') : atidenk(s)) });
const g = (id, pozymis, priezastis, taisymas, kur, keisti, iki, taisyk) => ({ id, pozymis, priezastis, taisymas, kur, uzduotis: 'Atidenk, rask priežastį, pataisyk, paklok atgal ir išbandyk.', zingsniai: [gAtid(iki, taisyk.atlikta), taisyk, Z.lygumas, Z.plevele, Z.planas, Z.pirma, Z.eiles, Z.likusios, Z.durys, Z.apdaila, Z.bandyti], paruosti: (s) => { s.pereita = s.metai = false; s.apsaugos = false; s.z = { metai: true }; keisti(s); return s; } });
export const gedimai = [
  g('isputo', 'Grindys kambario viduryje išsipūtė kauburiu.', 'Prie sienos nėra tarpo: išsiplėtusios grindys atsirėmė.', 'Nuimti grindjuostę ir kraštines lentas nupjauti iki 10 mm tarpo.', 'pagr', (s) => { s.tarpas = 0; }, 'juoste', gG('Atlaisvink kraštą', 'Užsidėk apsaugas ir pjūklu nupjauk kraštines lentas, kad iki sienos liktų 10 mm.', 'Kai grindys nebesiremia, kauburys nusileidžia.', 'Tarpas prie sienos vienodas, kauburio nebėra.', (s) => !s.eil.e1 || tarpasGeras(s.tarpas), (s) => ardyk(s, s.tarp === null && s.tarpas < SK.tarpMin ? 'juoste' : 'e1') || saugu(s, V('pjuklas', 'krast')))),
  g('plysys', 'Tarp lentų atsivėrė plyšys, į jį krenta trupiniai.', 'Trečios eilės spyna klojant nebuvo suspausta.', 'Nuimti grindjuostę ir eilę suglausti per trinkelę.', 'pagr', (s) => { s.eil.e3.k = false; }, 'juoste', gG('Suglausk eilę', 'Per trinkelę suspausk eilę, kurioje matyti plyšys.', 'Spyna laiko tik užsifiksavusi per visą ilgį.', 'Plyšio nebėra.', (s) => !s.eil.e3 || s.eil.e3.k, (s) => ardyk(s, 'juoste') || (s.atv ? V('rankos', 'atv') : V('plaktukas', 'e3', 'trinkele')))),
  g('traska', 'Einant viena vieta girgžda ir traška.', 'Po paklotu liko akmenukų.', 'Išrinkti eiles iki tos vietos, atversti paklotą, išsiurbti ir pakloti atgal.', 'pagr', (s) => { s.trup = true; }, 'atv', gG('Pašalink priežastį', 'Apžiūrėk pagrindą po paklotu ir sutvarkyk, ką radai.', 'Grindys guli visu paviršiumi, todėl jaučiasi net mažas akmenukas.', 'Pagrindas švarus.', (s) => !s.trup, (s) => ikiBetono(s) || V('siurblys', 'pagr'))),
  g('bumbsi', 'Vienoje vietoje lenta „bumbsi“ ir įlinksta.', 'Po grindimis pagrinde duobė.', 'Išrinkti eiles iki tos vietos, užlyginti duobę, palaukti, kol išdžius, ir pakloti atgal.', 'pagr', (s) => { s.duob = true; }, 'atv', gG('Pašalink priežastį', 'Apžiūrėk pagrindą po paklotu ir sutvarkyk, ką radai.', 'Virš duobės lenta kabo ore, ir spyna kaskart linksta.', 'Pagrindas lygus ir išdžiūvęs.', (s) => !s.duob, (s) => ikiBetono(s) || V('misinys', 'duob'))),
  g('briaunos', 'Per vidurį lentų briaunos pakilo, nors vandens niekas neišpylė.', 'Drėgmė iš apačios: plėvelės siūlė nesuklijuota.', 'Išrinkti eiles iki tos vietos, suklijuoti siūlę, išbrinkusias lentas pakeisti.', 'pagr', (s) => { s.siule = false; }, 'atv', gG('Pašalink priežastį', 'Apžiūrėk plėvelę ir sutvarkyk, ką radai. Išbrinkusios lentos keičiamos naujomis.', 'Garams iš betono užtenka ir siauro plyšio.', 'Plėvelė ištisinė.', (s) => s.siule, (s) => (s.plev ? atidenk(s) || V('lipni', 'siule') : Z.plevele.kitas(s)))),
];
export default { kodas: 'P1', pradine, daiktai, taikiniai, zonos, galimi, kodelNe, antri, parametras, atlikti, bukle, ispejimai, klaidos, zingsniai, gedimai };
