// E1 – jungiklis ir šviestuvas. Gryna logika: būsena, veiksmai, klaidos, gedimai. Skaičiuoja src/fizika/elektra.js.
import * as F from '../../fizika/elektra.js';

export const SK = { galas: 11, galasMin: 10, galasMax: 12, galia: 10, In: 10, Idn: 0.03, S: 1.5, ilgiai: { t: 12, j: 3, s: 4 } };
const kl = (o) => structuredClone(o);

export const LAIDAI = {
  tL: ['Tiekimo L – rudas', 'L'], tN: ['Tiekimo N – mėlynas', 'N'], tPE: ['Tiekimo PE – geltonai žalias', 'PE'],
  jL: ['Į jungiklį – rudas', 'L'], j1: ['Iš jungiklio – juodas', '1'], jP: ['Į jungiklį – pilkas (atsarginis)', 'P'], jPE: ['Į jungiklį – geltonai žalias', 'PE'],
  sL: ['Į šviestuvą – rudas', 'L'], sN: ['Į šviestuvą – mėlynas', 'N'], sPE: ['Į šviestuvą – geltonai žalias', 'PE'],
};
const TIEK = ['tL', 'tN', 'tPE'];
const TEISINGOS = [['tPE', 'sPE', 'jPE'], ['tN', 'sN'], ['tL', 'jL'], ['j1', 'sL']];

export const pradine = () => ({
  automatas: true, autB: true, autC: true, rele: true, uzraktas: false,
  patikra: {}, galai: {}, jungtys: [['tL'], ['tN'], ['tPE']],
  jung: { L: null, 1: null }, svies: { L: null, N: null, PE: null }, sukta: false, izol: {},
  patempta: {}, matuota: {}, bandyta: {},
  dangtis: false, idetas: false, remelis: false, gaubtas: false, on: false, z: {}, rodmuo: null,
});

const grupeSu = (s, w) => s.jungtys.find((g) => g.includes(w));
// Tiekimo laidas visada lieka savo gnybte; ištraukti jį galima tik jei ten pat yra kitas tiekimo laidas
const atjungiami = (g) => (g.length < 2 ? [] : g.filter((w) => !TIEK.includes(w) || g.filter((x) => TIEK.includes(x)).length > 1));
const visiUzdaryta = (s) => s.dangtis && s.idetas && s.remelis && s.gaubtas;
const ATSARGINIAI = ['jP', 'jgP', 'jgPE'];
const izoliuota = (s) => ATSARGINIAI.every((k) => s.izol[k]);
const matuota = (s) => s.matuota.LN && s.matuota.PE;
const neraItampos = (s) => s.patikra.LN && s.patikra.LPE && s.patikra.NPE;
const saugu = (s) => !s.automatas && s.uzraktas && s.patikra.pries && neraItampos(s) && s.patikra.po;

// ---------- Grandinės skaičiavimas ----------
export function tinklas(s, { ijungta = s.automatas && s.rele, on = s.on, matuoti = null } = {}) {
  const el = [], R = (a, b, r) => el.push({ a, b, r });
  const { t, j, s: sl } = SK.ilgiai, laid = (l) => F.laidoVarza(l, SK.S), blogas = (vieta) => (s.galai[vieta] && s.galai[vieta] < SK.galasMin ? 1.5 : 0.004);
  if (ijungta) { el.push({ a: 'L0', b: 'PE', u: F.U_TINKLO, r: 0.35 }); R('L0', 'tL', 0.01 + laid(t)); }
  // Automatas atjungia tik L; N per įjungtą relę lieka sujungtas su PE įvade (TN-C-S)
  if (ijungta || s.rele) { R('N0', 'PE', 0.25); R('N0', 'tN', laid(t)); }
  R('PE', 'tPE', laid(t));
  s.jungtys.forEach((g, i) => g.forEach((w) => R(w, 'G' + i, TIEK.includes(w) ? 0.004 : blogas('dezute'))));
  R('jL', 'jgL', laid(j)); R('j1', 'jg1', laid(j)); R('jPE', 'jgPE', laid(j)); R('jP', 'jgP', laid(j)); for (const k of ['L', 'N', 'PE']) R('s' + k, 'sv' + k, laid(sl));
  for (const k of ['L', '1']) if (s.jung[k]) R(s.jung[k], 'J' + k, blogas('jungiklis'));
  if (on) R('JL', 'J1', 0.01);
  for (const k of ['L', 'N', 'PE']) if (s.svies[k]) R(s.svies[k], 'S' + k, blogas('sviestuvas') + (s.sukta ? 0 : 0.4));
  R('SL', 'SN', F.U_TINKLO ** 2 / SK.galia); R('SPE', 'korpusas', 0.01);
  if (matuoti) el.push({ a: matuoti[0], b: matuoti[1], u: 1, r: 0.001 });
  const { v, sroves } = F.spresti(el, 'PE'), I = (a, b) => { const i = el.findIndex((e) => e.a === a && e.b === b); return i < 0 ? 0 : sroves[i]; };
  if (matuoti) { const i = Math.abs(sroves[sroves.length - 1]); return { omai: i < 1e-7 ? Infinity : 1 / i - 0.001 }; }
  const iL = I('L0', 'tL'), iN = -I('N0', 'tN'), galia = Math.abs((v.SL - v.SN) * I('SL', 'SN'));
  return { v, iL, iN, skirtumas: iL - iN, galia, sviesa: F.lempaSviecia(galia, SK.galia), aut: F.automatas(Math.abs(iL), SK.In), rel: F.nuotekioRele(iL - iN, SK.Idn) };
}
const sk = (x, n = 1) => x.toFixed(n).replace('.', ',');
const omai = (x) => (x > 1e6 ? 'OL (grandinės nėra)' : x >= 1000 ? sk(x / 1000) + ' kΩ' : sk(x, 2) + ' Ω');

// ---------- Paslėptos klaidos, matomos iš sujungimų ----------
export function bukle(s) {
  const k = new Set();
  for (const v of Object.values(s.galai)) { if (v < SK.galasMin) k.add('perTrumpai'); if (v > SK.galasMax) k.add('perIlgai'); }
  for (const g of s.jungtys) {
    const h = (...w) => w.every((x) => g.includes(x)), pe = h('tPE') || h('sPE') || h('jPE'), kiti = g.some((w) => !w.endsWith('PE'));
    if (pe && kiti) k.add('peSuDarbiniu');
    if (h('tL', 'sL') || h('jL', 'j1')) k.add('apeitasJungiklis');
    if (h('jP') && g.length > 1 && !(pe && kiti)) k.add('laisvasGalas');
    const nul = h('tN') || h('sN'), faz = g.some((w) => ['tL', 'jL', 'j1', 'sL'].includes(w));
    if (nul && faz && !(pe && kiti)) k.add('_nulis');
    if ((h('tL', 'j1') && !h('jL')) || (h('jL', 'sL') && !h('j1') && !h('tL'))) k.add('sumaisytaSpalva');
  }
  if (k.delete('_nulis')) {
    const pilna = { ...s, jung: { L: s.jung.L || 'jgL', 1: s.jung[1] || 'jg1' } };
    const tr = [true, false].some((on) => Math.abs(tinklas(pilna, { ijungta: true, on }).iL) > 5 * SK.In);
    k.add(tr ? 'fazeSuNuliu' : 'jungiklisNulyje');
  }
  if (s.jung.L === 'jg1' || s.jung[1] === 'jgL') k.add('sumaisytaSpalva');
  const sv = s.svies; if ((sv.PE && sv.PE !== 'svPE') || sv.L === 'svPE' || sv.N === 'svPE') k.add('peSuDarbiniu'); else if (sv.L === 'svN' || sv.N === 'svL') k.add('sviestuveSukeista');
  return [...k];
}
export const ispejimai = [];

