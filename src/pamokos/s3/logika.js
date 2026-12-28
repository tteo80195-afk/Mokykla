// S3 – nuotekos: nuolydis, trišakis, vėdinimas. Gryna logika. Vandens greitį skaičiuoja src/fizika/vanduo.js.
import * as W from '../../fizika/vanduo.js';
import * as PZ from './piesiniai.js';

export const SK = {
  ilgis: 2.0, aplink: 3.6, ilgisMax: 3.0, alkunesMax: 2, // nevėdinamo praustuvo atvado ribos (STR, III sistema)
  nuolMin: 1.8, nuolMax: 4.4, // cm metrui (STR, III sistema)
  uztvara: 75, // mm, mažiausia sifono užtvara šioms riboms
  kampas: 3, tarpMin: 5, tarpMax: 20, // pjūvio paklaida (°), atitraukimas movoje (mm) – prielaida
  kelti: 6, // cm – rekomenduojamas praustuvo galo pakėlimas 2,0 m atvade (3 cm metrui)
};
const kl = (o) => structuredClone(o), sk = (x, n = 1) => x.toFixed(n).replace('.', ',');
const beBandymo = () => ({ vanduo: false, wc: false, A: false, P: false });
export const pradine = () => ({
  iv: true, kib: false, trasa: null, dn: null, pj: null, nusk: false, tris: null, prav: null,
  ziur: false, ziedas: false, tepta: false, ivest: false, tarp: null,
  a1: null, a2: null, nuol: null, sif: null, wcd: null, vozt: null, band: beBandymo(), apd: null,
});

export const ilgis = (s) => (s.trasa === 'aplinkui' ? SK.aplink : SK.ilgis);
export const nuolydis = (s) => (s.nuol === null ? null : s.nuol / ilgis(s)); // cm metrui
export const greitis = (s) => W.nuotekuGreitis(s.dn || 50, nuolydis(s) || 0); // m/s, pusiau pilnas vamzdis
const nuolGeras = (s) => s.nuol !== null && nuolydis(s) >= SK.nuolMin && nuolydis(s) <= SK.nuolMax;
export const surinkta = (s) => s.ivest && !!s.prav && !!s.sif && s.sif !== 'tiesiai' && !!s.wcd; // be pravalos atvado pradžia atvira
export const isbandyta = (s) => s.band.vanduo && s.band.wc && s.band.A && s.band.P;
// ar kur nors laša: A – alkūnės mova, P – pravalos dangtelis
export const nuotekis = (s) => ({ A: s.ivest && (!s.ziedas || !s.nusk || !s.tepta || Math.abs(s.pj) > SK.kampas), P: s.prav === 'neuzsukta' });
const priezastisA = (s) => (!s.ziedas ? 'beZiedo' : !s.nusk ? 'nenusklembta' : !s.tepta ? 'netepta' : 'istrizai');

// Paslėptos klaidos
export function bukle(s) {
  const k = new Set();
  if (s.trasa === 'aplinkui') k.add('ilgaTrasa');
  if (s.dn === 32) k.add('mazas');
  if (s.ivest) {
    if (Math.abs(s.pj) > SK.kampas) k.add('istrizai');
    if (!s.nusk) k.add('nenusklembta');
    if (!s.ziedas) k.add('beZiedo');
    if (!s.tepta) k.add('netepta');
    if (s.tarp < SK.tarpMin) k.add('beTarpo');
    if (s.tarp > SK.tarpMax) k.add('istraukta');
  }
  if (s.tris === '45pries') k.add('priesSrove');
  if (s.prav === 'neuzsukta') k.add('dangtelis');
  if (s.a1 && s.a2 && !(s.a1 === 'tvirta' && s.a2 === 'slanki')) k.add('apkabos');
  if (s.nuol !== null) { const n = nuolydis(s); if (n < 0) k.add('atvirkscias'); else if (n < SK.nuolMin) k.add('mazasNuol'); else if (n > SK.nuolMax) k.add('didelisNuol'); }
  if (s.sif === 'tiesiai') k.add('beSifono'); if (s.sif === 50) k.add('seklus');
  if (s.wcd === 50) k.add('siaureja');
  if (s.vozt === 'gulscias') k.add('paguldytas'); if (s.vozt === 'kanalas') k.add('ventkanalas'); if (s.vozt === 'uzstriges') k.add('uzstriges');
  if (s.apd === 'aklina') k.add('nepasiekiama');
  return [...k];
}
export const ispejimai = [];

export const daiktai = [
  { id: 'rankos', pav: 'Rankos', apie: 'ventiliui, vamzdžiui, dangteliams' },
  { id: 'rulete', pav: 'Ruletė ir žymeklis', apie: 'trasai suplanuoti' },
  { id: 'pjuklas', pav: 'Smulkiadantis pjūklas', apie: 'su pjovimo dėžute' },
  { id: 'peilis', pav: 'Peilis nuožulai', apie: 'nusklembti ir nuvalyti' },
  { id: 'gulsciukas', pav: 'Gulsčiukas', apie: 'nuolydžiui' },
  { id: 'servetele', pav: 'Sausa servetėlė', apie: 'sandarumui tikrinti' },
  { id: 'kibiras', pav: 'Kibiras', apie: '', detale: true },
  { id: 'vamzdis', pav: 'PP nuotekų vamzdis', apie: '', detale: true },
  { id: 'trisakis', pav: 'Trišakis ir alkūnė', apie: '110/50', detale: true },
  { id: 'pravala', pav: 'Pravala', apie: 'su dangteliu', detale: true },
  { id: 'ziedas', pav: 'Sandarinimo žiedas', apie: '', detale: true },
  { id: 'tepalas', pav: 'Žiedų tepalas', apie: '', detale: true },
  { id: 'apkaba', pav: 'Vamzdžio apkaba', apie: '', detale: true },
  { id: 'sifonas', pav: 'Praustuvo sifonas', apie: '', detale: true },
  { id: 'voztuvas', pav: 'Oro įleidimo vožtuvas', apie: 'alsuoklis', detale: true },
  { id: 'apdaila', pav: 'Apdailos plokštė', apie: '', detale: true },
];
export const taikiniai = {
  ventilis: ['Vandens ventilis', 'praustuvas'], sifonas: ['Vieta po praustuvu', 'praustuvas'], pradzia: ['Atvado pradžia', 'praustuvas'], galasP: ['Praustuvo galo aukštis', 'praustuvas'], ciaupas: ['Praustuvo maišytuvas', 'praustuvas'],
  trasa: ['Trasa iki stovo', 'visas'], atvadas: ['Atvado vieta ant sienos', 'visas'], a2: ['Apkaba viduryje', 'visas'], siena: ['Siena su vamzdžiais', 'visas'],
  galas: ['Vamzdis ant grindų', 'galas'],
  stovas: ['Stovo prijungimo vieta', 'stovas'], movaA: ['Mova prie stovo', 'stovas'], a1: ['Apkaba prie movos', 'stovas'],
  wc: ['WC atvado vieta', 'wc'], nuleidimas: ['WC nuleidimo mygtukas', 'wc'],
  virsus: ['Stovo viršus', 'virsus'],
};
export const zonos = { praustuvas: 'Praustuvas', galas: 'Pjovimas', stovas: 'Stovas', wc: 'WC', virsus: 'Stovo viršus' };

