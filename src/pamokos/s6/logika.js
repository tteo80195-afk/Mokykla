// S6 – vonios trasavimas nuo stovo iki prietaisų. Gryna logika: planas, nuotekos, vandens linijos, bandymai.
import * as PZ from './piesiniai.js';

export const SK = {
  nuolMin: 1.8, nuolMax: 4.4, // cm metrui: praustuvo atvadas (STR, III sistema); trapo mažiausias – tikslinama
  ilgisMax: 3.0, alkunesMax: 2, // nevėdinamo praustuvo atvado ribos (STR)
  trapas: 80, // mm nuo gatavų grindų iki trapo išėjimo ašies – pamokos prielaida
  atsaka: 130, // mm nuo gatavų grindų iki stovo atšakos ašies – pamokos prielaida
  lankas: 80, // mm, 16 × 2 daugiasluoksnio lankas ranka (Uponor)
  laikikliai: 1.2, // m (Uponor)
  darbinis: 4, // bar – pamokos prielaida
  bandymo: 6, // 1,5 × darbinio
  kritimas: 0.6, // bar per 30 min
};
export const VIETOS = {
  A: { L: 0.4, alk: 0, pav: 'Vieta A – šalia stovo' },
  B: { L: 1.4, alk: 1, pav: 'Vieta B – sienos viduryje' },
  C: { L: 2.3, alk: 2, pav: 'Vieta C – tolimame kampe' },
  D: { L: 3.6, alk: 3, pav: 'Vieta D – prie priešingos sienos' },
};
export const PRIET = { W: 'WC', T: 'dušo trapas', P: 'praustuvas' };
const K = ['W', 'T', 'P'];
const didz = (t) => t[0].toUpperCase() + t.slice(1);
const kl = (o) => structuredClone(o), sk = (x, n = 1) => x.toFixed(n).replace('.', ',');

export const pradine = () => ({
  mat: { siena: false, stovas: false }, viet: { W: null, T: null, P: null }, nuol: { W: null, T: null, P: null }, aukstis: false,
  iv: { P: null, D: null }, schema: null, vanduo: true, ispeta: false,
  klota: { W: null, T: null, P: null }, tris: null, prav: false, lyg: { W: false, T: false, P: false },
  kol: false, lin: null, linBe: false, gofra: false, iesk: false, skyles: false, laik: null, jung: null, dur: false,
  slegis: null, lauk: false, sausa: false, rasta: false,
  pilta: { W: false, T: false, P: false }, movos: false, foto: null, uzd: false, ciaupas: false,
  ventP: true, kamstis: false, deme: false, meistras: false,
});

export const kritimas = (s) => Math.round(10 * VIETOS[s.viet.T].L * s.nuol.T); // mm
export const reikia = (s) => kritimas(s) + SK.trapas;
const nuolTinka = (k, i) => typeof i === 'number' && i >= SK.nuolMin && (k === 'T' || i <= SK.nuolMax);
const vietaTinka = (v) => VIETOS[v].L <= SK.ilgisMax && VIETOS[v].alk <= SK.alkunesMax; // nevėdinamo praustuvo atvado ribos
const planasTinka = (s, k) => !!s.viet[k] && nuolTinka(k, s.nuol[k]) && (k !== 'P' || vietaTinka(s.viet.P));
const klotaTinka = (s, k) => planasTinka(s, k) && nuolTinka(k, s.klota[k]) && (k !== 'T' || SK.trapas + Math.round(10 * VIETOS[s.viet.T].L * s.klota.T) <= SK.atsaka);
export const slegisGerai = (s) => s.slegis === SK.bandymo && s.lauk && s.sausa && s.jung === 'presas';
export const nuotekosGerai = (s) => K.every((k) => s.pilta[k]) && s.movos;

// Paslėptos klaidos
export function bukle(s) {
  const k = new Set();
  if (s.viet.W && s.viet.W !== 'A') k.add('wcToli');
  if (s.klota.P !== null && s.viet.P === 'D') k.add('ilga');
  for (const x of K) {
    const i = s.klota[x]; if (i === null) continue;
    if (i === 'be') k.add('beplano'); else if (!nuolTinka(x, i)) k.add('nuolydis');
    else if (x === 'T' && SK.trapas + Math.round(10 * VIETOS[s.viet.T].L * i) > SK.atsaka) k.add('netelpa');
  }
  if (s.tris === '87') k.add('status');
  if (s.lin !== null && (s.iv.P === 'sukeista' || s.iv.D === 'sukeista')) k.add('sukeisti');
  if (s.schema === 'be') k.add('beVentiliu');
  if (s.jung === 'sriegis' || (s.uzd && s.kol && !s.dur)) k.add('sriegine');
  if (s.lin !== null && s.lin < SK.lankas) k.add('sulenktas');
  if (s.lin !== null && s.linBe) k.add('beplano');
  if (s.laik !== null && s.laik > SK.laikikliai) k.add('laikikliai');
  if (s.slegis !== null && s.slegis !== SK.bandymo) k.add('bandSlegis');
  if (s.foto === 'arti') k.add('foto');
  if (s.uzd) {
    if (s.lin !== null && !s.gofra) k.add('beGofros');
    if (s.lin !== null && !slegisGerai(s)) k.add('beSlegio');
    if (K.some((x) => s.klota[x] !== null) && !nuotekosGerai(s)) k.add('beNuoteku');
    if (s.foto !== 'gerai' && s.foto !== 'arti') k.add('foto');
    if (s.klota.P !== null && !s.prav) k.add('bePravalos');
  }
  return [...k];
}
export const ispejimai = [];

export const daiktai = [
  { id: 'rankos', pav: 'Rankos', apie: 'ventiliams, dalims išimti, čiaupui atsukti' },
  { id: 'rulete', pav: 'Ruletė ir nivelyras', apie: 'vonia ir stovas' },
  { id: 'planas', pav: 'Milimetrinis popierius', apie: 'nuolydžiai, aukštis, schema' },
  { id: 'zymeklis', pav: 'Žymeklis ir siūlas', apie: 'įvadams ant sienos' },
  { id: 'ieskiklis', pav: 'Laidų ir vamzdžių ieškiklis', apie: 'prieš gręžiant' },
  { id: 'greztuvas', pav: 'Gręžtuvas', apie: 'laikiklių skylėms' },
  { id: 'pjuklas', pav: 'Pjūklas', apie: 'plastikiniams vamzdžiams' },
  { id: 'gulsciukas', pav: 'Gulsčiukas', apie: 'nuolydžiui tikrinti' },
  { id: 'siurblys', pav: 'Bandymo siurblys', apie: 'su manometru' },
  { id: 'laikrodis', pav: 'Laikrodis', apie: 'bandymo laikui' },
  { id: 'servetele', pav: 'Sausa servetėlė', apie: 'jungtims tikrinti' },
  { id: 'kibiras', pav: 'Kibiras vandens', apie: 'nuotekoms išbandyti' },
  { id: 'telefonas', pav: 'Telefonas fotografuoti', apie: 'trasoms' },
  { id: 'valiklis', pav: 'Valymo trosas', apie: 'per pravalą' },
  { id: 'wc', pav: 'WC', apie: '', detale: true },
  { id: 'trapas', pav: 'Dušo trapas', apie: '', detale: true },
  { id: 'praustuvas', pav: 'Praustuvas', apie: '', detale: true },
  { id: 'nuotakas', pav: 'Nuotekų vamzdžiai', apie: 'DN 50 ir DN 110', detale: true },
  { id: 'trisakis', pav: 'Nuotekų trišakis', apie: '', detale: true },
  { id: 'pravala', pav: 'Pravala', apie: '', detale: true },
  { id: 'kolektorius', pav: 'Kolektorius ar ventiliai', apie: 'paskirstymas', detale: true },
  { id: 'vamzdis', pav: 'Daugiasluoksnis vamzdis 16 mm', apie: '', detale: true },
  { id: 'gofra', pav: 'Gofruotas apsauginis vamzdis', apie: '', detale: true },
  { id: 'laikikliai', pav: 'Vamzdžių laikikliai', apie: '', detale: true },
  { id: 'jungtis', pav: 'Vamzdžio sujungimas', apie: 'grindyse', detale: true },
  { id: 'dureles', pav: 'Revizinės durelės', apie: '', detale: true },
  { id: 'apdaila', pav: 'Grindų apdaila', apie: 'betonas ir plytelės', detale: true },
];
const DAIKTAS = { W: 'wc', T: 'trapas', P: 'praustuvas' }, RAIDE = { wc: 'W', trapas: 'T', praustuvas: 'P' };
export const taikiniai = {
  siena: ['Sienos ilgis', 'planas'], stovas: ['Stovas', 'stovas'], aukstis: ['Aukščio skaičiavimas', 'stovas'], ventiliai: ['Buto ventiliai', 'stovas'],
  vA: ['Vieta A', 'planas'], vB: ['Vieta B', 'planas'], vC: ['Vieta C', 'planas'], vD: ['Vieta D', 'planas'],
  atvW: ['WC atvadas', 'planas'], atvT: ['Trapo atvadas', 'planas'], atvP: ['Praustuvo atvadas', 'planas'],
  sankirta: ['Atvadų sujungimas', 'planas'], pradzia: ['Atvado pradžia', 'planas'], movos: ['Nuotekų movos', 'planas'],
  ivadW: ['WC nuotako anga', 'planas'], ivadT: ['Trapo anga', 'planas'], ivadP: ['Praustuvo nuotako anga', 'planas'],
  grindys: ['Grindys', 'planas'], laikVieta: ['Laikiklių vietos', 'planas'], linijos: ['Vandens linijos', 'planas'], trasos: ['Visos trasos', 'planas'], danga: ['Grindų danga', 'planas'],
  ivP: ['Praustuvo įvadai', 'vanduo'], ivD: ['Dušo įvadai', 'vanduo'], schema: ['Vandens schema', 'vanduo'], kolVieta: ['Kolektoriaus vieta', 'vanduo'], ventKol: ['Praustuvo karšto ventilis', 'vanduo'],
  sujungimas: ['Vamzdžio sujungimas', 'vanduo'], manometras: ['Manometras', 'vanduo'], maisytuvas: ['Praustuvo maišytuvas', 'vanduo'], ispeti: ['Įspėti namiškius', 'visas'], meistras: ['Kviesti meistrą', 'visas'],
};
export const zonos = { planas: 'Planas', stovas: 'Stovas', vanduo: 'Vandens siena' };
export const mygtukai = { ispeti: 'Įspėti namiškius', meistras: 'Kviesti meistrą' };

