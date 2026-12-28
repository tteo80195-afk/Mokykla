// L1 – plastikinio lango montavimas mokomajame stende. Gryna logika; tarpus ir tvirtinimo taškus skaičiuoja src/fizika/langas.js.
import * as F from '../../fizika/langas.js';

const kl = (o) => structuredClone(o), sk = (x, n = 1) => String(Math.round(x * 10 ** n) / 10 ** n).replace('.', ',').replace('-', '−');
// Mokomosios angos matavimai (mm) ir ribos iš L1.json
export const SK = { W: [1320, 1296, 1306], H: [1412, 1396, 1404], istr: [1912, 1908], tarpMin: 10, tarpMax: 30, mPerM: 1.5, visas: 3, kampas: 180, kampMin: 150, kampMax: 200, zingsnis: 700, gylis: 30, palMin: 5, palMax: 10, palGylis: 200 };
const matmuo = (s, m) => (s.matas === 'viena' ? m[0] : Math.min(...m));
export const langas = (s) => (s.uzs === null ? null : { w: matmuo(s, SK.W) - 2 * s.uzs, h: matmuo(s, SK.H) - 2 * s.uzs });
export const tikrasTarpas = (s) => (s.uzs === null ? null : F.tarpas(SK.W, langas(s).w));
const tarpasGeras = (s) => tikrasTarpas(s) >= SK.tarpMin && tikrasTarpas(s) <= SK.tarpMax;
export const lygu = (s) => Math.abs(s.kr) <= SK.mPerM && F.nuokrypis(s.kr, (langas(s) || { h: 1366 }).h) <= SK.visas;
export const sraigtai = (s, ilgis) => (s.sraig === 'schema' ? F.taskai(ilgis, SK.kampas, SK.zingsnis) : F.taskai(ilgis, SK.kampas, Infinity));

export const pradine = () => ({
  leid: null, zona: false, aps: false, matas: null, uzs: null, byra: true, dulkes: true, varc: 'ant', jv: null, jl: null, plev: true,
  kal: false, rem: false, pl: false, kr: 5, ieskota: false, sraig: null, verz: 0, var1: false, dreg: false, put: null, suire: false, kieta: false, nup: false, uzV: false, uzL: false,
  palL: null, palV: false, reg: false, lap: false, var2: false, vand: false, metai: false, z: {},
});
const juostosGeros = (s) => s.jv === 'remV' && s.jl === 'remL';
export function bukle(s) {
  const k = new Set();
  if (s.rem && s.leid !== 'rastu') k.add('beLeidimo'); if (s.uzs !== null && s.matas !== 'trys') k.add('vienasMatas'); if (s.uzs !== null && !tarpasGeras(s)) k.add('beTarpo'); if (s.rem && (s.dulkes || s.byra)) k.add('neparuosta');
  if (s.sraig && !s.kal) k.add('beKaladeliu'); if (s.sraig && !lygu(s)) k.add('kreivas'); if (s.put && s.pl) k.add('pleistaiPalikti'); if (s.put && !s.sraig) k.add('vienPutos'); if (s.sraig === 'keturi' && s.verz) k.add('mazaiTvirtinimu'); if (s.verz > 1) k.add('perverzta');
  if (s.put === 'perdaug') k.add('perdaugPutu'); if (s.rem && !juostosGeros(s)) k.add('juostos'); if (s.palV && !s.uzV) k.add('juostos'); if (s.palL !== null && !s.uzL) k.add('putosSauleje'); if (s.palL !== null && s.palL < SK.palMin) k.add('palange');
  return [...k];
}
export const ispejimai = [];

export const daiktai = [
  { id: 'rankos', pav: 'Rankos', apie: 'imti, kelti, varstyti' },
  { id: 'rulete', pav: 'Ruletė', apie: '' },
  { id: 'piestukas', pav: 'Pieštukas', apie: 'užsakymo lapui' },
  { id: 'tvora', pav: 'Aptvėrimo juosta', apie: 'zonai po langu' },
  { id: 'sepetys', pav: 'Šepetys', apie: 'angai nuvalyti' },
  { id: 'gulsciukas', pav: 'Gulsčiukas', apie: 'rėmui ir palangei' },
  { id: 'ieskiklis', pav: 'Laidų ir vamzdžių ieškiklis', apie: '' },
  { id: 'graztuvas', pav: 'Perforatorius', apie: 'skylėms sienoje' },
  { id: 'suktuvas', pav: 'Suktuvas', apie: 'rėminiams sraigtams' },
  { id: 'purkstuvas', pav: 'Vandens purkštuvas', apie: 'siūlei sudrėkinti' },
  { id: 'peilis', pav: 'Peilis', apie: 'sukietėjusioms putoms' },
  { id: 'raktas', pav: 'Šešiakampis raktas', apie: 'lango furnitūrai' },
  { id: 'lapelis', pav: 'Popieriaus lapelis', apie: 'tarpinei patikrinti' },
  { id: 'vanduo', pav: 'Ąsotis vandens', apie: 'palangei išbandyti' },
  { id: 'misinys', pav: 'Remontinis mišinys', apie: 'byrančiam kampui', detale: true },
  { id: 'juostaV', pav: 'Vidinė juosta (garams nelaidi)', apie: 'Sd ne mažiau 2 m', detale: true },
  { id: 'juostaL', pav: 'Išorinė juosta (garams laidi)', apie: 'Sd ne daugiau 2 m', detale: true },
  { id: 'kaladeles', pav: 'Atraminės kaladėlės', apie: 'lieka po rėmu', detale: true },
  { id: 'pleistai', pav: 'Pleištai', apie: 'išlyginimui, vėliau išimami', detale: true },
  { id: 'putos', pav: 'Montažinės putos', apie: 'su pistoletu', detale: true },
  { id: 'palangeL', pav: 'Lauko palangė', apie: '', detale: true },
  { id: 'palangeV', pav: 'Vidaus palangė', apie: '', detale: true },
];
export const taikiniai = {
  sutik: ['Bendrijos raštas', 'lapas'], lapas: ['Užsakymo lapas', 'lapas'], laikr: ['Laikrodis: palaukti', 'lapas'], kalend: ['Kalendorius: po metų', 'lapas'],
  apsaug: ['Akiniai, pirštinės, respiratorius', 'ozys'], vyriai: ['Varčios vyriai', 'ozys'], remV: ['Rėmo kraštas kambario pusėje', 'ozys'], remL: ['Rėmo kraštas lauko pusėje', 'ozys'], nesti: ['Lango rėmas', 'ozys'],
  anga: ['Lango anga', 'anga'], kampas: ['Byrantis angos kampas', 'anga'], apacia: ['Angos apačia', 'anga'], sonai: ['Tarpas šonuose', 'anga'], sonas: ['Rėmo šonas', 'anga'], sienaI: ['Siena aplink angą', 'anga'], taskai: ['Tvirtinimo taškai', 'anga'], sraigtai: ['Rėminiai sraigtai', 'anga'], atsukti: ['Atsukti sraigtus', 'anga'], pleist: ['Pleištai šonuose', 'anga'], remas: ['Išimti rėmą', 'anga'], uzkab: ['Vyriai rėme', 'anga'], varcia: ['Lango rankena', 'anga'], furn: ['Varčios kraštas (furnitūra)', 'anga'], tarpine: ['Tarpinė tarp varčios ir rėmo', 'anga'], plevele: ['Melsva apsauginė plėvelė', 'anga'], palV: ['Vidaus palangė', 'anga'],
  siule: ['Montažinė siūlė', 'siule'], isimti: ['Taisymui: išpjauti visas putas', 'siule'], siuleV: ['Vidinės juostos kraštas', 'siule'],
  lauke: ['Zona po langu', 'lauk'], siuleL: ['Išorinės juostos kraštas', 'lauk'], palL: ['Lauko palangė', 'lauk'], pilti: ['Lauko palangės vidurys', 'lauk'],
};
export const zonos = { lapas: 'Lapai', ozys: 'Langas ant ožių', anga: 'Anga', siule: 'Siūlė', lauk: 'Lauko pusė' };

