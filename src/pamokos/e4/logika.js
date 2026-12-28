// E4 – skydelis. Gryna logika. Dvi vietos: uždarytas buto skydelis (gaubto neatidarome) ir mokomasis stendas be įtampos.
// Sroves per relę ir automatų elgesį skaičiuoja src/fizika/elektra.js.
import * as F from '../../fizika/elektra.js';

export const GR = ['Apšvietimas', 'Virtuvės lizdai', 'Orkaitė', 'Kambario lizdai'];
export const VEIKIA = ['šviesa', 'virdulys', 'orkaitė', 'šildytuvas'];
export const GALIA = { virdulys: 2000, orkaite: 3000, sildytuvas: 1000 };
export const NUOT = [1, 3, 4, 4]; // įprastas grandinių nuotėkis, mA (mokomosios reikšmės, žr. prielaidas)
export const AUT = { B10: 10, B16: 16, B25: 25 };
export const DUJOS = 620, IDN = 30;
const KG = { a1: 'apšvietimo', a2: 'lizdų' }, KS = ['1,5', '2,5'];
const kl = (o) => structuredClone(o), sk = (x, n = 1) => x.toFixed(n).replace('.', ',');

export const pradine = () => ({
  atp: { iv: false, rele: false, aut: false },
  n: { iv: true, rele: true, a: [true, true, true, true] }, zym: [GR[0], null, GR[2], null],
  plan: { ork: null, lemp: null, rel: null },
  kist: true, ind: { pries: false, st: false, po: false }, jun: false, rele: false, a1: null, a2: null, L1: false, L2: false, rN: false, N1: false,
  g: [{ L: false, N: null, PE: null }, { L: false, N: null, PE: null }],
  sv: { apar: null, aut: null, syn: null }, trauk: false, mat: { N: false, PE: false }, band: { apkr: false, perk: false, nuot: false },
  T: false, data: false, dujos: false, skamb: null, sild: true, z: {},
});

// Ar buto grandinė i turi įtampą
export const gyva = (s, i) => s.n.iv && s.n.rele && s.n.a[i] && !s.z.tinklas;
const visosZym = (s) => s.zym.every((z, i) => z === GR[i]);
const visiN = (s) => s.n.iv && s.n.rele && s.n.a.every(Boolean);

// Stendo srovės: kiek per relę išteka faze ir kiek grįžta nuliu
export function releSroves(s) {
  const r = [F.U_TINKLO ** 2 / 10, F.U_TINKLO ** 2 / GALIA.virdulys], el = [{ a: 'L', b: 'PE', u: F.U_TINKLO, r: 0.3 }, { a: 'N0', b: 'PE', r: 0.3 }, { a: 'N1', b: 'N0', r: 0.01 }];
  const ap = []; s.g.forEach((g, i) => { if (!g.L || !g.N) return; ap.push(el.length); el.push({ a: 'L', b: g.N, r: r[i] }); if (g.PE && g.PE !== 'PE') el.push({ a: g.PE, b: 'PE', r: 0.05 }); });
  const { sroves } = F.spresti(el), L = ap.reduce((a, i) => a + sroves[i], 0), N = sroves[2];
  return { L, N, skirtumas: Math.abs(L - N) };
}

export function bukle(s) {
  const k = new Set();
  if (s.zym.some((z, i) => z && z !== GR[i])) k.add('zymos');
  if (s.plan.ork && s.plan.ork !== 'atskirai') k.add('bendra');
  if (s.plan.lemp === 'kartu') k.add('sviesa');
  if (s.plan.rel === 'viena') k.add('vienarele');
  if (s.a1 === 'B25' || s.a2 === 'B25') k.add('perdidelis');
  for (const g of s.g) { if (g.N === 'N0') k.add('nuliai'); if (g.N === 'PE' || (g.PE && g.PE !== 'PE')) k.add('NPE'); }
  if (Object.values(s.sv).includes('ranka')) k.add('laisvas');
  if (Object.values(s.sv).includes('per')) k.add('perverzta');
  return [...k];
}
export const ispejimai = [];

export const daiktai = [
  { id: 'rankos', pav: 'Rankos', apie: 'spausti, jungti, patraukti' },
  { id: 'piestukas', pav: 'Pieštukas', apie: 'planui, žymoms ir datai' },
  { id: 'dinam', pav: 'Dinamometrinis atsuktuvas', apie: 'gnybtams veržti tiksliai' },
  { id: 'indikatorius', pav: 'Dviejų polių indikatorius', apie: 'patikrinti, ar yra įtampa' },
  { id: 'multimetras', pav: 'Multimetras', apie: 'ar laidai susijungę' },
  { id: 'rulete', pav: 'Ruletė', apie: '' },
  { id: 'telefonas', pav: 'Telefonas', apie: 'pagalbai kviesti' },
  { id: 'jungtuvas', pav: 'Įvadinis jungtuvas', apie: 'stendui', detale: true },
  { id: 'rele', pav: 'Nuotėkio relė 30 mA', apie: 'stendui', detale: true },
  { id: 'automatas', pav: 'Automatai', apie: 'stendui', detale: true },
  { id: 'rudas', pav: 'Rudas laidas', apie: 'fazė', detale: true },
  { id: 'melynas', pav: 'Mėlynas laidas', apie: 'nulis', detale: true },
  { id: 'kab1', pav: 'Apšvietimo kabelis', apie: '3 × 1,5 mm²', detale: true },
  { id: 'kab2', pav: 'Lizdų kabelis', apie: '3 × 2,5 mm²', detale: true },
];
export const taikiniai = {
  nIv: ['Kairysis platus aparatas', 'namai'], nRele: ['Aparatas su geltonu mygtuku', 'namai'], nT: ['Mygtukas T', 'namai'],
  nA0: ['1 automatas', 'namai'], nA1: ['2 automatas', 'namai'], nA2: ['3 automatas', 'namai'], nA3: ['4 automatas', 'namai'],
  zA0: ['1 automato žyma', 'namai'], zA1: ['2 automato žyma', 'namai'], zA2: ['3 automato žyma', 'namai'], zA3: ['4 automato žyma', 'namai'],
  gaubtas: ['Gaubto varžtas', 'namai'], data: ['Vieta bandymo datai', 'namai'], 
  prSild: ['Šildytuvo kištukas', 'butas'], skamb: ['Svarbūs numeriai', 'butas'], dujos: ['Tarpas iki dujų vamzdžio', 'butas'],
  pLemp: ['Šviesos linija', 'planas'], pOrk: ['Orkaitės linija', 'planas'], pRel: ['Nuotėkio relės', 'planas'],
  kist: ['Stendo kištukas', 'bandymas'], lizS: ['Lizdas, iš kurio ištraukei kištuką', 'bandymas'], stG: ['Stendo maitinimo laidai: L (fazė), N (nulis), PE (apsauginis)', 'stendas'], v1: ['Pirma vieta ant bėgelio', 'stendas'], v2: ['Antra vieta ant bėgelio', 'stendas'], v3: ['Vieta apšvietimo automatui', 'stendas'], v4: ['Vieta lizdų automatui', 'stendas'],
  rIn: ['Relės viršus, L', 'stendas'], rN: ['Relės viršus, N', 'stendas'], aIn: ['Automatų viršus', 'stendas'], rOut: ['Relės apačia, L', 'stendas'],
  G1: ['Apšvietimo automato apačia', 'stendas'], G2: ['Lizdų automato apačia', 'stendas'],
  N0: ['N šyna prieš relę', 'stendas'], N1: ['N šyna po relės', 'stendas'], PE: ['PE šyna', 'stendas'],
  vApar: ['Jungtuvo ir relės gnybtai', 'stendas'], vAut: ['Automatų gnybtai', 'stendas'], vSyn: ['Šynų gnybtai', 'stendas'], laidai: ['Prijungti laidai', 'stendas'],
  bApkr: ['Mygtukas „Apkrova“', 'bandymas'], bPerk: ['Mygtukas „Perkrova“', 'bandymas'], bNuot: ['Mygtukas „Nuotėkis“', 'bandymas'],
};
export const zonos = { namai: 'Buto skydelis', butas: 'Prietaisai', planas: 'Planas', stendas: 'Stendas', bandymas: 'Bandymas' };

const uzdeta = (s) => s.jun && s.rele && s.a1 && s.a2;
const grupes = (s) => s.g.every((g) => g.L && g.N && g.PE);
const sujungta = (s) => uzdeta(s) && s.L1 && s.L2 && s.rN && s.N1 && grupes(s);
const priverzta = (s) => Object.values(s.sv).every(Boolean);

