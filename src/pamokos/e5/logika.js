// E5 – du perjungikliai vienam šviestuvui. Gryna logika. Grandinę visose klavišų padėtyse skaičiuoja src/fizika/elektra.js.
import * as F from '../../fizika/elektra.js';

export const SK = { In: 10, Idn: 0.03, S: 1.5, galia: 10 };
// Kuris gnybtas bendrasis: skirtingi gamintojai išdėsto skirtingai
export const BEN = { A: '1', B: '3' };
export const LAIDAI = {
  tL: ['Tiekimo L – ruda', 'L'], tN: ['Tiekimo N – mėlyna', 'N'], tPE: ['Tiekimo PE – geltonai žalia', 'PE'],
  sL: ['Į šviestuvą – ruda', 'L'], sN: ['Į šviestuvą – mėlyna', 'N'], sPE: ['Į šviestuvą – geltonai žalia', 'PE'],
  ar: ['Pirmo perjungiklio ruda', 'L'], aj: ['Pirmo perjungiklio juoda', '1'], ap: ['Pirmo perjungiklio pilka', 'P'], ag: ['Pirmo perjungiklio geltonai žalia', 'PE'],
  br: ['Antro perjungiklio ruda', 'L'], bj: ['Antro perjungiklio juoda', '1'], bp: ['Antro perjungiklio pilka', 'P'], bg: ['Antro perjungiklio geltonai žalia', 'PE'],
};
const TIEK = ['tL', 'tN', 'tPE'], PEL = ['tPE', 'sPE', 'ag', 'bg'], K2 = ['A', 'B'], KUR = { A: 'Pirmas', B: 'Antras' }, kuris = { A: 'pirmo', B: 'antro' };
const GYS = { r: 'ruda', j: 'juoda', p: 'pilka' };
const kl = (o) => structuredClone(o), sk = (x, n = 1) => x.toFixed(n).replace('.', ','), maza = (w) => LAIDAI[w][0][0].toLowerCase() + LAIDAI[w][0].slice(1);

const TIKSLAI = [['tN', 'sN'], ['tPE', 'sPE', 'ag', 'bg'], ['tL', 'ar'], ['br', 'sL']];
export const pradine = () => ({
  automatas: true, autB: true, rele: true, uzraktas: false, patikra: {}, plan: null,
  kab: { A: null, B: null }, mech: { A: null, B: null }, mat: { A: [], B: [] }, rasta: { A: false, B: false }, zym: { A: false, B: false },
  jungtys: [['tL'], ['tN'], ['tPE']], gn: { A: { 1: null, 2: null, 3: null }, B: { 1: null, 2: null, 3: null } },
  pat: { D: false, A: false, B: false }, idetas: { A: false, B: false }, remelis: { A: false, B: false }, dangtis: false,
  elek: false, kl: { A: 0, B: 0 }, band: [], z: {},
});

const grupeSu = (s, w) => s.jungtys.find((g) => g.includes(w));
const kartu = (s, ...w) => !!grupeSu(s, w[0]) && w.every((x) => grupeSu(s, w[0]).includes(x));
const laisvi = (g) => (g.length < 2 ? [] : g.filter((w) => !TIEK.includes(w) || g.filter((x) => TIEK.includes(x)).length > 1));
const yraLaidas = (s, w) => ('ab'.includes(w[0]) ? !!s.kab[w[0].toUpperCase()] : true);
const kitiGn = (k) => ['1', '2', '3'].filter((x) => x !== BEN[k]);
const gnybte = (s, k, w) => ['1', '2', '3'].find((x) => s.gn[k][x] === w) || null; // w: 'r' | 'j' | 'p'
const kiekIdeta = (s, k) => Object.values(s.gn[k]).filter(Boolean).length;
const visiUzdaryta = (s) => s.dangtis && K2.every((k) => s.idetas[k] && s.remelis[k]);
const neraItampos = (s) => s.patikra.LN && s.patikra.LPE && s.patikra.NPE;
// Kurie gnybtai sujungti, kai klavišas padėtyje p
const kelioGn = (s, k, p) => (s.mech[k] === 'paprastas' ? (p ? ['1', '3'] : null) : [BEN[k], kitiGn(k)[p]]);

export function tinklas(s, { ijungta = s.automatas && s.rele, kl: pad = s.kl } = {}) {
  const el = [], R = (a, b, r = 0.03) => el.push({ a, b, r }), l = (m) => F.laidoVarza(m, SK.S);
  if (ijungta) { el.push({ a: 'L0', b: 'PE', u: F.U_TINKLO, r: 0.35 }); R('L0', 'tL', l(12)); }
  if (ijungta || s.rele) { R('N0', 'PE', 0.25); R('N0', 'tN', l(12)); }
  R('PE', 'tPE', l(12)); s.jungtys.forEach((g, i) => g.forEach((w) => R(w, 'G' + i, 0.004)));
  for (const k of K2) if (s.kab[k]) { const m = k.toLowerCase(); for (const x of ['1', '2', '3']) if (s.gn[k][x]) R(m + s.gn[k][x], k + x, l(6)); const p = s.mech[k] && kelioGn(s, k, pad[k]); if (p) R(k + p[0], k + p[1], 0.01); }
  R('sL', 'SL', l(5)); R('sN', 'SN', l(5)); R('sPE', 'korpusas', l(5)); R('SL', 'SN', F.U_TINKLO ** 2 / SK.galia);
  const { v, sroves } = F.spresti(el, 'PE'), I = (a, b) => { const i = el.findIndex((e) => e.a === a && e.b === b); return i < 0 ? 0 : sroves[i]; };
  const iL = I('L0', 'tL'), iN = -I('N0', 'tN'), galia = Math.abs((v.SL - v.SN) * I('SL', 'SN'));
  return { v, iL, iN, sviesa: F.lempaSviecia(galia, SK.galia), aut: F.automatas(Math.abs(iL), SK.In), rel: F.nuotekioRele(iL - iN, SK.Idn) };
}
export const PADETYS = [[0, 0], [1, 0], [1, 1], [0, 1]];
// Ar visose keturiose padėtyse šviesa keičiasi nuo bet kurio klavišo
export const veikia = (s) => { const q = PADETYS.map(([A, B]) => tinklas(s, { ijungta: true, kl: { A, B } }).sviesa > 0.5); return q[0] !== q[1] && q[1] !== q[2] && q[2] !== q[3]; };

export function bukle(s) {
  const k = new Set();
  for (const x of K2) { if (s.mech[x] === 'paprastas') k.add('paprastas'); if (s.mech[x] === 'lempute') k.add('lempute'); const g = gnybte(s, x, 'r'); if (g && g !== BEN[x]) k.add(x === 'A' ? 'fazeTarpiniam' : 'lempaTarpiniam'); }
  const suN = (w) => kartu(s, 'tN', w) || kartu(s, 'sN', w);
  for (const g of s.jungtys) {
    const h = (w) => g.includes(w), pe = g.some((w) => PEL.includes(w)), n = h('tN') || h('sN');
    if (pe && g.some((w) => !PEL.includes(w))) { k.add('peSuDarbiniu'); continue; }
    if ((n && ['aj', 'ap', 'bj', 'bp', 'tL'].some(h)) || (h('sL') && h('sN'))) k.add('trumpas');
    if (h('tL') && h('sL')) k.add('apeita');
  }
  if (suN('ar') || suN('br') || (kartu(s, 'tN', 'sL') && !kartu(s, 'sL', 'sN'))) k.add((suN('br') && kartu(s, 'tL', 'ar')) || (suN('ar') && kartu(s, 'tL', 'br')) ? 'dvipole' : 'nulisPer');
  if (s.dangtis && !kartu(s, 'tPE', 'sPE')) k.add('bePE');
  else if (s.dangtis && !kartu(s, 'tPE', 'ag', 'bg')) k.add('peNebaigtas');
  return [...k];
}
export const ispejimai = [];
// Jungtis, kuri neatitinka schemos lapo, paaiškinama iš karto (pavojingas parodo bukle)
function neTa(g) {
  const h = (w) => g.includes(w), a = g.filter((w) => w[0] === 'a' && w !== 'ag'), b = g.filter((w) => w[0] === 'b' && w !== 'bg');
  if (tinka(g) || g.some((w) => /PE|g$|N$/.test(w))) return '';
  if (a.length > 1 || b.length > 1) return `Bet ${(a.length > 1 ? a : b).map((w) => GYS[w[1]]).join(' ir ')} ateina iš to paties perjungiklio: taip jo klavišas nieko nebeperjungs.`;
  if (h('ar') && h('br')) return 'Bet taip abu bendrieji gnybtai sujungti tiesiogiai, o fazė turi eiti per tarpines gyslas.';
  if (h('tL') && b[0] === 'br') return 'Bet pagal schemos lapą fazė ateina į pirmą perjungiklį. Antro ruda eina į šviestuvą.';
  if (h('sL') && a[0] === 'ar') return 'Bet pagal schemos lapą į šviestuvą eina antro perjungiklio ruda. Pirmo ruda – iš tiekimo.';
  if (h('tL')) return 'Bet tiekimo ruda – nuolatinė fazė. Ji jungiama su pirmo perjungiklio ruda, ne su tarpine.';
  if (h('sL')) return 'Bet į šviestuvą eina antro perjungiklio ruda, ne tarpinė.';
  return 'Bet ruda – bendrasis gnybtas, o tarpinė jungiama tik su kito perjungiklio tarpine.';
}