// ---------- Daiktai ir taikiniai ----------
export const daiktai = [
  { id: 'rankos', pav: 'Rankos', apie: 'jungti, spausti, patempti' },
  { id: 'uzraktas', pav: 'Spynelė su kortele', apie: 'užrakinti automatą' },
  { id: 'indikatorius', pav: 'Dviejų polių indikatorius', apie: 'patikrinti, ar yra įtampa' },
  { id: 'zniples', pav: 'Izoliacijos žnyplės', apie: 'nuvalyti laidų galus' },
  { id: 'gnybtas', pav: 'Svirtiniai gnybtai', apie: 'sujungti du laidus' },
  { id: 'juosta', pav: 'Izoliacinė juosta', apie: 'laidams apvynioti' },
  { id: 'atsuktuvas', pav: 'Izoliuotas atsuktuvas', apie: 'varžtams' },
  { id: 'multimetras', pav: 'Multimetras (Ω)', apie: 'varžai be įtampos' },
  { id: 'dangtis', pav: 'Dėžutės dangtelis', apie: '' },
  { id: 'remelis', pav: 'Rėmelis ir klavišas', apie: '' },
  { id: 'gaubtas', pav: 'Šviestuvo gaubtas', apie: '' },
];
export const taikiniai = {
  autA: ['Automatas „Šviesa“ B10', 'skydelis'], autB: ['Automatas „Lizdai“ B16', 'skydelis'], autC: ['Automatas „Virtuvė“ B16', 'skydelis'],
  rele: ['Nuotėkio relės svirtelė', 'skydelis'], releT: ['Nuotėkio relės mygtukas T', 'skydelis'], uzr: ['Spynelė', 'skydelis'], lizdas: ['Veikiantis lizdas (kita grandinė)', 'veikia'],
  ...Object.fromEntries(Object.entries(LAIDAI).map(([k, v]) => [k, [v[0], 'dezute']])),
  dezute: ['Paskirstymo dėžutė', 'dezute'], patD: ['Patempti dėžutės laidus', 'dezute'],
  akle: ['Uždengti gnybtu tik šį galą', 'dezute'], jgP: ['Jungiklio kabelio pilkas laidas', 'jungiklis'], jgPE: ['Jungiklio kabelio geltonai žalias laidas', 'jungiklis'], jgL: ['Jungiklio laidas – rudas', 'jungiklis'], jg1: ['Jungiklio laidas – juodas', 'jungiklis'], jungL: ['Jungiklio gnybtas L', 'jungiklis'], jung1: ['Jungiklio gnybtas 1 (↗)', 'jungiklis'],
  jungiklis: ['Jungiklis', 'jungiklis'], patJ: ['Patempti jungiklio laidus', 'jungiklis'], klavisas: ['Jungiklio klavišas', 'jungiklis'], remN: ['Nuimti rėmelį', 'jungiklis'],
  svL: ['Šviestuvo laidas – rudas', 'sviestuvas'], svN: ['Šviestuvo laidas – mėlynas', 'sviestuvas'], svPE: ['Šviestuvo laidas – geltonai žalias', 'sviestuvas'],
  svgL: ['Šviestuvo gnybtas L', 'sviestuvas'], svgN: ['Šviestuvo gnybtas N', 'sviestuvas'], svgPE: ['Šviestuvo gnybtas ⏚ (PE)', 'sviestuvas'],
  svVarztai: ['Šviestuvo gnybtyno varžtai', 'sviestuvas'], patS: ['Patempti šviestuvo laidus', 'sviestuvas'], korpusas: ['Metalinis šviestuvo korpusas', 'sviestuvas'], sviestuvas: ['Šviestuvas', 'sviestuvas'],
};
export const zonos = { skydelis: 'Skydelis', veikia: 'Veikiantis lizdas', dezute: 'Dėžutė', jungiklis: 'Jungiklis', sviestuvas: 'Šviestuvas' };

export function galimi(s, d) {
  const t = [];
  if (d === 'rankos') {
    t.push('autA', 'autB', 'autC', 'rele', 'releT'); if (s.uzraktas) t.push('uzr');
    if (!s.dangtis) { for (const g of s.jungtys) if (g.length > 1) t.push(...atjungiami(g)); if (s.jungtys.some((g) => g.length > 1)) t.push('patD'); }
    if (!s.idetas) { t.push('jgL', 'jg1'); if (s.jung.L || s.jung[1]) t.push('patJ'); }
    if (s.remelis) t.push('klavisas', 'remN');
    if (!s.gaubtas) { t.push('svL', 'svN', 'svPE'); if (s.svies.L || s.svies.N || s.svies.PE) t.push('patS'); } else t.push('sviestuvas');
  }
  if (d === 'uzraktas' && !s.uzraktas) t.push('autA', 'autB', 'autC');
  if (d === 'indikatorius' || d === 'multimetras') { if (d === 'indikatorius') t.push('lizdas'); else if (!s.gaubtas) t.push('korpusas'); if (!s.dangtis) t.push('tL', 'tN', 'tPE'); }
  if (d === 'juosta') { if (!s.dangtis && s.galai.dezute) t.push(...Object.keys(LAIDAI).filter((w) => !s.izol[w])); }
  if (d === 'zniples') { if (!s.dangtis) t.push('dezute'); if (!s.idetas) t.push('jungiklis'); if (!s.gaubtas) t.push('sviestuvas'); }
  if (d === 'gnybtas') { if (!s.dangtis) t.push(...Object.keys(LAIDAI).filter((w) => !s.izol[w])); if (!s.idetas) t.push(...['jgP', 'jgPE'].filter((w) => !s.izol[w])); }
  if (d === 'atsuktuvas') { if (s.dangtis) t.push('dezute'); if (!s.remelis) t.push('jungiklis'); if (!s.gaubtas) t.push('svVarztai'); }
  if (d === 'dangtis' && !s.dangtis) t.push('dezute');
  if (d === 'remelis' && !s.remelis) t.push('jungiklis');
  if (d === 'gaubtas' && !s.gaubtas) t.push('sviestuvas');
  return t;
}
// Kodėl daiktas dabar niekur netinka. Prie laidų nesiunčiama, kol automatas neatjungtas ir neužrakintas.
export function kodelNe(s, d) {
  if (d === 'uzraktas') return 'Spynelė jau uždėta.';
  if (d === 'dangtis') return 'Dėžutė jau uždengta.'; if (d === 'remelis') return 'Rėmelis su klavišu jau uždėtas.'; if (d === 'gaubtas') return 'Gaubtas jau uždėtas.';
  const saugu = s.uzraktas && !s.automatas ? '' : 'Pirma atjunk ir užrakink automatą. ';
  if (d === 'juosta') return !s.dangtis && !s.galai.dezute ? 'Laidų galai dar nenuvalyti, juos dengia sava izoliacija. Juostos čia nereikia.' : `Dėžutė uždaryta, prie laidų neprieisi. ${saugu}Dangtelį atsuka atsuktuvas.`;
  if (d === 'gnybtas') return `Dėžutė ir jungiklis uždaryti, prie laidų neprieisi. ${saugu}Dangtelį atsuka atsuktuvas.`;
  if (d === 'zniples' || d === 'multimetras') return `Viskas uždaryta, prie laidų neprieisi. ${saugu}Dangtelį atsuka atsuktuvas, gaubtą nuima rankos.`;
  return null;
}
export function antri(s, d, t) {
  if (d === 'juosta' && t !== 'jP') return Object.keys(LAIDAI).filter((w) => w !== t && w !== 'jP' && !s.izol[w] && !grupeSu(s, t)?.includes(w));
  if (d === 'gnybtas' && LAIDAI[t]) return [...Object.keys(LAIDAI).filter((w) => w !== t && !s.izol[w] && !grupeSu(s, t)?.includes(w)), ...(t === 'jP' && !grupeSu(s, t) ? ['akle'] : [])];
  if ((d === 'indikatorius' || d === 'multimetras') && TIEK.includes(t)) return TIEK.filter((w) => w !== t);
  if (d === 'rankos' && (t === 'jgL' || t === 'jg1') && !Object.values(s.jung).includes(t)) return ['jungL', 'jung1'].filter((g) => !s.jung[g.slice(4)]);
  if (d === 'rankos' && ['svL', 'svN', 'svPE'].includes(t) && !Object.values(s.svies).includes(t)) return ['svgL', 'svgN', 'svgPE'].filter((g) => !s.svies[g.slice(3)]);
  return null;
}
export function parametras(s, v) {
  if (v.d === 'zniples') return { tipas: 'slankiklis', pav: 'Kiek izoliacijos nuvalyti', min: 4, max: 20, zingsnis: 1, pradzia: 4, vnt: 'mm', apie: 'Ieškok žymos ant gnybto: ji rodo reikalingą ilgį.', mygtukas: 'Nuvalyti' };
  return null;
}
// Ar mokinys mato, kad veiksmas atliekamas: žodis veiksmo mygtukui
export const veiksmazodis = (s, v) => ({ uzraktas: 'Užrakinti', indikatorius: 'Matuoti', multimetras: 'Matuoti', zniples: 'Valyti', gnybtas: 'Jungti', dangtis: 'Uždėti', remelis: 'Uždėti', gaubtas: 'Uždėti' })[v.d] || '';

