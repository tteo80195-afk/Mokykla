// S5 – dušas grindų lygyje: trapas, nuotakas, nuolydis, hidroizoliacija, plytelės, bandymai. Gryna logika.
import * as PZ from './piesiniai.js';
import * as W from '../../fizika/vanduo.js';

export const SK = {
  grindys: 14, // cm – pamokos dušo grindų konstrukcija nuo perdangos iki gatavų grindų (pavyzdys)
  plytele: 1.5, // cm – plytelė su klijais (pavyzdys)
  trasa: 1.5, // m – nuotako ilgis nuo trapo iki stovo (pavyzdys)
  nuotMin: 1.8, // cm/m – STR 2.07.01:2003 nevėdinamo trapo nuotako mažiausias nuolydis
  kritimoRiba: 3.5, // cm – daugiau kritimo šioje grindų konstrukcijoje netelpa
  uztvaraMin: 50, // mm – trapo hidraulinė užtvara (STR)
  trapai: { A: { h: 12, u: 50 }, B: { h: 9, u: 50 }, C: { h: 7, u: 30 } }, // pavyzdiniai trapai
  krastas: 450, // mm – nuo trapo vidurio iki dušo krašto
  nuolMin: 5, nuolMax: 9, // mm – 1–2 % ant 450 mm
  lygisX: 2, lygisZ: -2, // pradinis trapo jungės pakrypimas (reguliatoriaus padalos)
  perdanga: 5, // cm
  galvute: 180, aukstis: 200, // cm
  grotMin: -2, grotMax: 0, // mm – grotelės ties plytele arba šiek tiek žemiau (prielaida)
  plotas: 0.81, gylis: 15, // m² ir mm – užpylimo bandymas
};
// Plyšio plotas mm², kurį palieka kiekvienas praleidimas, matomas užpylus (modelio prielaidos)
export const PLYSIAI = { junge: 0.3, kampai: 0.2, sistema: 0.05, perdanga: 0.08, kryptis: 0.03 };
const sk = (x) => String(x).replace('.', ',');
const pr = (x) => sk(Math.round(x * 10) / 10);
export const nuotakoProc = (cm) => W.nuolydis(cm * 10, SK.trasa * 1000);
export const grinduProc = (mm) => W.nuolydis(mm, SK.krastas);
export const telpa = (tr) => SK.trapai[tr].h + SK.nuotMin * SK.trasa + SK.plytele <= SK.grindys;
// Vandens kritimas per parą užpylus dušą (mm), jei dangoje yra tokio ploto plyšys
export const kritimas = (mm2) => Math.min(SK.gylis, (W.istekejimas(mm2, W.stulpelioSlegis(SK.gylis)) * 1440) / SK.plotas);

const kl = (o) => structuredClone(o);
export const pradine = () => ({
  iv: true, isl: false, lizdas: true, mg: false, mt: false,
  trapas: null, tx: SK.lygisX, tz: SK.lygisZ, vamzd: null, jT: null, jS: null, band: { p: false, T: false, S: false },
  pirst: false, langas: false,
  misinys: false, nuol: null, tikrL: false, tikrP: false, sausa: false, svaru: false, grunt: false, gsausas: false,
  sand: false, juosta: null, manz: null, manzT: false, hi: 0, aukst: null, kryptisBloga: false, lauk: false, lauk24: false,
  akle: false, vanduo: false, stovi: false, zyma: false, salia: false, testas: false,
  plyt: null, grot: null, glaist: false, kampai: null, minkstas: false, slapia: false,
  akles: true, maisyt: false, iesk: false, gr: false, hole: false, laik: false, pertv: null,
  atidar: false, idk: true, plauk: false, isplauta: false, teka: false, bandL: false, bandJ: false,
  lubos: false, meistr: false, bala: false,
});

const juostaDeta = (s) => s.juosta !== null || !!s.manz || s.manzT;
const dangaYra = (s) => s.hi > 0 || juostaDeta(s) || s.sand;
const pagrindas = (s) => s.sausa && s.svaru && s.grunt && s.gsausas;
const nuolBlogas = (s) => s.nuol !== null && (s.nuol < SK.nuolMin || s.nuol > SK.nuolMax);
const grotBlogos = (s) => s.grot !== null && (s.grot < SK.grotMin || s.grot > SK.grotMax);
const irSavi = (s) => s.pirst && s.langas;
export const isbandytasNuotakas = (s) => s.band.p && s.band.T && s.band.S;
// Ką parodytų vandens bandymas ant grindų: praleidimai, kuriuos vanduo pasiekia
export function praleidimai(s) {
  const p = [];
  if (!s.manzT) p.push('junge');
  if (s.juosta === null) p.push('kampai'); else if (s.juosta < SK.perdanga) p.push('perdanga');
  if (s.manz === 'kita') p.push('sistema');
  if (s.kryptisBloga) p.push('kryptis');
  return p;
}

// Paslėptos klaidos
export function bukle(s) {
  const k = new Set();
  if (s.lizdas && (s.maisyt || s.teka)) k.add('lizdas');
  if (s.trapas && !telpa(s.trapas)) k.add('netelpa');
  if (s.trapas && SK.trapai[s.trapas].u < SK.uztvaraMin) k.add('uztvara');
  if (s.vamzd !== null && nuotakoProc(s.vamzd) * 10 < SK.nuotMin * 10 - 1e-6) k.add('nuotakas');
  if ((s.jT !== null && s.jT < 100) || (s.jS !== null && s.jS < 100)) k.add('neistumta');
  if (s.misinys && (s.tx !== 0 || s.tz !== 0)) k.add('kreivas');
  if ((s.misinys && nuolBlogas(s)) || (s.hi > 0 && s.nuol === null)) k.add('nuolydis');
  if (s.juosta !== null && s.juosta < SK.perdanga) k.add('perdanga');
  if (s.manz === 'kita') k.add('sistema');
  if (s.hi > 0) {
    if (s.juosta === null) k.add('kampai');
    if (!s.manz) k.add('ivadai');
    if (!s.manzT) k.add('junge');
    if (s.aukst < SK.aukstis) k.add('zemai');
  }
  if (s.kryptisBloga) k.add('kryptis');
  if (s.plyt && s.hi < 2) k.add('vienas');
  if (s.plyt === 'betarpo') k.add('betarpo');
  if (s.plyt === 'skiedinys') k.add('klijai');
  if (grotBlogos(s)) k.add('groteles');
  if (s.kampai === 'glaistas' || s.kampai === 'suskile') k.add('kietas');
  if (s.laik && !s.hole) k.add('skyles');
  if (s.pertv === 'grindys') k.add('grindys');
  if (!s.idk && !s.atidar) k.add('beIdeklo');
  return [...k];
}
export const ispejimai = [];

export const daiktai = [
  { id: 'rankos', pav: 'Rankos', apie: 'ventiliams, trapui, jungtims' },
  { id: 'rulete', pav: 'Ruletė', apie: 'aukščiui ir ilgiui matuoti' },
  { id: 'gulsciukas', pav: 'Gulsčiukas', apie: 'burbuliukas eina į aukštesnį galą' },
  { id: 'kibiras', pav: 'Kibiras su vandeniu', apie: 'bandymams ir plovimui' },
  { id: 'servetele', pav: 'Sausa servetėlė', apie: 'sandarumui tikrinti' },
  { id: 'liniuote', pav: 'Liniuotė', apie: 'nuolydžiui traukti' },
  { id: 'sepetys', pav: 'Šepetys', apie: 'dulkėms nušluoti' },
  { id: 'volelis', pav: 'Volelis', apie: 'dangai dideliame plote' },
  { id: 'teptukas', pav: 'Teptukas su sandarikliu', apie: 'sandūroms' },
  { id: 'mentele', pav: 'Mentelė', apie: 'nuimti, kas uždėta blogai' },
  { id: 'peilis', pav: 'Peilis', apie: 'sugadintai siūlei išpjauti' },
  { id: 'laikrodis', pav: 'Laikrodis', apie: 'džiūvimo ir bandymo laikui' },
  { id: 'ieskiklis', pav: 'Laidų ir vamzdžių ieškiklis', apie: 'prieš gręžiant' },
  { id: 'greztuvas', pav: 'Gręžtuvas', apie: 'skylėms laikikliui' },
  { id: 'trapas', pav: 'Dušo trapas', apie: 'DN 50 su junge ir įdėklu', detale: true },
  { id: 'vamzdis', pav: 'Nuotakas DN 50', apie: 'nuo trapo iki stovo', detale: true },
  { id: 'misinys', pav: 'Nuolydžio mišinys', apie: 'cementinis', detale: true },
  { id: 'gruntas', pav: 'Gruntas', apie: '', detale: true },
  { id: 'juosta', pav: 'Sandarinimo juosta ir kampai', apie: 'sandūroms', detale: true },
  { id: 'manzetes', pav: 'Vamzdžių manžetės', apie: 'įvadams', detale: true },
  { id: 'manzeteT', pav: 'Trapo manžetė', apie: 'jungei su danga sujungti', detale: true },
  { id: 'akle', pav: 'Trapo aklė', apie: 'užpylimo bandymui', detale: true },
  { id: 'plyteles', pav: 'Plytelės ir klijai', apie: '', detale: true },
  { id: 'glaistas', pav: 'Siūlių glaistas', apie: 'kietas', detale: true },
  { id: 'silikonas', pav: 'Sanitarinis silikonas', apie: 'elastingas', detale: true },
  { id: 'maisytuvas', pav: 'Dušo maišytuvas', apie: '', detale: true },
  { id: 'laikiklis', pav: 'Dušo laikiklis', apie: 'su galvute', detale: true },
  { id: 'pertvara', pav: 'Stiklo pertvara', apie: '', detale: true },
  { id: 'ideklas', pav: 'Sifono įdėklas', apie: 'užtvara nuo kvapo', detale: true },
  { id: 'elektrikas', pav: 'Atestuotas elektrikas', apie: 'elektros darbams' },
  { id: 'meistras', pav: 'Santechnikas meistras', apie: 'kai reikia rasti nuotėkį' },
];
export const taikiniai = {
  ventilis: ['Linijos ventilis', 'vanduo'], ciaupas: ['Čiaupas virš kibiro', 'vanduo'],
  lizdas: ['Lizdas dušo zonoje', 'elektra'],
  gylis: ['Grindų konstrukcija', 'duobe'], trasa: ['Trasa iki stovo', 'nuotakas'],
  duobe: ['Dušo dugnas', 'duobe'], junge: ['Trapo jungė', 'trapas'], lygisX: ['Jungė: kairė–dešinė', 'trapas'], lygisZ: ['Jungė: galas–priekis', 'trapas'], trapasP: ['Trapo anga', 'trapas'], groteles: ['Trapo grotelės', 'trapas'], idklas: ['Išimtas įdėklas', 'trapas'],
  jungtisT: ['Jungtis prie trapo', 'nuotakas'], jungtisS: ['Jungtis prie stovo', 'nuotakas'],
  pirstinesT: ['Pirštinės ir akiniai', 'patalpa'], langas: ['Langas', 'patalpa'],
  grindys: ['Dušo grindys', 'duobe'], nuolydisL: ['Nuolydis iš kairės', 'duobe'], nuolydisP: ['Nuolydis iš priekio', 'duobe'], zyma: ['Vandens lygio žyma', 'duobe'], salia: ['Grindys šalia dušo', 'duobe'],
  sanduros: ['Sandūros ir kampai', 'sienos'], sienos: ['Dušo sienos', 'sienos'], virsus: ['Sienos virš dangos', 'sienos'],
  plytelesT: ['Priklijuotos plytelės', 'sienos'], siules: ['Plytelių siūlės', 'sienos'], kampaiP: ['Kampai ir sandūros', 'sienos'],
  ivadai: ['Vamzdžių įvadai', 'maisytuvas'], akles: ['Įvadų aklės', 'maisytuvas'], maisytuvasT: ['Maišytuvas', 'maisytuvas'], ivadaiM: ['Maišytuvo jungtys', 'maisytuvas'], laikiklisV: ['Laikiklio vieta', 'maisytuvas'], pertvaraV: ['Pertvaros vieta', 'duobe'],
};
export const zonos = { vanduo: 'Vanduo', elektra: 'Elektra', patalpa: 'Apsauga', duobe: 'Dušo dugnas', trapas: 'Trapas', nuotakas: 'Nuotakas', sienos: 'Sienos', maisytuvas: 'Maišytuvas' };

