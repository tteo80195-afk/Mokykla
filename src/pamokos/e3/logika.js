// E3 – kabelis ir automatas. Gryna logika. Srovę, kritimą ir atjungimo laiką skaičiuoja src/fizika/elektra.js.
import * as F from '../../fizika/elektra.js';

export const PRIET = { v: ['Virdulys', 2000], s: ['Šildytuvas', 1000], k: ['Skrudintuvas', 500], p: ['Kaitlentė', 1500, 'a'] };
export const AUTAI = { B10: [10, 'B'], B16: [16, 'B'], C16: [16, 'C'], B20: [20, 'B'] };
export const KAB = { '1.5': ['3 × 1,5 mm²', 1.5], '2.5': ['3 × 2,5 mm²', 2.5], al: ['3 × 2,5 mm², šviesios gyslos', 2.5] };
// Leistina srovė, A: C – po tinku, A2 – vamzdyje šiltinamoje sienoje (reikšmės iš E3.json)
export const IZ = { C: { 1.5: 19.5, 2.5: 27 }, A2: { 1.5: 14, 2.5: 18.5 } };
export const SK = { ilgis: 40, riba: 5, T0: 30, Tr: 70, Al: 1.6 };
const kl = (o) => structuredClone(o), sk = (x, n = 1) => x.toFixed(n).replace('.', ',');

export const pradine = () => ({
  ij: { v: true, s: true, k: true, p: false }, skait: {}, srove: null, aut: null, autIj: false, rele: false,
  kloj: null, kab: null, ilg: false, krit: null, band: { ilgai: false, iskart: false }, stendas: false, elek: false, trump: null, z: {},
});
export const galia = (s) => Object.keys(PRIET).reduce((a, k) => a + (s.ij[k] ? PRIET[k][1] : 0), 0);
export const Ib = (s) => galia(s) / F.U_TINKLO;
const visi = (s) => Object.keys(PRIET).every((k) => !s.ij[k] || s.skait[k]);
export const iz = (s) => (s.kab ? IZ.A2[KAB[s.kab][1]] / (s.kab === 'al' ? Math.sqrt(SK.Al) : 1) : 0); // tikroji siena – šiltinama
export const kritimas = (s) => { const k = F.itamposKritimas(Ib(s), SK.ilgis, KAB[s.kab][1]), a = s.kab === 'al' ? SK.Al : 1; return { voltai: k.voltai * a, procentai: k.procentai * a }; };
// Gyslos temperatūra: prie leistinos srovės 70 °C, kai aplink 30 °C; šiluma auga su srovės kvadratu
export const temperatura = (s, I = Ib(s)) => (s.kab && s.aut ? SK.T0 + (SK.Tr - SK.T0) * (I / iz(s)) ** 2 : SK.T0);
const In = (s) => (s.aut ? AUTAI[s.aut][0] : 0);

export function bukle(s) {
  const k = new Set();
  if (s.kloj === 'C') k.add('klojimas');
  if (s.aut && s.srove && Ib(s) > In(s)) k.add('permazas');
  if (s.aut && AUTAI[s.aut][1] === 'C') k.add('charC');
  if (s.kab === 'al') k.add('aliuminis');
  else if (s.kab && Ib(s) > iz(s)) k.add('plonas');
  if (s.kab && s.aut && s.kab !== 'al' && In(s) > iz(s) && (s.z.palikta || !k.has('plonas'))) k.add(s.z.didinta ? 'padidintas' : 'perdidelis');
  return [...k];
}
export const ispejimai = [];

export const daiktai = [
  { id: 'rankos', pav: 'Rankos', apie: 'paimti, apžiūrėti, spausti' },
  { id: 'skaiciuotuvas', pav: 'Skaičiuotuvas', apie: 'srovei ir kritimui' },
  { id: 'rulete', pav: 'Ruletė', apie: 'trasos ilgiui' },
  { id: 'elektrikas', pav: 'Atestuotas elektrikas', apie: 'patikrina skaičiavimą' },
  { id: 'automatas', pav: 'Automatai', apie: '', detale: true },
  { id: 'rele', pav: 'Nuotėkio relė 30 mA', apie: '', detale: true },
  { id: 'kabelis', pav: 'Kabelių pavyzdžiai', apie: '', detale: true },
];
export const taikiniai = {
  v: ['Virdulys', 'prietaisai'], s: ['Šildytuvas', 'prietaisai'], k: ['Skrudintuvas', 'prietaisai'], p: ['Kaitlentė', 'prietaisai'],
  begelis: ['Vieta automatui', 'skydelis'], vietaR: ['Vieta nuotėkio relei', 'skydelis'], svirt: ['Automato svirtelė', 'skydelis'], rankena: ['Bandymo srovės rankenėlė', 'skydelis'], mygt: ['Mygtukas „Viena valanda“', 'skydelis'],
  siena: ['Sienos pjūvis', 'siena'], vamzdelis: ['Vamzdelis kabeliui', 'siena'], trasa: ['Trasos planas', 'siena'],
  lapas: ['Skaičiavimo lapas', 'lapas'],
};
export const zonos = { prietaisai: 'Prietaisai', skydelis: 'Skydelis', siena: 'Siena ir trasa', lapas: 'Lapas' };

