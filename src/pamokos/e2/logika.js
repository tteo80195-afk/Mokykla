// E2 – kištukinis lizdas ir jo grandinė. Gryna logika. Sroves ir įtampas skaičiuoja src/fizika/elektra.js.
import * as F from '../../fizika/elektra.js';

export const SK = { galas: 11, galasMin: 10, galasMax: 12, In: 16, Idn: 0.03, S: 2.5, tiek: 14, toliau: 4, galia: 2000, izolRiba: 0.5, dujos: 0.5, dusas: 0.6 };
const kl = (o) => structuredClone(o), sk = (x, n = 1) => x.toFixed(n).replace('.', ',');
export const LAIDAI = {
  tL: ['Ateinantis L – rudas', 'L'], tN: ['Ateinantis N – mėlynas', 'N'], tPE: ['Ateinantis PE – geltonai žalias', 'PE'],
  oL: ['Išeinantis L – rudas', 'L'], oN: ['Išeinantis N – mėlynas', 'N'], oPE: ['Išeinantis PE – geltonai žalias', 'PE'],
  pL: ['Trumpas laidas į lizdą – rudas', 'L'], pN: ['Trumpas laidas į lizdą – mėlynas', 'N'], pPE: ['Trumpas laidas į lizdą – geltonai žalias', 'PE'],
};
const TIEK = ['tL', 'tN', 'tPE'], P = ['L', 'N', 'PE'], sp = (w) => LAIDAI[w][1];
const TEISINGOS = P.map((k) => ['t' + k, 'o' + k, 'p' + k]);
const AUT = { S: 'Rūsys', A: 'Šviesa', B: 'Lizdai', C: 'Virtuvė' };
// Trys galimos vietos: atstumai metrais nuo grindų, dujų vamzdžio ir dušo krašto
export const VIETOS = { a: { grind: 0.3, dujos: 0.2, dusas: 2.4 }, b: { grind: 0.3, dujos: 1.3, dusas: 1.3 }, c: { grind: 0.3, dujos: 2.2, dusas: 0.4 } };

export const pradine = () => ({
  grand: null, autS: true, autA: true, autB: true, autC: true, rele: true, uzraktas: null,
  matav: {}, vieta: null, patikra: {}, kab: null, apv: false, peIlgesne: null, galai: 0,
  jungtys: [['tL'], ['tN'], ['tPE']], liz: { L: null, N: null, PE: null }, tilt: false, sukta: false, patempta: false,
  mech: 'naujas', pazeista: false, sudeta: null, idetas: false, lygu: false, prisukta: false, remelis: false,
  elek: false, itampa: false, bandyta: {}, z: {},
});
const grupeSu = (s, w) => s.jungtys.find((g) => g.includes(w));
const atjungiami = (g) => (g.length < 2 ? [] : g.filter((w) => !TIEK.includes(w) || g.filter((x) => TIEK.includes(x)).length > 1));
const neraItampos = (s) => s.patikra.LN && s.patikra.LPE && s.patikra.NPE;
const saugu = (s) => !s.autB && s.uzraktas === 'B' && s.patikra.pries && neraItampos(s) && s.patikra.po;
const baigtaDirbti = (s) => s.remelis && s.elek;
const lizLaidai = (s) => P.filter((k) => s.liz[k]);
const jungiama = (s) => s.jungtys.some((g) => g.length > 1);

// ---------- Grandinės skaičiavimas ----------
export function tinklas(s, { ijungta = s.autB && s.rele, matuoti = null, prietaisas = false } = {}) {
  const el = [], R = (a, b, r) => el.push({ a, b, r }), laid = (l) => F.laidoVarza(l, SK.S), kont = s.sukta ? 0.004 : 0.5;
  if (ijungta) { el.push({ a: 'L0', b: 'PE', u: F.U_TINKLO, r: 0.35 }); R('L0', 'tL', 0.01 + laid(SK.tiek)); }
  if (ijungta || s.rele) { R('N0', 'PE', 0.25); R('N0', 'tN', laid(SK.tiek)); } // automatas atjungia tik L
  R('PE', 'tPE', laid(SK.tiek));
  s.jungtys.forEach((g, i) => g.forEach((w) => R(w, 'G' + i, 0.004)));
  if (s.galai) for (const k of P) { R('p' + k, 'g' + k, 0.002); R('o' + k, 'kitas' + k, laid(SK.toliau)); }
  for (const k of P) if (s.liz[k]) R(s.liz[k], 'K' + k, kont);
  if (s.tilt) R('KN', 'KPE', 0.01);
  if (s.idetas && s.pazeista) R('KL', 'KPE', 0.02); // prispausta fazės izoliacija prie metalinio rėmo
  if (prietaisas) R('KL', 'KN', F.U_TINKLO ** 2 / SK.galia);
  if (matuoti) el.push({ a: matuoti[0], b: matuoti[1], u: 1, r: 0.001 });
  const { v, sroves } = F.spresti(el, 'PE'), I = (a, b) => { const i = el.findIndex((e) => e.a === a && e.b === b); return i < 0 ? 0 : sroves[i]; };
  if (matuoti) { const i = Math.abs(sroves[sroves.length - 1]); return { omai: i < 1e-7 ? Infinity : 1 / i - 0.001 }; }
  const iL = I('L0', 'tL'), iN = -I('N0', 'tN');
  return { v, iL, iN, skirtumas: iL - iN, aut: F.automatas(Math.abs(iL), SK.In), rel: F.nuotekioRele(iL - iN, SK.Idn) };
}
const varza = (s, a, b) => tinklas(s, { ijungta: false, matuoti: [a, b] }).omai;

// ---------- Paslėptos klaidos ----------
export function bukle(s) {
  const k = new Set();
  if (s.galai && s.galai < SK.galasMin) k.add('perTrumpai'); if (s.galai > SK.galasMax) k.add('perIlgai');
  if (s.peIlgesne === false) k.add('peTrumpa');
  const mis = (a) => { const q = new Set(a); if (q.has('L') && q.has('PE')) k.add('peFaze'); if (q.has('N') && q.has('PE')) k.add('tiltelis'); if (q.has('L') && q.has('N')) k.add('trumpasis'); };
  for (const g of s.jungtys) mis(g.map(sp));
  const l = Object.fromEntries(P.map((q) => [q, s.liz[q] && (s.liz[q] === 'oPE' ? 'PE' : s.liz[q].slice(1))]));
  if ((l.PE === 'L') || l.L === 'PE') k.add('peFaze'); else if ((l.PE === 'N') || l.N === 'PE') k.add('tiltelis'); else if (l.L === 'N' || l.N === 'L') k.add('sukeista');
  if (s.tilt) k.add('tiltelis'); if (s.liz.PE === 'oPE') k.add('pePerLizda');
  if (s.sudeta === 'prispausta' || s.pazeista) k.add('prispausta');
  if (s.idetas && !s.sukta) k.add('neuzverzta');
  if (s.remelis && !k.has('peFaze') && !k.has('tiltelis') && (varza(s, 'KPE', 'PE') > 5 || varza(s, 'kitasPE', 'PE') > 5)) k.add('bePE');
  return [...k];
}
export const ispejimai = [];

