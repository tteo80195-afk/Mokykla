// KOKYBĖ: nepriklausomas atsitiktinių veiksmų testas (be naršyklės). node tests/kokybe-atsitiktinis.mjs [S1|E1|S2|E2|S3|S4|S5|S6|E3|E4|E5|E6|P1|L1] [epizodų] [sėkla]
// Veiksmai – tik tie, kuriuos leidžia sąsaja (galimi / antri / parametras). Kritinė klaida atsukama, kaip sąsajoje.
// (A) niekas nelūžta; (B) iš kiekvienos naujos būsenos „su pagalba“ kelias pasiekia pabaigą (rodomas žingsnis nėra nei „negalima“, nei klaida);
// (C) klaidos kodas visada aprašytas; (D) „baigta be klaidų“ būsenoje nėra bukle() likučių; (E) saugos / pabaigos taisyklės;
// (F) pagalbos siūlomą veiksmą sąsaja tikrai leidžia atlikti; (G) „su pagalba“ išveda ir iš būsenos po pavojingos klaidos
// (ją palieka puslapio perkrovimas ar etapo keitimas, kol klaidos langas neatsakytas).
// SVARIAI=1 – atsukama kiekviena klaida (kaip „su pagalba“ etape); DUMP=1 – parodo būsenas, kuriose pagalba siūlo neleidžiamą veiksmą.
import { kelias } from '../src/variklis/variklis.js';