export function galimi(s, d) {
  const t = [];
  if (d === 'rankos') { t.push(...Object.keys(PRIET).filter((k) => k !== 'p' || s.z.palikta), 'siena'); if (s.aut) t.push('svirt', 'rankena', 'mygt'); }
  if (d === 'skaiciuotuvas') { t.push('lapas'); if (s.ilg) t.push('trasa'); }
  if (d === 'rulete') t.push('trasa');
  if (d === 'automatas') t.push('begelis');
  if (d === 'rele' && !s.rele) t.push('vietaR');
  if (d === 'kabelis') t.push('vamzdelis');
  if (d === 'elektrikas') t.push('lapas');
  return t;
}
export const antri = () => null;
export const kodelNe = (s, d) => (d === 'rele' && s.rele ? 'Relė jau uždėta.' : null);
const pas = (pav, variantai, apie) => ({ tipas: 'pasirinkimas', pav, variantai: variantai.map(([v, p, a = '']) => ({ v, pav: p, apie: a })), apie });
export function parametras(s, v) {
  const { d, t } = v, W = galia(s), I = s.srove;
  if (d === 'skaiciuotuvas' && t === 'lapas') return visi(s) && W && s.srove === null ? pas(`Iš viso ${W} W, tinklo įtampa 230 V. Kaip gausi srovę?`, [['kart', `${W} × 230`, ''], ['atv', `230 ÷ ${W}`, ''], ['dal', `${W} ÷ 230`, '']]) : null;
  if (d === 'skaiciuotuvas') return s.kab && I ? pas(`Trasa ${SK.ilgis} m, srovė ${sk(I)} A. Kokį ilgį imsi įtampos kritimui?`, [['vienas', `${SK.ilgis} m`, 'nuo skydelio iki lizdo'], ['du', `2 × ${SK.ilgis} m`, 'pirmyn ir atgal']]) : null;
  if (d === 'automatas') return pas(I ? `Apkrova ${sk(I)} A. Kurį automatą dėsi?` : 'Kurį automatą dėsi?', [['B10', 'B10', '10 A, charakteristika B'], ['B16', 'B16', '16 A, charakteristika B'], ['C16', 'C16', '16 A, charakteristika C'], ['B20', 'B20', '20 A, charakteristika B']]);
  if (d === 'kabelis') return pas('Kurį kabelį trauksi į vamzdelį?', [['1.5', '3 × 1,5 mm²', 'raudono vario gyslos'], ['2.5', '3 × 2,5 mm²', 'raudono vario gyslos'], ['al', '3 × 2,5 mm²', 'šviesios, sidabrinės gyslos']]);
  if (t === 'siena') return pas('Kurią leistinos srovės lentelės eilutę imsi šiai sienai?', [['C', 'Kabelis po tinku', '1,5 mm² – 19,5 A; 2,5 mm² – 27 A'], ['A2', 'Kabelis vamzdelyje, šiltinamoje sienoje', '1,5 mm² – 14 A; 2,5 mm² – 18,5 A']]);
  if (t === 'rankena') return { tipas: 'slankiklis', pav: 'Kokią srovę imituoti pro automatą?', min: 10, max: 160, zingsnis: 2, pradzia: 10, vnt: 'A', apie: 'Stendas prie tinklo neprijungtas: jis tik parodo, kaip elgtųsi automatas.', rodyti: (x) => `${sk(x / In(s), 2)} karto vardinė srovė`, mygtukas: 'Imituoti' };
  return null;
}