// ---------- Daiktai ir taikiniai ----------
export const daiktai = [
  { id: 'rankos', pav: 'Rankos', apie: 'jungti, spausti, patempti' },
  { id: 'uzraktas', pav: 'Spynelė su kortele', apie: 'užrakinti automatą' },
  { id: 'indikatorius', pav: 'Dviejų polių indikatorius', apie: 'patikrinti, ar yra įtampa' },
  { id: 'rulete', pav: 'Ruletė', apie: 'atstumams' },
  { id: 'peilis', pav: 'Apvalkalo peilis', apie: 'kabelio apvalkalui nuimti' },
  { id: 'zniples', pav: 'Izoliacijos žnyplės', apie: 'laidų galams nuvalyti' },
  { id: 'atsuktuvas', pav: 'Izoliuotas atsuktuvas', apie: 'varžtams' },
  { id: 'gulsciukas', pav: 'Gulsčiukas', apie: '' },
  { id: 'elektrikas', pav: 'Atestuotas elektrikas', apie: 'matuoja jis, ne tu' },
  { id: 'kabelis', pav: 'Kabelis į kitą lizdą', apie: '', detale: true },
  { id: 'gnybtas', pav: 'Svirtiniai gnybtai', apie: 'laidams sujungti', detale: true },
  { id: 'laidelis', pav: 'Trumpas laidelis', apie: '', detale: true },
  { id: 'lizdas', pav: 'Naujas lizdo mechanizmas', apie: '', detale: true },
  { id: 'remelis', pav: 'Lizdo rėmelis', apie: '', detale: true },
];
export const taikiniai = {
  zymos: ['Skydelio užrašai', 'skydelis'], autS: ['Automatas „Rūsys“ B16', 'skydelis'], autA: ['Automatas „Šviesa“ B10', 'skydelis'], autB: ['Automatas „Lizdai“ B16', 'skydelis'], autC: ['Automatas „Virtuvė“ B16', 'skydelis'],
  rele: ['Nuotėkio relės svirtelė', 'skydelis'], releT: ['Nuotėkio relės mygtukas T', 'skydelis'], uzr: ['Spynelė', 'skydelis'], veikia: ['Veikiantis lizdas (kita grandinė)', 'veikia'],
  va: ['Dėžutė prie dujų vamzdžio', 'visas'], vb: ['Vidurinė dėžutė', 'visas'], vc: ['Dėžutė prie dušo', 'visas'],
  ...Object.fromEntries(Object.entries(LAIDAI).map(([k, v]) => [k, [v[0], 'dezute']])), dezute: ['Lizdo dėžutė', 'dezute'],
  gL: ['Laisvas galas – rudas', 'lizdas'], gN: ['Laisvas galas – mėlynas', 'lizdas'], gPE: ['Laisvas galas – geltonai žalias', 'lizdas'],
  lL: ['Lizdo gnybtas L', 'lizdas'], lN: ['Lizdo gnybtas N', 'lizdas'], lPE: ['Lizdo gnybtas ⏚ (PE)', 'lizdas'], varztai: ['Lizdo gnybtų varžtai', 'lizdas'], patL: ['Patempti lizdo laidus', 'lizdas'], tilt: ['Laidelis tarp N ir ⏚', 'lizdas'],
  mech: ['Lizdo mechanizmas', 'lizdas'], priekis: ['Lizdas', 'lizdas'], remN: ['Nuimti rėmelį', 'lizdas'],
};
export const zonos = { skydelis: 'Skydelis', veikia: 'Veikiantis lizdas', dezute: 'Dėžutė', lizdas: 'Naujas lizdas' };
const lizGalas = (w) => 'p' + w.slice(1);

export function galimi(s, d) {
  const t = [], atv = s.vieta && !s.idetas;
  if (d === 'rankos') {
    if (!s.grand) t.push('zymos'); t.push('autS', 'autA', 'autB', 'autC', 'rele', 'releT'); if (s.uzraktas) t.push('uzr'); if (!s.vieta) t.push('va', 'vb', 'vc');
    if (atv) { for (const g of s.jungtys) if (g.length > 1) t.push(...atjungiami(g)); if (s.galai) { t.push('gL', 'gN', 'gPE'); if (!(grupeSu(s, 'oPE')?.length > 1)) t.push('oPE'); } if (lizLaidai(s).length) t.push('patL', 'mech'); if (s.tilt) t.push('tilt'); }
    if (s.remelis) t.push('remN');
  }
  if (d === 'uzraktas' && !s.uzraktas) t.push('autS', 'autA', 'autB', 'autC');
  if (d === 'indikatorius') { t.push('veikia'); if (atv) t.push(...TIEK); if (s.remelis) t.push('priekis'); }
  if (d === 'rulete' && !s.vieta) t.push('va', 'vb', 'vc');
  if (d === 'kabelis' && atv && !s.kab) t.push('dezute');
  if (d === 'peilis' && atv && s.kab && !s.apv) t.push('dezute');
  if (d === 'zniples' && atv && s.apv) { t.push('dezute'); if (s.pazeista && !Object.values(s.liz).includes('pL')) t.push('gL'); }
  if (d === 'gnybtas' && atv && s.galai) t.push(...Object.keys(LAIDAI).filter((w) => s.liz.PE !== w));
  if (d === 'laidelis' && atv && !s.tilt) t.push('lPE');
  if (d === 'atsuktuvas') { if (atv && lizLaidai(s).length) t.push('varztai'); if (s.idetas && !s.remelis) t.push('mech'); }
  if (d === 'gulsciukas' && s.idetas && !s.remelis) t.push('mech');
  if (d === 'remelis' && s.idetas && !s.remelis) t.push('mech');
  if (d === 'lizdas' && atv && !lizLaidai(s).length) t.push('mech');
  if (d === 'elektrikas' && s.remelis) t.push('priekis');
  return [...new Set(t)];
}
// Kodėl daiktas (tame vaizde) dabar netinka: ko trūksta, o ne vien „netinka“
export function kodelNe(s, d, zona) {
  if (d === 'uzraktas') return s.uzraktas ? 'Spynelė jau uždėta.' : null;
  if (['rankos', 'indikatorius'].includes(d) && ['visas', 'skydelis', 'veikia'].includes(zona)) return null;
  const saugu = s.uzraktas ? '' : 'Pirma atjunk ir užrakink automatą. '; // prie laidų nesiunčiama, kol neužrakinta
  if (!s.vieta) return `Dėžutė dar uždaryta. ${saugu}Dangtelį nuimsi rankomis ten, kur bus lizdas.`;
  if (d === 'rulete') return 'Lizdo vieta jau pasirinkta.';
  if (d === 'rankos') return s.idetas && !s.remelis ? 'Mechanizmas jau dėžutėje: jį prisuka ir ištraukia atsuktuvas.' : null;
  if (d === 'elektrikas') return 'Elektrikas matuoja uždarytą lizdą: pirma įstatyk ir prisuk mechanizmą, uždėk rėmelį.';
  if (s.remelis) return d === 'remelis' ? 'Rėmelis jau uždėtas.' : `Lizdas uždarytas. ${saugu}Kad prieitum prie laidų, rankomis nuimk rėmelį, tada atsuktuvu ištrauk mechanizmą.`;
  if (d === 'gulsciukas' || d === 'remelis') return 'Mechanizmas dar neįstatytas į dėžutę.';
  if (s.idetas) return `Mechanizmas jau dėžutėje. ${saugu}Kad prieitum prie laidų, ištrauk jį atsuktuvu.`;
  if (d === 'kabelis') return s.kab ? 'Kabelis jau įtrauktas.' : null;
  if (d === 'peilis') return s.apv ? 'Apvalkalas jau nuimtas.' : 'Pirma įtrauk į dėžutę kabelį į kitą lizdą.';
  if (d === 'zniples') return s.apv ? (s.pazeista && zona === 'lizdas' ? 'Rudas laidas dar įkištas į lizdą. Pirma ištrauk jį rankomis, tada nukirpk pažeistą galą.' : null) : 'Ant laidų dar apvalkalas: pirma jį nuimk peiliu.';
  if (d === 'gnybtas') return 'Laidų galai dar neparuošti: nuimk apvalkalą ir nuvalyk izoliaciją.';
  if (d === 'atsuktuvas') return 'Lizdo gnybtuose dar nėra laidų, veržti nėra ko.';
  if (d === 'lizdas') return 'Prie lizdo jau prijungti laidai. Pirma juos ištrauk.';
  return null;
}
export function antri(s, d, t) {
  if (d === 'gnybtas') return Object.keys(LAIDAI).filter((w) => w !== t && s.liz.PE !== w && !grupeSu(s, t)?.includes(w));
  if (d === 'indikatorius' && TIEK.includes(t)) return TIEK.filter((w) => w !== t);
  const laisvi = P.filter((k) => !s.liz[k]).map((k) => 'l' + k);
  if (d === 'rankos' && ['gL', 'gN', 'gPE'].includes(t) && !Object.values(s.liz).includes(lizGalas(t))) return laisvi;
  if (d === 'rankos' && t === 'oPE' && s.liz.PE !== 'oPE' && !(grupeSu(s, 'oPE')?.length > 1)) return laisvi.filter((x) => x === 'lPE');
  return null;
}
const pas = (pav, variantai, apie) => ({ tipas: 'pasirinkimas', pav, variantai: variantai.map(([v, p, a = '']) => ({ v, pav: p, apie: a })), apie });
export function parametras(s, v) {
  if (v.t === 'zymos') return pas('Iš kurios grandinės maitinsi lizdą?', [['S', '„Rūsys“', 'automatas B16, prieš nuotėkio relę'], ['A', '„Šviesa“', 'automatas B10, po 30 mA rele'], ['B', '„Lizdai“', 'automatas B16, po 30 mA rele']]);
  if (v.d === 'kabelis') return pas('Kuris kabelis tinka iki kito lizdo?', [['075', '3 × 0,75 mm²', 'lankstus, trys gyslos'], ['2x', '2 × 2,5 mm²', 'varinis, ruda ir mėlyna'], ['3x', '3 × 2,5 mm²', 'varinis, ruda, mėlyna, geltonai žalia']]);
  if (v.d === 'peilis') return pas('Kaip nukirpsi gyslas nuėmęs apvalkalą?', [['lygios', 'Visas vienodo ilgio', ''], ['pe', 'Geltonai žalią paliksi ilgesnę', '']]);
  if (v.d === 'zniples' && v.t !== 'gL') return { tipas: 'slankiklis', pav: 'Kiek izoliacijos nuvalyti', min: 4, max: 20, zingsnis: 1, pradzia: 4, vnt: 'mm', apie: 'Šio lizdo mechanizmo šone pažymėta 11 mm. Kito gamintojo ilgis gali skirtis.', mygtukas: 'Nuvalyti' };
  if (v.d === 'atsuktuvas' && v.t === 'mech' && !s.prisukta) return pas('Ką darysi su mechanizmu?', [['prisukti', 'Prisuksiu', ''], ['traukti', 'Ištrauksiu iš dėžutės', '']]);
  if (v.d === 'rankos' && v.t === 'mech') return pas('Kaip sudėsi gyslas į dėžutę?', [['prispausta', 'Įstumsiu mechanizmu, kaip telpa', ''], ['lankais', 'Sulenksiu lankais dėžutės gale', 'tada įstatysiu mechanizmą']]);
  return null;
}