export function galimi(s, d) {
  const t = [], M = s.misinys, P = !!s.plyt, T = !!s.trapas;
  const darbas = M && !P; // grindys paruoštos ir dar neuždengtos plytelėmis
  if (d === 'rankos') {
    t.push('ventilis', 'ciaupas', 'langas', 'pirstinesT');
    if (s.lizdas) t.push('lizdas');
    if (T && !M) t.push('junge');
    if (s.vamzd !== null && !M) t.push('trasa', 'jungtisT', 'jungtisS');
    if (s.akle) t.push('trapasP');
    else if (P) t.push('trapasP');
    if (P && !s.atidar) t.push('groteles');
    if (s.vanduo) t.push('zyma');
    if (P && s.akles) t.push('akles');
    if (s.maisyt) t.push('maisytuvasT', 'ivadaiM');
    if (s.laik) t.push('laikiklisV');
    if (s.pertv) t.push('pertvaraV');
  }
  if (d === 'rulete') t.push('gylis', 'trasa');
  if (d === 'gulsciukas') { if (T && !M) t.push('lygisX', 'lygisZ'); if (darbas) t.push('nuolydisL', 'nuolydisP'); }
  if (d === 'kibiras') { if (T && !s.atidar && !s.akle && !s.vanduo) t.push('trapasP'); if (darbas && s.hi >= 2) t.push('grindys'); if (s.atidar && s.idk) t.push('idklas'); }
  if (d === 'servetele') { if (s.vamzd !== null && !M) t.push('jungtisT', 'jungtisS'); if (s.vanduo) t.push('salia'); if (s.maisyt) t.push('ivadaiM'); }
  if (d === 'liniuote' && darbas) t.push('grindys');
  if (d === 'sepetys' && darbas) t.push('grindys');
  if (d === 'volelis' && darbas) { t.push('sienos'); if (s.hi > 0 && s.aukst < 240) t.push('virsus'); }
  if (d === 'gruntas' && darbas && s.hi === 0) t.push('grindys');
  if (d === 'teptukas' && darbas) t.push('sanduros');
  if (d === 'mentele') { if (darbas && !dangaYra(s)) t.push('grindys'); if (darbas && dangaYra(s)) t.push('sienos'); if (P) t.push('plytelesT'); }
  if (d === 'peilis' && P && s.kampai) t.push('kampaiP');
  if (d === 'laikrodis') { if (darbas) t.push('grindys'); if (s.slapia || s.minkstas) t.push('kampaiP'); if (s.teka) t.push('maisytuvasT'); }
  if (d === 'ieskiklis' && P && !s.laik) t.push('laikiklisV');
  if (d === 'greztuvas' && P && !s.gr && !s.laik) t.push('laikiklisV');
  if (d === 'trapas' && !T && !M) t.push('duobe');
  if (d === 'vamzdis' && T && s.vamzd === null && !M) t.push('trasa');
  if (d === 'misinys' && T && !M) t.push('duobe');
  if (d === 'juosta' && darbas && s.juosta === null) t.push('sanduros');
  if (d === 'manzetes' && darbas && !s.manz) t.push('ivadai');
  if (d === 'manzeteT' && darbas && !s.manzT) t.push('junge');
  if (d === 'akle' && darbas && !s.akle && s.hi >= 2) t.push('trapasP');
  if (d === 'plyteles' && darbas) t.push('grindys');
  if (d === 'glaistas' && P) { if (!s.glaist) t.push('siules'); if (!s.kampai) t.push('kampaiP'); }
  if (d === 'silikonas' && P) { t.push('kampaiP'); if (s.gr && !s.hole && !s.laik) t.push('laikiklisV'); }
  if (d === 'maisytuvas' && P && !s.maisyt) t.push('maisytuvasT');
  if (d === 'laikiklis' && P && !s.laik) t.push('laikiklisV');
  if (d === 'pertvara' && P && !s.pertv) t.push('pertvaraV');
  if (d === 'ideklas' && s.atidar && !s.idk) t.push('trapasP');
  if (d === 'elektrikas' && s.lizdas) t.push('lizdas');
  if (d === 'meistras' && s.lubos) t.push('salia');
  return t;
}
export const antri = () => null;
// Kodėl daiktas dabar netinka: ko trūksta (turi atsakyti visada, kai daiktui nėra nė vieno taško)
export function kodelNe(s, d) {
  const M = s.misinys, P = !!s.plyt, T = !!s.trapas;
  if (d === 'rankos' || d === 'rulete') return null;
  const poPlyt = 'Grindys ir sienos jau uždengtos plytelėmis. Jei reikia taisyti, kas po jomis, plyteles pirma nuimk mentele.';
  if (d === 'gulsciukas') return !T ? 'Gulsčiuku kol kas nėra ko tikrinti: pirma įstatyk trapą.' : poPlyt;
  if (d === 'kibiras') return !T ? 'Vandens dar nėra kur pilti: pirma įstatyk trapą.' : s.atidar ? 'Trapas atidarytas ir be įdėklo: pirma įdėk įdėklą.' : s.akle ? 'Trapas užkimštas akle: vandens pro jį nebeleisi.' : s.vanduo ? 'Dušas jau užpiltas. Dabar stebėk vandens lygį.' : null;
  if (d === 'servetele') return s.vamzd === null && !s.maisyt ? 'Servetėle tikrinamos jungtys, o jų dar nėra: pirma prijunk nuotaką.' : M ? 'Nuotako jungtys jau po mišiniu. Servetėle tikrinsi maišytuvo jungtis, kai jis bus sumontuotas, arba dušą užpylęs.' : null;
  if (d === 'liniuote' || d === 'sepetys' || d === 'volelis' || d === 'gruntas' || d === 'teptukas' || d === 'juosta' || d === 'manzetes' || d === 'manzeteT' || d === 'akle' || d === 'plyteles') {
    if (P) return d === 'plyteles' ? 'Plytelės jau priklijuotos.' : poPlyt;
    if (!M) return !T ? 'Pirma įstatyk trapą ir prijunk nuotaką.' : d === 'plyteles' ? 'Plytelės klijuojamos ant hidroizoliacijos, o dar neišlietos net dušo grindys.' : 'Dar neišlietos dušo grindys: pirma supilk nuolydžio mišinį.';
    if (d === 'gruntas') return 'Gruntuojamas pagrindas prieš hidroizoliaciją, o danga jau užtepta. Jei reikia, nuimk ją mentele.';
    if (d === 'juosta') return 'Juosta jau įklijuota. Jei ji netinka, nuimk dangą su juosta mentele.';
    if (d === 'manzetes') return 'Manžetės ant įvadų jau uždėtos.';
    if (d === 'manzeteT') return 'Trapo manžetė jau įklijuota.';
    if (d === 'akle') return s.akle ? 'Trapas jau užkimštas.' : 'Užpylimo bandymas daromas ant baigtos hidroizoliacijos (abu sluoksniai).';
    return null;
  }
  if (d === 'mentele') return !M ? 'Mentele nuimama tai, kas uždėta blogai: dar nėra ko nuimti.' : null;
  if (d === 'peilis') return !P ? 'Peiliu išpjaunama sugadinta siūlė, o siūlių dar nėra.' : 'Kampuose dar nėra nei silikono, nei glaisto: pjauti nėra ko.';
  if (d === 'laikrodis') return !M ? 'Laukti dar nėra ko: nieko neišlieta ir neužtepta.' : 'Dabar niekas nedžiūsta ir bandymas neprasidėjęs.';
  if (d === 'ieskiklis') return !P ? 'Gręžimo vieta tikrinama, kai siena jau su plytelėmis ir ruošiesi kabinti dušo laikiklį.' : 'Laikiklis jau pritvirtintas.';
  if (d === 'greztuvas') return !P ? 'Skylės gręžiamos tik ant baigtų plytelių.' : s.laik ? 'Laikiklis jau pritvirtintas.' : 'Skylės jau išgręžtos.';
  if (d === 'trapas') return M ? 'Trapas jau įlietas į grindis. Jį pakeisti galima tik nukalus mišinį.' : 'Trapas jau įstatytas. Jei reikia kito, pirma išimk jį rankomis.';
  if (d === 'vamzdis') return !T ? 'Nuotakas jungiamas prie trapo: pirma įstatyk trapą.' : M ? 'Grindys jau išlietos: vamzdis po mišiniu.' : 'Nuotakas jau nutiestas. Jei reikia kitaip, nuimk jį rankomis.';
  if (d === 'misinys') return !T ? 'Mišinys pilamas aplink trapą: pirma įstatyk trapą.' : 'Dušo grindys jau išlietos.';
  if (d === 'glaistas') return !P ? 'Glaistomos plytelių siūlės, o plytelių dar nėra.' : 'Siūlės jau užglaistytos, o kampuose jau yra sandarinimas.';
  if (d === 'silikonas') return !P ? 'Silikonu užpildomi plytelių kampai, o plytelių dar nėra.' : null;
  if (d === 'maisytuvas') return !P ? 'Maišytuvas montuojamas ant baigtų plytelių.' : 'Maišytuvas jau sumontuotas.';
  if (d === 'laikiklis') return !P ? 'Laikiklis tvirtinamas ant baigtų plytelių.' : 'Laikiklis jau pritvirtintas.';
  if (d === 'pertvara') return !P ? 'Pertvara statoma ant baigtų plytelių.' : 'Pertvara jau stovi.';
  if (d === 'ideklas') return !s.atidar ? 'Trapas uždarytas: įdėklas, jei jis tvarkingas, yra viduje. Atidaryk trapą rankomis.' : 'Įdėklas jau yra trape arba guli šalia.';
  if (d === 'elektrikas') return 'Lizdas dušo zonoje jau atjungtas ir perkeltas.';
  if (d === 'meistras') return 'Meistras reikalingas, kai nuotėkis pasimato pas kaimyną ar po dušu.';
  return 'Šiam daiktui dar ne laikas.';
}

export function parametras(s, v) {
  const { d, t } = v, pas = (pav, variantai) => ({ tipas: 'pasirinkimas', pav, variantai });
  const gyvai = (p) => ({ ...p, gyvai: true }); // detalė vaizde juda kartu su slankikliu
  const sl = (pav, min, max, zingsnis, pradzia, vnt, rodyti, piesinys, apie, mygtukas = 'Palikti taip') => ({ tipas: 'slankiklis', pav, min, max, zingsnis, pradzia, vnt, rodyti, piesinys, apie, mygtukas });
  if (d === 'trapas') return pas(`Grindims yra ${SK.grindys} cm, nuotakas iki stovo ${sk(SK.trasa)} m. Kurį trapą įstatysi?`, [
    { v: 'A', pav: `Aukštas trapas: ${SK.trapai.A.h} cm, vandens užtvara ${SK.trapai.A.u} mm`, apie: 'patogu valyti, didelis pralaidumas' },
    { v: 'B', pav: `Žemas trapas: ${SK.trapai.B.h} cm, vandens užtvara ${SK.trapai.B.u} mm`, apie: 'skirtas plonesnėms grindims' },
    { v: 'C', pav: `Labai žemas trapas: ${SK.trapai.C.h} cm, vandens užtvara ${SK.trapai.C.u} mm`, apie: 'telpa beveik visur' }]);
  if (d === 'gulsciukas' && (t === 'lygisX' || t === 'lygisZ')) {
    const X = t === 'lygisX';
    return { gyvai: true, ...sl(X ? 'Trapo kojeles sureguliuok: kairė–dešinė' : 'Trapo kojeles sureguliuok: galas–priekis', -3, 3, 1, X ? s.tx : s.tz, 'padalų', (x) => (x === 0 ? 'burbuliukas viduryje' : `burbuliukas pasislinkęs į ${x > 0 ? (X ? 'dešinį galą: ten aukščiau' : 'priekį: ten aukščiau') : X ? 'kairį galą: ten aukščiau' : 'galą (prie sienos): ten aukščiau'}`), (x) => PZ.gulsciukas(x, X ? 'kairė' : 'galas (siena)', X ? 'dešinė' : 'priekis'), 'Burbuliukas visada eina į aukštesnį galą. Suk kojeles, kol jis atsidurs viduryje.'), beSkaiciaus: true };
  }
  if (d === 'vamzdis') return gyvai(sl('Kiek žemiau bus vamzdžio galas prie stovo nei prie trapo?', -1, SK.kritimoRiba, 0.5, 0, 'cm', (x) => (x <= 0 ? 'vanduo netekės į stovą' : `${sk(x)} cm per ${sk(SK.trasa)} m – ${pr(x / SK.trasa)} cm metrui (${pr(nuotakoProc(x))} %)`), PZ.nuotakas, `Mažiausias nuolydis – ${sk(SK.nuotMin)} cm kiekvienam metrui (STR 2.07.01:2003).`, 'Nutiesti'));
  if (d === 'rankos' && (t === 'jungtisT' || t === 'jungtisS')) return gyvai(sl(t === 'jungtisT' ? 'Kiek įstumsi vamzdį į trapo atvamzdžio movą?' : 'Kiek įstumsi vamzdį į stovo atšakos movą?', 40, 100, 10, (t === 'jungtisT' ? s.jT : s.jS) ?? 40, '%', (x) => (x === 100 ? 'įstumta iki galo' : 'dar ne iki galo'), PZ.istumta));
  if (d === 'liniuote') return sl('Kiek mm aukščiau trapo jungės bus dušo kraštas?', -4, 14, 1, s.nuol ?? 0, 'mm', (x) => (x < 0 ? 'kraštas žemiau: vanduo bėgs iš dušo' : x === 0 ? 'be nuolydžio: vanduo stovės' : `${x} mm per ${SK.krastas} mm – nuolydis ${pr(grinduProc(x))} %`), PZ.nuolydis, `Nuo trapo vidurio iki krašto – ${SK.krastas} mm. Reikia 1–2 %.`, 'Išlyginti');
  if (d === 'juosta') return sl('Kiek persidengs juostos galai kampe?', 0, 10, 1, 0, 'cm', (x) => (x ? `persidengia ${x} cm` : 'galai tik suglausti'), PZ.perdanga, 'Juostą įspausk į šviežią sandariklį ir išlygink be pūslių.', 'Įklijuoti');
  if (d === 'manzetes') return pas('Kurias manžetes uždėsi ant vamzdžių įvadų?', [
    { v: 'sava', pav: 'Tos pačios sistemos kaip sandariklis', apie: 'gamintojas patvirtina suderinamumą' },
    { v: 'kita', pav: 'Kito gamintojo, likusias nuo kito remonto', apie: 'suderinamumas nepatvirtintas' }]);
  if (d === 'volelis' && t === 'sienos' && s.hi === 0) return sl('Iki kokio aukščio tepsi sienas?', 100, 240, 10, 150, 'cm', (x) => (x < SK.galvute ? `${x} cm: žemiau dušo galvutės (${SK.galvute} cm)` : `${x} cm: ${x - SK.galvute} cm virš galvutės`), PZ.aukstis, `Dušo galvutė šiame pavyzdyje – ${SK.galvute} cm. Dažnai dengiama ne žemiau 2,0 m ir bent 20 cm virš galvutės (tikslinama).`, 'Tepti');
  if (d === 'volelis' && t === 'virsus') return sl('Iki kokio aukščio pakelsi dangą?', s.aukst, 240, 10, s.aukst, 'cm', (x) => `${x} cm: ${x >= SK.galvute ? `${x - SK.galvute} cm virš galvutės` : 'žemiau galvutės'}`, PZ.aukstis, `Dušo galvutė – ${SK.galvute} cm. Po to visą dangą reikės padengti antrą kartą.`, 'Tepti');
  if (d === 'volelis' && t === 'sienos' && (s.hi === 1 || s.kryptisBloga)) return pas(s.hi === 1 ? 'Kaip tepsi antrą sluoksnį?' : 'Kaip pataisysi praleidimus?', [
    { v: 'isilgai', pav: 'Ta pačia kryptimi kaip pirmą', apie: 'lengviau sekti, kur jau teptai' },
    { v: 'skersai', pav: 'Statmenai pirmajam', apie: 'volelis eina skersai' }]);
  if (d === 'plyteles') return pas('Kaip klijuosi plyteles dušo grindyse ir sienose?', [
    { v: 'gerai', pav: 'Elastingais klijais, su tarpu kampuose ir prie trapo', apie: 'klijai drėgnoms patalpoms' },
    { v: 'betarpo', pav: 'Elastingais klijais, plyteles suglausti kampuose be tarpo', apie: 'gražiau atrodo' },
    { v: 'skiedinys', pav: 'Paprastu cementiniu skiediniu, su tarpu kampuose', apie: 'pigiau, maišoma vietoje' }]);
  if (d === 'rankos' && t === 'groteles') return sl('Kaip nustatysi grotelių aukštį prieš plytelę?', -3, 6, 1, s.grot ?? 3, 'mm', (x) => (x > 0 ? `${x} mm aukščiau plytelės: vanduo lieka aplink` : x === 0 ? 'lygiai su plytele' : `${-x} mm žemiau plytelės`), PZ.groteles, 'Grotelės neturi kyšoti virš plytelės.');
  if (d === 'pertvara') return pas('Kaip pastatysi stiklo pertvarą?', [
    { v: 'grindys', pav: 'Pragręžti plyteles grindyse ir prisukti prie perdangos', apie: 'labai tvirtai' },
    { v: 'siena', pav: 'Prie sienos profiliu, o apačioje priklijuoti', apie: 'grindys lieka nepragręžtos' }]);
  if (d === 'rankos' && t === 'trapasP' && s.atidar) return pas('Kaip uždarysi trapo angą?', [
    { v: 'pilnai', pav: 'Įstatyti įdėklą ir groteles', apie: 'įdėkle lieka vanduo' },
    { v: 'be', pav: 'Įdėti tik groteles, įdėklą palikti', apie: 'vanduo nubėgs greičiau' }]);
  return null;
}

