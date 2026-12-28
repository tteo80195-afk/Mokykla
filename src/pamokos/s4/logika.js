// S4 – WC su potinkiniu rėmu. Gryna logika: rėmas, nuotekos, vanduo, bandymas, apdaila, puodas.
import * as PZ from './piesiniai.js';

export const SK = {
  grindys: 10, // cm – pamokos buto grindų konstrukcija nuo juodų iki gatavų grindų (pavyzdys; duomenyse 0–20 cm)
  kojosMax: 20,
  smeiges: 180, // mm – šio puodo skylių atstumas (duomenys: 180 arba 230 mm)
  lygisH: -2, lygisV: 1, // reguliatorių padėtys, kuriose burbuliukas viduryje (modelio prielaida)
  verzMin: 0.5, verzMax: 1, // puodo veržlės (aps. po rankinio priveržimo) – modelio prielaida, tikslinama
  nuleidimai: 2, // kiek kartų nuleidžiama bandant (modelio prielaida)
  laikas: 15, // min stebėjimo (mokymo praktika, tikslinama)
};
const kl = (o) => structuredClone(o);
const aps = (x) => String(x).replace('.', ',');
const beBandymo = () => ({ nul: 0, lauk: false, J: false, M: false, A: false });
const beGalo = () => ({ nul: false, sausa: false });
export const pradine = () => ({
  instr: false, matuota: false, iv: true, isl: false, zyma: null, iesk: { s: false, g: false },
  remas: false, kojos: null, smeiges: null, h: 0, v: 0, gr: { g: false, s: false }, tv: { g: false, s: null }, verz: { g: false, s: false }, stumta: false,
  nusk: false, tepta: false, per: null, alk: null, lock: false,
  vamzd: null, kamp: 0, bandJ: false, band: beBandymo(),
  dang: false, dez: false, plokste: null, beDang: false, plyteles: false,
  atv: null, tarp: false, puodas: false, sukta: 0, puodT: false, puodL: false,
  plokstele: null, galas: beGalo(), gulsc: false,
});

export const isbandyta = (s) => s.band.nul >= SK.nuleidimai && s.band.lauk && s.band.J && s.band.M && s.band.A;
const prisukta = (s) => s.verz.g || s.verz.s;
const pripildyta = (s) => s.iv && !!s.vamzd && s.kamp > 0;
// priežastys, dėl kurių laša vandens įvadas, jungtis su stovu ir alkūnė
const priezJ = (s) => (s.vamzd === 'ranka' ? 'silpnai' : s.vamzd === 'jega' ? 'jegaJ' : null);
const priezM = (s) => (!s.per ? null : s.per.ist !== 100 ? 'neistumta' : !s.tepta ? 'netepta' : !s.nusk ? 'nenusklembta' : null);
const priezA = (s) => (s.alk === null ? null : s.alk !== 100 ? 'neistumta' : !s.tepta ? 'netepta' : null);
export const nuotekis = (s) => ({ J: !!(s.iv && priezJ(s)), M: !!priezM(s), A: !!priezA(s), P: !!(s.puodas && s.atv !== 'gerai') });

// Paslėptos klaidos
export function bukle(s) {
  const k = new Set();
  if (s.smeiges === 230) k.add('smeiges');
  if (s.zyma === 'juodos' || (s.kojos !== null && s.kojos < SK.grindys) || (prisukta(s) && s.kojos === null)) k.add('juodos');
  if (s.kojos > SK.grindys) k.add('aukstai');
  if (prisukta(s) && (s.h !== SK.lygisH || s.v !== SK.lygisV)) k.add('kreivas');
  if (s.tv.s === 'gipsas') k.add('gipsas');
  if (s.per && !s.nusk) k.add('nenusklembta');
  if ((s.per || s.alk !== null) && !s.tepta) k.add('netepta');
  if ((s.per && s.per.ist !== null && s.per.ist < 100) || (s.alk !== null && s.alk < 100)) k.add('neistumta');
  if (s.per && s.per.kr !== 'zemyn') k.add('nuolydis');
  if (s.vamzd === 'ranka') k.add('silpnai'); if (s.vamzd === 'jega') k.add('jegaJ');
  if (s.kamp > 0 && s.kamp < 100) k.add('pusiau');
  if (s.plokste === 'maza') k.add('anga');
  if (s.plokste && s.beDang) k.add('dangteliai');
  if (s.plokste && !isbandyta(s)) k.add('uzdengta');
  if (s.puodas) {
    if (!s.tarp) k.add('beTarpines');
    if (s.sukta > SK.verzMax) k.add('perverzta');
    if (s.sukta > 0 && s.sukta < SK.verzMin) k.add('laisvas');
    if (s.atv === null) k.add('atvamzdziai');
  }
  if (s.atv !== null && s.atv !== 'gerai') k.add('atvamzdziai');
  if (s.plokstele && s.plokstele !== 'gerai') k.add('strypeliai');
  return [...k];
}
export const ispejimai = [];

export const daiktai = [
  { id: 'rankos', pav: 'Rankos', apie: 'ventiliams, rėmui, jungtims' },
  { id: 'instrukcija', pav: 'Montavimo instrukcija', apie: 'sutikrinti su rėmo pakuote' },
  { id: 'rulete', pav: 'Ruletė ir žymeklis', apie: 'matuoti ir žymėti' },
  { id: 'ieskiklis', pav: 'Laidų ir vamzdžių ieškiklis', apie: 'prieš gręžiant' },
  { id: 'gulsciukas', pav: 'Gulsčiukas', apie: 'gulsčiai ir vertikaliai' },
  { id: 'greztuvas', pav: 'Gręžtuvas', apie: 'su grąžtu mūrui ir betonui' },
  { id: 'raktas', pav: 'Veržliaraktis 13 mm', apie: 'veržlėms ir varžtams' },
  { id: 'peilis', pav: 'Peilis nuožulai', apie: 'vamzdžio galui nusklembti' },
  { id: 'servetele', pav: 'Sausa servetėlė', apie: 'sandarumui tikrinti' },
  { id: 'laikrodis', pav: 'Laikrodis', apie: 'stebėjimo laikui' },
  { id: 'remas', pav: 'Potinkinis rėmas', apie: 'su bakeliu', detale: true },
  { id: 'smeiges', pav: 'Puodo smeigės', apie: '', detale: true },
  { id: 'tvirtinimai', pav: 'Varžtai ir kaiščiai', apie: 'rėmui tvirtinti', detale: true },
  { id: 'tepalas', pav: 'Žiedų tepalas', apie: '', detale: true },
  { id: 'perejimas', pav: 'Perėjimas Ø90/110', apie: 'iki stovo', detale: true },
  { id: 'alkune', pav: 'Nuotekų alkūnė Ø90', apie: '', detale: true },
  { id: 'vamzdis', pav: 'Vandens vamzdis R 1/2"', apie: '', detale: true },
  { id: 'bandymoJ', pav: 'Laikina bandymo jungtis', apie: 'nuo bakelio į alkūnę', detale: true },
  { id: 'dangteliai', pav: 'Apsauginiai dangteliai', apie: '', detale: true },
  { id: 'dezute', pav: 'Aptarnavimo angos dėžutė', apie: '', detale: true },
  { id: 'plokste', pav: 'Gipso kartono plokštės', apie: 'atsparios drėgmei', detale: true },
  { id: 'plyteles', pav: 'Plytelės', apie: 'sienai ir grindims', detale: true },
  { id: 'tarpine', pav: 'Garsą izoliuojanti tarpinė', apie: '', detale: true },
  { id: 'puodas', pav: 'Pakabinamas puodas', apie: '', detale: true },
  { id: 'plokstele', pav: 'Mygtukų plokštelė', apie: '', detale: true },
];
export const taikiniai = {
  ventilis: ['Linijos ventilis', 'vanduo'], ciaupas: ['Čiaupas virš kibiro', 'vanduo'],
  deze: ['Rėmo pakuotė', 'paruosimas'], skyles: ['Puodo tvirtinimo skylės', 'paruosimas'],
  zymaS: ['Aukščio žyma ant sienos', 'remas'], vieta: ['Rėmo vieta', 'remas'], smeigiuVieta: ['Smeigių vieta', 'remas'],
  lygisH: ['Rėmo viršus', 'remas'], lygisV: ['Rėmo šonas', 'remas'], sienaT: ['Laikiklis prie sienos', 'remas'], remStum: ['Pastumti rėmą', 'remas'], siena: ['Apdaila', 'remas'],
  kojos: ['Rėmo kojos', 'apacia'], grindysT: ['Pėda ant grindų', 'apacia'], galasP: ['Perėjimo galas', 'apacia'], atvadasT: ['Stovo atvado mova', 'apacia'], perejimas: ['Perėjimas', 'apacia'], alkuneT: ['Alkūnė', 'apacia'], laikiklisA: ['Alkūnės laikiklis', 'apacia'], nuleidVamzdis: ['Nuleidimo vamzdis', 'apacia'],
  anga: ['Aptarnavimo anga', 'bakelis'], kampinis: ['Bakelio ventilis', 'bakelis'], jungtisV: ['Vandens įvadas', 'bakelis'], nuleidimas: ['Nuleidimo mygtukas', 'bakelis'], bakelis: ['Bakelis', 'bakelis'], plokstele: ['Plokštelė', 'bakelis'],
  atvamzdziai: ['Puodo atvamzdžiai', 'wc'], verzles: ['Puodo veržlės', 'wc'], puodasT: ['Puodas', 'wc'], poPuodu: ['Grindys po puodu', 'wc'],
};
export const zonos = { vanduo: 'Vanduo', paruosimas: 'Paruošimas', remas: 'Rėmas', apacia: 'Apačia', bakelis: 'Bakelis', wc: 'Puodas' };
// Apdailos darbus baigus smeigės ir puodo vieta apžiūrimos iš arti
export const zona = (t, s) => (t === 'smeigiuVieta' && s?.plyteles ? 'wc' : null);