// ---------- Veiksmai ----------
export function atlikti(sena, v) {
  const s = kl(sena), iv = [], { d, t, t2, kiek } = v;
  const ne = (tekstas) => ({ s: sena, ivykiai: [{ tipas: 'negalima', tekstas }] }), info = (tekstas) => iv.push({ tipas: 'info', tekstas }), klaida = (id, kita = {}) => iv.push({ tipas: 'klaida', id, ...kita }), ok = () => ({ s, ivykiai: iv });
  const rodmuo = (prietaisas, tekstas, taskai) => iv.push({ tipas: 'rodmuo', prietaisas, tekstas, taskai });
  const sargas = (tik) => { // ar saugu dirbti prie laidų
    let id = null; if (s.autB) id = 'neatjungta'; else if (s.uzraktas !== 'B') id = 'neuzrakinta'; else if (!tik && !(s.patikra.pries && neraItampos(s) && s.patikra.po)) id = 'nepatikrinta';
    if (!id) return false; const u = tinklas(s).v.tL || 0, k = F.srovePerKuna(u);
    klaida(id, id === 'neatjungta' && k.pavojinga ? { rodmuo: `Laidas turi ${Math.round(u)} V. Per kūną (apie 1000 Ω) tekėtų ${Math.round(k.mA)} mA: ${k.poveikis}.`, efektas: 'smugis' } : {}); return true;
  };
  const keista = () => { s.elek = false; s.itampa = false; s.bandyta = {}; s.z = {}; };
  const isirutula = () => { s.patempta = false; keista(); };

  if (d === 'rankos') {
    if (t === 'zymos') {
      if (kiek === 'S') { klaida('beReles'); return ok(); } if (kiek === 'A') return ne('Šviesos grandinė lizdams netinka: jos automatas B10, prijungus galingesnį prietaisą jis išjungtų ir šviesą. Rinkis lizdų grandinę.');
      s.grand = 'B'; info('Grandinė „Lizdai“: automatas B16 saugo kabelį, 30 mA nuotėkio relė – žmogų.'); return ok();
    }
    if (t.startsWith('aut')) {
      const k = t[3]; if (s[t]) { s[t] = false; info(`Automatas „${AUT[k]}“ išjungtas.${k === 'B' ? (s.grand ? '' : ' Skydelio užrašuose dar pasirink, iš kurios grandinės maitinsi lizdą.') : k === 'C' ? ' Virtuvės lizde tikrinsi indikatorių, todėl ten įtampos dar reikės.' : ' Palygink jo užrašą su grandine, prie kurios dirbsi.'}`); return ok(); }
      if (s.uzraktas === k) return ne('Automatas užrakintas – svirtelės pakelti negalima. Pirma nuimk spynelę.');
      if (k === 'B') return ijungti(); s[t] = true; info(`Automatas „${AUT[k]}“ įjungtas.`); return ok();
    }
    if (t === 'rele') { s.rele = !s.rele; if (s.rele && s.bandyta.T) s.bandyta.atstatyta = true; info(s.rele ? 'Nuotėkio relė įjungta.' : 'Nuotėkio relė išjungta. Rūsio grandinės ji neatjungia, o įjungti ją gali bet kas – todėl rakink automatą.'); if (s.rele && s.autB) return paleisti(); return ok(); }
    if (t === 'releT') { if (!s.rele) return ne('Relė išjungta. Pirma pakelk jos svirtelę.'); s.rele = false; if (s.z.ijungta) s.bandyta.T = true; iv.push({ tipas: 'pasekme', efektas: 'rele', tekstas: 'Mygtukas T sukūrė tyčinį nuotėkį ir relė atjungė. Taip ir turi būti – apsauga veikia.' }); return ok(); }
    if (t === 'uzr') { s.uzraktas = null; const buvo = s.patikra.pries || s.patikra.LN; s.patikra = {}; info(`Spynelė nuimta.${buvo ? ' Jei dar dirbsi prie laidų, užrakink ir įtampos nebuvimą tikrink iš naujo.' : ''}`); return ok(); }
    if (/^v[abc]$/.test(t)) {
      const q = VIETOS[t[1]]; if (q.dujos < SK.dujos) { klaida('prieDuju', { rodmuo: `Iki dujų vamzdžio ${sk(q.dujos)} m, o turi būti bent ${sk(SK.dujos)} m.` }); return ok(); }
      if (t === 'vc') { klaida('vonia', { rodmuo: `Iki dušo krašto tik ${sk(q.dusas)} m, o 2 zona tęsiasi ${sk(SK.dusas)} m.` }); return ok(); }
      if (sargas(true)) return ok(); s.vieta = 'b'; info('Laikinas dangtelis nuimtas. Dėžutėje trys ateinančio kabelio laidai, jų galai uždaryti gnybtais. Dar neliesk: nepatikrinta, ar nėra įtampos.'); return ok();
    }
    if (t === 'patL') {
      if (sargas()) return ok(); if (!s.sukta) { const k = lizLaidai(s)[0]; s.liz[k] = null; isirutula(); info('Laidas ištrūko: gnybto varžtas dar nepriveržtas. Gerai, kad patikrinai dabar. Įkišk laidą atgal ir priveržk varžtus.'); return ok(); }
      if (s.galai < SK.galasMin) { const k = lizLaidai(s)[0]; s.liz[k] = null; s.sukta = false; isirutula(); klaida('perTrumpai', { rodmuo: 'Patempei – ir laidas ištrūko iš gnybto.' }); return ok(); }
      s.patempta = true; info('Visi laidai laikosi.'); return ok();
    }
    if (t === 'tilt') { if (sargas()) return ok(); s.tilt = false; keista(); info('Laidelis tarp N ir ⏚ išimtas.'); return ok(); }
    if (t === 'remN') { if (sargas(true)) return ok(); s.remelis = false; keista(); info('Rėmelis nuimtas.'); return ok(); }
    if (t === 'mech') {
      if (sargas()) return ok(); if (!s.liz.L || !s.liz.N) return ne('Prie lizdo dar neprijungti L ir N laidai.');
      s.idetas = true; s.sudeta = kiek; if (kiek === 'prispausta') s.pazeista = true; s.lygu = s.prisukta = false; keista(); info(kiek === 'lankais' && !s.patempta && !s.z.palikta ? 'Gyslos sulenktos lankais, mechanizmas įstatytas. Bet laidų nepatempei, todėl nežinai, ar gnybtai juos laiko. Mechanizmą dar gali ištraukti.' : kiek === 'lankais' ? 'Gyslos sulenktos lankais, mechanizmas įstatytas. Dabar jį išlygink gulsčiuku ir prisuk.' : 'Mechanizmas įstumtas, bet ėjo sunkiai.'); return ok();
    }
    if (['gL', 'gN', 'gPE'].includes(t) || (t === 'oPE' && (t2 || s.liz.PE === 'oPE'))) {
      const w = t === 'oPE' ? 'oPE' : lizGalas(t), kur = P.find((k) => s.liz[k] === w); if (sargas()) return ok();
      if (kur) { s.liz[kur] = null; s.sukta = false; isirutula(); info('Atlaisvinai gnybtų varžtus ir ištraukei laidą.'); return ok(); }
      if (!t2) return ne('Pasirink lizdo gnybtą.'); const k = t2.slice(1); if (s.liz[k]) return ne('Šiame gnybte laidas jau yra.');
      if (k !== 'PE' && !s.liz.PE && !s.z.palikta) return ne('Pirmas jungiamas geltonai žalias laidas – prie gnybto ⏚. Taip apsauga atsiranda anksčiau už visa kita.');
      s.liz[k] = w; s.sukta = false; isirutula(); info(`${{ oL: 'Rudas', pL: 'Rudas', oN: 'Mėlynas', pN: 'Mėlynas' }[w] || 'Geltonai žalias'} laidas įkištas į lizdo gnybtą ${k === 'PE' ? '⏚' : k}. Varžtas dar nepriveržtas.`); return ok();
    }
    if (LAIDAI[t]) { if (sargas()) return ok(); if (!(grupeSu(s, t)?.length > 1)) return ne('Šis laidas niekur neprijungtas.'); s.jungtys = s.jungtys.map((g) => g.filter((w) => w !== t)).filter((g) => g.length > 1 || TIEK.includes(g[0])); if (TIEK.includes(t)) s.jungtys.push([t]); isirutula(); info('Svirtelė pakelta, laidas ištrauktas.'); return ok(); }
  }
  if (d === 'uzraktas') { if (s[t]) return ne('Spynelė uždedama tik ant nuleistos (išjungtos) svirtelės. Pirma išjunk automatą.'); s.uzraktas = t[3]; info(`Automatas „${AUT[t[3]]}“ užrakintas, ant jo – kortelė.${t === 'autB' ? '' : ' Prieš dirbdamas palygink užrašą: ar tikrai prie šios grandinės dirbsi?'}`); return ok(); }
  if (d === 'rulete') { const q = VIETOS[t[1]]; s.matav[t[1]] = true; rodmuo('Ruletė', `${Math.round(q.grind * 100)} cm nuo grindų`, [t]); info(`Iki dujų vamzdžio – ${sk(q.dujos)} m, iki dušo krašto – ${sk(q.dusas)} m.`); return ok(); }
  if (d === 'indikatorius') {
    if (t === 'priekis') return ne('Įtampą lizde matuoja elektrikas. Tau reikia žinoti priešingai – kad jos nėra, o tai tikrini atidaręs dėžutę.');
    if (t === 'veikia') {
      const yra = s.rele && s.autC; rodmuo('Indikatorius', yra ? '230 V' : '0 V', ['veikia']);
      if (!yra) { info('Šis lizdas dabar be įtampos, todėl nežinia, ar indikatorius veikia. Įjunk nuotėkio relę ir automatą „Virtuvė“.'); return ok(); }
      if (neraItampos(s)) { s.patikra.po = true; info('Indikatorius tebeveikia – vadinasi, 0 V dėžutėje buvo tikri.'); } else { s.patikra.pries = true; info('Indikatorius veikia: rodo žinomą įtampą.'); } return ok();
    }
    if (!t2) return ne('Dviejų polių indikatoriui reikia dviejų taškų.');
    const n = tinklas(s), u = Math.abs((n.v[t] || 0) - (n.v[t2] || 0)), pora = [t, t2].map((w) => w.slice(1)).sort().join('–'); rodmuo('Indikatorius', `${Math.round(u)} V`, [t, t2]);
    if (u > 12) { info(`Tarp ${pora} yra įtampa! Dirbti negalima: išjungtas ne tas automatas arba jis dar įjungtas.`); return ok(); }
    if (s.autB) { info(`Tarp ${pora} įtampos nėra, bet automatas „Lizdai“ dar įjungtas.`); return ok(); }
    if (s.uzraktas !== 'B') { klaida('neuzrakinta', { rodmuo: 'Prietaisas rodo 0 V, bet automatas neužrakintas: kas nors gali jį pakelti, kol tavo rankos dėžutėje. Matavimas neįskaitytas.' }); return ok(); }
    if (!s.patikra.pries) { info('Rodo 0 V, bet tai dar nieko neįrodo: gal indikatorius sugedęs? Pirma patikrink jį ten, kur įtampa tikrai yra.'); return ok(); }
    s.patikra[{ 'L–N': 'LN', 'L–PE': 'LPE', 'N–PE': 'NPE' }[pora]] = true; info(`Tarp ${pora} įtampos nėra.`); return ok();
  }
  if (d === 'kabelis') { if (sargas()) return ok(); if (kiek !== '3x') { klaida(kiek === '075' ? 'plonas' : 'dvigyslis'); return ok(); } s.kab = '3x'; keista(); info('Kabelis 3 × 2,5 mm² įtrauktas į dėžutę. Iš jo galo nukirpti trys trumpi laidai lizdui.'); return ok(); }
  if (d === 'peilis') { if (sargas()) return ok(); s.apv = true; s.peIlgesne = kiek === 'pe'; info(`Apvalkalas nuimtas, dėžutėje palikta laidų atsarga. ${kiek === 'pe' ? 'Geltonai žalios gyslos ilgesnės.' : 'Visos gyslos vienodos.'}`); return ok(); }
  if (d === 'zniples' && t === 'gL') { if (sargas()) return ok(); s.pazeista = false; keista(); info(`Pažeistas rudo laido galas nukirptas, likęs nuvalytas ${s.galai} mm. Izoliacija sveika.`); return ok(); }
  if (d === 'zniples') { if (sargas()) return ok(); if (jungiama(s) || lizLaidai(s).length) return ne('Laidai jau sujungti. Pirma ištrauk juos iš gnybtų.'); s.galai = kiek; s.pazeista = false; info(`Galai nuvalyti ${kiek} mm. Palygink su žyma ant mechanizmo.`); return ok(); }
  if (d === 'gnybtas') {
    if (sargas()) return ok(); if (!t2) return ne('Pasirink antrą laidą, su kuriuo jungti.'); if ([t, t2].includes(s.liz.PE) && s.liz.PE === 'oPE') return ne('Šis laidas įkištas į lizdo gnybtą. Pirma jį ištrauk.');
    const a = grupeSu(s, t) || [t], b = grupeSu(s, t2) || [t2]; if (a === b) return ne('Šie laidai jau viename gnybte.'); if (a.length + b.length > 3) return ne('Šis gnybtas turi tik tris vietas.');
    s.jungtys = s.jungtys.filter((g) => g !== a && g !== b); s.jungtys.push([...a, ...b]); isirutula(); info(`Viename gnybte dabar ${a.length + b.length} laidai: ${[...a, ...b].map((w) => LAIDAI[w][0][0].toLowerCase() + LAIDAI[w][0].slice(1)).join('; ')}.`); return ok();
  }
  if (d === 'laidelis') { if (sargas()) return ok(); s.tilt = true; keista(); klaida('tiltelis'); return ok(); }
  if (d === 'atsuktuvas') {
    if (t === 'varztai') { if (sargas()) return ok(); s.sukta = !s.sukta; isirutula(); info(s.sukta ? 'Varžtai priveržti: spaudžia varį, ne izoliaciją.' : 'Varžtai atsukti.'); return ok(); }
    if (!s.prisukta && !s.lygu && kiek === 'prisukti') return ne('Mechanizmas dar neišlygintas. Pirma pridėk gulsčiuką, tada prisuk.');
    if (s.prisukta || !s.lygu || kiek === 'traukti') { if (sargas(true)) return ok(); if (!s.prisukta) { s.idetas = s.lygu = false; s.sudeta = null; keista(); info(`Mechanizmas ištrauktas iš dėžutės.${s.pazeista ? ' Apžiūrėk rudą laidą: rėmo kraštas perspaudė izoliaciją, matyti varis. Tokį galą reikia nukirpti.' : ''}`); return ok(); } s.prisukta = s.lygu = false; keista(); info('Mechanizmo varžtai atsukti. Dabar atsuktuvu jį gali ištraukti.'); return ok(); }
    if (sargas()) return ok(); s.prisukta = true; info('Mechanizmas prisuktas, nejuda.'); return ok();
  }
  if (d === 'gulsciukas') { if (sargas()) return ok(); if (s.prisukta) return ne('Mechanizmas jau prisuktas.'); s.lygu = true; info('Burbuliukas viduryje: lizdas lygus.'); return ok(); }
  if (d === 'remelis') { if (!s.prisukta) return ne('Mechanizmas dar neprisuktas. Pirma išlygink jį gulsčiuku ir prisuk.'); if (sargas()) return ok(); s.remelis = true; info('Rėmelis uždėtas, laidų ir gnybtų nebematyti.'); return ok(); }
  if (d === 'lizdas') { if (sargas()) return ok(); s.mech = 'naujas'; s.tilt = false; s.sukta = false; isirutula(); info('Paimtas naujas lizdo mechanizmas.'); return ok(); }
  if (d === 'elektrikas') return elektrikas();
  return ne('Su šiuo daiktu čia nieko nepadarysi.');

  function elektrikas() {
    if (s.autB) { // įtampa lizde
      if (!s.rele) return ne('Nuotėkio relė išjungta – lizde įtampos nėra. Pirma pakelk jos svirtelę.');
      const n = tinklas(s), u = (a, b) => Math.round(Math.abs((n.v['K' + a] || 0) - (n.v['K' + b] || 0))); rodmuo('Elektriko matavimas', `L–N ${u('L', 'N')} V, L–PE ${u('L', 'PE')} V, N–PE ${u('N', 'PE')} V`, ['priekis']);
      if (u('L', 'N') < 200) { info('Lizde įtampos nėra: kažkur nutrūkęs laidas.'); return ok(); }
      if (s.mech === 'laisvas') { info('Įtampa gera, bet kištukas lizde nesilaiko.'); return ok(); }
      s.itampa = true; info('Taip ir turi būti: tarp L ir N, L ir PE – įtampa, tarp N ir PE jos nėra.'); return ok();
    }
    if (s.elek && baigtaDirbti(s)) return ne('Matavimus be įtampos elektrikas jau atliko. Įtampą lizde jis išmatuos, kai nuimsi spynelę ir pakelsi automatą „Lizdai“.');
    if (s.uzraktas !== 'B') return ne('Elektrikas nematuos, kol automatas „Lizdai“ neužrakintas: kas nors galėtų jį pakelti.');
    const b = bukle(s), rpe = varza(s, 'KPE', 'PE'), rk = varza(s, 'kitasPE', 'PE');
    if (b.includes('peFaze')) { klaida('peFaze', { rodmuo: 'Elektrikas rado: lizdo įžeminimo kontaktas sujungtas su faze L.' }); return ok(); }
    if (b.includes('trumpasis')) { klaida('trumpasis', { rodmuo: `Varža tarp L ir N – ${sk(varza(s, 'tL', 'tN'), 2)} Ω.` }); return ok(); }
    if (b.includes('prispausta')) { klaida('prispausta', { rodmuo: `Izoliacijos varža tarp L ir PE beveik nulinė, o turi būti bent ${sk(SK.izolRiba)} MΩ.` }); return ok(); }
    if (b.includes('neuzverzta')) { klaida('neuzverzta', { rodmuo: `Tekant ${SK.In} A laisvame gnybte išsiskirtų ${Math.round(F.kontaktoGalia(SK.In, 0.5))} W šilumos.` }); return ok(); }
    if (b.includes('tiltelis')) { klaida('tiltelis', { rodmuo: 'Elektrikas rado: N ir PE sujungti.' }); return ok(); }
    if (b.includes('bePE')) { klaida('bePE', { rodmuo: rpe > 5 ? 'Lizdo įžeminimo kontaktas su PE nesujungtas: prietaisas rodo „OL“.' : 'Kitas lizdas liko be PE: prietaisas rodo „OL“.' }); return ok(); }
    if (b.includes('pePerLizda')) klaida('pePerLizda'); if (!s.patempta && !s.z.palikta) klaida('nepatempta');
    s.elek = true; rodmuo('Elektriko matavimas', `PE ${sk(Math.max(rpe, rk), 2)} Ω`, ['priekis']); info(`PE vientisas. Iki skydelio ${SK.tiek} m, iki kito lizdo ${SK.toliau} m: tokio ${SK.tiek + SK.toliau} m laido varža ir turi būti apie ${sk(F.laidoVarza(SK.tiek + SK.toliau, SK.S), 2)} Ω, o nutrūkęs rodytų „OL“. Izoliacijos varža didesnė kaip ${sk(SK.izolRiba)} MΩ, 30 mA relė atjungia laiku.`); return ok();
  }
  function ijungti() {
    if (!s.remelis) { klaida('atviri', { efektas: 'smugis' }); return ok(); }
    if (!s.elek && !s.z.palikta) { klaida('beElektriko'); return ok(); }
    s.autB = true; s.patikra = {}; s.z.ijungta = true; info('Automatas „Lizdai“ įjungtas.'); return paleisti();
  }
  function paleisti() {
    const n = tinklas(s, { ijungta: true, prietaisas: s.z.palikta });
    if (n.aut.tikrai && n.aut.laikas <= 0.1) { s.autB = false; s.z.ijungta = false; const b = bukle(s); klaida(b.find((x) => ['peFaze', 'trumpasis', 'prispausta'].includes(x)) || 'trumpasis', { efektas: 'automatas', rodmuo: `Srovė šoktelėjo iki ${Math.round(Math.abs(n.iL))} A, automatas B16 iškart atjungė.` }); return ok(); }
    if (n.rel.tikrai) { s.rele = false; s.z.ijungta = false; klaida(bukle(s).includes('peFaze') ? 'peFaze' : 'tiltelis', { efektas: 'rele', rodmuo: `Įjungus prietaisą pro L išteka ${sk(n.iL)} A, pro N grįžta ${sk(n.iN)} A. Skirtumas didesnis kaip 30 mA – relė atjungė.` }); return ok(); }
    if (s.z.palikta && s.mech === 'apdeges') info('Lizdas veikia, bet po kelių minučių įšyla ir ima smirdėti.');
    return ok();
  }
}

