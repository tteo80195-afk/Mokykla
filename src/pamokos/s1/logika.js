// S1 – praustuvo prijungimas. Gryna logika. Slėgį, nuotėkį, nuolydį ir užtvarą skaičiuoja src/fizika/vanduo.js.
import * as W from '../../fizika/vanduo.js';

export const SK = {
  bar: 3, // įprastas slėgis bute; gamintojo ribos 1–5 bar (0,1–0,5 MPa)
  ventMin: 0.125, ventMax: 0.5, // apsisukimo dalis raktu po rankinio veržimo
  rankaMin: 0.125, smMin: 0.25, smMax: 1, // maišytuvo smeigės veržlė
  isvadoIlgis: 165, uztvara: 54, uztvaraMin: 50, dubuo: 8, tK: 55, tS: 10,
};
const kl = (o) => structuredClone(o);
const PUSE = { K: 'karšto', S: 'šalto' }, KITA = { K: 'S', S: 'K' };
export const pradine = () => ({
  vent: { K: 1, S: 1 }, slegis: { K: true, S: true }, akle: { K: true, S: true }, kibiras: false, gulsc: false, plauta: { K: false, S: false },
  ml: { K: null, S: null }, // žarnelė maišytuve: { sukta, sveika }
  pad: false, ideta: false, tvirt: null, // maišytuvo tarpinė, padėtis angoje, veržlė (apsisukimai)
  gt: { K: null, S: null }, // plokščia tarpinė žarnelės veržlėje: null | 'sveika' | 'sutraiskyta'
  zv: { K: null, S: null }, // žarnelės galas ant ventilio: { kur, sukta, susukta }
  vt: { vir: false, ap: false }, vozt: false, vverzle: null, // dugno vožtuvas
  kug: null, sif: null, // kūginė tarpinė: 'gerai' | 'atvirksciai'; sifonas: { nuleista, sukta } arba { tiesus: true }
  puodas: true, kamstis: false, svirtis: false, dubuo: 0, uztvara: 0, purk: 'yra', nesvaru: false, uzkimsta: false,
  sausa: {}, bandyta: {}, z: {},
});

const visosZv = (s) => s.zv.K && s.zv.S;
const kasVentilyje = (s, p) => ['K', 'S'].find((z) => s.zv[z]?.kur === p);
export const sanduros = (s) => {
  const o = {};
  for (const p of ['K', 'S']) { const z = kasVentilyje(s, p); if (z) o['vent' + p] = W.sandura({ sukta: s.zv[z].sukta, min: SK.ventMin, max: SK.ventMax, tarpine: !!s.gt[z] || false, taisyklinga: s.gt[z] !== 'sutraiskyta' }); }
  for (const p of ['K', 'S']) if (s.ml[p]) o['ml' + p] = W.sandura({ sukta: s.ml[p].sukta, min: 0, max: 0.3, taisyklinga: s.ml[p].sveika });
  if (s.vozt) o.vozt = W.sandura({ sukta: s.vverzle ?? -1, min: SK.rankaMin, max: 0.6, tarpine: s.vt.vir && s.vt.ap });
  if (s.sif && !s.sif.tiesus) o.sifonas = W.sandura({ sukta: s.sif.sukta, min: SK.rankaMin, max: 0.6, tarpine: !!s.kug, taisyklinga: s.kug === 'gerai' });
  return o;
};
const slegisZ = (s, z) => (s.zv[z] && s.vent[s.zv[z].kur] > 0 ? SK.bar : 0);
// Nuotėkis kiekvienoje sandūroje, l/min. leidziama – ar dabar per nuotaką teka vanduo
export function nuotekiai(s, leidziama = false) {
  const o = {}, q = sanduros(s);
  for (const p of ['K', 'S']) { const z = kasVentilyje(s, p); if (z) o['vent' + p] = s.vent[p] > 0 ? W.nuotekis(q['vent' + p], SK.bar) : 0; if (s.ml[p]) o['ml' + p] = W.nuotekis(q['ml' + p], slegisZ(s, p)); }
  if (q.vozt) o.vozt = s.dubuo > 0 || leidziama ? W.nuotekis(q.vozt, W.stulpelioSlegis(120)) : 0;
  if (q.sifonas) o.sifonas = leidziama ? W.nuotekis(q.sifonas, W.stulpelioSlegis(80)) : 0;
  return o;
}
export const nuolydisProc = (s) => (s.sif && !s.sif.tiesus ? W.nuolydis(s.sif.nuleista, SK.isvadoIlgis) : 0);
export const srautas = (s) => { const a = ['K', 'S'].map((z) => (slegisZ(s, z) ? s.vent[s.zv[z].kur] : 0)); return W.srautas(SK.bar, (a[0] + a[1]) / 2) * (s.nesvaru && s.purk === 'yra' ? 0.25 : 1); };
const sk = (x, n = 1) => x.toFixed(n).replace('.', ',');

export function bukle(s) {
  const k = new Set(), q = sanduros(s);
  for (const z of ['K', 'S']) {
    if (s.ml[z] && !s.ml[z].sveika) k.add('zarneleReplemis'); else if (s.ml[z] && s.ml[z].sukta < 0) k.add('zarneleLaisva');
    const v = s.zv[z]; if (!v) continue;
    if (v.kur !== z) k.add('sukeistos'); if (v.susukta) k.add('susukta');
    if (!s.gt[z]) k.add('beTarpines'); else if (s.gt[z] === 'sutraiskyta') k.add('perverzta');
    if (v.sukta > 0 && v.sukta < SK.ventMin) k.add('neuzverzta');
  }
  if (s.ideta && !s.pad) k.add('bePado');
  if (s.tvirt !== null && s.tvirt > 0 && s.tvirt < SK.smMin) k.add('maisytuvasSukiojasi');
  if (s.vozt && !s.vt.vir) k.add('beVoztTarpines'); if (s.vverzle !== null && !s.vt.ap) k.add('beVoztTarpines');
  if (s.vverzle !== null && s.vverzle < SK.rankaMin) k.add('neuzverzta');
  if (s.sif?.tiesus) k.add('beSifono');
  else if (s.sif) { if (!s.kug) k.add('beKugines'); if (s.sif.nuleista <= 0) k.add('priesnuolydis'); if (s.sif.sukta > 0 && s.sif.sukta < SK.rankaMin) k.add('neuzverzta'); }
  if (s.kug === 'atvirksciai') k.add('kugineAtvirksciai');
  for (const z of ['K', 'S']) if (s.zv[z] && !s.plauta[s.zv[z].kur]) k.add('neplauta');
  void q; return [...k];
}
export const ispejimai = [];

export const daiktai = [
  { id: 'rankos', pav: 'Rankos', apie: 'sukti, jungti, atidaryti' },
  { id: 'kibiras', pav: 'Kibiras', apie: 'po jungtimis' },
  { id: 'raktas', pav: 'Reguliuojamas raktas', apie: 'veržlėms ant ventilių' },
  { id: 'vraktas', pav: 'Vamzdinis raktas', apie: 'maišytuvo veržlei iš apačios' },
  { id: 'gulsciukas', pav: 'Gulsčiukas ir ruletė', apie: 'lygiui ir aukščiui' },
  { id: 'plovimo', pav: 'Plovimo žarna', apie: 'vamzdžiams praplauti' },
  { id: 'popierius', pav: 'Sausas popierius', apie: 'sandarumui tikrinti' },
  { id: 'zarnele', pav: 'Lanksčios žarnelės', apie: 'raudona – karštam, mėlyna – šaltam', detale: true },
  { id: 'padas', pav: 'Maišytuvo tarpinė', apie: '', detale: true },
  { id: 'maisytuvas', pav: 'Maišytuvas', apie: '', detale: true },
  { id: 'tvirtinimas', pav: 'Tarpiklis, poveržlė, veržlė', apie: 'maišytuvui iš apačios', detale: true },
  { id: 'tarpine', pav: 'Plokščios tarpinės', apie: 'į žarnelių veržles', detale: true },
  { id: 'vtarpine', pav: 'Dugno vožtuvo tarpinės', apie: 'iš viršaus ir iš apačios', detale: true },
  { id: 'voztuvas', pav: 'Dugno vožtuvas', apie: '', detale: true },
  { id: 'vverzle', pav: 'Dugno vožtuvo veržlė', apie: '', detale: true },
  { id: 'kugine', pav: 'Kūginė tarpinė', apie: 'sifono jungčiai', detale: true },
  { id: 'sifonas', pav: 'Butelinis sifonas', apie: '', detale: true },
  { id: 'tiesus', pav: 'Lankstus tiesus vamzdis', apie: '', detale: true },
];
export const taikiniai = {
  ventK: ['Karšto vandens ventilis', 'ventiliai'], ventS: ['Šalto vandens ventilis', 'ventiliai'], jK: ['Jungtis prie karšto ventilio', 'ventiliai'], jS: ['Jungtis prie šalto ventilio', 'ventiliai'],
  grindys: ['Grindys po ventiliais', 'visas'], praustuvas: ['Praustuvo kraštas', 'virsus'],
  mlK: ['Kairysis maišytuvo lizdas', 'stalas'], mlS: ['Dešinysis maišytuvo lizdas', 'stalas'], mpad: ['Maišytuvo pagrindas', 'stalas'], sifGalas: ['Sifono įvadas', 'stalas'],
  anga: ['Maišytuvo anga', 'virsus'], smeige: ['Maišytuvo smeigė iš apačios', 'apacia'], galasK: ['Žarnelės galas – raudona žyma', 'ventiliai'], galasS: ['Žarnelės galas – mėlyna žyma', 'ventiliai'],
  skyle: ['Dugno anga iš viršaus', 'virsus'], skyleAp: ['Dugno anga iš apačios', 'sifonas'], voztGalas: ['Dugno vožtuvo sriegis', 'sifonas'], sifVerzle: ['Sifono veržlė', 'sifonas'], puodas: ['Sifono dugnas', 'sifonas'],
  svirtis: ['Maišytuvo svirtis', 'virsus'], purk: ['Purkštukas', 'virsus'], kamstis: ['Dugno vožtuvo dangtelis', 'virsus'], mlAp: ['Maišytuvo apačia', 'apacia'], palauk: ['Palaukti 15 minučių', 'sifonas'],
};
export const zonos = { ventiliai: 'Ventiliai', stalas: 'Stalas', virsus: 'Praustuvas', apacia: 'Po maišytuvu', sifonas: 'Sifonas' };