// ---------- Veiksmai ----------
export function atlikti(sena, v) {
  const s = kl(sena), iv = []; s.rodmuo = null;
  const ne = (tekstas) => ({ s: sena, ivykiai: [{ tipas: 'negalima', tekstas }] });
  const info = (tekstas) => iv.push({ tipas: 'info', tekstas });
  const klaida = (id, kita = {}) => iv.push({ tipas: 'klaida', id, ...kita });
  const ok = () => ({ s, ivykiai: iv });
  const sargas = (tik) => { // ar saugu dirbti prie laidų
    let id = null; const u = tinklas(s).v.tL || 0;
    if (s.automatas) id = 'neatjungta'; else if (!s.uzraktas) id = 'neuzrakinta'; else if (!tik && !(s.patikra.pries && neraItampos(s) && s.patikra.po)) id = 'nepatikrinta';
    if (!id) return false;
    const k = F.srovePerKuna(u);
    klaida(id, id === 'neatjungta' && k.pavojinga ? { rodmuo: `Laidas turi ${Math.round(u)} V. Per kūną (apie 1000 Ω) tekėtų ${Math.round(k.mA)} mA: ${k.poveikis}.`, efektas: 'smugis' } : {}); return true;
  };
  const poPakeitimo = () => { s.matuota = {}; s.bandyta = {}; s.z.ijungta = false; s.z.palikta = false; };
  const { d, t, t2, kiek } = v;

  if (d === 'rankos') {
    if (t === 'autA') {
      if (s.automatas) { s.automatas = false; s.z.isjungta = true; if (s.on && s.z.ijungta) info('Šviesa užgeso.'); info('Grandinės „Šviesa“ automatas išjungtas.'); return ok(); }
      if (s.uzraktas) return ne('Automatas užrakintas – svirtelės pakelti negalima. Būtent tam spynelė ir skirta: kol dirbi, niekas neįjungs. Pirma nuimk spynelę.');
      return ijungti();
    }
    if (t === 'autB' || t === 'autC') { s[t] = !s[t]; const p = t === 'autB' ? 'Lizdai' : 'Virtuvė'; info(`Automatas „${p}“ ${s[t] ? 'įjungtas' : 'išjungtas'}. ${s[t] ? '' : 'Bet tu dirbsi prie šviesos grandinės – ji maitinama iš automato „Šviesa“.'}`); return ok(); }
    if (t === 'rele') { s.rele = !s.rele; if (s.rele && s.bandyta.T) s.bandyta.atstatyta = true; info(s.rele ? 'Nuotėkio relė įjungta.' : 'Nuotėkio relė išjungta. Ji atjungia visą butą, bet užrakinti reikia tos grandinės automatą, prie kurios dirbi.'); if (s.rele && s.automatas) return paleisti(); return ok(); }
    if (t === 'releT') { if (!s.rele) return ne('Relė išjungta. Pirma pakelk jos svirtelę.'); s.rele = false; if (s.z.ijungta) s.bandyta.T = true; iv.push({ tipas: 'pasekme', efektas: 'rele', tekstas: 'Mygtukas T sukuria tyčinį nuotėkį ir relė atjungė. Taip ir turi būti – apsauga veikia.' }); return ok(); }
    if (t === 'uzr') { s.uzraktas = false; const buvo = s.patikra.pries || s.patikra.LN; s.patikra = {}; info(`Spynelė nuimta.${buvo ? ' Jei dar dirbsi prie laidų, užrakink ir įtampos nebuvimą tikrink iš naujo.' : ''}`); return ok(); }
    if (t === 'klavisas') {
      s.on = !s.on;
      if (!(s.automatas && s.rele)) { info('Klavišas perjungtas, bet įtampos grandinėje nėra.'); return ok(); }
      return paleisti();
    }
    if (t === 'remN') { if (sargas(true)) return ok(); s.remelis = false; poPakeitimo(); info('Rėmelis nuimtas. Jungiklį dėžutėje laiko varžtai.'); return ok(); }
    if (t === 'sviestuvas') { if (sargas(true)) return ok(); s.gaubtas = false; poPakeitimo(); info('Gaubtas nuimtas.'); return ok(); }
    if (['patD', 'patJ', 'patS'].includes(t)) {
      if (sargas()) return ok();
      const vieta = { patD: 'dezute', patJ: 'jungiklis', patS: 'sviestuvas' }[t];
      if (s.galai[vieta] < SK.galasMin) {
        if (vieta === 'dezute') { const w = s.jungtys.map(atjungiami).find((q) => q.length)[0]; s.jungtys = s.jungtys.map((q) => q.filter((x) => x !== w)).filter((q) => q.length > 1 || TIEK.includes(q[0])); if (TIEK.includes(w)) s.jungtys.push([w]); }
        if (vieta === 'jungiklis') { const k = s.jung.L ? 'L' : '1'; s.jung[k] = null; } if (vieta === 'sviestuvas') { const k = ['L', 'N', 'PE'].find((q) => s.svies[q]); s.svies[k] = null; s.sukta = false; }
        delete s.galai[vieta]; klaida('perTrumpai', { rodmuo: 'Patempei – ir vienas laidas ištrūko iš gnybto.' }); return ok();
      }
      if (t === 'patS' && !s.sukta) { const k = ['L', 'N', 'PE'].find((q) => s.svies[q]); s.svies[k] = null; info('Laidas ištrūko: gnybtyno varžtai dar nepriveržti. Gerai, kad patikrinai dabar. Įdėk laidą ir priveržk varžtus.'); return ok(); }
      s.patempta[vieta] = true; info('Visi laidai laikosi.'); return ok();
    }
    const vidJ = t === 'jgL' || t === 'jg1', vidS = ['svL', 'svN', 'svPE'].includes(t);
    if (vidJ || vidS) {
      if (sargas()) return ok();
      const vieta = vidJ ? 'jungiklis' : 'sviestuvas', rinkinys = vidJ ? s.jung : s.svies, kur = Object.keys(rinkinys).find((k) => rinkinys[k] === t);
      if (kur) { rinkinys[kur] = null; if (vidS) s.sukta = false; s.patempta[vieta] = false; poPakeitimo(); info('Laidas ištrauktas iš gnybto.'); return ok(); }
      if (!t2) return ne('Pasirink gnybtą, į kurį kišti laidą.');
      if (!s.galai[vieta]) return ne('Laido galas dar su izoliacija – gnybtas nepasieks vario. Pirma nuvalyk galus.');
      const g = t2.slice(vidJ ? 4 : 3); if (rinkinys[g]) return ne('Šiame gnybte laidas jau yra.');
      rinkinys[g] = t; if (vidS) s.sukta = false; s.patempta[vieta] = false; poPakeitimo(); return ok();
    }
    if (LAIDAI[t]) {
      if (sargas()) return ok();
      s.jungtys = s.jungtys.map((g) => g.filter((w) => w !== t)).filter((g) => g.length > 1 || TIEK.includes(g[0])); if (TIEK.includes(t)) s.jungtys.push([t]); s.patempta.dezute = false; poPakeitimo(); info('Svirtelė pakelta, laidas ištrauktas.'); return ok();
    }
  }
  if (d === 'uzraktas') {
    if (t !== 'autA') return ne('Užrakinti reikia tos grandinės automatą, prie kurios dirbsi, – „Šviesa“.');
    if (s.automatas) return ne('Fiksatorius uždedamas tik ant nuleistos (išjungtos) svirtelės. Pirma išjunk automatą.');
    s.uzraktas = true; info('Automatas užrakintas, ant jo – kortelė „Nejungti, dirba žmonės“. Raktas – tavo kišenėje.'); return ok();
  }
  if (d === 'indikatorius') {
    if (t === 'lizdas') {
      const yra = s.rele && s.autB; s.rodmuo = { prietaisas: 'Indikatorius', tekstas: yra ? '230 V' : '0 V' }; iv.push({ tipas: 'rodmuo', prietaisas: 'Indikatorius', tekstas: yra ? '230 V' : '0 V', taskai: ['lizdas'] });
      if (!yra) { info('Šis lizdas dabar be įtampos, todėl nežinia, ar indikatorius veikia. Įjunk nuotėkio relę ir automatą „Lizdai“.'); return ok(); }
      if (neraItampos(s)) { s.patikra.po = true; info('Indikatorius tebeveikia – vadinasi, 0 V dėžutėje buvo tikri.'); } else { s.patikra.pries = true; info('Indikatorius veikia: rodo žinomą įtampą.'); }
      return ok();
    }
    if (!t2) return ne('Dviejų polių indikatoriui reikia dviejų taškų.');
    const n = tinklas(s), u = Math.abs((n.v[t] || 0) - (n.v[t2] || 0)); const tk = `${Math.round(u)} V`; s.rodmuo = { prietaisas: 'Indikatorius', tekstas: tk }; iv.push({ tipas: 'rodmuo', prietaisas: 'Indikatorius', tekstas: tk, taskai: [t, t2] });
    const pora = [t, t2].map((w) => w.slice(1)).sort().join('–');
    if (u > 12) { info(`Tarp ${pora} yra įtampa! Dirbti negalima: išjungtas ne tas automatas arba jis dar įjungtas.`); return ok(); }
    if (s.automatas) { info(`Tarp ${pora} įtampos nėra, bet automatas įjungtas – šie du laidai vienas kito atžvilgiu ir turi rodyti 0 V.`); return ok(); }
    if (!s.uzraktas) { klaida('neuzrakinta', { rodmuo: 'Prietaisas rodo 0 V, bet automatas neužrakintas: kas nors gali jį pakelti, kol tavo rankos dėžutėje. Matavimas neįskaitytas.' }); return ok(); }
    if (!s.patikra.pries) { info('Rodo 0 V, bet tai dar nieko neįrodo: gal indikatorius sugedęs? Pirma patikrink jį ten, kur įtampa tikrai yra, tada matuok iš naujo.'); return ok(); }
    s.patikra[{ 'L–N': 'LN', 'L–PE': 'LPE', 'N–PE': 'NPE' }[pora]] = true; info(`Tarp ${pora} įtampos nėra.`); return ok();
  }
  if (d === 'multimetras') {
    if (tinklas(s).v.tL > 12) { klaida('neatjungta', { rodmuo: 'Varžos matavimas grandinėje su įtampa sugadina prietaisą ir gali sukelti lanką.' }); return ok(); }
    if (sargas()) return ok();
    if (t === 'korpusas') {
      const r = tinklas(s, { ijungta: false, matuoti: ['korpusas', 'PE'] }).omai; s.rodmuo = { prietaisas: 'Multimetras', tekstas: omai(r) }; iv.push({ tipas: 'rodmuo', prietaisas: 'Multimetras', tekstas: omai(r), taskai: ['korpusas', 'PE'] });
      if (r < 1) { s.matuota.PE = true; info('Šviestuvo korpusas sujungtas su apsauginiu laidu PE.'); } else info('Korpusas neturi ryšio su PE! Jei fazė prisiliestų prie korpuso, relė neatjungtų, kol kas nors jo nepaliestų.'); return ok();
    }
    if (!t2) return ne('Varža matuojama tarp dviejų taškų.');
    const m = [true, false].map((on) => tinklas(s, { ijungta: false, on, matuoti: [t, t2] }).omai), r = Math.min(...m), pora = [t, t2].map((w) => w.slice(1)).sort().join('–');
    s.rodmuo = { prietaisas: 'Multimetras', tekstas: omai(r) }; iv.push({ tipas: 'rodmuo', prietaisas: 'Multimetras', tekstas: omai(r), taskai: [t, t2] });
    if (r < 5 && pora === 'N–PE') info('N ir PE sujungti tik vienoje vietoje – įvade, todėl maža varža čia normali. Trumpojo jungimo ieškok tarp L ir N bei tarp L ir PE.');
    else if (r < 5) info(`Tarp ${pora} – beveik nulinė varža (jungiklį tikriname abiejose padėtyse). Tai trumpasis jungimas: įjungti negalima, rask, kur susiliečia laidai.`);
    else if (pora === 'L–N') { s.matuota.LN = true; info(`Trumpojo jungimo nėra. Rodoma tik lempos varža (tikros LED lempos elektronika gali rodyti ir „OL“).`); } else info(`Tarp ${pora} ryšio nėra – taip ir turi būti.`);
    return ok();
  }
  if (d === 'juosta') {
    if (sargas()) return ok();
    if (t === 'jP') return ne('Šiam galui paimk svirtinius gnybtus: atskiras gnybtas uždengia visą varį ir pats laikosi ant laido. Juosta gali atsiklijuoti.');
    if (!t2) return ne('Pasirink antrą laidą. Bet pagalvok: juosta laidų nespaudžia, jiems sujungti skirti svirtiniai gnybtai.');
    klaida('suJuosta'); return ok();
  }
  if (d === 'zniples') {
    if (sargas()) return ok();
    const jau = { dezute: s.jungtys.some((g) => g.length > 1), jungiklis: s.jung.L || s.jung[1], sviestuvas: s.svies.L || s.svies.N || s.svies.PE }[t];
    if (jau) return ne('Čia laidai jau sujungti. Pirma ištrauk juos iš gnybtų.');
    s.galai[t] = kiek; info(`Galai nuvalyti ${kiek} mm. Palygink su žyma ant gnybto.`); return ok();
  }
  if (d === 'gnybtas') {
    if (sargas()) return ok();
    if (t === 'jgP' || t === 'jgPE') { if (!s.galai.jungiklis) return ne('Pirma nuvalyk laidų galus prie jungiklio.'); s.izol[t] = true; poPakeitimo(); info('Laisvas galas uždarytas gnybte: varis niekur nematyti.'); return ok(); }
    if (!t2) return ne('Pasirink antrą laidą, su kuriuo jungti.');
    if (!s.galai.dezute) return ne('Laidų galai dar su izoliacija – gnybtas nepasieks vario. Pirma nuvalyk galus žnyplėmis.');
    if (t2 === 'akle') { s.izol.jP = true; poPakeitimo(); info('Atsarginio laido galas užizoliuotas atskiru gnybtu.'); return ok(); }
    const a = grupeSu(s, t) || [t], b = grupeSu(s, t2) || [t2]; if (a === b) return ne('Šie laidai jau viename gnybte.');
    if (a.length + b.length > 3) return ne('Šis gnybtas turi tik tris vietas.');
    s.jungtys = s.jungtys.filter((g) => g !== a && g !== b); s.jungtys.push([...a, ...b]); s.patempta.dezute = false; poPakeitimo(); info(`Viename gnybte dabar ${a.length + b.length} laidai: ${[...a, ...b].map((w) => LAIDAI[w][0][0].toLowerCase() + LAIDAI[w][0].slice(1)).join('; ')}.`); return ok();
  }
  if (d === 'atsuktuvas') {
    if (t === 'svVarztai') { if (sargas()) return ok(); if (!s.svies.L && !s.svies.N && !s.svies.PE) return ne('Gnybtyne laidų dar nėra.'); s.sukta = !s.sukta; info(s.sukta ? 'Varžtai priveržti: spaudžia varį, ne izoliaciją.' : 'Varžtai atsukti.'); return ok(); }
    if (t === 'dezute') { if (sargas(true)) return ok(); s.dangtis = false; poPakeitimo(); info('Dangtelis atsuktas.'); return ok(); }
    if (t === 'jungiklis') {
      if (s.idetas) { if (sargas(true)) return ok(); s.idetas = false; poPakeitimo(); info('Jungiklis ištrauktas iš dėžutės.'); return ok(); }
      if (sargas()) return ok(); if (!s.jung.L || !s.jung[1]) return ne('Prie jungiklio dar neprijungti abu laidai.');
      s.idetas = true; info('Jungiklis dėžutėje, varžtai priveržti.'); return ok();
    }
  }
  if (d === 'dangtis') { if (sargas()) return ok(); if (!s.jungtys.some((g) => g.length > 1)) return ne('Dėžutėje dar niekas nesujungta.'); s.dangtis = true; info('Laidai sulankstyti, dangtelis prisuktas.'); return ok(); }
  if (d === 'remelis') { if (!s.idetas) return ne('Pirma įdėk jungiklį į dėžutę ir prisuk.'); if (sargas()) return ok(); s.remelis = true; info('Rėmelis ir klavišas uždėti.'); return ok(); }
  if (d === 'gaubtas') { if (sargas()) return ok(); if (!s.svies.L && !s.svies.N) return ne('Šviestuvas dar neprijungtas.'); s.gaubtas = true; info('Gaubtas uždėtas, laidų nebematyti.'); return ok(); }
  return ne('Su šiuo daiktu čia nieko nepadarysi.');

  function ijungti() {
    if (!visiUzdaryta(s)) { klaida('atviri', { efektas: 'smugis' }); return ok(); }
    const pe = tinklas(s, { ijungta: false, matuoti: ['korpusas', 'PE'] }).omai; if (pe > 1 && !s.z.palikta) { klaida('beApsaugos'); return ok(); }
    if (!izoliuota(s)) { klaida('laisvasGalas'); return ok(); }
    if (bukle(s).includes('perIlgai')) { klaida('perIlgai'); return ok(); }
    // gedimo pamokoje dar nieko neišardžius matuoti nereikalaujama – mokinys tik atkuria požymį
    if (!matuota(s) && !s.z.palikta) klaida('nematuota'); if (!s.z.palikta && !(s.patempta.dezute && s.patempta.jungiklis && s.patempta.sviestuvas)) klaida('nepatempta');
    if (!s.sukta) { klaida('neuzverzta'); }
    s.automatas = true; s.patikra = {}; s.z.ijungta = true; info('Automatas „Šviesa“ įjungtas.'); return paleisti();
  }
  function paleisti() {
    const n = tinklas(s, { ijungta: true });
    if (n.aut.tikrai && n.aut.laikas <= 0.1) { s.automatas = false; s.z.ijungta = false; s.on = false; klaida('fazeSuNuliu', { efektas: 'automatas', rodmuo: `Srovė šoktelėjo iki ${Math.round(Math.abs(n.iL))} A. B10 automatas atjungė per ≤ 0,1 s.` }); return ok(); }
    if (n.rel.tikrai) { s.rele = false; s.z.ijungta = false; klaida('peSuDarbiniu', { efektas: 'rele', rodmuo: `Pro L išteka ${Math.round(n.iL * 1000)} mA, pro N grįžta ${Math.round(n.iN * 1000)} mA. Skirtumas ${Math.round(Math.abs(n.skirtumas) * 1000)} mA ≥ 30 mA – relė atjungė.` }); return ok(); }
    const sv = n.sviesa > 0.5;
    if (s.on) { if (sv) { s.bandyta.sviecia = true; iv.push({ tipas: 'pasekme', efektas: 'sviesa', tekstas: `Šviečia. Grandinėje teka ${sk(n.iL, 3)} A (${Math.round(n.galia)} W).` }); } else info('Klavišas įjungtas, bet nešviečia.'); }
    else if (sv) { klaida('apeitasJungiklis', { rodmuo: 'Jungiklis išjungtas, o lempa vis tiek šviečia.' }); }
    else if (d === 'rankos' && t === 'klavisas') { if (s.bandyta.sviecia) s.bandyta.gesta = true; const u = Math.max(Math.abs(n.v.SL || 0), Math.abs(n.v.SN || 0)); if (u > 50) klaida('jungiklisNulyje', { rodmuo: `Klavišas išjungtas ir lempa užgeso, bet jos kontaktuose liko ${Math.round(u)} V.` }); else info('Užgeso. Lempos kontaktuose įtampos nebėra.'); }
    return ok();
  }
}