// ---------- Klaidų aprašymai ----------
export const klaidos = {
  neatjungta: { pav: 'Dirbta neatjungus įtampos', kritine: true, pasekme: 'Tikrovėje – elektros smūgis.', kodel: 'Laidas su įtampa atrodo lygiai taip pat, kaip be jos. Dažna priežastis – išjungtas ne tas automatas.', taisyti: 'Išjunk automatą „Lizdai“, užrakink jį ir patikrink indikatoriumi pačioje dėžutėje.' },
  neuzrakinta: { pav: 'Neužrakintas automatas „Lizdai“', kritine: true, pasekme: 'Kol dirbi, kas nors gali pakelti svirtelę. Laidai tavo rankose – su įtampa.', kodel: 'Išjungti neužtenka: reikia, kad niekas negalėtų įjungti būtent tos grandinės, prie kurios dirbi.', taisyti: 'Uždėk spynelę su kortele ant automato „Lizdai“.' },
  nepatikrinta: { pav: 'Nepatikrinta, ar tikrai nėra įtampos', kritine: true, pasekme: 'Užrašas skydelyje gali būti neteisingas, ir dėžutėje liktų 230 V.', kodel: 'Indikatorius tikrinamas veikiančiame lizde, tada matuojama L–N, L–PE ir N–PE, tada indikatorius tikrinamas dar kartą. Sugedęs indikatorius visada rodo „0 V“.', taisyti: 'Atlik visą eilę: veikiantis lizdas → trys matavimai dėžutėje → vėl veikiantis lizdas.' },
  beReles: { pav: 'Lizdas be nuotėkio relės', kritine: true, pasekme: 'Palietus sugedusį prietaisą srovė tekėtų per žmogų, o automatas nieko nepastebėtų.', kodel: 'Automatas reaguoja tik į dešimtis amperų, o žmogui pavojingos jau kelios dešimtys miliamperų. Tokį nuotėkį pastebi tik 30 mA relė.', taisyti: 'Lizdą junk prie grandinės, kurią saugo 30 mA relė. Jei jos nėra, ją įrengia elektrikas.' },
  prieDuju: { pav: 'Lizdas per arti dujų vamzdžio', kritine: true, pasekme: 'Ištraukiant kištuką šokteli kibirkštis. Prie dujų nuotėkio – sprogimas.', kodel: 'Tarp lizdo ir dujų vamzdžio turi būti ne mažiau kaip 0,5 m.', taisyti: 'Rulete išmatuok atstumą ir rinkis tolimesnę dėžutę.' },
  vonia: { pav: 'Lizdas dušo zonoje', kritine: true, pasekme: 'Šlapias žmogus prie lizdo – mirtinas pavojus.', kodel: 'Dušo 0 zona – padėklas, 1 zona – vieta virš jo, 2 zona – dar 0,6 m į šoną. Visose trijose lizdai draudžiami: šlapia oda srovei priešinasi daug silpniau.', taisyti: 'Rinkis vietą už šių zonų. Vonios kambaryje jungia tik elektrikas.' },
  plonas: { pav: 'Kabelis per plonas', kritine: true, pasekme: 'Kabelis įkaista anksčiau, nei automatas išsijungia: lydosi izoliacija, gali kilti gaisras.', kodel: 'Automatas B16 ilgai praleidžia 16 A ir daugiau, o 0,75 mm² gysla tam per plona. Bute mažiausias leidžiamas varinės gyslos skerspjūvis – 1,5 mm².', taisyti: 'Lizdams imk 3 × 2,5 mm² varinį kabelį (tai įprasta praktika). Kabelį ir automatą suderina elektrikas.' },
  dvigyslis: { pav: 'Kabelis be apsauginės gyslos', kritine: true, pasekme: 'Kitas lizdas liktų be PE: sugedus prietaisui jo korpuse atsirastų 230 V.', kodel: 'Iki lizdo reikia trijų gyslų: L, N ir PE. Mėlynos ar rudos vietoj geltonai žalios naudoti negalima.', taisyti: 'Imk trijų gyslų kabelį su geltonai žalia gysla.' },
  bePE: { pav: 'Neprijungtas apsauginis laidas PE', kritine: true, pasekme: 'Lizdas veiktų, bet sugedusio prietaiso korpusas liktų su įtampa ir lauktų žmogaus.', kodel: 'PE nukreipia tokią srovę į žemę, ir relė atjungia iš karto. Be matavimo nutrūkusio PE nepamatysi.', taisyti: 'Tris geltonai žalius sujunk gnybtu, o trumpąjį prisuk prie lizdo ⏚.' },
  peFaze: { pav: 'Sumaišyti PE ir fazė', kritine: true, pasekme: 'Kiekvieno įjungto prietaiso korpusas gautų 230 V.', kodel: 'Lizdo įžeminimo kontaktas tiesiai sujungtas su metaliniu prietaiso korpusu.', taisyti: 'Junk pagal spalvas: geltonai žalias – ⏚, rudas – L, mėlynas – N.' },
  tiltelis: { pav: 'Sujungti N ir PE', kritine: true, pasekme: 'Įjungus prietaisą iššoka relė. Nutrūkus nuliui visų prietaisų korpusuose atsirastų 230 V.', kodel: 'Dalis srovės grįžta per PE, ir relė tai mato kaip nuotėkį. PE čia niekada nejungiamas su N.', taisyti: 'Atskirk N ir PE: išimk juos jungiantį laidelį arba ištrauk laidą iš bendro gnybto. PE ateina atskira geltonai žalia gysla.' },
  trumpasis: { pav: 'Trumpasis jungimas tarp L ir N', kritine: true, pasekme: 'Vos įjungus iššoka automatas, jungties vieta apdega.', kodel: 'Fazė ir nulis sujungti be prietaiso tarp jų. Srovę riboja tik laidų varža.', taisyti: 'Atjunk, patikrink ir atskirk rudus laidus nuo mėlynų.' },
  pePerLizda: { pav: 'PE toliau eina per lizdo gnybtą', pasekme: 'Išėmus šį lizdą visi tolimesni lizdai liktų be apsaugos.', kodel: 'Apsauginė linija negali priklausyti nuo vieno lizdo varžto. Todėl ji šakojama gnybtu dėžutėje.', taisyti: 'Gnybtu sujunk tris geltonai žalius: ateinantį, išeinantį ir trumpąjį į lizdą.' },
  sukeista: { pav: 'Lizde sukeisti L ir N', pasekme: 'Veiks, bet kitas meistras, pamatęs spalvas, suklys.', kodel: 'Vienodas jungimas visuose lizduose leidžia saugiai juos aptarnauti.', taisyti: 'Rudas – į L, mėlynas – į N.' },
  peTrumpa: { pav: 'PE gysla ne ilgesnė už kitas', pasekme: 'Ištraukus lizdą iš sienos, apsauga galėtų nutrūkti pirma.', kodel: 'Jei laidus kas nors trauktų, geltonai žalias turi atsijungti paskutinis.', taisyti: 'Kirpdamas gyslas geltonai žalią palik ilgesnę.' },
  perTrumpai: { pav: 'Laido galas nuvalytas per trumpai', pasekme: 'Gnybtas spaudžia izoliaciją: laidas ištrūksta, kontaktas kaista.', kodel: 'Varžtas turi spausti varį, o ne plastiką.', taisyti: 'Nuvalyk tiek, kiek pažymėta ant lizdo mechanizmo.' },
  perIlgai: { pav: 'Laido galas nuvalytas per ilgai', kritine: true, pasekme: 'Iš gnybto kyšo plikas varis. Sudėjus į dėžutę jis gali paliesti gretimą laidą.', kodel: 'Visas plikas varis turi būti gnybto viduje.', taisyti: 'Trumpink galą iki žymos ant mechanizmo.' },
  neuzverzta: { pav: 'Nepriveržti lizdo gnybtai', kritine: true, pasekme: 'Įjungus galingą prietaisą gnybtas įkaista, plastikas lydosi, gali kilti gaisras.', kodel: 'Laisvo kontakto varža didelė, o išsiskirianti šiluma auga su srovės kvadratu.', taisyti: 'Priveržk visus varžtus ir patempk kiekvieną laidą.' },
  nepatempta: { pav: 'Laidai nepatikrinti patempiant', pasekme: 'Laisvas laidas paaiškėja vėliau – šylančiu lizdu.', kodel: 'Patempti trunka sekundę, o laisvas gnybtas lizde pavojingas.', taisyti: 'Prieš įstatydamas mechanizmą patempk kiekvieną laidą.' },
  prispausta: { pav: 'Mechanizmu prispausta gysla', pasekme: 'Metalinis rėmas įpjauna izoliaciją: įjungus iššoka automatas.', kodel: 'Sugrūsti laidai atsiduria tarp dėžutės krašto ir mechanizmo.', taisyti: 'Ištrauk mechanizmą, pakeisk pažeistą galą ir laidus sulenk lankais dėžutės gale.' },
  atviri: { pav: 'Įtampa įjungta, kai lizdas atviras', kritine: true, pasekme: 'Gnybtai ir laidai turi 230 V, juos gali paliesti bet kas.', kodel: 'Prieš įjungiant uždedamas ir prisukamas mechanizmas bei rėmelis.', taisyti: 'Uždaryk lizdą ir tik tada junk.' },
  beElektriko: { pav: 'Įjungta be elektriko patikros', kritine: true, pasekme: 'Lizdas gali veikti ir su nutrūkusiu PE – sužinotum tik gavęs smūgį.', kodel: 'PE vientisumą, izoliacijos varžą ir relės suveikimą matuoja atestuotas elektrikas savo prietaisais.', taisyti: 'Prieš įjungdamas pakviesk elektriką.' },
};