export function galimi(s, d) {
  const t = [];
  if (s.apd) return d === 'rankos' ? ['siena', 'ventilis', 'ciaupas', 'nuleidimas'] : [];
  if (d === 'rankos') {
    t.push('ventilis', 'ciaupas', 'nuleidimas');
    if (s.ivest) t.push('galas'); else if (s.dn && s.pj !== null && s.tris) t.push('atvadas');
    if (s.tris) t.push('movaA');
    if (s.prav) t.push('pradzia'); if (s.a1) t.push('a1'); if (s.a2) t.push('a2'); if (s.vozt) t.push('virsus');
  }
  if (d === 'kibiras' && !s.kib) t.push('sifonas');
  if (d === 'rulete') t.push('trasa');
  if (d === 'vamzdis') { if (s.trasa && !s.ivest) t.push('atvadas'); t.push('wc'); }
  if (d === 'pjuklas' && s.dn && !s.ivest) t.push('galas');
  if (d === 'peilis' && s.dn && s.pj !== null && !s.ivest) t.push('galas');
  if (d === 'trisakis' && !s.ivest) t.push('stovas');
  if (d === 'pravala') t.push('pradzia');
  if ((d === 'ziedas' || d === 'tepalas') && s.tris && !s.ivest) t.push('movaA');
  if (d === 'apkaba' && s.ivest) { if (!s.a1) t.push('a1'); if (!s.a2) t.push('a2'); }
  if (d === 'gulsciukas' && s.ivest) t.push('galasP');
  if (d === 'sifonas') t.push('sifonas');
  if (d === 'voztuvas' && !s.vozt) t.push('virsus');
  if (d === 'servetele' && s.ivest) { t.push('movaA'); if (s.prav) t.push('pradzia'); }
  if (d === 'apdaila' && surinkta(s)) t.push('siena');
  return t;
}
export const antri = () => null;
// Kodėl daiktas dabar netinka: ko trūksta
export function kodelNe(s, d) {
  if (d === 'rankos') return null;
  if (s.apd) return 'Vamzdžiai uždengti. Pirma nuimk apdailos plokštę rankomis.';
  if (d === 'kibiras' && s.kib) return 'Kibiras jau padėtas.';
  if (d === 'pjuklas' || d === 'peilis') { if (!s.dn) return 'Pirma paimk atvado vamzdį.'; if (s.ivest) return 'Vamzdis įstatytas. Pirma ištrauk jį iš movos.'; if (d === 'peilis' && s.pj === null) return 'Pirma nupjauk vamzdį, tada sklembk.'; }
  if (d === 'trisakis' && s.ivest) return 'Trišakį keisti galima tik ištraukus vamzdį iš movos.';
  if (d === 'ziedas' || d === 'tepalas') { if (!s.tris) return 'Pirma stove įstatyk trišakį – žiedas dedamas į jo movą.'; if (s.ivest) return 'Movoje jau vamzdis. Pirma jį ištrauk.'; }
  if (d === 'apkaba') { if (!s.ivest) return 'Pirma įstumk vamzdį į movą – tada bus ką prisegti.'; if (s.a1 && s.a2) return 'Abi apkabos jau uždėtos. Norėdamas pakeisti, pirma nuimk jas rankomis.'; }
  if (d === 'gulsciukas' && !s.ivest) return 'Nuolydį matuok, kai vamzdis įstatytas.';
  if (d === 'servetele' && !s.ivest) return 'Tikrinti dar nėra ko: vamzdis neįstatytas.';
  if (d === 'voztuvas' && s.vozt) return 'Vožtuvas jau uždėtas. Norėdamas pakeisti, pirma nuimk jį rankomis.';
  if (d === 'apdaila' && !surinkta(s)) return 'Dar ne viskas sujungta: reikia vamzdžio movoje, pravalos, sifono ir WC atvado.';
  return null;
}

