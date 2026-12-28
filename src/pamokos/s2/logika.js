// S2 – vamzdžių jungtys. Gryna logika. Nuotėkį ir slėgio bandymą skaičiuoja src/fizika/vanduo.js.
import * as W from '../../fizika/vanduo.js';
import * as PZ from './piesiniai.js';

export const SK = {
  bar: 3, darbinis: 6, bandymo: 9, bandymoMax: 15, // bandoma 1,5 karto darbiniu slėgiu, ne daugiau kaip 15 bar
  R: 80, Rsp: 64, // mažiausias lenkimo spindulys: ranka ir su vidine spyruokle, 16 x 2 mm
  ziedMin: 0.5, ziedMax: 1, verMin: 0.75, verMax: 1.25, // žiedo atstumas nuo krašto (mm); veržimas po pasipriešinimo (aps.) – prielaida
  kampas: 3, kr30: 0.6, kr120: 0.2, a: 180, b: 160, // tiesios dalys iki posūkio ir už jo, mm
};
export const ILGIS = Math.round(SK.a + SK.b + W.lankas(SK.R));
const kl = (o) => structuredClone(o), sk = (x, n = 1) => x.toFixed(n).replace('.', ',');
const naujas = () => ({ matuota: false, pj: null, R: null, kalA: false, kalB: false, verz: false, zied: null });
export const pradine = () => ({
  iv: true, cia: false, bar: SK.bar, sen: { pj: null, kal: false },
  jung: null, // { sis: 'sava'|'kita', K: null|{ ist, zal, ziaunos, n }, D: … }
  n: naujas(), B: null, // užveržiama jungtis: { ist, sukta, }
  srieg: true, laik: { l1: null, l2: null }, pomp: false, oras: true, band: { s30: false, s120: false }, apd: null, bandyta: false, z: {},
});

// Kiek kuri jungtis praleidžia: { plysys, busena } pagal vietą
export const sandurosVisos = (s) => {
  const o = {}, P = (g) => W.presuota({ istumta: g.ist / 100, profilis: g.ziaunos === 'U16', kalibruota: !g.zal, kartai: g.n, sistema: s.jung.sis === 'sava' });
  if (s.jung?.K) o.K = P(s.jung.K); if (s.jung?.D) o.D = P(s.jung.D);
  if (s.B) { const zb = s.n.zied !== null && s.n.zied >= SK.ziedMin && s.n.zied <= SK.ziedMax; o.B = s.B.ist < 90 ? { sandari: false, plysys: 0.6 } : W.sandura({ sukta: s.B.sukta, min: SK.verMin, max: SK.verMax, tarpine: s.n.zied !== null, taisyklinga: zb && !s.B.zal }); }
  if (!s.srieg) o.sriegis = { sandari: false, plysys: 0.08 };
  return o;
};
export const plysys = (s) => Object.values(sandurosVisos(s)).reduce((a, q) => a + q.plysys, 0);
export const nuotekiai = (s) => Object.fromEntries(Object.entries(sandurosVisos(s)).map(([k, q]) => [k, W.istekejimas(q.plysys, s.bar)]));
const surinkta = (s) => !!(s.jung?.K && s.jung?.D && s.B);
const linija = (s) => surinkta(s) && s.jung.K.n > 0 && s.jung.D.n > 0;
export const isbandyta = (s) => !!(s.band.pr && s.band.s30 && s.band.s120);
const riba = (sp) => (sp ? SK.Rsp : SK.R);

// Paslėptos klaidos
export function bukle(s) {
  const k = new Set(), j = s.jung;
  if ((s.sen.pj !== null && Math.abs(s.sen.pj) > SK.kampas) || (s.n.pj !== null && Math.abs(s.n.pj) > SK.kampas)) k.add('kreivai');
  if (j?.sis === 'kita') k.add('sumaisyta');
  for (const g of [j?.K, j?.D]) if (g) { if (g.zal) k.add('nekalibruota'); if (g.n && g.ist < 90) k.add('neistumta'); if (g.n && g.ziaunos !== 'U16') k.add('ziaunos'); if (g.n > 1) k.add('dukart'); }
  if (s.n.R !== null && s.n.luzes) k.add('lenkimas');
  if (s.n.zied !== null && (s.n.zied < SK.ziedMin || s.n.zied > SK.ziedMax)) k.add('ziedas');
  if (s.B) { if (s.B.zal) k.add('nekalibruota'); if (s.B.ist < 90) k.add('neistumta'); if (s.B.sukta > 0 && s.B.sukta < SK.verMin) k.add('neuzverzta'); if (s.B.sukta > SK.verMax) k.add('perverzta'); }
  if (!s.srieg) k.add('vienuRaktu');
  if (Object.values(s.laik).includes('kietai')) k.add('kietai');
  if (s.apd === 'aklina') k.add('nepasiekiama');
  return [...k];
}
export const ispejimai = [];

export const daiktai = [
  { id: 'rankos', pav: 'Rankos', apie: 'ventiliams, vamzdžiui, detalėms' },
  { id: 'rulete', pav: 'Ruletė ir žymeklis', apie: 'išmatuoti ilgį' },
  { id: 'zirkles', pav: 'Vamzdžių žirklės', apie: 'nupjauti arba išpjauti' },
  { id: 'spyruokle', pav: 'Lenkimo spyruoklė', apie: 'lenkti siauriau' },
  { id: 'kalibratorius', pav: 'Kalibratorius', apie: 'galui apvalinti ir nusklembti' },
  { id: 'presas', pav: 'Presavimo įrankis', apie: 'įvorėms' },
  { id: 'raktas', pav: 'Vienas veržliaraktis', apie: '' },
  { id: 'raktai', pav: 'Du veržliarakčiai', apie: 'vienas veržia, kitas laiko' },
  { id: 'pompa', pav: 'Bandymo pompa', apie: 'slėgiui pakelti' },
  { id: 'jungtis', pav: 'Presuojama mova', apie: '', detale: true },
  { id: 'verzle', pav: 'Veržlė', apie: 'užveržiamos jungties', detale: true },
  { id: 'ziedas', pav: 'Perpjautas žiedas', apie: 'užveržiamos jungties', detale: true },
  { id: 'laikiklis', pav: 'Vamzdžio laikiklis', apie: '', detale: true },
  { id: 'sandariklis', pav: 'Sriegio sandariklis', apie: '', detale: true },
  { id: 'vamzdis', pav: 'Naujas vamzdis', apie: '16 × 2 mm', detale: true },
  { id: 'apdaila', pav: 'Apdailos plokštė', apie: 'uždengti jungtis', detale: true },
];
export const taikiniai = {
  ivadas: ['Linijos ventilis', 'ivadas'], ciaupas: ['Žemiausias čiaupas virš kibiro', 'ivadas'], senas: ['Seno vamzdžio galas', 'ivadas'],
  mova: ['Mova ant stalo', 'stalas'], stalas: ['Stalas', 'stalas'], naujas: ['Naujas vamzdis', 'stalas'], galasA: ['Vamzdžio galas prie movos', 'stalas'], galasB: ['Vamzdžio galas prie ventilio', 'stalas'], lenkti: ['Posūkio žyma', 'stalas'],
  ivoreK: ['Kairioji įvorė', 'mova'], ivoreD: ['Dešinioji įvorė', 'mova'], jungMova: ['Mova', 'mova'],
  trasa: ['Atstumas iki naujo ventilio', 'visas'], l1: ['Laikiklio vieta prieš posūkį', 'visas'], l2: ['Laikiklio vieta už posūkio', 'visas'],
  atvamzdis: ['Naujo ventilio atvamzdis', 'ventilis'], verzleB: ['Užveržiamos jungties veržlė', 'ventilis'], sriegis: ['Ventilio korpuso sriegis', 'ventilis'], ventN: ['Naujas ventilis', 'ventilis'],
  pompaS: ['Pompos svirtis', 'pompa'], orlaidis: ['Oro išleidimo varžtas', 'pompa'], manometras: ['Manometras', 'pompa'], pompaZ: ['Pompos žarna', 'pompa'],
  siena: ['Siena su jungtimis', 'visas'],
};
// Prie movos prijungto vamzdžio galas jau yra prie ventilio, ne ant stalo
export const zona = (t, s) => (t === 'galasB' && s?.jung?.D ? 'ventilis' : null);
export const zonos = { ivadas: 'Linija', stalas: 'Stalas', mova: 'Mova', ventilis: 'Ventilis', pompa: 'Pompa' };