export function galimi(s, d) {
  const t = [], deng = !!s.plokste, r = s.remas;
  if (d === 'rankos') {
    t.push('ventilis', 'ciaupas');
    if (!r) return t;
    if (!deng || s.plokstele || s.plokste === 'dvi') t.push('nuleidimas');
    if (!deng) {
      if (!s.plokstele) t.push('kampinis');
      if (!prisukta(s)) t.push('kojos');
      t.push('remStum');
      if (s.smeiges && !s.puodas) t.push('smeigiuVieta');
      if (s.tv.g) t.push('grindysT'); if (s.tv.s) t.push('sienaT');
      if (s.per) t.push('atvadasT', 'perejimas');
      if (s.alk !== null) t.push('alkuneT', 'laikiklisA');
      if (s.vamzd) t.push('jungtisV');
      if (s.bandJ) t.push('nuleidVamzdis');
    } else {
      if (s.plokste === 'dvi' && !s.plokstele) t.push('kampinis');
      if (!s.puodas && !s.plokstele) t.push('siena');
      if (s.plyteles && !s.puodas) t.push('atvamzdziai');
    }
    if (s.puodas) t.push('verzles', 'puodasT');
    if (s.plokstele) t.push('plokstele');
  }
  if (d === 'instrukcija') t.push('deze');
  if (d === 'rulete') { if (!s.puodas) t.push('skyles'); if (!deng) t.push('zymaS'); }
  if (d === 'ieskiklis' && !deng) t.push('sienaT', 'grindysT');
  if (d === 'gulsciukas') { if (r && !deng && !prisukta(s)) t.push('lygisH', 'lygisV'); if (s.puodas) t.push('puodasT'); }
  if (d === 'raktas' && s.puodas) t.push('verzles');
  if (d === 'servetele') { if (!deng) { if (s.vamzd) t.push('jungtisV'); if (s.per) t.push('atvadasT'); if (s.alk !== null) t.push('alkuneT'); } if (s.puodas) t.push('poPuodu'); }
  if (d === 'remas' && !r) t.push('vieta');
  if (d === 'plyteles' && deng && !s.plyteles && !s.puodas) t.push('siena');
  if (d === 'tarpine' && s.plyteles && !s.tarp && !s.puodas) t.push('smeigiuVieta');
  if (d === 'puodas' && s.plyteles && s.smeiges && !s.puodas) t.push('smeigiuVieta');
  if (d === 'plokstele' && s.plyteles && !s.plokstele) t.push('anga');
  if (!r || deng) return t;
  if (d === 'smeiges' && !s.smeiges) t.push('smeigiuVieta');
  if (d === 'greztuvas') { if (!s.gr.g) t.push('grindysT'); if (!s.gr.s) t.push('sienaT'); }
  if (d === 'tvirtinimai') { if (s.gr.g && !s.tv.g) t.push('grindysT'); if (s.gr.s && !s.tv.s) t.push('sienaT'); }
  if (d === 'raktas') { if (s.tv.g && !s.verz.g) t.push('grindysT'); if (s.tv.s && !s.verz.s) t.push('sienaT'); }
  if (d === 'peilis' && !s.per) t.push('galasP');
  if (d === 'tepalas' && !s.per && s.alk === null) t.push('atvadasT');
  if (d === 'perejimas' && !s.per) t.push('atvadasT');
  if (d === 'alkune' && s.per && s.alk === null) t.push('alkuneT');
  if (d === 'vamzdis' && !s.vamzd) t.push('jungtisV');
  if (d === 'bandymoJ' && s.alk !== null && !s.bandJ) t.push('nuleidVamzdis');
  if (d === 'laikrodis') t.push('bakelis');
  if (d === 'dangteliai' && !s.dang) t.push('smeigiuVieta');
  if (d === 'dezute' && !s.dez) t.push('anga');
  if (d === 'plokste' && !s.bandJ && s.per && s.alk !== null && s.vamzd) t.push('siena');
  return t;
}
export const antri = () => null;
// Kodėl daiktas dabar netinka: ko trūksta
// Ką iš eilės nuimti, kad prieitum prie uždengto rėmo
const danga = (s) => [s.plokstele && 'nuimk mygtukų plokštelę', s.puodas && (s.iv && s.kamp > 0 ? 'užsuk vandenį ir nukelk puodą' : 'nukelk puodą'), s.plyteles && 'nuimk plyteles', s.plokste && 'nuimk plokštes'].filter(Boolean);
const uzdengtas = (s) => `Rėmas uždengtas. Kad jį pasiektum, rankomis iš eilės: ${danga(s).join(', ')}.`;
export function kodelNe(s, d, zona) {
  if (s.plokste && (zona === 'remas' || zona === 'apacia')) return uzdengtas(s);
  if (d === 'rankos' || d === 'instrukcija') return null;
  if (!s.remas && !['rulete', 'ieskiklis', 'remas'].includes(d)) return 'Pirma pastatyk rėmą į jo vietą.';
  if (s.plokste && ['smeiges', 'ieskiklis', 'greztuvas', 'tvirtinimai', 'peilis', 'tepalas', 'perejimas', 'alkune', 'vamzdis', 'bandymoJ', 'laikrodis', 'dangteliai', 'dezute'].includes(d)) return uzdengtas(s);
  if (d === 'tvirtinimai' && !s.gr.g && !s.gr.s) return 'Pirma išgręžk skyles.';
  if (d === 'raktas' && !s.puodas && !s.tv.g && !s.tv.s) return 'Veržti dar nėra ko: pirma įstatyk varžtus.';
  if (d === 'alkune' && !s.per) return 'Pirma nutiesk perėjimą iki stovo atvado: alkūnė jungiasi į jį.';
  if (d === 'bandymoJ' && s.alk === null) return 'Pirma prijunk nuotekų alkūnę: jungtis eina į ją.';
  if (d === 'plokste') return s.bandJ ? 'Pirma nuimk laikiną bandymo jungtį.' : !(s.per && s.alk !== null && s.vamzd) ? 'Pirma prijunk nuotekas ir vandenį.' : null;
  if (d === 'plyteles') return !s.plokste ? 'Pirma uždėk gipso kartono plokštes.' : 'Plytelės jau priklijuotos.';
  if (d === 'tarpine' || d === 'puodas') return !s.plyteles ? 'Puodas kabinamas ant baigtos apdailos, po plytelių.' : d === 'puodas' && !s.smeiges ? 'Rėme dar nėra puodo smeigių.' : null;
  if (d === 'plokstele') return !s.plyteles ? 'Plokštelė montuojama, kai siena jau baigta.' : null;
  if (d === 'raktas' && s.puodas) return null;
  return null;
}

