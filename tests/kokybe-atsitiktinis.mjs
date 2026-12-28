// KOKYBĖ: nepriklausomas atsitiktinių veiksmų testas (be naršyklės). node tests/kokybe-atsitiktinis.mjs [S1|E1] [epizodų] [sėkla]
// Veiksmai – tik tie, kuriuos leidžia sąsaja (galimi / antri / parametras). Kritinė klaida atsukama, kaip sąsajoje.
// (A) niekas nelūžta; (B) iš kiekvienos naujos būsenos „su pagalba“ kelias pasiekia pabaigą (rodomas žingsnis nėra nei „negalima“, nei klaida);
// (C) klaidos kodas visada aprašytas; (D) „baigta be klaidų“ būsenoje nėra bukle() likučių.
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
    zingsnis(a, b, v, kl) {
      const o = [], saugu = !a.automatas && a.uzraktas && a.patikra.pries && a.patikra.LN && a.patikra.LPE && a.patikra.NPE && a.patikra.po;
      const laidai = skiriasi(a, b, ['jungtys', 'galai', 'jung', 'svies', 'izol', 'sukta']);
      if (laidai.length && !saugu && !kl.length) o.push(`laidai keičiami (${laidai.join(',')}) neatlikus atjungimo / spynelės / indikatoriaus – be klaidos`);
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
};
const TUSCIA = { zingsnis: () => [], pabaiga: () => [], keitimas: [], patikra: () => false }; // S2, E2 – bendros (A)–(D) patikros
// kaip Eiga.zingsnis(): kaskart imamas pirmas neatliktas žingsnis (kelias() negrįžta atgal, todėl netinka)
const pagalba = (L, pr, zs) => { let s = structuredClone(pr); const buvo = new Set();
  for (let i = 0; ; i++) { const z = zs.find((q) => !q.atlikta(s)); if (!z) return;
    const v = z.kitas(s), r = L.atlikti(s, v), bl = r.ivykiai.find((q) => q.tipas === 'negalima' || q.tipas === 'klaida');
    if (bl) throw new Error(`Žingsnis ${z.id}: ${JSON.stringify(v)} → ${bl.id || bl.tekstas}`);
    const raktas = JSON.stringify(r.s); if (buvo.has(raktas) || i > 300) throw new Error('Užstrigta (ratas) žingsnyje ' + z.id); buvo.add(raktas); s = r.s; } };
let krito = 0;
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
    const gd = e % 3 === 2 && L.gedimai?.length ? L.gedimai[e % L.gedimai.length] : null;
    let s = gd ? gd.paruosti(structuredClone(kelias(L, L.pradine()).s)) : L.pradine(); const zs = gd ? gd.zingsniai : L.zingsniai, ist = [];
    if (gd) pradziaKitur++;
    const sekti = 0.35 + 0.6 * rnd(); // kiek dažnai einama teisingu keliu
    let pakeista = -1, patikrinta = -1;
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
      for (const t of T.zingsnis(s, r.s, v, kl)) uzrasyk('E', t, [...ist, v]);
      if (kl.some((q) => L.klaidos[q.id]?.kritine)) continue; // sąsaja sustabdo – atgal
      if (skiriasi(s, r.s, T.keitimas).length) pakeista = ist.length;
      if (T.patikra(v) && !kl.length) patikrinta = ist.length;
      s = r.s; ist.push(v);
      const k = rakt(s) + (gd ? gd.id : '');
      if (!matyta.has(k)) {
        matyta.add(k);
        try { pagalba(L, s, zs); } catch (err) { uzrasyk('B', (gd ? `[gedimas ${gd.id}] ` : '') + err.message.replace(/"kiek":[^,}]+/g, ''), [...ist]); if (process.env.DUMP && err.message.includes(process.env.DUMP) && !globalThis.dumped) { globalThis.dumped = 1; let t = structuredClone(s); const log = []; for (let j = 0; j < 40; j++) { const zz = zs.find((q) => !q.atlikta(t)); if (!zz) break; const vv = zz.kitas(t), rr = L.atlikti(t, vv); log.push(`${zz.id}: ${vv.d}→${vv.t}${vv.kiek !== undefined ? '=' + vv.kiek : ''} ${rr.ivykiai.map((q) => q.tipas + ' ' + (q.id || q.tekstas || '')).join('; ').slice(0, 90)}`); t = rr.s; } console.log('BŪSENA', JSON.stringify(s), '\n' + log.join('\n')); } }
      }
      if (!zs.some((q) => !q.atlikta(s))) {
        const liko = L.bukle(s).filter((id) => !L.ispejimai?.includes(id));
        if (!liko.length) {
          if (!gd) for (const t of (TAISYKLES[kod] || TUSCIA).pabaiga(s)) uzrasyk('E', t, [...ist]);
          if (kod === 'S1' && !gd && pakeista > patikrinta) uzrasyk('E', 'po paskutinio 15 min patikrinimo sandūros keistos, bet pamoka laikoma baigta', [...ist]);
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