export function galimi(s, d) {
  const t = [], a = (c, x) => { if (c) t.push(x); };
  if (d === 'rankos') {
    a(s.leid !== 'rastu', 'sutik'); a(!s.aps, 'apsaug'); a(s.varc === 'ant' && !s.rem && s.uzs !== null, 'vyriai'); a(!s.rem && s.uzs !== null, 'nesti'); a(s.rem && !s.sraig && !s.put, 'remas'); a(s.pl && !s.put, 'pleist'); a(s.varc === 'nuimta' && s.rem, 'uzkab'); a(s.varc === 'uzk', 'varcia');
    a(s.put && !s.kieta, 'laikr'); a(s.nup && !s.uzV && !s.palV, 'siuleV'); a(s.nup && !s.uzL && !s.suire && s.palL === null, 'siuleL'); a(s.palV, 'palV'); a(s.palL !== null, 'palL'); a(s.plev && s.rem, 'plevele'); a(s.palL !== null && s.palV, 'kalend');
  }
  if (d === 'rulete') { a(!s.rem && s.matas !== 'trys', 'anga'); a(s.sraig, 'taskai'); } if (d === 'piestukas') a(s.matas && !s.rem, 'lapas'); if (d === 'tvora') a(!s.zona, 'lauke'); if (d === 'misinys') a(s.byra && !s.rem, 'kampas'); if (d === 'sepetys') a(s.dulkes && !s.rem, 'anga');
  if (d === 'juostaV' && !s.rem && s.uzs !== null) { a(s.jv !== 'remV', 'remV'); a(s.jv !== 'remL' && s.jl !== 'remL', 'remL'); } if (d === 'juostaL' && !s.rem && s.uzs !== null) { a(s.jl !== 'remL', 'remL'); a(s.jl !== 'remV' && s.jv !== 'remV', 'remV'); }
  if (d === 'kaladeles') a(!s.kal && !s.put && !s.sraig, 'apacia'); if (d === 'pleistai') a(s.rem && !s.pl && !s.sraig && !s.put, 'sonai'); if (d === 'gulsciukas') { a(s.rem && (s.pl || s.sraig), 'sonas'); a(s.palL !== null, 'palL'); }
  if (d === 'ieskiklis') a(!s.ieskota, 'sienaI'); if (d === 'graztuvas') a(s.rem && s.sraig !== 'schema' && !s.put && (s.pl || s.sraig), 'taskai'); if (d === 'suktuvas') { a(s.sraig && !s.verz && !s.put, 'sraigtai'); a(s.sraig && !s.put, 'atsukti'); }
  if (d === 'purkstuvas') a(s.rem && !s.put && !s.dreg, 'siule'); if (d === 'putos') a(s.rem && !s.put, 'siule'); if (d === 'peilis') { a(s.kieta && !s.nup, 'siule'); a(s.kieta && !s.palV && s.palL === null, 'isimti'); }
  if (d === 'palangeL') a(s.nup && s.palL === null, 'palL'); if (d === 'palangeV') a(s.nup && !s.palV, 'palV'); if (d === 'raktas') a(s.varc === 'uzk' && !s.reg, 'furn'); if (d === 'lapelis') a(s.varc === 'uzk' && !s.lap, 'tarpine'); if (d === 'vanduo') a(s.palL !== null && !s.vand, 'pilti');
  return t;
}
export function kodelNe(s, d) {
  if (galimi(s, d).length) return null;
  const stovi = 'Rėmas jau angoje.', putos = 'Siūlė jau užpildyta putomis.';
  return { rankos: 'Rankomis dabar nėra ką daryti: imk įrankį ar medžiagą.', rulete: 'Anga jau išmatuota.', piestukas: !s.matas ? 'Pirma rulete išmatuok angą.' : 'Langas jau pagamintas ir stovi angoje.', tvora: 'Zona po langu jau aptverta.', misinys: s.rem ? stovi : 'Kampas jau sutvarkytas.', sepetys: s.rem ? stovi : 'Anga jau švari.',
    juostaV: s.uzs === null ? 'Langas dar neužsakytas.' : s.rem ? 'Rėmas jau angoje: iš nugaros juostos nebepriklijuosi.' : 'Vidinė juosta jau priklijuota.', juostaL: s.uzs === null ? 'Langas dar neužsakytas.' : s.rem ? 'Rėmas jau angoje: iš nugaros juostos nebepriklijuosi.' : 'Išorinė juosta jau priklijuota.',
    kaladeles: s.kal ? 'Kaladėlės jau padėtos.' : 'Rėmas jau pritvirtintas. Kad pakištum kaladėles, pirma atsuk sraigtus.', pleistai: !s.rem ? 'Pleištai dedami, kai rėmas stovi angoje.' : s.pl ? 'Pleištai jau įstatyti.' : 'Rėmą jau laiko sraigtai, pleištų nebereikia.', gulsciukas: !s.rem ? 'Rėmo angoje dar nėra.' : 'Rėmas stovi laisvai. Pirma įstatyk pleištus, tada lygink.',
    ieskiklis: 'Siena jau patikrinta.', graztuvas: !s.rem ? 'Rėmo angoje dar nėra.' : s.put ? putos : s.sraig ? 'Skylės jau išgręžtos pagal schemą.' : 'Rėmas stovi laisvai. Pirma įtvirtink jį pleištais.', suktuvas: s.put ? 'Sraigtus dengia putos.' : 'Sraigtų dar nėra: pirma perforatoriumi išgręžk skyles.', purkstuvas: !s.rem ? 'Siūlės dar nėra: rėmas neįstatytas.' : s.put ? putos : 'Siūlė jau sudrėkinta.', putos: !s.rem ? 'Siūlės dar nėra: rėmas neįstatytas.' : putos,
    peilis: !s.put ? 'Putų dar nėra.' : !s.kieta ? 'Putos dar minkštos. Palauk, kol sukietės.' : 'Putos jau nupjautos. Kad jas išimtum, pirma nuimk palanges.', palangeL: s.palL !== null ? 'Lauko palangė jau pritvirtinta.' : 'Pirma užpildyk siūlę ir nupjauk putų perteklių.', palangeV: s.palV ? 'Vidaus palangė jau įstatyta.' : 'Pirma užpildyk siūlę ir nupjauk putų perteklių.',
    raktas: s.varc !== 'uzk' ? 'Varčia dar neužkabinta.' : 'Furnitūra jau sureguliuota.', lapelis: s.varc !== 'uzk' ? 'Varčia dar neužkabinta.' : 'Tarpinė jau patikrinta.', vanduo: s.palL === null ? 'Lauko palangės dar nėra.' : 'Palangė jau išbandyta.' }[d] || null;
}
export const antri = () => null;
const pas = (pav, v, apie) => ({ tipas: 'pasirinkimas', pav, apie, variantai: v.map(([a, b, c = '']) => ({ v: a, pav: b, apie: c })) });
export function parametras(s, { d, t }) {
  if (t === 'sutik') return pas('Namas daugiabutis, o naujas langas bus kitos spalvos. Ką darysi?', [['be', 'Keisiu, niekam nesakęs', 'langas juk mano'], ['rastu', 'Paklausiu bendrijos ir sulauksiu atsakymo raštu', '']]);
  if (d === 'rulete' && t === 'anga') return pas('Kaip matuosi angą?', [['viena', 'Plotį ir aukštį po vieną kartą', ''], ['trys', 'Plotį ir aukštį po tris kartus, tada įstrižaines', '']]);
  if (d === 'piestukas') return { tipas: 'slankiklis', pav: 'Kokį tarpą paliksi kiekvienoje pusėje?', apie: `Pagal tavo matavimą anga – ${matmuo(s, SK.W)} × ${matmuo(s, SK.H)} mm.`, min: 0, max: 40, zingsnis: 5, pradzia: s.uzs ?? 0, vnt: 'mm', rodyti: (x) => `langas ${matmuo(s, SK.W) - 2 * x} × ${matmuo(s, SK.H) - 2 * x} mm`, mygtukas: 'Užsakyti langą' };
  if (t === 'nesti') return pas('Kaip kelsi langą į angą?', [['vienas', 'Vienas, apkabinęs rankomis', ''], ['dviese', s.varc === 'ant' ? 'Dviese, su stiklo siurbtukais' : 'Dviese, laikant už rėmo šonų', '']]);
  if (d === 'gulsciukas' && t === 'sonas' && !s.sraig && !s.put) return { tipas: 'slankiklis', pav: 'Lygink rėmą pleištais', apie: `Leidžiama iki ${sk(SK.mPerM)} mm metrui.`, min: -6, max: 6, zingsnis: 0.5, pradzia: s.kr, vnt: 'mm/m', rodyti: (x) => (x === 0 ? 'burbuliukas viduryje' : `per visą rėmą ${sk(F.nuokrypis(x, langas(s).h))} mm į ${x > 0 ? 'kambario' : 'lauko'} pusę`), gyvai: true, mygtukas: 'Palikti taip' };
  if (d === 'graztuvas') return pas('Kur gręši skyles sraigtams?', [['keturi', 'Tik prie kampų', 'po du kiekvienoje pusėje'], ['schema', `${SK.kampMin}–${SK.kampMax} mm nuo kampų, o tarp jų – kas ${SK.zingsnis} mm ar tankiau`, '']]);
  if (d === 'suktuvas' && t === 'sraigtai') return { tipas: 'sukti', pav: 'Kiek priveržti sraigtus?', min: 0.25, max: 1.5, zingsnis: 0.25, pradzia: 0.25, pajuta: (x) => (x < 0.75 ? 'galvutė dar nepriglunda' : x <= 1 ? 'galvutė prigludo, rėmas tiesus' : 'rėmas linksta prie sienos'), mygtukas: 'Baigti veržti' };
  if (d === 'putos') return pas('Kaip pildysi siūlę?', [['perdaug', 'Iš karto, kol putos lįs lauk', ''], ['dalimis', 'Dalimis, palikdamas joms vietos plėstis', '']]);
  if (t === 'siuleL') return pas('Išorinę juostą reikia priglausti iš lauko. Kaip prieisi?', [['pasvires', 'Persisversiu pro angą', ''], ['lauke', 'Išeisiu į lauką ir dirbsiu nuo žemės', 'langas pirmame aukšte']]);
  if (d === 'palangeL') return { tipas: 'slankiklis', pav: 'Kokiu nuolydžiu į lauką dėsi palangę?', apie: `Palangės gylis – ${SK.palGylis} mm.`, min: -4, max: 12, zingsnis: 2, pradzia: 0, vnt: '%', rodyti: (x) => (x === 0 ? 'palangė gulsčia' : `kraštas ${sk(Math.abs(F.kritimas(x, SK.palGylis)))} mm ${x > 0 ? 'žemiau' : 'aukščiau'} nei prie lango`), gyvai: true, mygtukas: 'Pritvirtinti' };
  return null;
}