export function parametras(s, v) {
  const { d, t } = v;
  if (d === 'rulete' && t === 'zymaS') return { tipas: 'pasirinkimas', pav: 'Nuo ko matuosi rėmo aukščius?', variantai: [{ v: 'juodos', pav: 'Nuo juodų grindų', apie: 'nuo betono, kuris dabar po kojomis' }, { v: 'gatavos', pav: 'Nuo gatavų grindų', apie: `pridėjus ${SK.grindys} cm grindų konstrukciją` }] };
  if (d === 'rankos' && t === 'kojos') {
    const juod = s.zyma === 'juodos', lin = juod ? 0 : SK.grindys, kas = juod ? 'tavo linija' : s.zyma ? 'linija' : 'būsimomis gatavomis grindimis';
    const apie = juod ? `Linija ant sienos – ties juodomis grindimis (0 cm): taip ją pažymėjai. Gatavos grindys bus ${SK.grindys} cm aukščiau. Ant rėmo yra gatavų grindų žyma.` : s.zyma ? `Gatavų grindų linija ant sienos – ${SK.grindys} cm virš juodų grindų. Ant rėmo yra jos žyma.` : `Linijos ant sienos dar nėra. Gatavos grindys bus ${SK.grindys} cm virš juodų; ant rėmo yra jų žyma.`;
    return { tipas: 'slankiklis', gyvai: true, pav: 'Kiek ištrauki rėmo kojas', min: 0, max: SK.kojosMax, zingsnis: 1, pradzia: s.kojos ?? 0, vnt: 'cm', apie, rodyti: (x) => `rėmo žyma ${x === lin ? 'sutampa su' : x < lin ? 'žemiau, palyginti su' : 'aukščiau, palyginti su'} ${kas}`, piesinys: (x) => PZ.kojos(x, lin, juod ? 'tavo linija' : 'gatavos grindys'), mygtukas: 'Palikti taip' };
  }
  if (d === 'smeiges') return { tipas: 'pasirinkimas', pav: 'Kokiu atstumu įsuksi smeiges?', variantai: [{ v: 230, pav: '230 mm', apie: 'platesnis atstumas' }, { v: 180, pav: '180 mm', apie: 'siauresnis atstumas' }] };
  if (d === 'gulsciukas' && (t === 'lygisH' || t === 'lygisV')) {
    const H = t === 'lygisH', g = H ? SK.lygisH : SK.lygisV;
    return { tipas: 'slankiklis', gyvai: true, pav: H ? 'Sureguliuok gulsčiumą (kojų reguliatorius)' : 'Sureguliuok vertikalumą (sienos laikikliai)', min: -4, max: 4, zingsnis: 1, pradzia: H ? s.h : s.v, vnt: 'pad.', apie: 'Suk, kol burbuliukas atsidurs viduryje tarp dviejų brūkšnių. „pad.“ – reguliatoriaus padala (sutartinė).', rodyti: (x) => (x === g ? 'burbuliukas viduryje' : `burbuliukas pasislinkęs ${x > g ? 'į dešinę' : 'į kairę'}`), piesinys: (x) => PZ.gulsciukas(x - g, H), mygtukas: 'Palikti taip' };
  }
  if (d === 'tvirtinimai' && t === 'sienaT') return { tipas: 'pasirinkimas', pav: 'Prie ko tvirtinsi viršutinius laikiklius?', variantai: [{ v: 'gipsas', pav: 'Prie gipso kartono pertvaros lakšto', apie: 'greičiau: gręžti mūro nereikia' }, { v: 'muras', pav: 'Prie mūro sienos, kaiščiais', apie: 'laikantis pagrindas' }] };
  if (d === 'perejimas' && t === 'atvadasT') return { tipas: 'pasirinkimas', pav: 'Kaip nutiesi jungtį nuo rėmo iki stovo?', variantai: [{ v: 'gulsciai', pav: 'Visiškai gulsčiai', apie: '' }, { v: 'aukstyn', pav: 'Kylančią į stovo pusę', apie: 'vamzdis eina aukščiau grindų' }, { v: 'zemyn', pav: 'Su nuolydžiu į stovą', apie: 'srovė teka žemyn' }] };
  if (d === 'rankos' && t === 'perejimas') return { tipas: 'slankiklis', gyvai: true, pav: 'Kiek įstumsi perėjimą į stovo atvado movą', min: 40, max: 100, zingsnis: 10, pradzia: s.per.ist ?? 40, vnt: '%', rodyti: (x) => (x === 100 ? 'įstumta iki galo' : 'dar ne iki galo'), piesinys: PZ.istumta, mygtukas: 'Palikti taip' };
  if ((d === 'alkune' || d === 'rankos') && t === 'alkuneT') return { tipas: 'slankiklis', gyvai: true, pav: 'Kiek įstumsi alkūnę į perėjimą', min: 40, max: 100, zingsnis: 10, pradzia: s.alk ?? 40, vnt: '%', rodyti: (x) => (x === 100 ? 'įstumta iki galo' : 'dar ne iki galo'), piesinys: PZ.istumta, mygtukas: 'Palikti taip' };
  if (d === 'vamzdis') return { tipas: 'pasirinkimas', pav: 'Kaip priveržti vandens jungtį?', variantai: [{ v: 'jega', pav: 'Raktu iš visų jėgų, kad tikrai nelašėtų', apie: '' }, { v: 'instr', pav: 'Pagal instrukciją: komplekto tarpinė, veržti saikingai', apie: 'ventilį prilaikant antru raktu' }, { v: 'ranka', pav: 'Tik ranka, raktu neliesti', apie: 'kad jungtis neskiltų' }] };
  if (d === 'rankos' && t === 'kampinis') return { tipas: 'slankiklis', pav: 'Kiek atsuksi bakelio ventilį', min: 0, max: 100, zingsnis: 25, pradzia: s.kamp, vnt: '%', rodyti: (x) => (x === 0 ? 'užsuktas' : x === 100 ? 'atsuktas iki galo' : 'atsuktas tik iš dalies'), piesinys: PZ.ventilis, mygtukas: 'Palikti taip' };
  if (d === 'plokste') return { tipas: 'pasirinkimas', pav: 'Kokią angą paliksi virš bakelio?', variantai: [{ v: 'maza', pav: 'Tik mažą skylę vamzdžiui: taip tvirčiau', apie: 'visa kita uždengiama' }, { v: 'dvi', pav: 'Visą aptarnavimo angą, kaip pažymėta rėme', apie: '2 sluoksniai drėgmei atsparių plokščių, 2 × 12,5 mm (prielaida – tikslinama)' }] };
  if (d === 'rankos' && t === 'atvamzdziai') return { tipas: 'pasirinkimas', pav: 'Kaip įstatysi puodo atvamzdžius?', variantai: [{ v: 'sausos', pav: 'Įstumti sausai, tarpinių nepatikrinus', apie: '' }, { v: 'gerai', pav: 'Nupjauti pagal instrukciją, patikrinti tarpines ir patepti', apie: '' }] };
  if (d === 'rankos' && t === 'verzles') return { tipas: 'pasirinkimas', pav: 'Atsukti veržles ir nukelti puodą?', variantai: [{ v: 'nukelti', pav: 'Atsukti veržles ir nukelti puodą', apie: 'puodą kelk dviese' }] };
  if (d === 'raktas' && t === 'verzles') return { tipas: 'sukti', pav: s.sukta ? 'Veržlės jau pasuktos' : 'Tolygiai priveržk abi veržles', apie: `${s.sukta ? `Nuo rankinio užsukimo jau pasukta ${aps(s.sukta)} aps.: žemiau skaičiuojama tik tai, ką pasuksi dabar.` : 'Ranka jau užsukta.'} Tikrą veržimo jėgą nurodo puodo gamintojas (čia – prielaida – tikslinama).`, min: 0, max: 2, zingsnis: 0.125, pradzia: s.sukta, pajuta: (x) => `${x < SK.verzMin ? 'puodas dar juda' : x <= SK.verzMax ? 'puodas laikosi tvirtai, veržlės neperveržtos' : 'per jėgą – keramika girgžda'} (iš viso ${aps(x)} aps.)`, mygtukas: 'Baigti veržti' };
  if (d === 'plokstele' && t === 'anga') return { tipas: 'pasirinkimas', pav: 'Kaip nustatysi plokštelės strypelius?', variantai: [{ v: 'ilgi', pav: 'Įsukti iki galo, kad mygtukas tikrai pasiektų', apie: '' }, { v: 'gerai', pav: 'Pagal instrukciją, su tarpeliu iki vožtuvo', apie: '' }, { v: 'trumpi', pav: 'Kuo trumpiau, kad mygtukas nestrigtų', apie: '' }] };
  return null;
}