export function atlikti(sena, v) {
  const s = kl(sena), iv = [];
  const ne = (tekstas) => ({ s: sena, ivykiai: [{ tipas: 'negalima', tekstas }] });
  const info = (tekstas) => iv.push({ tipas: 'info', tekstas }), klaida = (id, kita = {}) => iv.push({ tipas: 'klaida', id, ...kita }), ok = () => ({ s, ivykiai: iv });
  const rodmuo = (prietaisas, tekstas, t) => iv.push({ tipas: 'rodmuo', prietaisas, tekstas, taskai: [t] });
  const { d, t, kiek } = v;
  if (!galimi(s, d).includes(t)) return ne(kodelNe(s, d) || 'Su šiuo daiktu čia nieko nepadarysi.');
  const beApsaugos = (odai = 'Mišinys pateko ant odos: peršti.', garai = 'Langas uždarytas: garai kaupiasi, svaigsta galva.') => { if (!irSavi(s)) klaida('beApsaugos', { rodmuo: s.pirst ? garai : odai }); };
  const silikonoApsauga = () => beApsaugos('Silikonas pateko ant odos: dirgina.', 'Langas uždarytas: kietėjantis silikonas skleidžia dirginančius garus.');
  const naujasTestas = () => { s.stovi = false; s.zyma = false; s.salia = false; s.testas = false; s.lauk24 = false; };
  const naujaDanga = () => { s.lauk = false; naujasTestas(); };
  const naujasNuotakas = () => { s.band = { p: false, T: false, S: false }; };
  const naujasGalas = () => { s.bandL = false; s.bandJ = false; };
  const slegis = () => s.iv || !s.isl;
  const sul = { efektas: 'potvynis' };

  if (s.vanduo && ['volelis', 'gruntas', 'teptukas', 'juosta', 'manzetes', 'manzeteT', 'plyteles', 'sepetys', 'liniuote', 'mentele'].includes(d)) return ne('Duše stovi bandymo vanduo. Pirma ištrauk aklę ir leisk jam nutekėti.');

  if (d === 'elektrikas') { s.lizdas = false; info('Atestuotas elektrikas atjungė grandinę ir perkėlė lizdą už dušo zonos ribų. Sienoje liko tik uždengta vieta.'); return ok(); }
  if (d === 'meistras') { s.meistr = true; info('Meistras iškviestas. Jis suras, kur praleidžia, o kol kas dušo nenaudok.'); return ok(); }
  if (d === 'rankos' && t === 'lizdas') { klaida('elektra', { rodmuo: 'Lizdas po įtampa, o aplink bus vanduo.' }); return ok(); }

  if (d === 'rankos' && t === 'ventilis') {
    if (s.iv) { s.iv = false; s.isl = false; s.teka = false; info('Linijos ventilis užsuktas. Vamzdyje dar likęs slėgis: išleisk jį pro čiaupą.'); }
    else {
      s.iv = true; s.isl = false;
      if (s.lubos) klaida('naudoja', { rodmuo: 'Dušas vėl su vandeniu, o kaimynui lubos šlampa.' });
      else if (!s.akles && !s.maisyt) klaida('atvira', { ...sul, vieta: 'akles', rodmuo: 'Iš atvirų įvadų trykšta vanduo.' });
      else info('Linijos ventilis atsuktas, vanduo tiekiamas.');
    }
    return ok();
  }
  if (d === 'rankos' && t === 'ciaupas') {
    if (s.iv) { info('Iš čiaupo bėga vanduo: linijos ventilis atsuktas.'); return ok(); }
    s.isl = true; info('Slėgis išleistas: likęs vanduo nubėgo į kibirą.'); return ok();
  }
  if (d === 'rankos' && t === 'langas') { if (s.langas) { info('Langas jau atidarytas.'); return ok(); } s.langas = true; info('Langas atidarytas: patalpa vėdinama.'); return ok(); }
  if (d === 'rankos' && t === 'pirstinesT') { if (s.pirst) { info('Pirštinės ir akiniai jau užsidėti.'); return ok(); } s.pirst = true; info('Pirštinės ir akiniai užsidėti.'); return ok(); }

  if (d === 'rulete') {
    if (t === 'gylis') { s.mg = true; rodmuo('Ruletė', `${SK.grindys} cm`, 'gylis'); info(`Nuo perdangos iki gatavų grindų – ${SK.grindys} cm. Trapas, nuotako kritimas ir plytelė su klijais (${sk(SK.plytele)} cm) turi tilpti į šį aukštį.`); }
    else { s.mt = true; rodmuo('Ruletė', `${sk(SK.trasa)} m`, 'trasa'); info(`Nuo trapo iki stovo atšakos – ${sk(SK.trasa)} m, todėl vamzdis turi nusileisti bent ${sk(SK.nuotMin * SK.trasa)} cm.`); }
    return ok();
  }
  if (d === 'trapas') {
    s.trapas = kiek; s.tx = SK.lygisX; s.tz = SK.lygisZ; naujasNuotakas();
    const tr = SK.trapai[kiek], viso = tr.h + SK.nuotMin * SK.trasa + SK.plytele;
    rodmuo('Aukštis', `${sk(viso)} cm iš ${SK.grindys} cm`, 'duobe');
    if (!telpa(kiek)) klaida('netelpa', { rodmuo: `Trapas ${tr.h} cm + kritimas ${sk(SK.nuotMin * SK.trasa)} cm + plytelė ${sk(SK.plytele)} cm = ${sk(viso)} cm, o yra tik ${SK.grindys} cm: trapas kyšo virš grindų.` });
    else if (tr.u < SK.uztvaraMin) klaida('uztvara', { rodmuo: `Į aukštį trapas telpa, bet jo vandens užtvara tik ${tr.u} mm, o reikia bent ${SK.uztvaraMin} mm.` });
    else info(`Trapas ${tr.h} cm, nuotako kritimas ${sk(SK.nuotMin * SK.trasa)} cm ir plytelė ${sk(SK.plytele)} cm telpa, vandens užtvara ${tr.u} mm. Trapas pastatytas, bet dar neišlygintas.`);
    return ok();
  }
  if (d === 'gulsciukas') {
    if (t === 'lygisX' || t === 'lygisZ') {
      const X = t === 'lygisX'; if (X) s.tx = kiek; else s.tz = kiek;
      rodmuo('Gulsčiukas', kiek === 0 ? 'burbuliukas viduryje' : 'burbuliukas ne viduryje', t);
      info(kiek === 0 ? `Jungė ${X ? 'iš kairės į dešinę' : 'nuo sienos į priekį'} gulsčia.` : 'Jungė dar pakrypusi: burbuliukas rodo aukštesnį galą.');
      return ok();
    }
    const L = t === 'nuolydisL', kur = L ? 'kairėje' : 'priekyje';
    if (s.nuol === null) { rodmuo('Gulsčiukas', 'paviršius neformuotas', t); info('Mišinys supiltas, bet dar neišlygintas. Pirma suformuok nuolydį liniuote.'); return ok(); }
    const gera = !nuolBlogas(s);
    rodmuo('Gulsčiukas', s.nuol > 0 ? `${pr(grinduProc(s.nuol))} %, aukščiau ${kur}` : s.nuol < 0 ? `${pr(grinduProc(-s.nuol))} %, aukščiau prie trapo` : '0 %, gulsčia', t);
    if (L) s.tikrL = gera; else s.tikrP = gera;
    info(gera ? `Iš šios pusės grindys leidžiasi į trapą ${pr(grinduProc(s.nuol))} % (reikia 1–2 %).` : 'Iš šios pusės nuolydis netinkamas: reikia, kad grindys leistųsi į trapą 1–2 %.');
    return ok();
  }
  if (d === 'vamzdis') {
    s.vamzd = kiek; s.jT = null; s.jS = null; naujasNuotakas();
    if (kiek <= 0) klaida('nuotakas', { rodmuo: 'Vamzdis nesileidžia į stovą: vanduo jame liks stovėti.' });
    else if (nuotakoProc(kiek) * 10 < SK.nuotMin * 10 - 1e-6) info(`Vamzdis nutiestas su ${pr(kiek / SK.trasa)} cm metrui nuolydžiu. Dabar sujunk galus.`);
    else info(`Vamzdis nutiestas su ${pr(kiek / SK.trasa)} cm metrui nuolydžiu. Dabar įstumk galus į movas.`);
    return ok();
  }
  // šlapias darbas, kol dušo zonoje likęs lizdas po įtampa
  const lizdasSlapiai = () => { if (s.lizdas) klaida('lizdas', { rodmuo: 'Dirbama su vandeniu, o dušo zonoje lizdas po įtampa.' }); };
  if (d === 'kibiras') {
    if (t === 'idklas') { s.isplauta = true; s.plauk = false; s.bala = false; info('Įdėklas išplautas: plaukų ir muilo nuosėdų nebėra.'); return ok(); }
    if (t === 'trapasP') {
      if (s.misinys && !s.idk) { rodmuo('Trapas', 'vanduo nubėga kiaurai', 'trapasP'); info('Vanduo nubėgo tiesiai į nuotaką: sifono įdėklo trape nėra, todėl vandens užtvaros nėra ir kvapas tebekyla. Pirma iškelk groteles ir įstatyk įdėklą.'); return ok(); }
      if (s.misinys) { rodmuo('Trapas', 'sifone lieka vandens', 'trapasP'); info('Vanduo įpiltas į trapą: sifone lieka vandens užtvara, kuri nepraleidžia kvapo.'); return ok(); }
      if (s.vamzd === null) return ne('Trapas dar neprijungtas prie nuotako: vanduo išsilietų po grindimis. Pirma prijunk.');
      lizdasSlapiai();
      s.band.p = true;
      if (s.vamzd <= 0) { klaida('nuotakas', { rodmuo: 'Vanduo grįžta atgal į trapą: vamzdis nesileidžia į stovą.' }); return ok(); }
      if (nuotakoProc(s.vamzd) * 10 < SK.nuotMin * 10 - 1e-6) { klaida('nuotakas', { rodmuo: 'Vanduo nubėga lėtai ir burbuliuoja: vamzdis beveik gulsčias.' }); return ok(); }
      rodmuo('Vanduo', `nubėga, apie ${pr(W.nuotekuGreitis(46, nuotakoProc(s.vamzd)))} m/s`, 'trapasP'); info('Įpilta į trapą. Dabar kiekvieną jungtį patikrink sausa servetėle.');
      return ok();
    }
    // užpylimo bandymas
    if (!s.akle) { klaida('beAkles', { rodmuo: 'Vanduo iškart nutekėjo pro neužkimštą trapą: bandymas nieko neparodo.' }); return ok(); }
    if (!s.lauk24) { klaida('nelaukta', { rodmuo: 'Neišdžiūvusi danga vandenyje suminkštėjo ir pradėjo luptis.' }); s.hi = 1; naujaDanga(); return ok(); }
    lizdasSlapiai(); s.vanduo = true; s.stovi = false; s.zyma = false; s.salia = false; s.testas = false;
    rodmuo('Vandens lygis', 'iki žymos', 'zyma'); info('Dušas užpiltas iki žymos. Dabar palauk ir stebėk.'); return ok();
  }
  if (d === 'servetele') {
    if (t === 'jungtisT' || t === 'jungtisS') {
      const p = t === 'jungtisT' ? s.jT : s.jS;
      if (!s.band.p) { info('Sausa, bet vandens dar neleidai – tai nieko neįrodo.'); return ok(); }
      if (p !== 100) { klaida('neistumta', { efektas: 'lasa', vieta: t, rodmuo: 'Servetėlė šlapia: jungtis praleidžia.' }); return ok(); }
      s.band[t === 'jungtisT' ? 'T' : 'S'] = true; rodmuo('Servetėlė', 'sausa', t); info('Ši jungtis sausa.'); return ok();
    }
    if (t === 'salia') {
      if (!s.stovi) { info('Vandens dar nepalaikei. Pirma palauk, tada tikrink.'); return ok(); }
      const p = praleidimai(s); if (p.length) return lasa(p);
      s.salia = true; s.testas = s.zyma; rodmuo('Servetėlė', 'sausa', 'salia'); info('Grindys šalia dušo ir apačia sausos.'); return ok();
    }
    // maišytuvo jungtys
    if (!s.bandL) { info('Sausa, bet vandens dar neleidai 10 minučių – tai nieko neįrodo.'); return ok(); }
    if (!s.manz) { klaida('ivadai', { efektas: 'lasa', vieta: 'ivadaiM', rodmuo: 'Siena aplink maišytuvą drėksta: vanduo eina palei vamzdį.' }); return ok(); }
    s.bandJ = true; rodmuo('Servetėlė', 'sausa', 'ivadaiM'); info('Jungtys ir siena aplink maišytuvą sausos.'); return ok();
  }
  if (d === 'misinys') {
    if (s.vamzd === null) return ne('Po mišiniu liktų trapas be nuotako. Pirma nutiesk vamzdį iki stovo ir jį išbandyk.');
    lizdasSlapiai(); beApsaugos(); s.misinys = true; s.sausa = false; s.svaru = false; s.nuol = null; s.tikrL = false; s.tikrP = false;
    if (!isbandytasNuotakas(s)) klaida('neisbandyta', { rodmuo: 'Jungtys po mišiniu, o ar jos sandarios – nežinia.' });
    else info('Mišinys supiltas aplink trapą ir ant vamzdžio. Kol šlapias, liniuote suformuok nuolydį.');
    if (s.tx !== 0 || s.tz !== 0) klaida('kreivas', { rodmuo: 'Trapas užlietas pakrypęs: prieš pilant burbuliukas nebuvo viduryje abiem kryptimis.' });
    return ok();
  }
  if (d === 'liniuote') {
    if (s.hi > 0 || juostaDeta(s)) return ne('Ant nuolydžio jau klijuota hidroizoliacija. Jei nuolydis netinka, nuimk dangą mentele.');
    if (s.sausa) return ne('Mišinys jau sukietėjęs: nuolydžio nebepakeisi. Nukalk jį mentele ir liek iš naujo.');
    s.nuol = kiek; s.tikrL = false; s.tikrP = false; info('Paviršius išlygintas liniuote nuo krašto į trapą iš visų pusių.'); return ok();
  }
  if (d === 'sepetys') {
    if (!s.sausa) return ne('Šviežio mišinio nešluosi: palauk, kol sukietės.');
    if (s.hi > 0) return ne('Ant hidroizoliacijos šluoti nebereikia.');
    s.svaru = true; info('Pagrindas nušluotas: dulkių ir trupinių nėra.'); return ok();
  }
  if (d === 'gruntas') {
    beApsaugos();
    if (!s.sausa) { klaida('gruntBlogai', { rodmuo: 'Gruntas nesigeria: pagrindas drėgnas, lieka balutės.' }); return ok(); }
    if (!s.svaru) { klaida('gruntBlogai', { rodmuo: 'Gruntas sumirko su dulkėmis į purvą ir atsilupa.' }); return ok(); }
    s.grunt = true; s.gsausas = false; info('Pagrindas nugruntuotas. Palauk, kol gruntas nebelips.'); return ok();
  }
  if (d === 'teptukas' || d === 'volelis') {
    if (!pagrindas(s)) { klaida('pagrindas', { rodmuo: !s.sausa ? 'Danga ant drėgno pagrindo burbuliuoja ir lupasi.' : !s.svaru ? 'Danga limpa prie dulkių, o ne prie pagrindo.' : !s.grunt ? 'Danga ant negruntuoto pagrindo lengvai nusiplėšia.' : 'Gruntas dar lipnus: danga neprisitvirtina.' }); return ok(); }
    beApsaugos();
    if (d === 'teptukas') { s.sand = true; info('Šviežias sandariklis užteptas sandūrose, kampuose, aplink įvadus ir trapo jungę. Kol jis šlapias, įspausk juostą ir manžetes.'); return ok(); }
    if (t === 'virsus') { if (kiek <= s.aukst) return ne('Šiame aukštyje danga jau yra.'); s.aukst = kiek; s.hi = 1; naujaDanga(); info(`Danga pakelta iki ${kiek} cm. Dabar visą ją reikia padengti antrą kartą.`); return ok(); }
    if (s.hi === 0) { s.hi = 1; s.aukst = kiek; s.sand = false; naujaDanga(); info(`Pirmas sluoksnis užteptas ant grindų ir sienų iki ${kiek} cm. Išdžiūvęs jis turi būti ne plonesnis nei nurodo gamintojas.`); return ok(); }
    if (s.hi >= 2 && !s.kryptisBloga) return ne('Abu sluoksniai jau užtepti.');
    if (!s.lauk) { klaida('nelaukta', { rodmuo: 'Antras sluoksnis susimaišo su neišdžiūvusiu pirmu: danga minkšta ir nenudžiūsta.' }); return ok(); }
    s.hi = 2; s.kryptisBloga = kiek === 'isilgai'; s.sand = false; naujaDanga();
    if (s.kryptisBloga) info('Antras sluoksnis užteptas ta pačia kryptimi: praleidimai lieka tose pačiose vietose.'); else info('Sluoksnis užteptas statmenai pirmajam. Dabar leisk dangai išdžiūti.');
    return ok();
  }
  if (d === 'juosta') {
    if (!s.sand) { klaida('sausai', { rodmuo: 'Juosta ant sauso pagrindo nelimpa ir atsilupa.' }); return ok(); }
    s.juosta = kiek; if (s.hi) { s.hi = 1; naujaDanga(); } else naujasTestas();
    info(kiek >= SK.perdanga ? `Juosta įklijuota visose sandūrose, galai persidengia ${kiek} cm.` : `Juosta įklijuota, galai persidengia tik ${kiek} cm.`); return ok();
  }
  if (d === 'manzetes' || d === 'manzeteT') {
    if (!s.sand) { klaida('sausai', { rodmuo: 'Manžetė ant sauso pagrindo nelimpa ir atsilupa.' }); return ok(); }
    if (d === 'manzetes') { s.manz = kiek; info('Manžetės uždėtos ant abiejų vamzdžių įvadų ir įspaustos į sandariklį.'); } else { s.manzT = true; info('Trapo manžetė įklijuota: trapo jungė dabar viena su danga.'); }
    if (s.hi) { s.hi = 1; naujaDanga(); info('Kad manžetė būtų sandari, ją dar reikia padengti iš viršaus.'); } else naujasTestas();
    return ok();
  }
  if (d === 'laikrodis') {
    if (t === 'kampaiP') {
      if (s.slapia) { s.slapia = false; info('Išpjautos siūlės išdžiūvo ir švarios.'); }
      else { s.minkstas = false; rodmuo('Laikrodis', '24 h (tikslinama)', 'kampaiP'); info('Praėjo para: silikonas sukietėjo. Pvz., Ceresit CS 25 kietėja apie 2 mm per parą esant +23 °C; savo gaminio laiką žiūrėk apraše (tikslinama).'); }
      return ok();
    }
    if (t === 'maisytuvasT') {
      if (s.plauk) { info('Vanduo kaupiasi aplink trapą: kažkas trukdo nutekėti. Užsuk maišytuvą ir patikrink trapą.'); return ok(); }
      s.bandL = true; rodmuo('Laikrodis', '10 min (tikslinama)', 'maisytuvasT'); info('Vanduo bėgo dešimt minučių. Dabar patikrink jungtis servetėle.'); return ok();
    }
    if (s.vanduo) {
      s.stovi = true; const mm = kritimas(praleidimai(s).reduce((a, k) => a + (PLYSIAI[k] || 0), 0));
      rodmuo('Laikrodis', '24 h (tikslinama)', 'zyma'); info(mm > 0 ? `Praėjo para. Vandens lygis nukrito apie ${pr(mm)} mm – pažiūrėk į žymą ir grindis šalia.` : 'Praėjo para. Dabar pažiūrėk, ar vandens lygis ties žyma, ir patikrink grindis šalia.'); return ok();
    }
    if (!s.sausa) { s.sausa = true; info('Praėjo džiūvimo laikas: mišinys sukietėjo ir išdžiūvo. Kiek laukti, nurodo mišinio gamintojas (tikslinama).'); return ok(); }
    if (s.grunt && !s.gsausas) { s.gsausas = true; info('Gruntas išdžiūvo ir nebelimpa. Laiką nurodo gamintojas (tikslinama).'); return ok(); }
    if (s.hi >= 2 && !s.lauk24) { s.lauk = true; s.lauk24 = true; info('Praėjo 12–24 valandos (Mapegum WPS pavyzdys): danga išdžiūvo, galima bandyti užpylimu ir klijuoti plyteles.'); return ok(); }
    if (s.hi === 1 && !s.lauk) { s.lauk = true; info('Praėjo apie 60 minučių: pirmas sluoksnis nebelimpa, galima tepti antrą.'); return ok(); }
    info('Dabar niekas nedžiūsta: laukti nėra ko.'); return ok();
  }
  if (d === 'mentele') {
    if (t === 'grindys') { s.misinys = false; s.nuol = null; s.tikrL = false; s.tikrP = false; s.sausa = false; s.svaru = false; s.grunt = false; s.gsausas = false; naujasTestas(); info('Mišinys nukaltas: trapas ir vamzdis vėl matyti.'); return ok(); }
    if (t === 'sienos') { s.sand = false; s.juosta = null; s.manz = null; s.manzT = false; s.hi = 0; s.aukst = null; s.kryptisBloga = false; naujaDanga(); info('Danga su juosta ir manžetėmis nuimta iki pagrindo.'); return ok(); }
    // plytelės
    if (s.lubos) { klaida('ardo', { rodmuo: 'Atplėšiant plytelę plyšta ir hidroizoliacija po ja: nuotėkis padidėja.' }); return ok(); }
    if (s.maisyt || s.laik || s.pertv) return ne('Pirma nuimk, kas pritvirtinta ant plytelių: maišytuvą, laikiklį ir pertvarą (rankomis).');
    s.plyt = null; s.glaist = false; s.kampai = null; s.minkstas = false; s.slapia = false; s.grot = null; s.atidar = false; s.gr = false; s.hole = false; s.teka = false; s.bala = false; naujasGalas(); info('Plytelės atsargiai nuimtos, hidroizoliacija po jomis liko.'); return ok();
  }
  if (d === 'peilis') { const buvo = s.kampai; s.kampai = null; s.minkstas = false; s.slapia = buvo === 'suskile' || buvo === 'glaistas'; naujasGalas(); info(s.slapia ? 'Sena siūlė išpjauta. Kampas drėgnas: leisk išdžiūti.' : 'Silikonas išpjautas.'); return ok(); }
  if (d === 'akle') { s.akle = true; info('Trapo anga užkimšta bandymo akle.'); return ok(); }
  if (d === 'plyteles') {
    if (s.akle) return ne('Trapas dar užkimštas: pirma ištrauk aklę.');
    if (s.hi === 0) { klaida('beHi', { rodmuo: 'Plytelės ir siūlės vandenį praleidžia: jis eina tiesiai į grindis.' }); return ok(); }
    s.plyt = kiek; s.glaist = false; s.kampai = null; s.minkstas = false; s.grot = null; s.atidar = false; s.teka = false; naujasGalas();
    if (s.hi < 2) klaida('vienas', { rodmuo: 'Po vienu sluoksniu liko praleidimų.' });
    else if (!s.testas) klaida('nebandyta', { rodmuo: 'Sandarumas neįrodytas, o po plytelėmis jo nebepatikrinsi.' });
    else if (!s.manz) klaida('ivadai', { rodmuo: 'Vamzdžių įvadai uždengti be manžečių.' });
    else if (s.aukst < SK.aukstis) klaida('zemai', { rodmuo: `Siena virš ${s.aukst} cm liko be dangos.` });
    else if (kiek === 'gerai') info('Plytelės priklijuotos ant grindų ir sienų. Nuolydis išliko, po plytelėmis tuštumų nėra.');
    if (kiek === 'betarpo') klaida('betarpo', { rodmuo: 'Plytelės kampuose suspaustos: judėjimo nėra kur dėtis.' });
    if (kiek === 'skiedinys') klaida('klijai', { rodmuo: 'Skiedinys kietas: plytelė ant judančio pagrindo atšoka.' });
    return ok();
  }
  if (d === 'glaistas') {
    if (t === 'siules') { s.glaist = true; info('Plytelių siūlės užglaistytos.'); return ok(); }
    s.kampai = 'glaistas'; naujasGalas(); klaida('kietas', { rodmuo: 'Kietas glaistas kampe po kurio laiko suskyla.' }); return ok();
  }
  if (d === 'silikonas') {
    if (t === 'laikiklisV') { silikonoApsauga(); s.hole = true; info('Skylės užpildytos sanitariniu silikonu: danga po plytele vėl sandari.'); return ok(); }
    if (s.kampai) return ne('Kampe jau yra siūlė. Pirma ją išpjauk peiliu.');
    if (s.slapia) { klaida('silDregnas', { rodmuo: 'Silikonas ant drėgno kampo nelimpa ir atšoka.' }); return ok(); }
    silikonoApsauga(); s.kampai = 'silikonas'; s.minkstas = true; naujasGalas(); info('Kampai ir sandūros užpildyti sanitariniu silikonu, siūlė ištisa. Jis dar minkštas: vandens neleisk, kol sukietės (laikrodis).'); return ok();
  }
  if (d === 'maisytuvas') {
    if (s.akles) return ne('Įvaduose dar stovi aklės: pirma jas išsuk rankomis.');
    s.maisyt = true; naujasGalas();
    if (slegis()) { klaida('neuzsukta', { ...sul, vieta: 'ivadaiM', rodmuo: 'Montuojama su slėgiu: vanduo trykšta iš įvado.' }); return ok(); }
    info('Maišytuvas prisuktas prie įvadų per tarpines, rozetės prigludo prie plytelių.'); return ok();
  }
  if (d === 'ieskiklis') { s.iesk = true; rodmuo('Ieškiklis', 'taškuose tuščia', 'laikiklisV'); info('Maišytuvo vamzdžiai eina žemyn, laikiklio gręžimo taškuose nieko nėra.'); return ok(); }
  if (d === 'greztuvas') { if (!s.iesk) klaida('grezta', { rodmuo: 'Gręžta aklai: kas už plytelės, nežinia.' }); else info('Išgręžtos dvi skylės laikikliui. Gręžimas pradurė ir hidroizoliaciją.'); s.gr = true; return ok(); }
  if (d === 'laikiklis') {
    if (!s.gr) return ne('Pirma išgręžk skyles (o dar prieš tai – patikrink sieną ieškikliu).');
    s.laik = true; if (!s.hole) klaida('skyles', { rodmuo: 'Pro skyles aplink varžtus vanduo eina po plytelėmis.' }); else info('Laikiklis prisuktas, dušo galvutė 180 cm aukštyje.'); return ok();
  }
  if (d === 'pertvara') {
    s.pertv = kiek; if (kiek === 'grindys') klaida('grindys', { efektas: 'lasa', vieta: 'pertvaraV', rodmuo: 'Varžtai pradurė grindų hidroizoliaciją.' }); else info('Pertvara pritvirtinta prie sienos profiliu, apačia priklijuota.'); return ok();
  }
  if (d === 'ideklas') { s.idk = true; s.isplauta = true; s.plauk = false; s.bala = false; info('Naujas sifono įdėklas įstatytas į trapą.'); return ok(); }
  if (d === 'rankos') return rankos(s, v, { iv, info, klaida, ok, rodmuo, ne, naujasNuotakas, naujasGalas, slegis, sul });
  return ne('Su šiuo daiktu čia nieko nepadarysi.');

  function lasa(p) {
    const mm = kritimas(p.reduce((a, k) => a + (PLYSIAI[k] || 0), 0));
    rodmuo('Vandens lygis', `nukrito apie ${pr(mm)} mm`, 'zyma');
    for (const id of p) klaida(id, { efektas: 'lasa', vieta: id === 'junge' ? 'trapasP' : 'salia', rodmuo: `Vandens lygis nukrito apie ${pr(mm)} mm per parą: kažkur praleidžia.` });
    s.stovi = false; s.zyma = false; s.salia = false; s.testas = false;
    return ok();
  }
}