export const daiktai = [
  { id: 'rankos', pav: 'Rankos', apie: 'jungti, spausti, patempti' },
  { id: 'uzraktas', pav: 'Spynelė su kortele', apie: 'užrakinti automatą' },
  { id: 'indikatorius', pav: 'Dviejų polių indikatorius', apie: 'patikrinti, ar yra įtampa' },
  { id: 'piestukas', pav: 'Pieštukas', apie: 'schemai nubraižyti' },
  { id: 'multimetras', pav: 'Multimetras (Ω)', apie: 'bendrajam gnybtui rasti' },
  { id: 'etiketes', pav: 'Lipnios etiketės', apie: 'gysloms žymėti' },
  { id: 'atsuktuvas', pav: 'Izoliuotas atsuktuvas', apie: 'mechanizmams ir dangteliui' },
  { id: 'juosta', pav: 'Izoliacinė juosta', apie: '' },
  { id: 'telefonas', pav: 'Telefonas', apie: 'elektrikui pakviesti' },
  { id: 'kabelis', pav: 'Kabelis perjungikliui', apie: '1,5 mm²', detale: true },
  { id: 'mechanizmas', pav: 'Jungiklio mechanizmas', apie: '', detale: true },
  { id: 'gnybtas', pav: 'Svirtiniai gnybtai', apie: 'gysloms sujungti', detale: true },
  { id: 'remelis', pav: 'Rėmelis ir klavišas', apie: '', detale: true },
  { id: 'dangtis', pav: 'Dėžutės dangtelis', apie: '', detale: true },
];
export const taikiniai = {
  autA: ['Automatas „Šviesa“ B10', 'skydelis'], autB: ['Automatas „Lizdai“ B16', 'skydelis'], rele: ['Nuotėkio relės svirtelė', 'skydelis'], uzr: ['Spynelė', 'skydelis'], lizdas: ['Kištukinis lizdas šalia skydelio', 'veikia'], elektr: ['Pakviesti elektriką', 'veikia'],
  planas: ['Schemos lapas', 'planas'],
  ...Object.fromEntries(Object.entries(LAIDAI).map(([k, v]) => [k, [v[0], 'dezute']])),
  dezute: ['Paskirstymo dėžutė', 'dezute'], patD: ['Patempti dėžutės gyslas', 'dezute'],
  ...Object.fromEntries(K2.flatMap((k) => [['k' + k, [`Vamzdelis iki ${kuris[k]} perjungiklio`, k]], ['m' + k, [`${KUR[k]} perjungiklis`, k]], ['et' + k, [`${KUR[k]} perjungiklis: gyslų galai`, k]], ['pat' + k, ['Patempti perjungiklio gyslas', k]], ['klav' + k, [`${KUR[k]} klavišas`, k]], ['rem' + k, ['Rėmelis', k]],
    ...Object.entries(GYS).map(([g, p]) => [k + g, [`${p[0].toUpperCase() + p.slice(1)} gysla prie ${kuris[k]} perjungiklio`, k]]), ...['1', '2', '3'].map((x) => ['g' + k + x, [`Gnybtas ${x}`, k]])])),
};
export const zonos = { skydelis: 'Skydelis', veikia: 'Šalia skydelio', planas: 'Schema', dezute: 'Dėžutė', A: 'Pirmas perjungiklis', B: 'Antras perjungiklis' };