export function galimi(s, d) {
  const t = [], at = !s.uzd;
  if (d === 'rankos') {
    t.push('ventiliai');
    if (!s.ispeta) t.push('ispeti');
    if (s.deme && !s.meistras) t.push('meistras');
    if (s.uzd) t.push('danga');
    if (s.kol) t.push('ventKol');
    if (s.kol && s.viet.P) t.push('maisytuvas');
    if (at) {
      for (const k of K) { if (s.viet[k] && s.klota[k] === null && s.lin === null) t.push('v' + s.viet[k]); if (s.klota[k] !== null) t.push('atv' + k); }
      if (s.tris) t.push('sankirta');
      if (s.lin !== null) t.push('linijos');
      if (s.laik !== null) t.push('laikVieta');
      if (s.jung) t.push('sujungimas');
      if (s.kol && s.lin === null) t.push('kolVieta');
    }
  }
  if (d === 'rulete' && at) t.push('siena', 'stovas');
  if (d in RAIDE && at) { const k = RAIDE[d]; if (!s.viet[k]) for (const v of 'ABCD') if (!K.some((x) => s.viet[x] === v)) t.push('v' + v); }
  if (d === 'planas' && at) {
    for (const k of K) if (s.viet[k] && s.klota[k] === null) t.push('atv' + k);
    if (s.viet.T && s.nuol.T !== null && s.klota.T === null) t.push('aukstis');
    if (!s.kol) t.push('schema');
  }
  if (d === 'zymeklis' && at && s.lin === null) { if (s.viet.P) t.push('ivP'); if (s.viet.T) t.push('ivD'); }
  if (d === 'greztuvas' || d === 'pjuklas') t.push('stovas');
  if (d === 'greztuvas' && at && !s.skyles) t.push('laikVieta');
  if (d === 'ieskiklis' && at) t.push('grindys');
  if (d === 'gulsciukas' && at) for (const k of K) if (s.klota[k] !== null) t.push('atv' + k);
  if (d === 'nuotakas' && at) for (const k of K) if (s.viet[k] && s.klota[k] === null) t.push('atv' + k);
  if (d === 'trisakis' && at && !s.tris && (s.klota.T !== null || s.klota.P !== null)) t.push('sankirta');
  if (d === 'pravala' && at && !s.prav && s.klota.P !== null) t.push('pradzia');
  if (d === 'valiklis' && s.prav) t.push('pradzia');
  if (d === 'kolektorius' && at && !s.kol) t.push('kolVieta');
  if (d === 'vamzdis' && at && s.kol && s.lin === null && s.viet.W && s.viet.T && s.viet.P) t.push('linijos');
  if (d === 'gofra' && at && s.lin !== null && !s.gofra) t.push('linijos');
  if (d === 'laikikliai' && at && s.skyles && s.lin !== null && s.laik === null) t.push('laikVieta');
  if (d === 'jungtis' && at && s.lin !== null && !s.jung) t.push('sujungimas');
  if (d === 'dureles' && s.kol && !s.dur) t.push('kolVieta');
  if (d === 'siurblys' && at && s.kol && s.lin !== null && s.jung) t.push('manometras');
  if (d === 'laikrodis' && at && s.slegis !== null && !s.lauk) t.push('manometras');
  if (d === 'servetele' && at) { if (s.jung) t.push('sujungimas'); if (K.some((k) => typeof s.klota[k] === 'number')) t.push('movos'); }
  if (d === 'kibiras') for (const k of K) if (typeof s.klota[k] === 'number') t.push('ivad' + k);
  if (d === 'telefonas' && at && (s.lin !== null || K.some((k) => s.klota[k] !== null))) t.push('trasos');
  if (d === 'apdaila' && at && (s.lin !== null || K.some((k) => s.klota[k] !== null))) t.push('danga');
  return t;
}
export const antri = () => null;
// Kodėl daiktas dabar niekur netinka
export function kodelNe(s, d) {
  if (galimi(s, d).length) return null;
  if (s.uzd && d !== 'dureles' && d !== 'valiklis') return 'Grindys jau uždengtos. Kad prieitum prie vamzdžių, pirma atverk dangą rankomis.';
  if (d in RAIDE) return s.viet[RAIDE[d]] ? `${didz(PRIET[RAIDE[d]])} jau pastatytas. Kad perkeltum, pirma išimk rankomis.` : 'Laisvų vietų nėra.';
  return ({
    planas: K.some((k) => s.viet[k]) || s.kol ? 'Planas užpildytas. Kad keistum nuolydį, pirma išimk tą vamzdį rankomis.' : 'Skaičiuoti dar nėra ko: pirma pastatyk prietaisus.',
    zymeklis: s.lin !== null ? 'Vandens linijos jau nutiestos: kad keistum įvadus, pirma išimk linijas rankomis.' : 'Pirma pastatyk praustuvą ar dušo trapą – įvadai žymimi prie jų.',
    greztuvas: 'Skylės jau išgręžtos.',
    gulsciukas: 'Nuotekų vamzdžių dar nėra ką tikrinti: pirma paklok juos.',
    nuotakas: K.every((k) => s.klota[k] !== null) ? 'Visi trys atvadai jau pakloti.' : 'Pirma pastatyk prietaisą – vamzdis tiesiamas nuo jo iki stovo.',
    trisakis: s.tris ? 'Trišakis jau įdėtas.' : 'Pirma paklok trapo ar praustuvo atvadą: nėra ko jungti.',
    pravala: s.prav ? 'Pravala jau įdėta.' : 'Pirma paklok praustuvo atvadą: pravala dedama jo pradžioje.',
    valiklis: 'Trosas leidžiamas per pravalą, o jos dar nėra.',
    kolektorius: 'Kolektorius ar ventiliai jau įrengti.',
    vamzdis: s.lin !== null ? 'Vandens linijos jau nutiestos.' : !s.kol ? 'Pirma įrenk kolektorių ar ventilius: linijos prasideda nuo jų.' : 'Pirma pastatyk visus tris prietaisus: kitaip nežinia, kur vesti linijas.',
    gofra: s.gofra ? 'Vamzdžiai jau gofruotame vamzdyje.' : 'Pirma nutiesk vandens linijas.',
    laikikliai: s.laik !== null ? 'Laikikliai jau pritvirtinti.' : !s.skyles ? 'Pirma išgręžk laikiklių skyles (prieš tai patikrink ieškikliu).' : 'Pirma nutiesk vandens linijas, kad būtų ką tvirtinti.',
    jungtis: s.jung ? 'Sujungimas jau padarytas.' : 'Pirma nutiesk vandens linijas.',
    dureles: s.dur ? 'Revizinės durelės jau įdėtos.' : 'Pirma įrenk kolektorių ar ventilius – durelės dedamos prie jų.',
    siurblys: 'Bandyti dar nėra ko: reikia kolektoriaus, nutiestų linijų ir baigto sujungimo.',
    laikrodis: s.lauk ? 'Bandymo laikas jau praėjo.' : 'Pirma pripumpuok sistemą siurbliu.',
    servetele: 'Tikrinti dar nėra ko: pirma padaryk sujungimą ar paklok nuotekas.',
    kibiras: 'Nėra kur pilti: pirma paklok nuotekų vamzdžius.',
    telefonas: 'Fotografuoti dar nėra ko: pirma nutiesk vamzdžius.',
    apdaila: 'Dengti dar nėra ko.',
  })[d] || 'Šiam daiktui dabar nėra darbo.';
}