export function galimi(s, d) {
  const t = [];
  if (d === 'rankos') {
    t.push('nIv', 'nRele', 'nT', 'nA0', 'nA1', 'nA2', 'nA3', 'gaubtas'); if (s.z.prietaisai) t.push('prSild');
    if (s.kist) t.push('kist'); if (priverzta(s)) t.push('laidai'); if (uzdeta(s)) t.push('bApkr', 'bPerk', 'bNuot');
  }
  if (d === 'piestukas') t.push('zA0', 'zA1', 'zA2', 'zA3', 'data', 'pLemp', 'pOrk', 'pRel');
  if (d === 'dinam') { if (s.L1 && s.rN && s.L2 && s.N1) t.push('vApar'); if (s.L2 && s.g.every((g) => g.L)) t.push('vAut'); if (s.N1 && s.g.every((g) => g.N && g.PE)) t.push('vSyn'); }
  if (d === 'multimetras' && s.N1) t.push('N1', 'PE');
  if (d === 'indikatorius') { if (!s.kist) t.push('lizS'); t.push('stG'); }
  if (d === 'rulete') t.push('dujos');
  if (d === 'telefonas') t.push('skamb');
  if (d === 'jungtuvas' && !s.jun) t.push('v1', ...(s.rele ? [] : ['v2']));
  if (d === 'rele' && !s.rele) t.push(...(s.jun ? [] : ['v1']), 'v2');
  if (d === 'automatas') t.push('v3', 'v4');
  if (d === 'rudas') { if (s.jun && s.rele && !s.L1) t.push('rIn'); if (s.a1 && s.a2 && !s.L2) t.push('aIn'); }
  if (d === 'melynas') { if (s.jun && s.rele && !s.rN) t.push('rN'); if (s.rele && !s.N1) t.push('N1', 'PE'); }
  if (d === 'kab1' || d === 'kab2') { const i = d === 'kab1' ? 0 : 1; if (s['a' + (i + 1)]) t.push('G' + (i + 1)); else if (s.rele) t.push('rOut'); t.push('N0', 'N1', 'PE'); }
  return t;
}
export const antri = () => null;

// Kodėl daiktas dabar niekur netinka
export function kodelNe(s, d, zona) {
  if (d === 'rankos') return zona === 'butas' ? 'Čia tik žiūrėk, kas veikia. Svirtelės – buto skydelyje.' : null;
  if (galimi(s, d).length) return null; // vieta yra, tik kitame vaizde
  if (d === 'dinam') return !uzdeta(s) ? 'Stende dar nėra ko veržti: pirma ant bėgelio uždėk aparatus ir prijunk laidus.' : 'Veržti dar anksti: pirma prijunk visus laidus. Buto skydelio varžtų neliesk.';
  if (d === 'multimetras') return 'Matuoti dar nėra ko: stendo laidai neprijungti. Buto skydelyje nematuojame.';
  if (d === 'jungtuvas') return 'Įvadinis jungtuvas stende jau uždėtas.';
  if (d === 'rele') return 'Relė stende jau uždėta.';
  if (d === 'rudas') return s.L1 && s.L2 ? 'Abu rudi laidai jau prijungti. Toliau – mėlyni arba grupių kabeliai.' : 'Rudam laidui dar nėra kur prisijungti: pirma uždėk aparatus ant stendo bėgelio.';
  if (d === 'melynas') return s.rN && s.N1 ? 'Abu mėlyni laidai jau prijungti. Toliau – grupių kabeliai.' : 'Mėlynam laidui dar nėra kur prisijungti: pirma ant stendo bėgelio uždėk jungtuvą ir relę.';
  return null;
}

const pas = (pav, variantai, apie) => ({ tipas: 'pasirinkimas', pav, variantai: variantai.map(([v, p, a = '']) => ({ v, pav: p, apie: a })), apie });
const KAS = [['iv', 'Įvadinis jungtuvas', 'išjungia visą butą'], ['rele', 'Nuotėkio relė', 'saugo žmogų'], ['aut', 'Automatas', 'saugo vienos linijos kabelį']];
const atpK = (t) => (t === 'nIv' ? 'iv' : t === 'nRele' ? 'rele' : /^nA/.test(t) ? 'aut' : null);
export function parametras(s, v) {
  const { d, t } = v;
  if (d === 'rankos') {
    const k = atpK(t); if (k && !s.atp[k]) return pas('Koks tai aparatas?', KAS);
    if (t === 'gaubtas') return pas('Ką darysi su gaubtu?', [['palikti', 'Paliksiu uždarytą'], ['nuimti', 'Atsuksiu ir pažiūrėsiu vidun']]);
    if (['bPerk', 'bNuot'].includes(t) && sujungta(s) && !bukle(s).length && s.trauk) return pas(t === 'bPerk' ? 'Lizdų linijoje tekės 48 A. Kas išjungs?' : 'Pro gedimą į žemę nutekės 30 mA. Kas išjungs?', [['aut', 'Automatas'], ['rele', 'Nuotėkio relė']]);
  }
  if (d === 'piestukas') {
    if (/^zA/.test(t)) return pas('Ką rašysi ant žymos?', GR.map((g) => [g, g]));
    if (t === 'pLemp') return pas('Kaip jungsi šviesą?', [['atskirai', 'Atskira grupė'], ['kartu', 'Kartu su lizdais']]);
    if (t === 'pOrk') return pas(`Orkaitė – ${GALIA.orkaite} W, virdulys – ${GALIA.virdulys} W. Kaip jungsi orkaitę?`, [['atskirai', 'Atskira linija', 'savas kabelis ir automatas'], ['kartu', 'Kartu su virtuvės lizdais', 'vienas B16 automatas']]);
    if (t === 'pRel') return pas(`Įprastas grandinių nuotėkis: ${NUOT.join(' + ')} = ${NUOT.reduce((a, b) => a + b)} mA. Kiek relių reikia?`, [['viena', 'Viena 30 mA relė visoms keturioms'], ['dvi', 'Dvi 30 mA relės, po dvi grupes', `${NUOT[0] + NUOT[1]} mA ir ${NUOT[2] + NUOT[3]} mA`]], `Įprastas nuotėkis turi būti mažesnis už trečdalį relės srovės: 30 mA relei – ${IDN / 3} mA.`);
  }
  if (d === 'dinam') return pas('Kiek verši?', [['ranka', 'Kol pajusiu, kad laiko', 'iš akies'], ['mom', 'Pagal aparato duomenis', 'automatams – ne daugiau kaip 3 Nm'], ['per', 'Kiek turiu jėgos', 'kad tikrai laikytų']]);
  if (d === 'automatas') { const i = t === 'v3' ? 0 : 1; return pas(`Čia bus ${i ? 'lizdų' : 'apšvietimo'} linija, kabelis – ${KS[i]} mm². Kurį automatą dėsi?`, Object.keys(AUT).map((a) => [a, a, `${AUT[a]} A`])); }
  if (d === 'kab1' || d === 'kab2') return pas(`Vieta: „${taikiniai[t][0]}“. Kurią ${d === 'kab1' ? 'apšvietimo' : 'lizdų'} kabelio gyslą čia jungsi?`, [['L', 'Rudą'], ['N', 'Mėlyną'], ['PE', 'Žaliai geltoną']]);
  if (d === 'rulete') return pas(`Nuo dujų vamzdžio iki skydelio krašto – ${DUJOS} mm. Ar pakanka?`, [['taip', 'Pakanka'], ['ne', 'Per arti']]);
  if (d === 'telefonas') return pas('Kam skambinsi?', [['elektrikas', 'Atestuotam elektrikui'], ['operatorius', 'Elektros tinklų operatoriui', 'arba namo prižiūrėtojui'], ['112', 'Numeriu 112']]);
  return null;
}

