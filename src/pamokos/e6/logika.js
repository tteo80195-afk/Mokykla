// E6 – vonios zonos. Gryna logika: zoną kiekvienam taškui skaičiuoja geometrija, o ar prietaisas tinka – taisyklės iš E6.json.
const kl = (o) => structuredClone(o), sk = (x, n = 2) => x.toFixed(n).replace('.', ',');
export const SK = { h1: 2.25, w2: 0.6, w3: 2.4, dez: 2.4, rele: 30 };
// Vonia plane, mm: siena z = 0, kambarys į +z. Pertvara – x = PERT, už jos koridorius.
export const VONIA = { x0: -1700, x1: 0, z0: 0, z1: 750, h: 560 }, PERT = 1950;
export function kurZonoje({ x, y, z = 0 }) {
  if (x > PERT) return null; const V = VONIA, viduje = x >= V.x0 && x <= V.x1 && z >= V.z0 && z <= V.z1;
  if (viduje && y < V.h) return 0; if (y > SK.h1 * 1000) return null; if (viduje) return 1;
  const a = Math.hypot(Math.max(V.x0 - x, 0, x - V.x1), Math.max(V.z0 - z, 0, z - V.z1)) / 1000; return a <= SK.w2 ? 2 : a <= SK.w2 + SK.w3 ? 3 : null;
}
// Vietos, kuriose gali būti prietaisas
export const VIETOS = {
  A: { x: -850, y: 1900, pav: 'Siena virš vonios' }, B: { x: -1400, y: 1850, pav: 'Siena vonios gale' }, B2: { x: -400, y: 1450, pav: 'Siena virš vonios krašto' },
  L1: { x: 420, y: 1100, pav: 'Siena šalia vonios' }, L2: { x: 180, y: 1100, pav: 'Siena prie pat vonios' }, C: { x: 320, y: 1650, pav: 'Siena šalia vonios, aukščiau' }, H: { x: 320, y: 2450, pav: 'Palubė, 2,45 m aukštyje' },
  M: { x: 1150, y: 1990, pav: 'Siena virš veidrodžio' }, D: { x: 1700, y: 1150, pav: 'Siena prie praustuvo' },
  K1: { x: 2240, y: 1100, pav: 'Koridorius prie durų' }, K2: { x: 2480, y: 1900, pav: 'Koridoriaus siena' }, K3: { x: 2760, y: 2300, pav: 'Koridoriaus palubė' },
};
export const vietosZona = (k) => kurZonoje(VIETOS[k]);
// t – rūšis, ip – antras IP skaitmuo (vanduo), ip0 – užrašas ant etiketės
export const PRIET = {
  svK: { pav: 'Kambarinis šviestuvas', t: 'sviestuvas', ip: 0, zyma: 'IP 20, I klasė' }, svII: { pav: 'Vonios šviestuvas', t: 'sviestuvas', ip: 4, dvi: true, zyma: 'IP 44, II klasė' },
  ventA: { pav: 'Ventiliatorius', t: 'ventiliatorius', ip: 4, zyma: 'IP 44' }, ventB: { pav: 'Pigesnis ventiliatorius', t: 'ventiliatorius', ip: 0, zyma: 'IP 20' },
  boil: { pav: 'Vandens šildytuvas', t: 'sildytuvas', ip: 4, zyma: 'IP X4, stacionarus' }, lizdas: { pav: 'Kištukinis lizdas', t: 'lizdas', ip: 4 }, jung: { pav: 'Šviesos jungiklis', t: 'jungiklis', ip: 4 }, dez: { pav: 'Jungiamoji dėžutė', t: 'dezute', ip: 4 },
};
const SU_ZYMA = Object.keys(PRIET).filter((k) => PRIET[k].zyma);
export const REIK_IP = { 0: 7, 1: 4, 2: 4, 3: 1 };
// Kodėl prietaisas čia netinka: klaidos kodas arba null
export function netinka(p, k) {
  const z = vietosZona(k), q = PRIET[p]; if (z === null || z === undefined) return null;
  if (z <= 2) { if (q.t === 'lizdas') return 'lizdasZonoje'; if (q.t === 'jungiklis') return 'jungiklisZonoje'; if (q.t === 'dezute') return 'dezuteZonoje'; }
  if (q.ip < REIK_IP[z]) return q.t === 'sviestuvas' ? 'kambarinis' : 'ventBeIP';
  if (z <= 1 && !['ventiliatorius', 'sildytuvas'].includes(q.t)) return 'neleidziama'; if (z === 2 && q.t === 'sviestuvas' && !q.dvi) return 'neleidziama'; return null;
}
const TELPA = { boil: ['A', 'B', 'K2'], dez: ['B2', 'L1', 'C', 'H', 'D', 'K3'], jung: ['L1', 'L2', 'D', 'K1'], lizdas: ['L1', 'L2', 'D', 'K1'], svK: ['A', 'C', 'M', 'K2', 'K3'], svII: ['A', 'C', 'M', 'K2'], ventA: ['A', 'B2', 'C', 'M', 'K2'], ventB: ['A', 'B2', 'C', 'M', 'K2'] };