// ---------- Žingsniai ----------
const V = (d, t, kiek, t2) => ({ d, t, ...(t2 && { t2 }), ...(kiek !== undefined && { kiek }) });
const gerai = (s) => s.galai >= SK.galasMin && s.galai <= SK.galasMax;
// Kelias iki dėžutės vidaus: nuimti rėmelį, atsukti ir ištraukti mechanizmą
const atidaryk = (s) => (s.remelis ? V('rankos', 'remN') : s.prisukta ? V('atsuktuvas', 'mech') : V('atsuktuvas', 'mech', 'traukti'));
const VIDUS = new Set([...Object.keys(LAIDAI), 'dezute', 'gL', 'gN', 'gPE', 'varztai', 'patL', 'tilt']);
const taisykGysla = (s) => (lizLaidai(s).some((k) => s.liz[k] === 'pL') ? V('rankos', 'gL') : V('zniples', 'gL')); // pramuštas galas
const laisvaLizde = (s) => { const k = lizLaidai(s)[0]; return k && V('rankos', s.liz[k] === 'oPE' ? 'oPE' : 'g' + s.liz[k].slice(1)); };
// Jei darbo eigoje grandinė vėl įjungta ar atrakinta – pirma sauga
const pasiek = (s, v) => {
  if (v.t === 'veikia' && !s.rele) return V('rankos', 'rele'); if (v.t === 'veikia' && !s.autC) return V('rankos', 'autC');
  if (s.idetas && (VIDUS.has(v.t) || v.d === 'lizdas') && !(v.d === 'indikatorius' && v.t === 'veikia')) return atidaryk(s);
  if (v.d === 'zniples' && v.t === 'dezute') { const w = s.jungtys.map(atjungiami).find((q) => q.length)?.[0]; return laisvaLizde(s) || (w ? V('rankos', w) : v); }
  return v;
};
// Vien pakeltas automatas saugos žingsnių neatstoja: darbas turi būti baigtas ir elektriko patikrintas
const poDarbo = (s) => baigtaDirbti(s) && ['paruosti', 'dezute', 'lizdas', 'istatyti'].every((k) => Z[k].atlikta(s));
const J = (s) => TEISINGOS.every((p) => s.jungtys.some((g) => g.length === 3 && p.every((w) => g.includes(w))));
const Z = {
  grandine: { id: 'grandine', nr: [4], pav: 'Rask lizdų grandinę', zona: 'skydelis', ka: 'Perskaityk skydelio užrašus ir pasirink grandinę, tinkamą lizdui.', kodel: 'Automatas saugo kabelį nuo perkrovos ir trumpojo jungimo, nuotėkio relė – žmogų. Lizdui reikia abiejų.', tikrinti: 'Automatas B16, prieš jį – 30 mA nuotėkio relė.', atlikta: (s) => !!s.grand, kitas: () => V('rankos', 'zymos', 'B') },
  atjungti: { id: 'atjungti', nr: [1], pav: 'Atjunk ir užrakink', zona: 'skydelis', ka: 'Nuleisk automato „Lizdai“ svirtelę ir uždėk spynelę su kortele.', kodel: 'Nutraukiamas maitinimas, ir niekas jo netyčia neatkuria. Raktą pasilieki sau.', tikrinti: 'Svirtelė apačioje, kortelė matoma.', atlikta: (s) => (!s.autB && s.uzraktas === 'B') || poDarbo(s), kitas: (s) => (s.autB ? V('rankos', 'autB') : s.uzraktas ? V('rankos', 'uzr') : V('uzraktas', 'autB')) },
  vieta: { id: 'vieta', nr: [3], pav: 'Pasirink tinkamą vietą', zona: 'visas', ka: 'Rulete išmatuok vidurinės dėžutės atstumus ir nuimk jos dangtelį.', kodel: 'Šalia dujų pavojinga kibirkštis, o prie dušo smūgis gali būti mirtinas. Dušo 0 zona – padėklas, 1 zona – vieta virš jo, 2 zona – dar 0,6 m į šoną. Jose lizdų nebūna.', tikrinti: 'Iki dujų vamzdžio bent 0,5 m, iki dušo krašto daugiau kaip 0,6 m. Lizdai dažniausiai būna 15–45 cm nuo grindų – ten eina kabeliai, bet toks aukštis neprivalomas.', atlikta: (s) => !!s.vieta, kitas: (s) => (s.matav.b ? V('rankos', 'vb') : V('rulete', 'vb')) },
  patikrinti: { id: 'patikrinti', nr: [2], pav: 'Įsitikink, kad įtampos nėra', zona: 'dezute', ka: 'Patikrink indikatorių veikiančiame lizde. Dėžutėje išmatuok L–N, L–PE ir N–PE. Tada vėl patikrink indikatorių.', kodel: 'Lizdas gali būti maitinamas ne tuo automatu, kurio tikiesi, o sugedęs indikatorius visada rodo „0 V“.', tikrinti: 'Veikiančiame lizde 230 V, dėžutėje tris kartus 0 V, veikiančiame lizde vėl 230 V.', atlikta: (s) => (s.patikra.pries && neraItampos(s) && s.patikra.po) || poDarbo(s), kitas: (s) => (!s.patikra.pries ? V('indikatorius', 'veikia') : !s.patikra.LN ? V('indikatorius', 'tL', undefined, 'tN') : !s.patikra.LPE ? V('indikatorius', 'tL', undefined, 'tPE') : !s.patikra.NPE ? V('indikatorius', 'tN', undefined, 'tPE') : V('indikatorius', 'veikia')) },
  kabelis: { id: 'kabelis', nr: [5], pav: 'Pasirink kabelį į kitą lizdą', zona: 'dezute', ka: 'Perskaityk užrašus ant kabelių ir į dėžutę įtrauk tinkamą.', kodel: 'Plonas kabelis kaista, o be apsauginės gyslos kitas lizdas nesaugotų žmogaus.', tikrinti: 'Varinis, trijų gyslų, 2,5 mm² (įprasta lizdams praktika; mažiausias leidžiamas – 1,5 mm²).', atlikta: (s) => !!s.kab, kitas: () => V('kabelis', 'dezute', '3x') },
  paruosti: { id: 'paruosti', nr: [6], pav: 'Paruošk laidų galus', zona: 'dezute', ka: `Peiliu nuimk apvalkalą, geltonai žalias gyslas palik ilgesnes. Žnyplėmis nuvalyk po ${SK.galas} mm izoliacijos.`, kodel: 'Netinkamas ilgis reiškia blogą kontaktą arba pliką varį už gnybto.', tikrinti: 'Varis be įpjovų, ilgis sutampa su žyma ant mechanizmo.', atlikta: (s) => s.apv && gerai(s), kitas: (s) => (!s.apv ? V('peilis', 'dezute', 'pe') : V('zniples', 'dezute', SK.galas)) },
  dezute: { id: 'dezute', nr: [9], pav: 'Sujunk laidus dėžutėje', zona: 'dezute', ka: 'Trimis gnybtais sujunk vienodų spalvų laidus: ateinantį, išeinantį ir trumpąjį į lizdą.', kodel: 'Grandinė eina toliau, todėl ji neturi priklausyti nuo šio lizdo. Išėmus lizdą, kiti lieka su apsauga.', tikrinti: 'Trys gnybtai po tris vienodos spalvos laidus.', atlikta: J, kitas: (s) => {
    if (s.liz.PE === 'oPE') return V('rankos', 'oPE');
    if (s.liz.PE && !grupeSu(s, s.liz.PE)) return V('rankos', 'g' + s.liz.PE.slice(1)); // įkišta per anksti: pirma dėžutė
    for (const g of s.jungtys) if (g.length > 1) { const k = sp(g.find((w) => TIEK.includes(w)) || g[0]), bl = atjungiami(g).find((w) => sp(w) !== k); if (bl) return V('rankos', bl); }
    for (const p of [TEISINGOS[2], TEISINGOS[1], TEISINGOS[0]]) { const g = s.jungtys.find((q) => p.some((w) => q.includes(w))) || [p[0]], t = p.find((w) => !g.includes(w)); if (t) return V('gnybtas', p.find((w) => g.includes(w)), undefined, t); } return V('rankos', 'patL'); } },
  lizdas: { id: 'lizdas', nr: [7, 8], pav: 'Prijunk lizdą', zona: 'lizdas', ka: 'Pirmą prijunk geltonai žalią prie ⏚, tada mėlyną prie N ir rudą prie L. Priveržk varžtus ir patempk laidus.', kodel: 'Apsauga jungiama pirmoji. Priveržtas gnybtas nekaista, o laisvas gali uždegti lizdą.', tikrinti: 'Spalvos atitinka ženklus, vario nesimato, laidai nejuda.', atlikta: (s) => s.mech === 'naujas' && !s.tilt && !s.pazeista && P.every((k) => s.liz[k] === 'p' + k) && s.sukta && (s.patempta || !!s.z.palikta), kitas: (s) => {
    if (s.mech !== 'naujas') return s.idetas ? atidaryk(s) : laisvaLizde(s) || V('lizdas', 'mech'); if (s.tilt) return V('rankos', 'tilt'); if (s.pazeista) return taisykGysla(s);
    for (const k of P) if (s.liz[k] && s.liz[k] !== 'p' + k) return V('rankos', s.liz[k] === 'oPE' ? 'oPE' : 'g' + s.liz[k].slice(1));
    for (const k of ['PE', 'N', 'L']) if (!s.liz[k]) return V('rankos', 'g' + k, undefined, 'l' + k); return s.sukta ? V('rankos', 'patL') : V('atsuktuvas', 'varztai'); } },
  istatyti: { id: 'istatyti', nr: [10], pav: 'Įstatyk ir uždaryk', zona: 'lizdas', ka: 'Gyslas sulenk lankais dėžutės gale ir įstatyk mechanizmą. Išlygink gulsčiuku, prisuk, uždėk rėmelį.', kodel: 'Prispausta izoliacija ilgainiui pramušama, o klibantis lizdas atlaisvina gnybtus.', tikrinti: 'Burbuliukas viduryje, mechanizmas nejuda.', atlikta: (s) => s.remelis && s.sudeta === 'lankais', kitas: (s) => (s.idetas && s.sudeta !== 'lankais' ? atidaryk(s) : !s.idetas ? (s.patempta ? V('rankos', 'mech', 'lankais') : V('rankos', 'patL')) : !s.lygu ? V('gulsciukas', 'mech') : !s.prisukta ? V('atsuktuvas', 'mech', 'prisukti') : V('remelis', 'mech')) },
  elektrikas: { id: 'elektrikas', nr: [11], pav: 'Pakviesk elektriką matuoti', zona: 'lizdas', ka: 'Atestuotas elektrikas išmatuoja PE vientisumą, izoliacijos varžą ir nuotėkio relės suveikimą.', kodel: 'Lizdas gali veikti ir su nutrūkusiu PE. Be matavimo to nepamatysi.', tikrinti: 'Yra elektriko matavimų rezultatai.', atlikta: (s) => s.elek, kitas: () => V('elektrikas', 'priekis') },
  ijungti: { id: 'ijungti', nr: [12], pav: 'Nuimk spynelę ir įjunk', zona: 'skydelis', ka: 'Nuimk spynelę ir pakelk automato „Lizdai“ svirtelę.', kodel: 'Spynelę nuima tas, kas ją uždėjo, – tik jis žino, kad darbas baigtas.', tikrinti: 'Automatas ir relė neiššoka.', atlikta: (s) => !!s.z.ijungta && s.autB, kitas: (s) => (s.uzraktas ? V('rankos', 'uzr') : V('rankos', 'autB')) },
  bandyti: { id: 'bandyti', nr: [12], pav: 'Patikrinkite kartu', zona: 'lizdas', ka: 'Elektrikas išmatuoja įtampą lizde. Tu paspausk relės mygtuką T ir vėl ją įjunk.', kodel: 'Matavimas parodo sukeistas gyslas, o mygtukas T – ar apsauga gyva. Jį spausti reikia ir vėliau, kaip nurodo relės gamintojas.', tikrinti: 'L–N ir L–PE – 230 V, N–PE – 0 V. Paspaudus T relė atjungia ir vėl įsijungia.', atlikta: (s) => !s.uzraktas && s.itampa && s.bandyta.T && s.bandyta.atstatyta && s.rele, kitas: (s) => (s.uzraktas ? V('rankos', 'uzr') : !s.rele ? V('rankos', 'rele') : !s.itampa ? V('elektrikas', 'priekis') : V('rankos', 'releT')) },
};
for (const z of Object.values(Z)) { const k = z.kitas; z.kitas = (s) => pasiek(s, k(s)); }
export const zingsniai = Object.values(Z);