// ---------- Klaidų aprašymai ----------
export const klaidos = {
  neatjungta: { pav: 'Dirbta neatjungus įtampos', kritine: true, pasekme: 'Tikrovėje – elektros smūgis.', kodel: 'Laidas su įtampa atrodo lygiai taip pat, kaip be jos. 230 V per žmogų varo kelis kartus didesnę srovę, nei gali pakakti širdies ritmui sutrikdyti, o nuotėkio relė gali sugesti arba nesuveikti, jei palieti L ir N kartu.', taisyti: 'Išjunk automatą „Šviesa“ ir tik tada artinkis prie laidų.' },
  neuzrakinta: { pav: 'Automatas neužrakintas', kritine: true, pasekme: 'Kol dirbi, kažkas grįžta namo, mato „išmuštą“ automatą ir jį pakelia. Laidai tavo rankose – su įtampa.', kodel: 'Išjungti neužtenka: reikia, kad niekas negalėtų įjungti. Spynelė ir kortelė apsaugo ir tada, kai esi kitame kambaryje.', taisyti: 'Uždėk ant automato fiksatorių su spynele ir kortele.' },
  nepatikrinta: { pav: 'Nepatikrinta, ar tikrai nėra įtampos', kritine: true, pasekme: 'Išjungei automatą, bet nežinai, ar tą: užrašas skydelyje gali būti neteisingas, o dėžutėje – ir kitos grandinės laidų.', kodel: 'Dviejų polių indikatorių patikrini lizde su įtampa, tada matuoji L–N, L–PE ir N–PE, tada vėl patikrini lizde. Jei indikatorius sugestų per vidurį, jo „0 V“ būtų melas.', taisyti: 'Atlik visą eilę: lizdas → trys matavimai dėžutėje → vėl lizdas.' },
  atviri: { pav: 'Įtampa įjungta, kai liko atvirų laidų', kritine: true, pasekme: 'Atviri gnybtai ir laidai turi 230 V – juos gali paliesti kiekvienas, stovintis šalia.', kodel: 'Prieš įjungiant uždaroma viskas: dėžutės dangtelis, jungiklio rėmelis, šviestuvo gaubtas.', taisyti: 'Uždaryk visas tris vietas ir tik tada junk.' },
  beApsaugos: { pav: 'Šviestuvo korpusas be apsauginio laido', kritine: true, pasekme: 'Šviestuvas šviestų, bet jo metalinis korpusas nesaugomas: atsilaisvinus fazei, 230 V atsirastų ant korpuso ir lauktų žmogaus.', kodel: 'PE nukreipia tokią srovę į žemę ir priverčia relę atjungti iš karto, dar niekam nepalietus.', taisyti: 'Sujunk PE dėžutėje ir šviestuve, tada išmatuok varžą tarp korpuso ir PE.' },
  peSuDarbiniu: { pav: 'Apsauginis laidas PE sumaišytas su darbiniu', kritine: true, pasekme: 'Srovė teka per PE: išmuša nuotėkio relę, o be relės ant metalinių korpusų atsirastų įtampa.', kodel: 'Geltonai žalias laidas skirtas tik apsaugai. Relė lygina, kiek srovės išteka pro L ir grįžta pro N; kas teka per PE, jai atrodo nuotėkis.', taisyti: 'Geltonai žalią junk tik su geltonai žaliu ir su gnybtu ⏚.' },
  jungiklisNulyje: { pav: 'Jungiklis pertraukia nulį, o ne fazę', kritine: true, pasekme: 'Šviesa įsijungia ir išsijungia kaip visada, bet ir „išjungtos“ lempos kontaktuose lieka 230 V. Keičiant lemputę – smūgis.', kodel: 'Lempa gęsta pertraukus bet kurį laidą, tačiau saugi ji tik tada, kai pertraukta fazė L.', taisyti: 'Mėlynus laidus sujunk tarpusavyje, o į jungiklį vesk rudą L.' },
  fazeSuNuliu: { pav: 'Trumpasis jungimas tarp L ir N', kritine: true, pasekme: 'Iššoka automatas, jungiklio kontaktai apdega.', kodel: 'Fazė ir nulis susijungė be apkrovos. Srovę riboja tik laidų varža, todėl ji šokteli iki šimtų amperų, o automatas atjungia per dešimtadalį sekundės.', taisyti: 'Atjunk, užrakink, patikrink ir rask, kur mėlynas laidas susijungęs su rudu ar juodu.' },
  apeitasJungiklis: { pav: 'Jungiklis apeitas', pasekme: 'Lempa šviečia nuolat, klavišas nieko nekeičia.', kodel: 'Fazė į lempą patenka tiesiai, o turi eiti per jungiklį: L → jungiklis → lempa.', taisyti: 'Dėžutėje rudą tiekimo laidą junk su rudu į jungiklį, o juodą iš jungiklio – su rudu į šviestuvą.' },
  sumaisytaSpalva: { pav: 'Sukeisti jungiklio laidai', pasekme: 'Veiks, bet kitas meistras, pamatęs rudą laidą, klaidingai manys, kad įtampa ateina juo.', kodel: 'Susitarimas toks: rudas atneša nuolatinę fazę į gnybtą L, juodas parneša įjungtą fazę iš gnybto 1 (↗).', taisyti: 'Rudas – į L, juodas – į 1.' },
  sviestuveSukeista: { pav: 'Šviestuve sukeisti L ir N', pasekme: 'Šviečia, bet įjungus fazė atsiduria ant patrono sriegio – ją lengva paliesti sukant lemputę.', kodel: 'Gnybtas L sujungtas su giliai esančiu centriniu kontaktu, N – su sriegiu.', taisyti: 'Rudas – į L, mėlynas – į N.' },
  perTrumpai: { pav: 'Laido galas nuvalytas per trumpai', pasekme: 'Gnybtas spaudžia izoliaciją arba vos kliudo varį: laidas ištrūksta, kontaktas kaista.', kodel: 'Blogo kontakto varža kaista srovės kvadratu: 0,5 Ω sandūra esant 16 A – 128 W, daugiau nei įprastas lituoklis.', taisyti: 'Nuvalyk tiek, kiek rodo žyma ant gnybto.' },
  suJuosta: { pav: 'Laidai susukti ir apvynioti juosta', kritine: true, pasekme: 'Susukti laidai ilgainiui atsilaisvina, jungtis kaista, juosta lydosi – gali kilti gaisras.', kodel: 'Juosta tik izoliuoja, bet laidų nespaudžia. Gnybte varį visą laiką spaudžia spyruoklė, todėl kontaktas nesilpnėja.', taisyti: 'Juostą padėk. Laidus junk svirtiniais gnybtais.' },
  laisvasGalas: { pav: 'Paliktas neizoliuotas nenaudojamo laido galas', kritine: true, pasekme: 'Plikas laisvas galas dėžutėje gali paliesti gnybtą – ir kitame jo gale atsirastų 230 V.', kodel: 'Kabelyje į jungiklį keturios gyslos, o reikia dviejų. Likusių galų niekas nelaiko, todėl kiekvieną uždarai atskirame gnybte.', taisyti: 'Pilką užizoliuok abiejuose galuose, geltonai žalią – jungiklio dėžutėje.' },
  perIlgai: { pav: 'Laido galas nuvalytas per ilgai', kritine: true, pasekme: 'Iš gnybto kyšo plikas varis. Sulanksčius laidus dėžutėje jis paliečia gretimą.', kodel: 'Visas plikas varis turi būti gnybto viduje – tada nėra ką paliesti nei pirštui, nei kitam laidui.', taisyti: 'Trumpink galą iki gnybto žymos.' },
  nematuota: { pav: 'Įjungta neišmatavus', pasekme: 'Jei būtų klaida, ją parodytų ne prietaisas, o išmuštas automatas arba smūgis.', kodel: 'Be įtampos multimetru patikrini du dalykus: tarp L ir N nėra trumpojo jungimo, o korpusas sujungtas su PE.', taisyti: 'Prieš uždarydamas matuok L–N dėžutėje ir korpusą–PE šviestuve.' },
  nepatempta: { pav: 'Laidai nepatikrinti patempiant', pasekme: 'Laisvas laidas paaiškėja po mėnesio – mirgančia šviesa arba apdegusiu gnybtu.', kodel: 'Patempti trunka sekundę, o atidaryti užtaisytą dėžutę – pusdienį.', taisyti: 'Kiekvienoje vietoje patempk kiekvieną laidą.' },
  neuzverzta: { pav: 'Šviestuvo gnybtyno varžtai nepriveržti', pasekme: 'Šviesa mirga, laidas iškrenta.', kodel: 'Laidą laiko tik varžtas. Neprispaustas kontaktas kibirkščiuoja.', taisyti: 'Priveržk visus tris varžtus ir patempk laidus.' },
};