export const pradine = () => ({
  z0: null, z1: null, z2: null, z3: null, skait: {}, kur: { svK: 'A', lizdas: 'L1', jung: 'L2', dez: 'B2', svII: null, ventA: null, ventB: null, boil: null }, rele: true,
  ilg: true, dusas: null, lemp: false, suv: 'laisvas', elek: false, ged: null, isj: null, ziur: false, z: {},
});
const zonosOk = (s) => s.z0 === 'vidus' && s.z1 === SK.h1 && s.z2 === SK.w2 && s.z3 === SK.w3;
const uzimta = (s, v) => Object.keys(s.kur).find((p) => s.kur[p] === v);
export function bukle(s) {
  const k = new Set(); for (const [p, v] of Object.entries(s.kur)) { const n = v && netinka(p, v); if (n) k.add(n); }
  if (s.ilg) k.add('ilgintuvas'); if (s.kur.lizdas && vietosZona(s.kur.lizdas) === 3 && !s.rele) k.add('beRele');
  if (s.z1 !== null && s.z1 < SK.h1) k.add('aukstis'); if ((s.z1 !== null && s.z1 > SK.h1) || (s.z2 !== null && s.z2 !== SK.w2) || (s.z3 !== null && s.z3 !== SK.w3)) k.add('matmuo');
  return [...k];
}
export const ispejimai = [];

export const daiktai = [
  { id: 'rankos', pav: 'Rankos', apie: 'perkabinti, išnešti' },
  { id: 'juosta', pav: 'Ruletė ir spalvota juosta', apie: 'zonoms žymėti' },
  { id: 'lupa', pav: 'Padidinamasis stiklas', apie: 'etiketėms perskaityti, apžiūrėti neliečiant' },
  { id: 'telefonas', pav: 'Telefonas', apie: 'elektrikui pakviesti' },
];
export const taikiniai = {
  z0: ['Vonios vidus', 'vonia'], z1: ['Erdvė virš vonios', 'vonia'], z2: ['Šalia vonios', 'salia'], z3: ['Toliau nuo vonios', 'praust'],
  ...Object.fromEntries(Object.entries(PRIET).map(([k, p]) => [k, [p.pav, 'stalas']])),
  ...Object.fromEntries(Object.entries(VIETOS).map(([k, v]) => ['v' + k, [v.pav, 'ABB2'.includes(k) ? 'vonia' : ['L1', 'L2', 'C', 'H'].includes(k) ? 'salia' : ['M', 'D'].includes(k) ? 'praust' : 'stalas']])),
  ilg: ['Šildytuvas su ilgintuvu', 'salia'], suv: ['Laidas prie vamzdžio', 'praust'], ciaupas: ['Vonios maišytuvas', 'vonia'], pur: ['Dušo be padėklo planas', 'stalas'], skyd: ['Skydelis koridoriuje', 'stalas'],
};
export const zonos = { vonia: 'Vonia', salia: 'Šalia vonios', praust: 'Praustuvas', stalas: 'Koridorius' };
export const zona = (t, s) => (PRIET[t] && s?.kur[t] ? taikiniai['v' + s.kur[t]][1] : null);