// Kai įtampa įjungta, klavišai spaudžiami bendrame vaizde: ten matosi ir lempa
export const zona = (t, s) => (/^klav/.test(t) && s?.automatas && s.rele ? 'visas' : null);
export function galimi(s, d) {
  const t = [], atv = K2.filter((k) => !s.idetas[k]);
  if (d === 'rankos') {
    t.push('autA', 'autB', 'rele'); if (s.uzraktas) t.push('uzr');
    if (!s.dangtis) { for (const g of s.jungtys) t.push(...laisvi(g)); if (s.jungtys.some((g) => g.length > 1)) t.push('patD'); }
    for (const k of K2) { if (s.remelis[k]) t.push('klav' + k, 'rem' + k); if (!s.idetas[k] && s.kab[k] && s.mech[k]) { t.push(...Object.keys(GYS).map((g) => k + g)); if (kiekIdeta(s, k)) t.push('pat' + k); } }
  }
  if (d === 'uzraktas' && !s.uzraktas) t.push('autA', 'autB');
  if (d === 'indikatorius') { t.push('lizdas'); if (!s.dangtis) t.push(...TIEK); }
  if (d === 'piestukas') t.push('planas');
  if (d === 'multimetras') for (const k of atv) if (s.mech[k]) t.push(...['1', '2', '3'].map((x) => 'g' + k + x));
  if (d === 'etiketes') for (const k of atv) if (s.kab[k]) t.push('et' + k);
  if (d === 'atsuktuvas') { if (s.dangtis) t.push('dezute'); for (const k of K2) if (!s.remelis[k] && s.mech[k]) t.push('m' + k); }
  if (d === 'gnybtas' || d === 'juosta') { if (!s.dangtis) t.push(...Object.keys(LAIDAI).filter((w) => yraLaidas(s, w))); }
  if (d === 'telefonas') t.push('elektr');
  if (d === 'kabelis') for (const k of atv) if (!s.kab[k]) t.push('k' + k);
  if (d === 'mechanizmas') for (const k of atv) if (!kiekIdeta(s, k)) t.push('m' + k);
  if (d === 'remelis') for (const k of K2) if (!s.remelis[k] && s.mech[k]) t.push('m' + k);
  if (d === 'dangtis' && !s.dangtis) t.push('dezute');
  return t;
}
export function antri(s, d, t) {
  if (d === 'gnybtas' || d === 'juosta') return Object.keys(LAIDAI).filter((w) => w !== t && yraLaidas(s, w) && !grupeSu(s, t)?.includes(w));
  if (d === 'indikatorius' && TIEK.includes(t)) return TIEK.filter((w) => w !== t);
  if (d === 'multimetras') return ['1', '2', '3'].map((x) => t.slice(0, 2) + x).filter((x) => x !== t);
  if (d === 'rankos' && /^[AB][rjp]$/.test(t) && !gnybte(s, t[0], t[1])) return ['1', '2', '3'].filter((x) => !s.gn[t[0]][x]).map((x) => 'g' + t[0] + x);
  return null;
}
export function kodelNe(s, d, zona) {
  const saugu = s.uzraktas && !s.automatas ? '' : ' Pirma atjunk ir užrakink automatą.', uzd = `Viskas uždaryta, prie gyslų neprieisi.${saugu}`;
  if (d === 'indikatorius') return zona === 'dezute' && s.dangtis ? 'Dėžutė uždengta. Pirma atsuk dangtelį.' : null;
  switch (d) {
    case 'uzraktas': return 'Spynelė jau uždėta.';
    case 'multimetras': return K2.every((k) => s.idetas[k]) ? uzd : 'Matuoti dar nėra ko: pirma pasirink jungiklių mechanizmus.';
    case 'etiketes': return K2.every((k) => s.idetas[k]) ? uzd : 'Žymėti dar nėra ko: pirma įtrauk kabelius iki perjungiklių.';
    case 'atsuktuvas': return K2.some((k) => s.remelis[k]) ? 'Varžtus dengia rėmelis. Pirma jį nuimk rankomis.' : 'Dar nėra ko sukti: pirma pasirink mechanizmus.';
    case 'gnybtas': case 'juosta': return `Dėžutė uždaryta, prie gyslų neprieisi.${saugu}`;
    case 'kabelis': return 'Kabeliai iki abiejų perjungiklių jau įtraukti.';
    case 'mechanizmas': return K2.every((k) => s.idetas[k]) ? 'Abu mechanizmai jau įstatyti.' : 'Mechanizmai jau vietoje, prie jų prijungtos gyslos.';
    case 'remelis': return K2.every((k) => s.remelis[k]) ? 'Abu rėmeliai jau uždėti.' : 'Rėmeliui dar anksti: pirma reikia mechanizmo.';
    case 'dangtis': return 'Dėžutė jau uždengta.';
    default: return null;
  }
}
const pas = (pav, variantai, apie) => ({ tipas: 'pasirinkimas', pav, variantai: variantai.map(([v, p, a = '']) => ({ v, pav: p, apie: a })), apie });
export function parametras(s, v) {
  if (v.d === 'piestukas') return pas('Kaip eis srovė iki šviestuvo?', [['fazeper', 'Fazė per abu perjungiklius', 'nulis – tiesiai į šviestuvą'], ['nulisper', 'Nulis per abu perjungiklius', 'fazė – tiesiai į šviestuvą'], ['pusiau', 'Fazė į vieną perjungiklį, nulis į kitą', 'šviestuvas tarp jų, mažiau gyslų']]);
  if (v.d === 'kabelis') return pas('Reikia trijų gyslų perjungikliui ir dar apsauginės. Kurį kabelį trauksi?', [['4x', '4 × 1,5 mm²', 'ruda, juoda, pilka, geltonai žalia'], ['3xN', '3 × 1,5 mm²', 'mėlyną naudosiu kaip tarpinę'], ['3xPE', '3 × 1,5 mm² be mėlynos', 'geltonai žalią naudosiu kaip tarpinę']]);
  if (v.d === 'mechanizmas') return pas('Kurį mechanizmą imsi?', [['paprastas', 'Paprastas jungiklis', 'du gnybtai'], ['perj', 'Perjungiklis', 'trys gnybtai'], ['lempute', 'Perjungiklis su lempute', 'trys gnybtai, šviečia tamsoje']]);
  return null;
}
export const veiksmazodis = (s, v) => ({ uzraktas: 'Užrakinti', indikatorius: 'Matuoti', multimetras: 'Matuoti', gnybtas: 'Jungti', etiketes: 'Klijuoti', dangtis: 'Uždėti', remelis: 'Uždėti' })[v.d] || '';