export function atlikti(sena, v) {
  const s = kl(sena), iv = [], { d, t, kiek } = v;
  const ne = (tekstas) => ({ s: sena, ivykiai: [{ tipas: 'negalima', tekstas }] }), info = (tekstas) => iv.push({ tipas: 'info', tekstas }), klaida = (id, rodm, kita = {}) => iv.push({ tipas: 'klaida', id, ...(rodm && { rodmuo: rodm }), ...kita }), ok = () => ({ s, ivykiai: iv }), rodmuo = (prietaisas, tekstas, tsk) => iv.push({ tipas: 'rodmuo', prietaisas, tekstas, taskai: tsk });
  const keista = () => { s.var2 = s.lap = s.metai = false; };
  if (d === 'rankos') switch (t) {
    case 'sutik': if (s.leid === kiek) return ne('Taip jau nusprendei.'); s.leid = kiek; if (kiek === 'be') klaida('beLeidimo'); else info('Bendrija raštu sutiko: langas gali būti kitos spalvos, jei padalijimas liks toks pat.'); return ok();
    case 'apsaug': s.aps = true; info('Akiniai, pirštinės ir respiratorius užsidėti.'); return ok();
    case 'vyriai': s.varc = 'nuimta'; info('Varčia nukelta ir pastatyta prie sienos ant minkšto pagrindo. Rėmas be stiklo daug lengvesnis.'); return ok();
    case 'nesti': {
      if (s.varc === 'ant') { klaida('suVarciomis', 'Rėmas su stiklu slysta iš rankų.'); return ok(); } if (kiek === 'vienas') { klaida('suVarciomis', 'Vienam rėmas virsta į angos pusę.'); return ok(); } if (!s.zona) { klaida('neaptverta'); return ok(); }
      if (tikrasTarpas(s) < 0) return ne(`Langas ${langas(s).w} mm pločio, o siauriausia angos vieta – ${Math.min(...SK.W)} mm. Netelpa: užsakymą reikia taisyti.`);
      s.rem = true; s.pl = false; s.kr = 5; keista(); info(s.kal ? 'Rėmas stovi angoje ant kaladėlių. Pagalbininkas prilaiko.' : 'Rėmas angoje. Apačioje jis remiasi tiesiai į mūrą.'); iv.at(-1).ziurek = 'anga'; s.z.lyg = false; if (s.leid !== 'rastu') klaida('beLeidimo', 'Bendrija apie keitimą nežino.'); if (!juostosGeros(s)) klaida('juostos', !s.jv && !s.jl ? 'Ant rėmo nėra nė vienos juostos.' : 'Ant rėmo trūksta juostos arba jos sukeistos.'); if (s.dulkes || s.byra) klaida('neparuosta', s.byra ? 'Angos kampas byra.' : 'Angoje dulkės.'); return ok(); }
    case 'remas': s.rem = false; s.pl = false; s.dreg = false; s.var1 = false; if (s.varc === 'uzk') s.varc = 'nuimta'; keista(); info('Rėmas dviese išimtas ir paguldytas ant ožių.'); return ok();
    case 'pleist': if (!s.sraig || !s.verz) return ne(s.sraig ? 'Sraigtai dar nepriveržti. Išėmus pleištus rėmas pakryptų.' : 'Rėmo dar nelaiko sraigtai. Išėmus pleištus jis pakryptų.'); s.pl = false; info(s.kal ? 'Išlyginimo pleištai išimti. Atraminės kaladėlės apačioje lieka.' : 'Išlyginimo pleištai išimti.'); return ok();
    case 'uzkab': if (!s.verz) return ne('Rėmas dar nepritvirtintas, varčios svoris jį išverstų.'); s.varc = 'uzk'; keista(); info('Varčia užkabinta ant vyrių.'); return ok();
    case 'varcia': {
      const b = bukle(s); if (b.includes('mazaiTvirtinimu')) { klaida('mazaiTvirtinimu', 'Atidarant varčią juda visas rėmas.'); return ok(); }
      for (const [id, r] of [['kreivas', 'Paleista varčia pati užsidaro.'], ['perverzta', 'Ties sraigtu varčia trina rėmą.'], ['beKaladeliu', 'Varčia remiasi į rėmo apačią.']]) if (b.includes(id)) { klaida(id, r); return ok(); } if (s.put === 'perdaug' && s.kieta) { klaida('perdaugPutu', 'Varčia trina rėmo šoną.'); return ok(); }
      if (s.put && !s.kieta) return ne('Putos dar minkštos. Varčios nejudink, kol sukietės.'); if (!s.put) { if (s.var1) return ne('Varčia jau patikrinta.'); s.var1 = true; info('Varčia niekur nekliūva, o pravira lieka toje pačioje padėtyje. Rėmas nejuda.'); return ok(); }
      if (s.var2) return ne('Varčia jau patikrinta.'); s.var2 = true; info('Po putų varčia varstosi taip pat laisvai: rėmas neišlinko.'); return ok(); }
    case 'laikr': s.kieta = true; keista(); info('Putos sukietėjo. Tikslų laiką nurodo putų gamintojas.'); if (s.put === 'perdaug') info('Rėmo šonas išlinko į vidų: putas teks išpjauti.'); return ok();
    case 'siuleV': s.uzV = true; s.metai = false; info('Vidinė juosta priglausta prie angos šono (angokraščio) be plyšių. Kampuose palikta juostos atsarga.'); return ok();
    case 'siuleL': if (kiek === 'pasvires') { klaida('pasvires'); return ok(); } if (!s.zona) { klaida('neaptverta'); return ok(); } s.uzL = true; s.metai = false; info('Išorinė juosta priglausta iš lauko: lietaus nepraleidžia, o drėgmei iš siūlės leidžia išeiti.'); return ok();
    case 'palV': s.palV = false; s.metai = false; info(s.uzV ? 'Vidaus palangė išimta.' : 'Vidaus palangė išimta. Po ja matyti atviros putos: vidinė juosta nepriglausta.'); return ok();
    case 'palL': s.palL = null; s.vand = false; s.metai = false; info('Lauko palangė nuimta.'); return ok();
    case 'plevele': s.plev = false; info('Apsauginė plėvelė nuimta. Palikta saulėje ji priliptų.'); return ok();
    case 'kalend': {
      if (s.metai) return ne('Metai jau praėjo.'); s.z.metu = true; const b = bukle(s); for (const [id, r] of [['putosSauleje', 'Putos lauke pageltusios ir trupa.'], ['juostos', 'Ant angokraščio rasa ir pelėsis.'], ['palange', 'Po langu drėgna dėmė.'], ['pleistaiPalikti', 'Rėmas ties pleištu išlinkęs.'], ['beKaladeliu', 'Rėmas nusėdo, varčia remiasi į apačią.'], ['neparuosta', 'Juosta atšoko nuo dulkėto krašto.']]) if (b.includes(id)) { if (id === 'putosSauleje') s.suire = true; klaida(id, r); return ok(); }
      s.metai = true; info('Praėjo metai. Angokraščiai sausi, varčia varstosi laisvai, po palange sausa.'); return ok(); }
  }
  if (d === 'rulete' && t === 'anga') { if (s.matas === kiek) return ne('Taip jau išmatavai.'); s.matas = kiek; s.uzs = null; s.jv = s.jl = null; s.varc = 'ant'; const m = kiek === 'viena' ? `${SK.W[0]} × ${SK.H[0]} mm` : `${SK.W.join(' / ')} × ${SK.H.join(' / ')} mm`; rodmuo('Ruletė', kiek === 'viena' ? m : `mažiausia ${Math.min(...SK.W)} × ${Math.min(...SK.H)} mm`, ['anga']); info(kiek === 'viena' ? 'Užrašytas vienas plotis ir vienas aukštis.' : `Siauriausia vieta – ${Math.min(...SK.W)} mm, žemiausia – ${Math.min(...SK.H)} mm. Įstrižainės ${SK.istr.join(' ir ')} mm: anga beveik stati.`); return ok(); }
  if (d === 'rulete') { const x = Math.round(F.didziausiasTarpas(sraigtai(s, langas(s).h))); s.z.tvirt = true; rodmuo('Ruletė', `tarp sraigtų ${x} mm`, ['taskai']); info(x > SK.zingsnis ? `Leidžiama iki ${SK.zingsnis} mm: tarp kampų trūksta tvirtinimo.` : `Atstumas tinka: ne daugiau kaip ${SK.zingsnis} mm.`); return ok(); }
  if (d === 'piestukas') { if (s.uzs === kiek) return ne('Toks langas jau užsakytas.'); s.uzs = kiek; s.jv = s.jl = null; s.varc = 'ant'; const l = langas(s), tr = tikrasTarpas(s); if (s.matas !== 'trys') klaida('vienasMatas', tr < 0 ? `Langas ${sk(-2 * tr)} mm platesnis už siauriausią angos vietą.` : `Užsakyta pagal platesnę vietą: siauriausioje tarpo lieka tik ${sk(tr)} mm.`); else if (!tarpasGeras(s)) klaida('beTarpo', `Tarpas ${sk(tr)} mm, o turi būti ${SK.tarpMin}–${SK.tarpMax} mm.`); else info(`Užsakyta: ${l.w} × ${l.h} mm. Siauriausioje vietoje tarpas ${sk(tr)} mm. Langas pristatytas ir guli ant ožių.`); return ok(); }
  if (d === 'tvora') { s.zona = true; info('Zona po langu aptverta, praeiviai apeina.'); return ok(); }
  if (d === 'misinys') { s.byra = false; s.dulkes = true; info('Kampas užtaisytas. Palaukta, kol mišinys sukietės. Nuo jo angoje vėl trupinių ir dulkių.'); return ok(); }
  if (d === 'sepetys') { s.dulkes = false; info('Anga nuvalyta: sausa, be dulkių ir šerkšno.'); return ok(); }
  if (d === 'juostaV' || d === 'juostaL') { const k = d === 'juostaV' ? 'jv' : 'jl'; s[k] = t; if ((k === 'jv') === (t === 'remV')) info(k === 'jv' ? 'Vidinė juosta priklijuota kambario pusėje, kampuose palikta jos atsarga.' : 'Išorinė juosta priklijuota lauko pusėje, kampuose palikta jos atsarga.'); else klaida('juostos', k === 'jv' ? 'Garams nelaidi juosta atsidūrė lauke: drėgmei iš siūlės nebėra kur išeiti.' : 'Garams laidi juosta atsidūrė kambaryje: drėgmė eis į siūlę.'); return ok(); }
  if (d === 'kaladeles') { s.kal = true; s.kr = s.rem ? 5 : s.kr; info('Kaladėlės padėtos po rėmo šonais ir viduriu. Jos lieka visam laikui.'); return ok(); }
  if (d === 'pleistai') { s.pl = true; info('Pleištai įstatyti šonuose ir viršuje. Rėmas laikosi, bet dar nelygus.'); return ok(); }
  if (d === 'gulsciukas' && t === 'palL') { s.z.pal = true; rodmuo('Gulsčiukas', `${sk(s.palL)} % į lauką`, ['palL']); info(s.palL < SK.palMin ? `Per mažai: reikia ${SK.palMin}–${SK.palMax} % (tikslinama).` : 'Nuolydis į lauką tinka.'); return ok(); }
  if (d === 'gulsciukas') {
    s.z.lyg = true;
    if (kiek === undefined || kiek === s.kr) { s.z.kr = true; rodmuo('Gulsčiukas', `${sk(s.kr)} mm/m`, ['sonas']); info(lygu(s) ? 'Rėmas lygus.' : `Rėmas pasviręs: leidžiama iki ${sk(SK.mPerM)} mm metrui.`); return ok(); }
    s.kr = kiek; keista(); rodmuo('Gulsčiukas', `${sk(kiek)} mm/m`, ['sonas']); info(lygu(s) ? 'Rėmas išlygintas vertikaliai, horizontaliai ir plokštumoje.' : `Dar kreivas: leidžiama iki ${sk(SK.mPerM)} mm metrui.`); return ok();
  }
  if (d === 'ieskiklis') { s.ieskota = true; rodmuo('Ieškiklis', 'laidas 30 cm į dešinę', ['sienaI']); info('Angos kraštuose laidų ir vamzdžių nėra. Rastas laidas pažymėtas ant sienos.'); return ok(); }
  if (d === 'graztuvas') { if (!s.aps) { klaida('beApsaugu'); return ok(); } if (!s.ieskota) { klaida('greztaAklai', null, { efektas: 'smugis' }); return ok(); } if (s.sraig === kiek) return ne('Šios skylės jau išgręžtos.'); s.sraig = kiek; s.verz = 0; keista(); info(kiek === 'schema' ? `Išgręžta pagal schemą, sraigtai įstatyti. Mūre jie turi laikytis bent ${SK.gylis} mm gyliu.` : 'Išgręžta prie kampų, sraigtai įstatyti.'); if (!s.kal) klaida('beKaladeliu', 'Po rėmu tuščia: visą svorį teks laikyti sraigtams.'); if (!lygu(s)) klaida('kreivas', `Gulsčiukas rodo ${sk(s.kr)} mm metrui.`); return ok(); }
  if (d === 'suktuvas') {
    if (t === 'atsukti') { s.sraig = null; s.verz = 0; s.pl = true; s.var1 = false; if (s.varc === 'uzk') s.varc = 'nuimta'; keista(); info('Varčia nukelta, sraigtai atsukti. Rėmą vėl laiko pleištai.'); return ok(); }
    if (kiek < 0.75) return ne('Per mažai: galvutės nepriglunda, rėmas juda. Suk nesustodamas, kol galvutė priglus.'); s.verz = kiek; keista(); if (kiek > 1) { klaida('perverzta', 'Ties sraigtu tarpas tarp rėmo ir varčios susiaurėjo.'); return ok(); } if (s.sraig === 'keturi') { klaida('mazaiTvirtinimu', `Tarp sraigtų ${Math.round(F.didziausiasTarpas(sraigtai(s, langas(s).h)))} mm, o leidžiama iki ${SK.zingsnis} mm.`); return ok(); } info('Sraigtai priveržti tiek, kad galvutės priglustų. Rėmas liko tiesus.'); return ok();
  }
  if (d === 'purkstuvas') { s.dreg = true; info('Siūlės kraštai sudrėkinti: putos geriau prikibs ir sukietės.'); return ok(); }
  if (d === 'putos') {
    if (!s.sraig || !s.verz) { klaida('vienPutos'); return ok(); } if (!s.aps) { klaida('beApsaugu', 'Putos užtiško ant odos.'); return ok(); } if (!s.dreg) return ne('Siūlė sausa. Pirma sudrėkink ją purkštuvu – nuo drėgmės putos prikimba ir kietėja.');
    if (!s.pl && !s.var1) return ne('Varčia dar neišbandyta. Kol siūlė tuščia, klaidą ištaisyti lengva: pirma užkabink varčią ir ją pavarstyk.');
    s.put = kiek; s.suire = false; s.kieta = s.nup = s.uzV = s.uzL = false; keista(); if (s.pl) klaida('pleistaiPalikti', 'Pleištai užpurkšti putomis.'); if (kiek === 'perdaug') klaida('perdaugPutu', 'Putos veržiasi į abi puses, rėmo šonas linksta į vidų.'); else info('Siūlė užpildyta ištisai, putoms palikta vietos plėstis.'); return ok();
  }
  if (d === 'peilis') { if (t === 'isimti') { s.put = null; s.suire = false; s.kieta = s.nup = s.uzV = s.uzL = s.dreg = s.var1 = false; keista(); info('Putos išpjautos, siūlė vėl atvira.'); return ok(); } s.nup = true; info('Putų perteklius nupjautas lygiai su rėmu.'); return ok(); }
  if (d === 'palangeL') { s.palL = kiek; s.vand = false; s.metai = false; if (!s.uzL) klaida('putosSauleje', 'Virš palangės liko atvirų putų.'); if (kiek < SK.palMin) klaida('palange', kiek <= 0 ? 'Palangė nekrypsta į lauką.' : `Nuolydis tik ${kiek} %.`); else info(`Lauko palangė krypsta į lauką: ${kiek} % (kraštas ${sk(F.kritimas(kiek, SK.palGylis))} mm žemiau). Galai užsandarinti.${kiek > SK.palMax ? ` Vanduo nutekės, bet įprasta – ${SK.palMin}–${SK.palMax} %.` : ''}`); return ok(); }
  if (d === 'palangeV') { s.palV = true; s.metai = false; if (!s.uzV) klaida('juostos', 'Po palange liko atviros putos: vidinė juosta nepriglausta.'); else info('Vidaus palangė įstatyta su nedideliu nuolydžiu į kambarį.'); return ok(); }
  if (d === 'raktas') { s.reg = true; s.lap = false; info('Varčios prispaudimas sureguliuotas: ji lygiai priglunda iš visų pusių.'); return ok(); }
  if (d === 'lapelis') { s.z.lap = true; if (!s.reg) { rodmuo('Lapelis', 'išslysta laisvai', ['tarpine']); info('Vienoje pusėje tarpinė nepriglunda. Reikia reguliuoti prispaudimą.'); return ok(); } s.lap = true; rodmuo('Lapelis', 'laikosi', ['tarpine']); info('Lapelis visur laikosi: tarpinė priglunda visu perimetru.'); return ok(); }
  if (d === 'vanduo') { if (s.palL < SK.palMin) { klaida('palange', 'Vanduo stovi prie rėmo ir bėga į sieną.'); return ok(); } s.vand = true; info('Vanduo nuteka į lauką ir laša toliau nuo sienos. Po palange sausa.'); return ok(); }
  return ne('Su šiuo daiktu čia nieko nepadarysi.');
}