const antStalo = (s) => !s.jung?.D; // naujas vamzdis dar ant stalo
const presuota = (s) => !!(s.jung?.K?.n || s.jung?.D?.n); // nesupresuotą movą dar galima pastumti ar nuimti ranka
export function galimi(s, d) {
  const t = [], n = s.n;
  if (s.apd) return d === 'rankos' ? ['siena', 'ivadas', 'ciaupas', ...(s.pomp ? [] : ['ventN'])] : [];
  if (d === 'rankos') {
    t.push('ivadas', 'ciaupas');
    if (s.jung && !s.jung.K) t.push('mova'); if (antStalo(s) && s.jung?.K && n.pj !== null) t.push('galasA'); if (antStalo(s) && n.pj !== null && n.R === null) t.push('lenkti');
    for (const k of ['K', 'D']) if (s.jung?.[k] && !s.jung[k].n) t.push('ivore' + k); if (s.jung?.K && !presuota(s)) t.push('jungMova');
    if (s.jung?.D && !s.B) t.push('atvamzdis'); if (s.B) t.push('verzleB'); if (!s.B && (n.zied !== null || n.verz)) t.push('galasB');
    if (s.laik.l1) t.push('l1'); if (s.laik.l2) t.push('l2'); if (s.pomp) t.push('orlaidis', 'manometras', 'pompaZ'); if (surinkta(s) && !s.pomp) t.push('ventN');
  }
  if (d === 'rulete' && antStalo(s)) t.push('trasa');
  if (d === 'zirkles') { if (!s.jung?.K) t.push('senas'); else t.push('jungMova'); if (antStalo(s)) t.push('naujas'); }
  if (d === 'spyruokle' && antStalo(s) && n.pj !== null && n.R === null) t.push('lenkti');
  if (d === 'kalibratorius') { if (!s.jung?.K && s.sen.pj !== null) t.push('senas'); if (antStalo(s) && n.pj !== null) t.push('galasA', 'galasB'); }
  if (d === 'presas') { if (s.jung?.K) t.push('ivoreK'); if (s.jung?.D) t.push('ivoreD'); }
  if ((d === 'raktas' || d === 'raktai') && s.B) t.push('verzleB');
  if (d === 'pompa' && surinkta(s) && !s.pomp) t.push('ventN'); if (d === 'pompa' && s.pomp) t.push('pompaS');
  if (d === 'jungtis' && !s.jung?.K) t.push('stalas');
  if (d === 'verzle' && n.pj !== null && !n.verz) t.push('galasB'); if (d === 'ziedas' && n.pj !== null && n.zied === null) t.push('galasB');
  if (d === 'laikiklis' && s.jung?.D) for (const l of ['l1', 'l2']) if (!s.laik[l]) t.push(l);
  if (d === 'sandariklis' && !s.srieg) t.push('sriegis');
  if (d === 'vamzdis' && antStalo(s) && (n.pj !== null || n.R !== null)) t.push('stalas');
  if (d === 'apdaila' && surinkta(s)) t.push('siena');
  return t;
}
export const antri = () => null;
// Kodėl daiktas (tame vaizde) dabar netinka: ko trūksta, o ne vien „netinka“
export function kodelNe(s, d) {
  const n = s.n;
  if (d === 'rankos') return null;
  if (s.apd) return 'Jungtys uždengtos. Kad prie jų prieitum, rankomis nuimk plokštę.';
  if (d === 'rulete' || d === 'vamzdis') return antStalo(s) ? (d === 'vamzdis' ? 'Naujas vamzdis jau guli ant stalo.' : null) : 'Naujas vamzdis jau prijungtas prie movos.';
  if (d === 'spyruokle') return n.pj === null ? 'Pirma išmatuok ir nupjauk naują vamzdį.' : n.R !== null ? 'Vamzdis jau sulenktas.' : null;
  if (d === 'kalibratorius') return s.sen.pj === null && n.pj === null ? 'Dar nėra ko kalibruoti: pirma nupjauk vamzdžius.' : !antStalo(s) ? 'Vamzdžių galai jau jungtyse.' : null;
  if (d === 'presas') return !s.jung?.K ? 'Nėra ko presuoti: mova dar neužmauta ant vamzdžio.' : null;
  if (d === 'raktas' || d === 'raktai') return !s.B ? 'Veržti dar nėra ko: vamzdis neužmautas ant ventilio.' : null;
  if (d === 'pompa' || d === 'apdaila') return !surinkta(s) ? 'Linija dar nesurinkta: vamzdis turi būti sujungtas su mova ir su ventiliu.' : null;
  if (d === 'jungtis') return s.jung?.K ? 'Mova jau užmauta ant vamzdžio.' : null;
  if (d === 'verzle' || d === 'ziedas') return n.pj === null ? `${d === 'verzle' ? 'Ji maunama' : 'Jis maunamas'} ant nupjauto naujo vamzdžio galo, o vamzdis dar nenupjautas.` : d === 'verzle' && n.verz ? 'Veržlė jau užmauta.' : d === 'ziedas' && n.zied !== null ? 'Žiedas jau užmautas.' : null;
  if (d === 'laikiklis') return !s.jung?.D ? 'Vamzdis dar neprijungtas, segti nėra ko.' : s.laik.l1 && s.laik.l2 ? 'Abu laikikliai jau prisegti.' : null;
  if (d === 'sandariklis') return s.srieg ? 'Sandariklis jau užvyniotas.' : null;
  return null;
}