export function parametras(s, v) {
  const { d, t } = v, k = t.slice(3);
  if (d === 'planas' && t.startsWith('atv')) {
    const q = VIETOS[s.viet[k]], riba = k === 'P' ? `Leidžiama ${sk(SK.nuolMin)}–${sk(SK.nuolMax)} cm metrui, ilgis iki ${sk(SK.ilgisMax)} m, alkūnių iki ${SK.alkunesMax}.` : k === 'T' ? `Ne mažiau kaip ${sk(SK.nuolMin)} cm metrui (tikslinama).` : `Pamokoje ${sk(SK.nuolMin)}–${sk(SK.nuolMax)} cm metrui (prielaida – tikslinama).`;
    return { tipas: 'slankiklis', pav: `Kokį nuolydį užrašysi: ${PRIET[k]}`, apie: `Atvado ilgis ${sk(q.L)} m, alkūnių ${q.alk}. ${riba}`, min: -1, max: 6, zingsnis: 0.5, pradzia: s.nuol[k] ?? 0, vnt: 'cm metrui', rodyti: (x) => (x < 0 ? 'atvirkščias: į prietaisą' : x === 0 ? 'gulsčiai' : `per ${sk(q.L)} m nusileidžia ${Math.round(10 * q.L * x)} mm`), piesinys: PZ.nuolydis, mygtukas: 'Užrašyti' };
  }
  if (d === 'planas' && t === 'aukstis') return { tipas: 'pasirinkimas', pav: `Kiek aukščio reikia trapo atvadui? Ilgis ${sk(VIETOS[s.viet.T].L)} m, nuolydis ${sk(s.nuol.T)} cm metrui, trapas ${SK.trapas} mm`, variantai: [
    { v: 'gerai', pav: `${kritimas(s)} + ${SK.trapas} = ${reikia(s)} mm`, apie: 'ilgis × nuolydis, plius trapo aukštis' }, { v: 'beTrapo', pav: `${kritimas(s)} mm`, apie: 'tik ilgis × nuolydis' }, { v: 'tikTrapas', pav: `${SK.trapas} mm`, apie: 'tik trapo aukštis' }] };
  if (d === 'planas' && t === 'schema') return { tipas: 'pasirinkimas', pav: 'Kaip paskirstysi vandenį prietaisams?', variantai: [{ v: 'kol', pav: 'Kolektorius: atskira linija kiekvienam prietaisui', apie: 'ventilis prie kiekvienos linijos' }, { v: 'tris', pav: 'Trišakiai ir ventilis prie kiekvieno prietaiso', apie: '' }, { v: 'be', pav: 'Trišakiai be ventilių: tik buto ventiliai', apie: 'mažiau dalių' }] };
  if (d === 'zymeklis') return { tipas: 'pasirinkimas', pav: 'Kaip pažymėsi įvadus, žiūrint į sieną?', variantai: [{ v: 'gerai', pav: 'Karštas kairėje, šaltas dešinėje', apie: 'abu viename aukštyje' }, { v: 'sukeista', pav: 'Šaltas kairėje, karštas dešinėje', apie: 'abu viename aukštyje' }] };
  if (d === 'vamzdis') return { tipas: 'slankiklis', pav: 'Kokiu spinduliu lenksi vamzdį ranka?', apie: 'Vamzdis 16 × 2 mm daugiasluoksnis.', min: 30, max: 160, zingsnis: 10, pradzia: 50, vnt: 'mm', rodyti: (x) => (x < SK.lankas ? 'lankas staigus' : 'lankas tolygus'), piesinys: PZ.lankas, mygtukas: 'Nutiesti taip' };
  if (d === 'laikikliai') return { tipas: 'slankiklis', pav: 'Kokiu atstumu dėsi laikiklius?', apie: 'Horizontali 16 mm vamzdžio trasa.', min: 0.4, max: 2, zingsnis: 0.2, pradzia: 1.6, vnt: 'm', rodyti: (x) => `kas ${sk(x)} m`, piesinys: PZ.laikikliai, mygtukas: 'Pritvirtinti' };
  if (d === 'jungtis') return { tipas: 'pasirinkimas', pav: 'Kokį sujungimą paliksi po grindimis?', variantai: [{ v: 'presas', pav: 'Presuojamą, kurią gamintojas leidžia paslėpti', apie: 'tos pačios sistemos' }, { v: 'sriegis', pav: 'Užveržiamą srieginę su veržle', apie: 'presavimo įrankio nereikia' }] };
  if (d === 'trisakis') return { tipas: 'pasirinkimas', pav: 'Kokiu kampu įjungsi trapo atvadą į bendrą?', variantai: [{ v: '45', pav: '45° trišakis ir 45° alkūnė', apie: 'įteka srovės kryptimi' }, { v: '87', pav: 'Vienas statmenas trišakis (apie 90°)', apie: 'mažiau dalių' }] };
  if (d === 'siurblys') return { tipas: 'slankiklis', pav: 'Iki kiek pripumpuosi bandydamas?', apie: `Pamokos darbinis slėgis – ${SK.darbinis} bar (prielaida – tikslinama). Bandymo slėgis – 1,5 karto didesnis, bet ne daugiau kaip 15 bar.`, min: 0, max: 16, zingsnis: 1, pradzia: s.slegis ?? 0, vnt: 'bar', rodyti: (x) => `manometras: ${x} bar`, piesinys: PZ.manometras, mygtukas: 'Palikti taip' };
  if (d === 'telefonas') return { tipas: 'pasirinkimas', pav: 'Kaip fotografuosi trasas?', variantai: [{ v: 'gerai', pav: 'Su rulete kadre: matyti kampas ir grindys', apie: 'ir išsaugoti planą' }, { v: 'arti', pav: 'Iš arti tik vamzdžius', apie: 'kad gerai matytųsi jungtys' }] };
  return null;
}