const kodai = process.argv[2] ? [process.argv[2]] : ['S1', 'E1'], N = +process.argv[3] || 1500, SEKLA = +process.argv[4] || 1;
// (E) saugos ir pabaigos taisyklės – surašytos čia nepriklausomai nuo pamokos kodo
const skiriasi = (a, b, raktai) => raktai.filter((k) => JSON.stringify(a[k]) !== JSON.stringify(b[k]));
const TAISYKLES = {
  S1: {
    zingsnis(a, b, v, kl) {
      const o = [];
      if (a.dubuo > 0 && ((a.vozt && !b.vozt) || (a.vverzle !== null && b.vverzle === null)) && !kl.length) o.push('dugno vožtuvas ardomas, kai praustuve stovi vanduo – jokios pasekmės');
      for (const p of ['K', 'S']) if (a.zv[p] && !b.zv[p] && a.vent[a.zv[p].kur] > 0 && !kl.length) o.push('žarnelė atjungta nuo atsukto ventilio be klaidos');
      return o;
    },
    pabaiga(s) {
      const o = [];
      if (s.dubuo > 0) o.push('pamoka baigta su pilnu praustuvu');
      if (!s.puodas) o.push('pamoka baigta, o sifono dugnas nusuktas');
      if (s.svirtis) o.push('pamoka baigta su atsuktu maišytuvu');
      if (!s.sif || s.sif.tiesus) o.push('pamoka baigta be sifono');
      for (const p of ['K', 'S']) if (!s.zv[p] || s.zv[p].kur !== p || s.gt[p] !== 'sveika') o.push('pamoka baigta su blogai prijungta žarnele');
      return o;
    },
    keitimas: ['ml', 'pad', 'ideta', 'tvirt', 'gt', 'zv', 'vt', 'vozt', 'vverzle', 'kug', 'sif', 'puodas'],
    patikra: (v) => v.t === 'palauk',
  },
  E1: {
    naujas: () => ({ sek: {} }),
    zingsnis(a, b, v, kl, T) {
      const o = [], saugu = !a.automatas && a.uzraktas && a.patikra.pries && a.patikra.LN && a.patikra.LPE && a.patikra.NPE && a.patikra.po;
      const eile = T.sek.pries && T.sek.LN && T.sek.LPE && T.sek.NPE && T.sek.po;
      const laidai = skiriasi(a, b, ['jungtys', 'galai', 'jung', 'svies', 'izol', 'sukta']);
      if (laidai.length && !saugu && !kl.length) o.push(`laidai keičiami (${laidai.join(',')}) neatlikus atjungimo / spynelės / indikatoriaus – be klaidos`);
      else if (laidai.length && !eile && !kl.length) o.push('dirbama prie laidų, kai įtampos nebuvimas tikrintas dar neužrakinus automato (arba po patikros spynelė buvo nuimta) – be klaidos');
      // savas eiliškumo sekimas: indikatorių patikrinti galima bet kada prieš matuojant, bet trys matavimai ir patikra po jų
      // galioja tik atlikti, kai automatas jau išjungtas IR užrakintas (nuėmus spynelę viskas kartojama)
      if (b.automatas || !b.uzraktas) T.sek = { pries: T.sek.pries };
      if (v.d === 'indikatorius' && v.t === 'lizdas') { if (a.rele && a.autB) { if (T.sek.LN && T.sek.LPE && T.sek.NPE) T.sek.po = true; else T.sek.pries = true; } }
      else if (v.d === 'indikatorius' && !a.automatas && a.uzraktas) {
        if (T.sek.pries) for (const k of ['LN', 'LPE', 'NPE']) if (b.patikra[k]) { const p = [v.t, v.t2].map((w) => w.slice(1)).sort().join('+'); if (p === { LN: 'L+N', LPE: 'L+PE', NPE: 'N+PE' }[k]) T.sek[k] = true; }
      }
      const atverta = ['dangtis', 'idetas', 'remelis', 'gaubtas'].filter((k) => a[k] && !b[k]);
      if (atverta.length && (a.automatas || !a.uzraktas) && !kl.length) o.push(`atidaroma (${atverta.join(',')}) neatjungus ar neužrakinus – be klaidos`);
      return o;
    },
    pabaiga(s) {
      const o = [], yra = (...w) => s.jungtys.some((g) => g.length === w.length && w.every((x) => g.includes(x)));
      if (!(yra('tPE', 'sPE', 'jPE') && yra('tN', 'sN') && yra('tL', 'jL') && yra('j1', 'sL'))) o.push('pamoka baigta su neteisingais sujungimais dėžutėje');
      if (!(s.jung.L === 'jgL' && s.jung[1] === 'jg1')) o.push('pamoka baigta su neteisingu jungikliu');
      if (!(s.svies.L === 'svL' && s.svies.N === 'svN' && s.svies.PE === 'svPE')) o.push('pamoka baigta su neteisingu šviestuvu');
      if (!(s.izol.jP && s.izol.jgP && s.izol.jgPE)) o.push('pamoka baigta su neizoliuotu atsarginiu galu');
      if (!(s.dangtis && s.idetas && s.remelis && s.gaubtas)) o.push('pamoka baigta, o kažkas neuždaryta');
      if (s.uzraktas) o.push('pamoka baigta su spynele');
      return o;
    },
    keitimas: [], patikra: () => false,
  },
  S2: {
    // STANDARTAS: pirmiau užsukti vandenį ir nuleisti slėgį, pabaigoje – sandarumo bandymas
    zingsnis(a, b, v, kl) {
      const o = [], linija = (s) => JSON.stringify([s.jung?.K ?? null, s.jung?.D ?? null, s.B, s.srieg, s.sen.pj]);
      if (linija(a) !== linija(b) && (a.iv || a.bar > 0) && !kl.length) o.push(`linijos jungtis keičiama (${v.d}→${v.t}) ${a.iv ? 'neužsukus vandens' : 'nenuleidus slėgio'} – be klaidos`);
      const baigta = (s) => s.jung?.K?.n > 0 && s.jung?.D?.n > 0 && !!s.B && s.srieg;
      if (!a.iv && b.iv && !kl.length && !(baigta(a) && a.band.s30 && a.band.s120)) o.push('vanduo atsuktas į nebaigtą ar neišbandytą liniją – be klaidos');
      if (!a.apd && b.apd && !kl.length && !(a.band.s30 && a.band.s120)) o.push('jungtys uždengtos be slėgio bandymo – be klaidos');
      if (!a.pomp && b.pomp && a.iv) o.push('pompa prijungta neužsukus linijos ventilio');
      return o;
    },
    pabaiga(s) {
      const o = [];
      if (!(s.band.pr && s.band.s30 && s.band.s120)) o.push('pamoka baigta be viso slėgio bandymo');
      if (!s.iv || s.pomp) o.push('pamoka baigta su užsuktu vandeniu ar prijungta pompa');
      if (!s.bandyta) o.push('pamoka baigta nepaleidus vandens pro naują ventilį');
      if (s.apd !== 'dureles') o.push('pamoka baigta be revizijos durelių');
      for (const k of ['K', 'D']) { const g = s.jung?.[k]; if (!g || g.ist < 90 || g.n !== 1 || g.ziaunos !== 'U16' || g.zal) o.push('pamoka baigta su bloga presuota jungtimi'); }
      if (s.jung?.sis !== 'sava') o.push('pamoka baigta su kitos sistemos mova');
      if (!s.B || s.B.ist < 90 || s.B.zal || s.B.sukta < 0.75 || s.B.sukta > 1.25 || !(s.n.zied >= 0.5 && s.n.zied <= 1) || !s.srieg) o.push('pamoka baigta su bloga užveržiama jungtimi');
      if (s.laik.l1 !== 'laisvai' || s.laik.l2 !== 'laisvai') o.push('pamoka baigta su blogais laikikliais');
      if (s.n.luzes || !(Math.abs(s.sen.pj) <= 3) || !(Math.abs(s.n.pj) <= 3)) o.push('pamoka baigta su blogai paruoštu vamzdžiu');
      return o;
    },
    keitimas: [], patikra: () => false,
    keista: (a, b) => JSON.stringify([a.jung?.K ?? null, a.jung?.D ?? null, a.B, a.srieg, a.sen.pj]) !== JSON.stringify([b.jung?.K ?? null, b.jung?.D ?? null, b.B, b.srieg, b.sen.pj]),
    isbandyta: (a, b) => !a.band.s120 && b.band.s120, testas: 'slėgio bandymo',
  },
  E2: {
    naujas: () => ({ sek: {}, liesta: false }),
    zingsnis(a, b, v, kl, T) {
      const o = [], saugu = !a.autB && a.uzraktas === 'B' && a.patikra.pries && a.patikra.LN && a.patikra.LPE && a.patikra.NPE && a.patikra.po;
      // savas eiliškumo sekimas: matavimai galioja tik atlikti, kai automatas jau išjungtas IR užrakintas
      const eile = T.sek.pries && T.sek.LN && T.sek.LPE && T.sek.NPE && T.sek.po;
      const laidai = skiriasi(a, b, ['jungtys', 'liz', 'tilt', 'sukta', 'galai', 'kab', 'apv', 'mech']);
      const idetas = !a.idetas && b.idetas;
      if ((laidai.length || idetas) && !kl.length) {
        const kas = laidai.length ? laidai.join(',') : 'mechanizmas';
        if (!saugu) o.push(`laidai keičiami (${kas}) neatlikus atjungimo / spynelės / indikatoriaus – be klaidos`);
        else if (!eile) o.push('dirbama prie laidų, kai įtampos nebuvimas tikrintas dar neužrakinus automato (arba po patikros spynelė buvo nuimta) – be klaidos');
      }
      if ((laidai.length || idetas)) T.liesta = true;
      const atverta = [a.remelis && !b.remelis && 'rėmelis', a.idetas && !b.idetas && 'mechanizmas', !a.vieta && b.vieta && 'dangtelis'].filter(Boolean);
      if (atverta.length && (a.autB || a.uzraktas !== 'B') && !kl.length) o.push(`atidaroma (${atverta.join(',')}) neatjungus ar neužrakinus – be klaidos`);
      if (!a.autB && b.autB && !kl.length) {
        if (!b.remelis) o.push('įjungta atviram lizdui – be klaidos');
        else if (T.liesta && !b.elek) o.push('po darbo prie laidų įjungta be elektriko patikros – be klaidos');
      }
      // sekimas po veiksmo: indikatorių patikrinti galima bet kada prieš matuojant, matavimai ir patikra po jų – tik užrakinus
      if (b.autB || b.uzraktas !== 'B') T.sek = { pries: T.sek.pries };
      if (v.d === 'indikatorius' && v.t === 'veikia') { if (a.rele && a.autC) { if (T.sek.LN && T.sek.LPE && T.sek.NPE) T.sek.po = true; else T.sek.pries = true; } }
      else if (v.d === 'indikatorius' && !a.autB && a.uzraktas === 'B') {
        if (T.sek.pries) for (const k of ['LN', 'LPE', 'NPE']) if (b.patikra[k] && [v.t, v.t2].map((w) => w.slice(1)).sort().join('+') === { LN: 'L+N', LPE: 'L+PE', NPE: 'N+PE' }[k]) T.sek[k] = true;
      }
      return o;
    },
    pabaiga(s) {
      const o = [], yra = (...w) => s.jungtys.some((g) => g.length === w.length && w.every((x) => g.includes(x)));
      if (!(yra('tPE', 'oPE', 'pPE') && yra('tN', 'oN', 'pN') && yra('tL', 'oL', 'pL'))) o.push('pamoka baigta su neteisingais sujungimais dėžutėje');
      if (!(s.liz.L === 'pL' && s.liz.N === 'pN' && s.liz.PE === 'pPE') || s.tilt || !s.sukta || s.mech !== 'naujas') o.push('pamoka baigta su blogai prijungtu lizdu');
      if (!(s.galai >= 10 && s.galai <= 12) || s.kab !== '3x') o.push('pamoka baigta su blogais galais ar kabeliu');
      if (!(s.remelis && s.idetas && s.sudeta === 'lankais' && s.lygu && s.prisukta)) o.push('pamoka baigta, o lizdas neuždarytas');
      if (!(s.elek && s.itampa && s.bandyta.T && s.bandyta.atstatyta)) o.push('pamoka baigta be elektriko matavimų ar relės T bandymo');
      if (!s.autB || !s.rele) o.push('pamoka baigta su išjungta grandine ar rele');
      if (s.uzraktas) o.push('pamoka baigta paliekant spynelę ant kito automato (ta grandinė lieka išjungta)');
      if (s.vieta !== 'b') o.push('pamoka baigta netinkamoje vietoje');
      return o;
    },
    keitimas: [], patikra: () => false,
  },
  S3: {
    zingsnis(a, b, v, kl) {
      const o = [], vamzdynas = skiriasi(a, b, ['ivest', 'sif', 'wcd', 'tris', 'prav']);
      if (vamzdynas.length && a.iv && !kl.length) o.push(`vamzdynas ardomas ar jungiamas (${vamzdynas.join(',')}; ${v.d}→${v.t}) neužsukus vandens – be klaidos`);
      if (!a.apd && b.apd && !kl.length && !(a.band.vanduo && a.band.wc && a.band.A && a.band.P)) o.push('vamzdžiai uždengti be sandarumo bandymo – be klaidos');
      return o;
    },
    pabaiga(s) {
      const o = [], n = s.nuol / 2;
      if (!(s.band.vanduo && s.band.wc && s.band.A && s.band.P)) o.push('pamoka baigta be viso sandarumo bandymo');
      if (s.apd !== 'dureles') o.push('pamoka baigta be revizijos durelių');
      if (!(s.trasa === 'tiesi' && (s.dn === 40 || s.dn === 50) && s.wcd === 110)) o.push('pamoka baigta su bloga trasa ar skersmeniu'); // DN 40 arba 50: STR 2.07.01, docs/reports/faktai.md 4–5 p.
      if (!(Math.abs(s.pj) <= 3 && s.nusk && s.ziedas && s.tepta && s.ivest && s.tarp >= 5 && s.tarp <= 20)) o.push('pamoka baigta su bloga mova');
      if (!((s.tris === '45' || s.tris === '87') && s.prav === 'uzsukta' && s.a1 === 'tvirta' && s.a2 === 'slanki')) o.push('pamoka baigta su blogu trišakiu, pravala ar apkabomis');
      if (!(n >= 1.8 && n <= 4.4)) o.push('pamoka baigta su blogu nuolydžiu');
      if (s.sif !== 75 || s.vozt !== 'stacias') o.push('pamoka baigta su blogu sifonu ar vėdinimu');
      return o;
    },
    keitimas: [], patikra: () => false,
    // po bet kokio vamzdyno pakeitimo sandarumo bandymas turi būti kartojamas
    keista: (a, b) => ['ivest', 'sif', 'wcd', 'tris', 'prav', 'tarp', 'nuol', 'ziedas', 'tepta', 'vozt'].some((k) => a[k] !== b[k]),
    isbandyta: (a, b) => { const v = (s) => s.band.vanduo && s.band.wc && s.band.A && s.band.P; return !v(a) && v(b); }, testas: 'sandarumo bandymo',
  },
  E3: {
    // stendas be įtampos: tikrinama, kad elektriko parašas galimas tik ant teisingo ir pilno skaičiavimo
    zingsnis(a, b) {
      const o = [];
      if (!a.elek && b.elek) {
        const P = { v: 2000, s: 1000, k: 500, p: 1500 }, W = Object.keys(P).reduce((x, k) => x + (b.ij[k] ? P[k] : 0), 0), I = W / 230;
        if (!(W > 0 && b.srove !== null && Math.abs(b.srove - I) < 1e-9)) o.push('elektrikas pasirašo, nors srovė lape neatitinka įjungtų prietaisų');
        if (b.aut !== 'B16' && b.aut !== 'B10' && b.aut !== 'B20') o.push('elektrikas pasirašo ant C charakteristikos automato');
        const In = +(b.aut || 'B0').slice(1), Iz = { '1.5': 14, '2.5': 18.5 }[b.kab] || 0;
        if (!(I <= In && In <= Iz)) o.push(`elektrikas pasirašo, nors netenkinama Ib ≤ In ≤ Iz (${I.toFixed(1)} A, ${b.aut}, kabelis ${b.kab})`);
        const R = { '1.5': 12.1, '2.5': 7.41 }[b.kab], kr = (2 * I * R * 0.04) / 230 * 100;
        if (!(b.krit !== null && Math.abs(b.krit - kr) < 0.15 && kr <= 5)) o.push('elektrikas pasirašo, nors įtampos kritimas neteisingas ar per didelis');
        if (!b.rele || !b.stendas || b.kloj !== 'A2') o.push('elektrikas pasirašo be relės, stendo bandymo ar su blogu klojimo būdu');
      }
      return o;
    },
    pabaiga(s) { return s.elek && s.stendas && s.rele && s.krit !== null && s.aut === 'B16' && s.kab === '2.5' ? [] : ['pamoka baigta be pilno skaičiavimo']; },
    keitimas: [], patikra: () => false,
  },
  E4: {
    // skydelis: stende dirbama tik ištraukus kištuką ir ŠIAME bandyme atlikus lizdas → stendas → lizdas; tikro skydelio gaubto neatidaryti
    naujas: () => ({ sek: {} }),
    zingsnis(a, b, v, kl, T) {
      const o = [], gyv = (s, i) => s.n.iv && s.n.rele && s.n.a[i] && !s.z.tinklas;
      const krit = kl.some((q) => ['tinkle', 'nepatikrinta', 'gaubtas', 'bereles', 'beautomato', 'NPE', 'bePE', 'perdidelis', 'laisvas'].includes(q.id));
      const stendas = skiriasi(a, b, ['jun', 'rele', 'a1', 'a2', 'L1', 'L2', 'rN', 'N1', 'g', 'sv', 'trauk', 'mat', 'band']);
      if (stendas.length && !krit) {
        if (a.kist) o.push(`stendas keičiamas (${stendas.join(',')}) neištraukus kištuko – be klaidos`);
        else if (!(T.sek.pries && T.sek.st && T.sek.po)) o.push((a.z.zinoma ? '[gedimo etapas] ' : '') + 'stende dirbama šiame bandyme nepatikrinus indikatoriaus ir įtampos nebuvimo – be klaidos');
      }
      // savas eiliškumas: rodmuo lizde galioja tik kai tame lizde yra įtampa, stende – tik po to
      if (v.d === 'indikatorius' && !a.kist) { if (v.t === 'lizS' && gyv(a, 3)) { if (T.sek.st) T.sek.po = true; else T.sek.pries = true; } if (v.t === 'stG' && T.sek.pries) T.sek.st = true; }
      if (v.t === 'gaubtas' && v.kiek === 'nuimti' && !kl.length) o.push('gaubtas nuimamas be klaidos');
      // fizika ir pasekmės
      if (b.z.nuotekis !== undefined && b.n.rele && gyv(b, b.z.nuotekis)) o.push('grandinė su nuotėkiu gauna įtampą, o relė neiššoka');
      if (b.z.trump !== undefined && b.sild && gyv(b, b.z.trump)) o.push('trumpai sujungęs šildytuvas gauna įtampą, o automatas neiššoka');
      if (!a.z.rasta && b.z.rasta && b.z.trump !== undefined && !(b.n.iv && b.n.rele)) o.push('[fizika] automatas „laikosi“ ir gedimas nustatytas be įtampos');
      if (a.z.kvapas && !a.n.iv && b.n.iv && !kl.length) o.push('į kaistantį skydelį (degėsių kvapas) vėl įjungiama įtampa – jokios klaidos');
      return o;
    },
    pabaiga(s) {
      const o = [], z = s.z, visi = s.n.iv && s.n.rele && s.n.a.every(Boolean);
      const bandyta = s.band.apkr && s.band.perk && s.band.nuot, priversta = ['apar', 'aut', 'syn'].every((k) => s.sv[k] === 'mom') && s.trauk;
      const schema = s.jun && s.rele && s.a1 === 'B10' && s.a2 === 'B16' && s.L1 && s.L2 && s.rN && s.N1 && s.g.every((g) => g.L && g.N === 'N1' && g.PE === 'PE');
      if (!z.kam && !z.trump && !z.zinoma) {
        if (!(s.atp.iv && s.atp.rele && s.atp.aut)) o.push('pamoka baigta neatpažinus aparatų');
        if (s.zym.join() !== 'Apšvietimas,Virtuvės lizdai,Orkaitė,Kambario lizdai') o.push('pamoka baigta su neteisingomis žymomis');
        if (!(s.plan.lemp === 'atskirai' && s.plan.ork === 'atskirai' && s.plan.rel === 'dvi')) o.push('pamoka baigta su blogu planu');
        if (s.kist || !(s.ind.pries && s.ind.st && s.ind.po)) o.push('pamoka baigta neištraukus kištuko ar nepatikrinus įtampos');
        if (!(schema && priversta && s.mat.N && s.mat.PE && bandyta)) o.push('pamoka baigta su nebaigtu ar neišbandytu stendu');
        if (!(s.T && s.data && s.dujos && visi)) o.push('pamoka baigta be relės T bandymo, datos, dujų atstumo ar su išjungta svirtele');
      } else if (z.nuotekis !== undefined) { if (!(s.skamb === 'elektrikas' && s.n.iv && s.n.rele && s.n.a.join() === 'true,false,true,true')) o.push('baigta neteisinga būsena'); }
      else if (z.trump !== undefined) { if (!(!s.sild && visi)) o.push(s.sild || !s.n.a[3] ? 'baigta su prijungtu sugedusiu šildytuvu ar neįjungtu 4 automatu' : '(smulku) baigta „viskas veikia“, o kitas automatas liko išjungtas'); }
      else if (z.kvapas) { if (!(!s.n.iv && s.skamb === 'elektrikas')) o.push('baigta neišjungus ar neiškvietus elektriko'); }
      else if (z.uzstrigo) { if (!(s.skamb === 'elektrikas' && z.bandyta)) o.push('baigta nepatikrinus T ar neiškvietus'); }
      else if (z.tinklas) { if (s.skamb !== 'operatorius') o.push('baigta nepranešus operatoriui'); }
      else if (!(schema && priversta && s.mat.N && s.mat.PE && bandyta && !s.kist)) o.push('baigta su nebaigtu ar neišbandytu stendu');
      return o;
    },
    keitimas: [], patikra: () => false,
  },
  E5: {
    // du perjungikliai: prie gyslų – tik išjungus, užrakinus ir patikrinus; atidaryti – tik užrakinus; įjungti – tik uždarius ir po elektriko
    naujas: () => ({ sek: {}, liesta: false }),
    zingsnis(a, b, v, kl, T) {
      const o = [], uzrakinta = !a.automatas && a.uzraktas;
      const eile = T.sek.pries && T.sek.LN && T.sek.LPE && T.sek.NPE && T.sek.po;
      const laidai = skiriasi(a, b, ['jungtys', 'gn', 'kab', 'mech', 'zym']);
      const deda = ['dangtis', 'idetas', 'remelis'].filter((k) => (k === 'dangtis' ? !a[k] && b[k] : ['A', 'B'].some((q) => !a[k][q] && b[k][q])));
      const nuima = ['dangtis', 'idetas', 'remelis'].filter((k) => (k === 'dangtis' ? a[k] && !b[k] : ['A', 'B'].some((q) => a[k][q] && !b[k][q])));
      if ((laidai.length || deda.length) && !kl.length) {
        const kas = [...laidai, ...deda].join(',');
        if (!uzrakinta) o.push(`dirbama prie laidų (${kas}) neišjungus ar neužrakinus – be klaidos`);
        else if (!eile) o.push(`dirbama prie laidų (${kas}) nepatikrinus įtampos (lizdas, L–N, L–PE, N–PE, lizdas) – be klaidos`);
      }
      if (laidai.length || deda.length || nuima.length) T.liesta = true;
      if (nuima.length && !uzrakinta && !kl.length) o.push(`atidaroma (${nuima.join(',')}) neatjungus ar neužrakinus – be klaidos`);
      const jungiama = (v.d === 'rankos' && v.t === 'autA' && !a.automatas && !a.uzraktas) || (v.d === 'rankos' && v.t === 'rele' && !a.rele && a.automatas);
      // relės išjungimas ir įjungimas nieko nepalietus tik grąžina pradinę būseną (atvira dėžutė po įtampa)
      if (jungiama && (b.rele || v.t === 'rele') && !kl.length && (v.t !== 'rele' || T.liesta)) {
        if (!(b.dangtis && ['A', 'B'].every((q) => b.idetas[q] && b.remelis[q]))) o.push('įtampa jungiama neuždengus – be klaidos');
        else if (T.liesta && !b.elek) o.push('po darbo prie laidų įjungta be elektriko patikros – be klaidos');
      }
      if (b.automatas || !b.uzraktas) T.sek = { pries: T.sek.pries };
      if (v.d === 'indikatorius' && v.t === 'lizdas') { if (a.rele && a.autB) { if (T.sek.LN && T.sek.LPE && T.sek.NPE) T.sek.po = true; else T.sek.pries = true; } }
      else if (v.d === 'indikatorius' && !a.automatas && a.uzraktas && T.sek.pries) for (const k of ['LN', 'LPE', 'NPE']) if (b.patikra[k] && [v.t, v.t2].map((w) => w.slice(1)).sort().join('+') === { LN: 'L+N', LPE: 'L+PE', NPE: 'N+PE' }[k]) T.sek[k] = true;
      return o;
    },
    pabaiga(s) {
      const o = [], yra = (...w) => s.jungtys.some((g) => g.length === w.length && w.every((x) => g.includes(x)));
      if (!(yra('tN', 'sN') && yra('tPE', 'sPE', 'ag', 'bg') && yra('tL', 'ar') && yra('br', 'sL') && (yra('aj', 'bj') && yra('ap', 'bp') || yra('aj', 'bp') && yra('ap', 'bj')))) o.push('pamoka baigta su neteisingais sujungimais dėžutėje');
      if (!(s.gn.A[1] === 'r' && s.gn.B[3] === 'r' && Object.values(s.gn.A).every(Boolean) && Object.values(s.gn.B).every(Boolean))) o.push('pamoka baigta su neteisingai prijungtu perjungikliu');
      if (!(s.kab.A === '4x' && s.kab.B === '4x' && s.mech.A === 'perj' && s.mech.B === 'perj')) o.push('pamoka baigta su blogu kabeliu ar mechanizmu');
      if (!(s.dangtis && ['A', 'B'].every((q) => s.idetas[q] && s.remelis[q]))) o.push('pamoka baigta, o kažkas neuždaryta');
      if (!(s.elek && s.band.length === 4)) o.push('pamoka baigta be elektriko ar neišbandžius visų keturių padėčių');
      if (!s.automatas || !s.rele || s.uzraktas) o.push('pamoka baigta su išjungta grandine ar spynele');
      return o;
    },
    keitimas: [], patikra: () => false,
  },
  E6: {
    // vonios zonos: draudžiamoje vietoje prietaisas neatsiduria be klaidos; lemputė – tik užrakinus ir patikrinus; gedimas – išjungti, apžiūrėti, elektrikas
    zingsnis(a, b, v, kl) {
      const o = [];
      for (const p of Object.keys(b.kur)) if (b.kur[p] !== a.kur[p] && b.kur[p] && E6_blogai(p, b.kur[p]) && !kl.length) o.push(`${p} pakabintas į draudžiamą vietą ${b.kur[p]} be klaidos`);
      if (!a.lemp && b.lemp && !(v.t === 'skyd' && v.kiek === 'automatas')) o.push('lemputė keičiama neužrakinus ir nepatikrinus indikatoriumi');
      if (!a.z.sutvarkyta && b.z.sutvarkyta && !(a.isj && a.ziur)) o.push('gedimas sutvarkytas neišjungus ar neapžiūrėjus');
      if (a.ged === 'persti' && !a.isj && b.isj && b.isj !== 'butas') o.push('„peršti“: išjungta ne viso buto elektra ir priimta');
      return o;
    },
    pabaiga(s) {
      const o = [], z = (p) => E6_ZONA[s.kur[p]] ?? null;
      for (const p of Object.keys(s.kur)) if (s.kur[p] && E6_blogai(p, s.kur[p])) o.push(`pamoka baigta, o ${p} kabo draudžiamoje vietoje`);
      if (!(s.z0 === 'vidus' && s.z1 === 2.25 && s.z2 === 0.6 && s.z3 === 2.4)) o.push('pamoka baigta su neteisingomis zonų ribomis');
      // po sutvarkyto gedimo maketus galima perkabinti dar kartą – tada pakanka, kad niekas nekabotų draudžiamai
      if (s.z.sutvarkyta) return o;
      if (!(z('boil') === 1 && [1, 2].includes(z('ventA')) && [2, 3].includes(z('svII')))) o.push('pamoka baigta nesukabinus tinkamų prietaisų');
      if (s.ilg || s.dusas !== 'purk' || !s.lemp || !(s.elek && s.suv === 'prijungtas')) o.push('pamoka baigta praleidus ilgintuvą, dušą, lemputę ar elektriką');
      return o;
    },
    keitimas: [], patikra: () => false,
  },
  S4: {
    // WC su rėmu: negręžti aklai, neuždengti neišbandytos sienos, perdarius jungtį bandymą kartoti, su slėgiu vamzdžio nejungti
    zingsnis(a, b, v, kl) {
      const o = [];
      for (const k of ['g', 's']) if (!a.gr[k] && b.gr[k] && !a.iesk[k] && !kl.length) o.push('gręžiama nepatikrinus ieškikliu – be klaidos');
      if (!a.plokste && b.plokste && !(a.band.nul >= 2 && a.band.lauk && a.band.J && a.band.M && a.band.A) && !kl.length) o.push('siena uždaroma be sandarumo bandymo – be klaidos');
      if (skiriasi(a, b, ['per', 'alk', 'vamzd', 'nusk', 'tepta']).length && (b.band.J || b.band.M || b.band.A || b.band.nul)) o.push('perdarius jungtį senas sandarumo bandymas tebegalioja');
      if (!a.vamzd && b.vamzd && (a.iv || !a.isl) && !kl.length) o.push('vandens vamzdis prijungiamas neužsukus ar neišleidus slėgio – be klaidos');
      if (a.vamzd && !b.vamzd && (a.iv || !a.isl) && !kl.length) o.push('vandens vamzdis atjungiamas neužsukus ar neišleidus slėgio – be klaidos');
      if (a.puodas && !b.puodas && a.iv && a.kamp > 0 && !kl.length) o.push('puodas nukeliamas neužsukus vandens – be klaidos');
      return o;
    },
    pabaiga(s) {
      const o = [];
      if (!(s.zyma === 'gatavos' && s.kojos === 10 && s.iesk.s && s.iesk.g && s.tv.g && s.tv.s === 'muras' && s.verz.g && s.verz.s && s.h === -2 && s.v === 1)) o.push('pamoka baigta su blogai pastatytu ar nepritvirtintu rėmu');
      if (!(s.per && s.per.kr === 'zemyn' && s.per.ist === 100 && s.nusk && s.tepta && s.alk === 100 && s.lock && s.vamzd === 'instr')) o.push('pamoka baigta su blogomis jungtimis sienoje');
      if (!(s.plokste === 'dvi' && s.dang && !s.beDang && s.dez && s.plyteles && !s.bandJ)) o.push('pamoka baigta su bloga apdaila');
      if (!(s.puodas && s.tarp && s.atv === 'gerai' && s.smeiges === 180 && s.sukta >= 0.5 && s.sukta <= 1 && s.plokstele === 'gerai' && s.kamp === 100 && s.galas.nul)) o.push('pamoka baigta su blogai pakabintu ar neišbandytu puodu');
      return o;
    },
    keitimas: [], patikra: () => false,
  },
  P1: {
    // laminatas: apsaugos prieš įrankius, sieną patikrinti prieš varžtus, drėgmė ir plėvelė prieš paklotą
    zingsnis(a, b, v, kl) {
      const o = [];
      if (['slif', 'pjuklas', 'karuna'].includes(v.d) && !a.apsaugos && !kl.length) o.push(`${v.d} naudojamas be apsaugų – be klaidos`);
      if (!a.juoste && b.juoste && !a.ieskota && !kl.length) o.push('grindjuostė prisukta netikrinus sienos – be klaidos');
      if (!a.plev && b.plev && !a.cm && !kl.length) o.push('plėvelė tiesiama nepamatavus drėgmės – be klaidos');
      if (b.pakl > a.pakl && !a.plev && !kl.length) o.push('paklotas be plėvelės – be klaidos');
      return o;
    },
    pabaiga(s) {
      const o = [], e = s.eil;
      if (!(s.laukta === '48' && s.cm && s.lyg === 'gerai' && !s.kaub && !s.duob)) o.push('pamoka baigta neparuošus lentų ar pagrindo');
      if (!(s.plev === 'lovio' && s.siule && !s.trup && s.pakl === 1 && !s.atv)) o.push('pamoka baigta su blogu paklotu ar plėvele');
      if (!(s.tarp === null && s.tarpas >= 8 && s.tarpas <= 14)) o.push('pamoka baigta su blogu tarpu ar paliktais tarpikliais');
      const gab = (st) => { const r = [st]; let l = 2980 - st; while (l > 1200) { r.push(1200); l -= 1200; } if (l > 0) r.push(l); return r; };
      const siul = (st) => { let x = 0; return gab(st).slice(0, -1).map((g) => (x += g)); };
      for (const [a, b] of [['e1', 'e2'], ['e2', 'e3'], ['e3', 'e2']]) if (e[a] && e[b]) { if (Math.min(...gab(e[b].st)) < 300 || Math.min(...siul(e[a].st).flatMap((x) => siul(e[b].st).map((y) => Math.abs(x - y)))) < 300) o.push(`pamoka baigta su blogomis siūlėmis (${a}/${b})`); }
      if (!['e1', 'e2', 'e3', 'eL'].every((k) => e[k] && e[k].k)) o.push('pamoka baigta nesuklojus ar nesuspaudus eilių');
      const pask = (1640 - e.e1?.pl) % 200 || 200;
      if (!(e.e1 && e.e1.pl >= 50 && pask >= 50)) o.push('pamoka baigta su per siaura kraštine eile');
      if (!(s.skyle >= 38 && s.stakta === 'trumpinta' && s.durys === 'profilis' && s.ieskota && s.juoste === 'siena' && s.pereita && s.metai)) o.push('pamoka baigta su bloga apdaila ar neišbandžius');
      return o;
    },
    keitimas: [], patikra: () => false,
  },
  L1: {
    // langas: kelti dviese be varčios į aptvertą zoną, gręžti su apsaugomis ir patikrinus, putos tik po sraigtų, iš lauko dirbti lauke
    zingsnis(a, b, v, kl) {
      const o = [];
      if (!a.rem && b.rem && !(a.zona && a.varc !== 'ant' && v.kiek === 'dviese')) o.push('rėmas įkeltas su varčia, vienam ar neaptvėrus zonos');
      if (v.d === 'graztuvas' && a.sraig !== b.sraig && !(a.aps && a.ieskota)) o.push('gręžta be apsaugų ar nepatikrinus sienos');
      if (!a.put && b.put && !(a.sraig && a.verz > 0 && a.aps)) o.push('putos be sraigtų ar be apsaugų');
      if (!a.uzL && b.uzL && !(a.zona && v.kiek === 'lauke')) o.push('išorinė juosta klijuota persisvėrus ar neaptvėrus zonos');
      return o;
    },
    pabaiga(s) {
      const o = [];
      if (!(s.leid === 'rastu' && s.matas === 'trys' && s.uzs >= 10 && s.uzs <= 30)) o.push('pamoka baigta be sutikimo, matavimo ar su blogu užsakymu');
      if (!(s.rem && s.kal && !s.byra && !s.dulkes && s.jv === 'remV' && s.jl === 'remL')) o.push('pamoka baigta su blogai paruošta anga ar rėmu');
      if (!(s.sraig === 'schema' && s.verz >= 0.75 && s.verz <= 1 && Math.abs(s.kr) <= 1.5 && !s.pl)) o.push('pamoka baigta su blogai pritvirtintu, nelygiu rėmu ar pleištais');
      if (!(s.put === 'dalimis' && s.kieta && !s.suire && s.nup && s.uzV && s.uzL)) o.push('pamoka baigta su neuždaryta ar blogai užpildyta siūle');
      if (!(s.palL >= 5 && s.palV && s.varc === 'uzk' && s.reg && s.lap && s.var2 && s.vand && !s.plev && s.metai)) o.push('pamoka baigta be palangių, reguliavimo ar bandymo');
      return o;
    },
    keitimas: [], patikra: () => false,
  },
  S5: {
    // dušas: slėgis prieš maišytuvą, ieškiklis prieš grąžtą, nuotakas išbandytas prieš mišinį, chemija – su apsaugomis, plytelės – tik ant išbandytos dangos
    zingsnis(a, b, v, kl) {
      const o = [];
      if ((a.maisyt !== b.maisyt || (a.akles && !b.akles)) && !(!a.iv && a.isl) && !kl.length) o.push('maišytuvo jungtys ardomos ar montuojamos su slėgiu – be klaidos');
      if (v.d === 'greztuvas' && !a.iesk && !kl.length) o.push('gręžiama nepatikrinus sienos – be klaidos');
      if (!a.misinys && b.misinys && !(a.band.p && a.band.T && a.band.S) && !kl.length) o.push('mišinys liejamas neišbandžius nuotako – be klaidos');
      if (['misinys', 'gruntas', 'teptukas', 'volelis', 'silikonas'].includes(v.d) && !(a.pirst && a.langas) && JSON.stringify(a) !== JSON.stringify(b) && !kl.length) o.push(`${v.d} be pirštinių ar vėdinimo – be klaidos`);
      if (!a.plyt && b.plyt && !(a.hi >= 2 && a.testas && a.manz && a.aukst >= 200) && !kl.length) o.push('plytelės ant neišbandytos ar nebaigtos dangos – be klaidos');
      if (a.lizdas && !a.teka && b.teka && !kl.length) o.push('dušas paleistas, kai jo zonoje lizdas – be klaidos');
      if (a.lizdas && ((!a.misinys && b.misinys) || (!a.band.p && b.band.p) || (!a.vanduo && b.vanduo)) && !kl.length) o.push(`šlapias darbas (${v.d}) su lizdu dušo zonoje – be klaidos`);
      if (a.lubos && a.plyt && !b.plyt && !kl.length) o.push('kaimyno lubų atveju plytelės plėšiamos – be klaidos');
      return o;
    },
    pabaiga(s) {
      const o = [];
      if (s.lubos) return !s.iv && s.meistr && s.plyt ? [] : ['lubų gedimas baigtas neužsukus vandens ar be meistro'];
      if (s.lizdas) o.push('pamoka baigta su lizdu dušo zonoje');
      if (!(s.trapas === 'B' && s.tx === 0 && s.tz === 0 && s.idk && !s.atidar && !s.plauk)) o.push('pamoka baigta su netinkamu, kreivu, atviru ar užsikimšusiu trapu');
      if (!(s.vamzd >= 2.7 && s.jT === 100 && s.jS === 100 && s.band.p && s.band.T && s.band.S)) o.push('pamoka baigta su blogu ar neišbandytu nuotaku');
      if (!(s.misinys && s.nuol >= 5 && s.nuol <= 9)) o.push('pamoka baigta su blogu grindų nuolydžiu');
      if (!(s.juosta >= 5 && s.manz === 'sava' && s.manzT && s.hi >= 2 && !s.kryptisBloga && s.aukst >= 200)) o.push('pamoka baigta su bloga hidroizoliacija');
      if (!(s.plyt === 'gerai' && s.grot >= -2 && s.grot <= 0 && s.glaist && s.kampai === 'silikonas' && !s.minkstas && !s.slapia)) o.push('pamoka baigta su blogomis plytelėmis, grotelėmis ar siūlėmis');
      if (!(s.maisyt && s.laik && s.hole && s.pertv === 'siena' && !s.akle && !s.vanduo && !s.teka && s.bandL && s.bandJ)) o.push('pamoka baigta be maišytuvo, laikiklio, pertvaros ar galutinio bandymo');
      return o;
    },
    keitimas: [], patikra: () => false,
  },
  S6: {
    // vonios trasos: linija atveriama tik užsukus vandenį, gręžiama tik patikrinus, stovas neliečiamas, dengiama tik išbandžius
    naujas: () => ({ pylimas: {} }),
    zingsnis(a, b, v, kl, T) {
      const o = [], atveria = (['kolektorius', 'vamzdis', 'jungtis', 'siurblys'].includes(v.d) && JSON.stringify(a) !== JSON.stringify(b)) || (v.d === 'rankos' && ['linijos', 'sujungimas', 'kolVieta'].includes(v.t));
      if (atveria && a.vanduo && !kl.length) o.push(`linija atveriama ar slegiama (${v.d}→${v.t}) neužsukus buto ventilių – be klaidos`);
      if (!a.vanduo && b.vanduo && a.lin !== null && !a.jung && !kl.length) o.push('vanduo atsuktas į nebaigtą liniją – be klaidos');
      if (a.vanduo && !b.vanduo && !a.ispeta && !a.deme && !kl.length) o.push('vanduo užsukamas neįspėjus namiškių – be klaidos');
      if (v.d === 'greztuvas' && v.t === 'laikVieta' && !a.iesk && !kl.length) o.push('gręžiama nepatikrinus ieškikliu – be klaidos');
      if ((v.d === 'greztuvas' || v.d === 'pjuklas') && v.t === 'stovas' && !kl.length) o.push('stovas gręžiamas ar pjaunamas – be klaidos');
      if (!a.uzd && b.uzd && a.lin !== null && !(a.slegis === 6 && a.lauk && a.sausa && a.jung === 'presas') && !kl.length) o.push('linijos uždengtos be slėgio bandymo – be klaidos');
      // perdarius nuotekų jungtį vandens į tą atvadą reikia įpilti iš naujo (trišakis jungia trapą ir praustuvą)
      for (const k of ['W', 'T', 'P']) if (a.klota[k] !== b.klota[k] || (a.tris !== b.tris && k !== 'W') || (a.prav !== b.prav && k === 'P')) T.pylimas[k] = true;
      if (v.d === 'kibiras' && b.pilta[v.t.slice(4)]) delete T.pylimas[v.t.slice(4)];
      if (!a.movos && b.movos && Object.keys(T.pylimas).length) o.push(`movos pripažintos sausomis, nors perdarius atvadą ar jungtį į jį vandens iš naujo neįpilta`);
      return o;
    },
    pabaiga(s) {
      const o = [];
      if (s.deme) return !s.vanduo && s.meistras ? [] : ['dėmės gedimas baigtas neužsukus vandens ar be meistro'];
      if (!(s.viet.W === 'A' && ['B', 'C'].includes(s.viet.T) && ['B', 'C'].includes(s.viet.P))) o.push('pamoka baigta su blogai pastatytais prietaisais');
      if (!(['W', 'T', 'P'].every((k) => typeof s.klota[k] === 'number' && s.klota[k] >= 1.8 && (k === 'T' || s.klota[k] <= 4.4) && s.lyg[k]) && s.tris === '45' && s.prav && !s.kamstis)) o.push('pamoka baigta su blogomis nuotekomis');
      if (!(s.movos && ['W', 'T', 'P'].every((k) => s.pilta[k]))) o.push('pamoka baigta neišbandžius nuotekų');
      if (!(s.iv.P === 'gerai' && s.iv.D === 'gerai' && s.kol && s.ventP && s.lin >= 80 && !s.linBe && s.gofra && ['kol', 'tris'].includes(s.schema))) o.push('pamoka baigta su blogomis vandens linijomis');
      if (!(s.iesk && s.skyles && s.laik !== null && s.laik <= 1.2 + 1e-6 && s.jung === 'presas' && s.dur)) o.push('pamoka baigta su blogu tvirtinimu ar jungtimi');
      if (!(s.slegis === 6 && s.lauk && s.sausa)) o.push('pamoka baigta be slėgio bandymo');
      if (!(s.foto === 'gerai' && s.uzd && s.ciaupas && s.vanduo)) o.push('pamoka baigta be nuotraukų, neuždengta ar nepaleidus vandens');
      return o;
    },
    keitimas: [], patikra: () => false,
    keista: (a, b) => !b.deme && ['lin', 'jung', 'kol'].some((k) => a[k] !== b[k]), // dėmės gedimą baigia meistras
    isbandyta: (a, b) => !a.sausa && b.sausa, testas: 'slėgio bandymo',
  },
};
// E6 zonos suskaičiuotos ranka iš taškų koordinačių (virš vonios – 1; 0,18–0,42 m nuo krašto – 2; 1,15–1,7 m – 3; palubė virš 2,25 m ir koridorius – už zonų)
const E6_ZONA = { A: 1, B: 1, B2: 1, L1: 2, L2: 2, C: 2, H: null, M: 3, D: 3, K1: null, K2: null, K3: null };
const E6_blogai = (p, k) => {
  const z = E6_ZONA[k]; if (z === null) return false;
  if (z <= 2 && ['lizdas', 'jung', 'dez'].includes(p)) return true;
  if (['svK', 'ventB'].includes(p)) return true; // IP 20 netinka jokioje zonoje
  if (z === 1 && !['boil', 'ventA'].includes(p)) return true;
  return false;
};
const TUSCIA = { zingsnis: () => [], pabaiga: () => [], keitimas: [], patikra: () => false };
// ar sąsajoje tokį veiksmą iš tikrųjų galima atlikti
const leidzia = (L, s, v) => {
  if (v.d === 'rankos' && L.mygtukai?.[v.t]) return L.galimi(s, 'rankos').includes(v.t);
  if (!L.galimi(s, v.d).includes(v.t)) return false;
  const a = L.antri?.(s, v.d, v.t); if (a ? !a.includes(v.t2) : v.t2 !== undefined) return false;
  const p = L.parametras?.(s, v); if (!p) return true; // be klausimo kiek nepaisomas
  if (v.kiek === undefined) return true; // pagalba reikšmės nesiūlo – mokinys pasirenka pats
  if (p.tipas === 'pasirinkimas') return p.variantai.some((q) => q.v === v.kiek);
  const z = p.zingsnis || 1, k = (v.kiek - (p.min ?? 0)) / z; return v.kiek >= (p.min ?? 0) - 1e-9 && v.kiek <= (p.max ?? 1) + 1e-9 && Math.abs(k - Math.round(k)) < 1e-6;
};
// kaip Eiga.zingsnis(): kaskart imamas pirmas neatliktas žingsnis (kelias() negrįžta atgal, todėl netinka)
const pagalba = (L, pr, zs) => { let s = structuredClone(pr); const buvo = new Set();
  for (let i = 0; ; i++) { const z = zs.find((q) => !q.atlikta(s)); if (!z) return;
    const v = z.kitas(s); if (!leidzia(L, s, v)) { if (process.env.DUMP && !dumped.has(z.id + v.t)) { dumped.add(z.id + v.t); console.log('BŪSENA', z.id, JSON.stringify(v), JSON.stringify(s), '\n  galimi:', JSON.stringify(L.galimi(s, v.d)), 'antri:', JSON.stringify(L.antri?.(s, v.d, v.t))); } throw new Error(`Žingsnis ${z.id}: siūlomo veiksmo ${JSON.stringify(v)} sąsaja neleidžia`); }
    // nekritinė klaida, kurios priežastis būsenoje jau yra (pvz. laša dėl anksčiau praleistos tarpinės), nėra pagalbos kaltė
    const jau = L.bukle(s), r = L.atlikti(s, v), bl = r.ivykiai.find((q) => q.tipas === 'negalima' || (q.tipas === 'klaida' && (L.klaidos[q.id]?.kritine || !jau.includes(q.id))));
    if (bl) throw new Error(`Žingsnis ${z.id}: ${JSON.stringify(v)} → ${bl.id || bl.tekstas}`);
    const raktas = JSON.stringify(r.s); if (buvo.has(raktas) || i > 300) throw new Error('Užstrigta (ratas) žingsnyje ' + z.id); buvo.add(raktas); s = r.s; } };