export function parametras(s, v) {
  const { d, t } = v;
  if (d === 'rulete') return { tipas: 'pasirinkimas', pav: 'Kur ves atvadas nuo praustuvo iki stovo?', variantai: [{ v: 'aplinkui', pav: 'Aplink spintelę ir nišą: 3,6 m, 4 alkūnės', apie: 'vamzdžio nematyti' }, { v: 'tiesi', pav: 'Tiesiai pasieniu: 2,0 m, 2 alkūnės', apie: 'vamzdis eina matomas, po apdaila' }] };
  if (d === 'vamzdis' && t === 'atvadas') return { tipas: 'pasirinkimas', pav: 'Koks vamzdis praustuvo atvadui?', variantai: [{ v: 32, pav: 'DN 32', apie: 'plonesnis, lengviau paslėpti' }, { v: 40, pav: 'DN 40', apie: '' }, { v: 50, pav: 'DN 50', apie: '' }] };
  if (d === 'vamzdis' && t === 'wc') return { tipas: 'pasirinkimas', pav: 'Koks vamzdis WC atvadui į stovą?', variantai: [{ v: 50, pav: 'DN 50', apie: 'toks pat kaip praustuvo' }, { v: 110, pav: 'DN 110', apie: '' }] };
  if (d === 'pjuklas') return { tipas: 'slankiklis', pav: 'Kaip vesti pjūklą', min: -20, max: 20, zingsnis: 2, pradzia: 14, vnt: '°', rodyti: (x) => (Math.abs(x) <= SK.kampas ? 'pjūvis statmenas' : 'pjūvis įstrižas'), piesinys: PZ.pjuvis, mygtukas: 'Pjauti' };
  if (d === 'trisakis') return { tipas: 'pasirinkimas', pav: 'Kaip įjungti atvadą į stovą?', variantai: [{ v: '87', pav: 'Trišakis 87° (stačias)', apie: 'trumpiausia' }, { v: '45pries', pav: '45° trišakis ir alkūnė, atšaka žemyn', apie: 'mova atgręžta į stovą' }, { v: '45', pav: '45° trišakis ir alkūnė, atšaka aukštyn', apie: 'srovė įteka pasrovui' }] };
  if (d === 'pravala') return { tipas: 'pasirinkimas', pav: 'Kaip uždėsi pravalos dangtelį?', variantai: [{ v: 'neuzsukta', pav: 'Tik įstatyti, neužsukti', apie: 'kad būtų lengva atidaryti' }, { v: 'uzsukta', pav: 'Užsukti su tarpine iki galo', apie: '' }] };
  if (d === 'rankos' && t === 'atvadas') return { tipas: 'slankiklis', gyvai: true, pav: 'Įstumk vamzdį iki galo, tada atitrauk', min: 0, max: 30, zingsnis: 5, pradzia: 0, vnt: 'mm', apie: 'Kiek atitrauksi vamzdį nuo movos dugno?', rodyti: (x) => (x === 0 ? 'vamzdis remiasi į movos dugną' : x <= SK.tarpMax ? 'yra vietos plėstis' : 'vamzdis movoje vos laikosi'), piesinys: PZ.mova, mygtukas: 'Palikti taip' };
  if (d === 'apkaba') return { tipas: 'pasirinkimas', pav: 'Kaip prisegti vamzdį šioje vietoje?', variantai: [{ v: 'tvirta', pav: 'Tvirtai suveržti', apie: 'vamzdis nejuda' }, { v: 'slanki', pav: 'Laisvai, kad galėtų slysti', apie: 'prilaiko, bet nespaudžia' }] };
  if (d === 'gulsciukas') return { tipas: 'slankiklis', gyvai: true, pav: s.nuol === null ? `Kiek pakelti praustuvo galą (${sk(ilgis(s))} m atvadas)` : `Pamatuok ir, jei reikia, pakeisk praustuvo galo aukštį (${sk(ilgis(s))} m atvadas)`, min: -4, max: 14, zingsnis: 1, pradzia: s.nuol ?? 0, vnt: 'cm', apie: 'Stovo galas lieka vietoje.', rodyti: (x) => `${sk(x / ilgis(s))} cm metrui`, piesinys: (x) => PZ.gulsciukas(x / ilgis(s)), mygtukas: 'Nustatyti apkabas' };
  if (d === 'sifonas') return { tipas: 'pasirinkimas', pav: 'Ką jungsi po praustuvu?', variantai: [{ v: 'tiesiai', pav: 'Lanksčią žarną tiesiai į vamzdį', apie: 'be sifono' }, { v: 50, pav: 'Plokščią sifoną, užtvara 50 mm', apie: 'užima mažiau vietos' }, { v: 75, pav: 'Buteliuko sifoną, užtvara 75 mm', apie: '' }] };
  if (d === 'voztuvas') return { tipas: 'pasirinkimas', pav: 'Kaip įrengsi stovo vėdinimą?', variantai: [{ v: 'gulscias', pav: 'Vožtuvą paguldyti ant šono', apie: 'žemiau, telpa po lubomis' }, { v: 'kanalas', pav: 'Stovą prijungti prie ventiliacijos angos', apie: 'oras vis tiek juda' }, { v: 'stacias', pav: 'Vožtuvą pastatyti vertikaliai, palikti groteles', apie: '' }] };
  if (d === 'apdaila') return { tipas: 'pasirinkimas', pav: 'Kuo uždengsi vamzdžius?', variantai: [{ v: 'aklina', pav: 'Vientisa plokštė', apie: 'viskas lieka po apdaila' }, { v: 'dureles', pav: 'Plokštė su revizijos durelėmis ties pravala', apie: '' }] };
  return null;
}