export function atlikti(sena, v) {
  const s = kl(sena), iv = [];
  const ne = (tekstas) => ({ s: sena, ivykiai: [{ tipas: 'negalima', tekstas }] });
  const info = (tekstas) => iv.push({ tipas: 'info', tekstas }), klaida = (id, kita = {}) => iv.push({ tipas: 'klaida', id, ...kita }), ok = () => ({ s, ivykiai: iv });
  const rodmuo = (prietaisas, tekstas, t) => iv.push({ tipas: 'rodmuo', prietaisas, tekstas, taskai: [t] });
  const { d, t, kiek } = v, k = t.slice(-1);
  if (!galimi(s, d).includes(t)) return ne(kodelNe(s, d) || 'Šiuo daiktu šioje vietoje dirbti negalima: paimk jį ir spausk pažymėtą tašką.');
  const vandensKeit = () => { s.slegis = null; s.lauk = false; s.sausa = false; s.rasta = false; s.foto = null; s.ciaupas = false; };
  const nuotKeit = (x) => { s.pilta[x] = false; s.movos = false; s.foto = null; };
  const slegyje = (vieta) => { if (s.vanduo) klaida('neuzsukta', { rodmuo: 'Buto ventiliai atsukti: vanduo veržiasi iš atviros vietos.', efektas: 'potvynis', vieta }); };

  if (d === 'rankos') return rankos(s, v, { iv, info, klaida, ok, rodmuo, vandensKeit, nuotKeit, slegyje });
  if (d === 'rulete') {
    s.mat[t] = true;
    if (t === 'siena') { rodmuo('Ruletė', '2,6 × 1,9 m', 'siena'); info('Išmatuota: vonia 2,6 × 1,9 m, langas galinėje sienoje, durys kairėje. Stovas – dešiniajame kampe.'); }
    else { rodmuo('Nivelyras', `${SK.atsaka} mm`, 'stovas'); info(`Stovo atšakos ašis – ${SK.atsaka} mm žemiau būsimų gatavų grindų (prielaida – tikslinama). Žemiau šio taško nuotako neprijungsi.`); }
    return ok();
  }
  if (d in RAIDE) {
    const x = RAIDE[d], q = t.slice(1); s.viet[x] = q; s.ciaupas = false;
    info(`${didz(PRIET[x])}: ${VIETOS[q].pav.replace('Vieta', 'vieta')}. Atvadas iki stovo – ${sk(VIETOS[q].L)} m, alkūnių ${VIETOS[q].alk}.${x === 'W' && q !== 'A' ? ' WC statomas arčiausiai stovo: čia storam vamzdžiui atvadas per ilgas.' : ''}`);
    return ok();
  }
  if (d === 'planas') {
    if (t === 'schema') { s.schema = kiek; if (kiek === 'be') klaida('beVentiliu', { rodmuo: 'Plane nė vienam prietaisui nėra atskiro ventilio.' }); else info(kiek === 'kol' ? 'Schema: kolektorius, kiekvienam prietaisui sava linija ir ventilis.' : 'Schema: trišakiai, prie kiekvieno prietaiso ventilis.'); return ok(); }
    if (t === 'aukstis') {
      if (kiek !== 'gerai') { s.aukstis = false; klaida('skaiciavimas', { rodmuo: kiek === 'beTrapo' ? 'Pamirštas trapo aukštis.' : 'Pamirštas vamzdžio nuolydis.' }); return ok(); }
      s.aukstis = reikia(s) <= SK.atsaka; rodmuo('Planas', `${reikia(s)} iš ${SK.atsaka} mm`, 'aukstis');
      info(s.aukstis ? 'Telpa: trapo atvadas pasieks stovo atšaką.' : Math.round(10 * VIETOS[s.viet.T].L * SK.nuolMin) + SK.trapas > SK.atsaka ? 'Netelpa net mažiausiu nuolydžiu: perkelk dušą arčiau stovo. Kitaip reikėtų padėklo.' : 'Netelpa: perkelk dušą arčiau stovo arba mažink nuolydį (ne žemiau mažiausio). Kitaip reikėtų padėklo.'); return ok();
    }
    const x = t.slice(3); s.nuol[x] = kiek; if (x === 'T') s.aukstis = false;
    const q = VIETOS[s.viet[x]], tinka = planasTinka(s, x);
    if (x === 'W' && s.viet.W !== 'A') { info(`WC: ${sk(q.L)} m, ${sk(kiek)} cm metrui – užrašyta, bet WC per toli nuo stovo: perkelk jį į vietą šalia stovo.`); return ok(); }
    info(tinka ? `${didz(PRIET[x])}: ${sk(q.L)} m, ${sk(kiek)} cm metrui, alkūnių ${q.alk} – užrašyta, telpa į ribas.` : x === 'P' && (q.L > SK.ilgisMax || q.alk > SK.alkunesMax) ? `${sk(q.L)} m ir ${q.alk} alkūnės – netelpa į nevėdinamo atvado ribas (${sk(SK.ilgisMax)} m, ${SK.alkunesMax}). Perkelk praustuvą arčiau.` : `Užrašyta ${sk(kiek)} cm metrui – netelpa į ribas. Prieš klodamas vamzdį pataisyk.`);
    return ok();
  }
  if (d === 'zymeklis') { const x = t === 'ivP' ? 'P' : 'D'; s.iv[x] = kiek; if (kiek === 'sukeista') info('Pažymėta: šaltas kairėje, karštas dešinėje. Patikrink, ar taip turi būti – kol linijos nenutiestos, žymas gali perbraižyti.'); else info('Pažymėta: karštas kairėje, šaltas dešinėje, viename aukštyje.'); return ok(); }
  if (d === 'greztuvas' || d === 'pjuklas') {
    if (t === 'stovas') { klaida('stovas', { rodmuo: 'Stovas pažeistas: iš jo bėga kaimynų nuotekos.', efektas: 'potvynis', vieta: 'stovas' }); return ok(); }
    if (!s.iesk) klaida('grezta', { rodmuo: 'Gręžta aklai: kas po grąžtu, nežinia.' }); else info('Laikiklių skylės išgręžtos patikrintose vietose.');
    s.skyles = true; return ok();
  }
  if (d === 'ieskiklis') { s.iesk = true; rodmuo('Ieškiklis', 'gręžimo taškuose tuščia', 'grindys'); info('Laikiklių vietose laidų ir vamzdžių nėra.'); return ok(); }
  if (d === 'gulsciukas') {
    const x = t.slice(3), i = s.klota[x];
    s.lyg[x] = nuolTinka(x, i);
    rodmuo('Gulsčiukas', i === 'be' ? 'vamzdis kreivas' : i < 0 ? 'aukštesnis stovo galas' : i === 0 ? 'guli gulsčiai' : i < SK.nuolMin ? 'nuolydis per mažas' : x !== 'T' && i > SK.nuolMax ? 'nuolydis per didelis' : 'aukštesnis prietaiso galas', t);
    if (!nuolTinka(x, i)) klaida(i === 'be' ? 'beplano' : 'nuolydis', { rodmuo: 'Vanduo šiame vamzdyje nenutekės kaip reikia.' }); else info(`${didz(PRIET[x])}: burbuliukas pasislinkęs į prietaiso pusę – nuolydis į stovą.`);
    return ok();
  }
  if (d === 'nuotakas') {
    const x = t.slice(3); nuotKeit(x); s.lyg[x] = false;
    const truksta = [!s.mat.siena && 'sienos neišmatuotos rulete', !s.mat.stovas && 'stovo atšakos aukštis neišmatuotas nivelyru', s.nuol[x] === null && 'šio atvado nuolydis neužrašytas plane'].filter(Boolean);
    if (truksta.length) { s.klota[x] = 'be'; klaida('beplano', { rodmuo: `Vamzdis netelpa ir kertasi su kitais. Plane trūksta: ${truksta.join('; ')}. Papildęs planą, šį vamzdį išimk ir paklok iš naujo.` }); return ok(); }
    s.klota[x] = s.nuol[x]; info(`${didz(PRIET[x])}: vamzdis DN ${x === 'W' ? 110 : 50} paklotas, nuolydis ${sk(s.nuol[x])} cm metrui, kaip plane.${nuolTinka(x, s.nuol[x]) ? '' : ' Bet plane užrašytas nuolydis netelpa į ribas: išimk vamzdį, pataisyk planą ir paklok iš naujo.'}`); return ok();
  }
  if (d === 'trisakis') { s.tris = kiek; perdarytos(s); if (kiek === '87') klaida('status', { rodmuo: 'Trišakis stovi statmenai srovei.' }); else info('Atvadai sujungti 45° trišakiu ir 45° alkūne, srovės kryptimi.'); return ok(); }
  if (d === 'pravala') { s.prav = true; perdarytos(s); info('Pravala įdėta atvado pradžioje, jos dangtelis liks pasiekiamas.'); return ok(); }
  if (d === 'valiklis') { if (s.kamstis) { s.kamstis = false; s.pilta.P = false; info('Trosas pro pravalą ištraukė kamštį.'); } else info('Atvade kliūčių nerasta.'); return ok(); }
  if (d === 'kolektorius') {
    if (!s.schema) { klaida('beplano', { rodmuo: 'Schemos dar nėra: nežinia, kiek linijų ir ventilių reikės.' }); return ok(); }
    slegyje('kolVieta'); s.kol = true; vandensKeit(); info(s.schema === 'kol' ? 'Kolektorius pritvirtintas ir prijungtas po buto ventilių.' : 'Paskirstymas su trišakiais prijungtas po buto ventilių.'); return ok();
  }
  if (d === 'vamzdis') {
    slegyje('kolVieta'); s.lin = kiek; s.linBe = !s.iv.P || !s.iv.D; vandensKeit();
    if (kiek < SK.lankas) klaida('sulenktas', { rodmuo: 'Lankas suplokštėjo ir pabalo.' });
    if (s.iv.P === 'sukeista' || s.iv.D === 'sukeista') klaida('sukeisti', { rodmuo: 'Linijos nutiestos pagal sukeistas žymas: šaltas kairėje, karštas dešinėje.' });
    if (s.linBe) klaida('beplano', { rodmuo: 'Įvadų vietos nepažymėtos: linijos baigiasi ne ten.' });
    if (kiek >= SK.lankas) info(`Vandens linijos nutiestos tiesiomis atkarpomis, lankų spindulys ${kiek} mm.`); return ok();
  }
  if (d === 'gofra') { s.gofra = true; vandensKeit(); info('Vamzdžiai grindyse įverti į gofruotą apsauginį vamzdį.'); return ok(); }
  if (d === 'laikikliai') { s.laik = kiek; s.foto = null; if (kiek > SK.laikikliai + 1e-6) klaida('laikikliai', { rodmuo: 'Vamzdis tarp laikiklių kyla ir slankioja.' }); else info(`Laikikliai pritvirtinti kas ${sk(kiek)} m.`); return ok(); }
  if (d === 'jungtis') { slegyje('sujungimas'); s.jung = kiek; vandensKeit(); if (kiek === 'sriegis') klaida('sriegine', { rodmuo: 'Veržlė liks po betonu: paveržti nebebus kaip.' }); else info('Sujungimas supresuotas tos pačios sistemos jungtimi.'); return ok(); }
  if (d === 'dureles') { s.dur = true; info('Prie kolektoriaus ir ventilių palikta spintelė su revizinėmis durelėmis.'); return ok(); }
  if (d === 'siurblys') {
    slegyje('manometras'); s.slegis = kiek; s.lauk = false; s.sausa = false; s.rasta = false;
    rodmuo('Manometras', `${kiek} bar`, 'manometras');
    if (kiek !== SK.bandymo) klaida('bandSlegis', { rodmuo: kiek < SK.bandymo ? 'Slėgis per mažas: nesandari vieta gali nepasirodyti.' : 'Slėgis per didelis šiai sistemai.' }); else info(`Sistema pripildyta ir pripumpuota iki ${kiek} bar. Dabar palauk.`);
    return ok();
  }
  if (d === 'laikrodis') {
    s.lauk = true; const krito = s.jung === 'presas' ? 0.2 : 1.8;
    if (s.slegis !== SK.bandymo) { rodmuo('Manometras po 30 min', `${sk(Math.max(0, s.slegis - krito))} bar`, 'manometras'); info(`Bandyta ${s.slegis} bar, o reikia ${SK.bandymo} bar – toks bandymas nieko neįrodo. Pripumpuok iki ${SK.bandymo} bar ir palauk iš naujo.`); return ok(); }
    rodmuo('Manometras po 30 min', `${sk(Math.max(0, s.slegis - krito))} bar`, 'manometras');
    info(krito <= SK.kritimas ? `Kritimas ${sk(krito)} bar – neviršija ${sk(SK.kritimas)} bar. Dar patikrink jungtį servetėle.` : `Slėgis nukrito ${sk(krito)} bar – daugiau kaip ${sk(SK.kritimas)} bar. Kažkur nesandaru.`); return ok();
  }
  if (d === 'servetele') {
    if (t === 'movos') {
      if (!K.every((x) => s.pilta[x])) { info('Sausa, bet ne į visus atvadus dar įpylei vandens – tai nieko neįrodo.'); return ok(); }
      s.movos = true; info('Visos nuotekų movos sausos, vanduo nubėgo be gurguliavimo.'); return ok();
    }
    if (s.slegis === null) { info('Sausa, bet slėgio dar nėra – tai nieko neįrodo.'); return ok(); }
    if (s.jung !== 'presas') { s.rasta = true; iv.push({ tipas: 'info', tekstas: 'Servetėlė šlapia: nesandarus sujungimas. Jį reikia perdaryti.', efektas: 'lasa', vieta: 'sujungimas' }); return ok(); }
    if (!s.lauk) { info('Sausa, bet dar per anksti: palauk, kol praeis bandymo laikas.'); return ok(); }
    if (s.slegis !== SK.bandymo) { info(`Sausa, bet bandyta ${s.slegis} bar, o reikia ${SK.bandymo} bar – tai nieko neįrodo.`); return ok(); }
    s.sausa = true; info('Sujungimas sausas, slėgis išsilaikė. Bandymo rodmenis užrašyk plane.'); return ok();
  }
  if (d === 'kibiras') {
    const x = t.slice(4), i = s.klota[x];
    if (s.kamstis) { iv.push({ tipas: 'info', tekstas: 'Vanduo nenubėga ir kyla dušo trape: atvadas užsikimšęs žemiau sujungimo.', efektas: 'kyla' }); return ok(); }
    if (!nuolTinka(x, i)) { klaida('nuolydis', { rodmuo: 'Vanduo vamzdyje stovi.', efektas: 'stovi', vieta: 'atv' + x }); return ok(); }
    if (x === 'T' && SK.trapas + Math.round(10 * VIETOS[s.viet.T].L * i) > SK.atsaka) { klaida('netelpa', { rodmuo: 'Vanduo iki stovo nenubėga ir lieka trape: aukščio nepakanka.', efektas: 'kyla' }); return ok(); }
    if (x === 'P' && s.viet.P === 'D') { klaida('ilga', { rodmuo: 'Gurgia: sifoną ištraukia.', efektas: 'kyla' }); return ok(); }
    s.pilta[x] = true; iv.push({ tipas: 'info', tekstas: `${didz(PRIET[x])}: vanduo nubėgo į stovą be gurguliavimo.`, efektas: 'pila', vieta: t }); return ok();
  }
  if (d === 'telefonas') { s.foto = kiek; if (kiek === 'arti') klaida('foto', { rodmuo: 'Nuotraukose nematyti, kiek iki kampo ir grindų.' }); else info('Trasos nufotografuotos su rulete kadre, planas išsaugotas.'); return ok(); }
  if (d === 'apdaila') {
    s.uzd = true; s.ciaupas = false;
    if (s.lin !== null && !slegisGerai(s)) klaida('beSlegio', { rodmuo: 'Vamzdžiai po betonu, o slėgio bandymas neatliktas.' });
    else info(`Grindys išlietos ir išklijuotos plytelėmis.${s.prav ? ' Pravalos dangtelis liko matomas.' : ''}`); return ok();
  }
  return ne('Šiuo daiktu šioje vietoje dirbti negalima.');
}