export function atlikti(sena, v) {
  const s = kl(sena), iv = [];
  const ne = (tekstas) => ({ s: sena, ivykiai: [{ tipas: 'negalima', tekstas }] });
  const info = (tekstas) => iv.push({ tipas: 'info', tekstas }), klaida = (id, kita = {}) => iv.push({ tipas: 'klaida', id, ...kita }), ok = () => ({ s, ivykiai: iv });
  const rodmuo = (prietaisas, tekstas, t) => iv.push({ tipas: 'rodmuo', prietaisas, tekstas, taskai: [t] });
  const { d, t, kiek } = v;
  if (!galimi(s, d).includes(t)) return ne('Su šiuo daiktu čia nieko nepadarysi.');
  if (d !== 'gulsciukas') s.gulsc = false; // gulsčiukas lieka ant detalės tik tol, kol juo dirbama
  // pakeitus jungtis ar rėmą, bandymą reikia kartoti
  const keista = () => { s.band = beBandymo(); s.galas = beGalo(); };

  if (d === 'instrukcija') { s.instr = true; rodmuo('Pakuotė', 'modelis sutampa', 'deze'); info('Rėmas 112 cm. Instrukcijos modelio numeris sutampa su etikete, detalės visos.'); return ok(); }
  if (d === 'rulete') {
    if (t === 'skyles') { s.matuota = true; rodmuo('Ruletė', `${SK.smeiges} mm`, 'skyles'); info(`Tarp puodo skylių centrų – ${SK.smeiges} mm.`); return ok(); }
    s.zyma = kiek; info(kiek === 'gatavos' ? `Ant sienos pažymėta rėmo ašis ir gatavų grindų linija – ${SK.grindys} cm virš juodų.` : 'Ant sienos pažymėta ašis ir linija ties juodomis grindimis.'); return ok();
  }
  if (d === 'ieskiklis') {
    if (t === 'sienaT') { s.iesk.s = true; rodmuo('Ieškiklis', 'laidas šalia, taškuose tuščia', 'sienaT'); info('Sienoje dešiniau nuo rėmo eina elektros laidas, jo vieta pažymėta. Gręžimo taškuose nieko nėra.'); }
    else { s.iesk.g = true; rodmuo('Ieškiklis', 'taškuose tuščia', 'grindysT'); info('Grindų gręžimo taškuose laidų ir vamzdžių nėra.'); }
    return ok();
  }
  if (d === 'remas') { s.remas = true; info('Rėmas pastatytas į vietą. Kojos dar neištrauktos, rėmas dar nepritvirtintas.'); return ok(); }
  if (d === 'greztuvas') {
    const k = t === 'grindysT' ? 'g' : 's';
    if (!s.iesk[k]) klaida('grezta', { rodmuo: 'Gręžta aklai: kas po grąžtu, nežinia.' });
    else info(k === 'g' ? 'Grindyse išgręžtos skylės abiem pėdoms.' : 'Sienoje išgręžtos skylės laikikliams.');
    s.gr[k] = true; return ok();
  }
  if (d === 'smeiges') { s.smeiges = kiek; keista(); info(`Smeigės įsuktos ${kiek} mm atstumu.`); return ok(); }
  if (d === 'gulsciukas') {
    s.gulsc = true;
    if (t === 'puodasT') { s.puodL = true; rodmuo('Gulsčiukas', 'puodas gulsčias', 'puodasT'); info('Puodo viršus gulsčias, tarpelis iki plytelių lygus.'); return ok(); }
    const H = t === 'lygisH', g = H ? SK.lygisH : SK.lygisV; if (H) s.h = kiek; else s.v = kiek; s.stumta = false;
    rodmuo('Gulsčiukas', kiek === g ? 'burbuliukas viduryje' : 'burbuliukas ne viduryje', t); info(kiek === g ? (H ? 'Rėmo viršus gulsčias.' : 'Rėmo šonai vertikalūs.') : 'Dar reikia reguliuoti.'); return ok();
  }
  if (d === 'tvirtinimai') {
    s.stumta = false;
    if (t === 'grindysT') { s.tv.g = true; info('Pėdos pritvirtintos varžtais prie betoninių grindų, varžtai dar nepriveržti.'); return ok(); }
    s.tv.s = kiek;
    if (kiek === 'gipsas') klaida('gipsas', { rodmuo: 'Stumtelėjus laikikliai juda kartu su pertvaros lakštu.' });
    else info('Viršutiniai laikikliai įkišti į mūrą kaiščiais, varžtai dar nepriveržti.');
    return ok();
  }
  if (d === 'raktas') {
    if (t === 'verzles') {
      s.sukta = kiek; s.puodT = false; s.puodL = false; s.galas = beGalo();
      if (!s.tarp && kiek > 0) { klaida('beTarpines', { rodmuo: 'Keramika liečia kietą plytelę: matyti įtrūkimas.' }); return ok(); }
      if (kiek > SK.verzMax) { klaida('perverzta', { rodmuo: 'Girdėti traškesys: keramikoje ties smeige plyšys.' }); return ok(); }
      info(kiek < SK.verzMin ? 'Veržlės dar laisvos.' : 'Veržlės priveržtos tolygiai.'); return ok();
    }
    s.verz[t === 'grindysT' ? 'g' : 's'] = true; s.stumta = false; info(t === 'grindysT' ? 'Pėdos varžtai priveržti.' : 'Sienos laikikliai priveržti.'); return ok();
  }
  if (d === 'rankos') return rankos(s, v, { iv, info, klaida, ok, rodmuo, keista });
  if (d === 'peilis') { s.nusk = true; keista(); info('Perėjimo galas nusklembtas aplinkui, atplaišos nuvalytos.'); return ok(); }
  if (d === 'tepalas') { s.tepta = true; keista(); info('Stovo atvado ir perėjimo movų žiedai plonai patepti.'); return ok(); }
  if (d === 'perejimas') {
    s.per = { kr: kiek, ist: null }; keista(); info(`Perėjimas nuo rėmo iki stovo ${kiek === 'zemyn' ? 'įdėtas su nuolydžiu į stovą' : kiek === 'aukstyn' ? 'įdėtas taip, kad į stovo pusę kyla' : 'įdėtas visiškai gulsčiai'}. Dabar įstumk jį į movą.`); return ok();
  }
  if (d === 'alkune') { s.alk = kiek; s.lock = false; keista(); info(kiek === 100 ? 'Alkūnė įstumta į perėjimą iki galo. Dar užfiksuok ją rėmo laikiklyje.' : 'Alkūnė įdėta, bet ne iki galo.'); return ok(); }
  if (d === 'vamzdis') {
    if (s.iv) { klaida('neuzsukta', { rodmuo: 'Linijos ventilis atsuktas: vanduo trykšta iš jungties.', efektas: 'potvynis', vieta: 'jungtisV' }); }
    else if (!s.isl) klaida('neuzsukta', { rodmuo: 'Slėgis neišleistas: prijungiant iš vamzdžio trykšta likęs vanduo.', efektas: 'potvynis', vieta: 'jungtisV' });
    s.vamzd = kiek; keista();
    if (!s.iv && s.isl) info(kiek === 'instr' ? 'Vamzdis prijungtas prie bakelio kampinio ventilio.' : 'Vamzdis prijungtas prie bakelio ventilio.'); return ok();
  }
  if (d === 'bandymoJ') { s.bandJ = true; info('Laikina jungtis nuo nuleidimo vamzdžio į alkūnę: nuleistas vanduo nubėgs į nuotekas.'); return ok(); }
  if (d === 'laikrodis') {
    if (!pripildyta(s) || s.kamp < 100) { info('Pirma pripildyk bakelį: atsuk linijos ir bakelio ventilius.'); return ok(); }
    if (s.band.nul < SK.nuleidimai) { info(`Pirma bent ${SK.nuleidimai} kartus nuleisk vandenį, tada stebėk.`); return ok(); }
    s.band.lauk = true; rodmuo('Laikrodis', `${SK.laikas} min (prielaida)`, 'bakelis'); info('Praėjo stebėjimo laikas. Dabar kiekvieną jungtį patikrink sausa servetėle.'); return ok();
  }
  if (d === 'servetele') {
    if (t === 'poPuodu') {
      if (nuotekis(s).P) { klaida('atvamzdziai', { efektas: 'lasa', vieta: 'poPuodu', rodmuo: 'Servetėlė šlapia: vanduo renkasi po puodu.' }); return ok(); }
      if (!s.galas.nul) { info('Sausa, bet po paskutinio pakeitimo dar nebuvo pavykusio nuleidimo su uždėta plokštele – tai nieko neįrodo.'); return ok(); }
      s.galas.sausa = true; info('Po puodu ir ties atvamzdžiais sausa.'); return ok();
    }
    const k = t === 'jungtisV' ? 'J' : t === 'atvadasT' ? 'M' : 'A', tekejo = k === 'J' ? s.iv : s.band.nul > 0;
    if (tekejo && nuotekis(s)[k]) { const id = k === 'J' ? priezJ(s) : k === 'M' ? priezM(s) : priezA(s); klaida(id, { efektas: 'lasa', vieta: t, rodmuo: 'Servetėlė šlapia.' }); return ok(); }
    if (!s.band.lauk) { info(tekejo ? 'Sausa, bet dar per anksti: pirma pripildyk, nuleisk kelis kartus ir palauk.' : 'Sausa, bet vandens dar neleidai – tai nieko neįrodo.'); return ok(); }
    s.band[k] = true; info(k === 'J' ? 'Vandens įvadas sausas.' : k === 'M' ? 'Stovo atvado mova sausa.' : 'Alkūnės jungtis sausa.'); return ok();
  }
  if (d === 'dangteliai') { s.dang = true; info('Smeigės ir vamzdžių galai uždengti apsauginiais dangteliais.'); return ok(); }
  if (d === 'dezute') { s.dez = true; info('Aptarnavimo angos dėžutė įstatyta į bakelį.'); return ok(); }
  if (d === 'plokste') {
    s.beDang = !s.dang; s.plokste = kiek;
    if (!isbandyta(s)) { klaida('uzdengta', { rodmuo: 'Siena uždaryta, o sandarumas neįrodytas.' }); return ok(); }
    info(kiek === 'dvi' ? 'Du plokščių sluoksniai uždėti, aptarnavimo anga palikta.' : 'Plokštės uždėtos, liko tik maža skylė vamzdžiui.'); return ok();
  }
  if (d === 'plyteles') {
    s.plyteles = true; info('Plytelės priklijuotos ant sienos ir grindų. Palauk, kol klijai ir sandariklis išdžius.');
    // paklojus grindis neteisingas rėmo aukštis tampa matomas
    const k = s.kojos ?? 0; if (k !== SK.grindys) klaida(k < SK.grindys ? 'juodos' : 'aukstai', { rodmuo: `Paklojus grindis matyti: rėmo gatavų grindų žyma liko ${Math.abs(SK.grindys - k)} cm ${k < SK.grindys ? 'žemiau' : 'aukščiau'} grindų.` });
    return ok();
  }
  if (d === 'tarpine') { s.tarp = true; info('Tarpinė uždėta ant smeigių, dangteliai nuimti.'); return ok(); }
  if (d === 'puodas') {
    if (s.smeiges !== SK.smeiges) { klaida('smeiges', { rodmuo: 'Puodo skylės nesutampa su smeigėmis: puodas neužsimauna.' }); return ok(); }
    s.puodas = true; s.sukta = 0; s.puodT = false; s.puodL = false; s.galas = beGalo();
    info('Puodas užmautas ant smeigių ir atvamzdžių, veržlės užsuktos ranka.'); return ok();
  }
  if (d === 'plokstele') { s.plokstele = kiek; s.galas = beGalo(); info('Plokštelė uždėta. Dabar nuleisk vandenį.'); return ok(); }
  return ne('Su šiuo daiktu čia nieko nepadarysi.');
}