export function atlikti(sena, v) {
  const s = kl(sena), iv = [], { d, t, t2, kiek } = v;
  const ne = (tekstas) => ({ s: sena, ivykiai: [{ tipas: 'negalima', tekstas }] }), info = (tekstas) => iv.push({ tipas: 'info', tekstas }), klaida = (id, kita = {}) => iv.push({ tipas: 'klaida', id, ...kita }), ok = () => ({ s, ivykiai: iv });
  const rodmuo = (prietaisas, tekstas, taskai) => iv.push({ tipas: 'rodmuo', prietaisas, tekstas, taskai }), pasek = (tekstas, efektas) => iv.push({ tipas: 'pasekme', tekstas, ...(efektas && { efektas }) });
  const sargas = (tik) => {
    const id = s.automatas ? 'neatjungta' : !s.uzraktas ? 'neuzrakinta' : !tik && !(s.patikra.pries && neraItampos(s) && s.patikra.po) ? 'nepatikrinta' : null; if (!id) return false;
    const u = s.automatas && s.rele ? F.U_TINKLO : 0, q = F.srovePerKuna(u); klaida(id, id === 'neatjungta' && q.pavojinga ? { rodmuo: `Gysla turi ${u} V, nors šviesa nedega. Per kūną (apie 1000 Ω) tekėtų ${Math.round(q.mA)} mA: ${q.poveikis}.`, efektas: 'smugis' } : {}); return true;
  };
  const keista = (kur) => { s.elek = false; s.band = []; s.z.ijungta = false; s.z.palikta = false; if (kur) s.pat[kur] = false; };
  const m = t.match(/^(?:k|m|et|pat|klav|rem)([AB])$/), k = m?.[1];

  if (d === 'rankos') {
    if (t === 'autA') {
      if (s.automatas) { s.automatas = false; info('Automatas „Šviesa“ išjungtas.'); return ok(); }
      if (s.uzraktas) return ne('Automatas užrakintas – svirtelės pakelti negalima. Kol dirbi, niekas neįjungs. Pirma nuimk spynelę.');
      if (!visiUzdaryta(s)) { klaida('atvira'); return ok(); }
      if (!s.elek && !s.z.palikta) { klaida('beElektriko'); return ok(); }
      s.automatas = true; info('Automato „Šviesa“ svirtelė pakelta.'); if (!s.rele) { info('Bet nuotėkio relė išjungta, todėl įtampos dar nėra.'); return ok(); } return paleisti(null);
    }
    if (t === 'autB') { s.autB = !s.autB; info(`Automatas „Lizdai“ ${s.autB ? 'įjungtas' : 'išjungtas'}.${s.autB ? '' : ' Bet tu dirbsi prie šviesos grandinės – ji maitinama iš automato „Šviesa“.'}`); return ok(); }
    if (t === 'rele') { s.rele = !s.rele; info(s.rele ? 'Nuotėkio relė įjungta.' : 'Nuotėkio relė išjungta. Ji atjungia visą butą, bet užrakinti reikia tos grandinės automatą, prie kurios dirbi.'); if (s.rele && s.automatas) return paleisti(null); return ok(); }
    if (t === 'uzr') { s.uzraktas = false; const buvo = s.patikra.pries || s.patikra.LN; s.patikra = {}; info(`Spynelė nuimta.${buvo ? ' Jei dar dirbsi prie laidų, užrakink ir įtampos nebuvimą tikrink iš naujo.' : ''}`); return ok(); }
    if (/^klav/.test(t)) { const pries = tinklas(s).sviesa > 0.5; s.kl[k] = 1 - s.kl[k]; if (!s.automatas || !s.rele) { info('Klavišas perjungtas, bet įtampos grandinėje nėra. Tai dar nereiškia, kad gyslas galima liesti.'); return ok(); } return paleisti(pries); }
    if (/^rem/.test(t)) { if (sargas(true)) return ok(); s.remelis[k] = false; keista(); info('Rėmelis nuimtas. Mechanizmą dėžutėje laiko varžtai.'); return ok(); }
    if (/^pat/.test(t)) {
      if (sargas()) return ok(); s.pat[t === 'patD' ? 'D' : k] = true; const lais = t === 'patD' ? Object.keys(LAIDAI).filter((w) => yraLaidas(s, w) && !(grupeSu(s, w)?.length > 1)) : []; info(lais.length ? `Sujungtos gyslos laikosi. Bet dar neprijungta: ${lais.map(maza).join('; ')}.` : 'Visos gyslos laikosi.'); return ok();
    }
    if (LAIDAI[t]) {
      if (sargas()) return ok(); s.jungtys = s.jungtys.map((g) => g.filter((w) => w !== t)).filter((g) => g.length > 1 || TIEK.includes(g[0])); if (TIEK.includes(t)) s.jungtys.push([t]); keista('D'); info('Svirtelė pakelta, gysla ištraukta.'); return ok();
    }
    const [x, w] = t, kur = gnybte(s, x, w); if (sargas()) return ok();
    if (kur) { s.gn[x][kur] = null; keista(x); info(`${LAIDAI[x.toLowerCase() + w][0].split(' ').pop().replace(/^./, (c) => c.toUpperCase())} gysla ištraukta iš gnybto ${kur}.`); return ok(); }
    if (!t2) return ne('Pasirink gnybtą, į kurį kišti gyslą.');
    const g = t2[2]; if (s.gn[x][g]) return ne('Šiame gnybte gysla jau yra.'); if (s.mech[x] === 'paprastas' && g === '2') return ne('Paprastas jungiklis turi tik du gnybtus. Trečiai gyslai vietos nėra.');
    s.gn[x][g] = w; keista(x); const nez = !s.rasta[x];
    info(`${GYS[w][0].toUpperCase() + GYS[w].slice(1)} gysla – gnybte ${g}.${nez ? ' Dar nežinai, ar jis bendrasis: tai parodo multimetras.' : w !== 'r' && g === BEN[x] ? ' Bet tai bendrasis gnybtas, jam skirta ruda.' : ''}`); return ok();
  }
  if (d === 'uzraktas') { if (t !== 'autA') return ne('Užrakinti reikia tos grandinės automatą, prie kurios dirbsi, – „Šviesa“.'); if (s.automatas) return ne('Fiksatorius dedamas tik ant nuleistos (išjungtos) svirtelės. Pirma išjunk automatą.'); s.uzraktas = true; info('Automatas užrakintas, ant jo – kortelė „Nejungti, dirba žmonės“.'); return ok(); }
  if (d === 'indikatorius') {
    if (t === 'lizdas') {
      const yra = s.rele && s.autB; rodmuo('Indikatorius', yra ? '230 V' : '0 V', ['lizdas']); if (!yra) { info('Lizde dabar nėra įtampos, todėl nežinia, ar indikatorius veikia. Įjunk nuotėkio relę ir automatą „Lizdai“.'); return ok(); }
      if (neraItampos(s)) { s.patikra.po = true; info('Indikatorius tebeveikia – vadinasi, 0 V dėžutėje buvo tikri.'); } else { s.patikra.pries = true; info('Indikatorius veikia: rodo žinomą įtampą.'); } return ok();
    }
    if (!t2) return ne('Dviejų polių indikatoriui reikia dviejų taškų.');
    const n = tinklas(s), u = Math.abs((n.v[t] || 0) - (n.v[t2] || 0)), pora = [t, t2].map((w) => w.slice(1)).sort().join('–'); rodmuo('Indikatorius', `${Math.round(u)} V`, [t, t2]);
    if (u > 12) { info(`Tarp ${pora} yra įtampa! Dirbti negalima: automatas dar įjungtas arba išjungtas ne tas.`); return ok(); }
    if (s.automatas) { info(`Tarp ${pora} įtampos nėra, bet automatas „Šviesa“ dar įjungtas.`); return ok(); }
    if (!s.uzraktas) { klaida('neuzrakinta', { rodmuo: 'Prietaisas rodo 0 V, bet automatas neužrakintas: kas nors gali jį pakelti, kol tavo rankos dėžutėje. Matavimas neįskaitytas.' }); return ok(); }
    if (!s.patikra.pries) { info('Rodo 0 V, bet tai dar nieko neįrodo: gal indikatorius sugedęs? Pirma patikrink jį ten, kur įtampa tikrai yra.'); return ok(); }
    s.patikra[{ 'L–N': 'LN', 'L–PE': 'LPE', 'N–PE': 'NPE' }[pora]] = true; info(`Tarp ${pora} įtampos nėra.`); return ok();
  }
  if (d === 'piestukas') {
    if (s.plan === kiek) return ne('Taip jau nubraižyta.'); s.plan = kiek; if (kiek !== 'fazeper') { klaida(kiek === 'nulisper' ? 'nulisPer' : 'dvipole'); return ok(); }
    info('Fazė → pirmo perjungiklio bendrasis gnybtas → dvi tarpinės gyslos → antro perjungiklio bendrasis gnybtas → šviestuvas. Nulis – tiesiai.'); return ok();
  }
  if (d === 'kabelis') { if (sargas()) return ok(); if (kiek !== '4x') { klaida(kiek === '3xN' ? 'melyna' : 'zalia'); return ok(); } s.kab[k] = '4x'; keista(); info(`Kabelis 4 × 1,5 mm² įtrauktas iki ${kuris[k]} perjungiklio, galai nuvalyti. Geltonai žalios galas prie perjungiklio uždengtas gnybtu.`); return ok(); }
  if (d === 'mechanizmas') {
    if (sargas()) return ok(); if (s.mech[k] === kiek) return ne('Toks mechanizmas čia jau yra.'); s.mech[k] = kiek; s.rasta[k] = false; s.mat[k] = []; keista();
    info({ paprastas: 'Paprastas jungiklis: tik du gnybtai.', perj: 'Perjungiklis: trys gnybtai, ant jų tik skaičiai 1, 2 ir 3.', lempute: 'Perjungiklis su maža lempute klaviše.' }[kiek]); return ok();
  }
  if (d === 'multimetras') {
    const x = t[1], a = t[2], b = t2?.[2]; if (!t2) return ne('Ryšys matuojamas tarp dviejų gnybtų.'); if (kiekIdeta(s, x)) { if (sargas()) return ok(); return ne('Prie gnybtų jau prijungtos gyslos, todėl matytum ir jų grandinę. Pirma gyslas ištrauk.'); }
    const vad = `${kuris[x][0].toUpperCase() + kuris[x].slice(1)} perjungiklio`, r = [0, 1].map((p) => { const q = kelioGn(s, x, p); return !!q && q.includes(a) && q.includes(b); }); rodmuo('Multimetras', r.map((y) => (y ? '0,1 Ω' : 'OL')).join(' / '), [t, t2]);
    if (s.mech[x] === 'paprastas') { info('Ryšys tik įjungus klavišą. Trečio gnybto nėra – tai ne perjungiklis.'); return ok(); }
    const pora = [a, b].sort().join(''); if (!s.mat[x].includes(pora)) s.mat[x].push(pora); const trec = ['1', '2', '3'].find((y) => !pora.includes(y));
    if (!r[0] && !r[1]) { s.rasta[x] = true; info(`Tarp ${a} ir ${b} ryšio nėra nė vienoje klavišo padėtyje: abu tarpiniai (OL – ryšio nėra). ${vad} bendrasis – gnybtas ${trec}.`); return ok(); }
    if (s.mat[x].length >= 2) { s.rasta[x] = true; info(`Gnybtas ${BEN[x]} perjungiant klavišą susijungia tai su vienu, tai su kitu. ${vad} bendrasis – gnybtas ${BEN[x]}.`); return ok(); }
    info(`Ryšys tik vienoje klavišo padėtyje: 0,1 Ω – ryšys yra, OL – nėra (antras rodmuo – klavišą perjungus). Vienas iš jų bendrasis. Pamatuok dar su gnybtu ${trec}.`); return ok();
  }
  if (d === 'etiketes') { if (sargas()) return ok(); if (s.zym[k]) return ne('Gyslos jau pažymėtos.'); s.zym[k] = true; info('Abiejuose galuose užklijuota: ruda – „bendrasis“, juoda – „tarpinė 1“, pilka – „tarpinė 2“.'); return ok(); }
  if (d === 'juosta') { if (sargas()) return ok(); if (!t2) return ne('Pasirink antrą gyslą. Bet pagalvok: juosta gyslų nespaudžia.'); klaida('suJuosta'); return ok(); }
  if (d === 'gnybtas') {
    if (sargas()) return ok(); if (!t2) return ne('Pasirink antrą gyslą, su kuria jungti.');
    const a = grupeSu(s, t) || [t], b = grupeSu(s, t2) || [t2]; if (a === b) return ne('Šios gyslos jau viename gnybte.'); if (a.length + b.length > 5) return ne('Didžiausias gnybtas turi penkias vietas.');
    s.jungtys = s.jungtys.filter((g) => g !== a && g !== b); s.jungtys.push([...a, ...b]); keista('D'); const nt = neTa([...a, ...b]); info(`Viename gnybte dabar ${a.length + b.length} gyslos: ${[...a, ...b].map(maza).join('; ')}.${nt ? ' ' + nt : ''}`); return ok();
  }
  if (d === 'atsuktuvas') {
    if (t === 'dezute') { if (sargas(true)) return ok(); s.dangtis = false; keista(); info('Dangtelis atsuktas.'); return ok(); }
    if (s.idetas[k]) { if (sargas(true)) return ok(); s.idetas[k] = false; keista(); info('Mechanizmas ištrauktas iš dėžutės.'); return ok(); }
    if (sargas()) return ok(); if (kiekIdeta(s, k) < (s.mech[k] === 'paprastas' ? 2 : 3)) return ne('Prie mechanizmo dar prijungtos ne visos gyslos.'); if (!s.pat[k]) return ne('Prieš įstatydamas patempk gyslas: ar visos laikosi?');
    s.idetas[k] = true; info('Gyslos sulenktos lankais, mechanizmas dėžutėje, varžtai priveržti.'); return ok();
  }
  if (d === 'remelis') { if (!s.idetas[k]) return ne('Pirma atsuktuvu įstatyk mechanizmą į dėžutę.'); if (sargas()) return ok(); s.remelis[k] = true; info('Rėmelis uždėtas, klavišas juda laisvai.'); return ok(); }
  if (d === 'dangtis') { if (sargas()) return ok(); if (!s.jungtys.some((g) => g.length > 1)) return ne('Dėžutėje dar niekas nesujungta.'); if (!s.pat.D) return ne('Prieš uždengdamas patempk gyslas: ar visos laikosi?'); s.dangtis = true; info('Gyslos sulankstytos, dangtelis prisuktas.'); return ok(); }
  if (d === 'telefonas') {
    if (s.elek) return ne('Elektrikas jau patikrino.'); if (!visiUzdaryta(s)) return ne('Elektriką kviesk, kai viskas sujungta ir uždaryta.'); if (s.automatas) return ne('Prieš elektriko matavimus išjunk ir užrakink automatą.');
    const b = bukle(s), n = PADETYS.filter(([A, B]) => tinklas(s, { ijungta: true, kl: { A, B } }).sviesa > 0.5).length; if (b.length) { for (const id of b) klaida(id, id === 'lempute' ? {} : { rodmuo: `Elektrikas patikrino visas keturias padėtis: šviesa degtų ${n} iš jų.` }); return ok(); }
    if (blogas(s) && veikia(s)) { info('Elektrikas rado, kad jungtys neatitinka schemos lapo. Kitas žmogus pagal lapą jų nesuprastų. Atidaryk dėžutę ir sutvarkyk.'); return ok(); }
    if (!veikia(s)) { info(`Elektrikas patikrino visas keturias padėtis: šviesa degtų tik ${n === 1 ? 'vienoje' : n + ' iš jų'}. Kažkuri gysla neprijungta – atidaryk ir patikrink.`); s.z.truksta = true; return ok(); }
    s.elek = true; info('Elektrikas atidarė dėžutę ir perjungiklius, apžiūrėjo jungtis, išmatavo ir vėl uždarė: izoliacijos varža didesnė už 0,5 MΩ, apsauginis laidas vientisas. Galima įjungti.'); return ok();
  }
  return ne('Su šiuo daiktu čia nieko nepadarysi.');

  function paleisti(pries) {
    const n = tinklas(s), b = bukle(s), dega = n.sviesa > 0.5;
    if (n.aut.tikrai && n.aut.laikas <= 0.1) { s.automatas = false; if (b.includes('trumpas')) klaida('trumpas', { efektas: 'automatas' }); else if (b.includes('dvipole')) klaida('dvipole', { efektas: 'automatas' }); else if (b.includes('peSuDarbiniu')) klaida('peSuDarbiniu', { efektas: 'automatas' }); else pasek('Automatas „Šviesa“ iššoko.', 'automatas'); return ok(); }
    if (n.rel.tikrai) { s.rele = false; if (b.includes('peSuDarbiniu')) klaida('peSuDarbiniu', { efektas: 'rele' }); else pasek('Iššoko nuotėkio relė.', 'rele'); return ok(); }
    const kas = b.find((x) => x !== 'bePE' && x !== 'peNebaigtas');
    if (pries !== null && pries === dega) { if (kas) klaida(kas, { rodmuo: `Paspaudei, bet šviesa ${dega ? 'dega toliau' : 'neužsidegė'}.` }); else pasek(`Paspaudei, bet šviesa ${dega ? 'dega toliau' : 'neužsidegė'}. Taip neturi būti.`); return ok(); }
    if (kas && pries !== null) { klaida(kas, { rodmuo: dega ? 'Šį kartą šviesa užsidegė.' : 'Šį kartą šviesa užgeso.' }); return ok(); }
    if (pries !== null) info(dega ? 'Šviesa užsidegė.' : 'Šviesa užgeso.'); else info(dega ? 'Šviesa dega.' : 'Šviesa nedega.');
    if (!b.length && visiUzdaryta(s) && veikia(s)) { s.z.ijungta = true; const q = `${s.kl.A}${s.kl.B}`; if (!s.band.includes(q)) s.band.push(q); info(`Išbandyta padėčių: ${s.band.length} iš 4.`); } return ok();
  }
}