function rankos(s, v, { iv, info, klaida, ok, rodmuo, vandensKeit, nuotKeit, slegyje }) {
  const { t } = v;
  if (s.deme && /^(danga$|linijos$|sujungimas$|kolVieta$|sankirta$|atv)/.test(t)) klaida('ardymas', { rodmuo: 'Ardoma spėjant: kur nuotėkis, nežinia. Užsuk vandenį, kviesk meistrą ir nieko neardyk.' });
  // įspėti prasminga prieš užsukant; avarijoje („dėmė“) vanduo stabdomas iš karto
  if (t === 'ventiliai' && s.vanduo && !s.ispeta && !s.deme) klaida('neispeta', { rodmuo: 'Užsukai neįspėjęs: kažkas namuose staiga liko be vandens.' });
  if (t === 'ventiliai') { s.vanduo = !s.vanduo; s.ciaupas = false; if (s.vanduo && s.lin !== null && !s.jung) { klaida('neuzsukta', { rodmuo: 'Atsukta, kol linijos sujungimas nebaigtas: vanduo veržiasi grindyse.', efektas: 'potvynis', vieta: 'sujungimas' }); return ok(); } if (s.vanduo && s.kol && s.lin === null) { klaida('neuzsukta', { rodmuo: 'Atsukta, kai prie paskirstymo nėra linijų: vanduo bėga pro atvirus galus.', efektas: 'potvynis', vieta: 'kolVieta' }); return ok(); } info(s.vanduo ? 'Buto šalto ir karšto vandens ventiliai atsukti.' : 'Buto šalto ir karšto vandens ventiliai užsukti. Stovo ventilių ir skaitiklių plombų neliesk.'); return ok(); }
  if (t === 'ispeti') { s.ispeta = true; info('Namiškiai įspėti: kurį laiką vandens nebus.'); return ok(); }
  if (t === 'meistras') { s.meistras = true; info(s.vanduo ? 'Meistras iškviestas. Iki jo atvykimo užsuk buto ventilius ir nieko neardyk.' : 'Meistras iškviestas. Iki jo atvykimo vandens neatsuk ir nieko neardyk.'); return ok(); }
  if (t === 'danga') { s.uzd = false; s.ciaupas = false; info('Danga atverta – vamzdžiai vėl pasiekiami.'); return ok(); }
  if (t === 'ventKol') { s.ventP = !s.ventP; s.ciaupas = false; info(s.ventP ? 'Praustuvo karšto vandens ventilis atsuktas iki galo.' : 'Praustuvo karšto vandens ventilis užsuktas.'); return ok(); }
  if (t === 'maisytuvas') {
    if (!s.vanduo) { info('Nieko nebėga: buto ventiliai užsukti.'); return ok(); }
    if (s.lin === null) { info('Nieko nebėga: iki maišytuvo dar nėra linijų.'); return ok(); }
    if (s.iv.P === 'sukeista') { klaida('sukeisti', { rodmuo: 'Atsukus šaltą bėga karštas.', efektas: 'garas' }); return ok(); }
    if (!s.ventP) { iv.push({ tipas: 'info', tekstas: 'Karštas vos bėga. Patikrink praustuvo ventilį kolektoriuje.', efektas: 'silpnai' }); return ok(); }
    s.ciaupas = s.uzd; rodmuo('Maišytuvas', 'abu bėga', 'maisytuvas'); info(s.uzd ? 'Abu srautai stiprūs: karštas kairėje, šaltas dešinėje.' : 'Vanduo bėga, karštas kairėje, šaltas dešinėje. Galutinai patikrinsi uždengęs grindis.'); return ok();
  }
  if (t === 'linijos') { slegyje('kolVieta'); s.lin = null; s.linBe = false; s.gofra = false; s.laik = null; s.jung = null; vandensKeit(); info('Vandens linijos išimtos.'); return ok(); }
  if (t === 'laikVieta') { s.laik = null; s.foto = null; info('Laikikliai nuimti.'); return ok(); }
  if (t === 'sujungimas') { slegyje('sujungimas'); s.jung = null; vandensKeit(); info('Sujungimas išpjautas, galai paruošti iš naujo.'); return ok(); }
  if (t === 'kolVieta') { slegyje('kolVieta'); s.kol = false; s.dur = false; vandensKeit(); info('Kolektorius ar ventiliai nuimti.'); return ok(); }
  if (t === 'sankirta') { s.tris = null; perdarytos(s); info('Trišakis išimtas.'); return ok(); }
  if (t.startsWith('atv')) {
    const x = t.slice(3); s.klota[x] = null; s.lyg[x] = false; nuotKeit(x); if (x === 'P') s.kamstis = false;
    const buvo = s.prav; if (s.klota.T === null && s.klota.P === null) s.tris = null; if (s.klota.P === null) s.prav = false;
    info(`${didz(PRIET[x])}: atvadas išimtas.${buvo && !s.prav ? ' Kartu išimta ir pravala – paklojęs vamzdį įdėk ją iš naujo.' : ''}`); return ok();
  }
  const x = K.find((q) => s.viet[q] === t.slice(1));
  s.viet[x] = null; s.nuol[x] = null; s.ciaupas = false; if (x === 'T') { s.aukstis = false; s.iv.D = null; } if (x === 'P') s.iv.P = null;
  info(`${didz(PRIET[x])}: nukeltas, jo vieta plane ištrinta.`); return ok();
}