function rankos(s, v, { info, klaida, ok, rodmuo, keista }) {
  const { t, kiek } = v;
  if (t === 'ventilis') {
    if (s.iv) { s.iv = false; s.isl = false; info('Linijos ventilis užsuktas. Vamzdyje dar likęs slėgis: išleisk jį pro čiaupą.'); }
    else { s.iv = true; s.isl = false; s.galas = beGalo(); info('Linijos ventilis atsuktas, vanduo tiekiamas.'); }
    return ok();
  }
  if (t === 'ciaupas') {
    if (s.iv) { info('Iš čiaupo bėga vanduo: linijos ventilis atsuktas.'); return ok(); }
    s.isl = true; info('Slėgis išleistas, likęs vanduo nubėgo į kibirą.'); return ok();
  }
  if (t === 'kojos') { s.kojos = kiek; s.stumta = false; keista(); info(s.zyma === 'juodos' && kiek === 0 ? 'Rėmo žyma sutampa su tavo linija – ties juodomis grindimis.' : kiek === SK.grindys ? `Rėmo žyma – gatavų grindų aukštyje, ${SK.grindys} cm virš juodų.` : `Kojos ištrauktos ${kiek} cm.`); return ok(); }
  if (t === 'smeigiuVieta') { s.smeiges = null; keista(); info('Smeigės išsuktos.'); return ok(); }
  if (t === 'remStum') { if (s.verz.g && s.verz.s) { s.stumta = true; info(s.tv.s === 'muras' ? 'Stumtelėjus rėmas nejuda.' : 'Stumtelėjus rėmas juda kartu su pertvara.'); } else info('Rėmas juda: varžtai dar nepriveržti arba ne visi įstatyti.'); return ok(); }
  if (t === 'grindysT' || t === 'sienaT') {
    const k = t === 'grindysT' ? 'g' : 's'; s.stumta = false;
    if (s.verz[k]) { s.verz[k] = false; info('Varžtai atlaisvinti.'); } else { s.tv[k] = k === 'g' ? false : null; info('Varžtai išsukti.'); }
    return ok();
  }
  if (t === 'atvadasT') { s.per = null; s.alk = null; s.lock = false; s.bandJ = false; keista(); info('Perėjimas su alkūne ištraukti.'); return ok(); }
  if (t === 'perejimas') { s.per.ist = kiek; keista(); info(kiek === 100 ? 'Perėjimas įstumtas į movą iki galo.' : `Perėjimas įstumtas ${kiek} %.`); return ok(); }
  if (t === 'alkuneT') { s.alk = kiek; keista(); info(kiek === 100 ? 'Alkūnė įstumta iki galo.' : `Alkūnė įstumta ${kiek} %.`); return ok(); }
  if (t === 'laikiklisA') { s.lock = true; info('Alkūnė užfiksuota rėmo laikiklyje.'); return ok(); }
  if (t === 'jungtisV') { s.vamzd = null; keista(); if (s.iv) klaida('neuzsukta', { rodmuo: 'Atjungta su slėgiu: vanduo trykšta iš vamzdžio.', efektas: 'potvynis', vieta: 'jungtisV' }); else if (!s.isl) klaida('neuzsukta', { rodmuo: 'Slėgis neišleistas: atjungiant iš vamzdžio trykšta likęs vanduo.', efektas: 'potvynis', vieta: 'jungtisV' }); else info('Vandens vamzdis atjungtas.'); return ok(); }
  if (t === 'nuleidVamzdis') { s.bandJ = false; info('Laikina bandymo jungtis nuimta.'); return ok(); }
  if (t === 'kampinis') { s.kamp = kiek; s.galas = beGalo(); info(kiek === 100 ? 'Bakelio ventilis atsuktas iki galo.' : kiek === 0 ? 'Bakelio ventilis užsuktas.' : 'Bakelio ventilis atsuktas tik iš dalies.'); return ok(); }
  if (t === 'siena') {
    if (s.plyteles) { s.plyteles = false; info('Plytelės nuimtos.'); } else { s.plokste = null; s.beDang = false; info('Gipso kartono plokštės nuimtos.'); }
    return ok();
  }
  if (t === 'atvamzdziai') { s.atv = kiek; s.galas = beGalo(); info(kiek === 'gerai' ? 'Atvamzdžiai nupjauti, tarpinės patikrintos ir pateptos.' : 'Atvamzdžiai įstumti.'); return ok(); }
  if (t === 'verzles') {
    if (s.iv && s.kamp > 0) klaida('suVandeniu', { rodmuo: 'Vanduo neužsuktas: bakelis pilnas, o nuleidimo vamzdis dabar atviras.' });
    s.puodas = false; s.sukta = 0; s.puodT = false; s.puodL = false; s.galas = beGalo(); info('Veržlės atsuktos, puodas nukeltas.'); return ok();
  }
  if (t === 'puodasT') {
    if (s.sukta < SK.verzMin) { klaida('laisvas', { rodmuo: 'Puodas pajuda: veržlės laisvos.' }); return ok(); }
    s.puodT = true; info('Puodas nejuda.'); return ok();
  }
  if (t === 'plokstele') { s.plokstele = null; s.galas = beGalo(); info('Mygtukų plokštelė nuimta.'); return ok(); }
  if (t === 'nuleidimas') {
    if (!pripildyta(s)) { info('Bakelis tuščias: patikrink, ar prijungtas vamzdis ir atsukti abu ventiliai.'); return ok(); }
    if (!s.puodas && !(s.bandJ && s.per && s.alk !== null)) { klaida('atvira', { rodmuo: 'Nuleistas vanduo bėga tiesiai ant grindų.', efektas: 'potvynis', vieta: 'nuleidVamzdis' }); return ok(); }
    if (s.puodas && s.plokstele && s.plokstele !== 'gerai') { klaida('strypeliai', { rodmuo: s.plokstele === 'ilgi' ? 'Vanduo po nuleidimo nesustoja: bėga į puodą.' : 'Mygtukas stringa ir nuleidžia ne iki galo.' }); return ok(); }
    if (s.kamp < 100) { klaida('pusiau', { rodmuo: 'Bakelis pildosi labai lėtai ir ilgai šnypščia.' }); return ok(); }
    if (s.per && s.per.kr !== 'zemyn') { klaida('nuolydis', { rodmuo: 'Nuleistas vanduo nenubėga iki galo: lieka stovėti vamzdyje prie alkūnės.' }); return ok(); }
    if (s.puodas) {
      if (s.atv !== 'gerai') { info('Nuleista. Po puodu kažkas blizga – patikrink servetėle.'); return ok(); }
      if (s.plokstele !== 'gerai') { info('Nuleista. Galutinį bandymą daryk su uždėta mygtukų plokštele.'); return ok(); }
      s.galas.nul = true; rodmuo('Bakelis', 'vanduo sustojo ties žyma', 'nuleidimas'); info('Nuleista: vanduo nubėgo, bakelis prisipildė ir nutilo.'); return ok();
    }
    s.band.nul++; rodmuo('Bakelis', 'vanduo sustojo ties žyma', 'bakelis');
    info(`Nuleista ${Math.min(s.band.nul, SK.nuleidimai)} iš ${SK.nuleidimai} kartų.`); return ok();
  }
  return { s, ivykiai: [{ tipas: 'negalima', tekstas: 'Su šiuo daiktu čia nieko nepadarysi.' }] };
}