// ---------- Gedimai ----------
const atid = { id: 'atidaryti', pav: 'Atidaryk lizdą', zona: 'lizdas', ka: 'Nuimk rėmelį ir ištrauk mechanizmą.', kodel: 'Tik atidarius galima išmatuoti, ar dėžutėje tikrai nėra įtampos, ir pamatyti gnybtus.', tikrinti: 'Matai laidus ir gnybtus.', atlikta: (s) => !s.idetas || s.z.taisyta || poDarbo(s) || !!(s.patikra.po && neraItampos(s)), kitas: atidaryk };
const gysla = { id: 'gysla', pav: 'Pašalink pažeidimą', zona: 'lizdas', ka: 'Apžiūrėk rudą laidą. Kur izoliacija pramušta, ištrauk jį iš lizdo, žnyplėmis nukirpk galą ir nuvalyk iš naujo.', kodel: 'Pro pramuštą izoliaciją varis liečia įžemintą metalinį rėmą – tai trumpasis jungimas. Vien gražiai sudėjus laidus jis pasikartotų.', tikrinti: 'Ant rudo laido nebėra pliko ar pajuodusio vario.', atlikta: (s) => !s.pazeista, kitas: (s) => pasiek(s, taisykGysla(s)) };
const g = (id, pozymis, priezastis, taisymas, keisti, kur = 'lizdas') => ({ id, pozymis, priezastis, taisymas, kur, zingsniai: [Z.atjungti, atid, Z.patikrinti, ...(id === 'iskart' ? [gysla] : []), Z.paruosti, Z.dezute, Z.lizdas, Z.istatyti, Z.elektrikas, Z.ijungti, Z.bandyti],
  paruosti: (s) => { s.z = { palikta: true }; s.elek = false; s.itampa = false; s.bandyta = {}; s.patikra = {}; s.uzraktas = null; s.autB = s.rele = true; keisti(s); return s; } });