const uzsukta = (s) => !s.vent.K && !s.vent.S;
export function galimi(s, d) {
  const t = [];
  if (d === 'rankos') {
    t.push('ventK', 'ventS'); for (const p of ['K', 'S']) { if (s.ideta) t.push(s.zv[p] ? 'j' + s.zv[p].kur : 'galas' + p); else if (s.ml[p]) t.push('ml' + p); }
    if (s.ideta && (visosZv(s) || s.svirtis)) t.push('svirtis'); if (s.ideta && visosZv(s)) t.push('purk'); if (s.ideta && s.tvirt === null) t.push('anga'); if (s.tvirt !== null) t.push('smeige');
    if (s.vozt) t.push('kamstis'); if (s.vverzle !== null) t.push('skyleAp'); else if (s.vozt) t.push('skyle');
    if (s.sif) t.push('sifVerzle'); if (s.sif && !s.sif.tiesus) t.push('puodas'); if (s.bandyta.pilnas && uztektinaiSausa(s) && !s.z.laukta) t.push('palauk'); if (s.kug && !s.sif) t.push('sifGalas'); if (s.kibiras) t.push('grindys');
  }
  if (d === 'kibiras' && !s.kibiras) t.push('grindys');
  if (d === 'raktas') { for (const p of ['K', 'S']) { if (s.akle[p]) t.push('vent' + p); if (kasVentilyje(s, p)) t.push('j' + p); if (s.ml[p] && !s.ideta) t.push('ml' + p); } if (s.sif && !s.sif.tiesus) t.push('sifVerzle'); }
  if (d === 'vraktas' && s.tvirt !== null) t.push('smeige');
  if (d === 'gulsciukas') t.push('praustuvas');
  if (d === 'plovimo') for (const p of ['K', 'S']) if (!kasVentilyje(s, p)) t.push('vent' + p);
  if (d === 'popierius') { for (const p of ['K', 'S']) if (kasVentilyje(s, p)) t.push('j' + p); if (s.ideta) t.push('mlAp'); if (s.vverzle !== null) t.push('skyleAp'); if (s.sif && !s.sif.tiesus) t.push('sifVerzle'); }
  if (d === 'zarnele' && !s.ideta) for (const p of ['K', 'S']) if (!s.ml[p]) t.push('ml' + p);
  if (d === 'padas' && !s.pad && !s.ideta) t.push('mpad');
  if (d === 'maisytuvas' && !s.ideta) t.push('anga');
  if (d === 'tvirtinimas' && s.ideta && s.tvirt === null) t.push('smeige');
  if (d === 'tarpine' && s.ideta) for (const p of ['K', 'S']) if (!s.zv[p] && s.gt[p] !== 'sveika') t.push('galas' + p);
  if (d === 'vtarpine') { if (!s.vt.vir && !s.vozt) t.push('skyle'); if (s.vozt && !s.vt.ap && s.vverzle === null) t.push('skyleAp'); }
  if (d === 'voztuvas' && !s.vozt) t.push('skyle');
  if (d === 'vverzle' && s.vozt && s.vverzle === null) t.push('skyleAp');
  if (d === 'kugine' && !s.kug && !s.sif) t.push('sifGalas');
  if ((d === 'sifonas' || d === 'tiesus') && s.vozt && !s.sif) t.push('voztGalas');
  return t;
}
// Kodėl daiktas dabar niekur netinka
export function kodelNe(s, d) {
  const yra = 'Tai jau padaryta: ';
  switch (d) {
    case 'kibiras': return yra + 'kibiras stovi po jungtimis.';
    case 'raktas': return 'Raktui dar nėra veržlės: žarneles prie ventilių pirma prisuk ranka.';
    case 'vraktas': return 'Vamzdinis raktas veržia maišytuvo veržlę iš apačios, o jos dar nėra. Pirma įstatyk maišytuvą ir užsuk veržlę.';
    case 'plovimo': return 'Prie ventilių jau prijungtos žarnelės. Vamzdžius plauna prieš jas prijungiant.';
    case 'popierius': return 'Tikrinti dar nėra ko: pirma prijunk žarneles prie ventilių.';
    case 'zarnele': return s.ideta && !(s.ml.K && s.ml.S) ? 'Maišytuvas jau įstatytas, o žarneles į jį suka ant stalo.' : 'Abi žarnelės jau įsuktos į maišytuvą. Laisvus jų galus prie ventilių junk rankomis.';
    case 'padas': return s.pad ? 'Tarpinė jau uždėta ant maišytuvo pagrindo.' : 'Maišytuvas jau įstatytas. Tarpinę po juo deda prieš įstatant.';
    case 'maisytuvas': return 'Maišytuvas jau įstatytas į praustuvą.';
    case 'tvirtinimas': return s.ideta ? 'Maišytuvo veržlė jau užsukta.' : 'Šita veržlė laiko maišytuvą iš apačios. Pirma įstatyk maišytuvą į praustuvo angą.';
    case 'tarpine': return s.ideta ? 'Žarnelių veržlėse tarpinės jau yra.' : 'Tarpinės eina į žarnelių veržles prie ventilių. Pirma įstatyk maišytuvą su žarnelėmis į praustuvą.';
    case 'vtarpine': return 'Dugno vožtuvo tarpinės jau vietoje. Pakeisti jas galima tik išardžius vožtuvą.';
    case 'voztuvas': return 'Dugno vožtuvas jau įstatytas.';
    case 'vverzle': return s.vozt ? 'Dugno vožtuvo veržlė jau užsukta.' : 'Ši veržlė laiko dugno vožtuvą iš apačios. Pirma įstatyk vožtuvą į praustuvo angą.';
    case 'kugine': return s.sif ? 'Sifonas jau prisuktas. Kūginę tarpinę deda prieš prisukant.' : 'Kūginė tarpinė jau uždėta.';
    case 'sifonas': case 'tiesus': return s.sif ? 'Prie dugno vožtuvo jau prijungta nuoteka.' : 'Nėra prie ko prisukti: pirma į praustuvą įstatyk dugno vožtuvą.';
    default: return null;
  }
}
export function antri(s, d, t) { return d === 'rankos' && (t === 'galasK' || t === 'galasS') ? ['ventK', 'ventS'].filter((v) => !kasVentilyje(s, v.slice(4))) : null; }
const sukti = (o) => ({ tipas: 'sukti', zingsnis: 0.125, min: 0, max: 1.25, pradzia: 0, ...o });
export function parametras(s, v) {
  const p = v.t.slice(-1);
  if (v.d === 'zarnele') return sukti({ pav: 'Įsuk žarnelės antgalį ranka', min: -1, max: 0.25, pradzia: -1, pajuta: (x) => (x < -0.4 ? 'sukasi laisvai' : x < 0 ? 'sunkiau – žiedas liečia lizdą' : x < 0.2 ? 'atsirėmė' : 'ranka daugiau nesisuka'), mygtukas: 'Palikti taip' });
  if (v.d === 'raktas' && v.t[0] === 'j') { const z = kasVentilyje(s, p), jau = s.zv[z].sukta; return sukti({ pav: 'Kiek pasukti raktu', apie: 'Ranka jau užsukta iki galo. Raktu tik prispaudi tarpinę.', pajuta: (x) => pajuta(jau + x, SK.ventMin, SK.ventMax), mygtukas: 'Baigti veržti' }); }
  if (v.d === 'raktas' && v.t === 'sifVerzle') return sukti({ pav: 'Kiek pasukti raktu', pajuta: (x) => pajuta(s.sif.sukta + x, SK.rankaMin, 0.6), mygtukas: 'Baigti veržti' });
  if (v.d === 'vraktas') return sukti({ pav: 'Kiek pasukti vamzdiniu raktu', max: 1.5, pajuta: (x) => { x += s.tvirt; return x < SK.smMin ? 'maišytuvas dar sukiojasi' : x <= SK.smMax ? 'maišytuvas tvirtas' : 'keramika braška'; }, mygtukas: 'Baigti veržti' });
  if (v.d === 'vverzle') return sukti({ pav: 'Veržk ranka', max: 0.5, pajuta: (x) => (x < 0.1 ? 'tik priglausta' : x < 0.3 ? 'tarpinė spaudžiasi' : 'ranka daugiau nesisuka'), mygtukas: 'Baigti veržti' });
  if (v.d === 'rankos' && v.t === 'sifVerzle' && s.sif && !s.sif.tiesus && !s.sif.sukta) return sukti({ pav: 'Veržk ranka', max: 0.5, pajuta: (x) => (x < 0.1 ? 'tik užsukta' : x < 0.3 ? 'tarpinė spaudžiasi' : 'ranka daugiau nesisuka'), mygtukas: 'Baigti veržti' });
  if (v.d === 'kugine') return { tipas: 'pasirinkimas', pav: 'Kuriuo galu aukštyn – į jungtį?', variantai: [{ v: 'gerai', pav: 'Siauruoju galu į jungtį', apie: 'platus galas remiasi į veržlę', piesinys: 'kugis' }, { v: 'atvirksciai', pav: 'Plačiuoju galu į jungtį', apie: 'siauras galas remiasi į veržlę', piesinys: 'kugisA' }] };
  if (v.d === 'sifonas') return { tipas: 'slankiklis', pav: 'Kiek išvado galas prie sienos žemiau nei prie sifono', min: -6, max: 12, zingsnis: 1, pradzia: 0, vnt: 'mm', apie: 'Daugiau už nulį – galas prie sienos žemiau, ir vanduo teka į sieną.', rodyti: (x) => `nuolydis ${sk(W.nuolydis(x, SK.isvadoIlgis))} %`, gyvai: true, mygtukas: 'Prisukti ir įstatyti' };
  if (v.d === 'rankos' && v.t[0] === 'g' && v.t2) return { tipas: 'pasirinkimas', pav: 'Veržlę suki, o žarnelė ima suktis kartu. Ką darai?', variantai: [{ v: 'prilaiko', pav: 'Prilaikau žarnelę kita ranka', apie: 'sukasi tik veržlė' }, { v: 'sukasi', pav: 'Suku toliau', apie: 'žarnelė sukasi kartu' }] };
  if (v.d === 'rankos' && v.t.startsWith('vent') && !s.vent[p]) return { tipas: 'pasirinkimas', pav: 'Kaip atsukti ventilį?', variantai: [{ v: 'letai', pav: 'Iš lėto, žiūrėdamas į jungtis', apie: '' }, { v: 'staigiai', pav: 'Staigiai iki galo', apie: '' }] };
  return null;
}
const pajuta = (x, min, max) => (x < min ? 'dar lengva' : x <= max ? 'tarpinė prispausta' : x <= max + 0.25 ? 'labai sunku, veržlė girgžda' : 'per jėgą – kažkas traška');