const ATVERTI = 'Jei siena jau uždengta, pirma iš eilės: nuimk mygtukų plokštelę, užsuk vandenį, nukelk puodą, nuimk plyteles ir plokštes, atlaisvink rėmo varžtus.';
export const klaidos = {
  suVandeniu: { pav: 'Puodas nukeliamas neužsukus vandens', pasekme: 'Netyčia paspaudus mygtuką vanduo iš bakelio bėga tiesiai ant grindų.', kodel: 'Nukėlus puodą nuleidimo vamzdis lieka atviras, o bakelis vėl prisipildo.', taisyti: 'Prieš nukeldamas puodą užsuk linijos ventilį.' },
  neuzsukta: { pav: 'Dirbama su slėgiu', pasekme: 'Vanduo trykšta iš jungties, užliejama vonia ir sienos.', kodel: 'Kol vamzdis atviras, linijoje neturi būti slėgio.', taisyti: 'Užsuk linijos ventilį ir išleisk slėgį pro čiaupą.' },
  atvira: { pav: 'Vanduo leidžiamas, kai jam nėra kur nutekėti', pasekme: 'Nuleistas vanduo išsilieja ant grindų.', kodel: 'Iki puodo nuleidimo vamzdis atviras, o nuotekos turi būti sujungtos.', taisyti: 'Prieš bandymą prijunk nuotekas ir laikiną jungtį nuo bakelio į alkūnę.' },
  smeiges: { pav: 'Smeigės netinkamu atstumu', pasekme: 'Puodo negalima užmauti ant smeigių.', kodel: `Šio puodo skylių atstumas – ${SK.smeiges} mm.`, taisyti: 'Prieš uždarant sieną išmatuok puodą ir įsuk smeiges tuo atstumu.' },
  juodos: { pav: 'Rėmas nustatytas ne nuo gatavų grindų', pasekme: 'Puodas lieka per žemas, ištaisyti galima tik ardant sieną.', kodel: 'Visi aukščiai skaičiuojami nuo užbaigtų grindų, ne nuo juodų.', taisyti: `Perreguliuok kojas pagal gatavų grindų liniją (${SK.grindys} cm virš juodų). ${ATVERTI}` },
  aukstai: { pav: 'Rėmas pakeltas per aukštai', pasekme: 'Puodas lieka per aukštas, pėdos nepasiekia grindų.', kodel: 'Rėmo žyma turi sutapti su gatavų grindų linija.', taisyti: `Perreguliuok kojas pagal gatavų grindų liniją. ${ATVERTI}` },
  kreivas: { pav: 'Rėmas neišlygintas', pasekme: 'Puodas kreivas, tarpas prie sienos, įtempta keramika.', kodel: 'Kreivas rėmas reiškia kreivą puodą ir nesandarias jungtis.', taisyti: `Atlaisvink tvirtinimus ir išlygink pagal gulsčiuką. ${ATVERTI}` },
  gipsas: { pav: 'Rėmas pritvirtintas tik prie gipso kartono', kritine: true, pasekme: 'Puodas su žmogumi gali išlūžti iš sienos.', kodel: 'Visą svorį turi perimti grindys ir mūras, o ne gipso lakštas.', taisyti: 'Tvirtink prie laikančio pagrindo pagal instrukciją.' },
  grezta: { pav: 'Gręžta nepatikrinus, kas sienoje ar grindyse', kritine: true, pasekme: 'Pragręžtas laidas gali nutrenkti, pragręžtas vamzdis – užlieti.', kodel: 'Sienos viduje laidų ir vamzdžių nematyti.', taisyti: 'Sustok. Pirma ieškikliu patikrink gręžimo vietas; dėl laido kviesk elektriką, dėl vamzdžio užsuk vandenį.' },
  nenusklembta: { pav: 'Vamzdžio galas nenusklembtas', pasekme: 'Aštri briauna pasuka ar įpjauna žiedą ir mova praleidžia.', kodel: 'Po pjūklo lieka aštri briauna.', taisyti: 'Ištrauk, nusklembk aplinkui ir nuvalyk.' },
  netepta: { pav: 'Žiedai nepatepti', kritine: true, pasekme: 'Sausas žiedas pasisuka ir nuotekos teka sienos viduje.', kodel: 'Sausa guma neleidžia galui lygiai įslysti ir susiraukšlėja.', taisyti: 'Ištrauk, patikrink žiedus, patepk specialiu tepalu ir surink iki galo.' },
  neistumta: { pav: 'Nuotekų jungtis neįstumta iki galo', kritine: true, pasekme: 'Nuotekos teka sienos viduje.', kodel: 'Žiedas sandarina tik tada, kai galas įlindęs per visą movos gylį.', taisyti: 'Įstumk iki galo, tada patikrink bandydamas vandeniu.' },
  nuolydis: { pav: 'Jungtis be nuolydžio į stovą', pasekme: 'Nuotekos stovi vamzdyje, jis užsikemša ir dvokia.', kodel: 'Vanduo su nešmenimis teka tik žemyn.', taisyti: 'Ištrauk ir nutiesk su nuolydžiu į stovą.' },
  silpnai: { pav: 'Vandens jungtis per silpnai priveržta', pasekme: 'Laša sienos viduje.', kodel: 'Tarpinė sandarina tik prispausta pagal instrukciją.', taisyti: 'Atjunk ir priveržk pagal instrukciją, laikydamas ventilį antru raktu.' },
  jegaJ: { pav: 'Vandens jungtis perveržta', pasekme: 'Jungtis suskyla ir laša sienos viduje.', kodel: 'Per stipriai veržiant trūksta sriegis ar korpusas.', taisyti: 'Pažeistą jungtį keisk ir veržk saikingai, pagal instrukciją.' },
  pusiau: { pav: 'Ventilis paliktas pusiau užsuktas', pasekme: 'Bakelis pildosi labai lėtai.', kodel: 'Iki galo neatsuktas ventilis riboja vandens srautą.', taisyti: 'Atsuk bakelio ventilį iki galo.' },
  anga: { pav: 'Aptarnavimo anga per daug sumažinta', pasekme: 'Sugedus vožtuvui tenka daužyti plyteles.', kodel: 'Pro angą taisomi bakelio vožtuvai ir ventilis.', taisyti: 'Atkurk angą pagal instrukciją.' },
  dangteliai: { pav: 'Uždengta be apsauginių dangtelių', pasekme: 'Į bakelį ir nuotekas patenka dulkių ir skiedinio.', kodel: 'Apdailos darbai dulkėti: galai turi būti uždengti.', taisyti: 'Nuimk plokštes, išvalyk ir uždėk dangtelius.' },
  uzdengta: { pav: 'Siena uždaryta be sandarumo bandymo', kritine: true, pasekme: 'Lašėjimas pastebimas tik pabrinkus sienai ar kaimynams skambinant.', kodel: 'Uždarius sieną jungčių nebematyti.', taisyti: 'Nuimk apdailą, pripildyk bakelį, nuleisk ir apžiūrėk jungtis.' },
  beTarpines: { pav: 'Puodas priveržtas be tarpinės', kritine: true, pasekme: 'Keramika skyla, gali sužeisti.', kodel: 'Tarpinė saugo keramiką nuo plytelių ir slopina garsą.', taisyti: 'Nukelk puodą, įdėk tarpinę ir veržk tolygiai; suskilusį puodą keisk.' },
  perverzta: { pav: 'Puodo veržlės perveržtos', kritine: true, pasekme: 'Keramika skyla, gali sužeisti.', kodel: 'Keramika neatlaiko per didelės veržimo jėgos.', taisyti: 'Suskilusį puodą keisk, veržk tolygiai ir saikingai.' },
  laisvas: { pav: 'Puodo veržlės nepriveržtos', pasekme: 'Puodas juda ir laužia atvamzdžių jungtis.', kodel: 'Laisvas puodas nuolat juda, sandarikliai nusidėvi.', taisyti: 'Priveržk veržles tolygiai.' },
  atvamzdziai: { pav: 'Puodo jungtis su atvamzdžiais nesandari', pasekme: 'Po kiekvieno nuleidimo grindys po puodu šlapios.', kodel: 'Persisukusi ar sausa tarpinė praleidžia vandenį.', taisyti: 'Nukelk puodą, patikrink tarpines ir atvamzdžių ilgį.' },
  strypeliai: { pav: 'Netinkamai nustatyti plokštelės strypeliai', pasekme: 'Vožtuvas lieka praviras arba nuleidžia ne iki galo, vanduo eikvojamas.', kodel: 'Strypeliai turi judinti vožtuvą, bet ramybėje jo neliesti.', taisyti: 'Nuimk plokštelę ir nustatyk strypelius pagal instrukciją.' },
};

const V = (d, t, kiek) => ({ d, t, ...(kiek !== undefined && { kiek }) });
const rk = (t, kiek) => V('rankos', t, kiek);
// kad prieitum prie rėmo, reikia nuimti plokštelę, puodą (be slėgio), apdailą
const nukelti = (s) => (s.iv ? rk('ventilis') : rk('verzles', 'nukelti'));
const atverti = (s) => (s.plokstele ? rk('plokstele') : s.puodas ? nukelti(s) : s.plokste ? rk('siena') : null);
const atlaisvinti = (s) => (s.verz.g ? rk('grindysT') : s.verz.s ? rk('sienaT') : null);
const lygu = (s) => s.h === SK.lygisH && s.v === SK.lygisV;
const perGerai = (s) => !!s.per && s.per.kr === 'zemyn' && s.per.ist === 100;