export const klaidos = {
  beplano: { pav: 'Trasa tiesiama be plano', pasekme: 'Vamzdžiai netelpa ar kertasi, pritrūksta nuolydžio ir tenka perdaryti.', kodel: 'Plane klaida kainuoja trintuką, sienoje – visą apdailą.', taisyti: 'Išimk, nubraižyk planą su aukščiais ir nuolydžiais, tada klok.' },
  wcToli: { pav: 'WC nutolintas nuo stovo', pasekme: 'Storam vamzdžiui trūksta nuolydžio, atsiranda kamščių.', kodel: 'WC vamzdis storiausias ir jam sunkiausia rasti nuolydį.', taisyti: 'Perkelk WC į vietą šalia stovo.' },
  nuolydis: { pav: 'Nuotako nuolydis netinkamas', kritine: true, pasekme: 'Vanduo stovi, vamzdis užakta.', kodel: 'Per mažas ar atvirkščias nuolydis nuosėdų nenuplauna, per didelis – vanduo nubėga be jų.', taisyti: 'Perklok vamzdį prieš uždengdamas.' },
  netelpa: { pav: 'Trapo atvadui nepakanka aukščio', pasekme: 'Vamzdis nepasiekia stovo atšakos su nuolydžiu arba kyšo virš grindų.', kodel: 'Kritimas = ilgis × nuolydis, plius trapo aukštis.', taisyti: 'Perkelk dušą arčiau stovo, mažink nuolydį iki leistino arba numatyk padėklą.' },
  skaiciavimas: { pav: 'Aukštis suskaičiuotas neteisingai', pasekme: 'Aukščio pritrūksta jau paklojus vamzdžius.', kodel: 'Reikia ir nuolydžio kritimo, ir trapo aukščio.', taisyti: 'Skaičiuok: ilgis × nuolydis, plius trapo aukštis.' },
  ilga: { pav: 'Per ilga atšaka be vėdinimo', pasekme: 'Sifonas ištuštėja, patalpoje smirda, leidžiant vandenį gurguliuoja.', kodel: `Nevėdinamas praustuvo atvadas – iki ${sk(SK.ilgisMax)} m ir ${SK.alkunesMax} alkūnių.`, taisyti: 'Sutrumpink atvadą (perkelk prietaisą) arba numatyk vėdinimą.' },
  status: { pav: 'Stačias įjungimas gulsčiame nuotake', pasekme: 'Ties trišakiu kaupiasi nuosėdos ir kamščiai.', kodel: 'Stačiai įtekanti srovė atsimuša į priešingą sienelę.', taisyti: 'Keisk į 45° trišakį ir alkūnę.' },
  sukeisti: { pav: 'Sukeisti karšto ir šalto įvadai', kritine: true, pasekme: 'Atsukus šaltą bėga karštas – galima nusiplikyti.', kodel: 'Maišytuvai jungiami: karštas kairėje, šaltas dešinėje.', taisyti: 'Perjunk prieš apdailą.' },
  beVentiliu: { pav: 'Prietaisų negalima užsukti atskirai', pasekme: 'Gendant vienam prietaisui tenka užsukti visą butą.', kodel: 'Kiekvienam prietaisui reikia savo ventilio.', taisyti: 'Schemoje numatyk kolektorių arba ventilį prie kiekvieno prietaiso.' },
  sriegine: { pav: 'Srieginė jungtis be prieigos', kritine: true, pasekme: 'Atsileidus jungčiai nuotėkio nepasieksi.', kodel: 'Srieginę jungtį reikia galėti paveržti.', taisyti: 'Po grindimis dėk gamintojo leidžiamą paslėpti presuojamą jungtį, o prie kolektoriaus palik reviziją.' },
  sulenktas: { pav: 'Vamzdis sulenktas per staigiai', kritine: true, pasekme: 'Vamzdis susiaurėja ar įtrūksta.', kodel: `16 × 2 daugiasluoksnį ranka lenk ne mažesniu kaip ${SK.lankas} mm spinduliu.`, taisyti: 'Iškirpk pažeistą atkarpą ir nutiesk iš naujo.' },
  laikikliai: { pav: 'Laikikliai per retai', pasekme: 'Vamzdis juda, triukšmauja ir gali iškilti iš trasos.', kodel: `Horizontaliai 16 mm vamzdį tvirtink ne rečiau kaip kas ${sk(SK.laikikliai)} m.`, taisyti: 'Nuimk laikiklius ir pritvirtink tankiau.' },
  beGofros: { pav: 'Vamzdžiai grindyse neapsaugoti', pasekme: 'Betonas trina vamzdį, o pažeisto neištrauksi.', kodel: 'Grindyse vamzdžiai dedami į apsauginį gofruotą vamzdį ar izoliaciją.', taisyti: 'Atverk dangą ir įverk į gofruotą vamzdį.' },
  neuzsukta: { pav: 'Dirbama su vandeniu linijoje', pasekme: 'Vanduo veržiasi iš atviros vietos, užliejama vonia ir kaimynai.', kodel: 'Prieš darbą užsuk buto ventilius ir įspėk namiškius.', taisyti: 'Užsuk ventilius ir tik tada dirbk.' },
  grezta: { pav: 'Gręžta nepatikrinus, kas grindyse', kritine: true, pasekme: 'Pragręžtas laidas gali nutrenkti, pragręžtas vamzdis – užlieti.', kodel: 'Kas po paviršiumi, nematyti.', taisyti: 'Sustok ir pirma patikrink ieškikliu.' },
  stovas: { pav: 'Savavališkai gręžiamas ar pjaunamas stovas', kritine: true, pasekme: 'Užliejami kaimynai, kyla ginčas su namo savininkais.', kodel: 'Stovas – bendra namo dalis, ne tavo.', taisyti: 'Sustok, kviesk namo valdytoją ir specialistą.' },
  bandSlegis: { pav: 'Netinkamas bandymo slėgis', pasekme: 'Bandymas nieko neįrodo arba pažeidžia jungtis.', kodel: `Bandymo slėgis – 1,5 darbinio (čia ${SK.bandymo} bar), ne daugiau kaip 15 bar.`, taisyti: `Nustatyk ${SK.bandymo} bar ir bandyk iš naujo.` },
  beSlegio: { pav: 'Uždengta be slėgio bandymo', kritine: true, pasekme: 'Paslėptas nuotėkis ir užlieti kaimynai.', kodel: 'Po plytelėmis nuotėkį randa tik vanduo pas kaimynus.', taisyti: 'Atverk dangą, pripumpuok, palauk, patikrink ir tik tada dengk.' },
  beNuoteku: { pav: 'Uždengta neišbandžius nuotekų', pasekme: 'Nesandari mova ilgai lieka nepastebėta.', kodel: 'Nuotekų nesandarumas pridaro daugiausia žalos.', taisyti: 'Atverk dangą, įpilk į kiekvieną atvadą ir apžiūrėk movas.' },
  bePravalos: { pav: 'Atvade nėra pravalos', pasekme: 'Užsikimšus teks ardyti grindis.', kodel: 'Kai atvade 3 ir daugiau prietaisų ar posūkių, jo pradžioje dedama pravala.', taisyti: 'Atverk dangą ir įdėk pravalą atvado pradžioje.' },
  neispeta: { pav: 'Vanduo užsuktas neįspėjus namiškių', pasekme: 'Kažkas staiga lieka be vandens duše ar virtuvėje.', kodel: 'Apie vandens atjungimą pranešama iš anksto.', taisyti: 'Pirma paspausk „Įspėti namiškius“, tada užsuk buto ventilius.' },
  ardymas: { pav: 'Ardoma aklai dėl paslėpto nuotėkio', pasekme: 'Išardyta, o nuotėkio vieta nerasta: žala ir išlaidos didėja.', kodel: 'Paslėpto nuotėkio vietą randa meistras su įranga.', taisyti: 'Užsuk buto ventilius, kviesk meistrą ir nieko neardyk.' },
  foto: { pav: 'Trasos tinkamai nenufotografuotos', pasekme: 'Vėliau pragręžiamas vamzdis.', kodel: 'Po metų niekas neatsimins, kur galima gręžti.', taisyti: 'Prieš uždengdamas fotografuok su rulete kadre ir išsaugok planą.' },
};

// perdarius trišakį ar pravalą, naujos movos vandeniu dar neišbandytos
const perdarytos = (s) => { s.movos = false; s.pilta.T = false; s.pilta.P = false; };
const V = (d, t, kiek) => ({ d, t, ...(kiek !== undefined && { kiek }) });
const rk = (t) => V('rankos', t);
const atverti = (s) => (s.uzd ? rk('danga') : null);
const uzsukti = (s) => (s.vanduo ? rk(s.ispeta || s.deme ? 'ventiliai' : 'ispeti') : null);
const beLiniju = (s) => (s.lin === null ? null : uzsukti(s) || rk('linijos'));
// prietaisui perkelti reikia išimti linijas, jo atvadą ir jį patį
const nukelti = (s, x) => atverti(s) || beLiniju(s) || (s.klota[x] !== null ? rk('atv' + x) : rk('v' + s.viet[x]));
const statyk = (s, x, vietos) => {
  if (s.viet[x]) return nukelti(s, x);
  const q = vietos.find((v) => !K.some((y) => s.viet[y] === v));
  if (q) return atverti(s) || V(DAIKTAS[x], 'v' + q);
  return nukelti(s, K.find((y) => s.viet[y] === vietos[0]));
};
const zg = (id, nr, pav, zona, ka, kodel, tikrinti, atlikta, kitas, dar) => ({ id, nr, pav, zona, ka, kodel, tikrinti, atlikta, kitas, ...(dar && { dabar: dar }) });