export function atlikti(sena, v) {
  const s = kl(sena), iv = [];
  const ne = (tekstas) => ({ s: sena, ivykiai: [{ tipas: 'negalima', tekstas }] });
  const info = (tekstas) => iv.push({ tipas: 'info', tekstas }), klaida = (id, kita = {}) => iv.push({ tipas: 'klaida', id, ...kita });
  const ok = () => ({ s, ivykiai: iv });
  const { d, t, t2, kiek } = v, p = t.slice(-1);
  const keista = () => { s.sausa = {}; s.bandyta = {}; };
  // prieš ardant slėginę jungtį
  const poSlegiu = (z) => {
    if (s.vent[z] > 0) { klaida('neuzsuktas', { efektas: 'potvynis', vieta: z, rodmuo: `Pro atvirą ventilį esant ${SK.bar} bar per minutę išbėgtų apie ${Math.round(W.istekejimas(38, SK.bar))} l vandens${z === 'K' ? `, o karštas (apie ${SK.tK} °C) nudegintų` : ''}.` }); return true; }
    if (s.slegis[z]) { s.slegis[z] = false; if (!s.kibiras) klaida('beKibiro'); else info('Likęs vanduo ištekėjo į kibirą. Slėgio nebėra.'); }
    return false;
  };
  const lasa = (id, vieta, l) => klaida(id, { efektas: 'lasa', vieta, rodmuo: `Nuotėkis: ${W.nuotekioZodziai(l)}.` });
  const priezastis = (x) => {
    if (x === 'vozt') return !s.vt.vir || !s.vt.ap ? 'beVoztTarpines' : 'neuzverzta';
    if (x === 'sifonas') return !s.kug ? 'beKugines' : s.kug !== 'gerai' ? 'kugineAtvirksciai' : s.sif.sukta > 0.6 ? 'perverzta' : 'neuzverzta';
    if (x.startsWith('ml')) return s.ml[x.slice(2)].sveika ? 'zarneleLaisva' : 'zarneleReplemis';
    const z = kasVentilyje(s, x.slice(4)); return !s.gt[z] ? 'beTarpines' : s.gt[z] === 'sutraiskyta' ? 'perverzta' : 'neuzverzta';
  };

  if (d === 'rankos') {
    if (t === 'ventK' || t === 'ventS') {
      if (s.vent[p]) { s.vent[p] = 0; info(`Užsuktas ${PUSE[p]} vandens ventilis (sukama pagal laikrodžio rodyklę).`); return ok(); }
      if (!s.akle[p] && !kasVentilyje(s, p)) { klaida('atviras', { efektas: 'potvynis', vieta: p }); return ok(); }
      s.vent[p] = 1; s.slegis[p] = true; if (kiek === 'staigiai') klaida('staigiai');
      const n = nuotekiai(s); const z = kasVentilyje(s, p);
      for (const x of ['vent' + p, z && 'ml' + z]) if (x && n[x] > 0.35) lasa(priezastis(x), x, n[x]);
      if (z && !iv.some((i) => i.tipas === 'klaida')) info(`${p === 'K' ? 'Karšto' : 'Šalto'} vandens ventilis atsuktas, jungtyse ${SK.bar} bar. Dabar apžiūrėk jungtis sausu popieriumi.`);
      if (!z) info(`${p === 'K' ? 'Karšto' : 'Šalto'} vandens ventilis vėl atsuktas. Vandenį laiko tik aklė, už jos – ${SK.bar} bar.`);
      return ok();
    }
    if (t === 'jK' || t === 'jS') { const z = kasVentilyje(s, p); if (poSlegiu(p)) return ok(); s.zv[z] = null; s.gt[z] = null; keista(); info('Veržlė atsukta, sena tarpinė išimta.'); return ok(); }
    if (t === 'galasK' || t === 'galasS') {
      if (!t2) return ne('Pasirink ventilį, ant kurio suksi veržlę.');
      const q = t2.slice(4); if (s.akle[q]) return ne('Ant ventilio dar užsukta aklė – laikinas žalvarinis dangtelis, kuris neleidžia vandeniui bėgti. Pirma nusuk ją raktu.');
      if (s.vent[q]) { klaida('neuzsuktas', { efektas: 'potvynis', vieta: q }); return ok(); }
      s.zv[p] = { kur: q, sukta: 0, susukta: kiek === 'sukasi' }; keista(); info('Veržlė ranka užsukta iki galo.'); return ok();
    }
    if (t === 'mlK' || t === 'mlS') { s.ml[p] = null; info('Žarnelė išsukta iš maišytuvo.'); return ok(); }
    if (t === 'anga') { if (s.zv.K || s.zv.S) return ne('Žarnelės dar prisuktos prie ventilių. Pirma atjunk jas.'); s.ideta = false; s.gt = { K: null, S: null }; info('Maišytuvas iškeltas ant stalo.'); return ok(); }
    if (t === 'smeige') { if (s.zv.K || s.zv.S) return ne('Žarnelės dar prisuktos prie ventilių. Pirma atjunk jas.'); s.tvirt = null; keista(); info('Maišytuvo veržlė nusukta.'); return ok(); }
    if (t === 'svirtis') {
      if (s.svirtis) { s.svirtis = false; info('Maišytuvas uždarytas.'); return ok(); }
      if (!s.vent.K && !s.vent.S) { if (s.slegis.K || s.slegis.S) { s.slegis = { K: false, S: false }; info('Iš maišytuvo išbėgo likęs vanduo ir nustojo. Slėgis išleistas.'); } else info('Vanduo nebėga: ventiliai užsukti.'); return ok(); }
      if (!s.sif || !s.vozt) { klaida('beNuotekos', { efektas: 'potvynis', vieta: 'nuotakas' }); return ok(); }
      if (s.sif.tiesus) { klaida('beSifono'); return ok(); }
      if (!s.puodas) { klaida('beNuotekos', { efektas: 'potvynis', vieta: 'nuotakas' }); return ok(); }
      if (s.zv.K && s.zv.K.kur !== 'K') { klaida('sukeistos', { rodmuo: `Svirtis kairėje („karštas“) – iš čiaupo ${SK.tS} °C, dešinėje („šaltas“) – ${SK.tK} °C.` }); return ok(); }
      const q = srautas(s);
      if (s.kamstis) { s.dubuo = SK.dubuo; info(`Praustuvas pripildytas: ${SK.dubuo} l per ${Math.round(W.pilnejimoLaikas(SK.dubuo, q))} s, maišytuvas uždarytas.`); const n = nuotekiai(s); if (n.vozt > 0) { s.z.matyta = priezastis('vozt'); lasa(s.z.matyta, 'vozt', n.vozt); } return ok(); }
      s.svirtis = true; s.uztvara = SK.uztvara; if (s.purk === 'nuimtas') { s.z.nuplauta = true; if (s.nesvaru) s.nesvaru = 'purkstuke'; } else if (s.plauta.K && s.plauta.S && !s.z.nuplauta && !s.nesvaru) { klaida('purkstukas'); }
      if (!(s.plauta.K && s.plauta.S)) klaida('neplauta');
      if (s.purk === 'yra' && s.z.nuplauta) s.bandyta.srove = !s.nesvaru;
      info(`Teka ${sk(q)} l/min. Sifone susidarė ${SK.uztvara} mm vandens užtvara.`);
      const n = nuotekiai(s, true); for (const x of ['vozt', 'sifonas']) if (n[x] > 0.2) lasa(priezastis(x), x, n[x]);
      if (nuolydisProc(s) <= 0) klaida('priesnuolydis', { rodmuo: `Nuolydis ${sk(nuolydisProc(s))} %: vandens greitis vamzdyje – ${sk(W.nuotekuGreitis(28, nuolydisProc(s)), 2)} m/s, jis stovi.` });
      return ok();
    }
    if (t === 'purk') {
      if (s.svirtis) return ne('Pirma uždaryk maišytuvą.');
      if (s.purk === 'yra') { s.purk = 'nuimtas'; info(s.nesvaru ? 'Purkštukas nusuktas. Sietelyje pilna smėlio.' : 'Purkštukas nusuktas.'); } else { s.purk = 'yra'; if (s.nesvaru) info('Purkštukas išplautas ir prisuktas.'); else info('Purkštukas prisuktas.'); s.nesvaru = false; }
      return ok();
    }
    if (t === 'kamstis') {
      if (s.svirtis) return ne('Pirma uždaryk maišytuvą.');
      if (!s.kamstis) { s.kamstis = true; info('Dugno vožtuvas uždarytas.'); return ok(); }
      s.kamstis = false; if (!s.dubuo) { info('Dugno vožtuvas atidarytas.'); return ok(); }
      if (!s.sif || !s.puodas) { klaida('beNuotekos', { efektas: 'potvynis', vieta: 'nuotakas' }); s.dubuo = 0; return ok(); }
      const n = nuotekiai(s, true); s.dubuo = 0; s.uztvara = s.sif.tiesus ? 0 : SK.uztvara;
      for (const x of ['vozt', 'sifonas']) if (n[x] > 0) { if (x === 'vozt' && s.z.matyta === priezastis(x)) iv.push({ tipas: 'pasekme', efektas: 'lasa', vieta: x, tekstas: 'Kol praustuvas tuštėja, ta pati jungtis dar lašina. Vanduo išleistas – dabar ją galima ardyti.' }); else lasa(priezastis(x), x, n[x]); }
      if (s.uzkimsta) { info('Vanduo teka labai lėtai: sifono dugne pilna nuosėdų.'); return ok(); }
      s.bandyta.pilnas = true; info(`${SK.dubuo} l nubėgo per kelias sekundes – sifono jungtys gavo didžiausią apkrovą. Tikrink jas popieriumi.`); return ok();
    }
    if ((t === 'skyle' || t === 'skyleAp' && !s.sif) && s.dubuo) { s.dubuo = 0; klaida('pilnasArdomas', { efektas: 'potvynis', vieta: 'nuotakas', rodmuo: `${SK.dubuo} l vandens iš praustuvo išbėgo ant grindų.` }); }
    if (t === 'skyle') { s.vozt = false; s.vt.vir = false; info('Dugno vožtuvas ištrauktas.'); return ok(); }
    if (t === 'skyleAp') { if (s.sif) return ne('Pirma nusuk sifoną.'); s.vverzle = null; s.vt.ap = false; keista(); info('Dugno vožtuvo veržlė nusukta.'); return ok(); }
    if (t === 'sifVerzle') {
      if (!s.sif.tiesus && !s.sif.sukta && kiek !== undefined) { s.sif.sukta = kiek; keista(); info(kiek >= SK.rankaMin ? 'Sifono veržlė priveržta ranka.' : 'Veržlė tik užsukta.'); return ok(); }
      if (s.svirtis) return ne('Pirma uždaryk maišytuvą.'); if (s.uztvara > 0 && !s.kibiras) klaida('beKibiro'); else if (s.uztvara) info('Sifone buvęs vanduo išpiltas į kibirą.');
      s.sif = null; s.uztvara = 0; keista(); info('Sifonas nusuktas.'); return ok();
    }
    if (t === 'puodas') {
      if (s.svirtis) return ne('Pirma uždaryk maišytuvą.');
      if (s.puodas) { if (s.uztvara > 0 && !s.kibiras) klaida('beKibiro'); s.puodas = false; s.uztvara = 0; info(s.uzkimsta ? 'Sifono dugnas nusuktas: jame plaukai ir nuosėdos. Išvalyta.' : 'Sifono dugnas nusuktas, švarus.'); s.uzkimsta = false; keista(); } else { s.puodas = true; info('Sifono dugnas prisuktas su tarpine.'); }
      return ok();
    }
    if (t === 'sifGalas') { s.kug = null; info('Kūginė tarpinė nuimta.'); return ok(); }
    if (t === 'grindys') { s.kibiras = false; info('Kibiras patrauktas.'); return ok(); }
    if (t === 'palauk') {
      if (!s.bandyta.pilnas || !uztektinaiSausa(s)) return ne('Laukti verta tik tada, kai jungtys jau patikrintos popieriumi ir praustuvas kartą išleistas pilnas.');
      const n = nuotekiai(s, true), blogos = Object.keys(n).filter((x) => n[x] > 0); if (blogos.length) for (const x of blogos) lasa(priezastis(x), x, n[x]); else { s.z.laukta = true; info('Po 15 minučių popierius visur sausas.'); } return ok();
    }
  }
  if (d === 'kibiras') { s.kibiras = true; return ok(); }
  if (d === 'gulsciukas') { s.gulsc = true; iv.push({ tipas: 'rodmuo', prietaisas: 'Ruletė', tekstas: '0,80 m', taskai: ['praustuvas'] }); info('Burbuliukas viduryje, praustuvas nejuda. Viršus 0,80 m nuo grindų.'); return ok(); }
  if ((d === 'raktas' || d === 'vraktas') && kiek === 0) return ne('Raktas nepasuktas: veržlė liko kaip buvusi.');
  if (d === 'raktas') {
    if (t === 'ventK' || t === 'ventS') { if (poSlegiu(p)) return ok(); s.akle[p] = false; info(`Aklė nuo ${PUSE[p]} vandens ventilio nusukta.`); return ok(); }
    if (t === 'jK' || t === 'jS') {
      const z = kasVentilyje(s, p); if (s.vent[p] && s.gt[z] !== 'sutraiskyta' && s.zv[z].sukta + kiek <= SK.ventMax) { s.zv[z].sukta += kiek; keista(); info('Priveržta.'); return ok(); }
      s.zv[z].sukta += kiek; keista(); if (s.zv[z].sukta > SK.ventMax) { if (s.gt[z]) s.gt[z] = 'sutraiskyta'; } info(s.zv[z].sukta >= SK.ventMin ? 'Veržlė priveržta raktu.' : 'Veržlė beveik nepajudinta.'); return ok();
    }
    if (t === 'mlK' || t === 'mlS') { s.ml[p] = { sukta: 0.5, sveika: false }; info('Antgalis pasuktas raktu. Kažkas trakštelėjo.'); return ok(); }
    if (t === 'sifVerzle') { s.sif.sukta += kiek; keista(); if (s.sif.sukta > 0.6) klaida('perverzta', { rodmuo: 'Plastikinė veržlė įskilo.' }); else info(s.sif.sukta >= SK.rankaMin ? 'Sifono veržlė priveržta.' : 'Veržlė pasukta nedaug.'); return ok(); }
  }
  if (d === 'vraktas') { s.tvirt += kiek; keista(); if (s.tvirt > SK.smMax) { s.tvirt = SK.smMax; klaida('keramika'); } else info(s.tvirt >= SK.smMin ? 'Maišytuvas nebesisuka.' : 'Maišytuvą dar galima pasukti ranka.'); return ok(); }
  if (d === 'plovimo') {
    if (s.akle[p]) return ne('Ant ventilio dar užsukta aklė – laikinas žalvarinis dangtelis, kuris neleidžia vandeniui bėgti. Pirma nusuk ją raktu.');
    if (!s.kibiras) { klaida('beKibiro'); return ok(); }
    if (s.vent[p]) { klaida('neuzsuktas', { efektas: 'potvynis', vieta: p }); return ok(); }
    s.plauta[p] = true; iv.push({ tipas: 'pasekme', efektas: 'plovimas', vieta: p, tekstas: 'Iš pradžių bėgo rusvas vanduo su smėliu, paskui – švarus. Ventilis vėl užsuktas.' }); return ok();
  }
  if (d === 'popierius') {
    const x = { jK: 'ventK', jS: 'ventS', skyleAp: 'vozt', sifVerzle: 'sifonas' }[t];
    if (x === 'ventK' || x === 'ventS' || t === 'mlAp') if (!s.vent.K || !s.vent.S) return ne('Jungtyse nėra slėgio, todėl jos sausos bet kuriuo atveju. Pirma iš lėto atsuk abu ventilius.');
    if ((x === 'vozt' || x === 'sifonas') && !s.bandyta.pilnas) return ne('Nuotako jungtys tikrinamos tik išleidus pilną praustuvą: plona srovelė jų neapkrauna.');
    const n = nuotekiai(s, true), sar = t === 'mlAp' ? ['mlK', 'mlS'] : [x], bl = sar.filter((q) => n[q] > 0);
    if (bl.length) { lasa(priezastis(bl[0]), bl[0], n[bl[0]]); return ok(); }
    s.sausa[t] = true; iv.push({ tipas: 'pasekme', efektas: 'sausa', vieta: t, tekstas: 'Popierius sausas.' }); return ok();
  }
  if (d === 'zarnele') { s.ml[p] = { sukta: kiek, sveika: true }; info(kiek >= 0 ? 'Antgalis įsuktas iki atramos, žiedo nesimato.' : 'Antgalis dar neatsirėmė – matyti juodas žiedas.'); return ok(); }
  if (d === 'padas') { s.pad = true; return ok(); }
  if (d === 'maisytuvas') { if (!s.ml.K || !s.ml.S) return ne('Pirma įsuk abi žarneles: pastačius maišytuvą, lizdai atsidurs angoje ir jų nebepasieksi.'); s.ideta = true; return ok(); }
  if (d === 'tvirtinimas') { s.tvirt = 0; info('Guminis tarpiklis, poveržlė ir veržlė užmauti ant smeigės. Dar nepriveržta.'); return ok(); }
  if (d === 'tarpine') { s.gt[p] = 'sveika'; return ok(); }
  if (d === 'vtarpine') { if (t === 'skyle') s.vt.vir = true; else s.vt.ap = true; return ok(); }
  if (d === 'voztuvas') { s.vozt = true; return ok(); }
  if (d === 'vverzle') { s.vverzle = kiek; keista(); info(kiek >= SK.rankaMin ? 'Tarpinė lygiai prispausta per visą apskritimą.' : 'Veržlė tik priglausta.'); return ok(); }
  if (d === 'kugine') { s.kug = kiek; return ok(); }
  if (d === 'sifonas') { if (s.vverzle === null) return ne('Dugno vožtuvas dar neprisuktas iš apačios.'); s.sif = { nuleista: kiek, sukta: 0 }; s.puodas = true; keista(); info('Sifonas pakabintas, išvadas įstumtas į nuotako movą. Veržlę dar reikia priveržti.'); return ok(); }
  if (d === 'tiesus') { if (s.vverzle === null) return ne('Dugno vožtuvas dar neprisuktas iš apačios.'); s.sif = { tiesus: true }; keista(); return ok(); }
  return ne('Su šiuo daiktu čia nieko nepadarysi.');
}
const uztektinaiSausa = (s) => ['jK', 'jS', 'mlAp', 'skyleAp', 'sifVerzle'].every((x) => s.sausa[x]);