export function atlikti(sena, v) {
  const s = kl(sena), iv = [], { d, t, kiek } = v;
  const ne = (tekstas) => ({ s: sena, ivykiai: [{ tipas: 'negalima', tekstas }] }), info = (tekstas) => iv.push({ tipas: 'info', tekstas }), klaida = (id, kita = {}) => iv.push({ tipas: 'klaida', id, ...kita }), ok = () => ({ s, ivykiai: iv });
  const keista = () => { s.stendas = false; s.elek = false; };
  const nauja = () => { s.srove = null; s.krit = null; keista(); };

  if (d === 'rankos') {
    if (PRIET[t]) {
      const [pav, W, gal = 'as'] = PRIET[t];
      if (!s.z.palikta) { if (s.skait[t]) return ne(`Galia jau nurašyta: ${pav.toLowerCase()} – ${W} W.`); s.skait[t] = true; info(`${pav}: ${W} W. Užrašyta į lapą.`); return ok(); }
      if (s.ij[t]) { s.ij[t] = false; nauja(); info(`${pav} (${W} W) ištraukt${gal} iš lizdo.`); return ok(); }
      if (s.z.sugedes === t) return ne('Šis prietaisas sugedęs. Į lizdą jo nebejunk.');
      s.ij[t] = true; nauja();
      if (s.trump === t && s.autIj) { s.autIj = false; s.ij[t] = false; s.trump = null; s.z.sugedes = t; iv.push({ tipas: 'pasekme', efektas: 'automatas', tekstas: `Vos įkišus kištuką automatas iššoko. Trumpasis jungimas – šiame prietaise: ${pav.toLowerCase()}. Jo nebenaudok.` }); return ok(); }
      info(`${pav} (${W} W) įjungt${gal} į lizdą.`); return ok();
    }
    if (t === 'siena') { if (s.kloj === kiek) return ne('Ši eilutė jau pasirinkta.'); s.kloj = kiek; keista(); s.krit = null; info(kiek === 'A2' ? 'Aplink vamzdelį – vata: šiluma neturi kur išeiti, todėl leistina srovė mažesnė.' : 'Imta eilutė „po tinku“.'); return ok(); }
    if (t === 'svirt') {
      if (s.autIj) { s.autIj = false; info('Automatas išjungtas.'); return ok(); }
      s.autIj = true; if (s.trump && s.ij[s.trump]) { s.autIj = false; iv.push({ tipas: 'pasekme', efektas: 'automatas', tekstas: 'Automatas iššoko tą pačią akimirką. Taip būna dėl trumpojo jungimo. Ištrauk visus prietaisus ir junk po vieną.' }); return ok(); }
      info('Automatas įjungtas ir laikosi.'); return ok();
    }
    if (t === 'rankena') {
      const [n, c] = AUTAI[s.aut], q = F.automatas(kiek, n, c), a = c === 'B' ? 5 : 10; s.z.rodyti = kiek;
      iv.push({ tipas: 'rodmuo', prietaisas: 'Stendas', tekstas: `${kiek} A`, taskai: ['rankena'] });
      if (!q.gali) { if (kiek > n) s.band.ilgai = true; info(kiek > n ? `Automatas ${s.aut} neišjungė ir po valandos, nors srovė didesnė už ${n} A. Todėl kabelis turi turėti atsargą.` : `Srovė ne didesnė už ${n} A – automatas jos nejaučia.`); return ok(); }
      if (q.laikas <= 0.1) { s.band.iskart = true; iv.push({ tipas: 'pasekme', efektas: 'automatas', tekstas: `Automatas išjungė akimirksniu: srovė ${a} kartus didesnė už vardinę arba dar didesnė. Taip jis elgiasi per trumpąjį jungimą.` }); return ok(); }
      iv.push({ tipas: 'pasekme', efektas: 'automatas', tekstas: q.tikrai ? `Automatas išjungė, bet ne iš karto: ${q.laikas >= 3600 ? 'per valandą' : 'per minutę ar greičiau'}. Taip jis elgiasi per perkrovą.` : 'Tarp 1,13 ir 1,45 vardinės srovės vieni automatai išjungia, kiti ne.' }); return ok();
    }
    if (t === 'mygt') return valanda();
  }
  if (d === 'skaiciuotuvas') {
    if (t === 'lapas') {
      if (!galia(s)) return ne('Nė vienas prietaisas neįjungtas – nėra ko skaičiuoti.');
      if (!visi(s)) { const kiekis = Object.keys(PRIET).filter((k) => s.ij[k] && s.skait[k]).length; if (!kiekis) return ne('Lape dar nėra nė vienos galios. Pirma nurašyk jas nuo prietaisų lentelių.'); klaida('vienas', { rodmuo: `Suskaičiuoti ${kiekis} iš ${Object.values(s.ij).filter(Boolean).length} prietaisų.` }); return ok(); }
      if (s.srove !== null) return ne(`Srovė jau apskaičiuota: ${sk(s.srove)} A.${s.krit === null ? s.ilg ? ' Įtampos kritimą skaičiuok prie trasos plano.' : ' Įtampos kritimui pirma rulete išmatuok trasą.' : ''}`);
      const W = galia(s); if (kiek === 'kart') return ne(`${W} × 230 = ${W * 230}. Tokios srovės namuose nebūna. Galia yra įtampa kart srovė, todėl srovę gausi dalydamas.`); if (kiek === 'atv') return ne(`230 ÷ ${W} = ${sk(230 / W, 2)}. Pagal tai visi prietaisai kartu imtų mažiau nei viena lemputė. Galią reikia dalyti iš įtampos, ne atvirkščiai.`);
      s.srove = Ib(s); s.krit = null; keista(); info(`${W} W ÷ 230 V = ${sk(s.srove)} A.`); return ok();
    }
    if (!s.srove) return ne('Pirma apskaičiuok srovę: be jos kritimo nesužinosi.'); if (!s.kab) return ne('Kabelis dar neparinktas, todėl nežinai jo gyslų varžos.');
    if (kiek === 'vienas') { const q = kritimas(s); klaida('ilgis', { rodmuo: `Gautum ${sk(q.procentai / 2)} %, o iš tikrųjų krinta ${sk(q.procentai)} %.` }); return ok(); }
    const q = kritimas(s); s.krit = q.procentai; info(`2 × ${SK.ilgis} m × ${sk(q.voltai / Ib(s) / 2 / SK.ilgis * 1000, 2)} Ω/km × ${sk(Ib(s))} A = ${sk(q.voltai)} V. Tai ${sk(q.procentai)} %. ${q.procentai <= SK.riba ? `Neviršija rekomenduojamų ${SK.riba} %.${q.procentai > 3 ? ' Apšvietimui rekomenduojama iki 3 %, todėl šviestuvus geriau maitinti kita linija.' : ''}` : `Daugiau už rekomenduojamus ${SK.riba} % – reikia storesnio kabelio.`}`); return ok();
  }
  if (d === 'rulete') { s.ilg = true; iv.push({ tipas: 'rodmuo', prietaisas: 'Ruletė', tekstas: `${SK.ilgis} m`, taskai: ['trasa'] }); info(`Trasa nuo skydelio iki lizdų su visais posūkiais – ${SK.ilgis} m.`); return ok(); }
  if (d === 'automatas') {
    const buvo = s.aut; if (buvo === kiek) return ne(`Automatas ${kiek} jau uždėtas.`); if (s.autIj) return ne('Automatas įjungtas. Prieš keisdamas nuleisk jo svirtelę.'); s.aut = kiek; s.autIj = false; s.band = { ilgai: false, iskart: false }; keista();
    if (buvo && kiek === 'B20' && buvo !== 'B20' && s.kab && s.kab !== 'al' && AUTAI[kiek][0] > iz(s)) { s.z.didinta = true; klaida('padidintas', { rodmuo: `Automatas ${kiek} praleidžia ${AUTAI[kiek][0]} A, o kabelis šioje sienoje – tik ${sk(iz(s))} A.` }); return ok(); }
    if (!(AUTAI[kiek][0] > iz(s))) s.z.didinta = false; info(`Automatas ${kiek} uždėtas ant bėgelio.${kiek === 'B20' ? ' Jis leis tekėti 20 A. Rinkis mažiausią automatą, kuris didesnis už apkrovos srovę: tada kabelis turi daugiau atsargos.' : ''}`); return ok();
  }
  if (d === 'rele') { s.rele = true; keista(); info('30 mA nuotėkio relė uždėta prieš automatą.'); return ok(); }
  if (d === 'kabelis') { if (s.kab === kiek) return ne('Šis kabelis jau įtrauktas.'); if (s.autIj) return ne('Automatas įjungtas. Prieš keisdamas kabelį nuleisk jo svirtelę.'); s.kab = kiek; s.krit = null; keista(); info(`Į vamzdelį įtrauktas kabelis ${KAB[kiek][0]}.`); return ok(); }
  if (d === 'elektrikas') {
    { const tr = [[s.srove, 'srovės'], [s.kloj, 'kokioje sienoje eina kabelis'], [s.aut, 'automato'], [s.kab, 'kabelio']].filter(([x]) => !x).map(([, p]) => p); if (tr.length) return ne(`Lapas nepilnas. Dar trūksta: ${tr.join(', ')}.`); }
    const b = bukle(s); if (b.length) { rodyk(b); return ok(); }
    if (!s.rele) { klaida('bereles'); return ok(); }
    if (s.krit === null) return ne('Elektrikas klausia: o koks įtampos kritimas? Lape jo nėra.'); if (!s.stendas) return ne('Elektrikas prašo pirma parodyti, kaip linija elgiasi stende. Paspausk mygtuką „Viena valanda“.');
    s.elek = true; info('Elektrikas patikrino klojimo būdą, automatą ir kabelį, lapą pasirašė. Tiesti ir jungti liniją – jo darbas.'); return ok();
  }
  return ne('Su šiuo daiktu čia nieko nepadarysi.');

  function rodyk(b) {
    const I = Ib(s), R = { klojimas: () => `Šioje sienoje kabelis atlaiko ${s.kab ? sk(iz(s)) : '18,5'} A, o ne tiek, kiek po tinku.`, permazas: () => `Teka ${sk(I)} A, o automatas skirtas ${In(s)} A.`, charC: () => 'B16 akimirksniu tikrai išjungia nuo 80 A, o C16 – tik nuo 160 A. Esant mažesnei srovei, garantijos nėra.', aliuminis: () => 'Gyslos ne varinės, o aliuminio.', plonas: () => `Teka ${sk(I)} A, o kabelis šioje sienoje atlaiko ${sk(iz(s))} A. Gysla įkaistų iki maždaug ${Math.round(temperatura(s))} °C.`, perdidelis: () => `Automatas leidžia ${In(s)} A, o kabelis atlaiko ${sk(iz(s))} A.`, padidintas: () => `Automatas leidžia ${In(s)} A, o kabelis atlaiko ${sk(iz(s))} A.` };
    for (const id of b) klaida(id, { rodmuo: R[id](), efektas: id === 'permazas' ? 'automatas' : ['charC', 'klojimas'].includes(id) ? undefined : 'kaista' });
  }
  function valanda() {
    if (!s.kab) return ne('Vamzdelyje dar nėra kabelio.'); if (!s.srove) return ne('Pirma apskaičiuok srovę – stendui reikia žinoti apkrovą.'); if (s.trump) return ne('Automatas neįsijungia: jis išmuša tą pačią akimirką.');
    const b = bukle(s); if (b.length) { rodyk(b); return ok(); } if (!s.rele) { klaida('bereles'); return ok(); }
    if (s.kloj === null) return ne('Dar nepasirinkta, kokioje sienoje eina kabelis.');
    if (!s.z.palikta && !(s.band.ilgai && s.band.iskart)) return ne('Pirma rankenėle pažiūrėk, ką automatas daro tekant 18 A ir 80 A. Tada suprasi, ką rodo valandos bandymas.');
    s.autIj = true; s.stendas = true; s.z.rodyti = null; const T = Math.round(temperatura(s)); iv.push({ tipas: 'rodmuo', prietaisas: 'Stendas', tekstas: `${T} °C`, taskai: ['vamzdelis'] }); info(`Stendas valandai įjungė tavo prietaisų apkrovą – ${sk(Ib(s))} A, ne rankenėlės srovę. Gysla šilta, apie ${T} °C, o leistina – ${SK.Tr} °C. Automatas laikosi.`); return ok();
  }
}