export function galimi(s, d) {
  const t = [];
  if (d === 'juosta') t.push('z0', 'z1', 'z2', 'z3', 'pur');
  if (d === 'lupa') { t.push(...(s.ged ? Object.keys(PRIET).filter((p) => s.kur[p]) : SU_ZYMA), 'suv'); if (s.ged) t.push('ciaupas'); }
  if (d === 'rankos') { t.push(...Object.keys(PRIET).filter((p) => s.ged ? s.kur[p] : TELPA[p].some((v) => !uzimta(s, v))), 'skyd', 'suv'); if (s.ilg) t.push('ilg'); if (s.ged) t.push('ciaupas'); }
  if (d === 'telefonas') t.push(s.ged ? 'skyd' : 'suv');
  return t;
}
export function antri(s, d, t) { return d === 'rankos' && PRIET[t] && !s.ged ? TELPA[t].filter((v) => !uzimta(s, v)).map((v) => 'v' + v) : null; }
export const kodelNe = () => null;
const pas = (pav, variantai, apie) => ({ tipas: 'pasirinkimas', pav, variantai: variantai.map(([v, p, a = '']) => ({ v, pav: p, apie: a })), apie });
const PRIEZ = { persti: ['suvienodinimas', 'Ant vamzdžių gali būti įtampa'], rele: ['dregme', 'Šviestuve drėgmė'], gaubte: ['tarpine', 'Pažeista gaubto tarpinė'], lizdas: ['kaista', 'Lizde drėgmė, kontaktai kaista'], vent: ['variklis', 'Ventiliatoriuje kondensatas'] };
export function parametras(s, v) {
  const { d, t } = v, m = (pav, apie, min, max, zingsnis, pradzia) => ({ tipas: 'slankiklis', pav, apie, min, max, zingsnis, pradzia, vnt: 'm', piesinys: () => '', gyvai: true, mygtukas: 'Klijuoti juostą' });
  if (d === 'juosta') {
    if (t === 'z0') return pas('Kur yra 0 zona?', [['vidus', 'Tik vonios vidus', 'ten, kur telkšo vanduo'], ['visa', 'Visa vonia ir siena virš jos', '']]);
    if (t === 'z1') return m('Iki kokio aukščio klijuosi 1 zonos ribą?', 'Matuojama nuo grindų.', 1.8, 2.6, 0.05, 1.8); if (t === 'z2') return m('Kiek nuo vonios krašto tęsiasi 2 zona?', 'Matuojama į šoną nuo 1 zonos ribos.', 0.2, 1.2, 0.1, 0.2);
    if (t === 'z3') return m('Kiek nuo 2 zonos ribos tęsiasi 3 zona?', 'Matuojama į šoną nuo 2 zonos ribos.', 1, 3, 0.1, 1);
    if (t === 'pur') return pas('Dušas be padėklo krašto neturi. Nuo ko matuosi zonas?', [['trapas', 'Nuo grindų trapo', ''], ['purk', 'Nuo purkštuko centro', ''], ['siena', 'Nuo artimiausios sienos', '']]);
  }
  if (d === 'rankos') {
    if (t === 'ilg') return pas('Koridoriaus ilgintuvu maitinamas šildytuvas. Ką su juo darysi?', [['patraukti', 'Patrauksiu toliau nuo vonios', ''], ['isnesti', 'Ištrauksiu kištuką koridoriuje ir išnešiu', '']]);
    if (t === 'suv' && !s.ged) return pas('Geltonai žalias laidas prie vamzdžio atsilaisvinęs. Ką darysi?', [['palikti', 'Paliksiu: niekas neišsijungė', ''], ['pranesti', 'Neliesiu, pasakysiu elektrikui', '']]);
    if (t === 'skyd' && !s.ged) return pas('Vonios šviestuve perdegė lemputė. Ką darysi pirma?', [['jungikliu', 'Išjungsiu šviesą jungikliu', ''], ['akimis', 'Išjungsiu automatą skydelyje', 'ir pažiūrėsiu, ar lemputė nebedega'], ['automatas', 'Išjungsiu ir užrakinsiu automatą', 'ir indikatoriumi patikrinsiu, ar šviestuve nėra įtampos']]);
    if (t === 'skyd') return pas('Ką išjungsi?', [['vonia', 'Vonios automatą', ''], ['butas', 'Viso buto elektrą', '']]);
    if (t === 'lizdas' && v.t2 && vietosZona(v.t2.slice(1)) === 3) return pas('Iš kokios linijos elektrikas maitins šį lizdą?', [['be', 'Iš linijos be nuotėkio relės', 'ji arčiau'], ['su', 'Iš linijos su 30 mA nuotėkio rele', '']]);
  }
  if (d === 'telefonas' && s.ged) return pas('Ką pasakysi elektrikui?', [PRIEZ[s.ged], ...Object.entries(PRIEZ).filter(([k]) => k !== s.ged && !(['rele', 'gaubte'].includes(k) && ['rele', 'gaubte'].includes(s.ged))).slice(0, 2).map(([, q]) => q)].sort((a, b) => a[0].localeCompare(b[0])));
  return null;
}
export const veiksmazodis = (s, v) => ({ lupa: 'Apžiūrėti', juosta: 'Klijuoti', telefonas: 'Kviesti' })[v.d] || '';