export const klaidos = {
  neuzsuktas: { pav: 'Vanduo neužsuktas prieš atjungiant', kritine: true, pasekme: 'Vanduo trykšta, užlieja patalpą ir kaimynus, karštas nudegina.', kodel: 'Vamzdyje vanduo suslėgtas. Vos atlaisvinus veržlę jis ieško kelio lauk, ir prisukti atgal prieš srovę labai sunku.', taisyti: 'Pirma užsuk abu ventilius, tada pakišk kibirą ir išleisk likusį slėgį.' },
  atviras: { pav: 'Atsuktas ventilis, prie kurio niekas neprijungta', kritine: true, pasekme: 'Pilna srovė bėga ant grindų.', kodel: 'Ventilį atsuk tik tada, kai ant jo prisukta ir priveržta žarnelė arba aklė.', taisyti: 'Užsuk ventilį, prijunk žarnelę ir tik tada atsuk.' },
  beKibiro: { pav: 'Nepakištas kibiras', pasekme: 'Vanduo ant grindų ir spintelės dugno.', kodel: 'Net užsukus ventilius vamzdyje, žarnelėse ir sifone lieka vandens.', taisyti: 'Kibirą pakišk prieš atsukdamas pirmą veržlę.' },
  sukeistos: { pav: 'Sukeistos karšto ir šalto vandens žarnelės', kritine: true, pasekme: 'Pasukus į „šaltą“ bėga karštas: galima nudegti.', kodel: 'Karštas visada kairėje, šaltas – dešinėje. Žmogus, o ypač vaikas, tuo pasitiki nežiūrėdamas.', taisyti: 'Užsuk ventilius ir sukeisk žarneles: raudona žyma – prie kairiojo ventilio.' },
  zarneleReplemis: { pav: 'Žarnelės antgalis veržtas raktu', pasekme: 'Suplėšytas antgalio žiedas: varva po maišytuvu, vanduo teka žarnele žemyn.', kodel: 'Antgalį sandarina guminis žiedas, o ne jėga. Pakanka įsukti ranka iki atramos.', taisyti: 'Išsuk, paimk naują žarnelę (arba žiedą) ir įsuk ranka.' },
  zarneleLaisva: { pav: 'Žarnelė maišytuve neįsukta iki galo', pasekme: 'Atsukus vandenį laša po maišytuvu.', kodel: 'Kol matyti juodas žiedas, jis neprispaustas ir nesandarina.', taisyti: 'Įsuk ranka, kol antgalis atsirems ir žiedo nebesimatys.' },
  susukta: { pav: 'Žarnelė susukta', kritine: true, pasekme: 'Pinta žarnelė nuolat įtempta ir laikui bėgant trūksta – butas užliejamas, kai nieko nėra namie.', kodel: 'Sukant veržlę pintinė sukasi kartu, jei jos neprilaikai. Susukta pintinė laiko daug mažiau.', taisyti: 'Atsuk veržlę, leisk žarnelei išsitiesti ir suk ją prilaikydamas.' },
  beTarpines: { pav: 'Žarnelės veržlėje nėra tarpinės', pasekme: 'Varva kad ir kaip veržtum.', kodel: 'Šią jungtį sandarina plokščia tarpinė, o ne sriegis.', taisyti: 'Užsuk ventilį, atsuk veržlę ir įdėk naują tarpinę.' },
  neuzverzta: { pav: 'Veržlė neužveržta', pasekme: 'Laša. Iš pradžių retai, todėl lengva nepastebėti.', kodel: 'Tarpinė sandarina tik tada, kai truputį suspausta.', taisyti: 'Priveržk dar truputį ir vėl patikrink popieriumi.' },
  perverzta: { pav: 'Veržlė perveržta', pasekme: 'Tarpinė sutraiškyta, veržlė gali įskilti; varvėti ima iš karto arba po kelių savaičių.', kodel: 'Raktas leidžia lengvai viršyti jėgą, kurios reikia minkštai tarpinei.', taisyti: 'Užsuk ventilį, atsuk, įdėk naują tarpinę ir veržk saikingai.' },
  neplauta: { pav: 'Vamzdžiai nepraplauti', pasekme: 'Smėlis ir drožlės patenka į maišytuvo kasetę: srovė silpsta, maišytuvas ima lašėti.', kodel: 'Po darbų vamzdžiuose beveik visada lieka nešvarumų.', taisyti: 'Prieš jungdamas žarneles kiekvieną ventilį trumpam atsuk į kibirą.' },
  purkstukas: { pav: 'Vanduo paleistas nenusukus purkštuko', pasekme: 'Paskutiniai nešvarumai įstringa smulkiame sietelyje.', kodel: 'Pirmą kartą vanduo leidžiamas be purkštuko, kad nešvarumai išbėgtų laisvai.', taisyti: 'Nusuk purkštuką, praleisk vandenį, išplauk ir prisuk.' },
  bePado: { pav: 'Po maišytuvu nėra tarpinės', pasekme: 'Vanduo nuo praustuvo sunkiasi pro angą į spintelę.', kodel: 'Maišytuvo tarpinė uždengia tarpą tarp metalo ir keramikos.', taisyti: 'Nuimk maišytuvą ir padėk tarpinę.' },
  maisytuvasSukiojasi: { pav: 'Maišytuvas neprisuktas', pasekme: 'Maišytuvas sukiojasi kartu su svirtimi ir ilgainiui atsuka žarneles.', kodel: 'Jį laiko tik veržlė iš apačios.', taisyti: 'Priveržk vamzdiniu raktu, kol ranka jo nebepasuksi.' },
  keramika: { pav: 'Perveržta prie keramikos', pasekme: 'Keramika įskilo.', kodel: 'Keramika kieta, bet trapi: metalinė poveržlė spaudžia mažą plotą.', taisyti: 'Veržk, kol maišytuvas nebesisuka, ir sustok.' },
  beVoztTarpines: { pav: 'Dugno vožtuvas be tarpinės', pasekme: 'Vanduo sunkiasi tarp keramikos ir metalo.', kodel: 'Reikia dviejų tarpinių: iš viršaus ir iš apačios. Tai dažna slapto lašėjimo vieta.', taisyti: 'Išardyk ir uždėk abi tarpines.' },
  beKugines: { pav: 'Sifono jungtis be kūginės tarpinės', pasekme: 'Leidžiant vandenį varva pro veržlę.', kodel: 'Sifono vamzdžius sandarina kūginė tarpinė, veržlė ją tik prispaudžia.', taisyti: 'Nusuk sifoną ir užmauk tarpinę.' },
  kugineAtvirksciai: { pav: 'Kūginė tarpinė uždėta atvirkščiai', pasekme: 'Laša, kai nuteka daug vandens.', kodel: 'Siaurasis galas turi įlįsti į jungtį kaip kamštis, o platus – atsiremti į veržlę.', taisyti: 'Nusuk veržlę ir apversk tarpinę.' },
  beSifono: { pav: 'Tiesus vamzdis vietoj sifono', kritine: true, pasekme: 'Į kambarį eina nuotekų dujos.', kodel: 'Sifone lieka vanduo – užtvara, pro kurią oras iš nuotakyno nepraeina. Ji turi būti bent 50 mm aukščio, o kai kuriems nevėdinamiems atvadams ir didesnė. Tiesiame vamzdyje vandens nelieka.', taisyti: 'Nuimk vamzdį ir prisuk sifoną.' },
  priesnuolydis: { pav: 'Išvadas be nuolydžio', pasekme: 'Vanduo vamzdyje stovi, kaupiasi nuosėdos ir kvapas.', kodel: 'Nuotekos teka tik savo svoriu, todėl vamzdis turi leistis nuotako link.', taisyti: 'Nusuk sifoną ir įstatyk taip, kad galas prie sienos būtų žemiau.' },
  beNuotekos: { pav: 'Vanduo paleistas, kai nuotakas neprijungtas', pasekme: 'Vanduo pro dugno angą bėga ant grindų.', kodel: 'Prieš atsukant vandenį visas kelias iki nuotako turi būti surinktas.', taisyti: 'Surink dugno vožtuvą ir sifoną.' },
  pilnasArdomas: { pav: 'Dugno vožtuvas ardomas, kai praustuvas pilnas', pasekme: 'Visas praustuvo vanduo per kelias sekundes išbėga į spintelę ir ant grindų.', kodel: 'Vandenį praustuve laiko tik šis vožtuvas. Atsukus jo veržlę, niekas nebelaiko.', taisyti: 'Pirma atidaryk dugno vožtuvą ir išleisk vandenį per surinktą sifoną, tik tada ardyk.' },
  staigiai: { pav: 'Ventilis atsuktas staigiai', pasekme: 'Hidraulinis smūgis trenkia per visas naujas jungtis, o nuotėkį pamatai per vėlai.', kodel: 'Lėtai atsukdamas spėji užsukti, jei kur nors ima bėgti.', taisyti: 'Suk po truputį ir žiūrėk į jungtis.' },
};