export const klaidos = {
  neatjungta: { pav: 'Dirbama neatjungus automato', kritine: true, pasekme: 'Viena iš gyslų visada turi 230 V, nors šviesa nedega. Prisilietus – elektros smūgis.', kodel: 'Kol automatas įjungtas, į dėžutę ateina fazė. Klavišai ją tik permeta iš vienos gyslos į kitą, bet neatjungia.', taisyti: 'Skydelyje nuleisk automato „Šviesa“ svirtelę, užrakink ir patikrink indikatoriumi.' },
  neuzrakinta: { pav: 'Automatas neapsaugotas nuo įjungimo', kritine: true, pasekme: 'Kas nors pakelia svirtelę, kol tavo rankos dėžutėje.', kodel: 'Kiti namuose nežino, kad dirbi.', taisyti: 'Uždėk spynelę su kortele, raktą pasilik sau.' },
  nepatikrinta: { pav: 'Nepatikrinta, ar tikrai nėra įtampos', kritine: true, pasekme: 'Jei išjungtas ne tas automatas, gyslose liktų 230 V.', kodel: 'Sugedęs indikatorius visada rodo „0 V“, todėl jis tikrinamas prieš matuojant ir po to.', taisyti: 'Lizdas → L–N, L–PE ir N–PE dėžutėje → vėl lizdas. Praleidus bent vieną matavimą arba nuėmus spynelę viskas matuojama iš naujo.' },
  atvira: { pav: 'Įjungiama neuždengus', kritine: true, pasekme: 'Atviruose gnybtuose – 230 V. Kas nors gali prisiliesti.', kodel: 'Įtampa jungiama tik tada, kai nė vienos gyslos negalima paliesti.', taisyti: 'Uždėk dėžutės dangtelį ir abu rėmelius.' },
  beElektriko: { pav: 'Įjungta be elektriko patikros', kritine: true, pasekme: 'Paslėpta klaida pasirodytų tik tada, kai įtampa jau įjungta.', kodel: 'Savo namų instaliacijos darbą turi atlikti ar patikrinti atestuotas elektrikas.', taisyti: 'Prieš įjungdamas pakviesk elektriką: jis patikrina ir išmatuoja.' },
  nulisPer: { pav: 'Per perjungiklius eina nulis, o ne fazė', kritine: true, pasekme: 'Išjungus šviesą, šviestuve lieka 230 V. Keičiant lemputę galima gauti smūgį.', kodel: 'Klavišas turi atjungti fazę. Nutraukus nulį, lempa negauna srovės, bet fazė joje lieka.', taisyti: 'Fazę vesk per abu perjungiklius, o nulį – tiesiai į šviestuvą.' },
  dvipole: { pav: 'Į vieną perjungiklį atvesta fazė, į kitą – nulis', kritine: true, pasekme: 'Šviesa lyg ir veikia, bet išjungus abu šviestuvo galai gali likti su 230 V.', kodel: 'Kai kuriose padėtyse abu perjungikliai prie šviestuvo prijungia fazę.', taisyti: 'Nubraižyk iš naujo: abu perjungikliai turi būti fazės kelyje, nulis – tiesiai į šviestuvą.' },
  melyna: { pav: 'Mėlyna gysla panaudota kaip tarpinė', kritine: true, pasekme: 'Kitas meistras palaikys ją nuliu ir gaus smūgį.', kodel: 'Mėlyna spalva skirta tik nuliui.', taisyti: 'Trauk kabelį, kuriame užtenka rudos, juodos ir pilkos gyslų.' },
  zalia: { pav: 'Geltonai žalia gysla panaudota kaip tarpinė', kritine: true, pasekme: 'Apsaugos nebelieka, o ten, kur visi tikisi apsauginio laido, atsiranda 230 V.', kodel: 'Geltonai žalia skirta tik apsauginiam laidui.', taisyti: 'Trauk kabelį su pakankamai gyslų: 4 × 1,5 mm².' },
  paprastas: { pav: 'Paprastas jungiklis vietoj perjungiklio', pasekme: 'Iš dviejų vietų šviesos nevaldysi: vienas jungiklis užblokuoja kitą.', kodel: 'Paprastas jungiklis tik nutraukia grandinę. Perjungiklis fazę permeta į kitą gyslą.', taisyti: 'Imk mechanizmą su trimis gnybtais.' },
  lempute: { pav: 'Perjungiklis su lempute prie LED šviestuvo', pasekme: 'LED šviestuvas žybčioja, kai šviesa išjungta.', kodel: 'Pro mažą lemputę teka silpna srovė, o LED šviestuvui jos pakanka sumirksėti.', taisyti: 'Imk perjungiklį be lemputės. Jei jos reikia, tinkamą mechanizmą parenka elektrikas.' },
  fazeTarpiniam: { pav: 'Fazė prijungta prie tarpinio gnybto', pasekme: 'Šviesa valdoma tik kai kuriose padėtyse: vienas klavišas lyg ir neveikia.', kodel: 'Nuolatinė fazė turi ateiti į gnybtą, kuris susijungia su abiem tarpiniais.', taisyti: 'Multimetru rask bendrąjį gnybtą ir į jį perkelk rudą gyslą.' },
  lempaTarpiniam: { pav: 'Šviestuvo gysla prijungta prie tarpinio gnybto', pasekme: 'Iš keturių padėčių dalis nieko nekeičia.', kodel: 'Į šviestuvą fazė turi išeiti iš bendrojo gnybto – tik jis pasiekia abi tarpines gyslas.', taisyti: 'Antrame perjungiklyje rudą gyslą perkelk į bendrąjį gnybtą.' },
  trumpas: { pav: 'Fazės gysla sujungta su nuliu', kritine: true, pasekme: 'Vienoje klavišo padėtyje – trumpasis jungimas, ir automatas iššoka.', kodel: 'Perjungus klavišą, fazė šia gysla eina tiesiai į nulį.', taisyti: 'Mėlynas junk tik su mėlynomis, tarpines – tik su tarpinėmis. Apdegusį perjungiklį keisk.' },
  peSuDarbiniu: { pav: 'Geltonai žalia sujungta su kita gysla', kritine: true, pasekme: 'Metalinis šviestuvo korpusas gali turėti 230 V.', kodel: 'Apsauginis laidas sujungtas su korpusu, todėl srovės juo tekėti neturi.', taisyti: 'Geltonai žalias junk tik su geltonai žaliomis.' },
  bePE: { pav: 'Šviestuvas be apsauginio laido', kritine: true, pasekme: 'Sugedus šviestuvui jo korpuse liktų 230 V, ir niekas neišjungtų.', kodel: 'PE nuveda gedimo srovę, ir apsauga suveikia dar prieš žmogui prisiliečiant.', taisyti: 'Dėžutėje sujunk visas geltonai žalias gyslas.' },
  peNebaigtas: { pav: 'Neprijungtas perjungiklio kabelio apsauginis laidas', pasekme: 'Dėžutėje lieka laisvas plikas galas. Vėliau pakeitus perjungiklį metaliniu, apsaugos jam nebūtų.', kodel: 'Apsauginis laidas vedamas iki kiekvienos vietos ir niekur nenutraukiamas, net jei perjungikliui jo dar nereikia.', taisyti: 'Dėžutėje į vieną gnybtą sujunk visas keturias geltonai žalias gyslas.' },
  apeita: { pav: 'Fazė aplenkia perjungiklius', pasekme: 'Šviesa dega nuolat, klavišai nieko nekeičia.', kodel: 'Tiekimo ruda sujungta tiesiai su ruda į šviestuvą.', taisyti: 'Tiekimo rudą junk su pirmo perjungiklio ruda, šviestuvo rudą – su antro.' },
  suJuosta: { pav: 'Gyslos susuktos ir apvyniotos juosta', kritine: true, pasekme: 'Susukta vieta kaista, juosta apdega, gali kilti gaisras.', kodel: 'Juosta tik dengia. Varį turi spausti gnybtas.', taisyti: 'Junk svirtiniais gnybtais.' },
};