// ---------- Žingsniai ----------
const V = (d, t, t2, kiek) => ({ d, t, ...(t2 && { t2 }), ...(kiek !== undefined && { kiek }) });
// Kelias iki norimo veiksmo: jei vieta uždaryta ar laidas jau gnybte, pirma atidaryti ar ištraukti
const pasiek = (s, v) => {
  const zona = taikiniai[v.t][1];
  if (zona === 'dezute' && s.dangtis && v.d !== 'dangtis') return V('atsuktuvas', 'dezute');
  if (zona === 'jungiklis' && s.idetas && !['klavisas', 'remN'].includes(v.t) && v.d !== 'remelis') return s.remelis ? V('rankos', 'remN') : V('atsuktuvas', 'jungiklis');
  if (zona === 'sviestuvas' && s.gaubtas && v.t !== 'sviestuvas') return V('rankos', 'sviestuvas');
  if (v.t === 'lizdas' && !s.rele) return V('rankos', 'rele');
  if (v.t === 'lizdas' && !s.autB) return V('rankos', 'autB');
  if (v.d === 'zniples') {
    if (v.t === 'sviestuvas' && s.gaubtas) return V('rankos', 'sviestuvas');
    const w = v.t === 'dezute' ? s.jungtys.map(atjungiami).find((q) => q.length)?.[0] : v.t === 'jungiklis' ? s.jung.L || s.jung[1] : s.svies.L || s.svies.N || s.svies.PE;
    if (w) return V('rankos', w);
  }
  if (v.d === 'gnybtas') for (const w of [v.t, v.t2]) { const q = grupeSu(s, w); if (q && q.length > 1 && !TIEK.includes(w)) return V('rankos', w); }
  return v;
};
const gerasGalas = (s, k) => s.galai[k] >= SK.galasMin && s.galai[k] <= SK.galasMax;
// Įtampa prie darbo vietos leistina tik tada, kai viskas sutaisyta, patikrinta ir uždaryta. Vien tai, kad kas nors
// pakėlė automatą, saugos žingsnių neatstoja: kitaip užuomina vestų prie laidų su įtampa.
const viskasBaigta = (s) => ['valyti', 'dezute', 'jungiklis', 'sviestuvas', 'patempti', 'matuoti', 'uzdaryti'].every((k) => Z[k].atlikta(s));
const poDarbo = (s) => !!s.z.ijungta && viskasBaigta(s);
const Z = {
  atjungti: { id: 'atjungti', nr: [1], pav: 'Atjunk grandinę', zona: 'skydelis', ka: 'Rankomis nuleisk automato „Šviesa“ svirtelę.', kodel: 'Prie laidų dirbama tik be įtampos. Atjungi tą grandinę, prie kurios dirbsi, ir pasižiūri, kad svirtelė tikrai apačioje.', tikrinti: 'Svirtelė apačioje, langelis žalias.', atlikta: (s) => !s.automatas || poDarbo(s), kitas: () => V('rankos', 'autA') },
  uzrakinti: { id: 'uzrakinti', nr: [2], pav: 'Užrakink ir pakabink kortelę', zona: 'skydelis', ka: 'Uždėk ant automato fiksatorių su spynele.', kodel: 'Kad niekas neįjungtų, kol tavo rankos dėžutėje. Raktą pasilieki sau.', tikrinti: 'Svirtelės pakelti nebeįmanoma, kortelė matoma.', atlikta: (s) => s.uzraktas || poDarbo(s) || viskasBaigta(s), kitas: () => V('uzraktas', 'autA') },
  indPries: { id: 'indPries', nr: [3], pav: 'Patikrink patį indikatorių', zona: 'veikia', ka: 'Paliesk indikatoriumi lizdą, kuriame įtampa yra.', kodel: 'Sugedęs indikatorius visada rodo „0 V“. Pirma įsitikini, kad jis mato tikrą įtampą.', tikrinti: 'Rodo 230 V.', atlikta: (s) => s.patikra.pries || poDarbo(s) || viskasBaigta(s), kitas: () => V('indikatorius', 'lizdas') },
  nera: { id: 'nera', nr: [4], pav: 'Įsitikink, kad įtampos nėra', zona: 'dezute', ka: 'Dėžutėje išmatuok tris poras: L–N, L–PE ir N–PE.', kodel: 'Vieno matavimo neužtenka: jei nutrūkęs nulis, tarp L ir N rodytų 0 V, nors L turi pilną įtampą žemės atžvilgiu.', tikrinti: 'Visur 0 V.', atlikta: (s) => neraItampos(s) || poDarbo(s) || viskasBaigta(s), kitas: (s) => (!s.patikra.LN ? V('indikatorius', 'tL', 'tN') : !s.patikra.LPE ? V('indikatorius', 'tL', 'tPE') : V('indikatorius', 'tN', 'tPE')) },
  indPo: { id: 'indPo', nr: [5], pav: 'Dar kartą patikrink indikatorių', zona: 'veikia', ka: 'Vėl paliesk tą patį lizdą.', kodel: 'Jei indikatorius būtų sugedęs matuojant, trys nuliai būtų melas. Dabar žinai, kad jie tikri – ir tik dabar galima liesti laidus.', tikrinti: 'Vėl rodo 230 V.', atlikta: (s) => s.patikra.po || poDarbo(s) || viskasBaigta(s), kitas: () => V('indikatorius', 'lizdas') },
  valyti: { id: 'valyti', nr: [8], pav: 'Nuvalyk laidų galus', zona: 'dezute', ka: `Žnyplėmis nuvalyk po ${SK.galas} mm izoliacijos dėžutėje, prie jungiklio ir prie šviestuvo.`, kodel: 'Per trumpas galas neliečia kontakto, per ilgas palieka pliką varį. Žnyplės perpjauna tik izoliaciją – peiliu lengva įpjauti patį varį, ir laidas toje vietoje lūžta.', tikrinti: 'Įkišus į gnybtą vario iš lauko nesimato.', atlikta: (s) => ['dezute', 'jungiklis', 'sviestuvas'].every((k) => gerasGalas(s, k)), kitas: (s) => V('zniples', ['dezute', 'jungiklis', 'sviestuvas'].find((k) => !gerasGalas(s, k)), null, SK.galas) },
  dezute: { id: 'dezute', nr: [9, 10, 11, 12], pav: 'Sujunk laidus dėžutėje', zona: 'dezute', ka: 'Gnybtais sujunk: visus tris geltonai žalius (PE), abu mėlynus (N), tiekimo rudą (L) su rudu į jungiklį, juodą iš jungiklio su rudu į šviestuvą. Atsarginio pilko laido galą uždenk atskiru gnybtu.', kodel: 'Nulis ir apsauga eina tiesiai į šviestuvą. Fazė pirma nueina į jungiklį ir grįžta juodu laidu – todėl išjungus lempoje nelieka įtampos.', tikrinti: 'Keturios jungtys ir gnybtu uždengtas pilkas galas. Mėlyni tik su mėlynais, geltonai žali tik su geltonai žaliais.', atlikta: (s) => TEISINGOS.every((p) => s.jungtys.some((g) => g.length === p.length && p.every((w) => g.includes(w)))) && !!s.izol.jP,
    kitas: (s) => {
      for (const g of s.jungtys) if (g.length > 1) { const p = TEISINGOS.find((q) => q.includes(g.find((w) => TIEK.includes(w)) || g[0])), bl = atjungiami(g).find((w) => !(p || []).includes(w)); if (bl) return V('rankos', bl); }
      for (const p of TEISINGOS) { const g = s.jungtys.find((q) => p.some((w) => q.includes(w))) || [p[0]], t = p.find((w) => !g.includes(w)); if (t) return V('gnybtas', p.find((w) => g.includes(w)), t); }
      return V('gnybtas', 'jP', 'akle');
    } },
  jungiklis: { id: 'jungiklis', nr: [11, 12], pav: 'Prijunk jungiklį', zona: 'jungiklis', ka: 'Rudą kišk į gnybtą L, juodą – į gnybtą 1 (↗). Pilko ir geltonai žalio galus užizoliuok gnybtais.', kodel: 'L – kur ateina nuolatinė fazė, rodyklė – kur išeina įjungta. Vienodai prijungus visus jungiklius, bet kas supras jungimą nematuodamas.', tikrinti: 'Vario nesimato, laisvų plikų galų nėra.', atlikta: (s) => s.jung.L === 'jgL' && s.jung[1] === 'jg1' && s.izol.jgP && s.izol.jgPE,
    kitas: (s) => (s.jung.L === 'jg1' ? V('rankos', 'jg1') : s.jung[1] === 'jgL' ? V('rankos', 'jgL') : !s.jung.L ? V('rankos', 'jgL', 'jungL') : !s.jung[1] ? V('rankos', 'jg1', 'jung1') : V('gnybtas', !s.izol.jgP ? 'jgP' : 'jgPE')) },
  sviestuvas: { id: 'sviestuvas', nr: [13], pav: 'Prijunk šviestuvą', zona: 'sviestuvas', ka: 'Laidus kišk pagal ženklus: geltonai žalią į ⏚, mėlyną į N, rudą į L. Tada priveržk varžtus.', kodel: 'Šviestuvo korpusas metalinis, todėl apsauginis laidas būtinas. Jį jungi pirmą, o ardydamas atjungtum paskutinį.', tikrinti: 'Trys laidai, trys priveržti varžtai.', atlikta: (s) => ['L', 'N', 'PE'].every((k) => s.svies[k] === 'sv' + k) && s.sukta,
    kitas: (s) => { for (const k of ['PE', 'N', 'L']) if (s.svies[k] && s.svies[k] !== 'sv' + k) return V('rankos', s.svies[k]); for (const k of ['PE', 'N', 'L']) if (!s.svies[k]) return V('rankos', 'sv' + k, 'svg' + k); return V('atsuktuvas', 'svVarztai'); } },
  patempti: { id: 'patempti', nr: [], pav: 'Patempk kiekvieną laidą', zona: 'dezute', ka: 'Rankomis patempk laidus dėžutėje, jungiklyje ir šviestuve.', kodel: 'Blogai įkištas laidas ištrūksta dabar, o ne po metų už tinko.', tikrinti: 'Nė vienas nejuda.', atlikta: (s) => s.patempta.dezute && s.patempta.jungiklis && s.patempta.sviestuvas, kitas: (s) => V('rankos', !s.patempta.dezute ? 'patD' : !s.patempta.jungiklis ? 'patJ' : 'patS') },
  matuoti: { id: 'matuoti', nr: [15], pav: 'Išmatuok prieš įjungdamas', zona: 'dezute', ka: 'Multimetru patikrink varžą tarp L ir N dėžutėje, tada tarp šviestuvo korpuso ir PE. Izoliacijos varžą tikrame darbe matuoja elektrikas.', kodel: 'Trumpąjį jungimą ir nutrūkusią apsaugą geriau rasti prietaisu be įtampos nei įjungus.', tikrinti: 'L–N – ne arti nulio; korpusas–PE – mažiau nei 1 Ω.', atlikta: matuota, kitas: (s) => (!s.matuota.LN ? V('multimetras', 'tL', 'tN') : V('multimetras', 'korpusas')) },
  uzdaryti: { id: 'uzdaryti', nr: [14], pav: 'Uždaryk viską', zona: 'jungiklis', ka: 'Uždėk dėžutės dangtelį, įsuk jungiklį, uždėk rėmelį ir šviestuvo gaubtą.', kodel: 'Įjungus įtampą, nė vieno laido ar gnybto neturi būti galima paliesti.', tikrinti: 'Niekur nesimato nei laidų, nei gnybtų.', atlikta: visiUzdaryta, kitas: (s) => (!s.dangtis ? V('dangtis', 'dezute') : !s.idetas ? V('atsuktuvas', 'jungiklis') : !s.remelis ? V('remelis', 'jungiklis') : V('gaubtas', 'sviestuvas')) },
  ijungti: { id: 'ijungti', nr: [16], pav: 'Nuimk spynelę ir įjunk', zona: 'skydelis', ka: 'Nuimk spynelę ir pakelk automato svirtelę.', kodel: 'Spynelę nuima tas, kas ją uždėjo, – tik jis žino, kad darbas baigtas.', tikrinti: 'Automatas nebeiššoka.', atlikta: poDarbo, kitas: (s) => (s.uzraktas ? V('rankos', 'uzr') : !s.rele ? V('rankos', 'rele') : V('rankos', 'autA')) },
  bandyti: { id: 'bandyti', nr: [16], pav: 'Išbandyk', zona: 'jungiklis', ka: 'Įjunk ir išjunk šviesą, tada paspausk nuotėkio relės mygtuką T ir vėl ją įjunk.', kodel: 'Šviečianti lempa dar neįrodo saugumo. Mygtukas T parodo, ar veikia apsauga, kuri saugo žmogų.', tikrinti: 'Šviečia, gęsta, relė nuo T atjungia ir vėl įsijungia.', atlikta: (s) => s.bandyta.sviecia && s.bandyta.gesta && s.bandyta.T && s.bandyta.atstatyta && s.automatas && s.rele,
    kitas: (s) => (!s.automatas ? V('rankos', s.uzraktas ? 'uzr' : 'autA') : !s.rele ? V('rankos', 'rele') : !s.bandyta.sviecia || !s.bandyta.gesta ? V('rankos', 'klavisas') : V('rankos', 'releT')) },
};
for (const z of Object.values(Z)) { const k = z.kitas; z.kitas = (s) => pasiek(s, k(s)); }
export const zingsniai = Object.values(Z);