export function atlikti(sena, v) {
  const s = kl(sena), iv = [];
  const ne = (tekstas) => ({ s: sena, ivykiai: [{ tipas: 'negalima', tekstas }] });
  const info = (tekstas) => iv.push({ tipas: 'info', tekstas }), klaida = (id, kita = {}) => iv.push({ tipas: 'klaida', id, ...kita }), ok = () => ({ s, ivykiai: iv });
  const { d, t, kiek } = v;
  const keista = () => { s.band = beBandymo(); };
  const jungiama = () => { if (s.iv) klaida('neuzsukta', { rodmuo: 'Vanduo vis dar neužsuktas: kas nors gali atsukti maišytuvą.' }); keista(); };

  if (d === 'rankos') {
    if (t === 'ventilis') {
      if (s.iv) { s.iv = false; info('Vandens ventilis užsuktas: vandens nebegauna nei praustuvas, nei WC bakelis.'); return ok(); }
      s.iv = true; if (!surinkta(s)) { klaida('atvira', { efektas: 'potvynis', vieta: 'sifonas' }); return ok(); }
      info('Vanduo atsuktas.'); return ok();
    }
    if (t === 'ciaupas') {
      if (!s.iv) { info('Vanduo neteka: ventilis užsuktas.'); return ok(); }
      if (!surinkta(s)) { klaida('atvira', { efektas: 'potvynis', vieta: 'sifonas' }); return ok(); }
      s.band.vanduo = true;
      iv.push({ tipas: 'rodmuo', prietaisas: 'Vanduo atvade', tekstas: nuolydis(s) === null || nuolydis(s) <= 0 ? 'stovi' : `teka apie ${sk(greitis(s), 2)} m/s`, taskai: ['galasP'] });
      if (!s.a2) klaida('ilinkis', { rodmuo: 'Vamzdžio vidurys įlinko: jame lieka vandens kišenė.' });
      if (s.nuol !== null && nuolydis(s) < 0) klaida('atvirkscias', { rodmuo: 'Vanduo grįžta į praustuvą.' });
      else if (s.nuol !== null && nuolydis(s) < SK.nuolMin) klaida('mazasNuol', { rodmuo: 'Praustuvas tuštėja lėtai, vamzdyje lieka nuosėdų.' });
      if (nuotekis(s).A || nuotekis(s).P) info('Po viena mova ant grindų atsiranda lašų. Patikrink movas servetėle.'); else if (!iv.some((i) => i.tipas === 'klaida')) info('Vanduo nubėga. Dabar nuleisk WC ir apžiūrėk movas.');
      return ok();
    }
    if (t === 'nuleidimas') {
      if (!s.iv) { info('Bakelis tuščias: ventilis užsuktas.'); return ok(); }
      if (!s.wcd) { klaida('atvira', { efektas: 'potvynis', vieta: 'wc' }); return ok(); }
      if (!s.vozt) { klaida('beVedinimo', { rodmuo: 'Praustuvas gurguliuoja, sifonas išsiurbtas, į kambarį eina dujos.' }); return ok(); }
      if (s.vozt === 'uzstriges') { klaida('uzstriges', { rodmuo: 'Praustuvas gurguliuoja: vožtuvas neįleidžia oro.' }); return ok(); }
      s.band.wc = true; info('WC nuleista. Praustuvas negurguliuoja, sifone liko vandens.'); return ok();
    }
    if (t === 'galas' || (t === 'movaA' && s.ivest)) { if (s.a1 === 'tvirta') return ne('Vamzdį laiko suveržta apkaba prie movos. Pirma ją nuimk rankomis.'); s.ivest = false; s.tarp = null; keista(); if (s.iv) klaida('neuzsukta'); info('Vamzdis ištrauktas iš movos.'); return ok(); }
    if (t === 'atvadas') {
      jungiama(); s.ivest = true; s.tarp = kiek;
      if (!s.ziedas) klaida('beZiedo', { rodmuo: 'Vamzdis įlindo per lengvai: movoje nėra žiedo.' });
      else info(`Vamzdis įstumtas ir atitrauktas ${kiek} mm.`); return ok();
    }
    if (t === 'movaA') { s.ziur = true; info(s.ziedas ? 'Movoje žiedas vietoje, nepasisukęs.' : 'Movoje žiedo nėra: griovelis tuščias.'); return ok(); }
    if (t === 'pradzia') { s.prav = null; keista(); if (s.iv) klaida('neuzsukta', { rodmuo: 'Pravala atidaryta, o vanduo neužsuktas: atsukus maišytuvą viskas išbėgtų ant grindų.' }); info('Pravala nuimta.'); return ok(); }
    if (t === 'a1' || t === 'a2') { s[t] = null; keista(); info('Apkaba atlaisvinta ir nuimta.'); return ok(); }
    if (t === 'virsus') { s.vozt = null; keista(); info('Stovo viršus vėl atviras.'); return ok(); }
    if (t === 'siena') { s.apd = null; info('Apdailos plokštė nuimta.'); return ok(); }
  }
  if (d === 'kibiras') { s.kib = true; info('Kibiras po sifonu: likęs vanduo nubėgs į jį.'); return ok(); }
  if (d === 'rulete') { s.trasa = kiek; if (kiek === 'aplinkui') klaida('ilgaTrasa', { rodmuo: `${sk(SK.aplink)} m ir 4 alkūnės – daugiau nei leidžia nevėdinamas atvadas.` }); else info(`Trasa ${sk(SK.ilgis)} m, dvi alkūnės: telpa į ribas.`); iv.push({ tipas: 'rodmuo', prietaisas: 'Ruletė', tekstas: `${sk(ilgis(s))} m`, taskai: ['trasa'] }); return ok(); }
  if (d === 'vamzdis') {
    jungiama();
    if (t === 'wc') { s.wcd = kiek; info(`WC prijungtas DN ${kiek} vamzdžiu su nuolydžiu į stovą.`); return ok(); }
    if (s.dn === kiek && s.pj !== null) return ne(`Nupjautas DN ${kiek} vamzdis jau paruoštas. Įstumk jį į movą rankomis.`);
    const buvo = s.pj !== null; s.dn = kiek; s.pj = null; s.nusk = false; info(`${buvo ? 'Anksčiau nupjautas vamzdis atidėtas. ' : ''}Paimtas DN ${kiek} vamzdis. Jį reikia nupjauti iki reikiamo ilgio.`); return ok();
  }
  if (d === 'pjuklas') { s.pj = kiek; s.nusk = false; info(Math.abs(kiek) <= SK.kampas ? 'Vamzdis nupjautas statmenai, ant galo liko atplaišų.' : `Pjūvis įstrižas (${Math.abs(kiek)}°): viena galo pusė ilgesnė už kitą. Liko ir atplaišų.`); return ok(); }
  if (d === 'peilis') { s.nusk = true; info(Math.abs(s.pj) <= SK.kampas ? 'Briauna nusklembta aplinkui, atplaišos nuvalytos.' : 'Briauna nusklembta, bet pjūvis vis dar įstrižas – pjauk iš naujo.'); return ok(); }
  if (d === 'trisakis') { jungiama(); s.tris = kiek; s.ziur = false; s.ziedas = false; s.tepta = false; info(kiek === '45' ? 'Trišakis ir alkūnė stove: atšaka kyla nuo stovo aukštyn, srovė įtekės pasrovui.' : kiek === '87' ? 'Stačias trišakis stove. Virš grindų jis leidžiamas; 45° su alkūne įteka ramiau.' : 'Trišakis stove.'); return ok(); }
  if (d === 'pravala') { jungiama(); s.prav = kiek; info(kiek === 'uzsukta' ? 'Pravala atvado pradžioje, dangtelis užsuktas.' : 'Pravalos dangtelis įstatytas laisvai.'); return ok(); }
  if (d === 'ziedas') { s.ziedas = true; s.ziur = true; keista(); info('Žiedas įstatytas į griovelį, lygiai aplinkui.'); return ok(); }
  if (d === 'tepalas') { if (!s.ziedas) return ne('Movoje žiedo nėra – tepti nėra ko. Pirma įstatyk sandarinimo žiedą.'); s.tepta = true; keista(); info('Žiedas plonai pateptas.'); return ok(); }
  if (d === 'apkaba') { s[t] = kiek; keista(); info(kiek === 'tvirta' ? (t === 'a1' ? 'Apkaba suveržta.' : 'Apkaba suveržta: vamzdis čia nebegali pasislinkti.') : (t === 'a1' ? 'Apkaba prilaiko vamzdį, bet leidžia slysti: prie movos niekas nelaiko jo vietoje.' : 'Apkaba prilaiko vamzdį, bet leidžia slysti.')); return ok(); }
  if (d === 'gulsciukas') {
    if (kiek !== s.nuol) { s.nuol = kiek; keista(); } // M75: nepakeitus – tik matavimas
    const n = nuolydis(s);
    iv.push({ tipas: 'rodmuo', prietaisas: 'Gulsčiukas', tekstas: `${sk(n)} cm metrui`, taskai: ['galasP'] });
    if (n >= SK.nuolMin && n <= SK.nuolMax) info(`Nuolydis stovo link: ${sk(kiek, 0)} cm per ${sk(ilgis(s))} m.`); else info(n < 0 ? 'Burbuliukas rodo kritimą į praustuvo pusę.' : `Leidžiama ${sk(SK.nuolMin)}–${sk(SK.nuolMax)} cm metrui.`);
    return ok();
  }
  if (d === 'sifonas') { jungiama(); s.sif = kiek; if (kiek === 'tiesiai') klaida('beSifono', { rodmuo: 'Iš vamzdžio į kambarį laisvai eina nuotekų dujos.' }); else info(`Sifonas po praustuvu, užtvara ${kiek} mm.`); return ok(); }
  if (d === 'voztuvas') { s.vozt = kiek; keista(); if (kiek === 'kanalas') klaida('ventkanalas', { rodmuo: 'Iš ventiliacijos grotelių pasklinda nuotekų kvapas.' }); else info(kiek === 'stacias' ? 'Oro vožtuvas stovo viršuje, vertikaliai, prieinamas.' : 'Vožtuvas paguldytas ant šono.'); return ok(); }
  if (d === 'servetele') {
    const k = t === 'movaA' ? 'A' : 'P';
    if (nuotekis(s)[k]) { const id = k === 'A' ? priezastisA(s) : 'dangtelis'; klaida(id, { efektas: 'lasa', vieta: k, rodmuo: 'Servetėlė šlapia.' }); return ok(); }
    if (!s.band.vanduo) { info('Servetėlė sausa, bet vandens dar neleidai – tai nieko neįrodo.'); return ok(); }
    s.band[k] = true; info(k === 'A' ? 'Mova prie stovo sausa.' : 'Pravala sausa.'); return ok();
  }
  if (d === 'apdaila') { s.apd = kiek; if (!isbandyta(s)) { const truksta = [!s.band.vanduo && 'vandens iš maišytuvo', !s.band.wc && 'WC nuleidimo', !s.band.A && 'movos prie stovo patikros', !s.band.P && 'pravalos patikros'].filter(Boolean); klaida('uzdengta', { rodmuo: `Po paskutinio pakeitimo dar trūksta: ${truksta.join(', ')}. Bet koks pakeitimas bandymą anuliuoja.` }); return ok(); } info(kiek === 'dureles' ? 'Vamzdžiai uždengti, prie pravalos prieisi pro dureles.' : 'Vamzdžiai uždengti vientisa plokšte.'); return ok(); }
  return ne('Su šiuo daiktu čia nieko nepadarysi.');
}