const zv = (z) => (z === null ? 'už zonų' : `${z} zonoje`);
const MATYTI = {
  persti: ['ciaupas', 'Maišytuvas sveikas, bet prausiantis nuo jo peršti. Geltonai žalias laidas prie vamzdžio nutrūkęs. Metalo neliesk.'], rele: ['svII', 'Po šviestuvo gaubtu matyti rasos lašeliai.'], gaubte: ['svII', 'Šviestuvo gaubte telkšo vanduo, tarpinė įtrūkusi.'],
  lizdas: ['lizdas', 'Lizdo plastikas aplink skyles parudavęs.'], vent: ['ventA', 'Ant ventiliatoriaus korpuso ir menčių susikaupė kondensatas.'],
};
export function atlikti(sena, v) {
  const s = kl(sena), iv = [], { d, t, t2, kiek } = v;
  const ne = (tekstas) => ({ s: sena, ivykiai: [{ tipas: 'negalima', tekstas }] }), info = (tekstas) => iv.push({ tipas: 'info', tekstas }), klaida = (id, kita = {}) => iv.push({ tipas: 'klaida', id, ...kita }), ok = () => ({ s, ivykiai: iv });
  if (d === 'juosta') {
    if (t === 'z0') { if (kiek === 'visa') return ne('0 zona – tik ten, kur telkšo vanduo. Siena virš vonios priklauso 1 zonai.'); if (s.z0) return ne('0 zona jau pažymėta.'); s.z0 = kiek; info('0 zona – vonios vidus. Čia tik ne didesnė kaip 12 V kintamoji arba 30 V nuolatinė įtampa ir IP X7 (panardinimui atspari) įranga.'); return ok(); }
    if (t === 'pur') { if (s.dusas === kiek) return ne('Matavimo pradžia jau pažymėta.'); if (kiek !== 'purk') { klaida('dusas'); return ok(); } s.dusas = kiek; info('Zonos matuojamos aplink purkštuko centrą. Atstumus nuo jo elektrikas ima iš taisyklių, čia jų nereikia.'); return ok(); }
    const x = Math.round(kiek * 100) / 100, T = { z1: SK.h1, z2: SK.w2, z3: SK.w3 }[t]; if (s[t] === x) return ne('Juosta jau čia.'); s[t] = x;
    if (x === T) info({ z1: '1 zona – virš vonios iki 2,25 m. Čia krenta vanduo.', z2: '2 zona – dar 0,6 m aplink, iki to paties 2,25 m aukščio. Čia siekia purslai ir ranka iš vonios.', z3: '3 zona – dar 2,4 m. Ji baigiasi ir ties pertvara.' }[t]);
    else if (t === 'z1' && x < T) klaida('aukstis', { rodmuo: `Juosta ${sk(x)} m aukštyje.` }); else klaida('matmuo', { rodmuo: t === 'z1' ? `Juosta ${sk(x)} m aukštyje.` : `Pažymėta ${sk(x)} m.` }); return ok();
  }
  if (d === 'lupa') {
    if (s.ged) { const [kas, ką] = MATYTI[s.ged]; if (!s.isj) return ne('Pirma išjunk elektrą skydelyje. Kol ji įjungta, prie sugedusios įrangos nesiartink.'); if (t === kas || (s.ged === 'persti' && t === 'suv')) { if (s.ziur) return ne(`Jau apžiūrėta: ${ką[0].toLowerCase() + ką.slice(1)}`); s.ziur = true; info(ką); } else info('Čia nieko neįprasto nematyti.'); return ok(); }
    if (t === 'suv') { info(s.suv === 'prijungtas' ? 'Laidas priveržtas prie vamzdžio apkabos.' : 'Geltonai žalias laidas kabo laisvas: per remontą nuimtas nuo vamzdžio ir neprijungtas.'); return ok(); }
    if (s.skait[t]) return ne(`${PRIET[t].pav}: ${PRIET[t].zyma}. Jau perskaityta.`); s.skait[t] = true; const q = PRIET[t]; info(`${q.pav}: ${q.zyma}. ${t === 'svK' ? 'I klasė – korpusą saugo tik apsauginis laidas. ' : t === 'svII' ? 'II klasė – dviguba izoliacija, apsauginio laido nereikia. ' : ''}${q.ip ? 'Antras skaitmuo 4 – atsparus purslams.' : 'Antras skaitmuo 0 – nuo vandens neapsaugotas.'}`); return ok();
  }
  if (d === 'rankos') {
    if (s.ged && t === 'jung') return ne('Jungikliu išjungti neužtenka: jį kas nors gali paspausti, o fazė šviestuve gali likti. Išjunk automatą skydelyje.');
    if (s.ged && t !== 'skyd') { klaida('pats'); return ok(); }
    if (t === 'skyd') {
      if (!s.ged) { if (kiek === 'jungikliu') { klaida('jungiklioUztenka', { efektas: 'smugis' }); return ok(); } if (s.lemp) return ne('Tai jau žinai: automatas, spynelė, indikatorius.'); if (kiek === 'akimis') { klaida('nepatikrinta'); return ok(); } s.lemp = true; info('Automatas išjungtas ir užrakintas. Indikatorius, patikrintas veikiančiame lizde prieš tai ir po to, šviestuve rodo 0 V. Tik dabar galima keisti lemputę – sausomis rankomis ir stovint ne vonioje.'); return ok(); }
      if (s.isj) return ne('Jau išjungta. Įjungs elektrikas, kai sutvarkys.'); if (s.ged === 'persti' && kiek === 'vonia') { klaida('tikVonia'); return ok(); }
      s.isj = kiek; info(kiek === 'butas' ? `Viso buto elektra išjungta.${s.ged === 'persti' ? ' Vandens nenaudok, kol elektrikas neras priežasties.' : ''}` : 'Vonios automatas išjungtas.'); return ok();
    }
    if (t === 'ilg') { if (kiek === 'patraukti') { klaida('ilgintuvas', { rodmuo: 'Laidas siekia vonią ir iš naujos vietos.' }); return ok(); } s.ilg = false; info('Kištukas ištrauktas koridoriuje, šildytuvas ir ilgintuvas išnešti.'); return ok(); }
    if (t === 'suv') { if (s.suv === 'prijungtas') return ne('Elektrikas jį jau prijungė. Nejudink.'); if (kiek === 'palikti') { klaida('suvienodinimas'); return ok(); } if (s.suv === 'pranesta') return ne('Užrašyta. Dabar pakviesk elektriką telefonu.'); s.suv = 'pranesta'; info('Užrašyta elektrikui: prie vamzdžio atsilaisvinęs potencialų suvienodinimo laidas.'); return ok(); }
    if (!t2) return ne('Pasirink vietą, kur maketą perkabinti.');
    const k = t2.slice(1), q = PRIET[t], z = vietosZona(k); if (q.zyma && !s.skait[t]) { klaida('ipNeskaitytas', { rodmuo: `${q.pav}: etiketės dar neperskaitei.` }); return ok(); }
    const n = netinka(t, k); if (n) { klaida(n, { rodmuo: `Vieta „${VIETOS[k].pav.toLowerCase()}“ yra ${zv(z)}.` }); return ok(); }
    if (t === 'lizdas' && z === 3 && kiek === 'be') { klaida('beRele'); return ok(); } s.kur[t] = k; s.elek = false; if (t === 'lizdas') s.rele = true;
    info(`${q.pav} – ${zv(z)}. ${z === null ? (t === 'dez' && k === 'H' ? `Aukščiau kaip ${sk(SK.dez, 1)} m sieninė dėžutė leidžiama.` : 'Čia vanduo jo nepasiekia.') : z === 3 && t === 'lizdas' ? 'Linija turi 30 mA nuotėkio relę.' : `Reikia bent IP X${REIK_IP[z]} – tinka.`}`); return ok();
  }
  if (d === 'telefonas') {
    if (s.ged) {
      if (!s.isj) return ne('Pirma išjunk elektrą skydelyje. Tada skambink.'); if (!s.ziur) return ne('Elektrikas klausia, ką matai. Apžiūrėk neliesdamas – padidinamuoju stiklu.'); if (kiek !== PRIEZ[s.ged][0]) return ne('Elektrikas perklausia: tai nesutampa su tuo, ką matei. Pagalvok dar kartą.');
      s.elek = true; s.ged = null; s.z.sutvarkyta = true; s.isj = null; info('Elektrikas rado gedimą, sutvarkė, išmatavo ir pats įjungė.'); return ok();
    }
    if (s.elek) return ne('Elektrikas jau patikrino.'); if (s.suv === 'laisvas') return ne('Elektrikas klausia, ką patikrinti. Pirma apžiūrėk laidą prie vamzdžio ir nuspręsk, ką su juo daryti.');
    s.suv = 'prijungtas'; s.elek = true; info('Elektrikas prijungė potencialų suvienodinimo laidą prie metalinių dalių, išmatavo ir išbandė 30 mA relę.'); return ok();
  }
  return ne('Su šiuo daiktu čia nieko nepadarysi.');
}