const angaR = (x) => (x >= 90 ? 'kontrolinėje angoje matyti vamzdis' : 'kontrolinė anga dar tuščia');
export function parametras(s, v) {
  const { d, t } = v;
  if (d === 'zirkles' && (t === 'senas' || (t === 'naujas' && s.n.matuota))) return { tipas: 'slankiklis', pav: 'Kaip laikyti žirkles', min: -20, max: 20, zingsnis: 2, pradzia: 14, vnt: '°', rodyti: (x) => (Math.abs(x) <= SK.kampas ? 'pjūvis statmenas' : 'pjūvis įstrižas'), piesinys: PZ.pjuvis, mygtukas: 'Pjauti' };
  if (t === 'lenkti') { const sp = d === 'spyruokle'; return { tipas: 'slankiklis', pav: sp ? 'Lenk su spyruokle' : 'Lenk ranka, be spyruoklės', min: 32, max: 120, zingsnis: 8, pradzia: 120, vnt: 'mm', apie: 'Spindulys matuojamas iki vamzdžio ašies.', rodyti: (x) => (x < riba(sp) ? 'vamzdis lūžta' : 'lankas tolygus'), piesinys: (x) => PZ.lenkimas(x, riba(sp)), mygtukas: 'Lenkti' }; }
  if (d === 'jungtis') return { tipas: 'pasirinkimas', pav: 'Ant vamzdžio parašyta „A sistema, 16 × 2“. Kurią movą imsi?', variantai: [{ v: 'kita', pav: 'Mova „B sistema“, 16 × 2', apie: 'ant įvorės – profilis TH' }, { v: 'sava', pav: 'Mova „A sistema“, 16 × 2', apie: 'ant įvorės – profilis U' }] };
  if (d === 'rankos' && ['mova', 'galasA', 'atvamzdis'].includes(t)) return { tipas: 'slankiklis', pav: t === 'mova' ? 'Užmauk movą ant seno vamzdžio' : t === 'galasA' ? 'Įstumk naują vamzdį į movą' : 'Užmauk vamzdį ant atvamzdžio', min: 40, max: 100, zingsnis: 10, pradzia: 40, vnt: '%', rodyti: t === 'atvamzdis' ? (x) => (x >= 90 ? 'vamzdis atsirėmė' : 'dar yra tarpas iki atramos') : angaR, piesinys: t === 'atvamzdis' ? undefined : PZ.istumta, mygtukas: 'Palikti taip' };
  if (d === 'rankos' && ['ivoreK', 'ivoreD'].includes(t)) return { tipas: 'slankiklis', pav: t === 'ivoreK' ? 'Stumk movą ant seno vamzdžio' : 'Stumk naują vamzdį į movą', min: 40, max: 100, zingsnis: 10, pradzia: s.jung[t.slice(-1)].ist, vnt: '%', rodyti: angaR, piesinys: PZ.istumta, mygtukas: 'Palikti taip' };
  if (d === 'presas') return { tipas: 'pasirinkimas', pav: 'Kurias žiaunas dėsi į presą?', variantai: [{ v: 'TH16', pav: 'TH profilis, 16 mm', apie: '' }, { v: 'U20', pav: 'U profilis, 20 mm', apie: '' }, { v: 'U16', pav: 'U profilis, 16 mm', apie: '' }] };
  if (d === 'ziedas') return { tipas: 'slankiklis', pav: 'Žiedo atstumas nuo vamzdžio krašto', min: 0, max: 4, zingsnis: 0.5, pradzia: 4, vnt: 'mm', piesinys: PZ.ziedas, mygtukas: 'Palikti čia' };
  if ((d === 'raktas' || d === 'raktai') && t === 'verzleB') { const jau = s.B.sukta; return { tipas: 'sukti', pav: d === 'raktai' ? 'Suk veržlę, korpusą laikyk antru raktu' : 'Suk veržlę vienu raktu', apie: 'Ranka jau užsukta iki galo. Tikrą veržimą nurodo jungties gamintojas.', min: 0, max: 2, zingsnis: 0.125, pradzia: 0, pajuta: (x) => { x += jau; return x < SK.verMin ? 'žiedas dar nesuspaustas' : x <= SK.verMax ? 'veržlė tvirta' : 'per jėgą – veržlė traška'; }, mygtukas: 'Baigti veržti' }; }
  if (d === 'laikiklis') return { tipas: 'pasirinkimas', pav: 'Kaip prisegti vamzdį?', variantai: [{ v: 'kietai', pav: 'Prispausti, kad nejudėtų visai', apie: '' }, { v: 'laisvai', pav: 'Prilaikyti, bet leisti slysti išilgai', apie: '' }] };
  if (d === 'pompa' && t === 'pompaS') return { tipas: 'slankiklis', pav: 'Iki kiek kelti slėgį', min: 2, max: 20, zingsnis: 1, pradzia: 3, vnt: 'bar', apie: `Šios linijos darbinis slėgis – ${SK.darbinis} bar.`, rodyti: (x) => `${sk(x / SK.darbinis)} karto darbinis`, mygtukas: 'Pumpuoti' };
  if (d === 'apdaila') return { tipas: 'pasirinkimas', pav: 'Kuo uždengsi jungtis?', variantai: [{ v: 'aklina', pav: 'Vientisa plokštė', apie: 'viskas lieka po apdaila' }, { v: 'dureles', pav: 'Plokštė su revizijos durelėmis', apie: 'durelės ties užveržiama jungtimi' }] };
  return null;
}