export const klaidos = {
  neuzsukta: { pav: 'Dirbama neužsukus vandens', pasekme: 'Kas nors atsuka maišytuvą ir vanduo bėga tiesiai ant grindų.', kodel: 'Kol vamzdis atviras, į jį neturi patekti nė lašas.', taisyti: 'Pirma užsuk ventilį ir įspėk namiškius.' },
  atvira: { pav: 'Vanduo leidžiamas į nebaigtą vamzdyną', pasekme: 'Nuotekos išsilieja ant grindų ir sunkiasi į perdangą.', kodel: 'Vandenį leisti galima tik tada, kai sifonas, atvadas ir WC sujungti su stovu.', taisyti: 'Užsuk vandenį ir baik jungti.' },
  ilgaTrasa: { pav: 'Per ilgas atvadas su daug alkūnių', pasekme: 'Atvadas siurbia vandenį iš sifono ir kaupia nuosėdas.', kodel: `Nevėdinamam praustuvo atvadui – iki ${sk(SK.ilgisMax)} m ir ne daugiau kaip ${SK.alkunesMax} alkūnės.`, taisyti: 'Vesk trumpiausiu keliu su kuo mažiau posūkių.' },
  mazas: { pav: 'Per mažas skersmuo', pasekme: 'Vamzdis greitai užanka plaukais ir muilu.', kodel: 'Praustuvo atvadui imamas DN 40–50.', taisyti: 'Paimk DN 40 arba DN 50 vamzdį.' },
  istrizai: { pav: 'Vamzdis nupjautas įstrižai', pasekme: 'Viename šone galas nepasiekia žiedo gyliau, mova praleidžia.', kodel: 'Įstrižas galas žiedą spaudžia netolygiai.', taisyti: 'Pjauk statmenai, pjovimo dėžutėje.' },
  nenusklembta: { pav: 'Galas nenusklembtas', pasekme: 'Aštri briauna išstumia ar įpjauna žiedą, mova laša.', kodel: 'Po pjūklo lieka aštri briauna ir atplaišos.', taisyti: 'Ištrauk, nusklembk aplinkui ir nuvalyk.' },
  priesSrove: { pav: 'Trišakis atgręžtas prieš srovę', pasekme: 'Iš stovo krintantis vanduo patenka į atšaką.', kodel: 'Atšaka turi nusileisti į stovą srovės kryptimi.', taisyti: 'Apsuk trišakį: atšaka kyla nuo stovo aukštyn.' },
  dangtelis: { pav: 'Pravalos dangtelis neužsuktas', pasekme: 'Kai vamzdis užsipildo, per dangtelį bėga nuotekos ir eina kvapas.', kodel: 'Pravala turi būti sandari, kol jos neatidarai.', taisyti: 'Užsuk dangtelį su tarpine.' },
  beZiedo: { pav: 'Vamzdis įstatytas be sandarinimo žiedo', kritine: true, pasekme: 'Nuotekos teka į perdangą pas kaimynus, patalpoje dujų kvapas.', kodel: 'Movą sandarina tik guminis žiedas griovelyje.', taisyti: 'Ištrauk, įstatyk žiedą, patepk ir surink iš naujo.' },
  netepta: { pav: 'Žiedas nepateptas', pasekme: 'Vamzdis užsikabina ir pasuka žiedą iš griovelio – mova laša.', kodel: 'Sausa guma nepraleidžia galo, ji susiraukšlėja.', taisyti: 'Ištrauk, patikrink žiedą ir patepk specialiu tepalu.' },
  beTarpo: { pav: 'Vamzdis paliktas įremtas į movos dugną', pasekme: 'Nuo karšto vandens vamzdis ilgėja ir išstumia jungtį.', kodel: 'Plastikui reikia vietos plėstis.', taisyti: 'Įstumk iki galo ir atitrauk apie 10 mm.' },
  istraukta: { pav: 'Vamzdis atitrauktas per daug', pasekme: 'Susitraukęs vamzdis išslys iš žiedo.', kodel: 'Vamzdis turi likti giliai movoje.', taisyti: 'Atitrauk tik apie 10 mm.' },
  apkabos: { pav: 'Apkabos prisegtos netinkamai', pasekme: 'Vamzdis braška ir tempia movas arba nuslysta iš savo vietos.', kodel: 'Tvirta apkaba – prie movos, kitos – slankios.', taisyti: 'Prie movos suveržk, viduryje palik slankią.' },
  ilinkis: { pav: 'Be vidurinės atramos', pasekme: 'Vamzdis įlinksta, jame lieka vandens ir nuosėdų.', kodel: 'Ilgą vamzdį reikia prilaikyti ne tik galuose.', taisyti: 'Uždėk slankią apkabą viduryje.' },
  atvirkscias: { pav: 'Atvirkščias nuolydis', pasekme: 'Nuotekos stovi vamzdyje ir grįžta į praustuvą.', kodel: 'Vanduo teka tik žemyn – į stovo pusę.', taisyti: 'Pakelk praustuvo galą.' },
  mazasNuol: { pav: 'Per mažas nuolydis', pasekme: 'Kaupiasi riebalai ir plaukai, vamzdis užsikemša.', kodel: `Lėta srovė neplauna vamzdžio; reikia bent ${sk(SK.nuolMin)} cm metrui.`, taisyti: 'Pakelk praustuvo galą.' },
  didelisNuol: { pav: 'Per didelis nuolydis', pasekme: 'Vanduo nubėga greičiau už nešmenis ir išsiurbia sifoną.', kodel: `Nevėdinamam atvadui – iki ${sk(SK.nuolMax)} cm metrui.`, taisyti: 'Sumažink nuolydį.' },
  seklus: { pav: 'Sifono užtvara per sekli', pasekme: 'Sifonas greitai išdžiūsta ar išsiurbiamas, eina kvapas.', kodel: `Šios atvado ribos galioja su ne seklesne kaip ${SK.uztvara} mm užtvara.`, taisyti: 'Dėk sifoną su 75 mm užtvara arba vėdink atvadą.' },
  beSifono: { pav: 'Praustuvas be sifono', kritine: true, pasekme: 'Nuotekų dujos laisvai eina į kambarį – tai pavojinga sveikatai.', kodel: 'Vandens užtvara sifone sulaiko dujas.', taisyti: 'Įrenk sifoną.' },
  siaureja: { pav: 'WC atvadas susiaurintas', pasekme: 'WC nuolat kemšasi.', kodel: 'Vamzdis pasrovėje niekada nesiaurėja; WC reikia DN 110.', taisyti: 'Pakeisk į DN 110.' },
  paguldytas: { pav: 'Vožtuvas paguldytas', pasekme: 'Jis nebeužsidaro ir praleidžia kvapą.', kodel: 'Vožtuvo sklendė veikia tik stovėdama vertikaliai.', taisyti: 'Pastatyk vertikaliai ir palik groteles orui.' },
  ventkanalas: { pav: 'Nuotakynas prijungtas prie ventiliacijos', kritine: true, pasekme: 'Nuotekų dujos patenka į visus kambarius ir butus.', kodel: 'Ventiliacijos kanalai skirti tik patalpų orui.', taisyti: 'Atjunk ir dėk oro vožtuvą arba išvesk virš stogo.' },
  uzstriges: { pav: 'Oro vožtuvas neveikia', pasekme: 'Nuleidus WC gurguliuoja sifonai, į kambarį eina kvapas.', kodel: 'Užstrigusi sklendė neįleidžia oro, stove susidaro išretėjimas.', taisyti: 'Pakeisk vožtuvą nauju.' },
  beVedinimo: { pav: 'Stovas be vėdinimo', kritine: true, pasekme: 'Sifonai išsiurbiami ir į kambarį eina nuotekų dujos.', kodel: 'Krentantis vanduo sudaro išretėjimą, orui reikia kelio į stovą.', taisyti: 'Stovo viršuje įrenk oro vožtuvą arba išvesk stovą virš stogo.' },
  uzdengta: { pav: 'Uždengta neišbandžius', kritine: true, pasekme: 'Nuotėkį pastebėtum tik iš dėmės kaimyno lubose.', kodel: 'Už plokštės movų nebematyti.', taisyti: 'Nuimk plokštę, leisk vandenį ir apžiūrėk movas servetėle.' },
  nepasiekiama: { pav: 'Pravala po vientisa plokšte', pasekme: 'Užsikimšus teks ardyti apdailą.', kodel: 'Pravala naudinga tik tada, kai prie jos prieisi.', taisyti: 'Dėk plokštę su revizijos durelėmis ties pravala.' },
};