const V = (d, t, kiek, t2) => ({ d, t, ...(t2 && { t2 }), ...(kiek !== undefined && { kiek }) });
const sandaru = (s, x) => sanduros(s)[x]?.sandari;
// Atlaisvinimas prieš taisant: užsukti, išleisti slėgį, kibiras
const beSlegio = (s, tik) => (s.svirtis ? V('rankos', 'svirtis') : s.vent.K ? V('rankos', 'ventK') : s.vent.S ? V('rankos', 'ventS') : !s.kibiras ? V('kibiras', 'grindys') : tik);
const nuimtiSifona = (s) => (s.svirtis ? V('rankos', 'svirtis') : !s.kibiras ? V('kibiras', 'grindys') : !s.sif.tiesus && !s.sif.sukta && s.uztvara === 0 ? V('rankos', 'sifVerzle') : V('rankos', 'sifVerzle'));
const maisytuvasIsima = (s) => { for (const z of ['K', 'S']) if (s.zv[z]) return beSlegio(s, V('rankos', 'j' + s.zv[z].kur)); if (s.tvirt !== null) return V('rankos', 'smeige'); if (s.ideta) return V('rankos', 'anga'); return null; };
const zarnGerai = (s, z) => s.ml[z] && s.ml[z].sveika && s.ml[z].sukta >= 0;
const zvGerai = (s, z) => s.zv[z] && s.zv[z].kur === z && !s.zv[z].susukta && s.gt[z] === 'sveika' && sandaru(s, 'vent' + z);
const bandymas = (s) => s.z.baigta || false; void bandymas;
export const zingsniai = [
  { id: 'uzsukti', nr: [1], pav: 'Užsuk vandenį', zona: 'ventiliai', ka: 'Rankomis užsuk abu kampinius ventilius: karštą ir šaltą.', kodel: 'Vamzdžiuose vanduo suslėgtas. Atlaisvinus jungtį neužsukus, jis trykštų visa jėga, o karštas nudegintų.', tikrinti: 'Rankenėlės pasuktos iki galo pagal laikrodžio rodyklę.', atlikta: (s) => uzsukta(s) || (!s.akle.K && !s.akle.S && visosZv(s)), kitas: (s) => V('rankos', s.vent.K ? 'ventK' : 'ventS') },
  { id: 'slegis', nr: [1], pav: 'Išleisk slėgį į kibirą', zona: 'ventiliai', ka: 'Pakišk kibirą ir raktu nusuk akles – žalvarinius dangtelius – nuo abiejų ventilių.', kodel: 'Užsukus ventilį už jo dar lieka vandens ir slėgio. Kibire jam vieta, ant grindų – ne.', tikrinti: 'Likęs vanduo ištekėjo ir nustojo lašėti: ventiliai laiko.', atlikta: (s) => !s.akle.K && !s.akle.S, kitas: (s) => beSlegio(s, V('raktas', s.akle.K ? 'ventK' : 'ventS')) },
  { id: 'lygis', nr: [2], pav: 'Patikrink praustuvą', zona: 'virsus', ka: 'Uždėk gulsčiuką ant praustuvo krašto ir išmatuok aukštį.', kodel: 'Kreivame praustuve vanduo lieka vienoje pusėje, o judantis laužo sifono ir žarnelių jungtis.', tikrinti: 'Burbuliukas viduryje, praustuvas nejuda.', atlikta: (s) => s.gulsc, kitas: () => V('gulsciukas', 'praustuvas') },
  { id: 'plauti', nr: [3], pav: 'Praplauk vamzdžius', zona: 'ventiliai', ka: 'Užmauk plovimo žarną ant kiekvieno ventilio ir trumpam paleisk vandenį į kibirą.', kodel: 'Po darbų vamzdžiuose lieka smėlio, drožlių ir rūdžių. Jie subraižytų maišytuvo kasetę.', tikrinti: 'Bėga skaidrus vanduo be trupinių.', atlikta: (s) => s.plauta.K && s.plauta.S, kitas: (s) => { const z = !s.plauta.K ? 'K' : 'S'; if (kasVentilyje(s, z)) return beSlegio(s, V('rankos', 'j' + z)); if (!s.kibiras) return V('kibiras', 'grindys'); if (s.vent[z]) return V('rankos', 'vent' + z); return V('plovimo', 'vent' + z); } },
  { id: 'zarneles', nr: [4], pav: 'Įsuk žarneles į maišytuvą', zona: 'stalas', ka: 'Ant stalo ranka įsuk abi žarneles į maišytuvo lizdus, kol atsirems.', kodel: 'Antgalį sandarina guminis žiedas. Ranka pakanka, o raktas žiedą suplėšytų.', tikrinti: 'Juodo žiedo nebesimato, pintinė nesusisukusi.', atlikta: (s) => zarnGerai(s, 'K') && zarnGerai(s, 'S'), kitas: (s) => { const z = !zarnGerai(s, 'K') ? 'K' : 'S'; if (s.ideta) return maisytuvasIsima(s); return s.ml[z] ? V('rankos', 'ml' + z) : V('zarnele', 'ml' + z, 0.125); } },
  { id: 'maisytuvas', nr: [5], pav: 'Pastatyk maišytuvą', zona: 'virsus', ka: 'Uždėk maišytuvo tarpinę, prakišk žarneles pro angą ir pastatyk maišytuvą.', kodel: 'Tarpinė neleidžia vandeniui nuo praustuvo sunktis pro angą į apačią.', tikrinti: 'Snapelis virš dubens vidurio, tarpinė guli lygiai.', atlikta: (s) => s.pad && s.ideta, kitas: (s) => (!s.pad ? (s.ideta ? maisytuvasIsima(s) : V('padas', 'mpad')) : V('maisytuvas', 'anga')) },
  { id: 'tvirtinti', nr: [5], pav: 'Priveržk maišytuvą iš apačios', zona: 'apacia', ka: 'Ant smeigės užmauk guminį tarpiklį, poveržlę ir veržlę, tada priveržk vamzdiniu raktu.', kodel: 'Neprisuktas maišytuvas sukiojasi ir ilgainiui atsuka žarneles. Pervertus keramika skyla.', tikrinti: 'Ranka maišytuvo nebepasuksi.', atlikta: (s) => s.tvirt !== null && s.tvirt >= SK.smMin, kitas: (s) => (s.tvirt === null ? V('tvirtinimas', 'smeige') : V('vraktas', 'smeige', 0.5)) },
  { id: 'ventiliai', nr: [6], pav: 'Prijunk žarneles prie ventilių', zona: 'ventiliai', ka: 'Į veržles įdėk tarpines, karštą (raudoną) prisuk prie kairiojo ventilio, šaltą – prie dešiniojo. Ranka iki galo, tada raktu apie ketvirtį apsisukimo.', kodel: 'Karštas visada kairėje – žmonės tuo pasitiki. Tarpinei reikia tik lengvo suspaudimo: persukta ji sutrupa.', tikrinti: 'Žarnelės eina laisvu lanku, nesusuktos.', atlikta: (s) => zvGerai(s, 'K') && zvGerai(s, 'S'),
    kitas: (s) => { for (const z of ['K', 'S']) { const j = s.zv[z]; if (j && (j.kur !== z || j.susukta || s.gt[z] !== 'sveika')) return beSlegio(s, V('rankos', 'j' + j.kur)); } const z = !zvGerai(s, 'K') ? 'K' : 'S'; if (s.zv[z]) return V('raktas', 'j' + z, 0.25); if (s.gt[z] !== 'sveika') return V('tarpine', 'galas' + z); if (s.vent[z]) return V('rankos', 'vent' + z); return V('rankos', 'galas' + z, 'prilaiko', 'vent' + z); } },
  { id: 'voztuvas', nr: [7], pav: 'Įstatyk dugno vožtuvą', zona: 'virsus', ka: 'Uždėk viršutinę tarpinę, įstatyk vožtuvą, iš apačios uždėk antrą tarpinę ir veržlę. Veržk ranka.', kodel: 'Tarp keramikos ir metalo vanduo sunkiasi nematomai, todėl reikia tarpinės iš abiejų pusių.', tikrinti: 'Tarpinė prispausta lygiai per visą apskritimą.', atlikta: (s) => s.vozt && s.vt.vir && s.vt.ap && sandaru(s, 'vozt'),
    kitas: (s) => { if (!s.vozt) return !s.vt.vir ? V('vtarpine', 'skyle') : V('voztuvas', 'skyle'); if (s.vverzle !== null) return s.sif ? nuimtiSifona(s) : V('rankos', 'skyleAp'); if (!s.vt.vir) return V('rankos', 'skyle'); if (!s.vt.ap) return V('vtarpine', 'skyleAp'); return V('vverzle', 'skyleAp', 0.25); } },
  { id: 'sifonas', nr: [8], pav: 'Prijunk sifoną', zona: 'sifonas', ka: 'Užmauk kūginę tarpinę siauruoju galu į jungtį, prisuk sifoną ir įstatyk išvadą su nuolydžiu į sieną. Veržk ranka.', kodel: `Sifone liekantis vanduo užtveria kelią nuotekų dujoms. Šio sifono užtvara – ${SK.uztvara} mm.`, tikrinti: 'Išvado galas prie sienos žemiau, įkištas iki galo.', atlikta: (s) => s.sif && !s.sif.tiesus && s.sif.nuleista > 0 && s.kug === 'gerai' && sandaru(s, 'sifonas') && s.puodas,
    kitas: (s) => { if (s.sif && (s.sif.tiesus || s.sif.nuleista <= 0 || s.kug !== 'gerai' || s.sif.sukta > 0.6)) return s.sif.tiesus || s.sif.sukta ? nuimtiSifona(s) : V('rankos', 'sifVerzle', 0.25); if (s.sif && !s.puodas) return V('rankos', 'puodas'); if (s.sif) return s.sif.sukta ? V('raktas', 'sifVerzle', 0.125) : V('rankos', 'sifVerzle', 0.25); if (s.kug === 'atvirksciai') return V('rankos', 'sifGalas'); if (!s.kug) return V('kugine', 'sifGalas', 'gerai'); return V('sifonas', 'voztGalas', 4); } },
  { id: 'slegisBand', nr: [9], pav: 'Patikrink jungtis, kai vanduo atsuktas', zona: 'ventiliai', ka: 'Maišytuvą palik uždarytą. Iš lėto atsuk abu ventilius ir apžiūrėk jungtis sausu popieriumi.', kodel: 'Uždarytas maišytuvas laiko jungtis visu slėgiu. Ant popieriaus matyti net vienas lašas, kurio akis nepastebi.', tikrinti: 'Popierius sausas prie abiejų ventilių ir po maišytuvu.', atlikta: (s) => s.sausa.jK && s.sausa.jS && s.sausa.mlAp, kitas: (s) => (s.svirtis ? V('rankos', 'svirtis') : !s.vent.S ? V('rankos', 'ventS', 'letai') : !s.vent.K ? V('rankos', 'ventK', 'letai') : V('popierius', !s.sausa.jK ? 'jK' : !s.sausa.jS ? 'jS' : 'mlAp')) },
  { id: 'purkstukas', nr: [10], pav: 'Praplauk maišytuvą', zona: 'virsus', ka: 'Nusuk purkštuką, paleisk vandenį, uždaryk, prisuk purkštuką ir paleisk dar kartą.', kodel: 'Paskutiniai nešvarumai turi išbėgti laisvai, o ne įstrigti purkštuko sietelyje.', tikrinti: 'Srovė lygi, be trupinių ir purslų. Tikrame darbe dar pasuk svirtį: kairėje – karštas, dešinėje – šaltas.', atlikta: (s) => s.z.nuplauta && s.purk === 'yra' && !s.nesvaru && (s.bandyta.srove || s.bandyta.pilnas), kitas: (s) => (!s.puodas ? V('rankos', 'puodas') : s.kamstis ? V('rankos', 'kamstis') : s.svirtis ? V('rankos', 'svirtis') : (!s.z.nuplauta || s.nesvaru) && s.purk === 'yra' ? V('rankos', 'purk') : !s.z.nuplauta ? V('rankos', 'svirtis') : s.purk !== 'yra' ? V('rankos', 'purk') : V('rankos', 'svirtis')) },
  { id: 'pilnas', nr: [11], pav: 'Išbandyk pilnu praustuvu', zona: 'sifonas', ka: 'Uždaryk dugno vožtuvą, pripilk praustuvą, išleisk ir popieriumi patikrink dugno vožtuvą bei sifoną.', kodel: 'Plona srovelė sifono neapkrauna. Tik pilnas praustuvas parodo, ar jungtys laiko.', tikrinti: 'Popierius sausas, vanduo nubėga greitai.', atlikta: (s) => s.bandyta.pilnas && s.sausa.skyleAp && s.sausa.sifVerzle, kitas: (s) => (s.svirtis ? V('rankos', 'svirtis') : !s.puodas ? V('rankos', 'puodas') : !s.bandyta.pilnas ? (s.kamstis ? (s.dubuo ? V('rankos', 'kamstis') : V('rankos', 'svirtis')) : V('rankos', 'kamstis')) : V('popierius', !s.sausa.skyleAp ? 'skyleAp' : 'sifVerzle')) },
  { id: 'laukti', nr: [11], pav: 'Palauk ir patikrink dar kartą', zona: 'sifonas', ka: 'Palauk 15 minučių ir vėl apžiūrėk visas jungtis.', kodel: 'Lėtas lašėjimas pasimato ne iš karto. Uždaręs spintelę jį pastebėtum tik pagal pelėsį.', tikrinti: 'Popierius po sifonu be nė vienos dėmės.', atlikta: (s) => !!s.z.laukta && !s.svirtis && !s.dubuo && !!s.vent.K && !!s.vent.S, kitas: (s) => (s.svirtis ? V('rankos', 'svirtis') : s.dubuo ? V('rankos', 'kamstis') : !s.vent.S ? V('rankos', 'ventS', 'letai') : !s.vent.K ? V('rankos', 'ventK', 'letai') : uztektinaiSausa(s) ? V('rankos', 'palauk') : V('popierius', ['jK', 'jS', 'mlAp', 'skyleAp', 'sifVerzle'].find((x) => !s.sausa[x]))) },
];
// Kol praustuvas pilnas, dugno vožtuvo neardome: pirma vanduo išleidžiamas per sveiką, sandarų sifoną
{ const vz = zingsniai.find((z) => z.id === 'voztuvas'), sf = zingsniai.find((z) => z.id === 'sifonas'), k = vz.kitas;
  vz.kitas = (s) => { const v = k(s); return s.dubuo && v.d === 'rankos' && ['skyle', 'skyleAp', 'sifVerzle'].includes(v.t) ? (sf.atlikta(s) ? V('rankos', s.svirtis ? 'svirtis' : 'kamstis') : sf.kitas(s)) : v; }; }