// ---------- Gedimai ----------
const atidaryti = (ka) => ({ id: 'atidaryti', pav: 'Atidaryk ir apžiūrėk', zona: 'dezute', ka: 'Atidaryk įtariamas vietas.', kodel: 'Dėžutę atidarai, kad galėtum išmatuoti, ar tikrai nėra įtampos.', tikrinti: 'Matai laidus ir gnybtus.', atlikta: (s) => poDarbo(s) || s.patikra.po || matuota(s) || ka.every((k) => !s[k]),
  kitas: (s) => (ka.includes('dangtis') && s.dangtis ? V('atsuktuvas', 'dezute') : ka.includes('gaubtas') && s.gaubtas ? V('rankos', 'sviestuvas') : V('rankos', 'remN')) });
const taisymas = (ka) => [Z.atjungti, Z.uzrakinti, Z.indPries, atidaryti(ka), Z.nera, Z.indPo, Z.valyti, Z.dezute, Z.jungiklis, Z.sviestuvas, Z.patempti, Z.matuoti, Z.uzdaryti, Z.ijungti, Z.bandyti];
const g = (id, pozymis, priezastis, taisyti, keisti, ka = ['dangtis'], kur = 'dezute') => ({ id, pozymis, priezastis, taisymas: taisyti, kur, zingsniai: taisymas(ka),
  paruosti: (s) => { s.matuota = {}; s.bandyta = {}; s.patikra = {}; s.z = { palikta: true }; s.on = false; s.uzraktas = false; s.rele = true; s.automatas = true; s.patempta = { dezute: kur !== 'dezute', jungiklis: true, sviestuvas: kur !== 'sviestuvas' }; keisti(s); return s; } });