export function atlikti(sena, v) {
  const s = kl(sena), iv = [];
  const ne = (tekstas) => ({ s: sena, ivykiai: [{ tipas: 'negalima', tekstas }] });
  const info = (tekstas) => iv.push({ tipas: 'info', tekstas }), klaida = (id, kita = {}) => iv.push({ tipas: 'klaida', id, ...kita }), ok = () => ({ s, ivykiai: iv });
  const { d, t, kiek } = v, n = s.n;
  const keista = () => { s.band = { s30: false, s120: false }; s.bandyta = false; };
  const mano = () => iv.push({ tipas: 'rodmuo', prietaisas: 'Manometras', tekstas: `${sk(s.bar)} bar`, taskai: ['manometras'] });
  // ardant ar veržiant: ar linijoje nėra slėgio
  const sargas = (pjauna) => {
    if (s.bar <= 0) return false;
    if (s.pomp) klaida('verztaSuSlegiu', { rodmuo: `Manometras rodo ${sk(s.bar)} bar.` });
    else klaida('pjautaSuSlegiu', { efektas: 'potvynis', vieta: pjauna ? 'senas' : 'ventilis', rodmuo: `Linijoje ${sk(s.bar)} bar: pro ${pjauna ? 'perpjautą vamzdį' : 'atsivėrusią jungtį'} per minutę ištekėtų apie ${Math.round(W.istekejimas(113, s.bar))} l.` });
    return true;
  };
  const PRIEZ = { K: () => presoKl(s.jung.K), D: () => presoKl(s.jung.D), B: () => (s.B.ist < 90 ? 'neistumta' : s.B.zal ? 'nekalibruota' : s.B.sukta > SK.verMax ? 'perverzta' : s.B.sukta < SK.verMin ? 'neuzverzta' : 'ziedas'), sriegis: () => 'vienuRaktu' };
  const presoKl = (g) => (!g.n ? 'nepresuota' : g.ist < 90 ? 'neistumta' : g.ziaunos !== 'U16' ? 'ziaunos' : g.zal ? 'nekalibruota' : g.n > 1 ? 'dukart' : 'sumaisyta');
  const teka = () => { // parodo, kur ir kodėl bėga
    const q = nuotekiai(s); let yra = false;
    for (const [k, l] of Object.entries(q)) if (l > 0) { const id = PRIEZ[k](); yra = true; if (id === 'nepresuota') { klaida(id, { efektas: 'potvynis', vieta: k, rodmuo: 'Vamzdis iššoko iš movos.' }); s.bar = 0; } else klaida(id, { efektas: 'lasa', vieta: k, rodmuo: `Nuotėkis: ${W.nuotekioZodziai(l)}.` }); }
    return yra;
  };

  if (d === 'rankos') {
    if (t === 'ivadas') {
      if (s.iv) { s.iv = false; info('Linijos ventilis užsuktas. Vamzdyje dar liko slėgis.'); return ok(); }
      if (s.pomp) return ne('Pompa dar prijungta. Bandoma tik nauja atkarpa – pirma nuimk pompą.');
      if (s.cia) return ne('Žemiausias čiaupas atidarytas: visas vanduo bėgtų į kibirą. Pirma uždaryk jį.');
      if (!surinkta(s)) { klaida('atviraLinija', { efektas: 'potvynis', vieta: s.sen.pj === null ? 'ciaupas' : 'senas' }); return ok(); }
      s.iv = true; s.bar = SK.bar; if (teka()) return ok();
      if (!isbandyta(s)) { klaida('beBandymo'); return ok(); }
      info(`Vanduo atsuktas, linijoje ${SK.bar} bar. Jungtys sausos.`); return ok();
    }
    if (t === 'ciaupas') {
      if (s.cia) { s.cia = false; info('Žemiausias čiaupas uždarytas.'); return ok(); }
      if (s.iv) { info('Vanduo bėga ir nesustoja: linijos ventilis dar atsuktas. Čiaupą vėl uždarei.'); return ok(); }
      s.cia = true; const b = s.bar; s.bar = 0; if (s.pomp) keista(); info(b > 0 ? 'Likęs vanduo ištekėjo į kibirą ir nustojo bėgti. Slėgio nebėra.' : 'Žemiausias čiaupas atidarytas, vanduo nebėga.'); return ok();
    }
    if (t === 'mova') { if (s.sen.pj === null) return ne('Seno vamzdžio galas dar uždarytas akle. Pirma jį nupjauk.'); if (sargas(true)) return ok(); s.jung.K = { ist: kiek, zal: !s.sen.kal, ziaunos: null, n: 0 }; keista(); info(kiek >= 90 ? 'Mova užmauta, kontrolinėje angoje matyti vamzdis. Įstūmimo gylis pažymėtas.' : 'Mova užmauta, bet kontrolinė anga tuščia.'); return ok(); }
    if (t === 'galasA') { if (n.R === null) return ne('Pirma sulenk vamzdį: įstatęs į movą, jo nebepaimsi patogiai.'); s.jung.D = { ist: kiek, zal: !n.kalA, ziaunos: null, n: 0 }; keista(); info(kiek >= 90 ? 'Vamzdis įstumtas iki galo, angoje jį matyti.' : 'Vamzdis įstumtas, bet kontrolinė anga tuščia.'); return ok(); }
    if (t === 'ivoreK' || t === 'ivoreD') { if (sargas()) return ok(); s.jung[t.slice(-1)].ist = kiek; keista(); info(kiek >= 90 ? 'Įstumta iki galo, kontrolinėje angoje matyti vamzdis.' : 'Kontrolinė anga dar tuščia: stumk giliau.'); return ok(); }
    if (t === 'jungMova') {
      if (sargas()) return ok(); if (s.B) return ne('Vamzdis dar laikosi prie ventilio. Pirma atsuk užveržiamos jungties veržlę.'); const zal = s.jung.K.zal || s.jung.D?.zal;
      s.jung = null; s.laik = { l1: null, l2: null }; keista(); info(zal ? 'Mova nuimta ranka, bet jos žiedą įpjovė nekalibruotas galas. Šią movą išmesk ir imk naują, o galą kalibruok. Vamzdžiai tinka.' : 'Mova dar nebuvo supresuota, todėl nuimta ranka. Vamzdžiai tinka.'); return ok();
    }
    if (t === 'galasB') { n.zied = null; n.verz = false; info('Žiedas ir veržlė nuimti.'); return ok(); }
    if (t === 'lenkti') return lenkti(false);
    if (t === 'atvamzdis') {
      if (!n.verz) return ne('Pirma užmauk veržlę ir žiedą: vėliau jų nebeužmausi.'); if (n.zied === null) return ne('Ant vamzdžio dar nėra perpjauto žiedo.');
      s.B = { ist: kiek, sukta: 0, zal: !n.kalB }; keista(); info(kiek >= 90 ? 'Vamzdis atsirėmė, veržlė užsukta ranka.' : 'Veržlė užsukta ranka, bet vamzdis iki atramos nesiekia.'); return ok();
    }
    if (t === 'verzleB') { if (sargas()) return ok(); s.B = null; n.zied = null; keista(); info('Veržlė atsukta, vamzdis nuimtas nuo atvamzdžio. Suspausto žiedo antrą kartą nedėk – jis nuimtas.'); return ok(); }
    if (t === 'l1' || t === 'l2') { s.laik[t] = null; info('Laikiklis atsegtas.'); return ok(); }
    if (t === 'orlaidis') { if (s.bar > SK.darbinis) { klaida('orlaidis', { rodmuo: `Manometras rodo ${sk(s.bar)} bar, o darbinis slėgis – ${SK.darbinis} bar.` }); return ok(); } if (s.bar > 1) return ne('Orą išleisk prieš keldamas slėgį. Dabar pirma nuleisk slėgį žemiausiu čiaupu.'); s.oras = false; info('Pro varžtą išėjo oras, paskui tolygi vandens srovelė. Varžtas užsuktas.'); return ok(); }
    if (t === 'pompaZ') { s.pomp = false; s.bar = 0; info('Slėgis nuleistas, pompa nuimta.'); return ok(); }
    if (t === 'manometras') {
      if (s.bar < 0.5) return ne('Manometras rodo nulį. Pirma pakelk slėgį pompa.');
      if (s.bar0 < SK.bandymo) { klaida('mazas', { rodmuo: `Bandai ${sk(s.bar0)} bar slėgiu, o reikia 1,5 karto darbinio – ${SK.bandymo} bar.` }); return ok(); }
      const pr = !s.band.pr, nuo = s.band.s30 ? 30 : 0, min = nuo ? 120 : 30, p0 = s.bar, p1 = W.bandymoSlegis({ bar: p0, minutes: min, nuo, plysys: plysys(s), oras: s.oras }), kr = p0 - p1, rib = nuo ? SK.kr120 : SK.kr30;
      if (plysys(s) > 0) teka(); s.bar = p1; iv.push({ tipas: 'rodmuo', prietaisas: pr ? 'Per pirmas 30 minučių' : `Po ${nuo ? '2 valandų' : '30 minučių'}`, tekstas: `${sk(p1)} bar`, taskai: ['manometras'] });
      if (plysys(s) > 0) return ok();
      if (s.oras) { iv.push({ tipas: s.paveldeta ? 'pasekme' : 'klaida', id: 'oras', rodmuo: `Slėgis nukrito ${sk(kr)} bar, leidžiama iki ${sk(rib)} bar, o jungtys sausos.` }); return ok(); }
      if (pr) { s.band.pr = true; s.bar = p0; info(`Vamzdis nuo slėgio išsiplėtė, todėl slėgis krito iki ${sk(p1)} bar. Per šias 30 minučių pompa jį du kartus vėl pakėlei iki ${sk(p0)} bar. Jungtys sausos. Dabar stebėk 30 minučių nebepildamas.`); return ok(); }
      s.band[nuo ? 's120' : 's30'] = true; info(`Slėgis nukrito ${sk(kr, 2)} bar, leidžiama iki ${sk(rib)} bar. Jungtys sausos.${nuo ? ' Bandymas išlaikytas. Dabar nuleisk slėgį: nuimk pompos žarną.' : ' Stebėk dar dvi valandas.'}`); return ok();
    }
    if (t === 'ventN') {
      if (!s.iv) { info('Vanduo nebėga: linijos ventilis užsuktas.'); return ok(); }
      if (n.luzes) { info('Srovė silpna: posūkyje vamzdis suplotas.'); return ok(); }
      if (Object.values(s.laik).includes('kietai')) { klaida('kietai', { rodmuo: 'Leidžiant karštą vandenį vamzdis braška.' }); return ok(); }
      s.bandyta = true; info('Iš naujo ventilio bėga lygi srovė. Vamzdis tylus, jungtys sausos.'); return ok();
    }
    if (t === 'siena') { s.apd = null; info('Apdailos plokštė nuimta, jungtys vėl matomos.'); return ok(); }
  }
  if (d === 'rulete') { n.matuota = true; iv.push({ tipas: 'rodmuo', prietaisas: 'Ruletė', tekstas: `${ILGIS} mm`, taskai: ['trasa'] }); info(`${SK.a} mm iki posūkio, pats posūkis (lankas ${SK.R} mm spinduliu) – ${Math.round(W.lankas(SK.R))} mm ir ${SK.b} mm už jo. Ilgis ir posūkio vieta pažymėti ant vamzdžio.`); return ok(); }
  if (d === 'zirkles') {
    if (t === 'senas') { if (sargas(true)) return ok(); s.sen = { pj: kiek, kal: false }; info(Math.abs(kiek) <= SK.kampas ? 'Senas vamzdis nupjautas statmenai.' : 'Senas vamzdis nupjautas.'); return ok(); }
    if (t === 'naujas') { if (!n.matuota) return ne('Pirma išmatuok atstumą rulete – kitaip nežinai, kur pjauti.'); if (n.verz || n.zied !== null) return ne('Pirma nuimk veržlę ir žiedą.'); if (n.R !== null) return ne('Vamzdis jau sulenktas: nupjautas jis būtų per trumpas. Jei galas netinka, imk naują vamzdį.'); n.pj = kiek; n.kalA = n.kalB = false; info(Math.abs(kiek) <= SK.kampas ? 'Vamzdis nupjautas statmenai.' : 'Vamzdis nupjautas.'); return ok(); }
    if (t === 'jungMova') {
      if (!presuota(s)) return ne('Ši mova dar nesupresuota, karpyti nereikia. Rankomis pastumk ją giliau arba nuimk.');
      if (sargas(true)) return ok(); const lieka = !s.jung.D?.n; if (s.B) { s.B = null; n.zied = null; } s.jung = null; s.sen = { pj: 0, kal: false }; if (!lieka) s.n = naujas(); s.laik = { l1: null, l2: null }; keista();
      info(`Mova išpjauta ir išmesta: supresuotos įvorės antrą kartą nenaudosi. ${lieka ? 'Naujas vamzdis sveikas, jis lieka.' : 'Nukirptas naujas vamzdis per trumpas, todėl paimtas kitas.'}`); return ok();
    }
  }
  if (d === 'spyruokle') return lenkti(true);
  if (d === 'kalibratorius') { if (t === 'galasB' && (n.verz || n.zied !== null)) return ne('Kalibratoriui trukdo veržlė ar žiedas. Rankomis juos nuimk, kalibruok galą ir vėl užmauk.'); const jau = t === 'senas' ? s.sen.kal : t === 'galasA' ? n.kalA : n.kalB; if (t === 'senas') s.sen.kal = true; else n[t === 'galasA' ? 'kalA' : 'kalB'] = true; const G = [['seno vamzdžio galas', s.sen.kal], ['galas prie movos', n.kalA], ['galas prie ventilio', n.kalB]], liko = G.filter((g) => !g[1]).map((g) => g[0]); info(`${jau ? 'Šis galas jau buvo kalibruotas.' : 'Galas apvalus, briauna nusklembta, drožlės išvalytos.'} Kalibruota ${3 - liko.length} iš 3${liko.length ? `, liko: ${liko.join(', ')}` : ''}.`); return ok(); }
  if (d === 'presas') {
    if (sargas()) return ok(); const g = s.jung[t === 'ivoreK' ? 'K' : 'D']; g.n++; g.ziaunos = g.n > 1 && g.ziaunos !== 'U16' ? g.ziaunos : kiek; keista();
    if (g.n > 1) { klaida('dukart'); return ok(); } info(`Presas užsidarė iki galo ir atsileido. Ant įvorės – ${kiek === 'U16' ? 'du lygūs įspaudai' : 'nelygus įspaudas'}.`); return ok();
  }
  if (d === 'raktas' || d === 'raktai') {
    if (kiek === 0) return ne('Raktas nepasuktas: veržlė liko kaip buvusi.'); if (sargas()) return ok(); s.B.sukta += kiek; keista();
    if (d === 'raktas' && kiek > 0) { s.srieg = false; klaida('vienuRaktu'); return ok(); }
    info(s.B.sukta >= SK.verMin ? 'Veržlė priveržta, korpusas nepasisuko.' : 'Veržlė pasukta nedaug.'); return ok();
  }
  if (d === 'pompa') {
    if (t === 'ventN') { if (s.iv) return ne('Linijos ventilis atsuktas. Prieš bandymą atskirk naują atkarpą: užsuk jį.'); if (s.cia) return ne('Žemiausias čiaupas atidarytas – vanduo išbėgs. Pirma uždaryk jį.'); if (!surinkta(s)) return ne('Linija dar atvira. Pompą junk, kai vamzdis prijungtas iš abiejų galų.'); s.pomp = true; s.oras = true; s.paveldeta = false; s.bar = 0; keista(); info('Pompa prijungta, linija pripildyta vandens. Joje dar yra oro.'); return ok(); }
    if (!surinkta(s)) return ne('Vamzdis dar neprijungtas prie ventilio: vanduo bėgtų pro atvirą galą, ir slėgis nekiltų. Pirma sujunk visą liniją.');
    if (kiek > SK.bandymoMax) { klaida('perDidelis', { rodmuo: `Pakelta iki ${kiek} bar, o riba – ${SK.bandymoMax} bar.` }); return ok(); }
    if (s.cia) return ne('Žemiausias čiaupas atidarytas – slėgis nekils. Uždaryk jį.');
    s.bar = kiek; s.bar0 = kiek; s.band = { s30: false, s120: false }; if (teka()) { if (s.bar) s.bar = Math.min(s.bar, 1.5); mano(); return ok(); }
    mano(); info(kiek < SK.bandymo ? 'Slėgis pakeltas, bet bandymui jo per mažai.' : s.oras ? 'Slėgis pakeltas, bet rodyklė virpa: linijoje dar yra oro.' : 'Slėgis pakeltas. Dabar 30 minučių jį palaikyk: žiūrėk į manometrą.'); return ok();
  }
  if (d === 'jungtis') { s.jung = { sis: kiek, K: null, D: null }; info(kiek === 'sava' ? 'Mova „A sistema“, 16 × 2, profilis U: sutampa su vamzdžiu.' : 'Mova „B sistema“, 16 × 2, profilis TH.'); return ok(); }
  if (d === 'verzle') { if (n.zied !== null) return ne('Veržlės per žiedą neužmausi. Nuimk žiedą ir pradėk nuo veržlės.'); n.verz = true; info(`Veržlė užmauta sriegiu į vamzdžio galą.${n.kalB ? '' : ' Bet šis galas dar nekalibruotas: kalibruojant veržlę teks nuimti.'}`); return ok(); }
  if (d === 'ziedas') { if (!n.verz && antStalo(s)) { n.zied = kiek; info('Žiedas užmautas, o veržlės ant vamzdžio dar nėra.'); return ok(); } n.zied = kiek; info(`Žiedas ${sk(kiek)} mm nuo vamzdžio krašto.`); return ok(); }
  if (d === 'laikiklis') { s.laik[t] = kiek; info(kiek === 'laisvai' ? 'Laikiklis prisegtas: vamzdis nekliba, bet slysta išilgai.' : 'Laikiklis prisegtas: vamzdis visai nejuda.'); return ok(); }
  if (d === 'sandariklis') { if (sargas()) return ok(); if (s.B) return ne('Prie sriegio neprieisi, kol prijungtas vamzdis. Pirma atsuk užveržiamos jungties veržlę.'); s.srieg = true; keista(); info('Korpusas išsuktas, sriegis nuvalytas, užsandarintas iš naujo ir įsuktas.'); return ok(); }
  if (d === 'vamzdis') { s.n = naujas(); info('Paimtas naujas vamzdis.'); return ok(); }
  if (d === 'apdaila') {
    if (s.pomp) return ne('Pirma nuimk pompą.'); s.apd = kiek; if (!isbandyta(s)) { klaida('uzdengta'); return ok(); }
    info(kiek === 'dureles' ? 'Presuotos jungtys uždengtos, o prie veržlės prieisi pro dureles.' : 'Visos jungtys uždengtos vientisa plokšte.'); return ok();
  }
  return ne('Su šiuo daiktu čia nieko nepadarysi.');

  function lenkti(sp) {
    n.R = kiek; n.luzes = kiek < riba(sp); if (n.luzes) klaida('lenkimas', { rodmuo: `Spindulys ${kiek} mm, o mažiausias ${sp ? 'su spyruokle' : 'lenkiant ranka'} – ${riba(sp)} mm.` }); else info(`Lankas tolygus, spindulys ${kiek} mm, skerspjūvis liko apvalus.`); return ok();
  }
}