export const zingsniai = [
  { id: 'instr', nr: [1], pav: 'Sutikrink instrukciją', zona: 'paruosimas', ka: 'Perskaityk rėmo instrukciją ir sutikrink modelį bei detales su pakuote.', kodel: 'Skirtingų modelių matmenys ir tvirtinimas skiriasi.', tikrinti: 'Modelio numeris ant rėmo pakuotės sutampa su instrukcijos.', atlikta: (s) => s.instr, kitas: () => V('instrukcija', 'deze') },
  { id: 'skyles', nr: [2], pav: 'Išmatuok puodo skyles', zona: 'paruosimas', ka: 'Rulete išmatuok atstumą tarp puodo tvirtinimo skylių centrų.', kodel: 'Netinkamo puodo negalima užmauti ant smeigių.', tikrinti: 'Išmatuotas atstumas tarp skylių centrų.', atlikta: (s) => s.matuota, kitas: (s) => (s.puodas ? nukelti(s) : V('rulete', 'skyles')) },
  { id: 'uzsukti', nr: [], pav: 'Užsuk vandenį ir išleisk slėgį', zona: 'vanduo', ka: 'Užsuk linijos ventilį, tada atsuk čiaupą virš kibiro ir leisk vandeniui nubėgti.', kodel: 'Kol jungsi vamzdį, linijoje neturi būti slėgio.', tikrinti: 'Iš čiaupo nieko nebėga.', atlikta: (s) => !!s.vamzd || (!s.iv && s.isl), kitas: (s) => (s.iv ? rk('ventilis') : rk('ciaupas')) },
  { id: 'zyma', nr: [3], pav: 'Pažymėk gatavų grindų lygį', zona: 'remas', ka: `Ant sienos pažymėk rėmo ašį ir gatavų grindų liniją – ${SK.grindys} cm virš juodų grindų (juodos grindys – plikas betonas, dar be išlyginamojo sluoksnio ir plytelių).`, kodel: 'Visi aukščiai skaičiuojami nuo užbaigtų grindų, ne nuo juodų.', tikrinti: 'Ant sienos yra aiški gatavų grindų žyma.', atlikta: (s) => s.zyma === 'gatavos', kitas: (s) => atverti(s) || V('rulete', 'zymaS', 'gatavos') },
  { id: 'ieskoti', nr: [], pav: 'Patikrink ieškikliu', zona: 'remas', ka: 'Prieš gręždamas patikrink ieškikliu laikiklių vietą sienoje ir pėdų vietą grindyse.', kodel: 'Grąžtas neturi pataikyti į laidą ar vamzdį.', tikrinti: 'Gręžimo taškuose ieškiklis tyli.', atlikta: (s) => s.iesk.s && s.iesk.g, kitas: (s) => atverti(s) || (!s.iesk.s ? V('ieskiklis', 'sienaT') : V('ieskiklis', 'grindysT')) },
  { id: 'remas', nr: [4], pav: 'Pastatyk rėmą', zona: 'remas', ka: 'Pastatyk rėmą ties pažymėta ašimi prie mūro sienos.', kodel: 'Nuo jo vietos priklauso, kur bus puodas.', tikrinti: 'Rėmo vidurys sutampa su ašimi.', atlikta: (s) => s.remas, kitas: () => V('remas', 'vieta') },
  { id: 'kojos', nr: [4], pav: 'Nustatyk aukštį', zona: 'apacia', ka: 'Ištrauk kojas tiek, kad rėmo žyma sutaptų su gatavų grindų linija.', kodel: 'Uždarius sieną aukščio pakeisti nebegalima. Įprastas suaugusiųjų puodo viršus – apie 0,40 m (prielaida – tikslinama).', tikrinti: 'Rėmo žyma sutampa su linija.', atlikta: (s) => s.kojos === SK.grindys, kitas: (s) => atverti(s) || atlaisvinti(s) || rk('kojos', SK.grindys) },
  { id: 'smeiges', nr: [2], pav: 'Įsuk puodo smeiges', zona: 'remas', ka: `Smeiges įsuk ${SK.smeiges} mm atstumu – tiek rodė puodo skylės.`, kodel: 'Jei smeigės neatitiks skylių, puodo neužmausi.', tikrinti: 'Smeigių atstumas sutampa su išmatuotu.', atlikta: (s) => s.smeiges === SK.smeiges, kitas: (s) => atverti(s) || (s.smeiges ? rk('smeigiuVieta') : V('smeiges', 'smeigiuVieta', SK.smeiges)) },
  { id: 'lygis', nr: [5], pav: 'Išlygink rėmą', zona: 'remas', ka: 'Gulsčiuku patikrink rėmą gulsčiai ir vertikaliai ir sureguliuok.', kodel: 'Kreivas rėmas – kreivas puodas ir nesandarios jungtys.', tikrinti: 'Abiem kryptimis burbuliukas viduryje.', atlikta: (s) => lygu(s), kitas: (s) => atverti(s) || atlaisvinti(s) || (s.h !== SK.lygisH ? V('gulsciukas', 'lygisH', SK.lygisH) : V('gulsciukas', 'lygisV', SK.lygisV)) },
  { id: 'grezti', nr: [5], pav: 'Išgręžk skyles', zona: 'apacia', ka: 'Gręžk patikrintuose taškuose: grindyse pėdoms ir sienoje laikikliams.', kodel: 'Rėmas tvirtinamas prie laikančio pagrindo.', tikrinti: 'Skylės tiksliai ties laikiklių skylėmis.', atlikta: (s) => s.gr.g && s.gr.s, kitas: (s) => atverti(s) || (!s.gr.g ? V('greztuvas', 'grindysT') : V('greztuvas', 'sienaT')) },
  { id: 'tvirtinti', nr: [5], pav: 'Pritvirtink ir pastumk', zona: 'remas', ka: 'Įstatyk varžtus su kaiščiais į grindis ir mūrą, priveržk, tada pastumk rėmą.', kodel: 'Grindys ir siena perima puodo ir žmogaus svorį.', tikrinti: 'Rėmas nejuda stumiant.', atlikta: (s) => s.tv.g && s.tv.s === 'muras' && s.verz.g && s.verz.s && s.stumta,
    dabar: (s) => (s.tv.g && s.tv.s === 'muras' && s.verz.g && s.verz.s && !s.stumta ? 'Varžtai priveržti: pastumk rėmą ranka.' : null),
    kitas: (s) => atverti(s) || (s.tv.s === 'gipsas' ? rk('sienaT') : !s.tv.g ? V('tvirtinimai', 'grindysT') : !s.tv.s ? V('tvirtinimai', 'sienaT', 'muras') : !s.verz.g ? V('raktas', 'grindysT') : !s.verz.s ? V('raktas', 'sienaT') : rk('remStum')) },
  { id: 'nusklembti', nr: [6], pav: 'Nusklembk vamzdžio galą', zona: 'apacia', ka: 'Perėjimas – trumpas vamzdis, jungiantis rėmo Ø90 alkūnę su stovo atvadu (stovo šaka). Peiliu nusklembk tą jo galą, kuris eis į atvado movą – praplatintą šakos galą su žiedu.', kodel: 'Aštri briauna nuplėšia ar pasuka sandarinimo žiedą.', tikrinti: 'Briauna nusklembta aplink visą apskritimą.', atlikta: (s) => s.nusk, kitas: (s) => atverti(s) || (s.per ? rk('atvadasT') : V('peilis', 'galasP')) },
  { id: 'tepti', nr: [6], pav: 'Patepk žiedus', zona: 'apacia', ka: 'Stovo atvado movos žiedą ir perėjimo žiedą patepk plonai.', kodel: 'Sausas žiedas pasisuka ir praleidžia nuotekas.', tikrinti: 'Ant žiedo matyti plonas blizgantis sluoksnis.', atlikta: (s) => s.tepta, kitas: (s) => atverti(s) || (s.per ? rk('atvadasT') : V('tepalas', 'atvadasT')) },
  { id: 'perejimas', nr: [6], pav: 'Nutiesk jungtį iki stovo', zona: 'apacia', ka: 'Perėjimą nutiesk su nuolydžiu į stovą ir įstumk į movą iki galo.', kodel: 'Po apdaila prie šios jungties prieiti sunku arba neįmanoma.', tikrinti: 'Vamzdis leidžiasi į stovą, movoje įlindęs iki galo.', atlikta: (s) => perGerai(s),
    kitas: (s) => atverti(s) || (s.per && s.per.kr !== 'zemyn' ? rk('atvadasT') : !s.per ? V('perejimas', 'atvadasT', 'zemyn') : rk('perejimas', 100)) },
  { id: 'alkune', nr: [6], pav: 'Prijunk alkūnę', zona: 'apacia', ka: 'Alkūnę įstumk į perėjimą iki galo ir užfiksuok rėmo laikiklyje.', kodel: 'Nejudanti alkūnė laiko puodo nuotekų jungtį.', tikrinti: 'Alkūnė laikiklyje, jungtys įstumtos iki galo.', atlikta: (s) => s.alk === 100 && s.lock, kitas: (s) => atverti(s) || (s.alk === null ? V('alkune', 'alkuneT', 100) : s.alk < 100 ? rk('alkuneT', 100) : rk('laikiklisA')) },
  { id: 'vanduo', nr: [7], pav: 'Prijunk vandenį', zona: 'bakelis', ka: 'Prie bakelio kampinio ventilio prijunk vamzdį, veržk pagal instrukciją.', kodel: 'Per stipriai užveržus suskyla jungtis, per silpnai – laša sienos viduje.', tikrinti: 'Ventilis pasiekiamas pro aptarnavimo angą.', atlikta: (s) => s.vamzd === 'instr', kitas: (s) => atverti(s) || (s.iv ? rk('ventilis') : !s.isl ? rk('ciaupas') : s.vamzd ? rk('jungtisV') : V('vamzdis', 'jungtisV', 'instr')) },
  { id: 'bandyti', nr: [8], pav: 'Sandarumo bandymas', zona: 'bakelis', ka: `Atsuk abu ventilius, uždėk laikiną jungtį, nuleisk bent ${SK.nuleidimai} kartus, palauk ir apžiūrėk tris jungtis servetėle.`, kodel: 'Tai paskutinė proga rasti nesandarumą be ardymo.', tikrinti: `Palaukus ${SK.laikas} min servetėlės sausos, vanduo bakelyje sustoja ties žyma. Stebėjimo laikas – prielaida – tikslinama.`, atlikta: (s) => isbandyta(s),
    dabar: (s) => (s.iv && s.kamp === 100 && s.bandJ && s.band.nul >= SK.nuleidimai && s.band.lauk ? 'Liko patikrinti servetėle: vandens įvadą, stovo movą ir alkūnę.' : null),
    kitas: (s) => atverti(s) || (!s.iv ? rk('ventilis') : s.kamp !== 100 ? rk('kampinis', 100) : !s.bandJ ? V('bandymoJ', 'nuleidVamzdis') : s.band.nul < SK.nuleidimai ? rk('nuleidimas') : !s.band.lauk ? V('laikrodis', 'bakelis') : !s.band.J ? V('servetele', 'jungtisV') : !s.band.M ? V('servetele', 'atvadasT') : V('servetele', 'alkuneT')) },
  { id: 'nuimti', nr: [9], pav: 'Nuimk bandymo jungtį', zona: 'apacia', ka: 'Laikiną jungtį nuimk – jos vietoje bus puodas.', kodel: 'Uždengtoje sienoje laikinų dalių nepaliekama.', tikrinti: 'Nuleidimo vamzdis ir alkūnė laisvi.', atlikta: (s) => !s.bandJ, kitas: (s) => atverti(s) || rk('nuleidVamzdis') },
  { id: 'dangteliai', nr: [9], pav: 'Uždėk apsauginius dangtelius', zona: 'remas', ka: 'Uždenk smeiges ir vamzdžių galus.', kodel: 'Dangteliai saugo nuo dulkių ir skiedinio.', tikrinti: 'Smeigės ir vamzdžiai uždengti.', atlikta: (s) => s.dang, kitas: (s) => atverti(s) || V('dangteliai', 'smeigiuVieta') },
  { id: 'dezute', nr: [9], pav: 'Įstatyk angos dėžutę', zona: 'bakelis', ka: 'Į bakelio angą įstatyk aptarnavimo angos dėžutę.', kodel: 'Pro angą vėliau taisomas bakelis.', tikrinti: 'Anga švari, dėžutė lygiai.', atlikta: (s) => s.dez, kitas: (s) => atverti(s) || V('dezute', 'anga') },
  { id: 'plokste', nr: [9], pav: 'Uždenk plokštėmis', zona: 'remas', ka: 'Uždėk du drėgmei atsparių gipso kartono plokščių sluoksnius ir palik visą angą.', kodel: 'Per angą taisomas bakelis, o drėgna patalpa reikalauja atsparių plokščių.', tikrinti: 'Pro angą matyti ventilis.', atlikta: (s) => s.plokste === 'dvi', kitas: (s) => (s.plokste ? atverti(s) : V('plokste', 'siena', 'dvi')) },
  { id: 'plyteles', nr: [9], pav: 'Priklijuok plyteles', zona: 'remas', ka: 'Ant plokščių ir grindų priklijuok plyteles; palauk, kol išdžius.', kodel: 'Puodas kabinamas tik ant baigtos apdailos.', tikrinti: 'Plytelės lygios, sandariklis išdžiūvęs.', atlikta: (s) => s.plyteles, kitas: (s) => (!s.plokste ? V('plokste', 'siena', 'dvi') : V('plyteles', 'siena')) },
  { id: 'atvamzdziai', nr: [10], pav: 'Paruošk puodo atvamzdžius', zona: 'wc', ka: 'Puodo atvamzdžiai – du trumpi vamzdžiai (vandens ir nuotekų) tarp rėmo ir puodo. Kiek nupjauti, nurodo instrukcija: matuok nuo plytelių, pjauk smulkiu pjūklu ir nuvalyk briaunas (prielaida – tikslinama). Tada patikrink tarpines ir patepk.', kodel: 'Sausa ar persisukusi tarpinė praleidžia vandenį po puodu.', tikrinti: 'Atvamzdžiai lygūs, tarpinės be įtrūkimų.', atlikta: (s) => s.atv === 'gerai', kitas: (s) => (s.plokstele ? rk('plokstele') : s.puodas ? nukelti(s) : rk('atvamzdziai', 'gerai')) },
  { id: 'tarpine', nr: [10], pav: 'Uždėk garso tarpinę', zona: 'wc', ka: 'Ant smeigių uždėk garsą izoliuojančią tarpinę.', kodel: 'Tarpinė saugo keramiką nuo skilimo ir slopina garsą.', tikrinti: 'Tarpinė guli lygiai tarp plytelių ir puodo.', atlikta: (s) => s.tarp, kitas: (s) => (s.puodas ? nukelti(s) : V('tarpine', 'smeigiuVieta')) },
  { id: 'kabinti', nr: [10], pav: 'Pakabink puodą', zona: 'wc', ka: 'Puodą kelk dviese, užmauk ant smeigių ir atvamzdžių.', kodel: 'Keramika sunki ir trapi.', tikrinti: 'Puodas priglunda prie tarpinės.', atlikta: (s) => s.puodas, kitas: () => V('puodas', 'smeigiuVieta') },
  { id: 'priverzti', nr: [10], pav: 'Priveržk ir patikrink', zona: 'wc', ka: 'Veržles tolygiai priveržk, pastumk puodą ir patikrink gulsčiuku.', kodel: 'Per silpnai – puodas juda, per stipriai – keramika skyla.', tikrinti: 'Puodas gulsčias, nejuda, veržlės neperveržtos.', atlikta: (s) => s.puodas && s.sukta >= SK.verzMin && s.sukta <= SK.verzMax && s.puodT && s.puodL,
    dabar: (s) => (s.puodas && s.sukta >= SK.verzMin && s.sukta <= SK.verzMax ? (!s.puodT ? 'Veržlės priveržtos: pastumk puodą ranka.' : !s.puodL ? 'Liko patikrinti gulsčiuku.' : null) : null),
    kitas: (s) => (s.sukta > SK.verzMax ? nukelti(s) : s.sukta < SK.verzMin ? V('raktas', 'verzles', 0.75) : !s.puodT ? rk('puodasT') : V('gulsciukas', 'puodasT')) },
  { id: 'ventilisB', nr: [11], pav: 'Atsuk bakelio ventilį', zona: 'bakelis', ka: 'Bakelio kampinis ventilis turi būti atsuktas iki galo.', kodel: 'Iš dalies atsuktas ventilis bakelį pildo labai lėtai.', tikrinti: 'Ventilis atsuktas iki galo.', atlikta: (s) => s.puodas && s.puodL && s.kamp === 100, kitas: (s) => (s.plokstele ? rk('plokstele') : s.plokste === 'maza' ? atverti(s) : rk('kampinis', 100)) },
  { id: 'plokstele', nr: [11], pav: 'Uždėk mygtukų plokštelę', zona: 'bakelis', ka: 'Uždėk mygtukų plokštelę ir nustatyk strypelius pagal instrukciją.', kodel: 'Netinkamai nustatyti strypeliai laiko vožtuvą atvirą.', tikrinti: 'Mygtukas spaudžiasi laisvai ir grįžta.', atlikta: (s) => s.plokstele === 'gerai', kitas: (s) => (s.plokstele ? rk('plokstele') : V('plokstele', 'anga', 'gerai')) },
  { id: 'galas', nr: [11], pav: 'Galutinis bandymas', zona: 'wc', ka: 'Atsuk vandenį, nuleisk ir sausa servetėle patikrink po puodu.', kodel: 'Po pakabinimo turi likti sausa, o vanduo – nebėgti.', tikrinti: 'Vanduo po nuleidimo į puodą nebėga, po puodu sausa.', atlikta: (s) => s.galas.nul && s.galas.sausa, dabar: (s) => (s.galas.nul && !s.galas.sausa ? 'Nuleista. Liko servetėle patikrinti po puodu.' : null), kitas: (s) => (!s.iv ? rk('ventilis') : !s.galas.nul ? rk('nuleidimas') : V('servetele', 'poPuodu')) },
];