function rankos(s, v, { info, klaida, ok, rodmuo, ne, naujasNuotakas, naujasGalas, slegis, sul }) {
  const { t, kiek } = v;
  if (t === 'junge') { s.trapas = null; s.vamzd = null; s.jT = null; s.jS = null; s.tx = SK.lygisX; s.tz = SK.lygisZ; naujasNuotakas(); info('Trapas su vamzdžiu išimti.'); return ok(); }
  if (t === 'trasa') { s.vamzd = null; s.jT = null; s.jS = null; naujasNuotakas(); info('Vamzdis nuimtas: nutiesk iš naujo.'); return ok(); }
  if (t === 'jungtisT' || t === 'jungtisS') {
    if (t === 'jungtisT') s.jT = kiek; else s.jS = kiek; naujasNuotakas();
    info(kiek === 100 ? 'Vamzdis įstumtas į movą iki galo.' : `Vamzdis įstumtas ${kiek} %.`); return ok();
  }
  if (t === 'zyma') {
    if (!s.stovi) { info('Vanduo ką tik įpiltas: lygis dar ties žyma ir tai nieko neįrodo. Palauk.'); return ok(); }
    const p = praleidimai(s);
    if (p.length) { const mm = kritimas(p.reduce((a, k) => a + (PLYSIAI[k] || 0), 0)); rodmuo('Vandens lygis', `nukrito apie ${pr(mm)} mm`, 'zyma'); for (const id of p) klaida(id, { efektas: 'lasa', vieta: id === 'junge' ? 'trapasP' : 'salia', rodmuo: `Vandens lygis nukrito apie ${pr(mm)} mm per parą: kažkur praleidžia.` }); s.stovi = false; s.zyma = false; s.salia = false; s.testas = false; return ok(); }
    s.zyma = true; s.testas = s.salia; rodmuo('Vandens lygis', 'ties žyma', 'zyma'); info('Vandens lygis nenukrito.'); return ok();
  }
  if (t === 'trapasP') {
    if (s.akle) { s.akle = false; const buvo = s.vanduo; s.vanduo = false; s.stovi = false; info(buvo ? 'Aklė ištraukta: vanduo nubėgo į nuotaką.' : 'Aklė ištraukta.'); return ok(); }
    if (s.teka) return ne('Kol bėga vanduo, trapo neardyk: pirma užsuk maišytuvą.');
    if (!s.atidar) {
      s.atidar = true; s.bala = false; naujasGalas();
      info(!s.idk ? 'Grotelės iškeltos. Trape nėra sifono įdėklo – todėl ir kvepia: kanalizacijos oras eina tiesiai į vonią.' : s.plauk ? 'Grotelės ir įdėklas iškelti: įdėklas pilnas plaukų ir muilo.' : 'Grotelės ir įdėklas išsiima lengvai.');
      return ok();
    }
    s.atidar = false; naujasGalas();
    if (kiek === 'be') { s.idk = false; klaida('beIdeklo', { rodmuo: 'Be įdėklo sifone nėra vandens užtvaros.' }); return ok(); }
    info(s.idk ? 'Įdėklas ir grotelės įstatyti, įdėkle liko vandens.' : 'Grotelės uždėtos, bet įdėklo trape nėra.'); return ok();
  }
  if (t === 'groteles') { s.grot = kiek; s.bala = false; naujasGalas(); info(kiek >= SK.grotMin && kiek <= SK.grotMax ? 'Grotelės lygiai su plytele arba šiek tiek žemiau.' : kiek > 0 ? 'Grotelės kyšo virš plytelės.' : 'Grotelės giliai įdubusios.'); return ok(); }
  if (t === 'akles') { s.akles = false; if (slegis()) klaida('neuzsukta', { ...sul, vieta: 'akles', rodmuo: 'Aklė išsukta su slėgiu: vanduo trykšta.' }); else info('Aklės išsuktos: įvaduose vandens nėra.'); return ok(); }
  if (t === 'ivadaiM') {
    if (slegis()) { klaida('neuzsukta', { ...sul, vieta: 'ivadaiM', rodmuo: 'Atsukta su slėgiu: vanduo trykšta iš įvado.' }); return ok(); }
    s.maisyt = false; s.akles = true; s.teka = false; naujasGalas(); info('Maišytuvas nuimtas, įvadai vėl uždaryti aklėmis.'); return ok();
  }
  if (t === 'maisytuvasT') {
    if (s.teka) { s.teka = false; info('Maišytuvas užsuktas.'); return ok(); }
    if (!s.iv) { info('Vanduo neteka: linijos ventilis užsuktas.'); return ok(); }
    if (s.atidar) return ne('Trapas atidarytas: pirma įdėk įdėklą ir groteles.');
    s.teka = true; s.bala = !!s.plauk || grotBlogos(s) || nuolBlogas(s);
    if (s.akle) { klaida('akleLiko', { efektas: 'potvynis', vieta: 'trapasP', rodmuo: 'Vanduo nebėga: trapas užkimštas ir dušas lipa per kraštą.' }); s.teka = false; return ok(); }
    if (s.lubos) { klaida('naudoja', { rodmuo: 'Vanduo bėga, o kaimynui lubos šlampa.' }); return ok(); }
    if (s.minkstas) { s.teka = false; klaida('silMinkstas', { rodmuo: 'Silikonas dar minkštas: vanduo jį plauna iš kampo. Maišytuvą tuoj pat užsukai.' }); return ok(); }
    if (s.lizdas) klaida('lizdas', { rodmuo: 'Purslai pasiekia lizdą.' });
    const blogai = [];
    if (s.plauk) info('Vanduo lėtai nubėga ir telkšo aplink trapą.');
    if (!s.idk) klaida('beIdeklo', { rodmuo: 'Iš trapo sklinda kvapas: įdėklo nėra.' }), blogai.push(1);
    if (s.tx || s.tz) klaida('kreivas', { rodmuo: 'Prie vienos grotelių pusės vanduo neišbėga.' }), blogai.push(1);
    if (nuolBlogas(s)) klaida('nuolydis', { rodmuo: s.nuol < 0 ? 'Vanduo bėga nuo trapo ir iš dušo.' : s.nuol > SK.nuolMax ? 'Grindys per stačios: slidu.' : 'Balos lieka prie dušo krašto.' }), blogai.push(1);
    if (grotBlogos(s)) klaida('groteles', { rodmuo: s.grot > 0 ? 'Aplink groteles telkšo vanduo.' : 'Grotelės įdubusios: į jas sukrenta purvas ir pėda.' }), blogai.push(1);
    if (s.trapas && SK.trapai[s.trapas].u < SK.uztvaraMin) klaida('uztvara', { rodmuo: 'Iš trapo sklinda kvapas: užtvara per maža.' }), blogai.push(1);
    if (s.vamzd !== null && nuotakoProc(s.vamzd) * 10 < SK.nuotMin * 10 - 1e-6) klaida('nuotakas', { rodmuo: 'Vanduo nubėga lėtai ir burbuliuoja.' }), blogai.push(1);
    if (!blogai.length && !s.plauk) { rodmuo('Vanduo', 'nubėga į trapą, balų nėra', 'maisytuvasT'); info('Pažiūrėk vaizde „Dušo dugnas“: vanduo teka tik į trapą. Leisk dešimt minučių (tikslinama) ir tada patikrink jungtis.'); }
    return ok();
  }
  if (t === 'laikiklisV') { s.laik = false; s.hole = false; info('Laikiklis nuimtas: skylės sienoje liko.'); return ok(); }
  if (t === 'pertvaraV') { s.pertv = null; info('Pertvara nuimta.'); return ok(); }
  return ne('Su šiuo daiktu čia nieko nepadarysi.');
}