const V = (d, t, kiek) => ({ d, t, ...(kiek !== undefined && { kiek }) });
// prieš keičiant vamzdyną: nuimti apdailą, užsukti vandenį
const prep = (s, v) => (s.apd ? V('rankos', 'siena') : s.iv ? V('rankos', 'ventilis') : v);
const atvirai = (s, v) => (s.apd ? V('rankos', 'siena') : v);
const istraukti = (s) => prep(s, s.a1 === 'tvirta' ? V('rankos', 'a1') : V('rankos', 'galas'));
const geraPj = (s) => s.pj !== null && Math.abs(s.pj) <= SK.kampas;
const geraTarp = (s) => s.ivest && s.tarp >= SK.tarpMin && s.tarp <= SK.tarpMax;

export const zingsniai = [
  { id: 'uzsukti', nr: [1], pav: 'Užsuk vandenį ir pastatyk kibirą', zona: 'praustuvas', ka: 'Užsuk vandens ventilį (praustuvui ir WC) ir įspėk namiškius nenuleisti vandens. Po sifono vieta pastatyk kibirą.', kodel: 'Kol dirbi, niekas neturi leisti vandens į atvirą vamzdį.', tikrinti: 'Trišakis stove, atšaka atgręžta į praustuvo pusę; 45° atšaka kyla aukštyn.', atlikta: (s) => s.ivest || isbandyta(s) || (!s.iv && s.kib), kitas: (s) => atvirai(s, !s.kib ? V('kibiras', 'sifonas') : V('rankos', 'ventilis')) },
  { id: 'trasa', nr: [2], pav: 'Suplanuok trasą', zona: 'visas', ka: 'Rulete išmatuok trumpiausią kelią nuo praustuvo iki stovo.', kodel: 'Ilgas atvadas su daug alkūnių siurbia vandenį iš sifono ir kaupia nuosėdas.', tikrinti: `Ne ilgiau kaip ${sk(SK.ilgisMax)} m ir ne daugiau kaip ${SK.alkunesMax} alkūnės.`, atlikta: (s) => s.trasa === 'tiesi', kitas: (s) => atvirai(s, V('rulete', 'trasa', 'tiesi')) },
  { id: 'vamzdis', nr: [3], pav: 'Parink skersmenį', zona: 'visas', ka: 'Praustuvo atvadui paimk DN 40 arba DN 50 vamzdį.', kodel: 'Per plonas vamzdis kemšasi, o pasrovėje jis niekada neturi siaurėti.', tikrinti: 'Paimtas DN 40 arba DN 50 (plonesnis DN 32 netinka).', atlikta: (s) => s.dn === 40 || s.dn === 50, kitas: (s) => (s.ivest ? istraukti(s) : prep(s, V('vamzdis', 'atvadas', 50))) },
  { id: 'pjauti', nr: [5], pav: 'Nupjauk ir nusklembk', zona: 'galas', ka: 'Pjauk statmenai, tada peiliu nusklembk briauną aplinkui.', kodel: 'Aštri briauna nuplėšia ar išstumia sandarinimo žiedą.', tikrinti: 'Galas lygus, briauna nusklembta aplink visą apskritimą.', atlikta: (s) => geraPj(s) && s.nusk, kitas: (s) => (s.ivest ? istraukti(s) : atvirai(s, !geraPj(s) ? V('pjuklas', 'galas', 0) : V('peilis', 'galas'))) },
  { id: 'trisakis', nr: [7], pav: 'Įjunk atvadą į stovą', zona: 'stovas', ka: 'Stove įstatyk trišakį. Geriausia 45° su alkūne: atšaka kyla aukštyn, srovė įteka pasrovui.', kodel: 'Įtekėdama pasrovui srovė nesisuka ir neneša nuosėdų atgal. Virš grindų leidžiamas ir stačias trišakis.', tikrinti: 'Atšaka nukreipta pasrovui.', atlikta: (s) => s.tris === '45' || s.tris === '87', kitas: (s) => (s.ivest ? istraukti(s) : prep(s, V('trisakis', 'stovas', '45'))) },
  { id: 'pravala', nr: [8], pav: 'Įrenk pravalą', zona: 'praustuvas', ka: 'Atvado pradžioje įstatyk pravalą ir užsuk dangtelį su tarpine.', kodel: 'Užsikimšus nereikės ardyti sienos.', tikrinti: 'Dangtelį galima atsukti, bet šiaip jis sandarus.', atlikta: (s) => s.prav === 'uzsukta', kitas: (s) => prep(s, V('pravala', 'pradzia', 'uzsukta')) },
  { id: 'ziedas', nr: [6], pav: 'Patikrink ir patepk žiedą', zona: 'stovas', ka: 'Pažiūrėk į movą prie stovo: ar yra žiedas. Įstatyk ir patepk.', kodel: 'Be žiedo ar su pasisukusiu žiedu mova laša.', tikrinti: 'Žiedas griovelyje, lygus, plonai pateptas.', atlikta: (s) => s.ziur && s.ziedas && s.tepta, kitas: (s) => (s.ivest ? istraukti(s) : atvirai(s, !s.ziur ? V('rankos', 'movaA') : !s.ziedas ? V('ziedas', 'movaA') : V('tepalas', 'movaA'))) },
  { id: 'istumti', nr: [6], pav: 'Įstumk ir atitrauk 10 mm', zona: 'visas', ka: 'Vamzdį įstumk į movą iki galo, tada atitrauk apie 10 mm.', kodel: 'Tarpelis leidžia vamzdžiui plėstis nuo karšto vandens.', tikrinti: 'Mėlyna žyma ant vamzdžio atitolusi nuo movos apie 10 mm.', atlikta: (s) => geraTarp(s), kitas: (s) => (s.ivest ? istraukti(s) : prep(s, V('rankos', 'atvadas', 10))) },
  { id: 'apkabos', nr: [10], pav: 'Pritvirtink apkabomis', zona: 'visas', ka: 'Prie movos – tvirta apkaba, viduryje – slanki.', kodel: 'Be atramų vamzdis išlinksta ir susidaro vandens kišenė.', tikrinti: 'Vamzdis nelinksta, bet gali ilgėti.', atlikta: (s) => s.a1 === 'tvirta' && s.a2 === 'slanki', kitas: (s) => { const k = s.a1 === 'tvirta' ? 'a2' : 'a1', gera = k === 'a1' ? 'tvirta' : 'slanki'; return atvirai(s, s[k] ? V('rankos', k) : V('apkaba', k, gera)); } },
  { id: 'nuolydis', nr: [4], pav: 'Nustatyk nuolydį', zona: 'praustuvas', ka: `Praustuvo galą pakelk ${SK.kelti} cm (3 cm metrui) ir patikrink gulsčiuku.`, kodel: 'Per mažas nuolydis palieka nuosėdas, per didelis – vanduo nubėga, o kietos dalys lieka.', tikrinti: `${sk(SK.nuolMin)}–${sk(SK.nuolMax)} cm metrui stovo link.`, atlikta: (s) => nuolGeras(s), kitas: (s) => atvirai(s, V('gulsciukas', 'galasP', Math.round(3 * ilgis(s)))) },
  { id: 'sifonas', nr: [3], pav: 'Prijunk sifoną', zona: 'praustuvas', ka: 'Po praustuvu prijunk sifoną su 75 mm vandens užtvara.', kodel: 'Užtvara sulaiko nuotekų dujas.', tikrinti: 'Sifone po naudojimo lieka vandens.', atlikta: (s) => s.sif === 75, kitas: (s) => prep(s, V('sifonas', 'sifonas', 75)) },
  { id: 'wc', nr: [3], pav: 'Prijunk WC', zona: 'wc', ka: 'WC prijunk DN 110 vamzdžiu su nuolydžiu į stovą.', kodel: 'Mažesnis vamzdis po WC kemšasi.', tikrinti: 'Skersmuo nuo WC iki stovo nemažėja.', atlikta: (s) => s.wcd === 110, kitas: (s) => prep(s, V('vamzdis', 'wc', 110)) },
  { id: 'vedinimas', nr: [9], pav: 'Įrenk oro vožtuvą', zona: 'virsus', ka: 'Šio stovo nėra kur išvesti virš stogo (kitas stovas vėdinamas), todėl viršuje vertikaliai įstatyk oro vožtuvą.', kodel: 'Krentantis vanduo sudaro išretėjimą ir ištraukia vandenį iš sifonų.', tikrinti: 'Vožtuvas vertikalus, prieinamas, aukščiau prijungimų.', atlikta: (s) => s.vozt === 'stacias', kitas: (s) => atvirai(s, s.vozt ? V('rankos', 'virsus') : V('voztuvas', 'virsus', 'stacias')) },
  { id: 'bandyti', nr: [11], pav: 'Sandarumo bandymas vandeniu', zona: 'praustuvas', ka: 'Atsuk vandenį, leisk praustuvo vandenį, nuleisk WC ir sausa servetėle apžiūrėk movą ir pravalą.', kodel: 'Didelis srautas parodo nesandarias movas ir sifonų išsiurbimą.', tikrinti: 'Servetėlės sausos, sifone liko vandens, negirdėti gurguliavimo.', atlikta: (s) => isbandyta(s), kitas: (s) => atvirai(s, !s.iv ? V('rankos', 'ventilis') : !s.band.vanduo ? V('rankos', 'ciaupas') : !s.band.wc ? V('rankos', 'nuleidimas') : !s.band.A ? V('servetele', 'movaA') : V('servetele', 'pradzia')) },
  { id: 'uzdengti', nr: [11], pav: 'Uždenk, bet palik prieigą', zona: 'visas', ka: 'Uždenk plokšte su revizijos durelėmis ties pravala.', kodel: 'Prireikus išvalyti nereikės laužyti sienos.', tikrinti: 'Durelės atsidaro, pro jas matyti pravala.', atlikta: (s) => s.apd === 'dureles', kitas: (s) => (s.apd ? V('rankos', 'siena') : V('apdaila', 'siena', 'dureles')) },
];