export function atlikti(sena, v) {
  const s = kl(sena), iv = [], { d, t, kiek } = v;
  const ne = (tekstas) => ({ s: sena, ivykiai: [{ tipas: 'negalima', tekstas }] }), info = (tekstas) => iv.push({ tipas: 'info', tekstas }), klaida = (id, kita = {}) => iv.push({ tipas: 'klaida', id, ...kita }), ok = () => ({ s, ivykiai: iv });
  const pasek = (tekstas, efektas) => iv.push({ tipas: 'pasekme', tekstas, ...(efektas && { efektas }) });
  const perjungta = (...k) => { for (const x of k) s.sv[x] = null; s.trauk = false; s.mat = { N: false, PE: false }; s.band = { apkr: false, perk: false, nuot: false }; };
  const stende = ['jungtuvas', 'rele', 'automatas', 'rudas', 'melynas', 'kab1', 'kab2', 'dinam', 'multimetras'].includes(d);
  if (stende && s.kist) { klaida('tinkle'); return ok(); }
  if (stende && !s.ind.po) { klaida('nepatikrinta'); return ok(); }
  if (d === 'indikatorius') {
    const rod = (tekstas) => iv.push({ tipas: 'rodmuo', prietaisas: 'Indikatorius', tekstas, taskai: [t] });
    if (t === 'lizS') {
      if (!gyva(s, 3)) { rod('0 V'); if (s.z.tinklas) { info('Šiame lizde įtampos nėra, nors svirtelės pakeltos: elektra į butą neateina.'); return ok(); } info('Šis lizdas dabar be įtampos: jis – kambario lizdų grandinėje. Todėl nežinia, ar indikatorius veikia. Pirma skydelyje įjunk svirteles.'); return ok(); }
      rod('230 V'); if (s.ind.st) { s.ind.po = true; info('Indikatorius tebeveikia – vadinasi, 0 V stende buvo tikri.'); } else { s.ind.pries = true; info('Indikatorius veikia: rodo žinomą įtampą.'); } return ok();
    }
    if (s.kist && gyva(s, 3)) { rod('230 V'); info('Stende yra įtampa! Kištukas dar lizde – pirma jį ištrauk.'); return ok(); }
    rod('0 V'); if (s.kist) { info('Rodo 0 V, bet kištukas dar lizde: įjungus svirtelę įtampa grįžtų. Pirma jį ištrauk.'); return ok(); }
    if (!s.ind.pries) { info('Rodo 0 V, bet tai dar nieko neįrodo: gal indikatorius sugedęs? Pirma patikrink jį lizde, kur įtampa tikrai yra.'); return ok(); }
    s.ind.st = true; info('Tarp L ir N, L ir PE, N ir PE – visur 0 V. Dabar dar kartą patikrink indikatorių lizde.'); return ok();
  }

  if (d === 'rankos') {
    const k = atpK(t);
    if (k && !s.atp[k]) {
      if (kiek !== k) return ne({ iv: 'Pažiūrėk atidžiau: šis aparatas pirmas iš kairės, be bandymo mygtuko. Per jį elektra ateina į visą butą.', rele: 'Pažiūrėk atidžiau: ant šio aparato parašyta 30 mA ir yra geltonas mygtukas T.', aut: 'Pažiūrėk atidžiau: šis aparatas siauras, ant jo parašyta raidė B ir amperai.' }[k]);
      s.atp[k] = true; info({ iv: 'Įvadinis jungtuvas. Avarijos metu jis vienu judesiu išjungia visą butą.', rele: 'Nuotėkio relė. Kai į žemę nuteka 30 mA, ji išjungia elektrą. Tai ir reiškia skaičius ant jos.', aut: 'Automatas. Jis saugo vienos linijos kabelį nuo per didelės srovės.' }[k]); return ok();
    }
    if (t === 'gaubtas') { if (kiek === 'nuimti') { klaida('gaubtas'); return ok(); } info('Teisingai. Net išjungus įvadinį jungtuvą, jo įėjimo gnybtuose lieka įtampa. Gaubtą nuima tik elektrikas.'); return ok(); }
    if (t === 'nIv') { s.n.iv = !s.n.iv; if (!s.n.iv) pasek('Išjungtas visas butas.'); else jungti('Įvadinis jungtuvas įjungtas.'); return ok(); }
    if (t === 'nRele') { s.n.rele = !s.n.rele; if (!s.n.rele) pasek('Relė išjungta: neveikia visos už jos esančios grandinės.'); else jungti('Relė įjungta ir laikosi.'); return ok(); }
    if (/^nA/.test(t)) {
      const i = +t[2]; s.n.a[i] = !s.n.a[i];
      if (!s.n.a[i]) { if (s.n.iv && s.n.rele && !s.z.tinklas) { s.z.matyta = { ...s.z.matyta, [i]: true }; const gedes = i === 3 && !s.sild; pasek(`${i + 1} automatas išjungtas. ${gedes ? 'Šildytuvas ir taip ištrauktas.' : `Nustojo veikti: ${VEIKIA[i]}.${i === 3 ? ' Jis įjungtas į lizdą su užrašu „Kambario lizdas“.' : ''}`}`); } else info(`${i + 1} automatas išjungtas.`); return ok(); }
      if (s.z.trump === i && s.sild && gyva(s, i)) { s.n.a[i] = false; trumpai('Automatas iššoko tą pačią akimirką.', i); return ok(); }
      if (!s.n.iv || !s.n.rele) { info(`${i + 1} automatas pakeltas, bet srovės jame nėra: išjungt${s.n.iv ? 'a nuotėkio relė' : 'as įvadinis jungtuvas'}. Ar grandinė sveika, dar nežinia.`); return ok(); }
      jungti(`${i + 1} automatas įjungtas ir laikosi.`, i); return ok();
    }
    if (t === 'nT') {
      if (!s.n.rele) return ne('Relė išjungta, todėl mygtukas nieko neparodys. Pirma pakelk jos svirtelę.');
      if (!s.n.iv || s.z.tinklas) return ne('Relė negauna įtampos, todėl mygtukas neveikia. Tai nereiškia, kad ji sugedusi.');
      if (s.z.uzstrigo) { s.z.bandyta = true; pasek('Paspaudei T, bet relė neiššoko. Šviesa dega, vadinasi, įtampa yra, o relė sugedusi.'); return ok(); }
      s.T = true; s.n.rele = false; pasek('Relė iššoko iš karto – jos mechanizmas veikia. ' + (s.z.kvapas ? 'Svirtelės nebekelk: skydelyje kaista gnybtas. Išjunk įvadinį jungtuvą.' : 'Dabar pakelk svirtelę.'), 'T'); return ok();
    }
    if (t === 'prSild') {
      if (s.sild) { s.sild = false; info('Šildytuvas ištrauktas iš lizdo.'); return ok(); }
      if (s.z.rasta) return ne('Šis šildytuvas sugedęs. Į lizdą jo nebejunk.');
      s.sild = true; if (s.z.trump === 3 && gyva(s, 3)) { s.n.a[3] = false; pasek('Vos įkišus kištuką automatas iššoko.', 'nA3'); } else info('Šildytuvas įjungtas į lizdą.'); return ok();
    }
    if (t === 'kist') { s.kist = false; info('Kištukas ištrauktas ir padėtas ant lentynėlės, kur jį matai. Dar indikatoriumi įsitikink, kad stende nėra įtampos.'); return ok(); }
    if (s.kist) { klaida('tinkle'); return ok(); }
    if (t === 'laidai' && !s.ind.po) { klaida('nepatikrinta'); return ok(); }
    if (t === 'laidai') {
      if (Object.values(s.sv).includes('ranka')) { klaida('laisvas', { rodmuo: 'Švelniai patraukei – laidas išslydo iš gnybto.' }); return ok(); }
      s.trauk = true; info('Patraukei kiekvieną laidą – nė vienas nejuda. Izoliacija po gnybtais nepakliuvo.'); return ok();
    }
    if (['bApkr', 'bPerk', 'bNuot'].includes(t)) {
      const tr = truksta(); if (tr) return ne(tr);
      if (s.g.some((g) => !g.PE)) { klaida('bePE', { rodmuo: `Bandymo dėžutė pypsi: ${s.g[0].PE ? 'lizdų' : 'apšvietimo'} linijoje nėra apsauginio laido.` }); return ok(); }
      const b = bukle(s).filter((x) => ['perdidelis', 'NPE', 'nuliai', 'laisvas', 'perverzta'].includes(x));
      if (b.length) { rodyk(b); return ok(); }
      if (!priverzta(s)) return ne('Gnybtai dar nepriveržti. Laisvas gnybtas kaistų.'); if (!s.trauk) return ne('Pirma patrauk laidus: ar visi laikosi gnybtuose?');
      if (t === 'bApkr') { const q = releSroves(s); s.band.apkr = true; iv.push({ tipas: 'rodmuo', prietaisas: 'Stendas', tekstas: 'GERAI', taskai: ['bApkr'] }); info(`Per relę ištekėjo ${sk(q.L)} A ir tiek pat grįžo. Skirtumo nėra, todėl relė laikosi.`); return ok(); }
      if (t === 'bPerk') {
        const q = F.automatas(48, AUT[s.a2]); if (kiek !== 'aut') return ne('Per relę 48 A išteka ir 48 A grįžta. Skirtumo nėra, todėl ji nieko nepastebi. Kas jaučia per didelę srovę?');
        s.band.perk = true; iv.push({ tipas: 'pasekme', efektas: 'perk', tekstas: `Išjungė automatas ${s.a2}: 48 A yra tris kartus daugiau, nei jam skirta. Tai trunka ${q.laikas <= 60 ? 'iki minutės' : 'ilgiau'}. Relė tylėjo, nes nutekėjimo nebuvo.` }); return ok();
      }
      const q = F.nuotekioRele(IDN / 1000); if (kiek !== 'rele') return ne('30 mA – tai 0,03 A. Automatui B16 tokia srovė niekis, o žmogui ji mirtinai pavojinga. Kas ją pastebi?');
      s.band.nuot = true; iv.push({ tipas: 'pasekme', efektas: 'nuot', tekstas: `Išjungė nuotėkio relė, greičiau nei per ${sk(q.laikas)} s. Automatas nieko nepajuto: 0,03 A jam per maža srovė.` }); return ok();
    }
  }
  if (d === 'piestukas') {
    if (/^zA/.test(t)) {
      const i = +t[2]; if (s.zym[i] === kiek) return ne('Taip čia jau parašyta.');
      s.zym[i] = kiek; info(`Ant ${i + 1} automato žymos parašyta „${kiek}“.${s.z.matyta?.[i] || s.z.zinoma ? '' : ' Ar tikrai? Išjunk automatą ir pažiūrėk, kas nustoja veikti.'}`); return ok();
    }
    if (t === 'data') { if (!s.T) { klaida('nebandyta'); return ok(); } if (s.data) return ne('Bandymo data jau užrašyta.'); s.data = true; info('Bandymo data užrašyta. Taip žinosi, kada bandyti kitą kartą.'); return ok(); }
    if (t === 'pLemp') { s.plan.lemp = kiek; info(kiek === 'atskirai' ? 'Šviesa nubraižyta atskira grupe. Išmušus lizdų automatą, tamsoje neliksi.' : 'Šviesa nubraižyta kartu su lizdais.'); return ok(); }
    if (t === 'pOrk') { s.plan.ork = kiek; info(kiek === 'atskirai' ? 'Orkaitei nubraižyta sava linija su savu automatu.' : 'Orkaitė nubraižyta kartu su virtuvės lizdais.'); return ok(); }
    if (t === 'pRel') { s.plan.rel = kiek; info(kiek === 'dvi' ? `Dvi relės: ${NUOT[0] + NUOT[1]} mA ir ${NUOT[2] + NUOT[3]} mA. Abi reikšmės mažesnės už ${IDN / 3} mA.` : 'Visos keturios grupės nubraižytos už vienos relės.'); return ok(); }
  }
  if (d === 'rulete') { if (kiek !== 'taip') return ne(`${DUJOS} mm yra daugiau nei 500 mm. Mažiausias atstumas nuo dujų vamzdžio iki elektros aparatų – 0,5 m.`); s.dujos = true; iv.push({ tipas: 'rodmuo', prietaisas: 'Ruletė', tekstas: `${DUJOS} mm`, taskai: ['dujos'] }); info('Pakanka: reikia bent 0,5 m. Jei būtų mažiau, kviestum elektriką. Pačių dujų vamzdžių neliesk.'); return ok(); }
  if (d === 'telefonas') return skambinti();
  if (d === 'jungtuvas') { if (t !== 'v1') return ne('Pirmas iš kairės – įvadinis jungtuvas: per jį elektra ateina į visus kitus aparatus.'); s.jun = true; info('Jungtuvas užsifiksavo ant bėgelio. Kairėje – jis, toliau relė ir automatai.'); return ok(); }
  if (d === 'rele') { if (t !== 'v2') return ne('Relė eina po įvadinio jungtuvo, todėl pirma vieta – jungtuvui.'); s.rele = true; info('Relė užsifiksavo ant bėgelio.'); return ok(); }
  if (d === 'automatas') {
    const a = t === 'v3' ? 'a1' : 'a2'; if (s[a] === kiek) return ne(`Automatas ${kiek} čia jau uždėtas.`);
    if (a === 'a2' && kiek === 'B10') return ne(`10 A lizdams per mažai: vienas virdulys ima apie ${Math.round(GALIA.virdulys / F.U_TINKLO)} A, o į lizdus jungiama ir daugiau prietaisų.`);
    if (a === 'a1' && kiek === 'B16') return ne('Plane apšvietimo linijai numatytas B10. Lempoms jo pakanka su atsarga.');
    s[a] = kiek; perjungta('aut'); info(`Automatas ${kiek} uždėtas: ${KG[a]} linija.`); return ok();
  }
  if (d === 'rudas') {
    if (t === 'rIn') { s.L1 = true; perjungta('apar'); info('Fazė iš jungtuvo ateina į relės viršų.'); return ok(); }
    if (!s.rele) { s.L2 = true; klaida('bereles'); return ok(); }
    s.L2 = true; perjungta('apar', 'aut'); info('Iš relės apačios fazė nueina į abiejų automatų viršų.'); return ok();
  }
  if (d === 'melynas') {
    if (t === 'rN') { s.rN = true; perjungta('apar'); info('Nulis iš jungtuvo ateina į relės viršų, prie raidės N.'); return ok(); }
    if (t === 'PE') { klaida('NPE', { rodmuo: 'Relės nulį prijungei prie PE šynos.' }); s.N1 = true; return ok(); }
    s.N1 = true; perjungta('apar', 'syn'); info('Iš relės apačios nulis nueina į savo N šyną.'); return ok();
  }
  if (d === 'kab1' || d === 'kab2') {
    const i = d === 'kab1' ? 0 : 1, g = s.g[i], K = i ? 'Lizdų' : 'Apšvietimo';
    if (t === 'rOut') { if (kiek !== 'L') return ne('Prie šio relės gnybto eina tik fazė – ruda gysla.'); klaida('beautomato'); return ok(); }
    if (t[0] === 'G') { if (kiek !== 'L') return ne(kiek === 'N' ? 'Mėlyna gysla – nulis. Pro šį automatą eina tik fazė, tai yra ruda gysla.' : 'Geltonai žalia gysla – apsauginė. Jos negalima vesti pro jokį jungtuvą ar automatą.'); if (g.L) return ne('Ruda gysla čia jau prijungta.'); g.L = true; perjungta('aut'); info(`${K} linijos fazė eina per savo automatą.`); return ok(); }
    if (kiek === 'L') return ne('Ruda gysla – fazė. Šynoje ji sukeltų trumpąjį jungimą. Jos vieta – automato apačioje.');
    if (g[kiek] === t) return ne('Ši gysla čia jau prijungta.');
    g[kiek] = t; perjungta('syn'); info(`${K} kabelio ${kiek === 'N' ? 'mėlyna' : 'geltonai žalia'} gysla – ${t === 'PE' ? 'PE šynoje' : t === 'N1' ? 'N šynoje po relės' : 'N šynoje prieš relę'}, atskirame gnybte.`); return ok();
  }
  if (d === 'dinam') {
    const k = { vApar: 'apar', vAut: 'aut', vSyn: 'syn' }[t]; if (s.sv[k] === 'mom' && kiek === 'mom') return ne('Šie gnybtai jau priveržti pagal duomenis.');
    const buvoPer = s.sv[k] === 'per'; s.sv[k] = kiek; s.trauk = false; s.band = { apkr: false, perk: false, nuot: false };
    if (kiek === 'per') { klaida('perverzta'); return ok(); }
    if (buvoPer) info('Suspausti gyslų galai nukirpti ir nuvalyti iš naujo: įtrūkusios gyslos veržti nebegalima.');
    info(kiek === 'mom' ? 'Atsuktuvas spragtelėjo – pasiektas gamintojo nurodytas momentas.' : 'Prisukta iš akies.'); return ok();
  }
  if (d === 'multimetras') {
    if (!s.g.every((g) => (t === 'N1' ? g.N : g.PE))) return ne(`Multimetras tyli: ne visų grupių ${t === 'N1' ? 'mėlynos' : 'žaliai geltonos'} gyslos prijungtos.`);
    const b = bukle(s).filter((x) => x === 'NPE' || (t === 'N1' && x === 'nuliai')); if (b.length) { rodyk(b, true); return ok(); }
    s.mat[t === 'N1' ? 'N' : 'PE'] = true; iv.push({ tipas: 'rodmuo', prietaisas: 'Multimetras', tekstas: 'pypsi', taskai: [t] }); info(t === 'N1' ? 'Abiejų grupių nuliai susijungę su šia N šyna, o su PE šyna – ne.' : 'Abiejų grupių apsauginės gyslos susijungusios su PE šyna, o su N – ne.'); return ok();
  }
  return ne('Su šiuo daiktu čia nieko nepadarysi.');

  // Svirtelė pakelta į trumpąjį jungimą: pirmas kartas parodo gedimą, antras – jau klaida
  function trumpai(tekstas, i) {
    s.z.kelta = (s.z.kelta || 0) + 1;
    pasek(s.z.kelta > 1 ? 'Automatas vėl iššoko.' : tekstas + ' Nebekelk: pirma ištrauk prietaisus.', 'nA' + i); if (s.z.kelta > 1) klaida('kelia');
  }
  // Po svirtelės pakėlimo: ar relė laikosi
  function jungti(tekstas, i) {
    if (s.z.kvapas && s.n.iv) { klaida('kaista'); return; }
    if (s.z.trump !== undefined && s.sild && gyva(s, s.z.trump)) { s.n.a[s.z.trump] = false; info(tekstas); trumpai(`Tą pačią akimirką iššoko ${s.z.trump + 1} automatas: jo grandinėje trumpasis jungimas.`, s.z.trump); return; }
    const q = s.z.nuotekis;
    if (q !== undefined && gyva(s, q)) { s.n.rele = false; if (i === q) s.z.rasta = true; pasek(i === q ? `Vos įjungus ${q + 1} automatą, iššoko nuotėkio relė. Nuotėkis – šioje grandinėje.` : 'Nuotėkio relė vėl iššoko. Kuri grandinė kalta? Išjunk visus automatus ir junk po vieną.', 'nRele'); return; }
    info(tekstas);
    // linija sveika tik tada, kai automatas laikosi su įtampa ir be prietaiso
    if (s.z.trump !== undefined && !s.sild && !s.z.rasta && gyva(s, s.z.trump)) { s.z.rasta = true; info(`${s.z.trump + 1} automatas laikosi be šildytuvo. Vadinasi, linija sveika, o sugedo šildytuvas. Jo nebejunk.`); }
  }
  function truksta() {
    if (!s.L1) return 'Schema nebaigta: fazė iš jungtuvo dar neateina į relę.'; if (!s.L2) return 'Schema nebaigta: fazė iš relės dar neateina į automatus.';
    if (!s.rN || !s.N1) return 'Schema nebaigta: nulis turi ateiti į relę ir iš jos nueiti į N šyną.';
    const i = s.g.findIndex((g) => !g.L || !g.N); if (i >= 0) return `Schema nebaigta: ${i ? 'lizdų' : 'apšvietimo'} kabelio ${s.g[i].L ? 'mėlyna' : 'ruda'} gysla neprijungta.`;
    return null;
  }
  function rodyk(b, matuoklis) {
    if (matuoklis) iv.push({ tipas: 'rodmuo', prietaisas: 'Multimetras', tekstas: b.includes('NPE') ? 'pypsi tarp N ir PE' : 'tyli', taskai: [t] });
    const q = releSroves(s), R = matuoklis ? {
      nuliai: () => `${s.g[0].N === 'N0' ? (s.g[1].N === 'N0' ? 'Abiejų kabelių' : 'Apšvietimo kabelio') : 'Lizdų kabelio'} mėlyna gysla su šia šyna nesujungta: ji nueina į N šyną prieš relę.`,
      NPE: () => 'Multimetras pypsi tarp N ir PE šynų. Jos turi būti atskirtos.' } : {
      perdidelis: () => `Automatas leistų tekėti 25 A. ${s.a1 === 'B25' ? 'Apšvietimo kabeliui, 1,5 mm², tai per daug.' : 'Kištukiniai lizdai skirti 16 A.'}`,
      nuliai: () => `Per relę ištekėjo ${sk(q.L)} A, o grįžo tik ${sk(q.N)} A. Relei tai atrodo kaip nuotėkis, todėl ji išjungė.`,
      NPE: () => 'Mėlynas ir geltonai žalias laidai susijungę. Relė išjungė.', laisvas: () => 'Vienas gnybtas liko laisvas: jis kaista.', perverzta: () => 'Vienas gnybtas perveržtas, gysla suspausta.' };
    for (const id of b) klaida(id, { rodmuo: R[id](), ...(!matuoklis && ['nuliai', 'NPE'].includes(id) && { efektas: 'nuot' }) });
  }
  function skambinti() {
    const r = s.z.kam; if (!r) return ne('Dabar gedimo nėra – skambinti nereikia.');
    if (s.skamb) return ne('Jau paskambinai.');
    if (kiek === '112' && s.z.kvapas) return ne(`Jei pamatysi dūmus ar ugnį arba kvapas nedings išjungus elektrą, 112 skambink iš karto. Dabar dūmų nėra: ${s.n.iv ? 'pirma išjunk įvadinį jungtuvą, tada ' : ''}kviesk elektriką.`);
    if (kiek === '112' && r !== '112') return ne('Numeriu 112 skambink, jei matai dūmus ar ugnį arba žmogų nutrenkė. Dabar to nėra.');
    if (kiek !== r) return ne(r === 'operatorius' ? 'Skydelyje visos svirtelės įjungtos, bet elektros nėra visame bute. Elektrikas bute to nepataisys: sutrikimas įvade arba tinkle.' : 'Visame name elektra yra, gedimas tavo bute. Tinklų operatorius jo netaisys.');
    if (s.z.kvapas && s.n.iv) return ne('Pirma išjunk įvadinį jungtuvą, kad niekas nebekaistų. Gaubto neatidaryk.');
    if (s.z.nuotekis !== undefined && !s.z.rasta) return ne('Elektrikas klausia: kuri grandinė kalta? Išjunk visus automatus, įjunk relę ir junk po vieną.');
    if (s.z.uzstrigo && !s.z.bandyta) return ne('Elektrikas prašo patikrinti pačiam: ar bute dega šviesa ir ar paspaudus T relė tikrai lieka įjungta? Paspausk ir paskambink vėl.');
    s.skamb = kiek; info(r === 'operatorius' ? 'Operatorius priėmė pranešimą. Įvado ir skaitiklio neliesk, lauk, kol sutvarkys tinklą.' : s.z.uzstrigo ? 'Atestuotas elektrikas atvyks. Kol relė nepakeista, ji žmogaus neapsaugo.' : 'Atestuotas elektrikas atvyks. Iki tol to, kas išjungta, nejunk.'); return ok();
  }
}