export const klaidos = {
  vienas: { pav: 'Srovė skaičiuota ne visiems prietaisams', pasekme: 'Įjungus visus kartu, grandinė būtų perkrauta.', kodel: 'Prietaisai toje pačioje linijoje veikia vienu metu, todėl jų srovės susideda.', taisyti: 'Nurašyk visų vienu metu veikiančių prietaisų galias ir jas sudėk.' },
  permazas: { pav: 'Automatas per mažas apkrovai', pasekme: 'Įjungus visus prietaisus jis perkrautas: kaista ir gali bet kada išsijungti.', kodel: 'Automato vardinė srovė turi būti ne mažesnė už apkrovos srovę.', taisyti: 'Jei kabelis atlaiko daugiau, dėk didesnį automatą. Jei neatlaiko – ištrauk dalį prietaisų.' },
  perdidelis: { pav: 'Automatas didesnis, nei atlaiko kabelis', kritine: true, pasekme: 'Kabelis perkaista, lydosi izoliacija, gali kilti gaisras. Automatas to nepastebi.', kodel: 'Automatas saugo kabelį tik tada, kai jo vardinė srovė ne didesnė už kabelio leistiną srovę.', taisyti: 'Dėk mažesnį automatą arba storesnį kabelį.' },
  padidintas: { pav: 'Automatas pakeistas didesniu, nei atlaiko kabelis', kritine: true, pasekme: 'Perkrova nebeatjungiama: kabelis sienoje kaista toliau, gali kilti gaisras.', kodel: 'Mažesnis automatas saugojo kabelį. Kabelis nuo didesnio automato storesnis netapo.', taisyti: 'Grąžink ankstesnį automatą. Sumažink apkrovą arba paprašyk elektriko nutiesti naują liniją.' },
  plonas: { pav: 'Kabelis per plonas apkrovai', kritine: true, pasekme: 'Kabelis ir jungtys kaista, izoliacija sensta ir lydosi, gali kilti gaisras.', kodel: 'Kuo plonesnė gysla, tuo didesnė jos varža ir tuo daugiau šilumos joje išsiskiria.', taisyti: 'Rinkis kabelį, kurio leistina srovė šioje sienoje ne mažesnė už automato srovę.' },
  klojimas: { pav: 'Neįvertinta šiltinama siena', kritine: true, pasekme: 'Pagal lentelę kabelis tinka, o sienoje perkaista.', kodel: 'Vata neleidžia kabeliui vėsti. Todėl ta pati gysla šiltinamoje sienoje atlaiko mažesnę srovę nei po tinku.', taisyti: 'Imk eilutę „vamzdelyje, šiltinamoje sienoje“ ir pagal ją rinkis kabelį.' },
  ilgis: { pav: 'Įtampos kritimas skaičiuotas tik į vieną pusę', pasekme: 'Kritimas atrodo perpus mažesnis. Ilgos linijos gale prietaisai dirbtų blogai.', kodel: 'Srovė teka viena gysla pirmyn, o kita – atgal, todėl varža imama dvigubam ilgiui.', taisyti: 'Trasos ilgį daugink iš dviejų.' },
  bereles: { pav: 'Nėra nuotėkio relės', kritine: true, pasekme: 'Žmogų nutrenkus automatas neišsijungtų.', kodel: 'Automatas jaučia tik amperus ir saugo kabelį. Žmogui pavojinga srovė šimtus kartų mažesnė, ją pastebi 30 mA relė.', taisyti: 'Prieš automatą numatyk 30 mA nuotėkio relę. Ją įrengia elektrikas.' },
  aliuminis: { pav: 'Aliuminio gysla palaikyta varine', kritine: true, pasekme: 'Gysla kaista labiau, o kontaktai ilgainiui atsilaisvina.', kodel: 'Aliuminis praleidžia srovę blogiau nei varis, yra minkštas ir gnybte pamažu susispaudžia.', taisyti: 'Žiūrėk į gyslos pjūvį: varis rausvas, aliuminis šviesus. Radęs aliuminį kviesk elektriką.' },
  charC: { pav: 'C charakteristika ten, kur reikia B', pasekme: 'Ilgoje linijoje trumpojo jungimo srovės gali nepakakti, kad automatas išjungtų iš karto.', kodel: 'B išjungia akimirksniu nuo 3–5, o C – tik nuo 5–10 vardinių srovių. Ilgas kabelis srovę sumažina.', taisyti: 'Buities lizdams rinkis B. Kada reikia C, sprendžia elektrikas, išmatavęs liniją.' },
};