// Kai reikia paleisti vandenį, o abu ventiliai užsukti, pirma atsukamas ventilis
const suVandeniu = (z) => ({ ...z, kitas: (s) => { const v = z.kitas(s); return v.t === 'svirtis' && !s.svirtis && !s.vent.K && !s.vent.S ? V('rankos', 'ventS', 'letai') : v; } });
zingsniai.forEach((z, i) => { zingsniai[i] = suVandeniu(z); });
const g = (id, pozymis, priezastis, taisymas, kur, keisti, pirma = []) => ({ id, pozymis, priezastis, taisymas, kur, zingsniai: [...pirma.map(suVandeniu), ...zingsniai],
  paruosti: (s) => { s.sausa = {}; s.bandyta = {}; s.z.laukta = false; s.kibiras = false; keisti(s); return s; } });
// pirmas iš nurodytų žingsnių, kurio darbas išardytas
const isardyta = (s, ...id) => id.map((x) => zingsniai.find((q) => q.id === x)).find((q) => !q.atlikta(s));
export const gedimai = [
  g('lasaVentilis', 'Laša prie šalto ventilio veržlės. Kas nors jau bandė veržti stipriau – nepadėjo.', 'Veržlėje nėra tarpinės: metalas remiasi į metalą.', 'Užsukti ventilį, pakišti kibirą, atsukti veržlę, įdėti tarpinę ir saikingai priveržti.', 'ventiliai', (s) => { s.gt.S = null; s.zv.S.sukta = 0.5; }),
  g('slapiaPoMaisytuvu', 'Po maišytuvu drėgna, vanduo žarnele sunkiasi žemyn, nors čiaupas uždarytas.', 'Karšto vandens žarnelės antgalis buvo veržtas raktu – suplyšęs sandarinimo žiedas.', 'Užsukti vandenį, nuimti maišytuvą, pakeisti žarnelę, įsukti ją ranka ir surinkti atgal.', 'apacia', (s) => { s.ml.K = { sukta: 0.5, sveika: false }; }),
  g('sifonasLasa', 'Šlapia po sifonu, bet tik tada, kai išleidžiamas pilnas praustuvas.', 'Kūginė sifono tarpinė uždėta atvirkščiai.', 'Pakišti kibirą, nusukti sifoną, apversti tarpinę siauruoju galu į jungtį ir surinkti.', 'sifonas', (s) => { s.kug = 'atvirksciai'; }),
  g('silpnaSrove', 'Iš maišytuvo bėga silpna, kreiva srovė, nors ventiliai atsukti iki galo.', 'Purkštuko sietelis užsikimšęs smėliu.', 'Nusukti purkštuką, praleisti vandenį, išplauti sietelį ir prisukti.', 'virsus', (s) => { s.nesvaru = true; s.z.nuplauta = false; }),
  g('kvapas', 'Iš praustuvo sklinda nuotekų kvapas. Juo ilgai niekas nesinaudojo.', 'Sifone nebėra vandens – užtvara išgaravo.', 'Paleisti vandenį, kad sifonas vėl prisipildytų, ir patikrinti, ar jis sandarus.', 'sifonas', (s) => { s.uztvara = 0; }, [{ id: 'uzpildyti', nr: [8], pav: 'Atkurk vandens užtvarą', zona: 'virsus', ka: 'Paleisk vandenį ir pažiūrėk į sifoną pjūvyje.', kodel: 'Kvapą sulaiko tik vanduo sifone. Jei jis dingsta vėl ir vėl, kaltas nuotakyno vėdinimas – tada kviečiamas santechnikas.', tikrinti: 'Sifone bent 50 mm vandens.', atlikta: (s) => s.uztvara >= SK.uztvaraMin, kitas: (s) => { // vanduo leidžiamas tik surinkus viską, kas buvo išardyta
    const z = isardyta(s, 'zarneles', 'maisytuvas', 'tvirtinti', 'ventiliai', 'voztuvas', 'sifonas'); return z ? z.kitas(s) : V('rankos', s.kamstis ? 'kamstis' : 'svirtis'); } }]),
  g('letaiBega', 'Vanduo iš praustuvo nubėga labai lėtai.', 'Sifono dugne susikaupė plaukų ir nuosėdų.', 'Pakišti kibirą, nusukti sifono dugną, išvalyti, prisukti ir išbandyti pilnu praustuvu.', 'sifonas', (s) => { s.uzkimsta = true; }, [{ id: 'isvalyti', nr: [8], pav: 'Išvalyk sifoną', zona: 'sifonas', ka: 'Pakišk kibirą ir nusuk sifono dugną.', kodel: 'Butelinio sifono dugnas tam ir atsukamas. Cheminio valiklio nereikia.', tikrinti: 'Dugnas švarus, vanduo nubėga greitai.', atlikta: (s) => !s.uzkimsta, kitas: (s) => (s.svirtis ? V('rankos', 'svirtis') : !s.kibiras ? V('kibiras', 'grindys') : !s.sif || s.sif.tiesus ? (isardyta(s, 'voztuvas') || isardyta(s, 'sifonas')).kitas(s) : V('rankos', 'puodas')) }]),
];
// Veiksmai be vietos vaizde: rodomi mygtuku šone
export const mygtukai = { palauk: 'Palaukti 15 minučių' };
export default { kodas: 'S1', mygtukai, pradine, daiktai, taikiniai, zonos, galimi, kodelNe, antri, parametras, atlikti, bukle, ispejimai, klaidos, zingsniai, gedimai };