export const gedimai = [
  g('nera', 'Lizde nėra įtampos, nors automatas ir relė įjungti. Kitas lizdas veikia.', 'Dėžutėje iš gnybto ištrūkęs rudas laidas į lizdą.', 'Atjungti, patikrinti, rudą laidą vėl įkišti į gnybtą prie kitų dviejų.', (s) => { s.jungtys = [['tL', 'oL'], ['tN', 'oN', 'pN'], ['tPE', 'oPE', 'pPE']]; }, 'dezute'),
  g('iskart', 'Vos pakėlus automatą „Lizdai“, jis iškart išsijungia.', 'Statant lizdą prispausta ruda gysla: jos izoliacija pramušta į metalinį rėmą.', 'Daugiau nejungti. Atidaryti, pakeisti pažeistą galą ir gyslas sudėti lankais.', (s) => { s.autB = false; s.sudeta = 'prispausta'; s.pazeista = true; }),
  g('rele', 'Įjungus į lizdą prietaisą, iššoka nuotėkio relė. Su kitu prietaisu – tas pats.', 'Lizde trumpu laideliu sujungti N ir PE: dalis srovės grįžta per PE.', 'Laidelį išimti. Jei relė išjunginėja ir tada, kviesti elektriką.', (s) => { s.rele = false; s.tilt = true; }),
  g('syla', 'Lizdas šyla, plastikas paruduoja, jaučiamas degėsių kvapas.', 'Atsilaisvinę gnybtų varžtai: blogas kontaktas kaista ir jau sugadino mechanizmą.', 'Nedelsiant išjungti automatą, pakeisti lizdo mechanizmą, varžtus priveržti.', (s) => { s.mech = 'apdeges'; s.sukta = false; }),
  g('laisvas', 'Kištukas lizde nesilaiko, iškrenta.', 'Nusidėvėjo lizdo kontaktų spyruoklės.', 'Atjungus įtampą pakeisti lizdo mechanizmą.', (s) => { s.mech = 'laisvas'; }),
];
export default { kodas: 'E2', pradine, daiktai, taikiniai, zonos, galimi, kodelNe, antri, parametras, atlikti, bukle, ispejimai, klaidos, zingsniai, gedimai, tinklas };