export const klaidos = {
  neuzsukta: { pav: 'Dirbama su slėgiu', kritine: true, pasekme: 'Vanduo trykšta iš įvado, užlieja vonią, sienas ir kaimynus.', kodel: 'Kol vamzdis atviras, linijoje neturi būti vandens ir slėgio.', taisyti: 'Pirma užsuk linijos ventilį ir išleisk slėgį pro čiaupą.' },
  atvira: { pav: 'Vanduo atsuktas į atvirus įvadus', kritine: true, pasekme: 'Vanduo trykšta iš sienos ir užlieja patalpą.', kodel: 'Ventilį atsuk tik tada, kai maišytuvas sumontuotas arba įvadai užaklinti.', taisyti: 'Užsuk ventilį, sumontuok maišytuvą ir tik tada atsuk.' },
  elektra: { pav: 'Pats lietei elektros lizdą', kritine: true, pasekme: 'Drėgnoje patalpoje elektros smūgis gali būti mirtinas.', kodel: 'Elektros darbus vonioje atlieka atestuotas elektrikas: simuliatorius teisės dirbti elektriku nesuteikia.', taisyti: 'Neliesk. Išsikviesk atestuotą elektriką.' },
  lizdas: { pav: 'Lizdas liko dušo zonoje', kritine: true, pasekme: 'Purslai pasiekia lizdą: mirtinas elektros smūgis.', kodel: 'Dušo zonoje lizdų ir jungiklių neturi būti.', taisyti: 'Prieš dirbdamas iškviesk atestuotą elektriką, kad atjungtų ir perkeltų.' },
  grezta: { pav: 'Gręžta nepatikrinus sienos', kritine: true, pasekme: 'Pragręžtas vamzdis užlieja, pragręžtas laidas gali nutrenkti.', kodel: 'Sienos viduje vamzdžių ir laidų nematyti.', taisyti: 'Pirma ieškikliu patikrink gręžimo vietas.' },
  netelpa: { pav: 'Trapas netelpa į grindų aukštį', pasekme: 'Grindys išeina per aukštos arba nuotakas lieka be nuolydžio: vanduo stovi ir smirda.', kodel: `Grindų konstrukcija turi sutalpinti trapą, nuotako kritimą ir plytelę su klijais (čia ${SK.grindys} cm).`, taisyti: 'Išimk trapą ir rink žemesnį, bet su bent 50 mm užtvara. Jei netelpa joks – geriau dušo padėklas.' },
  uztvara: { pav: 'Trapo užtvara per maža', pasekme: 'Išdžiūvusi ar ištraukta užtvara praleidžia kanalizacijos kvapą.', kodel: `Trapo hidraulinė užtvara turi būti bent ${SK.uztvaraMin} mm (STR 2.07.01:2003).`, taisyti: 'Rink trapą su bent 50 mm užtvara.' },
  nuotakas: { pav: 'Nuotakas be reikiamo nuolydžio', pasekme: 'Vanduo nubėga lėtai, vamzdyje lieka nuosėdos, jis užsikemša.', kodel: `Nevėdinamo trapo nuotako nuolydis turi būti bent ${sk(SK.nuotMin)} cm metrui.`, taisyti: 'Nuimk vamzdį ir nutiesk su didesniu nuolydžiu iki stovo.' },
  neistumta: { pav: 'Nuotako jungtis neįstumta iki galo', pasekme: 'Jungtis praleidžia; po grindimis ji sugadintų perdangą ir kaimynų lubas.', kodel: 'Sandarinimo žiedas sandarina tik tada, kai galas įlindęs per visą movos gylį.', taisyti: 'Įstumk iki galo ir išbandyk dar kartą.' },
  neisbandyta: { pav: 'Grindys liejamos neišbandžius nuotako', kritine: true, pasekme: 'Nesandari jungtis lieka po grindimis ir užlieja kaimynus.', kodel: 'Po mišiniu nesandarumo nebepasieksi.', taisyti: 'Prieš liejant įpilk vandens ir servetėle patikrink kiekvieną jungtį.' },
  beApsaugos: { pav: 'Dirbama be pirštinių, akinių ar vėdinimo', pasekme: 'Cementas ėsdina odą, gruntai ir sandarikliai dirgina akis ir kvėpavimo takus.', kodel: 'Mišiniai ir sandarikliai yra cheminės medžiagos.', taisyti: 'Užsimauk pirštines, užsidėk akinius ir atidaryk langą.' },
  kreivas: { pav: 'Trapas įlietas pakrypęs', pasekme: 'Vanduo prie vienos pusės neišbėga, sifonas išdžiūsta.', kodel: 'Trapo jungė turi būti gulsčia abiem kryptimis.', taisyti: 'Sureguliuok kojeles pagal gulsčiuką prieš liedamas.' },
  nuolydis: { pav: 'Netinkamas dušo grindų nuolydis', pasekme: 'Vanduo telkšo arba bėga iš dušo; per stačiai – slidu.', kodel: 'Dušo grindys turi leistis į trapą 1–2 % iš visų pusių.', taisyti: 'Kol nepadengta hidroizoliacija, perdaryk mišinį; po jos – nuimk dangą ir nukalk.' },
  gruntBlogai: { pav: 'Gruntuojamas drėgnas ar dulkėtas pagrindas', pasekme: 'Gruntas neįsigeria ir atsilupa kartu su viskuo, kas ant jo.', kodel: 'Gruntas laikosi tik ant tvirto, sauso ir švaraus paviršiaus.', taisyti: 'Palauk, kol išdžius, nušluok ir gruntuok iš naujo.' },
  pagrindas: { pav: 'Hidroizoliacija ant netinkamo pagrindo', kritine: true, pasekme: 'Danga atšoka ir praleidžia vandenį po plytelėmis.', kodel: 'Pagrindas turi būti sausas, švarus, nugruntuotas, o gruntas – išdžiūvęs.', taisyti: 'Palauk, nušluok, nugruntuok, palauk ir tik tada tepk.' },
  sausai: { pav: 'Juosta ar manžetė be šviežio sandariklio', pasekme: 'Ji nelimpa ir sandūroje lieka tarpas.', kodel: 'Juosta įspaudžiama į šviežią sandariklį, o ne klijuojama ant sauso pagrindo.', taisyti: 'Pirma teptuku užtepk sandariklį, tada spausk juostą.' },
  perdanga: { pav: 'Juostos galai persidengia per mažai', pasekme: 'Ties sandūra lieka plyšys.', kodel: `Knauf sistemoje persidengimas turi būti bent ${SK.perdanga} cm.`, taisyti: 'Nuimk ir įklijuok juostą su bent 5 cm persidengimu.' },
  kampai: { pav: 'Kampai ir sandūros be juostos', kritine: true, pasekme: 'Judant konstrukcijai danga kampe plyšta, drėgmė eina į sieną ir grindis.', kodel: 'Daugiausia nuotėkių atsiranda būtent sandūrose, o ne lygiame plote.', taisyti: 'Įklijuok juostą ir kampus į šviežią sandariklį, padenk iš viršaus.' },
  ivadai: { pav: 'Vamzdžių įvadai be manžečių', kritine: true, pasekme: 'Vanduo patenka į sieną palei vamzdį: drėgna siena už maišytuvo.', kodel: 'Aplink vamzdį danga viena neišlaiko.', taisyti: 'Uždėk manžetes į sandariklį ir padenk.' },
  junge: { pav: 'Trapo jungė nesujungta su hidroizoliacija', kritine: true, pasekme: 'Vanduo po plytelėmis nueina šalia trapo: drėgmė apačioje aplink trapą.', kodel: 'Trapo jungė ir danga turi sudaryti vieną ištisą sandarią dėžę.', taisyti: 'Įklijuok trapo manžetę pagal gamintoją ir padenk.' },
  sistema: { pav: 'Sumaišytos skirtingų gamintojų dalys', pasekme: 'Manžetės ar juosta neprikimba ir atsilupa.', kodel: 'Suderinamumą patvirtina tik gamintojas.', taisyti: 'Naudok vienos sistemos sandariklį, juostą ir manžetes.' },
  vienas: { pav: 'Tik vienas sluoksnis', kritine: true, pasekme: 'Lieka skylutės, pro kurias eina vanduo.', kodel: 'Du ploni sluoksniai uždengia vienas kito praleidimus (Mapegum WPS).', taisyti: 'Patepk antrą sluoksnį statmenai, išlauk ir išbandyk.' },
  kryptis: { pav: 'Antras sluoksnis ta pačia kryptimi', pasekme: 'Volelio praleidimai lieka tose pačiose vietose.', kodel: 'Skersai tepant antras sluoksnis uždengia pirmojo dryžius.', taisyti: 'Tepk dar vieną sluoksnį statmenai.' },
  nelaukta: { pav: 'Neišlaukta, kol išdžius', pasekme: 'Danga neišdžiūsta, sandarikliai ir klijai blogai limpa.', kodel: 'Džiūvimo laiką nurodo gamintojas (pvz., apie 60 min tarp sluoksnių ir 12–24 h iki plytelių).', taisyti: 'Palauk nurodytą laiką ir kartok.' },
  zemai: { pav: 'Sienos padengtos per žemai', pasekme: 'Purslai drėkina sieną virš dangos: pelėsis ir atšokusios plytelės.', kodel: `Purslai pasiekia sieną virš dušo galvutės (čia ${SK.galvute} cm), todėl danga turi siekti bent ${SK.aukstis} cm (tikslinama).`, taisyti: 'Pakelk dangą aukščiau ir padenk antrą kartą.' },
  beHi: { pav: 'Plytelės be hidroizoliacijos', kritine: true, pasekme: 'Vanduo pro siūles eina į grindis ir pas kaimynus.', kodel: 'Plytelės ir siūlės nėra sandarios.', taisyti: 'Pirma juosta, manžetės, du sluoksniai ir bandymas.' },
  nebandyta: { pav: 'Plytelės be sandarumo bandymo', kritine: true, pasekme: 'Nuotėkis pastebimas tik pabrinkus grindims ar kaimynui skambinant.', kodel: 'Po plytelėmis skylės rasti beveik neįmanoma.', taisyti: 'Išdžiovinęs užkimšk trapą, užpildyk vandeniu ir palik parai (tikslinama).' },
  beAkles: { pav: 'Užpylimas neužkimšus trapo', pasekme: 'Vanduo iškart nuteka: bandymas nieko neparodo.', kodel: 'Vanduo turi stovėti ant dangos, kitaip jos neišbandysi.', taisyti: 'Įstatyk trapo aklę ir tik tada pilk.' },
  klijai: { pav: 'Netinkami plytelių klijai', pasekme: 'Plytelės atšoka, siūlės suskyla.', kodel: 'Drėgnoje vietoje ant judančio pagrindo reikia elastingų klijų.', taisyti: 'Nuimk plyteles ir klijuok elastingais klijais.' },
  betarpo: { pav: 'Kampuose ir prie trapo nepaliktas tarpas', pasekme: 'Plytelės spaudžia viena kitą ir skyla ar atšoka.', kodel: 'Kampų tarpą užpildo elastingas silikonas, kuris leidžia judėti.', taisyti: 'Palik tarpą kampuose ir prie trapo.' },
  kietas: { pav: 'Kampuose kietas glaistas vietoj silikono', pasekme: 'Siūlė suskyla ir praleidžia vandenį.', kodel: 'Kietas glaistas kampe neatlaiko judėjimo.', taisyti: 'Išpjauk, išdžiovink ir užpildyk sanitariniu silikonu.' },
  silDregnas: { pav: 'Silikonas ant drėgno kampo', pasekme: 'Silikonas neprilimpa ir atšoka, po juo veisiasi pelėsis.', kodel: 'Sanitarinis silikonas limpa tik prie sauso ir švaraus paviršiaus.', taisyti: 'Palauk (laikrodis), kol kampas išdžius, ir tik tada pilk silikoną.' },
  silMinkstas: { pav: 'Dušas paleistas, kol silikonas minkštas', pasekme: 'Vanduo išplauna nesukietėjusią siūlę: ji atšoka ir praleidžia.', kodel: 'Silikonas kietėja palaipsniui, nuo paviršiaus gilyn (pvz., Ceresit CS 25 – apie 2 mm per parą; tikslinama pagal gaminį).', taisyti: 'Nelaikyk vandens ant šviežios siūlės: palauk (laikrodis), kol sukietės, ir tik tada bandyk.' },
  akleLiko: { pav: 'Aklė palikta trape', pasekme: 'Vanduo nenuteka ir išsilieja per dušo kraštą.', kodel: 'Po užpylimo bandymo aklę reikia ištraukti.', taisyti: 'Ištrauk aklę.' },
  groteles: { pav: 'Netinkamas grotelių aukštis', pasekme: 'Aplink groteles telkšo vanduo arba į jas krenta purvas.', kodel: 'Grotelės turi būti lygiai su plytele arba šiek tiek žemiau.', taisyti: 'Sureguliuok grotelių aukštį.' },
  skyles: { pav: 'Skylės sienoje neužsandarintos', pasekme: 'Vanduo pro skyles patenka po plytelėmis.', kodel: 'Varžtas praduria hidroizoliaciją.', taisyti: 'Nuimk laikiklį, užpildyk skyles silikonu ir pritvirtink iš naujo.' },
  grindys: { pav: 'Pragręžtos dušo grindys', kritine: true, pasekme: 'Vanduo teka pro skylę į perdangą.', kodel: 'Per grindų hidroizoliaciją nieko netvirtink.', taisyti: 'Tvirtink prie sienos su sandarikliu arba klijuok.' },
  beIdeklo: { pav: 'Trapas paliktas be sifono įdėklo', pasekme: 'Iš trapo sklinda kanalizacijos kvapas.', kodel: 'Vandens užtvara įdėkle neleidžia kvapui pakilti.', taisyti: 'Įstatyk įdėklą ir įpilk vandens.' },
  ardo: { pav: 'Ardoma savarankiškai', pasekme: 'Suplėšoma hidroizoliacija ir nuotėkis tik padidėja.', kodel: 'Kur praleidžia, randa meistras su įranga.', taisyti: 'Nebeliesk plytelių, užsuk vandenį ir kviesk meistrą.' },
  naudoja: { pav: 'Nesandarus dušas naudojamas toliau', pasekme: 'Kaimyno lubos šlampa, byra tinkas, gali atsirasti pelėsis.', kodel: 'Kol nežinia, kur praleidžia, vandens leisti negalima.', taisyti: 'Užsuk vandenį ir kviesk meistrą.' },
};