export const klaidos = {
  lizdasZonoje: { pav: 'Lizdas arti vonios', kritine: true, pasekme: 'Iš vonios pasiekiamas lizdas ar į jį įjungtas prietaisas gali mirtinai nutrenkti.', kodel: 'Šlapia oda srovę praleidžia daug geriau, o 0–2 zonose vanduo ir purslai lizdą pasiekia.', taisyti: 'Lizdas leidžiamas tik 3 zonoje su 30 mA apsauga arba už vonios. Perkelia elektrikas, išjungęs automatą.' },
  jungiklisZonoje: { pav: 'Jungiklis pasiekiamas iš vonios', kritine: true, pasekme: 'Paspaudus šlapia ranka gali nutrenkti.', kodel: 'Vanduo pro klavišo plyšius patenka prie gnybtų.', taisyti: 'Perkelk jungiklį už zonų arba už durų.' },
  dezuteZonoje: { pav: 'Jungiamoji dėžutė vonios zonoje', kritine: true, pasekme: 'Dėžutėje kaupiasi drėgmė, atsiranda nuotėkis, ir jungtys gali kaisti.', kodel: '0–2 zonose jungčių būti negali.', taisyti: 'Elektrikas perkelia jungtis už zonų arba į dėžutę ne žemiau kaip 2,4 m.' },
  kambarinis: { pav: 'Kambarinis šviestuvas prie vonios', kritine: true, pasekme: 'Vanduo ir garai patenka į vidų, metalinis korpusas gali gauti įtampą.', kodel: 'IP 20 reiškia, kad nuo vandens apsaugos nėra.', taisyti: 'Čia reikia tinkamo IP šviestuvo. Keičia elektrikas.' },
  ventBeIP: { pav: 'Ventiliatorius be apsaugos nuo vandens', pasekme: 'Kondensatas sugadina variklį, o korpuse gali atsirasti įtampa.', kodel: 'IP 20 prietaisas skirtas sausai patalpai.', taisyti: '1 ir 2 zonoje reikia bent IP X4, 3 zonoje – bent IP X1. Paimk kitą ventiliatorių.' },
  neleidziama: { pav: 'Tokia įranga šioje zonoje neleidžiama', pasekme: 'Šviestuvą virš vonios tiesiogiai aptaško vanduo, o žmogus jį pasiekia šlapia ranka.', kodel: '1 zonoje leidžiami tik stacionarūs vandens šildytuvai, ištraukiamoji ventiliacija ir saugios įtampos įranga. Vien IP žymens neužtenka.', taisyti: 'II klasės IP X4 šviestuvą kabink 2 zonoje arba toliau.' },
  ipNeskaitytas: { pav: 'IP žymuo neperskaitytas', pasekme: 'Prietaisas gali netikti zonai, o iš išvaizdos to nepamatysi.', kodel: 'Apie apsaugą nuo vandens pasako tik antras IP skaitmuo etiketėje.', taisyti: 'Pirma padidinamuoju stiklu perskaityk etiketę.' },
  ilgintuvas: { pav: 'Ilgintuvas ir nešiojamas šildytuvas vonioje', kritine: true, pasekme: 'Įkritęs į vandenį prietaisas užmuša.', kodel: 'Nešiojamas prietaisas zonų nesilaiko: laidas leidžia jį nusinešti prie pat vandens.', taisyti: 'Ištrauk kištuką koridoriuje ir išnešk. Vonioje naudok tik stacionarius, čia leistinus prietaisus.' },
  beRele: { pav: 'Vonios lizdas be nuotėkio apsaugos', kritine: true, pasekme: 'Prietaisui sugedus srovė tekės per žmogų, o automatas to nepastebės.', kodel: 'Žmogui pavojinga srovė automatui per maža. Ją pastebi tik nuotėkio relė, ne didesnė kaip 30 mA.', taisyti: 'Lizdą maitink tik iš linijos su 30 mA rele. Ją įrengia elektrikas.' },
  aukstis: { pav: 'Zonos riba per žemai', pasekme: 'Prietaisas virš juostos atrodo saugus, nors iš tikrųjų kabo zonoje.', kodel: 'Zona turi ne tik plotį, bet ir aukštį: iš vonios ranka ir dušo žarna siekia aukštai.', taisyti: 'Ribą klijuok 2,25 m aukštyje nuo grindų.' },
  matmuo: { pav: 'Zonos riba ne ten', pasekme: 'Pagal tokią ribą įranga atsidurtų ne savo zonoje.', kodel: 'Zonų matmenys nustatyti taisyklėse, jų iš akies parinkti negalima.', taisyti: '1 zona – iki 2,25 m aukščio, 2 zona – dar 0,6 m į šoną, 3 zona – dar 2,4 m.' },
  dusas: { pav: 'Dušo zonos matuotos ne nuo purkštuko', pasekme: 'Zona pažymėta šalia tikrosios, ir lizdas gali atsidurti purslų vietoje.', kodel: 'Be padėklo nėra krašto, nuo kurio matuoti. Vanduo sklinda nuo purkštuko.', taisyti: 'Matuok nuo purkštuko centro, atstumus imk iš taisyklių. Abejodamas klausk elektriko.' },
  jungiklioUztenka: { pav: 'Pasitikėta vien jungikliu', kritine: true, pasekme: 'Keičiant lemputę gali nutrenkti.', kodel: 'Kas nors gali paspausti jungiklį, o blogai sujungus fazė lieka šviestuve ir jį išjungus.', taisyti: 'Skydelyje išjunk ir užrakink automatą, tada indikatoriumi patikrink, ar šviestuve nėra įtampos.' },
  nepatikrinta: { pav: 'Nepatikrinta, ar šviestuve tikrai nėra įtampos', kritine: true, pasekme: 'Jei išjungtas ne tas automatas arba jį kas nors vėl įjungs, keičiant lemputę nutrenks.', kodel: 'Perdegusi lemputė nešviečia ir su įtampa, todėl iš jos nieko nesužinosi. Įtampą parodo tik patikrintas indikatorius.', taisyti: 'Išjunk automatą, užrakink jį ir indikatoriumi patikrink, ar šviestuve nėra įtampos.' },
  tikVonia: { pav: 'Išjungtas tik vonios automatas', kritine: true, pasekme: 'Ant vamzdžių gali likti įtampa, ir palietus čiaupą nutrenktų.', kodel: 'Nežinai, kuris buto prietaisas sugedęs: įtampa vamzdžiais ateina ir iš kitų patalpų.', taisyti: 'Išjunk viso buto elektrą, vandens nenaudok ir kviesk elektriką.' },
  suvienodinimas: { pav: 'Paliktas neprijungtas suvienodinimo laidas', kritine: true, pasekme: 'Sugedus prietaisui, tarp vamzdžio ir vonios atsirastų pavojinga įtampa.', kodel: 'Šis laidas sujungia metalines dalis, kad tarp jų nebūtų įtampos. Kad jo trūksta, nematyti, kol nesugenda prietaisas.', taisyti: 'Pats neveržk. Pakviesk elektriką: jis prijungs ir išmatuos.' },
  pats: { pav: 'Lįsta prie sugedusios įrangos pačiam', kritine: true, pasekme: 'Drėgna sugedusi įranga gali turėti įtampą ir ant korpuso.', kodel: 'Vonios elektros darbus turi atlikti ar patikrinti atestuotas elektrikas.', taisyti: 'Išjunk elektrą skydelyje, apžiūrėk neliesdamas ir pakviesk elektriką.' },
};