export const gedimai = [
  g('nutrukesNulis', 'Klavišas įjungtas, automatas ir relė įjungti, bet šviestuvas nešviečia.', 'Dėžutėje mėlynas laidas į šviestuvą ištrūkęs iš gnybto – srovė neturi kur grįžti.', 'Mėlyną į šviestuvą vėl sujungti su tiekimo N ir patempti.', (s) => { s.on = true; s.jungtys = [['tL', 'jL'], ['tN'], ['tPE', 'sPE', 'jPE'], ['j1', 'sL']]; }),
  g('trumpasis', 'Vos paspaudus klavišą, iššoka automatas „Šviesa“.', 'Juodas laidas iš jungiklio dėžutėje sujungtas su nuliais, todėl įjungus fazė eina tiesiai į N.', 'Juodą atjungti nuo mėlynų ir sujungti su rudu į šviestuvą.', (s) => { s.automatas = false; s.jungtys = [['tL', 'jL'], ['tPE', 'sPE', 'jPE'], ['tN', 'sN', 'j1']]; }),
  g('nuotekis', 'Įjungus šviesą, iššoka nuotėkio relė, o automatas lieka įjungtas.', 'Šviestuve sukeisti mėlynas ir geltonai žalias laidai: srovė grįžta per PE, ir relė tai mato kaip nuotėkį.', 'Šviestuve mėlyną perkelti į N, geltonai žalią – į ⏚.', (s) => { s.rele = false; s.svies = { L: 'svL', N: 'svPE', PE: 'svN' }; }, ['dangtis', 'gaubtas'], 'sviestuvas'),
  g('jungiklisNulyje', 'Šviesa įsijungia ir išsijungia normaliai, bet keičiant lemputę indikatorius rodo 230 V, nors klavišas išjungtas.', 'Jungiklis pertraukia nulį: į jį nuvestas mėlynas, o fazė eina tiesiai į lempą.', 'Mėlynus sujungti tarpusavyje, o į jungiklį vesti rudą L.', (s) => { s.jungtys = [['tPE', 'sPE', 'jPE'], ['tL', 'sL'], ['tN', 'jL'], ['j1', 'sN']]; }),
  g('visadaSviecia', 'Šviesa dega nuolat, klavišas nieko nekeičia.', 'Fazė dėžutėje nuvesta tiesiai į šviestuvą, aplenkiant jungiklį.', 'Rudą į šviestuvą perkelti iš tiekimo L gnybto prie juodo laido iš jungiklio.', (s) => { s.jungtys = [['tN', 'sN'], ['tPE', 'sPE', 'jPE'], ['tL', 'jL', 'sL']]; }),
  g('beApsaugos', 'Šviesa veikia, bet tikrinant multimetras tarp šviestuvo korpuso ir PE rodo „OL“ – ryšio nėra.', 'Dėžutėje atsilaisvinęs geltonai žalias laidas į šviestuvą.', 'Geltonai žalią sujungti su tiekimo PE ir vėl išmatuoti.', (s) => { s.jungtys = [['tL', 'jL'], ['tN', 'sN'], ['tPE', 'jPE'], ['j1', 'sL']]; }),
];
export default { kodas: 'E1', pradine, daiktai, taikiniai, zonos, galimi, kodelNe, antri, parametras, veiksmazodis, atlikti, bukle, ispejimai, klaidos, zingsniai, gedimai, tinklas };