const V = (d, t, kiek) => ({ d, t, ...(kiek !== undefined && { kiek }) });
const rk = (t, kiek) => V('rankos', t, kiek);
// Kas dar trukdo pasiekti reikiamą sluoksnį: k = 3 – nuimti, kas ant plytelių, ir plyteles; 2 – dar ir dangą; 1 – dar ir mišinį
function atverti(s, k) {
  if (s.akle) return rk('trapasP');
  if (s.teka) return rk('maisytuvasT');
  if (s.plyt) {
    if (s.maisyt) return s.iv ? rk('ventilis') : !s.isl ? rk('ciaupas') : rk('ivadaiM');
    if (s.laik) return rk('laikiklisV');
    if (s.pertv) return rk('pertvaraV');
    return V('mentele', 'plytelesT');
  }
  if (k <= 2 && dangaYra(s)) return V('mentele', 'sienos');
  if (k <= 1 && s.misinys) return V('mentele', 'grindys');
  return null;
}
// Tas pats kaip atverti(), tik žodžiais: ką pirma nuimti, kad žingsnį būtų galima taisyti
const TRUKDO = {
  'mentele plytelesT': 'Tai, ką reikia taisyti, yra po plytelėmis: pirma mentele nuimk plyteles.',
  'mentele sienos': 'Pirma mentele nuimk hidroizoliacijos dangą su juosta ir manžetėmis.',
  'mentele grindys': 'Dušo grindys jau išlietos: pirma mentele nukalk mišinį.',
  'rankos trapasP': 'Pirma rankomis ištrauk bandymo aklę.',
  'rankos maisytuvasT': 'Pirma rankomis užsuk maišytuvą.',
  'rankos ventilis': 'Reikės nuimti maišytuvą: pirma užsuk linijos ventilį.',
  'rankos ciaupas': 'Reikės nuimti maišytuvą: pirma išleisk slėgį pro čiaupą virš kibiro.',
  'rankos ivadaiM': 'Pirma rankomis nuimk maišytuvą.',
  'rankos laikiklisV': 'Pirma rankomis nuimk dušo laikiklį.',
  'rankos pertvaraV': 'Pirma rankomis nuimk pertvarą.',
};
export const trukdo = (s, k) => { const v = atverti(s, k); return v ? TRUKDO[`${v.d} ${v.t}`] : null; };
const poDanga = (s) => trukdo(s, 3);
const trapasOk = (s) => s.trapas === 'B';
const nuotakasOk = (s) => s.vamzd !== null && s.vamzd >= SK.nuotMin * SK.trasa && s.jT === 100 && s.jS === 100;
const sandari = (s) => s.juosta !== null && s.manz === 'sava' && s.manzT;
const nuolOk = (s) => s.nuol !== null && !nuolBlogas(s);
const kol = (s) => (s.hi >= 2 && !s.kryptisBloga);