const V = (d, t, t2, kiek) => ({ d, t, ...(t2 && { t2 }), ...(kiek !== undefined && { kiek }) });
const gerai = (s, p) => !(s.kur[p] && netinka(p, s.kur[p]));
const teisetos = (p, be) => TELPA[p].filter((k) => k !== be && !netinka(p, k));
// Kaip pakabinti p į vieną iš vt; jei visos užimtos, pirma atlaisvina vietą (ieško į plotį)
function kabinti(s, p, vt) {
  if (PRIET[p].zyma && !s.skait[p]) return V('lupa', p);
  const eile = vt.map((k) => ({ k, p })), matyta = new Set(vt);
  for (const { k, p: q } of eile) {
    const kas = uzimta(s, k); if (!kas) return PRIET[q].zyma && !s.skait[q] ? V('lupa', q) : V('rankos', q, 'v' + k, q === 'lizdas' && vietosZona(k) === 3 ? 'su' : undefined);
    if (kas !== p) for (const n of teisetos(kas, k)) if (!matyta.has(n)) { matyta.add(n); eile.push({ k: n, p: kas }); }
  }
  return null;
}
const SPR = { svK: ['K2', 'K3'], lizdas: ['D', 'K1'], jung: ['K1', 'D'], dez: ['H', 'K3'], boil: ['B'], ventA: ['A', 'C'], svII: ['C', 'M'] };
const kabo = (s, p, z) => !!s.kur[p] && z.includes(vietosZona(s.kur[p])) && gerai(s, p);
const Z = {
  z0: { id: 'z0', nr: [1], pav: 'Pažymėk 0 zoną', zona: 'vonia', ka: 'Spalvota juosta pažymėk vonios vidų – ten, kur telkšo vanduo.', kodel: 'Čia žmogus yra vandenyje, todėl pavojus didžiausias.', tikrinti: 'Pažymėtas tik vonios vidus.', atlikta: (s) => s.z0 === 'vidus', kitas: () => V('juosta', 'z0', null, 'vidus') },
  z1: { id: 'z1', nr: [2], pav: 'Pažymėk 1 zoną', zona: 'vonia', ka: 'Ant sienos virš vonios priklijuok ribą 2,25 m aukštyje nuo grindų.', kodel: 'Čia vanduo patenka tiesiogiai, o ranka ir dušo žarna siekia aukštai.', tikrinti: 'Riba – 2,25 m nuo grindų, per visą vonios ilgį.', atlikta: (s) => s.z1 === SK.h1, kitas: () => V('juosta', 'z1', null, SK.h1) },
  z2: { id: 'z2', nr: [3], pav: 'Pažymėk 2 zoną', zona: 'salia', ka: 'Nuo vonios krašto atmatuok 0,6 m į šoną ir priklijuok juostą.', kodel: 'Čia krenta purslai, ir žmogus prietaisus pasiekia tiesiai iš vonios.', tikrinti: 'Ruletė rodo 0,6 m nuo vonios krašto.', atlikta: (s) => s.z2 === SK.w2, kitas: () => V('juosta', 'z2', null, SK.w2) },
  z3: { id: 'z3', nr: [4], pav: 'Pažymėk 3 zoną', zona: 'praust', ka: 'Nuo 2 zonos ribos atmatuok dar 2,4 m.', kodel: 'Tik čia, ir tik su nuotėkio apsauga, vonioje gali būti lizdas.', tikrinti: 'Nuo 2 zonos ribos – 2,4 m. Pertvara zoną nukerta: už jos jau koridorius.', atlikta: (s) => s.z3 === SK.w3, kitas: () => V('juosta', 'z3', null, SK.w3) },
  etiketes: { id: 'etiketes', nr: [6], pav: 'Perskaityk etiketes', zona: 'stalas', ka: 'Padidinamuoju stiklu perskaityk abiejų šviestuvų, abiejų ventiliatorių ir vandens šildytuvo IP žymenis.', kodel: 'IP – apsaugos žymuo: pirmas skaitmuo – nuo dulkių ir pirštų, antras – nuo vandens, X – skaitmuo nenurodytas. Antras: 0 – neatsparus, 4 – atsparus purslams, 7 – panardinimui.', tikrinti: 'Žinai penkių prietaisų antrą IP skaitmenį.', atlikta: (s) => SU_ZYMA.every((k) => s.skait[k]), kitas: (s) => V('lupa', SU_ZYMA.find((k) => !s.skait[k])) },
  iskelti: { id: 'iskelti', nr: [5], pav: 'Iškelk, kas zonose draudžiama', zona: 'salia', ka: 'Išnešk šildytuvą su ilgintuvu. Lizdą perkelk prie praustuvo, į liniją su 30 mA rele, jungiklį ir kambarinį šviestuvą – į koridorių, dėžutę – aukščiau kaip 2,4 m.', kodel: '0–2 zonose lizdų, jungiklių ir jungiamųjų dėžučių būti negali: drėgmė sukelia nuotėkį ir smūgį. Zona baigiasi ties 2,25 m, bet sieninei dėžutei reikia dar daugiau – 2,4 m.', tikrinti: '0–2 zonose neliko nė vieno lizdo, jungiklio ar dėžutės.', atlikta: (s) => !s.ilg && ['lizdas', 'jung', 'dez', 'svK', 'ventB'].every((p) => gerai(s, p)) && s.rele,
    kitas: (s) => { if (s.ilg) return V('rankos', 'ilg', null, 'isnesti'); const p = ['lizdas', 'jung', 'dez', 'svK', 'ventB'].find((q) => !gerai(s, q)); return kabinti(s, p, SPR[p] || ['K2', 'M']); } },
  sukabinti: { id: 'sukabinti', nr: [6], pav: 'Sukabink tinkamus prietaisus', zona: 'vonia', ka: 'Vandens šildytuvą pakabink 1 zonoje, IP 44 ventiliatorių – 1 arba 2, o II klasės IP 44 šviestuvą – 2 arba 3 zonoje.', dabar: (s) => { const v = Z.sukabinti.kitas(s); return v?.d === 'rankos' && v.t2 ? `Rankomis perkabink: ${PRIET[v.t].pav.toLowerCase()}. Tinkama vieta – ${VIETOS[v.t2.slice(1)].pav[0].toLowerCase() + VIETOS[v.t2.slice(1)].pav.slice(1)} (${zv(vietosZona(v.t2.slice(1)))}).` : null; }, kodel: '1 zonoje leidžiami stacionarus šildytuvas ir ventiliacija, bent IP X4. II klasės šviestuvas leidžiamas tik nuo 2 zonos.', tikrinti: 'Kiekvieno prietaiso žymuo tinka jo zonai.', atlikta: (s) => kabo(s, 'boil', [1]) && kabo(s, 'ventA', [1, 2]) && kabo(s, 'svII', [2, 3]), kitas: (s) => { const p = !kabo(s, 'boil', [1]) ? 'boil' : !kabo(s, 'ventA', [1, 2]) ? 'ventA' : 'svII'; return kabinti(s, p, SPR[p]); } },
  dusas: { id: 'dusas', nr: [7], pav: 'Dušas be padėklo', zona: 'stalas', ka: 'Koridoriaus sienoje kabo dušo be padėklo planas. Juosta pažymėk tašką, nuo kurio matuosi zonas.', kodel: 'Be padėklo nėra krašto, nuo kurio matuoti.', tikrinti: 'Pažymėtas purkštuko centras. Atstumus nuo jo elektrikas ima iš taisyklių.', atlikta: (s) => s.dusas === 'purk', kitas: () => V('juosta', 'pur', null, 'purk') },
  lempute: { id: 'lempute', nr: [], pav: 'Perdegė lemputė', zona: 'stalas', ka: 'Prie skydelio nuspręsk, ką išjungti prieš keičiant vonios lemputę.', kodel: 'Jungiklį kas nors gali paspausti, o šviestuve gali likti įtampa.', tikrinti: 'Automatas išjungtas ir užrakintas, indikatorius šviestuve rodo 0 V. Pati lemputė nieko neparodo: ji perdegusi.', atlikta: (s) => s.lemp, kitas: () => V('rankos', 'skyd', null, 'automatas') },
  elektrikas: { id: 'elektrikas', nr: [8], pav: 'Patikrink potencialų suvienodinimą su elektriku', zona: 'praust', ka: 'Po praustuvu apžiūrėk geltonai žalią laidą prie vamzdžio, nuspręsk, ką su juo daryti, ir pakviesk elektriką.', kodel: 'Metaliniai vamzdžiai gali gauti įtampą. Šis laidas ir nuotėkio relė pavojų sumažina.', tikrinti: 'Elektrikas prijungė laidą, išmatavo ir išbandė relę.', atlikta: (s) => s.elek && s.suv === 'prijungtas', kitas: (s) => (s.suv === 'laisvas' ? V('rankos', 'suv', null, 'pranesti') : V('telefonas', 'suv')) },
};
export const zingsniai = Object.values(Z);