const V = (d, t, t2, kiek) => ({ d, t, ...(t2 && { t2 }), ...(kiek !== undefined && { kiek }) });
// Jei vieta uždaryta ar gysla jau kitur – pirma atidaryti ar ištraukti
const pasiek = (s, v) => {
  const z = taikiniai[v.t][1];
  if (z === 'dezute' && s.dangtis && v.t !== 'dezute') return V('atsuktuvas', 'dezute');
  if (K2.includes(z) && s.idetas[z] && !/^(klav|rem)/.test(v.t) && v.d !== 'remelis') return s.remelis[z] ? V('rankos', 'rem' + z) : V('atsuktuvas', 'm' + z);
  if (v.t === 'lizdas' && !s.rele) return V('rankos', 'rele'); if (v.t === 'lizdas' && !s.autB) return V('rankos', 'autB');
  return v;
};
// Tik geri kaimynai: kas gali būti vienoje jungtyje
const tinka = (g) => TIKSLAI.some((p) => g.every((w) => p.includes(w))) || (g.length === 2 && /^a[jp]$/.test([...g].sort()[0]) && /^b[jp]$/.test([...g].sort()[1])) || g.length === 1;
const blogas = (s) => { const g = s.jungtys.find((q) => !tinka(q)); if (!g) return null; const p = TIKSLAI.find((q) => q.includes(g.find((w) => TIEK.includes(w)) || g[0])) || [g[0]]; return laisvi(g).find((w) => !p.includes(w)) || laisvi(g)[0]; };
const jungti = (s, p) => { const x = blogas(s); if (x) return V('rankos', x); const w = p.find((q) => !kartu(s, p[0], q)); return V('gnybtas', p[0], w === p[0] ? p[1] : w); };
const visi = (s, p) => kartu(s, ...p) && !blogas(s);
const ruda = (s, k) => { if (gnybte(s, k, 'r')) return V('rankos', k + 'r'); const u = s.gn[k][BEN[k]]; return u ? V('rankos', k + u) : V('rankos', k + 'r', 'g' + k + BEN[k]); };
const tarp = (s) => { for (const a of ['aj', 'ap']) { const g = grupeSu(s, a); if (!g) return ['bj', 'bp'].map((b) => [a, b]).find(([, b]) => !grupeSu(s, b)) || [a, 'bj']; } return null; };
const poDarbo = (s) => !!s.z.ijungta && s.automatas && s.rele;
const Z = {
  atjungti: { id: 'atjungti', nr: [1], pav: 'Atjunk ir užrakink', zona: 'skydelis', ka: 'Rankomis nuleisk automato „Šviesa“ svirtelę ir uždėk spynelę su kortele.', kodel: 'Klavišai neparodo, ar dėžutėje yra įtampa: viena iš gyslų ją turi visada.', tikrinti: 'Svirtelė apačioje, jos pakelti nebegalima.', atlikta: (s) => (!s.automatas && s.uzraktas) || poDarbo(s) || (visiUzdaryta(s) && s.elek), kitas: (s) => (s.automatas ? V('rankos', 'autA') : V('uzraktas', 'autA')) },
  patikrinti: { id: 'patikrinti', nr: [2], pav: 'Įsitikink, kad įtampos nėra', zona: 'dezute', ka: 'Patikrink indikatorių veikiančiame lizde. Dėžutėje išmatuok tarp fazės ir nulio (L–N), fazės ir apsauginio laido (L–PE), nulio ir apsauginio laido (N–PE). Tada vėl patikrink indikatorių.', kodel: 'Dėžutėje gali būti ir kitos grandinės laidų, o sugedęs indikatorius visada rodo „0 V“.', tikrinti: 'Lizde 230 V, dėžutėje tris kartus 0 V, lizde vėl 230 V.', atlikta: (s) => (s.patikra.pries && neraItampos(s) && s.patikra.po) || poDarbo(s) || (visiUzdaryta(s) && s.elek), kitas: (s) => (!s.patikra.pries || neraItampos(s) ? V('indikatorius', 'lizdas') : !s.patikra.LN ? V('indikatorius', 'tL', 'tN') : !s.patikra.LPE ? V('indikatorius', 'tL', 'tPE') : V('indikatorius', 'tN', 'tPE')) },
  planas: { id: 'planas', nr: [3], pav: 'Nubraižyk schemą', zona: 'planas', ka: 'Pieštuku lape nubraižyk, kaip srovė eis iki šviestuvo.', kodel: 'Daugiausia klaidų atsiranda, kai jungiama be schemos.', tikrinti: 'Fazė eina per abu perjungiklius, nulis – tiesiai.', atlikta: (s) => s.plan === 'fazeper', kitas: () => V('piestukas', 'planas', null, 'fazeper') },
  detales: { id: 'detales', nr: [], pav: 'Parink kabelius ir mechanizmus', zona: 'A', ka: 'Iki kiekvienos vietos įtrauk kabelį su keturiomis gyslomis ir paimk po mechanizmą su trimis gnybtais.', kodel: 'Perjungikliui reikia trijų gyslų ir dar apsauginės. Mėlynos ir geltonai žalios tam naudoti negalima.', tikrinti: 'Prie abiejų vietų – ruda, juoda, pilka ir geltonai žalia gyslos.', atlikta: (s) => K2.every((k) => s.kab[k] && s.mech[k] === 'perj'),
    kitas: (s) => { const k = K2.find((x) => !s.kab[x]); if (k) return V('kabelis', 'k' + k, null, '4x'); const q = K2.find((x) => s.mech[x] !== 'perj'), u = Object.values(s.gn[q]).find(Boolean); return u ? V('rankos', q + u) : V('mechanizmas', 'm' + q, null, 'perj'); } },
  bendrasis: { id: 'bendrasis', nr: [4], pav: 'Rask bendrąjį gnybtą', zona: 'A', ka: 'Multimetru matuok ryšį tarp dviejų gnybtų. Kiekviena pora čia iš karto išmatuojama abiejose klavišo padėtyse. Tą patį padaryk su antru perjungikliu.', kodel: 'Gamintojai bendrąjį gnybtą išdėsto skirtingai, todėl spėti neverta.', tikrinti: 'Bendrasis susijungia tai su vienu, tai su kitu tarpiniu. Tarp tarpinių ryšio nebūna niekada.', atlikta: (s) => K2.every((k) => s.rasta[k] || gnybte(s, k, 'r') === BEN[k]),
    kitas: (s) => { const k = K2.find((x) => !s.rasta[x] && gnybte(s, x, 'r') !== BEN[x]), u = Object.values(s.gn[k]).find(Boolean), [a, b] = kitiGn(k); return u ? V('rankos', k + u) : V('multimetras', 'g' + k + a, 'g' + k + b); } },
  zymeti: { id: 'zymeti', nr: [5], pav: 'Pažymėk gyslas', zona: 'A', ka: 'Prie abiejų perjungiklių užklijuok etiketes: ruda – bendrasis, juoda ir pilka – tarpinės. Tos pačios žymos klijuojamos ir dėžutėje.', kodel: 'Dvi panašios gyslų trijulės dėžutėje lengvai susimaišo.', tikrinti: 'Abu kiekvienos gyslos galai turi tą pačią žymą.', atlikta: (s) => K2.every((k) => s.zym[k]), kitas: (s) => V('etiketes', 'et' + K2.find((k) => !s.zym[k])) },
  nulis: { id: 'nulis', nr: [6], pav: 'Sujunk nulį ir apsaugą', zona: 'dezute', ka: 'Gnybtais sujunk abi mėlynas ir visas keturias geltonai žalias gyslas.', kodel: 'Nulis per perjungiklius neina, o apsauginis laidas niekur nenutraukiamas.', tikrinti: 'Mėlynos vienoje jungtyje, geltonai žalios – kitoje.', atlikta: (s) => visi(s, TIKSLAI[0]) && visi(s, TIKSLAI[1]), kitas: (s) => jungti(s, !visi(s, TIKSLAI[0]) ? TIKSLAI[0] : TIKSLAI[1]) },
  faze: { id: 'faze', nr: [7], pav: 'Fazę – į pirmą perjungiklį', zona: 'dezute', ka: 'Dėžutėje sujunk tiekimo rudą su pirmo perjungiklio ruda. Prie perjungiklio ją įkišk į bendrąjį gnybtą.', kodel: 'Fazė turi eiti per perjungiklius, kad išjungus šviestuve jos neliktų.', tikrinti: `Ruda gysla – pirmo perjungiklio gnybte ${BEN.A}.`, atlikta: (s) => visi(s, TIKSLAI[2]) && gnybte(s, 'A', 'r') === BEN.A, kitas: (s) => (!visi(s, TIKSLAI[2]) ? jungti(s, TIKSLAI[2]) : ruda(s, 'A')) },
  tarpines: { id: 'tarpines', nr: [8], pav: 'Sujunk tarpines gyslas', zona: 'dezute', ka: 'Dėžutėje sujunk juodą su juoda ir pilką su pilka. Prie abiejų perjungiklių jas įkišk į likusius du gnybtus.', kodel: 'Šios dvi gyslos perduoda fazę iš vieno perjungiklio į kitą.', tikrinti: 'Dvi atskiros jungtys, kiekvienoje po dvi gyslas.', atlikta: (s) => !blogas(s) && !tarp(s) && K2.every((k) => ['j', 'p'].every((w) => { const x = gnybte(s, k, w); return x && x !== BEN[k]; })),
    kitas: (s) => { const x = blogas(s); if (x) return V('rankos', x); const p = tarp(s); if (p) return V('gnybtas', p[0], p[1]); for (const k of K2) { const u = s.gn[k][BEN[k]]; if (u && u !== 'r') return V('rankos', k + u); for (const w of ['j', 'p']) if (!gnybte(s, k, w)) { const l = kitiGn(k).find((q) => !s.gn[k][q]); return l ? V('rankos', k + w, 'g' + k + l) : V('rankos', k + 'r'); } } return null; } },
  sviesa: { id: 'sviesa', nr: [9], pav: 'Iš antro perjungiklio – į šviestuvą', zona: 'dezute', ka: 'Antro perjungiklio rudą įkišk į bendrąjį gnybtą. Dėžutėje ją sujunk su ruda į šviestuvą.', kodel: 'Ši gysla turi įtampą tik tada, kai abu klavišai sudaro kelią.', tikrinti: `Ruda gysla – antro perjungiklio gnybte ${BEN.B}. Schema atitinka lapą.`, atlikta: (s) => visi(s, TIKSLAI[3]) && gnybte(s, 'B', 'r') === BEN.B, kitas: (s) => (gnybte(s, 'B', 'r') !== BEN.B ? ruda(s, 'B') : jungti(s, TIKSLAI[3])) },
  uzdaryti: { id: 'uzdaryti', nr: [10], pav: 'Patempk ir uždaryk', zona: 'dezute', ka: 'Patempk gyslas visose trijose vietose. Įsuk abu mechanizmus, uždėk rėmelius ir dėžutės dangtelį.', kodel: 'Blogai įkišta gysla ištrūksta dabar, o ne po metų. Atvira dėžutė – būsimas gedimas.', tikrinti: 'Niekur nesimato gyslų, klavišai juda laisvai.', atlikta: visiUzdaryta,
    kitas: (s) => { for (const k of K2) { if (!s.idetas[k]) return s.pat[k] ? V('atsuktuvas', 'm' + k) : V('rankos', 'pat' + k); if (!s.remelis[k]) return V('remelis', 'm' + k); } return s.pat.D ? V('dangtis', 'dezute') : V('rankos', 'patD'); } },
  elektrikas: { id: 'elektrikas', nr: [11], pav: 'Pakviesk elektriką', zona: 'veikia', ka: 'Prieš įjungdamas pakviesk elektriką: jis patikrina jungtis ir išmatuoja.', kodel: 'Savo namų instaliacijos darbą turi atlikti ar patikrinti atestuotas elektrikas.', tikrinti: 'Izoliacijos varža ne mažesnė kaip 0,5 MΩ, apsauginis laidas vientisas.', atlikta: (s) => s.elek, kitas: (s) => (s.automatas ? V('rankos', 'autA') : V('telefonas', 'elektr')) },
  bandyti: { id: 'bandyti', nr: [11], pav: 'Įjunk ir išbandyk visas padėtis', zona: 'visas', ka: 'Nuimk spynelę, įjunk automatą. Spausk tai vieną, tai kitą klavišą, kol išbandysi visas keturias padėtis.', kodel: 'Šviesa turi keistis nuo bet kurio klavišo, kad ir kaip stovėtų kitas.', tikrinti: 'Kiekvienas paspaudimas pakeičia šviesą.', atlikta: (s) => s.band.length === 4 && s.automatas && s.rele,
    kitas: (s) => { if (s.uzraktas) return V('rankos', 'uzr'); if (!s.rele) return V('rankos', 'rele'); if (!s.automatas) return V('rankos', 'autA'); return V('rankos', !s.band.includes(`${1 - s.kl.A}${s.kl.B}`) || s.band.includes(`${s.kl.A}${1 - s.kl.B}`) ? 'klavA' : 'klavB'); } },
};
// Kai pirma reikia ką nors atidaryti, ištraukti ar pakeisti, žingsnio tekstas pasako būtent tai
const dabar = (s, z) => {
  const v = z.kitas(s), k = v?.t.match(/[AB]/)?.[0]; if (!v) return null;
  if (v.d === 'rankos' && LAIDAI[v.t]) return `Rankomis iš gnybto ištrauk gyslą: ${maza(v.t)}. Čia ji prijungta ne ten.`;
  if (v.d === 'rankos' && /^[AB][rjp]$/.test(v.t) && !v.t2) return `Rankomis iš ${kuris[k]} perjungiklio gnybto ištrauk gyslą: ${GYS[v.t[1]]}.`;
  if (v.d === 'rankos' && v.t.startsWith('rem')) return `Rankomis nuimk ${kuris[k]} perjungiklio rėmelį: po juo varžtai.`;
  if (v.d === 'atsuktuvas' && v.t === 'dezute') return 'Atsuktuvu atsuk dėžutės dangtelį.';
  if (v.d === 'atsuktuvas' && s.idetas[k]) return `Atsuktuvu ištrauk ${kuris[k]} perjungiklio mechanizmą iš sienos.`;
  if (v.d === 'mechanizmas' && s.mech[k]) return `Pakeisk ${kuris[k]} perjungiklio mechanizmą: reikia trijų gnybtų ir be lemputės.`;
  if (z === Z.atjungti && !s.automatas) return 'Automatas jau nuleistas. Uždėk ant jo spynelę su kortele.';
  if (z === Z.patikrinti && s.patikra.pries && v.t !== 'lizdas') return 'Dėžutėje išmatuok tarp fazės ir nulio (L–N), fazės ir apsauginio laido (L–PE), nulio ir apsauginio laido (N–PE).';
  if (z === Z.patikrinti && neraItampos(s) && v.t === 'lizdas') return 'Dėžutėje 0 V. Dar kartą patikrink indikatorių lizde: ar jis tebeveikia?';
  return null;
};
for (const z of Object.values(Z)) { const q = z.kitas; z.kitas = (s) => pasiek(s, q(s)); z.dabar = (s) => dabar(s, z); }
export const zingsniai = Object.values(Z);