export const zingsniai = [
  { id: 'vanduoU', nr: [], pav: 'Užsuk vandenį ir išleisk slėgį', zona: 'vanduo', ka: 'Užsuk linijos ventilį, tada atsuk čiaupą virš kibiro ir leisk vandeniui nubėgti.', kodel: 'Vėliau montuosi maišytuvą: linijoje neturi būti nei vandens, nei slėgio.', tikrinti: 'Iš čiaupo nieko nebėga.', atlikta: (s) => s.maisyt || (!s.iv && s.isl), kitas: (s) => (s.iv ? rk('ventilis') : rk('ciaupas')) },
  { id: 'elektra', nr: [], pav: 'Iškviesk elektriką dėl lizdo', zona: 'elektra', ka: 'Dušo zonoje ant sienos yra lizdas. Pats jo neliesk: iškviesk atestuotą elektriką, kad atjungtų ir perkeltų.', kodel: 'Dušo zonoje lizdų ir jungiklių neturi būti: purslai ir elektra – mirtinai pavojinga.', tikrinti: 'Ant sienos duše nebeliko lizdo.', atlikta: (s) => !s.lizdas, kitas: () => V('elektrikas', 'lizdas') },
  { id: 'matuoti', nr: [1], pav: 'Išmatuok, ar tilps', zona: 'duobe', ka: 'Rulete išmatuok grindų konstrukcijos aukštį duobėje (nuo perdangos – laikančiosios plokštės) ir nuotako ilgį iki stovo atšakos (šoninio įvado stove).', kodel: 'Jei aukščio trūksta, vanduo nenutekės – geriau dušo padėklas nei duobė be nuolydžio.', tikrinti: 'Žinai abu skaičius: aukštį cm ir trasos ilgį m.', atlikta: (s) => s.mg && s.mt, kitas: (s) => (!s.mg ? V('rulete', 'gylis') : V('rulete', 'trasa')) },
  { id: 'trapas', nr: [1], pav: 'Parink trapą', zona: 'duobe', ka: 'Iš pasiūlytų trapų įstatyk tą, kuris telpa į aukštį ir turi pakankamą vandens užtvarą (sifone stovintį vandenį, kuris neleidžia kvapui).', kodel: 'Trapas, nuotako kritimas ir plytelė turi tilpti į grindis, o užtvara – būti ne mažesnė kaip 50 mm.', tikrinti: 'Trapo aukštis + kritimas + plytelė ≤ grindų aukštis; grotelės nekyšo.', dabar: (s) => trukdo(s, 1) || (s.trapas && !trapasOk(s) ? 'Šis trapas netinka: rankomis išimk jį ir įstatyk kitą.' : null), atlikta: (s) => trapasOk(s), kitas: (s) => atverti(s, 1) || (s.trapas ? rk('junge') : V('trapas', 'duobe', 'B')) },
  { id: 'lygis', nr: [2], pav: 'Išlygink trapą', zona: 'trapas', ka: 'Gulsčiuku dviem kryptimis patikrink trapo jungę (plokščią kraštą, prie kurio klijuojama hidroizoliacija) ir sureguliuok kojeles.', kodel: 'Jei trapas pakrypęs, prie vienos pusės vanduo neišbėga, o sifone gali likti per mažai vandens ir ims sklisti kvapas.', tikrinti: 'Abiem kryptimis burbuliukas viduryje.', dabar: (s) => trukdo(s, 1), atlikta: (s) => s.tx === 0 && s.tz === 0, kitas: (s) => atverti(s, 1) || (s.tx !== 0 ? V('gulsciukas', 'lygisX', 0) : V('gulsciukas', 'lygisZ', 0)) },
  { id: 'nuotakas', nr: [2], pav: 'Nutiesk ir sujunk nuotaką', zona: 'nuotakas', ka: `Vamzdį DN 50 nuo trapo iki stovo nutiesk su bent ${sk(SK.nuotMin)} cm metrui nuolydžiu ir abu galus iki galo įstumk į movas (platesnius galus su sandarinimo žiedu).`, kodel: 'Be nuolydžio vanduo stovi vamzdyje, o neįstumta jungtis praleidžia po grindimis.', tikrinti: 'Vamzdis leidžiasi į stovą, abiejose movose galas įlindęs iki galo.', atlikta: (s) => nuotakasOk(s), dabar: (s) => trukdo(s, 1) || (s.vamzd !== null && s.vamzd < SK.nuotMin * SK.trasa ? 'Vamzdžio nuolydis per mažas: rankomis nuimk vamzdį ir nutiesk iš naujo.' : s.vamzd !== null && s.vamzd >= SK.nuotMin * SK.trasa && (s.jT !== 100 || s.jS !== 100) ? 'Vamzdis nutiestas. Dabar įstumk jo galus į abi movas iki galo.' : null),
    kitas: (s) => atverti(s, 1) || (s.vamzd === null ? V('vamzdis', 'trasa', 3) : s.vamzd < SK.nuotMin * SK.trasa ? rk('trasa') : s.jT !== 100 ? rk('jungtisT', 100) : rk('jungtisS', 100)) },
  { id: 'bandytiN', nr: [3], pav: 'Išbandyk nuotaką', zona: 'nuotakas', ka: 'Įpilk vandens į trapą ir abi jungtis patikrink sausa servetėle.', kodel: 'Po mišiniu nesandarumo nebepasieksi.', tikrinti: 'Abi jungtys sausos, vanduo nubėga be gurguliavimo.', dabar: (s) => trukdo(s, 1), atlikta: (s) => isbandytasNuotakas(s), kitas: (s) => atverti(s, 1) || (!s.band.p ? V('kibiras', 'trapasP') : !s.band.T ? V('servetele', 'jungtisT') : V('servetele', 'jungtisS')) },
  { id: 'apsauga', nr: [], pav: 'Apsisaugok ir vėdink', zona: 'patalpa', ka: 'Užsimauk pirštines, užsidėk akinius ir atidaryk langą.', kodel: 'Cementas ėsdina odą, gruntai ir sandarikliai dirgina akis ir kvėpavimą.', tikrinti: 'Pirštinės ir akiniai ant tavęs, langas atidarytas.', atlikta: (s) => s.pirst && s.langas, kitas: (s) => (!s.pirst ? rk('pirstinesT') : rk('langas')) },
  { id: 'misinys', nr: [4], pav: 'Supilk nuolydžio mišinį', zona: 'duobe', ka: 'Aplink trapą ir ant vamzdžio supilk cementinį mišinį.', kodel: 'Iš jo formuojamos dušo grindys, kurios leidžiasi į trapą.', tikrinti: 'Mišinys apgaubė trapą, anga neužpilta.', atlikta: (s) => s.misinys, kitas: () => V('misinys', 'duobe') },
  { id: 'nuolydis', nr: [4], pav: 'Suformuok nuolydį', zona: 'duobe', ka: `Liniuote nutrauk paviršių nuo krašto į trapą iš visų pusių, 1–2 % (ant ${SK.krastas} mm – apie 5–9 mm).`, kodel: 'Be nuolydžio vanduo telkšo ir prasiskverbia į siūles.', tikrinti: 'Kraštas aukščiau trapo, dušo plotas žemiau nei likusios grindys.', dabar: (s) => (s.sausa || s.hi > 0 || s.plyt || juostaDeta(s) || s.sand ? trukdo(s, 1) : null), atlikta: (s) => nuolOk(s), kitas: (s) => ((s.sausa || s.hi > 0 || s.plyt || juostaDeta(s) || s.sand) ? atverti(s, 1) : null) || V('liniuote', 'grindys', 7) },
  { id: 'tikrinti', nr: [4], pav: 'Patikrink nuolydį gulsčiuku', zona: 'duobe', ka: 'Gulsčiuką padėk nuo trapo į kraštą iš kairės, paskui iš priekio. Burbuliukas turi eiti į kraštą – ten aukščiau.', kodel: 'Kol mišinys šviežias, nuolydį dar gali pataisyti.', tikrinti: 'Abiejose pusėse burbuliukas link krašto ir 1–2 %.', atlikta: (s) => (s.tikrL && s.tikrP) || !!s.plyt, kitas: (s) => (!s.tikrL ? V('gulsciukas', 'nuolydisL') : V('gulsciukas', 'nuolydisP')) },
  { id: 'dziuti', nr: [5], pav: 'Palauk, kol sukietės', zona: 'duobe', ka: 'Palauk, kol mišinys sukietės ir išdžius.', kodel: 'Ant drėgno pagrindo hidroizoliacija atsilupa.', tikrinti: 'Mišinys šviesus, tvirtas, pirštu neįspaudžiamas.', atlikta: (s) => s.sausa, kitas: () => V('laikrodis', 'grindys') },
  { id: 'valyti', nr: [5], pav: 'Nušluok dulkes', zona: 'duobe', ka: 'Šepečiu nušluok dulkes ir trupinius.', kodel: 'Ant dulkių danga limpa prie dulkių, o ne prie grindų.', tikrinti: 'Perbraukus pirštu nelieka dulkių.', atlikta: (s) => s.svaru, kitas: () => V('sepetys', 'grindys') },
  { id: 'gruntas', nr: [5], pav: 'Nugruntuok ir palauk', zona: 'duobe', ka: 'Gruntu padenk grindis ir šlapias sienas, palauk, kol nebelips.', kodel: 'Gruntas suriša paviršių ir padeda dangai prikibti.', tikrinti: 'Gruntas nebelipnus.', atlikta: (s) => s.grunt && s.gsausas, dabar: (s) => (s.grunt && !s.gsausas ? 'Gruntas užteptas, dabar palauk, kol išdžius.' : null), kitas: (s) => (!s.grunt ? V('gruntas', 'grindys') : V('laikrodis', 'grindys')) },
  { id: 'sandariklis', nr: [6], pav: 'Užtepk sandariklį sandūrose', zona: 'sienos', ka: 'Teptuku užtepk šviežią sandariklį kampuose, sienų ir grindų sandūrose, aplink įvadus ir trapo jungę.', kodel: 'Juosta ir manžetės įspaudžiamos tik į šviežią sandariklį.', tikrinti: 'Sandariklis ištisas, dar šlapias.', dabar: poDanga, atlikta: (s) => s.sand || sandari(s), kitas: (s) => atverti(s, 3) || V('teptukas', 'sanduros') },
  { id: 'juosta', nr: [6], pav: 'Įklijuok juostą ir kampus', zona: 'sienos', ka: `Įspausk sandarinimo juostą ir kampus į sandūras. Galai persidengia bent ${SK.perdanga} cm.`, kodel: 'Daugiausia nuotėkių atsiranda būtent sandūrose.', tikrinti: 'Juosta be pūslių ir raukšlių, galai persidengia.', dabar: (s) => (s.juosta !== null ? `Juosta persidengia per mažai. ${trukdo(s, 2) || ''}`.trim() : trukdo(s, 3)), atlikta: (s) => s.juosta !== null && s.juosta >= SK.perdanga, kitas: (s) => (s.juosta !== null ? atverti(s, 2) : atverti(s, 3) || (!s.sand ? V('teptukas', 'sanduros') : V('juosta', 'sanduros', SK.perdanga))) },
  { id: 'manzetes', nr: [6], pav: 'Uždėk manžetes', zona: 'maisytuvas', ka: 'Tos pačios sistemos manžetes uždėk ant vamzdžių įvadų, o trapo manžetę – ant jungės.', kodel: 'Vanduo lengviausiai patenka palei vamzdį ir ties trapo junge.', tikrinti: 'Kiekvieną vamzdį ir trapą apgaubia manžetė.', dabar: (s) => (s.manz === 'kita' ? `Uždėtos kito gamintojo manžetės. ${trukdo(s, 2) || ''}`.trim() : trukdo(s, 3)), atlikta: (s) => s.manz === 'sava' && s.manzT, kitas: (s) => (s.manz === 'kita' ? atverti(s, 2) : atverti(s, 3) || (!s.sand ? V('teptukas', 'sanduros') : !s.manz ? V('manzetes', 'ivadai', 'sava') : V('manzeteT', 'junge'))) },
  { id: 'hi1', nr: [7, 8], pav: 'Pirmas sluoksnis iki reikiamo aukščio', zona: 'sienos', ka: `Voleliu patepk grindis ir dušo sienas – sienas bent iki ${SK.aukstis} cm (tikslinama).`, kodel: 'Purslai pasiekia sieną virš dušo galvutės.', tikrinti: 'Danga ištisa, siekia aukščiau galvutės ir apima visas šlapias sienas.', dabar: poDanga, atlikta: (s) => s.hi >= 1 && s.aukst >= SK.aukstis, kitas: (s) => atverti(s, 3) || (s.hi === 0 ? V('volelis', 'sienos', SK.aukstis) : V('volelis', 'virsus', SK.aukstis)) },
  { id: 'hi2', nr: [7], pav: 'Antras sluoksnis statmenai', zona: 'sienos', ka: 'Palauk, kol pirmas sluoksnis nebelips (apie 60 min), ir tepk antrą statmenai.', kodel: 'Du ploni sluoksniai uždengia vienas kito praleidimus.', tikrinti: 'Abu sluoksniai ištisi, be praleidimų.', atlikta: (s) => kol(s), dabar: (s) => trukdo(s, 3) || (s.hi === 1 && s.lauk ? 'Pirmas sluoksnis išdžiūvęs: dabar tepk antrą.' : null), kitas: (s) => atverti(s, 3) || (!s.lauk ? V('laikrodis', 'grindys') : V('volelis', 'sienos', 'skersai')) },
  { id: 'laukti', nr: [9], pav: 'Palauk prieš bandymą', zona: 'duobe', ka: 'Palauk, kol abu sluoksniai išdžius (pvz., 12–24 h).', kodel: 'Neišdžiūvusi danga vandenyje suminkštėja.', tikrinti: 'Praėjo gamintojo nurodytas laikas.', dabar: poDanga, atlikta: (s) => s.lauk24 || !!s.plyt, kitas: (s) => atverti(s, 3) || V('laikrodis', 'grindys') },
  { id: 'bandymas', nr: [9], pav: 'Užpylimo bandymas', zona: 'duobe', ka: 'Užkimšk trapą akle, pripilk vandens iki žymos, palik parai (tikslinama) ir patikrink lygį bei grindis šalia.', kodel: 'Po plytelėmis skylės rasti beveik neįmanoma.', tikrinti: 'Lygis nenukrito, šalia ir apačioje sausa.', atlikta: (s) => s.testas || !!s.plyt, dabar: (s) => (s.plyt ? trukdo(s, 3) : s.vanduo && s.stovi ? (!s.zyma ? 'Pažiūrėk į vandens lygio žymą (rankomis).' : 'Dabar servetėle patikrink grindis šalia dušo.') : s.vanduo ? 'Dušas pripiltas: dabar palauk parą (laikrodis).' : null),
    kitas: (s) => (s.plyt ? atverti(s, 3) : !s.akle ? V('akle', 'trapasP') : !s.vanduo ? V('kibiras', 'grindys') : !s.stovi ? V('laikrodis', 'grindys') : !s.zyma ? rk('zyma') : V('servetele', 'salia')) },
  { id: 'ispilti', nr: [], pav: 'Ištrauk aklę', zona: 'trapas', ka: 'Ištrauk bandymo aklę ir leisk vandeniui nubėgti.', kodel: 'Likusi aklė užtvindytų dušą per pirmą maudymąsi.', tikrinti: 'Vanduo nubėgo, anga atvira.', atlikta: (s) => !s.akle && !s.vanduo, kitas: () => rk('trapasP') },
  { id: 'plyteles', nr: [10], pav: 'Klijuok plyteles', zona: 'sienos', ka: 'Elastingais klijais priklijuok plyteles, palik tarpą kampuose ir prie trapo, dangos nepraduršk.', kodel: 'Plytelės nėra sandarios, bet saugo dangą nuo pažeidimų.', tikrinti: 'Nuolydis išliko, po plytelėmis nėra tuštumų.', dabar: poDanga, atlikta: (s) => s.plyt === 'gerai', kitas: (s) => (s.plyt ? atverti(s, 3) : atverti(s, 3) || V('plyteles', 'grindys', 'gerai')) },
  { id: 'groteles', nr: [10], pav: 'Nustatyk groteles', zona: 'trapas', ka: 'Grotelių viršų nustatyk ties plytele arba šiek tiek žemiau.', kodel: 'Kyšančios grotelės palieka balas, o įdubusios kaupia purvą.', tikrinti: 'Perbraukus liniuote grotelės nekliūva.', dabar: (s) => (s.atidar ? 'Trapas atidarytas: pirma rankomis įstatyk įdėklą ir groteles.' : null), atlikta: (s) => s.grot !== null && !grotBlogos(s), kitas: (s) => (s.atidar ? rk('trapasP', 'pilnai') : rk('groteles', -1)) },
  { id: 'siules', nr: [11], pav: 'Užglaistyk siūles', zona: 'sienos', ka: 'Siūles tarp plytelių užpildyk glaistu (ne kampuose).', kodel: 'Glaistas saugo siūlę, bet kampuose kietas jis skyla.', tikrinti: 'Siūlės pilnos ir lygios.', atlikta: (s) => s.glaist, kitas: () => V('glaistas', 'siules') },
  { id: 'silikonas', nr: [11], pav: 'Silikonas kampuose', zona: 'sienos', ka: 'Kampus ir sienų–grindų sandūras užpildyk sanitariniu silikonu ir leisk jam sukietėti (laikrodis).', kodel: 'Kietas glaistas kampuose suskyla nuo judėjimo.', tikrinti: 'Silikono siūlė ištisa, be plyšių ir sukietėjusi.', atlikta: (s) => s.kampai === 'silikonas' && !s.minkstas, dabar: (s) => (s.kampai === 'silikonas' && s.minkstas ? 'Silikonas užteptas, bet dar minkštas: palauk, kol sukietės (laikrodis). Vandens neleisk.' : s.kampai && s.kampai !== 'silikonas' ? 'Kampe netinkama siūlė: pirma išpjauk ją peiliu.' : s.slapia ? 'Išpjauta siūlė drėgna: leisk išdžiūti (laikrodis).' : null), kitas: (s) => (s.kampai === 'silikonas' ? V('laikrodis', 'kampaiP') : s.kampai ? V('peilis', 'kampaiP') : s.slapia ? V('laikrodis', 'kampaiP') : V('silikonas', 'kampaiP')) },
  { id: 'maisytuvas', nr: [12], pav: 'Sumontuok maišytuvą', zona: 'maisytuvas', ka: 'Išsuk įvadų akles ir prisuk maišytuvą (vanduo užsuktas).', kodel: 'Maišytuvas dedamas ant baigtų plytelių, o linijoje neturi būti slėgio.', tikrinti: 'Maišytuvas gulsčias, rozetės (apvalūs jungčių dangteliai) priglundusios prie plytelių.', atlikta: (s) => s.maisyt, kitas: (s) => (s.iv ? rk('ventilis') : !s.isl ? rk('ciaupas') : s.akles ? rk('akles') : V('maisytuvas', 'maisytuvasT')) },
  { id: 'laikiklis', nr: [12], pav: 'Pritvirtink dušo laikiklį', zona: 'maisytuvas', ka: 'Ieškikliu patikrink vietą, išgręžk, skyles užpildyk silikonu ir prisuk laikiklį.', kodel: 'Grąžtas neturi pataikyti į vamzdį ar laidą, o skylės neturi likti atviros.', tikrinti: 'Laikiklis tvirtas, aplink varžtus silikonas.', dabar: (s) => (s.laik && !s.hole ? 'Laikiklis prisuktas į neužsandarintas skyles: rankomis jį nuimk.' : !s.laik && s.gr && !s.hole ? 'Skylės išgręžtos: prieš tvirtindamas užpildyk jas silikonu.' : null), atlikta: (s) => s.laik && s.hole, kitas: (s) => (s.laik ? rk('laikiklisV') : !s.iesk ? V('ieskiklis', 'laikiklisV') : !s.gr ? V('greztuvas', 'laikiklisV') : !s.hole ? V('silikonas', 'laikiklisV') : V('laikiklis', 'laikiklisV')) },
  { id: 'pertvara', nr: [10], pav: 'Pastatyk stiklo pertvarą', zona: 'duobe', ka: 'Pritvirtink pertvarą prie sienos, o grindų nepragręžk.', kodel: 'Pragręžtos grindys – vanduo į perdangą.', tikrinti: 'Grindyse nėra nė vienos skylės.', dabar: (s) => (s.pertv === 'grindys' ? 'Pertvara prisukta į grindis: rankomis ją nuimk.' : null), atlikta: (s) => s.pertv === 'siena', kitas: (s) => (s.pertv ? rk('pertvaraV') : V('pertvara', 'pertvaraV', 'siena')) },
  { id: 'valymas', nr: [12], pav: 'Parodyk, kaip išvalyti trapą', zona: 'trapas', ka: 'Iškelk groteles ir įdėklą, išplauk ir įstatyk atgal.', kodel: 'Neišvalytas trapas užsikemša ir užlieja.', tikrinti: 'Įdėklas išsiima, švarus ir vėl vietoje.', atlikta: (s) => s.isplauta && !s.atidar && s.idk, kitas: (s) => (!s.atidar ? (s.teka ? rk('maisytuvasT') : rk('trapasP')) : !s.idk ? V('ideklas', 'trapasP') : !s.isplauta || s.plauk ? V('kibiras', 'idklas') : rk('trapasP', 'pilnai')) },
  { id: 'galas', nr: [12], pav: 'Galutinis bandymas', zona: 'maisytuvas', ka: 'Atsuk vandenį, paleisk dušą dešimčiai minučių (tikslinama), patikrink jungtis servetėle ir užsuk.', kodel: 'Santechnikos darbas baigiamas sandarumo bandymu.', tikrinti: 'Jungtys sausos, vanduo nubėga į trapą, balų nėra.', atlikta: (s) => s.bandL && s.bandJ && !s.teka, dabar: (s) => (s.teka && s.bandL && !s.bandJ ? 'Dabar servetėle patikrink maišytuvo jungtis.' : s.bandL && s.bandJ && s.teka ? 'Viskas sausa: užsuk maišytuvą.' : null),
    kitas: (s) => (s.atidar ? rk('trapasP', 'pilnai') : !s.iv ? rk('ventilis') : !s.bandL ? (s.teka ? V('laikrodis', 'maisytuvasT') : rk('maisytuvasT')) : !s.bandJ ? V('servetele', 'ivadaiM') : rk('maisytuvasT')) },
];