export const klaidos = {
  pjautaSuSlegiu: { pav: 'Jungtis ardoma ar veržiama, kai linijoje slėgis', kritine: true, pasekme: 'Trykšta stipri srovė, užliejamas butas, o karštas vanduo nuplikytų.', kodel: 'Užsuktas ventilis sulaiko naują vandenį, bet vamzdyje lieka suslėgtas senasis. Jį išleidžia tik atidarytas žemiausias čiaupas.', taisyti: 'Užsuk linijos ventilį, atidaryk žemiausią čiaupą ir palauk, kol nustos bėgti.' },
  verztaSuSlegiu: { pav: 'Jungtis liečiama per slėgio bandymą', kritine: true, pasekme: 'Jungtis gali iššokti ir sužaloti – vanduo ar aklė lekia tiesiai į veidą.', kodel: 'Bandymo slėgis tris kartus didesnis už įprastą. Per bandymą jungtys tik apžiūrimos.', taisyti: 'Pirma nuleisk slėgį žemiausiu čiaupu, tada taisyk ir bandyk iš naujo.' },
  atviraLinija: { pav: 'Vanduo atsuktas į nebaigtą liniją', kritine: true, pasekme: 'Pilna srovė bėga ant grindų.', kodel: 'Ventilį atsukti galima tik tada, kai visas kelias iki naujo ventilio surinktas.', taisyti: 'Užsuk ventilį ir baik jungtis.' },
  kreivai: { pav: 'Vamzdis nupjautas įstrižai', pasekme: 'Viena galo pusė nepasiekia sandariklių, jungtis laša.', kodel: 'Įstrižas galas vienoje pusėje remiasi, o kitoje lieka pleišto formos tarpas.', taisyti: 'Nupjauk dar kartą, žirkles laikydamas statmenai vamzdžiui.' },
  nekalibruota: { pav: 'Galas nekalibruotas ir nenusklembtas', kritine: true, pasekme: 'Aštri briauna nupjauna sandarinimo žiedą, jungtis laša.', kodel: 'Žirklės galą truputį suploja. Kalibratorius grąžina apvalumą ir nusklembia briauną, kad ji per žiedą slystų.', taisyti: 'Kalibruok kiekvieną galą prieš jungdamas. Sužalotą jungtį keisk nauja.' },
  neistumta: { pav: 'Vamzdis neįstumtas iki galo', kritine: true, pasekme: 'Po slėgiu vamzdis išslysta ir užlieja patalpą.', kodel: 'Sandarikliai ir atvamzdis laiko tik tada, kai vamzdis dengia juos visus. Tam ir skirta kontrolinė anga.', taisyti: 'Movoje stumk, kol vamzdis pasirodys angoje, o ant ventilio – kol atsirems. Ne iki galo užmautą vamzdį nuo ventilio nuimk atsukęs veržlę ir užmauk iš naujo. Jau supresuotą movą išpjauk ir dėk naują.' },
  ziaunos: { pav: 'Netinkamos preso žiaunos', kritine: true, pasekme: 'Įvorė atrodo supresuota, bet įspaudas ne toje vietoje – jungtis praleidžia.', kodel: 'Kiekvienos sistemos įvorė skaičiuota savo profiliui ir skersmeniui. Jis parašytas ant įvorės.', taisyti: 'Movą išpjauk ir presuok naują žiaunomis, kurių profilis ir skersmuo sutampa su užrašu.' },
  nepresuota: { pav: 'Įvorė nesupresuota', kritine: true, pasekme: 'Pakėlus slėgį vamzdis iššoka iš movos.', kodel: 'Kol įvorė nesuspausta, vamzdį laiko tik guminių žiedų trintis.', taisyti: 'Nuleisk slėgį, supresuok ir apžiūrėk visas įvores: ant kiekvienos turi būti įspaudai.' },
  dukart: { pav: 'Ta pati įvorė presuota du kartus', pasekme: 'Įvorė deformuojasi, jungtis nebesandari.', kodel: 'Presas metalą jau suformavo iki reikiamo matmens. Antras spaudimas jį lamdo.', taisyti: 'Išpjauk movą ir presuok naują. Vieną įvorę – vieną kartą.' },
  lenkimas: { pav: 'Vamzdis sulenktas per aštriai', kritine: true, pasekme: 'Posūkyje vamzdis suplotas: srovė silpna, o vėliau toje vietoje jis trūksta.', kodel: 'Išorinė lanko pusė tempiama, vidinė gniuždoma. Viršijus ribą aliuminio sluoksnis lūžta.', taisyti: 'Paimk naują vamzdį. Lenk ne siauriau kaip 80 mm spinduliu, su spyruokle – ne siauriau kaip 64 mm.' },
  sumaisyta: { pav: 'Sumaišytos skirtingų sistemų detalės', pasekme: 'Jungtis gali praleisti, o gamintojas už ją neatsako.', kodel: 'Tas pats skersmuo dar nereiškia, kad sutampa atvamzdis, žiedai ir profilis.', taisyti: 'Vamzdis, mova ir žiaunos turi būti vienos sistemos: palygink užrašus.' },
  ziedas: { pav: 'Žiedas ne savo vietoje', pasekme: 'Žiedas spaudžia ne ten, kur po vamzdžiu yra atvamzdis, todėl jungtis rasoja.', kodel: 'Žiedas turi suspausti vamzdį ties atvamzdžiu: 0,5–1 mm nuo krašto.', taisyti: 'Nuimk žiedą ir uždėk naują 0,5–1 mm nuo krašto.' },
  vienuRaktu: { pav: 'Veržta vienu raktu', pasekme: 'Kartu su veržle pasisuko visas korpusas ir atsilaisvino jo sriegis – laša kitoje pusėje.', kodel: 'Vienas raktas suka viską, kas neprilaikoma. Antras laiko korpusą vietoje.', taisyti: 'Atsuk veržlę, sriegį užsandarink iš naujo ir veržk dviem raktais.' },
  neuzverzta: { pav: 'Veržlė neužveržta', pasekme: 'Ties veržle rasoja, vėliau laša.', kodel: 'Kol žiedas nesuspaustas, vamzdis prie atvamzdžio neprigludęs.', taisyti: 'Nuleisk slėgį ir priveržk dviem raktais.' },
  perverzta: { pav: 'Veržlė perveržta', pasekme: 'Įskyla veržlė, suplojamas vamzdžio galas.', kodel: 'Žiedas jau suspaustas, o tolesnė jėga gniuždo vamzdį ir plėšo sriegį.', taisyti: 'Atsuk, uždėk naują žiedą ir veržk saikingai, pagal jungties gamintojo nurodymą.' },
  kietai: { pav: 'Vamzdis prispaustas be vietos plėstis', pasekme: 'Leidžiant karštą vandenį vamzdis braška ir tampo jungtis.', kodel: 'Šildamas plastikinis vamzdis ilgėja. Jei slysti negali, jis linksta arba tempia jungtis.', taisyti: 'Atsek ir prisek taip, kad vamzdis laikiklyje galėtų slysti.' },
  orlaidis: { pav: 'Oro varžtas atsuktas, kai linijoje bandymo slėgis', kritine: true, pasekme: 'Vanduo trykšta į veidą, o išsuktas varžtas gali iššokti.', kodel: 'Bandymo slėgis didesnis už darbinį, ir jį laiko tas pats mažas varžtas.', taisyti: 'Pirma nuleisk slėgį žemiausiu čiaupu, tada išleisk orą ir pumpuok iš naujo.' },
  mazas: { pav: 'Bandoma per mažu slėgiu', pasekme: 'Silpna jungtis bandymą atlaiko, o prateka vėliau, jau uždengta.', kodel: 'Bandymas turi apkrauti jungtis labiau nei kasdienis slėgis, kitaip jis nieko neįrodo.', taisyti: 'Pakelk slėgį iki 1,5 karto darbinio, bet ne daugiau kaip 15 bar, ir bandymą pradėk iš naujo.' },
  oras: { pav: 'Iš linijos neišleistas oras', pasekme: 'Slėgis krinta, nors jungtys sausos: neaišku, ar linija sandari.', kodel: 'Oras spaudžiasi ir tirpsta vandenyje, todėl manometras rodo kritimą ir be nuotėkio.', taisyti: 'Nuleisk slėgį, pro varžtą išleisk orą ir bandymą kartok.' },
  perDidelis: { pav: 'Bandymo slėgis per didelis', pasekme: 'Galima sugadinti sveiką vamzdį ar jungtį.', kodel: 'Bandoma 1,5 karto darbiniu slėgiu, bet ne daugiau kaip 15 bar.', taisyti: `Šiai linijai pakanka ${SK.bandymo} bar.` },
  beBandymo: { pav: 'Vanduo atsuktas be slėgio bandymo', pasekme: 'Silpna jungtis pratekės vėliau, kai būsi išėjęs.', kodel: 'Įprastas slėgis mažas nuotėkį parodo tik po ilgo laiko. Bandymas – per pustrečios valandos.', taisyti: 'Užsuk ventilį ir išbandyk liniją pompa.' },
  uzdengta: { pav: 'Jungtys uždengtos be slėgio bandymo', kritine: true, pasekme: 'Nuotėkį pastebėtum po kelių mėnesių – iš šlapios sienos ir pelėsio.', kodel: 'Už plokštės jungties nebematyti. Kol nebandyta, nežinai, ar ji laiko.', taisyti: 'Nuimk plokštę, išbandyk slėgiu ir tik tada uždenk.' },
  nepasiekiama: { pav: 'Užveržiama jungtis palikta po apdaila', pasekme: 'Prireikus veržlę paveržti teks laužyti sieną.', kodel: 'Srieginė jungtis laikui bėgant gali atsileisti. Presuotą kai kurie gamintojai leidžia paslėpti, užveržiamos – ne.', taisyti: 'Dėk plokštę su revizijos durelėmis ties veržle.' },
};