export const klaidos = {
  beLeidimo: { pav: 'Langas keičiamas be sutikimo', pasekme: 'Ginčas su bendrija, bauda, gali tekti atkurti buvusią išvaizdą.', kodel: 'Daugiabučio fasadas bendras. Kita lango spalva ar padalijimas jį pakeičia.', taisyti: 'Prieš užsakydamas kreipkis į bendriją ar savivaldybę ir sulauk atsakymo raštu.' },
  vienasMatas: { pav: 'Anga išmatuota vieną kartą', pasekme: 'Langas netelpa arba siūlė vienoje pusėje per siaura.', kodel: 'Anga retai būna taisyklinga. Langą lemia siauriausia vieta, o vienu matavimu jos nerasi.', taisyti: 'Plotį ir aukštį matuok po tris kartus, tada įstrižaines. Užsakyk pagal mažiausią matmenį.' },
  beTarpo: { pav: 'Netinkamas montažinis tarpas', pasekme: 'Per ankštas rėmas šildamas išlinksta, o per plačią siūlę sunku gerai užpildyti.', kodel: 'Plastikas šildamas ilgėja. Be to, siūlėje turi tilpti šilumos izoliacija ir juostos.', taisyti: `Palik ${SK.tarpMin}–${SK.tarpMax} mm iš kiekvienos pusės. Tikslų dydį nurodo lango gamintojas.` },
  neparuosta: { pav: 'Langas dėtas į neparuoštą angą', pasekme: 'Juostos atšoka, putos neprikimba.', kodel: 'Klijai ir putos kimba prie to, kas paviršiuje. Jei ten dulkės, jie laikosi tik už dulkių.', taisyti: 'Išimk rėmą, sutvirtink byrančias vietas ir nuvalyk angą.' },
  suVarciomis: { pav: 'Sunkus langas keltas su varčia arba vienam', kritine: true, pasekme: 'Langas išslysta iš rankų ir sužeidžia žmones.', kodel: 'Daugiausia sveria stiklas varčioje. Bet ir tuščias rėmas didelis: vienam jo nesuvaldyti.', taisyti: 'Varčią su stiklu nuimk, tada rėmą kelk dviese.' },
  neaptverta: { pav: 'Po langu neaptverta zona', kritine: true, pasekme: 'Nukritęs stiklas ar įrankis sužeidžia praeivį.', kodel: 'Dirbdamas prie angos nematai, kas eina apačioje.', taisyti: 'Pirma aptverk zoną po langu. Tikrame darbe dar pastatyk žmogų, kuris žiūri, kad niekas neitų.' },
  pasvires: { pav: 'Dirbta persisvėrus pro angą', kritine: true, pasekme: 'Žmogus iškrenta pro langą.', kodel: 'Kai rankos užimtos ir svoris jau lauke, atgauti pusiausvyros nebėra kaip.', taisyti: 'Pirmame aukšte dirbk iš lauko, nuo žemės. Aukščiau dirba tik montuotojai su apsauga nuo kritimo.' },
  greztaAklai: { pav: 'Gręžta nepatikrinus sienos', kritine: true, pasekme: 'Grąžtas pataiko į laidą: elektros smūgis ar gaisras.', kodel: 'Šalia lango dažnai nutiesti lizdų ir žaliuzių laidai, o sienoje jų nematyti.', taisyti: 'Pirma patikrink ieškikliu. Pataikius į laidą – išjunk automatą ir kviesk elektriką.' },
  beApsaugu: { pav: 'Dirbta be akinių, pirštinių ir respiratoriaus', kritine: true, pasekme: 'Mūro skeveldra į akį, dulkės į plaučius, putos ant odos.', kodel: 'Perforatorius skeveldras svaido tiesiai į veidą, o putos prie odos prilimpa akimirksniu.', taisyti: 'Pirma užsidėk apsaugas. Dirbdamas su putomis vėdink ir nerūkyk.' },
  beKaladeliu: { pav: 'Nėra atraminių kaladėlių', pasekme: 'Rėmas nusėda, varčia ima kliūti.', kodel: 'Lango svorį turi laikyti atrama iš apačios. Sraigtai jį tik prilaiko, o putos susispaudžia.', taisyti: 'Atsuk sraigtus ir pakišk kaladėles po rėmo šonais ir viduriu.' },
  kreivas: { pav: 'Rėmas neišlygintas', pasekme: 'Varčia pati atsidaro ar užsidaro, kliūva, pučia pro tarpines.', kodel: 'Pasvirusiame rėme varčią visą laiką traukia jos pačios svoris.', taisyti: `Atsuk sraigtus ir išlygink pleištais: iki ${sk(SK.mPerM)} mm metrui.` },
  pleistaiPalikti: { pav: 'Pleištai palikti siūlėje', pasekme: 'Mediena brinksta ir spaudžia rėmą, o ties ja lieka šalčio tiltas.', kodel: 'Pleištai skirti tik išlyginti. Prisukus sraigtus jie nebereikalingi.', taisyti: 'Išpjauk putas, išimk pleištus ir siūlę užpildyk iš naujo.' },
  vienPutos: { pav: 'Rėmą laikytų tik putos', kritine: true, pasekme: 'Langas atsilaisvina ir gali iškristi.', kodel: 'Putos yra šilumos izoliacija. Vėjo ir varčios apkrovą į sieną turi perduoti sraigtai.', taisyti: 'Pirma pritvirtink rėmą sraigtais ir tik tada purkšk putas.' },
  mazaiTvirtinimu: { pav: 'Per mažai tvirtinimo taškų', kritine: true, pasekme: 'Nuo vėjo rėmas linksta, atsiranda plyšių, langas atsilaisvina.', kodel: 'Tarp tolimų sraigtų rėmo niekas nelaiko.', taisyti: `Sraigtai – ${SK.kampMin}–${SK.kampMax} mm nuo kampų, tarp jų – ne daugiau kaip ${SK.zingsnis} mm.` },
  perverzta: { pav: 'Sraigtai perveržti', pasekme: 'Rėmas įlinksta, varčia trina.', kodel: 'Tarp rėmo ir sienos – tarpas. Per stipriai veržiamas sraigtas rėmą į jį įtraukia.', taisyti: 'Atsuk ir priveržk tik tiek, kad galvutė priglustų.' },
  perdaugPutu: { pav: 'Per daug putų iš karto', pasekme: 'Putos plečiasi ir išlenkia rėmą, varčia stringa.', kodel: 'Kietėjančios putos kelis kartus padidėja ir stumia tai, kas silpniausia, – rėmo šoną.', taisyti: 'Išpjauk putas, patikrink rėmą ir užpildyk siūlę dalimis.' },
  juostos: { pav: 'Blogai įrengtos sandarinimo juostos', pasekme: 'Drėgmė kaupiasi siūlėje, angokraščiai pelija.', kodel: 'Viduje siūlė turi būti sandaresnė garams nei lauke. Tada patekusi drėgmė gali išeiti.', taisyti: 'Garams nelaidi juosta – kambario pusėje, laidi – lauko pusėje. Abi ištisai priglausk.' },
  putosSauleje: { pav: 'Lauke paliktos atviros putos', pasekme: 'Putos suyra, praleidžia vandenį ir šaltį.', kodel: 'Saulės šviesa putas ardo: jos pagelsta ir trupa.', taisyti: 'Nuimk palangę, priglausk išorinę juostą, tada palangę dėk atgal. Jei putos jau trupa, jas išpjauk ir užpildyk siūlę iš naujo.' },
  palange: { pav: 'Lauko palangė be nuolydžio', pasekme: 'Vanduo teka į sieną, po langu atsiranda dėmės.', kodel: 'Vanduo nuteka tik ten, kur žemiau.', taisyti: `Pritvirtink iš naujo ${SK.palMin}–${SK.palMax} % nuolydžiu į lauką (tikslinama), galus užsandarink.` },
};