export const zingsniai = [
  zg('matuoti', [1], 'Išmatuok vonią ir stovą', 'planas', 'Ruletė: išmatuok sienas. Nivelyru – stovo atšakos aukštį.', 'Plane klaida kainuoja trintuką, sienoje – visą apdailą.', 'Ant sienos atsiranda matmens linija, prie stovo – raudona atšakos aukščio žyma.', (s) => s.mat.siena && s.mat.stovas, (s) => atverti(s) || V('rulete', s.mat.siena ? 'stovas' : 'siena')),
  zg('wc', [2], 'Pastatyk WC arčiausiai stovo', 'planas', 'Paimk WC ir pastatyk jį į vietą A.', 'WC vamzdis storiausias ir jam sunkiausia rasti nuolydį.', 'WC stovi šalia stovo, jo atvadas trumpiausias ir be posūkių.', (s) => s.viet.W === 'A', (s) => statyk(s, 'W', ['A'])),
  zg('trapas', [2], 'Numatyk dušą', 'planas', 'Dušo trapą pastatyk vietoje B arba C.', 'Trapas žemiausiai, todėl jo atvadas turi būti kuo trumpesnis.', 'Dušo padėklo kontūras plane telpa prie galinės sienos.', (s) => s.viet.T === 'B' || s.viet.T === 'C', (s) => statyk(s, 'T', ['B', 'C'])),
  zg('praustuvas', [2], 'Numatyk praustuvą', 'planas', 'Praustuvą pastatyk vietoje B arba C.', 'Kuo toliau nuo stovo, tuo daugiau nuolydžio ir alkūnių reikia.', 'Praustuvas ant galinės sienos, viršus 0,80 m nuo grindų.', (s) => s.viet.P === 'B' || s.viet.P === 'C', (s) => statyk(s, 'P', ['C', 'B'])),
  zg('atsakos', [3], 'Suplanuok kiekvieną atvadą', 'planas', 'Milimetrinis popierius ant kiekvieno atvado: patikrink ilgį, alkūnes ir užrašyk nuolydį.', 'Per ilgas ar per daug posūkių turintis atvadas ištraukia vandenį iš sifono ir kaupia nuosėdas.', 'Grindyse prie kiekvienos atšakos užrašytas ilgis ir nuolydis.', (s) => K.every((x) => planasTinka(s, x)), (s) => { const x = K.find((q) => !planasTinka(s, q)); return atverti(s) || (s.klota[x] !== null ? rk('atv' + x) : V('planas', 'atv' + x, 2)); }),
  zg('aukstis', [4], 'Apskaičiuok, ar užtenka aukščio', 'stovas', 'Trapo atvadui: ilgis × nuolydis, plius trapo aukštis. Palygink su stovo atšakos gyliu.', 'Jei aukščio trūksta, nuolydžio nebus – reikės kito išdėstymo ar padėklo.', 'Prie stovo atsiranda užrašas: kiek aukščio reikia ir kiek yra.', (s) => s.aukstis, (s) => atverti(s) || (s.klota.T !== null ? rk('atvT') : reikia(s) > SK.atsaka ? V('planas', 'atvT', 2) : V('planas', 'aukstis', 'gerai'))),
  zg('ivadai', [5], 'Pažymėk vandens įvadus', 'vanduo', 'Žymekliu ant sienos pažymėk praustuvo ir dušo įvadus.', 'Sukeisti įvadai – atvirkščiai veikiantis maišytuvas ir pavojus nusiplikyti.', 'Ant sienos kairėje raudonas K, dešinėje mėlynas Š, viename aukštyje.', (s) => s.iv.P === 'gerai' && s.iv.D === 'gerai', (s) => atverti(s) || beLiniju(s) || V('zymeklis', s.iv.P !== 'gerai' ? 'ivP' : 'ivD', 'gerai')),
  zg('schema', [6], 'Pasirink schemą', 'vanduo', 'Plane nuspręsk, kaip vanduo pasieks prietaisus ir kuo juos užsuksi.', 'Su kolektoriumi grindyse nėra jungčių ir galima užsukti vieną prietaisą.', 'Prie kolektoriaus vietos atsiranda schemos užrašas.', (s) => s.schema === 'kol' || s.schema === 'tris', (s) => atverti(s) || (s.kol ? beLiniju(s) || uzsukti(s) || rk('kolVieta') : V('planas', 'schema', 'kol'))),
  zg('uzsukti', [], 'Įspėk ir užsuk vandenį', 'stovas', 'Įspėk namiškius (mygtukas) ir rankomis užsuk buto ventilius.', 'Jungiant naujas dalis linijoje neturi būti vandens.', 'Abiejų ventilių rankenėlės pasuktos skersai vamzdžio.', (s) => s.ispeta && (!s.vanduo || s.kol), (s) => (!s.ispeta ? rk('ispeti') : rk('ventiliai'))),
  zg('nuotekos', [3], 'Paklok nuotekas', 'planas', 'Paklok tris atvadus pagal planą, juos sujunk trišakiu ir atvado pradžioje įdėk pravalą.', 'Įjungimas 45° srovės kryptimi nekaupia nuosėdų; kai atvade 3 ir daugiau prietaisų ar posūkių, reikia pravalos.', 'Pilki vamzdžiai leidžiasi į stovą, trišakis įstrižas, pradžioje – pravalos dangtelis.', (s) => K.every((x) => klotaTinka(s, x)) && s.tris === '45' && s.prav, (s) => {
    const b = K.find((x) => s.klota[x] !== null && !klotaTinka(s, x)), n = K.find((x) => s.klota[x] === null);
    return atverti(s) || (b ? rk('atv' + b) : s.tris === '87' ? rk('sankirta') : n ? V('nuotakas', 'atv' + n) : !s.tris ? V('trisakis', 'sankirta', '45') : V('pravala', 'pradzia'));
  }),
  zg('lygis', [3], 'Patikrink nuolydį gulsčiuku', 'planas', 'Dėk gulsčiuką ant kiekvieno atvado.', 'Atvirkščio ar per mažo nuolydžio po grindimis nebepataisysi.', 'Burbuliukas pasislenka į aukštesnį, prietaiso, galą.', (s) => K.every((x) => s.lyg[x]), (s) => atverti(s) || V('gulsciukas', 'atv' + K.find((x) => !s.lyg[x]))),
  zg('kolektorius', [6], 'Įrenk paskirstymą', 'vanduo', 'Pritvirtink kolektorių ar ventilius po buto ventilių.', 'Iš čia kiekvieną prietaisą bus galima užsukti atskirai.', 'Ant sienos – kolektorius su ventiliais.', (s) => s.kol, (s) => atverti(s) || uzsukti(s) || V('kolektorius', 'kolVieta')),
  zg('vamzdziai', [7], 'Nutiesk vandens linijas', 'planas', 'Tiesk tiesiomis atkarpomis, lenk ne aštriau už leistiną spindulį, grindyse įverk į gofruotą vamzdį.', 'Tiesią trasą lengva prisiminti ir nepragręžti; per staigus lankas suploja vamzdį.', 'Raudona ir mėlyna linijos lenktos tolygiai, grindyse – gofruotame vamzdyje.', (s) => s.lin !== null && s.lin >= SK.lankas && !s.linBe && s.gofra, (s) => atverti(s) || (s.lin !== null && (s.lin < SK.lankas || s.linBe) ? beLiniju(s) : s.lin === null ? uzsukti(s) || V('vamzdis', 'linijos', SK.lankas) : V('gofra', 'linijos'))),
  zg('tvirtinti', [7], 'Patikrink ir pritvirtink', 'planas', 'Ieškikliu patikrink grindis, išgręžk skyles ir pritvirtink vamzdžius.', 'Grąžtas neturi pataikyti į laidą ar vamzdį; laikikliai neleidžia vamzdžiui judėti.', `Laikikliai ant vamzdžių ne rečiau kaip kas ${sk(SK.laikikliai)} m.`, (s) => s.laik !== null && s.laik <= SK.laikikliai + 1e-6, (s) => atverti(s) || (s.laik !== null ? rk('laikVieta') : !s.iesk && !s.skyles ? V('ieskiklis', 'grindys') : !s.skyles ? V('greztuvas', 'laikVieta') : V('laikikliai', 'laikVieta', 1))),
  zg('jungtys', [8], 'Jungtys ir prieiga', 'vanduo', 'Po grindimis palik tik gamintojo leidžiamą paslėpti sujungimą, o prie kolektoriaus – revizines dureles.', 'Nepasiekiama užveržiama jungtis – būsimas nuotėkis, kurio neišeis paveržti.', 'Sujungimas be veržlės, prie kolektoriaus – durelių rėmas.', (s) => s.jung === 'presas' && s.dur, (s) => atverti(s) || (s.jung && s.jung !== 'presas' ? uzsukti(s) || rk('sujungimas') : !s.jung ? uzsukti(s) || V('jungtis', 'sujungimas', 'presas') : V('dureles', 'kolVieta'))),
  zg('slegis', [9], 'Slėgio bandymas', 'vanduo', `Pripumpuok iki ${SK.bandymo} bar, palauk 30 min ir patikrink sujungimą servetėle.`, 'Po plytelėmis nuotėkį randa tik vanduo pas kaimynus.', `Manometras krenta ne daugiau kaip ${sk(SK.kritimas)} bar, servetėlė sausa.`, (s) => slegisGerai(s), (s) => atverti(s) || (s.jung !== 'presas' ? uzsukti(s) || rk('sujungimas') : uzsukti(s) || (s.slegis !== SK.bandymo ? V('siurblys', 'manometras', SK.bandymo) : !s.lauk ? V('laikrodis', 'manometras') : V('servetele', 'sujungimas')))),
  zg('nuotBandymas', [10], 'Išbandyk nuotekas', 'planas', 'Įpilk vandens į kiekvieną atvadą, tada servetėle patikrink movas.', 'Nuotekų nesandarumas paslėptas lieka ilgai ir pridaro daugiausia žalos.', 'Vanduo nubėga be gurguliavimo, movos sausos.', (s) => nuotekosGerai(s), (s) => { const x = K.find((q) => !s.pilta[q]); return x ? V('kibiras', 'ivad' + x) : atverti(s) || V('servetele', 'movos'); }),
  zg('foto', [11], 'Nufotografuok trasas', 'planas', 'Fotografuok visas trasas su rulete kadre ir išsaugok planą.', 'Po metų niekas neatsimins, kur galima gręžti.', 'Grindyse prie trasų guli ištiesta ruletė nuo kampo.', (s) => s.foto === 'gerai', (s) => atverti(s) || V('telefonas', 'trasos', 'gerai')),
  zg('uzdengti', [], 'Uždenk grindis', 'planas', 'Dabar, kai viskas išbandyta ir nufotografuota, uždenk grindis.', 'Uždengus vamzdžių nebematyti.', 'Vamzdžiai po plytelėmis, pravalos dangtelis matomas.', (s) => s.uzd, () => V('apdaila', 'danga')),
  zg('patikrinti', [], 'Paleisk vandenį ir patikrink', 'vanduo', 'Jei buto ventiliai užsukti, atsuk juos. Tada rankomis paleisk praustuvo maišytuvą ir patikrink abu vandenis.', 'Sukeistas puses ar silpną srautą geriau pamatyti iškart.', 'Iš maišytuvo bėga vanduo: karštas kairėje, šaltas dešinėje.', (s) => s.ciaupas, (s) => (!s.vanduo ? rk('ventiliai') : !s.ventP ? rk('ventKol') : rk('maisytuvas'))),
];