const gIsj = { id: 'gIsj', nr: [], pav: 'Išjunk elektrą', zona: 'stalas', ka: 'Skydelyje išjunk vonios automatą. Jei peršti nuo vandens ar metalo – viso buto elektrą.', kodel: 'Kol nežinai, kas sugedo, įtampa gali būti ir ten, kur jos nelauki.', tikrinti: 'Svirtelė apačioje.', atlikta: (s) => !!s.isj || !!s.z.sutvarkyta, kitas: (s) => V('rankos', 'skyd', null, s.ged === 'persti' ? 'butas' : 'vonia') };
const gZiur = { id: 'gZiur', nr: [], pav: 'Apžiūrėk neliesdamas', zona: 'salia', ka: 'Padidinamuoju stiklu apžiūrėk įtariamą vietą. Rankomis neliesk.', kodel: 'Elektrikui padės tikslus pasakojimas, o liesti sugedusią įrangą pavojinga.', tikrinti: 'Žinai, ką matei.', atlikta: (s) => s.ziur, kitas: (s) => V('lupa', MATYTI[s.ged][0]) };
const gEl = { id: 'gEl', nr: [8], pav: 'Pakviesk elektriką', zona: 'stalas', ka: 'Paskambink elektrikui ir pasakyk, ką matei. Elektros iki jo neįjunk.', kodel: 'Vonios elektros darbus turi atlikti ar patikrinti atestuotas elektrikas.', tikrinti: 'Elektrikas rado priežastį, sutvarkė ir pats įjungė.', atlikta: (s) => !!s.z.sutvarkyta, kitas: (s) => V('telefonas', 'skyd', null, PRIEZ[s.ged][0]) };
const g = (id, pozymis, priezastis, taisymas, kur) => ({ id, pozymis, priezastis, taisymas, kur, uzduotis: 'Išjunk, apžiūrėk neliesdamas ir pakviesk elektriką. Pats nieko neardyk.', zingsniai: [gIsj, gZiur, gEl], paruosti: (s) => { s.ged = id; s.isj = null; s.ziur = false; s.elek = false; s.z = {}; return s; } });
export const gedimai = [
  g('persti', 'Prausiantis nuo čiaupo ir vandens „peršti“.', 'Ant vamzdžių yra įtampa: sugedęs prietaisas arba nutrūkęs potencialų suvienodinimo laidas.', 'Vandens nenaudoti, išjungti viso buto elektrą ir iškart kviesti elektriką.', 'vonia'),
  g('rele', 'Įjungus vonios šviesą iššoka nuotėkio relė.', 'Šviestuve susikaupė drėgmė.', 'Išjungti ir laikyti išjungtą, kol elektrikas išdžiovins ar pakeis šviestuvą.', 'salia'),
  g('gaubte', 'Vonios šviestuvas šviečia blausiai, po juo laša.', 'Gaubte vanduo: pažeista tarpinė.', 'Išjungti automatą, šviestuvą pakeičia elektrikas.', 'salia'),
  g('lizdas', 'Prie praustuvo įjungus plaukų džiovintuvą kvepia degėsiais.', 'Lizdas parudavęs: drėgmė, blogas kontaktas ir kaitimas.', 'Nebenaudoti, išjungti automatą ir kviesti elektriką.', 'praust'),
  g('vent', 'Ventiliatorius ūžia, o garai nesitraukia.', 'Kondensatas ventiliatoriaus variklyje.', 'Išjungti. Valo ar keičia elektrikas.', 'vonia'),
];
export default { kodas: 'E6', pradine, daiktai, taikiniai, zonos, zona, galimi, kodelNe, antri, parametras, veiksmazodis, antriVisi: true, atlikti, bukle, ispejimai, klaidos, zingsniai, gedimai };