const g = (id, pozymis, priezastis, taisymas, kur, keisti) => ({ id, pozymis, priezastis, taisymas, kur, zingsniai, paruosti: (s) => { s.band = beBandymo(); s.apd = null; s.iv = true; keisti(s); return s; } });
export const gedimai = [
  g('gurguliuoja', 'Nuleidus WC gurguliuoja praustuvas.', 'Oro vožtuvas užstrigęs ir neįleidžia oro.', 'Pakeisti vožtuvą ir išbandyti iš naujo.', 'virsus', (s) => { s.vozt = 'uzstriges'; }),
  g('letai', 'Vanduo iš praustuvo nuteka lėtai.', 'Per mažas nuolydis: vamzdyje kaupiasi nuosėdos.', 'Praustuvo galą pakelti iki tinkamo nuolydžio ir išbandyti.', 'praustuvas', (s) => { s.nuol = 1; }),
  g('slapia', 'Šlapia po mova prie stovo.', 'Vamzdžio galas nenusklembtas ir pažeidė žiedą.', 'Ištraukti vamzdį, nusklembti, įstatyti naują žiedą, patepti, surinkti.', 'stovas', (s) => { s.nusk = false; }),
  g('kvapas', 'Vonioje jaučiamas nuotekų kvapas, nors niekas nelaša.', 'Po praustuvu plokščias sifonas su sekliąja užtvara išdžiūsta.', 'Pakeisti į sifoną su 75 mm užtvara ir išbandyti.', 'praustuvas', (s) => { s.sif = 50; }),
  g('dangtelis', 'Laša ties atvado pradžia.', 'Pravalos dangtelis neužsuktas.', 'Užsukti dangtelį su tarpine ir išbandyti.', 'praustuvas', (s) => { s.prav = 'neuzsukta'; }),
];
export default { kodas: 'S3', pradine, daiktai, taikiniai, zonos, galimi, kodelNe, antri, parametras, atlikti, bukle, ispejimai, klaidos, zingsniai, gedimai };