const V = (d, t, kiek) => ({ d, t, ...(kiek !== undefined && { kiek }) });
const beSl = (s, tik) => (s.apd ? V('rankos', 'siena') : s.iv ? V('rankos', 'ivadas') : s.bar > 0 ? V('rankos', 'ciaupas') : tik);
const blogaMova = (s) => !!s.jung && (s.jung.sis !== 'sava' || ['K', 'D'].some((k) => { const g = s.jung[k]; return g && (g.zal || (g.n && g.ist < 90) || g.n > 1 || (g.n && g.ziaunos !== 'U16')); }));
const pjGerai = (x) => x !== null && Math.abs(x) <= SK.kampas;
const ardyk = (s) => beSl(s, presuota(s) ? V('zirkles', 'jungMova') : s.B ? V('rankos', 'verzleB') : V('rankos', 'jungMova'));
// ką daryti, kad naujas vamzdis būtų geras ir ant stalo
const naujam = (s) => (s.jung?.D ? ardyk(s) : V('vamzdis', 'stalas'));
const jungtisB = (s) => !!s.B && s.B.ist >= 90 && !s.B.zal && s.n.zied >= SK.ziedMin && s.n.zied <= SK.ziedMax && s.B.sukta <= SK.verMax;
const negiliai = (s) => ['K', 'D'].find((k) => s.jung?.[k] && !s.jung[k].n && s.jung[k].ist < 90);
export const zingsniai = [
  { id: 'uzsukti', nr: [1], pav: 'Užsuk ir išleisk slėgį', zona: 'ivadas', ka: 'Užsuk linijos ventilį, tada atidaryk žemiausią čiaupą virš kibiro.', kodel: 'Ventilis sulaiko naują vandenį, bet vamzdyje lieka suslėgtas senasis. Jį išleidžia čiaupas.', tikrinti: 'Iš čiaupo nebebėga.', atlikta: (s) => s.sen.pj !== null || (!s.iv && s.bar === 0), kitas: (s) => beSl(s, V('rankos', 'ciaupas')) },
  { id: 'mova', nr: [2], pav: 'Pasirink tos pačios sistemos movą', zona: 'stalas', ka: 'Perskaityk užrašą ant vamzdžio ir paimk tos pačios sistemos movą.', kodel: 'Tas pats skersmuo nereiškia, kad jungtis tinka: skiriasi atvamzdis, žiedai ir presavimo profilis.', tikrinti: 'Ant vamzdžio ir movos – ta pati sistema ir 16 × 2, ant įvorės – profilis U.', atlikta: (s) => !!s.jung && !blogaMova(s), dabar: (s) => s.jung && blogaMova(s) && (presuota(s) ? 'Ši mova jau supresuota netinkamai: ją reikia išpjauti ir dėti naują.' : s.jung.sis !== 'sava' ? 'Ši mova – kitos sistemos. Pakeisk ją tos pačios sistemos mova.' : 'Nekalibruotas galas įpjovė movos žiedą. Nuimk ją ranka ir imk naują, o galą kalibruok.'), kitas: (s) => (s.jung?.K ? ardyk(s) : V('jungtis', 'stalas', 'sava')) },
  { id: 'pjauti', nr: [3], pav: 'Išmatuok ir nupjauk', zona: 'stalas', ka: 'Nupjauk užaklintą seno vamzdžio galą. Rulete išmatuok atstumą ir tokio ilgio nupjauk naują vamzdį. Žirkles laikyk statmenai.', kodel: 'Įstrižai nupjautas galas vienoje pusėje neįlenda iki galo, ir sandarinimo žiedas lieka neuždengtas.', tikrinti: 'Pjūvis lygus ir statmenas, vamzdis nesuplotas.', atlikta: (s) => pjGerai(s.sen.pj) && pjGerai(s.n.pj), kitas: (s) => (!pjGerai(s.sen.pj) ? (s.jung?.K ? ardyk(s) : beSl(s, V('zirkles', 'senas', 0))) : !s.n.matuota ? V('rulete', 'trasa') : s.n.R !== null || s.jung?.D ? naujam(s) : s.n.verz || s.n.zied !== null ? V('rankos', 'galasB') : V('zirkles', 'naujas', 0)) },
  { id: 'lenkti', nr: [4], pav: 'Sulenk vamzdį', zona: 'stalas', ka: 'Ties žyma sulenk vamzdį 80 mm spinduliu. Tokiu spinduliu galima ir ranka, bet su įkišta spyruokle saugiau.', kodel: 'Per staigiai lenkiamas vamzdis suplokštėja ar įlūžta. Spyruoklė neleidžia sienelei įdubti.', tikrinti: 'Lankas tolygus, skerspjūvis apvalus, nėra baltų dėmių ar raukšlių.', atlikta: (s) => s.n.R !== null && !s.n.luzes, kitas: (s) => (s.n.luzes ? naujam(s) : V('spyruokle', 'lenkti', SK.R)) },
  { id: 'kalibruoti', nr: [5], pav: 'Kalibruok galus', zona: 'stalas', ka: 'Kalibratoriumi apdorok visus tris galus: seno vamzdžio ir abu naujo.', kodel: 'Pjaunant galas susispaudžia, o aštri briauna nupjauna sandarinimo žiedą.', tikrinti: 'Galas apvalus, viduje per visą apskritimą – nuožula, drožlių nėra.', dabar: (s) => s.n.pj !== null && !s.n.kalB && (s.n.verz || s.n.zied !== null) && !s.B && 'Veržlė ar žiedas užmauti per anksti ir trukdo kalibratoriui. Rankomis juos nuimk, kalibruok galą ir vėl užmauk.', atlikta: (s) => (s.jung?.K || s.sen.kal) && (s.jung?.D || s.n.kalA) && (s.B || s.n.kalB), kitas: (s) => (!s.jung?.K && !s.sen.kal ? V('kalibratorius', 'senas') : !s.jung?.D && !s.n.kalA ? V('kalibratorius', 'galasA') : s.jung?.D ? ardyk(s) : s.n.verz || s.n.zied !== null ? V('rankos', 'galasB') : V('kalibratorius', 'galasB')) },
  { id: 'uzmauti', nr: [8], pav: 'Užmauk veržlę ir žiedą', zona: 'stalas', ka: 'Ant viršutinio galo pirma užmauk veržlę, tada perpjautą žiedą. Žiedą palik 0,5–1 mm nuo krašto.', kodel: 'Žiedas turi suspausti vamzdį ten, kur po juo yra jungties atvamzdis. Vėliau veržlės nebeužmausi.', tikrinti: 'Eilė: veržlė, žiedas, vamzdžio kraštas. Tarpelis matomas.', atlikta: (s) => s.n.verz && s.n.zied !== null && s.n.zied >= SK.ziedMin && s.n.zied <= SK.ziedMax && !(s.B && !jungtisB(s)), kitas: (s) => (s.B ? beSl(s, V('rankos', 'verzleB')) : !s.n.verz ? (s.n.zied !== null ? V('rankos', 'galasB') : V('verzle', 'galasB')) : s.n.zied !== null ? (s.B ? ardyk(s) : V('rankos', 'galasB')) : V('ziedas', 'galasB', 1)) },
  { id: 'istumti', nr: [6], pav: 'Įstumk vamzdžius į movą', zona: 'mova', ka: 'Movą užmauk ant seno vamzdžio, tada į ją įstumk naują. Stumk, kol vamzdis pasirodys kontrolinėje angoje.', kodel: 'Neįstumtas vamzdis supresuojamas tuščiai ir po slėgiu išslysta.', tikrinti: 'Abiejose angose matyti vamzdis, žymos nepasislinkusios.', atlikta: (s) => !!s.jung?.K && !!s.jung?.D && !negiliai(s), dabar: (s) => negiliai(s) && 'Kontrolinė anga dar tuščia. Mova nesupresuota, todėl vamzdį tiesiog pastumk giliau.', kitas: (s) => (negiliai(s) ? beSl(s, V('rankos', 'ivore' + negiliai(s), 100)) : !s.jung.K ? beSl(s, V('rankos', 'mova', 100)) : V('rankos', 'galasA', 100)) },
  { id: 'presuoti', nr: [7], pav: 'Supresuok abi įvores', zona: 'mova', ka: 'Įdėk U profilio 16 mm žiaunas. Kiekvieną įvorę presuok vieną kartą, kol įrankis pats užsidarys. Pirštus laikyk toliau.', kodel: 'Nebaigtas ar pakartotas presavimas nesandarus.', tikrinti: 'Ant įvorių lygūs įspaudai, vamzdis angoje vis dar matomas.', atlikta: (s) => s.jung?.K?.n === 1 && s.jung?.D?.n === 1, kitas: (s) => beSl(s, V('presas', s.jung.K.n ? 'ivoreD' : 'ivoreK', 'U16')) },
  { id: 'atvamzdis', nr: [9], pav: 'Užmauk vamzdį ant ventilio', zona: 'ventilis', ka: 'Vamzdį užmauk ant atvamzdžio iki atramos, be tepalų, ir veržlę užsuk ranka.', kodel: 'Tepalas ardo sandariklius, o ne iki galo užmautas vamzdis išslysta.', tikrinti: 'Vamzdis atsirėmė, veržlė sukasi lengvai.', atlikta: (s) => !!s.B, kitas: (s) => (s.srieg ? V('rankos', 'atvamzdis', 100) : beSl(s, V('sandariklis', 'sriegis'))) },
  { id: 'verzti', nr: [10], pav: 'Priveržk dviem raktais', zona: 'ventilis', ka: 'Vienu raktu laikyk korpusą, kitu suk veržlę apie vieną apsisukimą. Tikrą veržimą nurodo jungties gamintojas.', kodel: 'Be antro rakto sukasi visa jungtis ir atsilaisvina kita jos pusė.', tikrinti: 'Korpusas nepasisuko, veržlė tvirta.', atlikta: (s) => jungtisB(s) && s.B.sukta >= SK.verMin && s.srieg, kitas: (s) => (!s.srieg ? beSl(s, V('rankos', 'verzleB')) : beSl(s, V('raktai', 'verzleB', 1 - s.B.sukta))) },
  { id: 'laikikliai', nr: [11], pav: 'Prisek laikiklius', zona: 'visas', ka: 'Prisek vamzdį prieš posūkį ir už jo. Vamzdis turi galėti slysti išilgai.', kodel: 'Neprilaikomas vamzdis linksta, o kietai įtemptas šildamas braška ir tampo jungtis.', tikrinti: 'Vamzdis nejuda į šonus, bet neįtemptas.', atlikta: (s) => s.laik.l1 === 'laisvai' && s.laik.l2 === 'laisvai', kitas: (s) => { const l = s.laik.l1 === 'laisvai' ? 'l2' : 'l1'; return s.apd ? V('rankos', 'siena') : s.laik[l] ? V('rankos', l) : V('laikiklis', l, 'laisvai'); } },
  { id: 'bandyti', nr: [12], pav: 'Išbandyk slėgiu', zona: 'pompa', ka: `Uždaryk žemiausią čiaupą, prijunk pompą, išleisk orą ir pakelk slėgį iki ${SK.bandymo} bar. 30 minučių jį palaikyk, du kartus vėl pakeldamas. Tada nebepilk: stebėk manometrą 30 minučių ir dar dvi valandas. Pabaigoje nuimk pompos žarną.`, kodel: 'Paslėpta nesandari jungtis išryškėja po mėnesių, kai jau sugadinta siena. Bandymas ją parodo dabar.', tikrinti: 'Nebepilant per 30 minučių slėgis krinta ne daugiau kaip 0,6 bar, per kitas dvi valandas – ne daugiau kaip 0,2 bar. Jungtys sausos.', atlikta: (s) => isbandyta(s) && !s.pomp, kitas: (s) => (isbandyta(s) ? V('rankos', 'pompaZ') : s.apd ? V('rankos', 'siena') : s.iv ? V('rankos', 'ivadas') : !s.pomp ? (s.cia ? V('rankos', 'ciaupas') : V('pompa', 'ventN')) : s.oras ? (s.bar > 1 ? V('rankos', 'ciaupas') : V('rankos', 'orlaidis')) : s.cia ? V('rankos', 'ciaupas') : !(s.bar0 >= SK.bandymo && s.bar > 5) ? V('pompa', 'pompaS', SK.bandymo) : V('rankos', 'manometras')) },
  { id: 'uzdengti', nr: [13], pav: 'Uždenk, bet palik prieigą', zona: 'visas', ka: 'Jungtis uždenk plokšte su revizijos durelėmis ties užveržiama jungtimi.', kodel: 'Srieginę jungtį kada nors gali tekti paveržti. Po ištisa plokšte jos nepasieksi.', tikrinti: 'Durelės atsidaro, pro jas matyti veržlė.', atlikta: (s) => s.apd === 'dureles', kitas: (s) => (s.apd ? V('rankos', 'siena') : V('apdaila', 'siena', 'dureles')) },
  { id: 'atsukti', nr: [13], pav: 'Atsuk vandenį', zona: 'visas', ka: 'Iš lėto atsuk linijos ventilį ir paleisk vandenį pro naują ventilį.', kodel: 'Paskutinis patikrinimas įprastu slėgiu: ar srovė lygi ir ar vamzdis tylus.', tikrinti: 'Srovė lygi, vamzdis nebraška.', atlikta: (s) => s.iv && s.bandyta, kitas: (s) => (s.iv ? V('rankos', 'ventN') : s.cia ? V('rankos', 'ciaupas') : V('rankos', 'ivadas')) },
];
export const isbandytaVisa = (s) => linija(s) && isbandyta(s);