const nustatyti = Object.values(Z), g = (id, pozymis, priezastis, taisymas, kur, keisti) => ({ id, pozymis, priezastis, taisymas, kur, zingsniai: nustatyti,
  paruosti: (s) => { s.patikra = {}; s.elek = false; s.band = []; s.z = { palikta: true }; s.uzraktas = false; s.automatas = true; s.rele = true; keisti(s); return s; } });
const be = (s, ...w) => { s.jungtys = s.jungtys.map((q) => q.filter((x) => !w.includes(x))).filter((q) => q.length > 1 || TIEK.includes(q[0])); };
export const gedimai = [
  g('vienaVieta', 'Pakeitus antrą perjungiklį, šviesa dega tik vienoje iš keturių klavišų padėčių.', 'Antrame perjungiklyje sukeisti bendrasis ir tarpinis gnybtai.', 'Atjungus įtampą multimetru rasti bendrąjį gnybtą ir į jį perkelti rudą gyslą.', 'B', (s) => { s.gn.B = { 1: 'r', 2: s.gn.B[2], 3: s.gn.B[1] }; s.rasta.B = false; s.mat.B = []; }),
  g('niekada', 'Šviesa neužsidega nė vienoje klavišų padėtyje.', 'Dėžutėje mėlyna gysla į šviestuvą ištrūkusi iš gnybto.', 'Atjungus įtampą mėlynas gyslas vėl sujungti ir patempti.', 'dezute', (s) => { be(s, 'sN'); s.pat.D = false; }),
  g('kaiKada', 'Šviesa dega tik vienoje iš keturių klavišų padėčių.', 'Dėžutėje neprispausta viena tarpinė gysla.', 'Atjungus įtampą patikrinti abi tarpinių gyslų jungtis ir ištrūkusią sujungti.', 'dezute', (s) => { be(s, 'ap', 'bp'); s.pat.D = false; }),
  g('ismusa', 'Vienoje pirmo klavišo padėtyje iššoka automatas.', 'Pirmo perjungiklio tarpinė gysla sujungta su mėlynomis.', 'Automato daugiau nekelti. Užrakinus tarpinę gyslą atskirti nuo mėlynų ir sujungti su kito perjungiklio tarpine.', 'dezute', (s) => { be(s, 'aj', 'bj'); s.jungtys.find((q) => q.includes('tN')).push('aj'); s.kl = { A: kitiGn('A').indexOf(gnybte(s, 'A', 'j')), B: 0 }; s.automatas = false; s.pat.D = false; }),
  g('zybcioja', 'Išjungta šviesa kas kelias sekundes sumirksi.', 'Antro perjungiklio klaviše yra maža lemputė: pro ją teka silpna srovė.', 'Atjungus įtampą įdėti perjungiklį be lemputės. Tikrame bute mechanizmą parenka elektrikas.', 'B', (s) => { s.mech.B = 'lempute'; }),
];
export default { kodas: 'E5', pradine, daiktai, taikiniai, zonos, zona, galimi, kodelNe, antri, parametras, veiksmazodis, atlikti, bukle, ispejimai, klaidos, zingsniai, gedimai, tinklas };