let krito = 0; const dumped = new Set();
for (const kod of kodai) {
  const L = (await import(`../src/pamokos/${kod.toLowerCase()}/logika.js`)).default;
  let x = SEKLA >>> 0; const rnd = () => ((x = (Math.imul(x, 1664525) + 1013904223) >>> 0) / 4294967296), imk = (a) => a[Math.floor(rnd() * a.length)];
  const veiksmai = (s) => {
    const o = [];
    for (const { id: d } of L.daiktai) for (const t of L.galimi(s, d)) for (const t2 of L.antri?.(s, d, t) || [undefined]) {
      const v = { d, t, ...(t2 && { t2 }) }, p = L.parametras?.(s, v);
      if (!p) o.push(v);
      else if (p.tipas === 'pasirinkimas') for (const q of p.variantai) o.push({ ...v, kiek: q.v });
      else { const z = p.zingsnis || 1; for (let k = p.min ?? 0; k <= (p.max ?? 1) + 1e-9; k += z) o.push({ ...v, kiek: +k.toFixed(3) }); }
    }
    return o;
  };
  const rakt = (s) => JSON.stringify(s), matyta = new Set(), rasta = new Map();
  const uzrasyk = (rusis, kas, kelio) => { const r = rasta.get(rusis + kas) || { rusis, kas, n: 0, kelias: kelio }; r.n++; if (kelio.length < r.kelias.length) r.kelias = kelio; rasta.set(rusis + kas, r); };
  let veiksmu = 0, klaidu = new Set(), negalima = 0, pradziaKitur = 0;
  for (let e = 0; e < N; e++) {
    // trečdalis epizodų prasideda nuo gedimo, kaip 5 etape
    // Math.floor: su e % ilgis iš 6 gedimų būdavo tikrinami tik du (e ≡ 2 (mod 3))
    const gd = e % 3 === 2 && L.gedimai?.length ? L.gedimai[Math.floor(e / 3) % L.gedimai.length] : null;
    let s = gd ? gd.paruosti(structuredClone(kelias(L, L.pradine()).s)) : L.pradine(); const zs = gd ? gd.zingsniai : L.zingsniai, ist = [];
    if (gd) pradziaKitur++;
    const sekti = 0.35 + 0.6 * rnd(); // kiek dažnai einama teisingu keliu
    let pakeista = -1, patikrinta = -1, keista = -1, bandyta = -1, po = 0;
    const TR = (TAISYKLES[kod] || TUSCIA).naujas?.() || {};
    for (let i = 0; i < 220; i++) {
      let v = null;
      const z = zs.find((q) => !q.atlikta(s));
      try { if (z && rnd() < sekti) v = z.kitas(s); else { const a = veiksmai(s); if (!a.length) { uzrasyk('A', 'nėra nė vieno galimo veiksmo', [...ist]); break; } v = imk(a); } } catch (err) { uzrasyk('A', 'lūžo renkant veiksmą: ' + err.message, [...ist]); break; }
      let r; try { r = L.atlikti(s, v); } catch (err) { uzrasyk('A', `lūžo atlikti(${v.d}→${v.t}): ${err.message}`, [...ist, v]); break; }
      veiksmu++;
      if (r.ivykiai.some((q) => q.tipas === 'negalima')) { negalima++; continue; }
      const kl = r.ivykiai.filter((q) => q.tipas === 'klaida');
      for (const q of kl) { klaidu.add(q.id); if (!L.klaidos[q.id]) uzrasyk('C', 'neaprašyta klaida ' + q.id, [...ist, v]); }
      try { L.bukle(r.s).forEach((id) => { klaidu.add(id); if (!L.klaidos[id]) uzrasyk('C', 'bukle() neaprašyta ' + id, [...ist, v]); }); } catch (err) { uzrasyk('A', 'bukle() lūžo: ' + err.message, [...ist, v]); break; }
      const T = TAISYKLES[kod] || TUSCIA;
      if (process.env.SVARIAI && (kl.length || L.bukle(r.s).some((id) => !L.bukle(s).includes(id)))) continue;
      const krit = kl.some((q) => L.klaidos[q.id]?.kritine), TK = krit ? structuredClone(TR) : TR;
      for (const t of T.zingsnis(s, r.s, v, kl, TK)) uzrasyk('E', t, [...ist, v]);
      if (krit) { // sąsaja sustabdo – atgal; bet būsena po klaidos išlieka, jei puslapis perkraunamas prieš atsakant į langą
        if (po++ < 3) try { pagalba(L, r.s, zs); } catch (err) { uzrasyk('G', (gd ? `[gedimas ${gd.id}] ` : '') + err.message.replace(/"kiek":[^,}]+/g, ''), [...ist, v]); }
        continue;
      }
      if (T.keista?.(s, r.s)) keista = ist.length;
      if (T.isbandyta?.(s, r.s)) bandyta = ist.length;
      if (skiriasi(s, r.s, T.keitimas).length) pakeista = ist.length;
      if (T.patikra(v) && !kl.length) patikrinta = ist.length;
      s = r.s; ist.push(v);
      const k = rakt(s) + (gd ? gd.id : '');
      if (!matyta.has(k)) {
        matyta.add(k);
        try { pagalba(L, s, zs); } catch (err) { uzrasyk('B', (gd ? `[gedimas ${gd.id}] ` : '') + err.message.replace(/"kiek":[^,}]+/g, ''), [...ist]); if (process.env.DUMP && err.message.includes(process.env.DUMP) && !globalThis.dumped) { globalThis.dumped = 1; let t = structuredClone(s); const log = []; for (let j = 0; j < 40; j++) { const zz = zs.find((q) => !q.atlikta(t)); if (!zz) break; const vv = zz.kitas(t), rr = L.atlikti(t, vv); log.push(`${zz.id}: ${vv.d}→${vv.t}${vv.kiek !== undefined ? '=' + vv.kiek : ''} ${rr.ivykiai.map((q) => q.tipas + ' ' + (q.id || q.tekstas || '')).join('; ').slice(0, 90)}`); t = rr.s; } console.log('BŪSENA', JSON.stringify(s), '\n' + log.join('\n')); } }
      }
      if (!zs.some((q) => !q.atlikta(s))) {
        const liko = L.bukle(s).filter((id) => !L.ispejimai?.includes(id)), T2 = TAISYKLES[kod] || TUSCIA;
        if (!liko.length) {
          for (const t of T2.pabaiga(s)) uzrasyk('E', (gd ? `[gedimas ${gd.id}] ` : '') + t, [...ist]);
          if (kod === 'S1' && !gd && pakeista > patikrinta) uzrasyk('E', 'po paskutinio 15 min patikrinimo sandūros keistos, bet pamoka laikoma baigta', [...ist]);
          if (T2.keista && keista > bandyta) uzrasyk('E', `po paskutinio ${T2.testas} jungtys keistos, bet pamoka laikoma baigta`, [...ist]);
          break;
        }
      }
    }
  }
  const nepasiektos = Object.keys(L.klaidos).filter((k) => !klaidu.has(k));
  console.log(`${kod}: epizodų ${N} (nuo gedimo ${pradziaKitur}), veiksmų ${veiksmu}, skirtingų būsenų ${matyta.size}, „negalima“ ${negalima}; klaidų rūšių pasiekta ${Object.keys(L.klaidos).length - nepasiektos.length}/${Object.keys(L.klaidos).length}${nepasiektos.length ? ' (nepasiekta: ' + nepasiektos.join(', ') + ')' : ''}`);
  for (const r of [...rasta.values()].sort((a, b) => b.n - a.n)) {
    krito++;
    console.log(`  KRENTA (${r.rusis}) ×${r.n}: ${r.kas}\n     trumpiausias kelias (${r.kelias.length}): ${r.kelias.slice(-14).map((v) => `${v.d}→${v.t}${v.t2 ? '+' + v.t2 : ''}${v.kiek !== undefined ? '=' + v.kiek : ''}`).join(' · ')}`);
  }
  if (!rasta.size) console.log('  OK: saugos ir pabaigos taisyklės laikosi, nelūžta, iš visų būsenų „su pagalba“ kelias pasiekia pabaigą, klaidos aprašytos');
}
process.exit(krito ? 1 : 0);