const V = (d, t, kiek) => ({ d, t, ...(kiek !== undefined && { kiek }) });
// Ardymas iki reikiamo gylio: „pal“ – palangės, „put“ – putos, „sraig“ – sraigtai, „rem“ – pats rėmas
function ardyk(s, iki) {
  if (s.palV) return V('rankos', 'palV'); if (s.palL !== null) return V('rankos', 'palL'); if (iki === 'pal') return null;
  if (s.put) return s.kieta ? V('peilis', 'isimti') : V('rankos', 'laikr'); if (iki === 'put') return null; if (s.sraig) return V('suktuvas', 'atsukti'); if (iki === 'sraig') return null; return s.rem ? V('rankos', 'remas') : null;
}
const Z = {
  leidimas: { id: 'leidimas', nr: [1], pav: 'Gauk sutikimą', zona: 'lapas', ka: 'Prieš užsakydamas langą paklausk bendrijos, ar galima keisti jo spalvą.', kodel: 'Kita spalva ar padalijimas keičia viso namo fasadą.', tikrinti: 'Turi atsakymą raštu.', atlikta: (s) => s.leid === 'rastu', kitas: () => V('rankos', 'sutik', 'rastu') },
  matuoti: { id: 'matuoti', nr: [2], pav: 'Išmatuok angą', zona: 'anga', ka: 'Plotį ir aukštį matuok po tris kartus, tada abi įstrižaines.', kodel: 'Anga retai būna taisyklinga, o langas turi tilpti siauriausioje vietoje.', tikrinti: 'Užrašyti trys pločiai, trys aukščiai ir įstrižainės.', atlikta: (s) => s.matas === 'trys', kitas: (s) => ardyk(s, 'rem') || V('rulete', 'anga', 'trys') },
  uzsakyti: { id: 'uzsakyti', nr: [3], pav: 'Užsakyk langą su tarpu', zona: 'lapas', ka: `Nuo mažiausio matmens atimk montažinį tarpą: ${SK.tarpMin}–${SK.tarpMax} mm iš kiekvienos pusės.`, kodel: 'Šildamas rėmas ilgėja, o siūlėje turi tilpti izoliacija.', tikrinti: 'Tarpas siauriausioje vietoje – ribose.', atlikta: (s) => s.uzs !== null && tarpasGeras(s), kitas: (s) => ardyk(s, 'rem') || V('piestukas', 'lapas', 15) },
  sauga: { id: 'sauga', nr: [], pav: 'Pasiruošk saugiai', zona: 'lauk', ka: 'Aptverk zoną po langu. Užsidėk akinius, pirštines ir respiratorių.', kodel: 'Pro angą gali iškristi įrankis ar stiklas, o gręžiant lekia skeveldros.', tikrinti: 'Praeiviai apeina, apsaugos užsidėtos.', dabar: (s) => (s.zona && !s.aps ? 'Zona jau aptverta. Liko užsidėti apsaugas.' : null), atlikta: (s) => s.zona && s.aps, kitas: (s) => (!s.zona ? V('tvora', 'lauke') : V('rankos', 'apsaug')) },
  anga: { id: 'anga', nr: [4], pav: 'Paruošk angą', zona: 'anga', ka: 'Nubyrėjusį kampelį užtaisyk mišiniu, tada angą nuvalyk. Jei byra visa anga ar yra įtrūkimų, kviesk meistrą.', kodel: 'Prie dulkių ir byrančio mūro nelimpa nei juostos, nei putos.', tikrinti: 'Paviršius tvirtas, švarus ir sausas.', atlikta: (s) => !s.byra && !s.dulkes, kitas: (s) => ardyk(s, 'rem') || (s.byra ? V('misinys', 'kampas') : V('sepetys', 'anga')) },
  remas: { id: 'remas', nr: [5], pav: 'Paruošk rėmą', zona: 'ozys', ka: 'Nukelk varčią. Kambario pusėje priklijuok garams nelaidžią juostą, lauko pusėje – laidžią.', kodel: 'Be stiklo rėmas daug lengvesnis, o juostų iš nugaros vėliau nebepriklijuosi.', tikrinti: 'Juostos ištisos, nesukeistos, kampuose palikta jų atsarga.', atlikta: (s) => s.varc !== 'ant' && juostosGeros(s), kitas: (s) => ardyk(s, 'rem') || (s.varc === 'ant' ? V('rankos', 'vyriai') : s.jv !== 'remV' ? V('juostaV', 'remV') : V('juostaL', 'remL')) },
  statyti: { id: 'statyti', nr: [6], pav: 'Įstatyk ir išlygink rėmą', zona: 'anga', ka: 'Apačioje padėk kaladėles. Rėmą įkelkite dviese, įtvirtink pleištais ir išlygink.', kodel: 'Kaladėlės laiko svorį, o lygiame rėme varčia pati nejuda.', tikrinti: `Nuokrypis – iki ${sk(SK.mPerM)} mm metrui ir iki ${SK.visas} mm per visą langą.`, atlikta: (s) => s.rem && s.kal && (s.pl || !!s.sraig) && lygu(s), dabar: (s) => (s.rem && s.sraig && (!s.kal || !lygu(s)) ? `Rėmas jau pritvirtintas, bet ${!s.kal ? 'po juo nėra kaladėlių' : 'nelygus'}. Kad pataisytum, reikia ardyti iki sraigtų.` : null), kitas: (s) => (s.rem && (!s.kal || !lygu(s)) && ardyk(s, 'sraig')) || (!s.kal ? V('kaladeles', 'apacia') : !s.rem ? V('rankos', 'nesti', 'dviese') : !s.pl ? V('pleistai', 'sonai') : V('gulsciukas', 'sonas', 0)) },
  tvirtinti: { id: 'tvirtinti', nr: [7], pav: 'Pritvirtink sraigtais', zona: 'anga', ka: 'Sieną patikrink ieškikliu. Išgręžk skyles pagal schemą ir sraigtus priveržk tik iki galvutės prigludimo.', kodel: 'Vėjo ir varčios jėgą į sieną perduoda sraigtai, o ne putos.', tikrinti: `${SK.kampMin}–${SK.kampMax} mm nuo kampų, tarp sraigtų iki ${SK.zingsnis} mm, rėmas neišlinkęs.`, atlikta: (s) => s.ieskota && s.sraig === 'schema' && s.verz > 0 && s.verz <= 1, kitas: (s) => (!s.ieskota ? V('ieskiklis', 'sienaI') : s.sraig !== 'schema' || s.verz > 1 ? (s.put ? ardyk(s, 'put') : s.verz > 1 ? V('suktuvas', 'atsukti') : !s.aps ? V('rankos', 'apsaug') : V('graztuvas', 'taskai', 'schema')) : V('suktuvas', 'sraigtai', 1)) },
  varstyti: { id: 'varstyti', nr: [8], pav: 'Išimk pleištus ir išbandyk varčią', zona: 'anga', ka: 'Išimk išlyginimo pleištus, kaladėles palik. Užkabink varčią ir ją pavarstyk.', kodel: 'Kol siūlė tuščia, klaidą dar lengva ištaisyti.', tikrinti: 'Varčia nekliūva ir pravira lieka vietoje.', atlikta: (s) => !s.pl && s.varc === 'uzk' && (s.var1 || !!s.put), kitas: (s) => (s.pl ? ardyk(s, 'put') || V('rankos', 'pleist') : s.varc !== 'uzk' ? V('rankos', 'uzkab') : V('rankos', 'varcia')) },
  putos: { id: 'putos', nr: [9], pav: 'Užpildyk siūlę', zona: 'siule', ka: 'Siūlę sudrėkink ir užpildyk putomis dalimis. Palauk, kol sukietės.', kodel: 'Drėgmė padeda putoms kietėti, o per didelis jų kiekis išlenkia rėmą.', tikrinti: 'Tuščių vietų nėra, rėmas tiesus.', dabar: (s) => (s.suire ? 'Putos nuo saulės suirusios: jas išpjauk ir siūlę užpildyk iš naujo.' : null), atlikta: (s) => s.put === 'dalimis' && s.kieta && !s.suire, kitas: (s) => (s.put === 'perdaug' || s.suire ? ardyk(s, 'put') : !s.put ? (!s.dreg ? V('purkstuvas', 'siule') : !s.aps ? V('rankos', 'apsaug') : V('putos', 'siule', 'dalimis')) : V('rankos', 'laikr')) },
  siule: { id: 'siule', nr: [10], pav: 'Uždaryk siūlę iš abiejų pusių', zona: 'siule', ka: 'Nupjauk putų perteklių. Priglausk vidinę juostą, tada iš lauko – išorinę.', kodel: 'Iš kambario garai į siūlę patekti neturi, o į lauką drėgmė turi galėti išeiti.', tikrinti: 'Atvirų putų niekur nematyti.', atlikta: (s) => s.nup && s.uzV && s.uzL, kitas: (s) => (!s.nup ? V('peilis', 'siule') : !s.uzV ? (s.palV ? V('rankos', 'palV') : V('rankos', 'siuleV')) : s.palL !== null ? V('rankos', 'palL') : !s.zona ? V('tvora', 'lauke') : V('rankos', 'siuleL', 'lauke')) },
  palanges: { id: 'palanges', nr: [11], pav: 'Pritvirtink palanges', zona: 'lauk', ka: `Lauko palangę dėk ${SK.palMin}–${SK.palMax} % nuolydžiu į lauką. Tada įstatyk vidaus palangę.`, kodel: 'Vanduo turi nutekėti nuo sienos, o ne į ją.', tikrinti: 'Užpiltas vanduo nuteka į lauką.', atlikta: (s) => s.palL >= SK.palMin && s.palL !== null && s.palV, kitas: (s) => (s.palL !== null && s.palL < SK.palMin ? V('rankos', 'palL') : s.palL === null ? V('palangeL', 'palL', 8) : V('palangeV', 'palV')) },
  priimti: { id: 'priimti', nr: [12], pav: 'Sureguliuok ir priimk darbą', zona: 'anga', ka: 'Nuimk plėvelę ir sureguliuok prispaudimą. Išbandyk tarpinę lapeliu, varčią – ranka, palangę – vandeniu. Pabaigoje prasuk metus.', kodel: 'Kai kurios klaidos pasirodo tik per lietų ir žiemą.', tikrinti: 'Lapelis laikosi, varčia laisva, po palange ir ant angokraščių sausa.', atlikta: (s) => !s.plev && s.reg && s.lap && s.var2 && s.vand && s.metai, kitas: (s) => (s.plev ? V('rankos', 'plevele') : !s.reg ? V('raktas', 'furn') : !s.lap ? V('lapelis', 'tarpine') : !s.var2 ? V('rankos', 'varcia') : !s.vand ? V('vanduo', 'pilti') : V('rankos', 'kalend')) },
};
export const zingsniai = Object.values(Z);
const g = (id, pozymis, priezastis, taisymas, kur, keisti, [pav, ka, zona, atlikta, v]) => ({ id, pozymis, priezastis, taisymas, kur, uzduotis: 'Rask priežastį ir pataisyk. Tada vėl išbandyk: tarpinę lapeliu, varčią, palangę vandeniu ir prasuk metus.',
  zingsniai: [{ id: 'ieskoti', nr: [], pav, zona, ka, kodel: 'Tą patį požymį gali sukelti kelios priežastys. Pirma pamatuok, tada ardyk.', tikrinti: 'Žinai, kas negerai.', atlikta, kitas: () => v }, ...zingsniai],
  paruosti: (s) => { s.lap = s.var2 = s.vand = s.metai = false; s.z = { metu: true }; keisti(s); return s; } });