const V = (d, t, kiek) => ({ d, t, ...(kiek !== undefined && { kiek }) });
const Z = {
  galios: { id: 'galios', nr: [1], pav: 'Nurašyk prietaisų galias', zona: 'prietaisai', ka: 'Apžiūrėk visų trijų prietaisų lenteles. Jie veiks vienu metu, vienoje linijoje.', kodel: 'Be apkrovos neįmanoma parinkti nei kabelio, nei automato.', tikrinti: 'Lape – trys galios, nurašytos nuo lentelių, o ne spėtos.', atlikta: (s) => visi(s), kitas: (s) => V('rankos', Object.keys(PRIET).find((k) => s.ij[k] && !s.skait[k])) },
  srove: { id: 'srove', nr: [2], pav: 'Apskaičiuok srovę', zona: 'lapas', ka: 'Sudėtą galią vatais padalyk iš 230 V.', kodel: 'Kabelį kaitina srovė. Pagal ją renkami ir automatas, ir kabelis.', tikrinti: 'Pavyzdys: 2300 W ÷ 230 V = 10 A.', atlikta: (s) => s.srove !== null, kitas: () => V('skaiciuotuvas', 'lapas', 'dal') },
  klojimas: { id: 'klojimas', nr: [4], pav: 'Pažiūrėk, kokia siena', zona: 'siena', ka: 'Apžiūrėk sienos pjūvį ir pasirink, kaip nutiestas kabelis. Nuo to priklauso leistina srovė – kiek amperų kabelis atlaiko neperkaisdamas.', kodel: 'Tas pats kabelis šiltinamoje sienoje vėsta blogiau nei po tinku.', tikrinti: 'Aplink vamzdelį – vata, todėl imama mažesnė leistina srovė.', atlikta: (s) => s.kloj === 'A2', kitas: () => V('rankos', 'siena', 'A2') },
  automatas: { id: 'automatas', nr: [3, 7], pav: 'Parink automatą', zona: 'skydelis', ka: 'Ant bėgelio uždėk automatą, ne mažesnį už apkrovos srovę. Buities lizdams – charakteristika B.', kodel: 'Per mažas automatas išsijunginės, o per didelis nesaugos kabelio.', tikrinti: 'Ant korpuso B16: 16 A yra daugiau už apkrovos srovę.', atlikta: (s) => s.aut === 'B16', kitas: (s) => (s.autIj ? V('rankos', 'svirt') : V('automatas', 'begelis', 'B16')) },
  kabelis: { id: 'kabelis', nr: [4, 5], pav: 'Parink kabelį', zona: 'siena', ka: 'Į vamzdelį įtrauk varinį kabelį, kurio leistina srovė šioje sienoje ne mažesnė kaip 16 A.', kodel: 'Automatas turi išjungti anksčiau, nei perkaista kabelis.', tikrinti: '2,5 mm² šioje sienoje atlaiko 18,5 A. Tai daugiau už 16 A. Mažiausias leidžiamas buto linijos skerspjūvis – 1,5 mm², bet šiai apkrovai jo neužtenka. Gyslos rausvos – varis.', atlikta: (s) => s.kab === '2.5', kitas: (s) => (s.autIj ? V('rankos', 'svirt') : V('kabelis', 'vamzdelis', '2.5')) },
  kritimas: { id: 'kritimas', nr: [6], pav: 'Apskaičiuok įtampos kritimą', zona: 'siena', ka: 'Rulete išmatuok trasą ir skaičiuotuvu apskaičiuok kritimą: 2 × ilgis × gyslos varža × srovė. Du kartus – nes srovė teka pirmyn ir atgal.', kodel: 'Ilgoje linijoje dalis įtampos lieka kabelyje: jis šyla, o prietaisas gauna mažiau.', tikrinti: `Kritimas ne didesnis kaip ${SK.riba} %. Jei didesnis, reikia storesnio kabelio.`, atlikta: (s) => s.krit !== null && s.krit <= SK.riba, kitas: (s) => (s.ilg ? V('skaiciuotuvas', 'trasa', 'du') : V('rulete', 'trasa')) },
  rele: { id: 'rele', nr: [7], pav: 'Numatyk nuotėkio relę', zona: 'skydelis', ka: 'Prieš automatą uždėk 30 mA nuotėkio relę.', kodel: 'Automatas saugo kabelį, o relė – žmogų. Vienas kito jie nepakeičia.', tikrinti: 'Ant relės parašyta 30 mA.', atlikta: (s) => s.rele, kitas: () => V('rele', 'vietaR') },
  laikas: { id: 'laikas', nr: [7, 8], pav: 'Pamatyk, kada automatas išjungia', zona: 'skydelis', ka: 'Rankenėle imituok 18 A, tada 80 A srovę.', kodel: 'Truputį viršijus 16 A automatas neišjungia ilgiau nei valandą. Todėl kabelis turi turėti atsargą.', tikrinti: '18 A automatas praleidžia, o 80 A išjungia akimirksniu.', atlikta: (s) => s.band.ilgai && s.band.iskart, kitas: (s) => V('rankos', 'rankena', s.band.ilgai ? 80 : 18) },
  bandyti: { id: 'bandyti', nr: [8], pav: 'Išbandyk liniją stende', zona: 'skydelis', ka: 'Paspausk mygtuką „Viena valanda“ ir žiūrėk, kiek įšyla kabelis.', kodel: 'Klaida skaičiuojant pasimatytų čia, o ne sienoje.', tikrinti: `Automatas laikosi, gysla vėsesnė nei ${SK.Tr} °C.`, atlikta: (s) => s.stendas, kitas: () => V('rankos', 'mygt') },
  elektrikas: { id: 'elektrikas', nr: [9], pav: 'Duok lapą elektrikui', zona: 'lapas', ka: 'Lape surašyta apkrova, automatas, kabelis, ilgis ir kritimas. Paduok jį atestuotam elektrikui.', kodel: 'Jis įvertina tai, ko čia neskaičiavai: kitus kabelius šalia, temperatūrą ir trumpojo jungimo srovę.', tikrinti: 'Ant lapo – elektriko parašas.', atlikta: (s) => s.elek, kitas: () => V('elektrikas', 'lapas') },
};
export const zingsniai = Object.values(Z);