export const klaidos = {
  gaubtas: { pav: 'Atidarytas tikro skydelio gaubtas', kritine: true, pasekme: 'Prisilietus prie gnybtų – mirtinas elektros smūgis.', kodel: 'Net išjungus įvadinį jungtuvą, jo įėjimo gnybtuose lieka įtampa. Iš buto jos išjungti negali.', taisyti: 'Atsitrauk, nieko neliesk. Viską, kas po gaubtu, daro atestuotas elektrikas.' },
  tinkle: { pav: 'Dirbama su įjungtu stendu', kritine: true, pasekme: 'Stendo laiduose yra 230 V. Palietus gyslą – elektros smūgis.', kodel: 'Schema renkama tik tada, kai stendo kištukas ištrauktas ir jį matai.', taisyti: 'Pirma rankomis ištrauk stendo kištuką ir padėk matomoje vietoje.' },
  kaista: { pav: 'Įtampa vėl įjungta į rusenantį skydelį', kritine: true, pasekme: 'Laisvas kontaktas įkaista ir skydelis užsidega.', kodel: 'Kontaktą kaitina juo tekanti srovė. Kol jis nepriveržtas, kiekvienas įjungimas kaitina iš naujo.', taisyti: 'Palik įvadinį jungtuvą išjungtą ir kviesk elektriką. Pamatęs dūmus skambink 112.' },
  nepatikrinta: { pav: 'Nepatikrinta, ar stende tikrai nėra įtampos', kritine: true, pasekme: 'Jei ištrauktas ne tas kištukas, laiduose liktų 230 V.', kodel: 'Sugedęs indikatorius visada rodo „0 V“, todėl jis tikrinamas ten, kur įtampa yra: prieš matuojant ir po to.', taisyti: 'Atlik visą eilę: lizdas → stendo laidai → vėl lizdas.' },
  bereles: { pav: 'Automatai prijungti be nuotėkio relės', kritine: true, pasekme: 'Palietus sugedusį prietaisą automatas neišsijungia.', kodel: 'Automatas saugo kabelį. Žmogui pavojinga srovė šimtus kartų mažesnė, ją pastebi tik nuotėkio relė.', taisyti: 'Tarp jungtuvo ir automatų uždėk 30 mA nuotėkio relę.' },
  beautomato: { pav: 'Linija prijungta be automato', kritine: true, pasekme: 'Perkrautas kabelis kaista, ir niekas jo neišjungia. Gali kilti gaisras.', kodel: 'Nuotėkio relė per didelės srovės nejaučia: kiek išteka, tiek ir grįžta.', taisyti: 'Kiekvienos linijos rudą gyslą junk per jos automatą.' },
  nuliai: { pav: 'Grupės nulis aplenkia relę', pasekme: 'Relė išjungia vos įjungus prietaisą, nors nieko nesugedo.', kodel: 'Relė lygina, kiek srovės ištekėjo ir kiek grįžo. Jei nulis grįžta ne per ją, ji mato skirtumą.', taisyti: 'Grupės mėlyną gyslą junk į tą N šyną, kuri eina po relės.' },
  NPE: { pav: 'N ir PE sujungti po relės', kritine: true, pasekme: 'Relė išsijungia, o ant prietaisų korpusų gali atsirasti įtampa.', kodel: 'Nuliu teka srovė, o PE turi likti be jos: jis sujungtas su metaliniais korpusais.', taisyti: 'Mėlynas gyslas laikyk N šynoje, geltonai žalias – PE šynoje.' },
  bePE: { pav: 'Neprijungtas apsauginis laidas', kritine: true, pasekme: 'Sugedus prietaisui jo korpuse lieka įtampa.', kodel: 'PE nuveda gedimo srovę, todėl apsauga spėja išjungti dar prieš žmogui prisiliečiant.', taisyti: 'Kiekvieno kabelio žaliai geltoną gyslą junk į atskirą PE šynos gnybtą.' },
  perdidelis: { pav: 'Per didelis automatas', kritine: true, pasekme: 'Kabelis ar lizdai perkaista, o automatas neišjungia. Gali kilti gaisras.', kodel: 'Automatas turi išjungti anksčiau, nei perkaista silpniausia linijos vieta.', taisyti: 'Apšvietimo linijai dėk B10, lizdų linijai – B16.' },
  laisvas: { pav: 'Nepriveržtas gnybtas', kritine: true, pasekme: 'Laisvas kontaktas kaista, apdega izoliacija, gali kilti gaisras.', kodel: 'Kur laidas vos liečiasi, ten didelė varža, todėl išsiskiria daug šilumos.', taisyti: 'Veržk dinamometriniu atsuktuvu pagal aparato duomenis, tada kiekvieną laidą švelniai patrauk.' },
  perverzta: { pav: 'Gnybtas perveržtas', pasekme: 'Gysla suspausta ir įtrūkusi, ilgainiui ji nulūžta arba kaista.', kodel: 'Varis minkštas. Automatams iki 63 A gamintojas nurodo ne daugiau kaip 3 Nm.', taisyti: 'Suspaustą galą nukirpk, nuvalyk iš naujo ir veržk pagal aparato duomenis: atsuktuvas pats spragteli, kai pakanka.' },
  zymos: { pav: 'Neteisinga žyma skydelyje', pasekme: 'Per gedimą išjungiama ne ta grandinė, ir liečiami laidai su įtampa.', kodel: 'Žyma tinka tik tada, kai patikrinta: išjungei ir pamatei, kas nustojo veikti.', taisyti: 'Pagal tai, kas nustojo veikti išjungus automatą, pataisyk užrašą. Žiūrėk ir užrašus prie lizdų.' },
  bendra: { pav: 'Orkaitė neturi savo linijos', pasekme: 'Įjungus orkaitę ir virdulį kartu kabelis ir automatas perkraunami: automatas po kurio laiko gali išsijungti.', kodel: `Kartu jie ima apie ${Math.round((GALIA.virdulys + GALIA.orkaite) / F.U_TINKLO)} A, o automatas B16 skirtas 16 A.`, taisyti: 'Galingam prietaisui plane nubraižyk atskirą liniją su savu automatu.' },
  sviesa: { pav: 'Šviesa toje pačioje grupėje kaip lizdai', pasekme: 'Sugedus prietaisui lizde, dingsta ir šviesa – skydelio ieškai tamsoje.', kodel: 'Automatas išjungia visą savo grupę.', taisyti: 'Šviesai plane nubraižyk atskirą grupę.' },
  vienarele: { pav: 'Per daug grupių už vienos relės', pasekme: 'Relė gali išsijungti be jokio gedimo, ir tada užgęsta visas butas.', kodel: `Mažyčiai grandinių nuotėkiai susideda: čia ${NUOT.reduce((a, b) => a + b)} mA, o 30 mA relei leistina iki ${IDN / 3} mA.`, taisyti: 'Grupes padalyk dviem relėms.' },
  kelia: { pav: 'Iššokęs automatas keliamas vėl ir vėl', pasekme: 'Kiekvienas trumpasis jungimas kaitina laidus ir automato kontaktus.', kodel: 'Automatas iššoko dėl gedimo. Kol gedimas prijungtas, jis iššoks kiekvieną kartą.', taisyti: 'Nebekelk. Ištrauk iš tos grandinės lizdų visus prietaisus, tada svirtelę pakelk vieną kartą.' },
  nebandyta: { pav: 'Data užrašyta, o relė neišbandyta', pasekme: 'Užstrigusi relė neišjungs, kai žmogų nutrenks.', kodel: 'Ilgai nejudintas mechanizmas gali užstrigti. Iš išorės to nematyti.', taisyti: 'Paspausk mygtuką T. Relė turi iššokti iš karto. Tada ją įjunk ir užrašyk datą.' },
};