// Kaimyno lubos: užsukti vandenį ir kviesti meistrą – pačiam ardyti negalima
const zingsniaiLubos = [
  { id: 'lUzsuk', nr: [], pav: 'Nebenaudok dušo', zona: 'vanduo', ka: 'Užsuk linijos ventilį.', kodel: 'Kol nežinia, kur praleidžia, vandens leisti negalima.', tikrinti: 'Linijos ventilis užsuktas.', atlikta: (s) => !s.iv, kitas: () => rk('ventilis') },
  { id: 'lMeistras', nr: [], pav: 'Iškviesk meistrą', zona: 'duobe', ka: 'Iškviesk santechniką meistrą. Plytelių pats neplėšk.', kodel: 'Atplėšiant plytelę suplėšoma ir hidroizoliacija.', tikrinti: 'Meistras iškviestas.', atlikta: (s) => s.meistr, kitas: () => V('meistras', 'salia') },
];
const g = (id, pozymis, priezastis, taisymas, keisti, kita = {}) => ({ id, pozymis, priezastis, taisymas, zingsniai, paruosti: (s) => { s.bandL = false; s.bandJ = false; keisti(s); return s; }, ...kita });
export const gedimai = [
  g('letai', 'Po dušo vanduo nubėga labai lėtai ir telkšo aplink trapą.', 'Trapo įdėklas užsikimšęs plaukais ir muilu.', 'Iškelti groteles ir įdėklą, išplauti, įstatyti atgal ir išbandyti.', (s) => { s.plauk = true; s.isplauta = false; s.bala = true; }),
  g('kvapas', 'Vonioje smirda kanalizacija, ypač kai dušas nenaudojamas.', 'Trape nėra sifono įdėklo: kvapas kyla tiesiai iš nuotako.', 'Įstatyti įdėklą į trapą, uždaryti groteles ir paleisti vandenį.', (s) => { s.idk = false; }),
  g('balos', 'Po dušo aplink groteles lieka bala.', 'Grotelės nustatytos aukščiau plytelės.', 'Sureguliuoti grotelių aukštį ties plytele arba šiek tiek žemiau ir išbandyti.', (s) => { s.grot = 4; s.bala = true; }),
  g('siule', 'Silikono siūlė kampe pajuodo ir suskilo.', 'Senas sandarinimas sudiro, po juo kaupiasi drėgmė ir pelėsis.', 'Išpjauti, išdžiovinti, naujas sanitarinis silikonas, vėdinti ir išbandyti.', (s) => { s.kampai = 'suskile'; s.langas = false; }),
  g('lubos', 'Kaimynas apačioje sako: ant jo lubų drėgmės dėmė po tavo dušu.', 'Nesandari hidroizoliacija ar nuotako jungtis: vietą rasti gali tik meistras.', 'Užsukti vandenį, dušo nenaudoti ir iškviesti meistrą.', (s) => { s.lubos = true; }, { zingsniai: zingsniaiLubos, pabaiga: ['Padarei viską, ką gali pats', 'Vanduo užsuktas, meistras iškviestas. Nuotėkis dar nepašalintas: dušo nenaudok, kol meistras neras vietos ir nesutaisys.'], uzduotis: 'Rask, ką daryti dabar, ir sustabdyk žalą. Šio gedimo pats netaisyk.' }),
];
export default { kodas: 'S5', pradine, daiktai, taikiniai, zonos, galimi, kodelNe, antri, parametras, atlikti, bukle, ispejimai, klaidos, zingsniai, gedimai };