// Gedimai. Po gedimo žingsnių eina visas pamokos kelias: ką mokinys išardė ieškodamas, tą ir sudės.
const PABAIGA = 'Pabaigoje grindys turi būti uždengtos, o praustuvo maišytuvas paleistas ir patikrintas.';
const g = (id, pozymis, priezastis, taisymas, kur, keisti, zingsniaiG, uzduotis) => ({ id, pozymis, priezastis, taisymas, kur, zingsniai: zingsniaiG, uzduotis: uzduotis || `Rask priežastį, pataisyk ir išbandyk. ${PABAIGA}`, paruosti: (s) => { s.ciaupas = false; keisti(s); return s; } });
export const gedimai = [
  g('letai', 'Praustuvas lėtai nuteka, dušo trape burbuliuoja.', 'Praustuvo atvado nuolydis per mažas.', 'Atverti grindis, perkloti vamzdį su nuolydžiu, išbandyti vandeniu ir uždengti.', 'planas', (s) => { s.nuol.P = 0.5; s.klota.P = 0.5; s.lyg.P = false; s.pilta.P = false; s.movos = false; },
    [zg('suplanuoti', [], 'Ištaisyk nuolydį', 'planas', 'Atverk grindis, išimk praustuvo atvadą ir plane užrašyk tinkamą nuolydį.', 'Per mažo nuolydžio vamzdis nuosėdų nenuplauna.', 'Plane nuolydis tarp leistinų ribų.', (s) => !s.viet.P || planasTinka(s, 'P'), (s) => atverti(s) || (!vietaTinka(s.viet.P) ? nukelti(s, 'P') : s.klota.P !== null ? rk('atvP') : V('planas', 'atvP', 2))), ...zingsniai], `Atverk grindis, patikrink nuolydį gulsčiuku, tada pataisyk ir išbandyk. ${PABAIGA}`),
  g('trapas', 'Leidžiant vandenį į praustuvą, dušo trape kyla vanduo.', 'Užsikimšimas atvade žemiau sujungimo.', 'Išvalyti per pravalą; jei kamštis stove – kviesti namo valdytoją.', 'planas', (s) => { s.kamstis = true; s.pilta.P = false; },
    [zg('valyti', [], 'Išvalyk atvadą', 'planas', 'Valymo trosu per pravalą išvalyk atvadą.', 'Grindų dėl kamščio ardyti nereikia – tam ir yra pravala.', 'Vanduo trape nebekyla.', (s) => !s.kamstis, () => V('valiklis', 'pradzia')),
      zg('patikra', [], 'Išbandyk', 'planas', 'Įpilk vandens į praustuvą.', 'Tik bandymas parodo, kad kamščio nebėra.', 'Vanduo nubėga, trape nekyla.', (s) => s.pilta.P || !klotaTinka(s, 'P'), () => V('kibiras', 'ivadP')), ...zingsniai]),
  g('manometras', 'Slėgio bandymo metu manometro slėgis krenta.', 'Nesandarus sujungimas grindyse.', 'Rasti šlapią vietą, perdaryti jungtį ir bandyti iš naujo.', 'vanduo', (s) => { s.uzd = false; s.jung = 'nepresuota'; s.vanduo = false; s.slegis = 6; s.lauk = true; s.sausa = false; s.rasta = false; },
    [zg('rasti', [], 'Rask šlapią vietą', 'vanduo', 'Sausa servetėle patikrink sujungimą.', 'Perdaryti reikia tik tai, kas nesandaru.', 'Servetėlė šlapia.', (s) => s.rasta || s.jung !== 'nepresuota', (s) => atverti(s) || (s.slegis === null ? uzsukti(s) || V('siurblys', 'manometras', 6) : V('servetele', 'sujungimas'))), ...zingsniai], `Rask, kur nesandaru, perdaryk ir išbandyk iš naujo. ${PABAIGA}`),
  g('silpnai', 'Iš praustuvo karštas vanduo bėga labai silpnai.', 'Praustuvo karšto vandens ventilis kolektoriuje neatsuktas.', 'Patikrinti ventilį, filtrą ir lankus; atsukti ventilį iki galo.', 'vanduo', (s) => { s.ventP = false; },
    [zg('ventilis', [], 'Patikrink ventilį', 'vanduo', 'Pro revizines dureles patikrink praustuvo karšto vandens ventilį.', 'Ventilį patikrinti paprasčiausia ir ardyti nieko nereikia.', 'Ventilio rankenėlė išilgai vamzdžio.', (s) => s.ventP || !s.kol, () => rk('ventKol')), ...zingsniai]),
  { ...g('deme', 'Galinėje sienoje atsirado drėgmės dėmė.', 'Paslėptas nuotėkis.', 'Užsukti vandenį ir kviesti meistrą.', 'vanduo', (s) => { s.deme = true; },
    [zg('uzsuktiG', [], 'Sustabdyk vandenį', 'stovas', 'Užsuk buto ventilius.', 'Kuo ilgiau bėga, tuo didesnė žala ir tau, ir kaimynams.', 'Ventilių rankenėlės skersai.', (s) => !s.vanduo, () => rk('ventiliai')),
      zg('kviesti', [], 'Kviesk meistrą', 'vanduo', 'Paspausk „Kviesti meistrą“.', 'Paslėpto nuotėkio vietą randa meistras su įranga; aklai ardyti neverta.', 'Meistras iškviestas, vanduo užsuktas.', (s) => s.meistras, () => rk('meistras'))], 'Sustabdyk žalą ir pasirūpink, kas taisys.'), pabaiga: ['Padarei viską, ką gali pats', 'Vanduo užsuktas, meistras iškviestas. Nuotėkis dar nepašalintas: vandens neatsuk, kol meistras neras vietos ir nesutaisys.'] },
];
export default { kodas: 'S6', pradine, daiktai, taikiniai, zonos, mygtukai, galimi, kodelNe, antri, parametras, atlikti, bukle, ispejimai, klaidos, zingsniai, gedimai };