const V = (d, t, kiek) => ({ d, t, ...(kiek !== undefined && { kiek }) });
const AT = { iv: 'nIv', rele: 'nRele', aut: 'nA0' };
const Z = {
  atpazinti: { id: 'atpazinti', nr: [1], pav: 'Atpažink aparatus', zona: 'namai', ka: 'Paliesk įvadinį jungtuvą, nuotėkio relę ir vieną automatą ir pasakyk, kas tai. Gaubto neatidaryk.', kodel: 'Avarijos metu nebus laiko spėlioti, ką išjungti.', tikrinti: 'Relė turi mygtuką T ir užrašą 30 mA. Automatai siauri, ant jų raidė B ir amperai. Jei neįskaitai, priartink vaizdą.', atlikta: (s) => Object.values(s.atp).every(Boolean), kitas: (s) => { const k = Object.keys(AT).find((x) => !s.atp[x]); return V('rankos', AT[k], k); } },
  zymos: { id: 'zymos', nr: [2], pav: 'Sužymėk automatus', zona: 'namai', ka: 'Dviejų automatų žymos tuščios. Išjunk automatą, pažiūrėk, kas nustojo veikti, užrašyk ir vėl įjunk.', kodel: 'Be žymų per gedimą išjungiama ne ta grandinė.', tikrinti: 'Išjungus automatą nustoja veikti būtent tai, kas užrašyta.', atlikta: (s) => visosZym(s) && (visiN(s) || s.T), kitas: (s) => { if (!s.n.iv) return V('rankos', 'nIv'); if (!s.n.rele) return V('rankos', 'nRele'); const i = GR.findIndex((g, j) => s.zym[j] !== g); if (i < 0) return V('rankos', 'nA' + s.n.a.indexOf(false)); if (s.z.matyta?.[i] || !s.n.a[i]) return V('piestukas', 'zA' + i, GR[i]); return V('rankos', 'nA' + i); } },
  planas: { id: 'planas', nr: [3], pav: 'Suplanuok grupes', zona: 'planas', ka: 'Plane pieštuku nubraižyk, kaip jungsi šviesą ir orkaitę.', kodel: 'Sugedus vienai grupei kitos toliau veikia, o kabeliai neperkraunami.', tikrinti: 'Šviesa atskirai, galingas prietaisas – savo linijoje.', atlikta: (s) => s.plan.lemp === 'atskirai' && s.plan.ork === 'atskirai', kitas: (s) => (s.plan.lemp !== 'atskirai' ? V('piestukas', 'pLemp', 'atskirai') : V('piestukas', 'pOrk', 'atskirai')) },
  reles: { id: 'reles', nr: [5], pav: 'Paskirstyk grupes relėms', zona: 'planas', ka: 'Prie grupių surašyti įprasti nuotėkiai. Nuspręsk, kiek relių reikia.', kodel: 'Net sveikose grandinėse šiek tiek srovės nuteka. Visų grupių nuotėkiai toje pačioje relėje susideda. Dabartiniame buto skydelyje relė viena: planas parodo, kaip padaryti geriau.', tikrinti: 'Už vienos 30 mA relės – mažiau nei 10 mA įprasto nuotėkio.', atlikta: (s) => s.plan.rel === 'dvi', kitas: () => V('piestukas', 'pRel', 'dvi') },
  kistukas: { id: 'kistukas', nr: [6], pav: 'Ištrauk kištuką ir patikrink įtampą', zona: 'bandymas', ka: 'Rankomis ištrauk stendo kištuką ir padėk matomoje vietoje. Indikatorių patikrink atsilaisvinusiame lizde, tada juo – stendo laidus, tada vėl lizdą.', kodel: 'Gali būti ištrauktas ne tas kištukas, o sugedęs indikatorius visada rodo „0 V“.', tikrinti: 'Kištukas guli matomoje vietoje. Lizde 230 V, stende 0 V, lizde vėl 230 V.', atlikta: (s) => !s.kist && s.ind.po, kitas: (s) => (s.kist ? V('rankos', 'kist') : !s.ind.pries || s.ind.st ? (!s.n.iv ? V('rankos', 'nIv') : !s.n.rele ? V('rankos', 'nRele') : !s.n.a[3] ? V('rankos', 'nA3') : V('indikatorius', 'lizS')) : V('indikatorius', 'stG')) },
  begelis: { id: 'begelis', nr: [6], pav: 'Uždėk aparatus ant bėgelio', zona: 'stendas', ka: 'Surinksi pirmą plano relę ir dvi jos grupes. Iš kairės į dešinę: jungtuvas, relė, apšvietimo ir lizdų automatai.', kodel: 'Aparatai eina ta pačia tvarka, kuria teka srovė. Taip lengviau nesuklysti ir patikrinti.', tikrinti: 'Apšvietimui – B10, lizdams – B16.', atlikta: (s) => uzdeta(s) && s.a1 !== 'B25' && s.a2 !== 'B25', kitas: (s) => (!s.jun ? V('jungtuvas', 'v1') : !s.rele ? V('rele', 'v2') : !s.a1 || s.a1 === 'B25' ? V('automatas', 'v3', 'B10') : V('automatas', 'v4', 'B16')) },
  faze: { id: 'faze', nr: [7], pav: 'Prijunk fazę', zona: 'stendas', ka: 'Rudu laidu sujunk jungtuvą su relės viršumi, tada relės apačią – su automatų viršumi.', kodel: 'Visa srovė turi praeiti per relę, tada per savo automatą.', tikrinti: 'Ruda eina taip: jungtuvas, relė, automatai.', atlikta: (s) => s.L1 && s.L2, kitas: (s) => (s.L1 ? V('rudas', 'aIn') : V('rudas', 'rIn')) },
  nulis: { id: 'nulis', nr: [7], pav: 'Prijunk nulį', zona: 'stendas', ka: 'Mėlynu laidu sujunk jungtuvą su relės viršumi prie N, o relės apačią – su jos N šyna.', kodel: 'Relė lygina, kiek srovės ištekėjo ir kiek grįžo, todėl ir nulis turi eiti per ją.', tikrinti: 'Po relės nulis turi savo atskirą šyną.', atlikta: (s) => s.rN && s.N1, kitas: (s) => (s.rN ? V('melynas', 'N1') : V('melynas', 'rN')) },
  grupes: { id: 'grupes', nr: [7, 8], pav: 'Prijunk abu kabelius', zona: 'stendas', ka: 'Kiekvieno kabelio rudą gyslą junk po savo automatu, mėlyną – į N šyną po relės, žaliai geltoną – į PE šyną.', kodel: 'Apsauginis laidas eina tiesiai į PE šyną: jo niekas neturi nutraukti.', tikrinti: 'Kiekviena gysla – atskirame gnybte. Mėlynos ir žaliai geltonos nesusimaišė.', atlikta: (s) => s.g.every((g) => g.L && g.N === 'N1' && g.PE === 'PE'), kitas: (s) => { const i = s.g.findIndex((g) => !g.L || g.N !== 'N1' || g.PE !== 'PE'), g = s.g[i], k = 'kab' + (i + 1); return !g.L ? V(k, 'G' + (i + 1), 'L') : g.N !== 'N1' ? V(k, 'N1', 'N') : V(k, 'PE', 'PE'); } },
  verzti: { id: 'verzti', nr: [9], pav: 'Priveržk gnybtus ir patrauk laidus', zona: 'stendas', ka: 'Dinamometriniu atsuktuvu priveržk aparatų ir šynų gnybtus. Tada rankomis patrauk laidus.', kodel: 'Laisvas gnybtas kaista, perveržtas pažeidžia gyslą.', tikrinti: 'Atsuktuvas spragteli, patraukti laidai nejuda.', atlikta: (s) => Object.values(s.sv).every((x) => x === 'mom') && s.trauk, kitas: (s) => { const t = [['apar', 'vApar'], ['aut', 'vAut'], ['syn', 'vSyn']].find(([k]) => s.sv[k] !== 'mom'); return t ? V('dinam', t[1], 'mom') : V('rankos', 'laidai'); } },
  matuoti: { id: 'matuoti', nr: [7, 8], pav: 'Patikrink sujungimus', zona: 'stendas', ka: 'Multimetru patikrink N šyną po relės ir PE šyną.', kodel: 'Sumaišyti laidai iš akies atrodo tvarkingi, o prietaisas juos randa.', tikrinti: 'Multimetras pypsi tik ten, kur laidai turi būti sujungti.', atlikta: (s) => s.mat.N && s.mat.PE, kitas: (s) => V('multimetras', s.mat.N ? 'PE' : 'N1') },
  skirtumas: { id: 'skirtumas', nr: [4], pav: 'Pamatyk, kas nuo ko saugo', zona: 'bandymas', ka: 'Bandymo dėžutė gedimus tik imituoja, į tinklą ji nejungta. Joje paspausk „Apkrova“ – taip veikia sveika linija. Spausdamas „Perkrova“ ir „Nuotėkis“ pasakyk, kas išjungs.', kodel: 'Automatas saugo kabelį, o relė – žmogų. Vienas kito jie nepakeičia.', tikrinti: 'Perkrovą išjungia automatas, nuotėkį – relė.', atlikta: (s) => s.band.apkr && s.band.perk && s.band.nuot, kitas: (s) => (!s.band.apkr ? V('rankos', 'bApkr') : !s.band.perk ? V('rankos', 'bPerk', 'aut') : V('rankos', 'bNuot', 'rele')) },
  bandyti: { id: 'bandyti', nr: [10], pav: 'Išbandyk buto relę', zona: 'namai', ka: 'Grįžk prie buto skydelio. Paspausk mygtuką T, vėl įjunk relę ir užrašyk datą.', kodel: 'Relė gali užstrigti, ir iš išorės to nematyti.', tikrinti: 'Paspaudus T relė iššoka iš karto. Jei ne – kviesk elektriką.', atlikta: (s) => s.T && s.data && visiN(s), kitas: (s) => (!s.n.iv ? V('rankos', 'nIv') : !s.n.rele ? V('rankos', 'nRele') : !s.T ? V('rankos', 'nT') : !visiN(s) ? V('rankos', 'nA' + s.n.a.indexOf(false)) : V('piestukas', 'data')) },
  dujos: { id: 'dujos', nr: [11], pav: 'Patikrink atstumą iki dujų', zona: 'butas', ka: 'Rulete išmatuok, kiek yra nuo dujų vamzdžio iki skydelio.', kodel: 'Išjungiant aparatą jame gali šokti kibirkštis. Šalia dujų nuotėkio ji sukeltų sprogimą.', tikrinti: 'Atstumas – bent 0,5 m.', atlikta: (s) => s.dujos, kitas: () => V('rulete', 'dujos', 'taip') },
};
export const zingsniai = Object.values(Z);