// Žingsniai, kuriems reikia atviro rėmo: užuomina pirma pasako, kaip jį atverti
for (const z of zingsniai) if (['zyma', 'ieskoti', 'remas', 'kojos', 'smeiges', 'lygis', 'grezti', 'tvirtinti', 'nusklembti', 'tepti', 'perejimas', 'alkune', 'vanduo', 'bandyti', 'nuimti', 'dangteliai', 'dezute'].includes(z.id)) {
  const sava = z.dabar;
  z.dabar = (s) => (z.atlikta(s) ? null : s.plokste ? uzdengtas(s) : ['kojos', 'lygis'].includes(z.id) && prisukta(s) ? 'Rėmas priveržtas: pirma rankomis atlaisvink pėdų ir sienos laikiklių varžtus.' : sava?.(s) ?? null);
}

// Gedimai atrandami baigtoje vonioje: siena uždaryta, puodas pakabintas
// Plokštelės ir ventilio gedimuose puodas nejudinamas: pakanka pavykusio nuleidimo, po puodu tikrinti nėra ko
const beServeteles = zingsniai.map((z) => (z.id !== 'galas' ? z : { ...z, pav: 'Išbandyk nuleidimą', ka: 'Atsuk vandenį, uždėk plokštelę ir nuleisk.', kodel: 'Sutaisyta tik tada, kai nuleidimas veikia kaip turi.', tikrinti: 'Vanduo nuleidžiamas iki galo, bakelis prisipildo ir nutyla.', atlikta: (s) => s.galas.nul, dabar: null, kitas: (s) => (!s.iv ? rk('ventilis') : rk('nuleidimas')) }));
const g = (id, pozymis, priezastis, taisymas, kur, keisti, zg = zingsniai) => ({ id, pozymis, priezastis, taisymas, kur, zingsniai: zg, paruosti: (s) => { s.galas = beGalo(); keisti(s); return s; } });
export const gedimai = [
  g('bega', 'Vanduo nuolat bėga į puodą.', 'Mygtukų plokštelės strypeliai per ilgi ir laiko nuleidimo vožtuvą pravirą.', 'Nuimti plokštelę, nustatyti strypelius pagal instrukciją ir išbandyti.', 'bakelis', (s) => { s.plokstele = 'ilgi'; }, beServeteles),
  g('letai', 'Po nuleidimo bakelis pildosi labai lėtai ir ilgai šnypščia.', 'Bakelio kampinis ventilis paliktas pusiau užsuktas.', 'Nuimti plokštelę, pro angą atsukti ventilį iki galo, vėl uždėti ir išbandyti.', 'bakelis', (s) => { s.kamp = 50; }, beServeteles),
  g('slapia', 'Po nuleidimo šlapios grindys po puodu.', 'Puodo atvamzdžiai įstumti sausai, tarpinė persisukusi – jungtis nesandari.', 'Užsukti vandenį, nukelti puodą, pataisyti ir patepti tarpines, pakabinti iš naujo ir išbandyti.', 'wc', (s) => { s.atv = 'sausos'; }),
  g('juda', 'Atsisėdus puodas juda.', 'Atsilaisvino puodo veržlės.', 'Tolygiai priveržti veržles, pastumti, patikrinti gulsčiuku ir išbandyti.', 'wc', (s) => { s.sukta = 0.25; s.puodT = false; s.puodL = false; }),
  g('mygtukas', 'Mygtukas stringa ir nuleidžia ne iki galo.', 'Plokštelės strypeliai per trumpi ir nuleidimo vožtuvo nepasiekia iki galo.', 'Nuimti plokštelę, nustatyti strypelius pagal instrukciją ir išbandyti.', 'bakelis', (s) => { s.plokstele = 'trumpi'; }, beServeteles),
];
export default { kodas: 'S4', pradine, daiktai, taikiniai, zonos, zona, galimi, kodelNe, antri, parametras, atlikti, bukle, ispejimai, klaidos, zingsniai, gedimai };