const g = (id, pozymis, priezastis, taisymas, kur, keisti) => ({ id, pozymis, priezastis, taisymas, kur, zingsniai, paruosti: (s) => { s.band = { s30: false, s120: false }; s.bandyta = false; s.apd = null; s.oras = true; s.iv = true; s.bar = SK.bar; keisti(s); return s; } });
export const gedimai = [
  g('presuota', 'Laša iš presuotos movos dešinės pusės.', 'Vamzdis į movą neįstumtas iki galo: kontrolinė anga tuščia.', 'Išleisti slėgį, movą išpjauti, galus paruošti iš naujo ir presuoti naują.', 'mova', (s) => { s.jung.D.ist = 60; }),
  g('verzle', 'Rasoja ties užveržiama veržle prie naujo ventilio.', 'Veržlė nepriveržta: žiedas nesuspaustas.', 'Išleisti slėgį ir priveržti dviem raktais, tada bandyti slėgiu.', 'ventilis', (s) => { s.B.sukta = 0.25; }),
  g('sriegis', 'Laša ne ties veržle, o ties ventilio korpuso sriegiu.', 'Veržta vienu raktu: korpusas pasisuko ir suardė sriegio sandariklį.', 'Išleisti slėgį, nuimti vamzdį, sriegį nuvalyti ir užsandarinti iš naujo.', 'ventilis', (s) => { s.srieg = false; }),
  g('orasLinijoje', 'Bandymo metu slėgis krinta, bet visos jungtys sausos.', 'Linijoje liko oro.', 'Nuleisti slėgį, išleisti orą ir bandymą pakartoti.', 'pompa', (s) => { s.iv = false; s.cia = false; s.pomp = true; s.oras = true; s.paveldeta = true; s.bar = 7.6; s.bar0 = 9; }),
  g('ilusis', 'Iš naujo ventilio bėga silpna srovė, nors linijos ventilis atsuktas iki galo.', 'Posūkyje vamzdis įlūžęs: sulenktas per aštriai.', 'Atkarpą pakeisti, lenkti su spyruokle ne siauriau kaip 64 mm spinduliu.', 'visas', (s) => { s.n.R = 40; s.n.luzes = true; }),
  g('braska', 'Leidžiant karštą vandenį vamzdis braška.', 'Laikikliai vamzdį prispaudė kietai, šildamas jis neturi kur ilgėti.', 'Laikiklius atsegti ir prisegti taip, kad vamzdis galėtų slysti.', 'visas', (s) => { s.laik = { l1: 'kietai', l2: 'kietai' }; }),
];
export default { kodas: 'S2', pradine, daiktai, taikiniai, zonos, zona, galimi, kodelNe, antri, parametras, atlikti, bukle, ispejimai, klaidos, zingsniai, gedimai };