const skambink = (ka, kodel, kas) => ({ id: 'skambinti', nr: [], pav: 'Paskambink', zona: 'butas', ka, kodel, tikrinti: 'Pagalba iškviesta, gaubtas neatidarytas.', atlikta: (s) => s.skamb === kas, kitas: () => V('telefonas', 'skamb', kas) });
const rask = { id: 'rask', nr: [], pav: 'Rask kaltą grandinę', zona: 'namai', ka: 'Išjunk visus automatus, įjunk relę ir junk automatus po vieną.', kodel: 'Relė saugo visas grandines iš karto ir nepasako, kurioje nuotėkis.', tikrinti: 'Įjungus kaltą grandinę relė iššoka.', atlikta: (s) => !!s.z.rasta, kitas: (s) => { const q = s.z.nuotekis; if (!s.n.iv) return V('rankos', 'nIv'); if (!s.n.rele) { const i = s.n.a.indexOf(true); return V('rankos', i >= 0 ? 'nA' + i : 'nRele'); } return V('rankos', 'nA' + s.n.a.findIndex((x, i) => !x && (i === q || i < q))); } };
const palik = { id: 'palik', nr: [], pav: 'Kaltą palik išjungtą', zona: 'namai', ka: 'Kaltos grandinės automatą išjunk, o relę ir kitus automatus įjunk.', kodel: 'Kitos grandinės sveikos, jomis galima naudotis.', tikrinti: 'Relė laikosi, neveikia tik kalta grandinė.', atlikta: (s) => s.n.iv && s.n.rele && s.n.a.every((x, i) => x === (i !== s.z.nuotekis)), kitas: (s) => { const q = s.z.nuotekis; if (s.n.a[q]) return V('rankos', 'nA' + q); if (!s.n.iv) return V('rankos', 'nIv'); if (!s.n.rele) return V('rankos', 'nRele'); return V('rankos', 'nA' + s.n.a.findIndex((x, i) => !x && i !== q)); } };
const atjunk = { id: 'atjunk', nr: [], pav: 'Rask, kas sugedo', zona: 'butas', ka: 'Iš kambario lizdo ištrauk šildytuvą ir vėl įjunk 4 automatą.', kodel: 'Jei be prietaisų automatas laikosi, sugedo prietaisas, o ne linija.', tikrinti: 'Automatas laikosi, šildytuvas ištrauktas. Jei iššoktų ir tuščia linija – kviesk elektriką.', atlikta: (s) => !s.sild && !!s.z.rasta && s.n.iv && s.n.rele && s.n.a.every(Boolean), kitas: (s) => (s.sild ? V('rankos', 'prSild') : !s.n.iv ? V('rankos', 'nIv') : !s.n.rele ? V('rankos', 'nRele') : V('rankos', !s.n.a[3] || !s.z.rasta ? 'nA3' : 'nA' + s.n.a.indexOf(false))) };
const spausk = { id: 'spausk', nr: [10], pav: 'Paspausk mygtuką T', zona: 'namai', ka: 'Pažiūrėk, ar bute yra elektra, ir paspausk relės mygtuką T.', kodel: 'Be įtampos mygtukas neveikia ir sveikoje relėje, todėl pirma įsitikink, kad šviesa dega.', tikrinti: 'Šviesa dega, o relė neiššoka – ji sugedusi.', atlikta: (s) => !!s.z.bandyta, kitas: (s) => (!s.n.iv ? V('rankos', 'nIv') : !s.n.rele ? V('rankos', 'nRele') : V('rankos', 'nT')) };
const isjunk = { id: 'isjunk', nr: [], pav: 'Išjunk visą butą', zona: 'namai', ka: 'Gaubto neatidaryk. Išjunk įvadinį jungtuvą.', kodel: 'Kai srovė neteka, laisvas kontaktas nebekaista.', tikrinti: 'Bute niekas neveikia, traškesys nutilo.', atlikta: (s) => !s.n.iv, kitas: () => V('rankos', 'nIv') };
const g = (id, pozymis, priezastis, taisymas, kur, zingsniai, keisti) => ({ id, pozymis, priezastis, taisymas, kur, zingsniai, uzduotis: kur === 'stendas' ? 'Stendo kištukas ištrauktas, bet įtampos dar nepatikrinai. Patikrink, rask priežastį, pataisyk ir dar kartą išbandyk visais trim mygtukais.' : 'Daryk tik tai, ką galima neatidarant gaubto. Ko pats taisyti negali, tam paskambink.', paruosti: (s) => { s.z = { zinoma: true, prietaisai: true }; s.ind = { pries: false, st: false, po: false }; keisti(s); return s; }, ...(kur !== 'stendas' && id !== 'automatas' && { pabaiga: ['Padarei viską, ką gali pats', id === 'tinklas' ? 'Operatoriui pranešta. Elektra atsiras, kai jis sutvarkys tinklą.' : id === 'kvapas' ? 'Butas saugiai išjungtas, elektrikas iškviestas. Gedimas dar nepataisytas: elektros nebus, kol jis atvyks.' : id === 'mygtukas' ? 'Elektrikas iškviestas. Relė dar sugedusi ir žmogaus neapsaugo, kol jos nepakeis.' : 'Kalta grandinė išjungta, elektrikas iškviestas. Ji dar nepataisyta, todėl nejunk jos, kol jis atvyks.'] }) });
export const gedimai = [
  g('rele', 'Išsijungė nuotėkio relė, visame bute tamsu.', 'Nuotėkis virtuvės lizdų grandinėje.', 'Automatus junk po vieną, kol relė iššoks. Kaltą grandinę palik išjungtą ir kviesk elektriką.', 'namai', [rask, palik, skambink('Kalta grandinė išjungta. Paskambink tam, kas ją pataisys.', 'Nuotėkis pavojingas žmogui, o jo vieta gali būti sienoje.', 'elektrikas')], (s) => { s.z.nuotekis = 1; s.z.kam = 'elektrikas'; s.n.rele = false; }),
  g('automatas', 'Neveikia kambario lizdai: 4 automatas iššoko.', 'Trumpasis jungimas šildytuve.', 'Ištrauk prietaisus ir automatą įjunk vieną kartą. Jei iššoka ir tuščia grandinė – kviesk elektriką.', 'butas', [atjunk], (s) => { s.z.trump = 3; s.n.a[3] = false; }),
  g('mygtukas', 'Paspaudus mygtuką T relė neišsijungia.', 'Relės mechanizmas užstrigo.', 'Įsitikink, kad bute yra elektra. Jei yra, relė sugedusi – elektrikas ją pakeis.', 'namai', [spausk, skambink('Relė nebeapsaugo. Paskambink tam, kas ją pakeis.', 'Kol relė nepakeista, žmogaus niekas neapsaugo.', 'elektrikas')], (s) => { s.z.uzstrigo = true; s.z.kam = 'elektrikas'; }),
  g('kvapas', 'Iš skydelio sklinda traškesys ir degėsių kvapas. Dūmų nematyti.', 'Po gaubtu atsilaisvino gnybtas ir kaista.', 'Neatidarant gaubto išjungti įvadinį jungtuvą ir kviesti elektriką. Matant dūmus – 112.', 'namai', [isjunk, skambink('Butas išjungtas. Paskambink tam, kas gali atidaryti skydelį.', 'Gnybtas po gaubtu, o ten įtampa lieka ir išjungus jungtuvą.', 'elektrikas')], (s) => { s.z.kvapas = true; s.z.kam = 'elektrikas'; }),
  g('tinklas', 'Visame bute nėra elektros, bet visos svirtelės įjungtos.', 'Sutrikimas įvade arba elektros tinkle.', 'Įvado ir skaitiklio neliesti. Pranešti tinklų operatoriui arba namo prižiūrėtojui.', 'namai', [skambink('Visos svirtelės viršuje, o elektros nėra. Paskambink tam, kas atsako už tinklą.', 'Už įvadą ir skaitiklį atsako tinklų operatorius. Jų liesti negalima.', 'operatorius')], (s) => { s.z.tinklas = true; s.z.kam = 'operatorius'; }),
  g('nulis', 'Stende vos paspaudus „Apkrova“ išsijungia relė, nors nieko nesugedo.', 'Lizdų kabelio nulis prijungtas prie šynos prieš relę.', 'Mėlyną gyslą perkelti į N šyną po relės, priveržti ir patikrinti.', 'stendas', [Z.kistukas, Z.begelis, { ...Z.grupes, pav: 'Perkelk nulį', ka: 'Pažiūrėk, į kurią N šyną nueina lizdų kabelio mėlyna gysla. Perkelk ją į N šyną po relės.' }, Z.verzti, Z.matuoti, Z.skirtumas], (s) => { s.g[1].N = 'N0'; s.mat = { N: false, PE: false }; s.band = { apkr: false, perk: false, nuot: false }; }),
];
export default { kodas: 'E4', pradine, daiktai, taikiniai, zonos, galimi, kodelNe, antri, parametras, atlikti, bukle, ispejimai, klaidos, zingsniai, gedimai };