export const gedimai = [
  g('kliuva', 'Varčia kliūva apačioje ir pati užsidaro.', 'Rėmas be kaladėlių nusėdo ir pasviro.', 'Išpjauti putas, atsukti sraigtus, pakišti kaladėles, išlyginti ir pritvirtinti iš naujo.', 'anga', (s) => { s.kal = false; s.kr = 3; s.aps = false; }, ['Patikrink rėmą', 'Prie rėmo šono pridėk gulsčiuką.', 'anga', (s) => !!s.z.kr || lygu(s), V('gulsciukas', 'sonas')]),
  g('pucia', 'Pro uždarytą langą jaučiamas vėjas.', 'Varčia nepriglunda: nesureguliuotas prispaudimas.', 'Šešiakampiu raktu sureguliuoti prispaudimą ir patikrinti lapeliu.', 'anga', (s) => { s.reg = false; }, ['Patikrink tarpinę', 'Tarp varčios ir rėmo priverk popieriaus lapelį ir patrauk.', 'anga', (s) => !!s.z.lap || s.reg, V('lapelis', 'tarpine')]),
  g('pelija', 'Žiemą ant angokraščių rasa ir pelėsis.', 'Po vidaus palange liko atvira siūlė: vidinė juosta nepriglausta.', 'Nuimti palangę, priglausti vidinę juostą, palangę įstatyti atgal.', 'anga', (s) => { s.uzV = false; }, ['Apžiūrėk siūlę', 'Išimk vidaus palangę ir pažiūrėk, ar siūlė uždaryta.', 'anga', (s) => !s.palV || s.uzV, V('rankos', 'palV')]),
  g('dregna', 'Po lietaus sieną po langu išmuša drėgmė.', 'Lauko palangė neturi nuolydžio.', 'Palangę pritvirtinti iš naujo su nuolydžiu į lauką ir užsandarinti galus.', 'lauk', (s) => { s.palL = 0; }, ['Patikrink palangę', 'Ant lauko palangės padėk gulsčiuką.', 'lauk', (s) => !!s.z.pal || s.palL === null || s.palL >= SK.palMin, V('gulsciukas', 'palL')]),
  g('juda', 'Atidarant varčią juda visas rėmas.', 'Per mažai sraigtų: jie tik prie kampų.', 'Išpjauti putas, pridėti sraigtų pagal schemą ir siūlę užpildyti iš naujo.', 'anga', (s) => { s.sraig = 'keturi'; s.aps = false; }, ['Patikrink tvirtinimą', 'Rulete išmatuok atstumą tarp sraigtų.', 'anga', (s) => !!s.z.tvirt || s.sraig !== 'keturi', V('rulete', 'taskai')]),
];
export default { kodas: 'L1', pradine, daiktai, taikiniai, zonos, galimi, kodelNe, antri, parametras, atlikti, bukle, ispejimai, klaidos, zingsniai, gedimai };