const atskirti = { id: 'atskirti', nr: [], pav: 'Rask kaltą prietaisą', zona: 'prietaisai', ka: 'Ištrauk visus prietaisus ir pakelk automatą. Tada junk juos po vieną.', kodel: 'Jei automatas laikosi be prietaisų, trumpasis jungimas ne laiduose, o prietaise.', tikrinti: 'Automatas iššoka tik įjungus sugedusį prietaisą.', atlikta: (s) => !s.trump, kitas: (s) => { const y = Object.keys(PRIET).find((k) => s.ij[k]); return !s.autIj ? (y ? V('rankos', y) : V('rankos', 'svirt')) : V('rankos', s.trump); } };
const mazinti = { id: 'mazinti', nr: [1], pav: 'Sumažink apkrovą', zona: 'prietaisai', ka: 'Sudėk įjungtų prietaisų galias. Ištrauk tą, kuris netelpa į šią liniją.', kodel: 'B16 linijai tenka ne daugiau kaip 16 A, tai apie 3680 W.', tikrinti: 'Likusių prietaisų galia neviršija 3680 W.', atlikta: (s) => galia(s) > 0 && Ib(s) <= 16, kitas: (s) => (galia(s) ? V('rankos', s.ij.p ? 'p' : 'v') : V('rankos', 's')) };
const g = (id, pozymis, priezastis, taisymas, kur, pirma, keisti) => ({ id, pozymis, priezastis, taisymas, kur, zingsniai: [...pirma, Z.srove, Z.klojimas, Z.automatas, Z.kabelis, Z.kritimas, Z.rele, Z.bandyti, Z.elektrikas], paruosti: (s) => { s.z = { palikta: true }; s.skait = { v: true, s: true, k: true, p: true }; s.stendas = false; s.elek = false; s.srove = null; s.krit = null; keisti(s); return s; } });
export const gedimai = [
  g('poKeliu', 'Automatas išsijungia po kelių minučių, kai veikia visi prietaisai.', 'Perkrova: į liniją papildomai įjungta kaitlentė.', 'Kaitlentę ištraukti ir jungti į kitą liniją. Didesnio automato nedėti.', 'prietaisai', [mazinti], (s) => { s.ij.p = true; s.autIj = false; }),
  g('iskart', 'Automatas išsijungia tą pačią akimirką, vos pakeli svirtelę.', 'Trumpasis jungimas skrudintuve.', 'Ištraukti visus prietaisus, automatą įjungti vieną kartą, prietaisus jungti po vieną. Jei automatas iššoka ir be prietaisų – kviesti elektriką.', 'skydelis', [atskirti, mazinti], (s) => { s.trump = 'k'; s.autIj = false; }),
  g('prigesta', 'Įjungus virdulį ir šildytuvą, lemputės prigęsta.', 'Ilga linija nutiesta per plonu 1,5 mm² kabeliu: per didelis įtampos kritimas.', 'Elektrikas išmatuoja kritimą ir liniją pakeičia 2,5 mm² kabeliu.', 'siena', [mazinti], (s) => { s.kab = '1.5'; s.autIj = true; }),
  g('siltas', 'Siena ties kabeliu šilta, skydelyje kvepia degėsiais, o automatas neišsijungia.', 'Kažkas įdėjo B20, nors kabelis tiek neatlaiko, ir įjungė per daug prietaisų.', 'Išjungti automatą, sumažinti apkrovą ir kviesti elektriką: jis grąžina B16 ir patikrina, ar nenukentėjo kabelis.', 'skydelis', [mazinti], (s) => { s.aut = 'B20'; s.z.didinta = true; s.ij.p = true; s.ij.k = false; s.autIj = true; }),
];
export default { kodas: 'E3', pradine, daiktai, taikiniai, zonos, galimi, kodelNe, antri, parametras, atlikti, bukle, ispejimai, klaidos, zingsniai, gedimai };
