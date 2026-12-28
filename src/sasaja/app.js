import pamokos from '../pamokos/index.js';
import { Scena } from '../trimate/scena.js';
import { Eiga, kelias, baigtaBusena, klonas, BALAI } from '../variklis/variklis.js';
import * as P from '../variklis/pazanga.js';
import { skale, laidoPiesinys, kugis } from './valdikliai.js';

const $ = (s) => document.querySelector(s);
// h('button.pag', {onclick}, 'tekstas', vaikas…)
export function h(sel, savybes = {}, ...vaikai) {
  const [zyma, ...kl] = sel.split('.'), e = document.createElement(zyma || 'div'); if (kl.length) e.className = kl.join(' ');
  for (const [k, v] of Object.entries(savybes)) { if (v === undefined || v === null || v === false) continue; if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k in e && typeof v !== 'string') e[k] = v; else e.setAttribute(k, v === true ? '' : v); }
  e.append(...vaikai.flat().filter((v) => v !== null && v !== undefined && v !== false)); return e;
}
// kaip replaceChildren, tik praleidžia tuščias reikšmes
const dek = (el, ...v) => el.replaceChildren(...v.flat().filter((x) => x !== null && x !== undefined && x !== false));
const ETAPAI = [['kam', 'Kam to reikia'], ['pamatai', 'Pamatai'], ['pagalba', 'Su pagalba'], ['pats', 'Pats'], ['gedimas', 'Gedimas'], ['sarasas', 'Pasitikrinimas']];
const RANKA = '<svg viewBox="0 0 64 64" fill="none" stroke="#1f2629" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path fill="#f0cfae" d="M22 57c-4-6-12-15-14-20-1-4 4-6 7-3l6 7V14c0-5 7-5 7 0v14V9c0-5 7-5 7 0v19V12c0-5 7-5 7 0v18V19c0-5 7-5 7 0v21c0 7-2 12-4 17z"/></svg>';
const ramu = matchMedia('(prefers-reduced-motion:reduce)').matches;
let sc, pam, vaizdas, eiga, etapas, ranka = null, pirmas = null, laukia = null, zona = 'visas', demo = null, rent = false, uzuom = null, zinute = [];
const vaizdai = {}, minis = {};

/* ---------- Pradžia ---------- */
function issilaikyta(k) { const p = P.skaityk()[k] || {}; return !!(p.pats?.iskaityta && p.gedimai?.length && p.sarasas); }
function busenosZodis(k) { const p = P.skaityk()[k]; if (!p) return 'Pradėti'; if (issilaikyta(k)) return 'Išlaikyta'; return 'Tęsti'; }
function pradzia() {
  baigtiDemo(); if (sc) { sc.krastas = 0; sc.poslink(0); }
  pam = null; eiga = null; etapas = null; ranka = null; document.body.className = 'pradzia'; $('#kur').textContent = ''; $('#etapai').replaceChildren(); isvalytiSluoksnius();
  const sar = h('ul.pam', {}, pamokos.map((p) => { const b = h('button', { type: 'button', id: 'pam-' + p.kodas, onclick: () => pradeti(p), onpointerenter: () => rodykScena(p), onfocus: () => rodykScena(p) }, h('strong', {}, p.duom.pavadinimas), h('span', {}, `${p.sritis}, apie ${p.duom.trukme_min} min.`), h('span', {}, p.rezultatas), h('em', {}, busenosZodis(p.kodas))); return h('li', {}, b); }));
  $('#lenta').className = ''; dek($('#lenta'), h('h1', {}, 'Išmok statybų darbų savo rankomis'), h('p', {}, 'Imk detales, junk, suk ir tikrink. Suklydus varva arba iššoka automatas – kaip tikrovėje, tik čia galima grįžti atgal.'), sar, h('p.meist', {}, 'Pamokas dar turi peržiūrėti meistras. Skaičiai, kurių šaltinis nepatikrintas, pažymėti žodžiu „tikslinama“.'));
  if (sc) rodykScena(pamokos[0]);
}
function rodykScena(p) {
  if (!sc) return; if (rodykScena.dabar === p && !pam) return; rodykScena.dabar = p;
  document.querySelectorAll('.pam button').forEach((b) => b.classList.toggle('akt', b.id === 'pam-' + p.kodas));
  const v = gaukVaizda(p); v.isvalyk(); v.atnaujink({ ...klonas(baigtaBusena(p.logika)), on: p.kodas === 'E1', kibiras: false, apzvalga: true }, { anim: false }); sc.rodyk(v.saknis, v.rodymas); sc.iZona(v.zonos.visas, 0);
}
const gaukVaizda = (p) => (vaizdai[p.kodas] ||= p.kurti(sc));

/* ---------- Pamoka ir etapai ---------- */
function pradeti(p) {
  pam = p; vaizdas = gaukVaizda(p); document.body.className = 'pamoka'; $('#kur').textContent = p.duom.pavadinimas;
  for (const d of p.logika.daiktai) if (d.id !== 'rankos' && !minis[p.kodas + d.id]) minieile(d.id); // paveikslėliai pradedami piešti dar skaitant „Kam to reikia“
  sc.rodyk(vaizdas.saknis, vaizdas.rodymas); const s = P.skaityk()[p.kodas]; eik(s?.etapas && s.etapas !== 'kam' ? s.etapas : 'kam', { testi: true });
}
function etapuJuosta() {
  const p = P.skaityk()[pam.kodas] || {}, ok = { kam: p.kam, pamatai: p.pamatai, pagalba: p.pagalba, pats: p.pats?.iskaityta, gedimas: p.gedimai?.length, sarasas: p.sarasas };
  $('#etapai').replaceChildren(...ETAPAI.map(([id, pav]) => h('button' + (ok[id] ? '.ok' : ''), { type: 'button', 'data-etapas': id, 'aria-current': id === etapas ? 'step' : null, onclick: () => eik(id, { testi: true }) }, pav)));
  $('#etapai [aria-current]')?.scrollIntoView({ block: 'nearest', inline: 'nearest' }); krastai();
}
function isvalytiSluoksnius() { $('#taikiniai').replaceChildren(); $('#zonos').replaceChildren(); $('#zinia').replaceChildren(); $('#apacia').replaceChildren(); if ($('#langas').open) $('#langas').close(); zinute = []; pirmas = laukia = uzuom = null; }
function eik(id, { testi = false, gedimas = null } = {}) {
  sc.krastas = 140; sc.poslink(0);
  baigtiDemo(); isvalytiSluoksnius(); ranka = null; etapas = id; rent = false; vaizdas.rentgenas.f(false); vaizdas.isvalyk(); P.irasyk(pam.kodas, { etapas: id }); etapuJuosta(); $('#lenta').scrollTop = 0; $('#lenta').className = '';
  if (id === 'kam') return kam();
  if (id === 'pamatai') return pamatai();
  if (id === 'sarasas') return sarasas();
  const sena = testi && P.skaityk()[pam.kodas]?.eiga?.[id];
  if (id === 'gedimas') { const g = sena ? pam.logika.gedimai.find((x) => x.id === sena.gedimas) : null; const t = gedimas || g || kitasGedimas(); eiga = new Eiga(pam.logika, 'gedimas', { gedimas: t }); } else eiga = new Eiga(pam.logika, id);
  if (sena && (id !== 'gedimas' || sena.gedimas === eiga.gedimas.id)) { Object.assign(eiga, { s: { ...eiga.s, ...sena.s }, istorija: sena.istorija || [], klaidos: new Map(sena.klaidos), uzuominos: sena.uzuominos, kritine: sena.kritine }); if (sena.istorija?.length) zinute = [{ tipas: 'info', tekstas: eiga.kritine && id !== 'pagalba' ? 'Tęsi bandymą, kuriame jau buvo pavojinga klaida. Treniruotis gali toliau, bet įskaitai spausk „Iš naujo“.' : 'Tęsi ten, kur baigei. Pradėti nuo pradžios gali mygtuku „Iš naujo“.' }]; }
  $('#lenta').className = 'dirba'; ranka = null; vaizdas.atnaujink(eiga.s, { anim: false });
  zona = 'visas'; sc.iZona(vaizdas.zonos.visas, 0); if (id === 'pagalba') { const z = eiga.zingsnis(); if (z) iZona(kurZona(z.v.t), 1100); }
  piesk();
}
function kitasGedimas() { const g = pam.logika.gedimai, jau = P.skaityk()[pam.kodas]?.gedimai || [], likę = g.filter((x) => !jau.includes(x.id)), is = (likę.length ? likę : g).filter((x) => x.id !== eiga?.gedimas?.id); return is[Math.floor(Math.random() * is.length)]; }
function issaugok() { const p = P.skaityk()[pam.kodas] || {}; P.irasyk(pam.kodas, { eiga: { ...p.eiga, [etapas]: eiga.veiksmu || eiga.istorija.length ? { s: eiga.s, istorija: eiga.istorija.slice(-12), klaidos: [...eiga.klaidos], uzuominos: eiga.uzuominos, kritine: eiga.kritine, gedimas: eiga.gedimas?.id } : null } }); }

function kam() {
  const d = pam.duom; eiga = null; vaizdas.atnaujink({ ...klonas(baigtaBusena(pam.logika)), on: true, apzvalga: true }, { anim: false }); iZona('visas', 0); zonuMygtukai();
  dek($('#lenta'), h('h2', {}, d.pavadinimas), pam.atsargiai && h('p.atsarg', {}, pam.atsargiai), h('p', {}, pam.kam), h('p', {}, h('strong', {}, 'Pastatysi (vaizde – jau baigtas darbas): '), pam.rezultatas), h('p', {}, h('strong', {}, 'Rasi paruošta: '), pam.paruosta),
    h('div.eilut', {}, h('button.pag', { type: 'button', id: 'pradeti', onclick: () => { P.irasyk(pam.kodas, { kam: true }); eik('pamatai'); } }, 'Žiūrėti, kaip daroma'), h('button', { type: 'button', onclick: () => { P.irasyk(pam.kodas, { kam: true }); eik('pagalba', { testi: true }); } }, 'Iš karto daryti su pagalba')),
    h('h3', {}, 'Sauga'), h('ul.t', {}, d.sauga.map((x) => h('li', {}, x))),
    paruostaJau(),
    h('details', {}, h('summary', {}, 'Įrankiai ir medžiagos'), h('ul.t', {}, d.irankiai.map((x) => h('li', {}, x)), d.medziagos.map((m) => h('li', {}, `${m.pavadinimas} (${m.matmenys}) – ${m.kiekis}`)))),
    h('details', {}, h('summary', {}, 'Kada kviesti meistrą'), h('ul.t', {}, d.kada_kviesti_meistra.map((x) => h('li', {}, x)))),
    h('details', {}, h('summary', {}, 'Kuo remiasi skaičiavimai'), h('ul.t', {}, pam.prielaidos.map((x) => h('li', {}, x)))),
    saltiniai(), h('p.meist', {}, 'Pamoką dar turi peržiūrėti meistras.'));
}
// Duomenų žingsniai, kurių simuliatoriuje daryti nereikia, nes jau padaryti
function paruostaJau() {
  const yra = new Set(pam.logika.zingsniai.flatMap((z) => z.nr)), z = pam.duom.zingsniai.filter((q) => !yra.has(q.nr));
  return z.length ? h('details', {}, h('summary', {}, 'Kas čia jau padaryta, o tikrame darbe būtina patikrinti'), z.map((q) => h('div.zing', {}, h('p', {}, q.veiksmas), h('p.kodel', {}, h('strong', {}, 'Kodėl. '), q.kodel), h('p', {}, h('strong', {}, 'Kaip patikrinti. '), q.kaip_patikrinti), skaiciuSarasas(q.skaiciai || [])))) : null;
}
const saltiniai = () => h('details', {}, h('summary', {}, 'Šaltiniai'), h('ul.t', {}, pam.duom.saltiniai.map((s) => h('li', {}, h('a', { href: s.url, target: '_blank', rel: 'noopener' }, s.pavadinimas), ` (žiūrėta ${s.data})`))));
function skaiciai(z) {
  const v = (z.nr || []).flatMap((n) => pam.duom.zingsniai.find((q) => q.nr === n)?.skaiciai || []); if (!v.length) return null;
  return h('details', {}, h('summary', {}, 'Skaičiai ir šaltiniai'), skaiciuSarasas(v));
}
function skaiciuSarasas(v) {
  return h('ul.t', {}, v.map((q) => { const [vnt, ...ap] = String(q.vienetas).split(' ('); return h('li', {}, h('strong', {}, `${String(q.reiksme).replace(/(\d)-(\d)/g, '$1–$2')} ${vnt}`), ap.length ? ` – ${ap.join(' (').replace(/\)$/, '')}. ` : '. ', q.patikrinta === 'taip' || q.patikrinta === true ? h('small', {}, `${q.saltinis}, ${q.punktas}`) : h('span.tiksl', {}, 'tikslinama')); }));
}

/* ---------- Pamatai: parodymas ---------- */
function pamatai() {
  const L = pam.logika, kel = kelias(L, L.pradine()); const bus = [L.pradine()], iv = [null]; for (const { v } of kel.veiksmai) { const r = L.atlikti(bus[bus.length - 1], v); bus.push(r.s); iv.push(r.ivykiai); }
  const zg = L.zingsniai.map((z) => ({ z, nuo: kel.veiksmai.findIndex((q) => q.zingsnis === z.id) })).filter((q) => q.nuo >= 0);
  demo = { kel: kel.veiksmai, bus, iv, zg, i: 0, eina: false, nr: 0 }; vaizdas.atnaujink(bus[0], { anim: false }); zona = 'visas'; sc.iZona(vaizdas.zonos.visas, 0); zonuMygtukai();
  pieskDemo(); leisti();
}
function baigtiDemo() { if (demo) { demo.eina = false; clearTimeout(demo.t); demo = null; } }
const demoZ = () => { let k = 0; demo.zg.forEach((q, j) => { if (q.nuo <= demo.i) k = j; }); return k; };
function leisti() { if (!demo) return; demo.eina = true; pieskDemo(); zingsnisDemo(true); }
function sustabdyti() { if (!demo) return; demo.eina = false; clearTimeout(demo.t); pieskDemo(); }
function zingsnisDemo(pirma) {
  const d = demo; if (!d || !d.eina) return; clearTimeout(d.t);
  if (d.i >= d.kel.length) { d.eina = false; P.irasyk(pam.kodas, { pamatai: true }); etapuJuosta(); pieskDemo(); iZona('visas', 1200); return; }
  const naujas = d.zg.some((q) => q.nuo === d.i), z = d.zg[demoZ()].z, v = d.kel[d.i].v; pieskDemo(); iZona(kurZona(v.t), 900); zymek(v);
  // naujam žingsniui – laikas perskaityti tekstą
  d.t = setTimeout(() => { if (demo !== d || !d.eina) return; d.i++; $('#taikiniai').replaceChildren(); vaizdas.atnaujink(d.bus[d.i]); (d.iv[d.i] || []).forEach((i) => vaizdas.efektas(i, d.bus[d.i])); zinute = d.iv[d.i].filter((i) => i.tekstas); rodykZinia(); d.t = setTimeout(() => zingsnisDemo(), 1900); }, naujas || pirma ? Math.min(9000, 2200 + (z.ka.length + z.kodel.length) * 28) : 1300);
}
function zymek(v) { const L = pam.logika, el = [v.t, v.t2].filter(Boolean).map((t) => { const p = vaizdas.taskas(t, demo.bus[demo.i]); if (!p) return null; const e = h('div.tk.sek.rod', {}, h('span', {}, L.taikiniai[t][0])); e.p = p; return e; }).filter(Boolean); $('#taikiniai').replaceChildren(...el); vietos(); $('#apacia').replaceChildren(rankoje(v.d)); }
function demoI(i) { sustabdyti(); demo.i = Math.max(0, Math.min(demo.kel.length, i)); vaizdas.isvalyk(); vaizdas.atnaujink(demo.bus[demo.i], { anim: false }); zinute = []; rodykZinia(); $('#taikiniai').replaceChildren(); $('#apacia').replaceChildren(); if (demo.i < demo.kel.length) { const v = demo.kel[demo.i].v; iZona(kurZona(v.t), 700); zymek(v); } pieskDemo(); }
function pieskDemo() {
  const k = demoZ(), { z } = demo.zg[k], gal = demo.i >= demo.kel.length; if (k === demo.zg.length - 1 && !P.skaityk()[pam.kodas]?.pamatai) { P.irasyk(pam.kodas, { pamatai: true }); etapuJuosta(); }
  dek($('#lenta'), h('div.zing', {}, h('p.nr', {}, gal ? 'Parodymas baigtas' : `${k + 1} žingsnis iš ${demo.zg.length}`), h('div.juosta', {}, Object.assign(h('i'), { style: `width:${(100 * demo.i) / demo.kel.length}%` })), h('h2', {}, gal ? 'Dabar padaryk pats' : z.pav), h('p', {}, gal ? 'Kitame etape darysi tą patį savo rankomis, o kiekvienas kitas žingsnis bus pažymėtas.' : z.ka), !gal && h('p.kodel', {}, h('strong', {}, 'Kodėl. '), z.kodel), !gal && h('p', {}, h('strong', {}, 'Kaip patikrinti. '), z.tikrinti)),
    h('div.eilut', {}, h('button', { type: 'button', id: 'demoAtgal', disabled: demo.i === 0, onclick: () => { const q = demo.zg[k]; demoI(demo.i > q.nuo ? q.nuo : demo.zg[Math.max(0, k - 1)].nuo); } }, 'Ankstesnis'), !gal && h('button', { type: 'button', id: 'demoLeisti', onclick: () => (demo.eina ? sustabdyti() : leisti()) }, demo.eina ? 'Sustabdyti' : 'Leisti toliau'), !gal && h('button', { type: 'button', id: 'demoKitas', onclick: () => demoI(demo.zg[k + 1]?.nuo ?? demo.kel.length) }, 'Kitas'), gal && h('button', { type: 'button', onclick: () => { demoI(0); leisti(); } }, 'Žiūrėti dar kartą')),
    h('button' + (gal ? '.pag' : ''), { type: 'button', id: 'demoBaigti', onclick: () => { P.irasyk(pam.kodas, { pamatai: true }); eik('pagalba', { testi: true }); } }, gal ? 'Daryti su pagalba' : 'Praleisti ir daryti su pagalba'), !gal && skaiciai(z), h('small', {}, 'Vaizdą gali sukti ir priartinti bet kada.'));
}

/* ---------- Darbas: su pagalba, pats, gedimas ---------- */
const kitas = () => (etapas === 'pagalba' ? eiga.zingsnis() : uzuom);
function piesk() { pieskLenta(); zonuMygtukai(); taikiniai(); rodykZinia(); pieskApacia(); }
function pieskLenta() {
  const L = pam.logika, el = $('#lenta'), slink = el.querySelector('.daiktai')?.scrollLeft || 0, k = kitas(), viso = eiga.zingsniai.length, virs = [];
  // Kol atidarytas klaidos langas, rodomas tas žingsnis, į kurį grąžins „Grįžti prieš klaidą“
  const bus = (eiga.stabdo && eiga.istorija.at(-1)) || eiga.s, nrB = eiga.zingsniai.findIndex((z) => !z.atlikta(bus)), zg = nrB < 0 ? null : { nr: nrB, z: eiga.zingsniai[nrB] }; const aktyvus = document.activeElement?.id;
  if (etapas === 'pagalba') { if (!zg) { P.irasyk(pam.kodas, { pagalba: true }); etapuJuosta(); virs.push(h('h2', {}, 'Viskas padaryta'), h('p', {}, 'Perėjai visą darbą. Dabar tas pats be užuominų – ten jau skaičiuojamas balas.'), h('button.pag', { type: 'button', id: 'toliau', onclick: () => eik('pats') }, 'Daryti pačiam')); } else virs.push(h('p.nr', {}, `${zg.nr + 1} žingsnis iš ${viso}`), !demo && eiga.istorija.some((q) => eiga.zingsniai.every((z, i) => i > zg.nr || z.atlikta(q))) && h('p.liko', {}, 'Šį žingsnį jau buvai padaręs, bet vėlesnis veiksmas jį pakeitė. Padaryk jį dar kartą, kitas darbas išliko.'), h('div.juosta', {}, Object.assign(h('i'), { style: `width:${(100 * zg.nr) / viso}%` })), h('h2', {}, zg.z.pav), zg.z.dabar?.(bus) && h('p.liko', {}, zg.z.dabar(bus)), h('p', {}, zg.z.ka), h('p.kodel', {}, h('strong', {}, 'Kodėl. '), zg.z.kodel), h('p', {}, h('strong', {}, 'Kaip patikrinti. '), zg.z.tikrinti)); }
  if (etapas === 'pats') virs.push(h('h2', {}, 'Padaryk pats'), h('p', {}, `${pam.duom.tikslas}`), pam.baigta && h('p', {}, h('strong', {}, 'Baigta, kai '), pam.baigta), h('p', {}, `Kai manysi, kad viskas atlikta, spausk „Baigiau“.`));
  if (etapas === 'gedimas') virs.push(h('p.nr', {}, 'Rask gedimą'), h('h2', {}, eiga.gedimas.pozymis), h('p', {}, eiga.gedimas.uzduotis || 'Rask priežastį, pataisyk ir išbandyk. Pabaigoje darbą užbaik: viskas uždaryta ir veikia. Saugos eilė galioja ir čia.'));
  if (uzuom) virs.push(h('p.kodel', { id: 'uzuominosTekstas' }, h('strong', {}, `Užuomina: ${maz(uzuom.z.pav)}. `), uzuom.z.dabar?.(eiga.s) || uzuom.z.ka));
  const veiksm = Object.entries(L.mygtukai || {}).filter(([t]) => L.galimi(eiga.s, 'rankos').includes(t)), imk = k && !eiga.stabdo && !L.mygtukai?.[k.v.t] ? k.v.d : null, gr = (det) => L.daiktai.filter((d) => !!d.detale === det && (det || true)).map((d) => daiktas(d, imk));
  const yraDet = L.daiktai.some((d) => d.detale);
  dek(el, h('div.zing', {}, virs), veiksm.map(([t, pav]) => h('button' + (k?.v.t === t ? '.pag' : ''), { type: 'button', id: 'v-' + t, onclick: () => daryk({ d: 'rankos', t }) }, pav)), h('div.irank.zing', {}, h('h3', {}, yraDet ? 'Įrankiai ir detalės' : 'Įrankiai'), h('div.daiktai', {}, gr(false), gr(true))),
    h('div.eilut.valdikliai', {}, h('button', { type: 'button', id: 'atgal', disabled: !eiga.galimaAtgal(), onclick: atgal }, 'Atgal'), h('button', { type: 'button', id: 'isnaujo', onclick: isNaujo }, 'Iš naujo'), etapas !== 'pagalba' && h('button', { type: 'button', id: 'uzuomina', onclick: uzuomina }, `Užuomina (−${BALAI.uzuomina})`), etapas !== 'pagalba' && h('button.pag', { type: 'button', id: 'baigiau', onclick: baigiau }, 'Baigiau')),
    etapas === 'pagalba' && zg && skaiciai(zg.z), pam.sritis === 'Elektra' && h('p.meist', {}, 'Tikrą darbą turi atlikti ar patikrinti atestuotas elektrikas.'));
  const dj = el.querySelector('.daiktai'); if (dj) { dj.scrollLeft = slink; const sek = dj.querySelector('.sek'); if (sek) { const a = sek.offsetLeft - dj.offsetLeft; if (a < dj.scrollLeft || a + sek.offsetWidth > dj.scrollLeft + dj.clientWidth) dj.scrollLeft = a - 40; } }
  const zz = zg?.z.id + etapas + !!uzuom; if (pieskLenta.z !== zz) { pieskLenta.z = zz; el.scrollTop = 0; }
  // reikalingas daiktas turi būti matomas, bet žingsnio pavadinimas lieka ekrane
  { const sek = el.querySelector('.daiktai .sek'), pav = el.querySelector('h2'); if (sek && pav) { const uz = sek.getBoundingClientRect().bottom + 10 - Math.min(el.getBoundingClientRect().bottom, el.querySelector('.valdikliai')?.getBoundingClientRect().top ?? 1e9), iki = pav.getBoundingClientRect().top - el.getBoundingClientRect().top - 8; const vir = sek.getBoundingClientRect().top - el.getBoundingClientRect().top - 12; if (uz > iki && uz > 0) { const id = sek.id.slice(2); pav.after(h('button.pag', { type: 'button', id: 'imkSita', onclick: () => imti(id) }, `Imk: ${pam.logika.daiktai.find((q) => q.id === id).pav}`)); } else if (uz > 0) el.scrollTop += Math.max(0, uz); else if (vir < 0) el.scrollTop += vir; } }
  if (aktyvus) document.getElementById(aktyvus)?.focus({ preventScroll: true });
}
function daiktas(d, imk) {
  const nieko = d.id !== 'rankos' && !pam.logika.galimi(eiga.s, d.id).length, b = h('button' + (imk === d.id && ranka !== d.id ? '.sek' : '') + (nieko ? '.pad' : ''), { type: 'button', id: 'd-' + d.id, 'aria-pressed': String(ranka === d.id), title: d.apie || null, onclick: (e) => { if (b.velktas) { b.velktas = false; return; } imti(ranka === d.id ? null : d.id, e.detail === 0); } });
  b.innerHTML = d.id === 'rankos' ? RANKA : ''; if (d.id !== 'rankos') { const src = minis[pam.kodas + d.id]; b.append(h('img', { alt: '', src: src || 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%221%22 height=%221%22/%3E', 'data-mini': d.id, draggable: 'false' })); if (!src) minieile(d.id); }
  b.append(h('span', {}, d.pav)); const zyma = ranka === d.id ? 'rankoje' : imk === d.id ? 'imk šitą' : null; if (zyma) b.append(h('b.zyma', {}, zyma));
  b.addEventListener('pointerdown', (e) => vilkti(e, d.id, b)); return b;
}
// Paveikslėliai kuriami po vieną, kad neužlaikytų pirmo vaizdo
const eile = []; function minieile(id) { const r = pam; if (eile.some((q) => q.id === id && q.r === r)) return; eile.push({ id, r }); if (eile.length === 1) setTimeout(minikurk, 30); }
function minikurk() { const q = eile[0]; if (!q) return; const o = vaizdai[q.r.kodas]?.miniatiura(q.id); if (o) { minis[q.r.kodas + q.id] = sc.miniatiura(o, 144); if (pam === q.r) document.querySelectorAll(`[data-mini="${q.id}"]`).forEach((e) => { e.src = minis[q.r.kodas + q.id]; }); } eile.shift(); if (eile.length) setTimeout(minikurk, 16); }

function imti(d, klaviatura) { // rankos vaizdo nekeičia: tik pasakoma, kur jų reikia
  atitrauk(); ranka = d; pirmas = laukia = null; let cia = true; const ms = klaviatura ? 0 : undefined; // klaviatūrai – iš karto, kad taškas jau būtų vietoje
  if (d) { const t = pam.logika.galimi(eiga.s, d), k = kitas(); if (k && k.v.d === d) iZona(kurZona(k.v.t), ms); else if (t.length && !t.some((x) => kurZona(x) === zona)) { if (d === 'rankos' && zona !== 'visas') cia = false; else iZona(kurZona(t[0]), ms); } }
  zinute = zinute.filter((z) => z.tipas === 'klaida'); suskleisk(); piesk(); if (d && (!cia || !pam.logika.galimi(eiga.s, d).length)) sakyk(kurSpausti()); if (klaviatura && d) ($('.tk.sek') || $('.tk'))?.focus();
}
function vilkti(e, id, b) {
  if (e.button) return; const x0 = e.clientX, y0 = e.clientY; let g = null;
  const jud = (q) => { const dx = q.clientX - x0, dy = q.clientY - y0; if (!g) { const reikia = e.pointerType === 'mouse' ? Math.hypot(dx, dy) > 8 : dy < -14 && Math.abs(dy) > Math.abs(dx) * 1.2; if (!reikia) return; const im = b.querySelector('img,svg'); g = im.cloneNode(true); g.setAttribute('class', 'velk'); document.body.append(g); b.velktas = true; if (ranka !== id) imti(id); } g.style.left = q.clientX + 'px'; g.style.top = q.clientY + 'px'; q.preventDefault(); };
  const gal = (q) => { removeEventListener('pointermove', jud); removeEventListener('pointerup', gal); removeEventListener('pointercancel', gal); removeEventListener('touchmove', stab); if (!g) return; g.remove(); setTimeout(() => { b.velktas = false; const n = document.getElementById('d-' + id); if (n) n.velktas = false; }, 0); if (q.type === 'pointerup') { const t = artimiausias(q.clientX, q.clientY, 60); if (t) paspausta(t); } };
  const stab = (q) => { if (g) q.preventDefault(); };
  addEventListener('pointermove', jud, { passive: false }); addEventListener('pointerup', gal); addEventListener('pointercancel', gal); addEventListener('touchmove', stab, { passive: false });
}

// Ką sakyti, kai spaudžiama ne į tašką: ar taškų čia yra, ar jie kitoje vietoje, ar daiktui dar ne laikas
// Kai kurių taikinių vieta priklauso nuo būsenos (vamzdžio galas – ant stalo arba jau prie ventilio)
function kurZona(t) { return pam.logika.zona?.(t, demo ? demo.bus[demo.i] : eiga?.s) || pam.logika.taikiniai[t][1]; }
function kurSpausti() {
  const L = pam.logika, v = `„${L.daiktai.find((d) => d.id === ranka).pav}“`, sar = (pirmas ? L.antri(eiga.s, ranka, pirmas) : L.galimi(eiga.s, ranka)).filter((t) => vaizdas.taskas(t, eiga.s));
  const del = L.kodelNe?.(eiga.s, ranka, zona); if (!sar.length) return `${v} dabar niekur netinka. ${del || 'Pasirink kitą daiktą.'}`;
  if (zona === 'visas' || sar.some((t) => kurZona(t) === zona)) return `Rankoje – ${v}. Spausk vieną iš pažymėtų taškų arba pasirink kitą daiktą.`;
  const z = [...new Set(sar.map((t) => kurZona(t)))].map((q) => `„${L.zonos[q] || 'Visas vaizdas'}“`); return `Čia ${v} nepanaudosi.${del ? ' ' + del : ''} ${v} tinka ${z.length > 1 ? `vaizduose ${z.slice(0, -1).join(', ')} ir ` : 'vaizde '}${z.at(-1)}.`;
}
// Spaudžiama tiesiai į vaizdą: tuščios rankos ima tai, ką pasiekia; kitu atveju pasakoma, ko trūksta
function spaustaScena(x, y) {
  if (!eiga || eiga.stabdo || laukia || !['pagalba', 'pats', 'gedimas'].includes(etapas)) return; if (etapas === 'pagalba' && !ranka && !eiga.zingsnis()) return; // baigta – netrukdom perskaityti rezultato
  const pav = (id) => pam.logika.daiktai.find((d) => d.id === id).pav;
  const spausk = (t) => { if (!priartinta(t)) paspausta(t); };
  if (ranka) { const t = artimiausias(x, y, 40); return t ? spausk(t) : sakyk(kurSpausti()); }
  const k = kitas(), r = $('#scena').getBoundingClientRect(), o = {}; sc.kamera.updateMatrixWorld(); let art = null, m = 45;
  for (const t of pam.logika.galimi(eiga.s, 'rankos')) { const p = vaizdas.taskas(t, eiga.s); if (!p) continue; sc.ekrane(p, o); const s = Math.hypot(o.x - (x - r.left), o.y - (y - r.top)); if (o.matosi && s < m) { m = s; art = t; } }
  if (art && (!k || k.v.d === 'rankos')) { const z = zona; imti('rankos'); if (z !== zona) { clearTimeout(veluok); iZona(z, 0); } return spausk(art); }
  const del = zona !== 'visas' && pam.logika.kodelNe?.(eiga.s, 'rankos', zona); if (del) return sakyk(del); // uždengta vieta: pasakoma, ką pirma nuimti
  sakyk(k ? `Rankoje nieko nėra. Pirma paimk daiktą „${pav(k.v.d)}“.` : 'Rankoje nieko nėra. Pirma pasirink rankas, įrankį arba detalę.');
}

/* ---------- Zonos ir taikiniai ---------- */
let veluok = 0;
function iZona(z, ms = 850) { clearTimeout(veluok); zona = z; arti = false; if (zinute.some((q) => q.tipas === 'rodmuo')) rodykZinia(); sc.krastas = 140; sc.iZona(vaizdas.zonos[z], ms); zonuMygtukai(); if (eiga && ranka !== null) taikiniai(); }
function zonuMygtukai() {
  const L = pam.logika, yra = eiga && ranka ? new Set((pirmas ? L.antri(eiga.s, ranka, pirmas) : L.galimi(eiga.s, ranka)).map((t) => kurZona(t))) : new Set();
  $('#zonos').replaceChildren(...[['visas', 'Visas vaizdas'], ...Object.entries(L.zonos)].map(([id, pav]) => h('button' + (yra.has(id) ? '.cia' : ''), { type: 'button', 'data-zona': id, 'aria-pressed': String(zona === id), onclick: () => { iZona(id); suskleisk(); if (eiga) taikiniai(); if (zinute.some((z) => z.patarimas)) { zinute = zinute.filter((z) => !z.patarimas); rodykZinia(); } if (eiga && ranka && !eiga.stabdo && !laukia && !yra.has(id) && id !== 'visas') sakyk(kurSpausti()); } }, pav)), h('button.des', { type: 'button', id: 'rentgenas', 'aria-pressed': String(rent), onclick: () => { rent = !rent; vaizdas.rentgenas.f(rent); zonuMygtukai(); } }, vaizdas.rentgenas.pav));
  const j = $('#zonos'), a = j.querySelector('[aria-pressed=true]'); zinutesVieta(); requestAnimationFrame(krastai); if (j.scrollWidth > j.clientWidth) j.scrollLeft = a.offsetLeft - (j.clientWidth - a.offsetWidth) / 2;
}
function zinutesVieta() { const j = $('#zonos'); if (j.offsetHeight) $('#zinia').style.top = `${j.offsetTop + j.offsetHeight + (matchMedia('(max-width:860px)').matches ? 5 : 10)}px`; }
function taikiniai() {
  const L = pam.logika, d = $('#taikiniai'); if (!ranka || laukia || eiga.stabdo) { d.replaceChildren(); return; }
  const k = kitas(), sar = pirmas ? [pirmas, ...L.antri(eiga.s, ranka, pirmas)] : L.galimi(eiga.s, ranka), nor = k && k.v.d === ranka ? (pirmas ? (k.v.t === pirmas ? k.v.t2 : k.v.t2 === pirmas ? k.v.t : null) : k.v.t) : null;
  const siuo = sar.filter((t) => zona === 'visas' || kurZona(t) === zona), el = siuo.map((t) => { const p = vaizdas.taskas(t, eiga.s); if (!p) return null; const sek = t === nor, e = h('button.tk' + (sek ? '.sek.rod' : '') + (t === pirmas ? '.imtas.rod' : '') + ((zona === 'visas' ? kurZona(t) === 'visas' || (pirmas && L.antriVisi) : siuo.length <= 12 || arti) ? '.rod' : ''), { type: 'button', 'data-t': t, 'aria-label': L.taikiniai[t][0], onclick: (q) => { if (q.detail && arti && sc.kamJud) return; /* vaizdas dar artėja – taškai juda */ const n = q.detail && q.clientX ? artimiausias(q.clientX, q.clientY, 40) || t : t; if (e.burys && zona === 'visas') { iZona(kurZona(t), q.detail ? undefined : 0); if (!q.detail) ($('.tk.sek') || $('.tk'))?.focus(); } else if (!q.detail || !priartinta(n)) paspausta(n, q.detail === 0); } }, h('span', {}, L.taikiniai[t][0])); e.p = p; return e; }).filter(Boolean);
  const buvo = document.activeElement?.dataset?.t; d.replaceChildren(...el); pastumk(); vietos(); if (buvo) d.querySelector(`[data-t="${buvo}"]`)?.focus();
}
// Apžvalgoje tos pačios vietos taškai, sulipę vienas ant kito, virsta vienu – su vietos pavadinimu
function burkis() {
  const yra = []; for (const e of [...$('#taikiniai').children].filter((q) => q.dataset?.t).sort((a, b) => b.classList.contains('sek') - a.classList.contains('sek'))) {
    if (e.vardas === undefined) { e.vardas = e.firstChild.textContent; e.buvoRod = e.classList.contains('rod'); }
    const z = kurZona(e.dataset.t), g = zona === 'visas' && z !== 'visas' && e.style.visibility !== 'hidden' ? yra.find((q) => q.z === z && Math.hypot(q.e.X - e.X, q.e.Y - e.Y) < 60) : null; e.burys = false;
    if (g) { e.style.visibility = 'hidden'; g.e.burys = true; } else if (e.style.visibility !== 'hidden') yra.push({ e, z });
  }
  for (const { e, z } of yra) { const v = e.burys && !e.classList.contains('sek') ? pam.logika.zonos[z] : e.vardas; if (e.rodo !== v) { e.rodo = v; e.firstChild.textContent = v; e.setAttribute('aria-label', v); e.W = 0; } e.classList.toggle('rod', e.buvoRod || e.burys); }
}
const TRUMPI = { rele: 'Relė', releT: 'T', lizdas: 'Lizdas', veikia: 'Lizdas', zymos: 'Užrašai', svgL: 'L', svgN: 'N', svgPE: '⏚ (PE)', lL: 'L', lN: 'N', lPE: '⏚ (PE)' };
function vietos() {
  sc.kamera.updateMatrixWorld(); const o = {}; for (const e of $('#taikiniai').children) { if (!e.p) continue; sc.ekrane(e.p, o); e.X = o.x; e.Y = o.y; e.style.transform = `translate(${o.x.toFixed(1)}px,${o.y.toFixed(1)}px)`; e.style.visibility = o.matosi ? '' : 'hidden'; }
  burkis();
  // Užrašai nesikerta: jei netelpa vienoje pusėje, verčiami į kitą, o jei ir ten užimta – slepiami
  const tk = [...$('#taikiniai').children].filter((e) => e.p && e.style.visibility !== 'hidden').sort((a, b) => b.classList.contains('sek') - a.classList.contains('sek') || a.Y - b.Y || a.X - b.X);
  const taskai = tk.map((e) => ({ e, x: e.X - 13, y: e.Y - 13, w: 26, h: 26 })), daug = tk.length > 4;
  const juo = $('#apacia').firstElementChild?.getBoundingClientRect(), dug = juo?.height ? juo.top - $('#scena').getBoundingClientRect().top + 4 : sc.aukstis; // neužlįsti po apatine juosta
  const vid = daug ? tk.reduce((a, e) => a + e.X, 0) / tk.length : -1; // daug taškų – užrašai į išorę
  const svarbus = (e) => e.classList.contains('sek') || e.classList.contains('imtas');
  for (const e of tk) if (!e.W) { const sp = e.firstChild; e.ilgas = sp.textContent; e.trumpas = e.ilgas.startsWith('Automatas') ? e.ilgas.match(/„(.+?)“/)[1] : TRUMPI[e.dataset.t] || e.ilgas.split(' – ')[0]; e.W = sp.offsetWidth; sp.textContent = e.trumpas; e.WT = sp.offsetWidth; sp.textContent = e.ilgas; }
  const dek1 = (eile, visiTrumpi) => {
    const uz = zinDeze ? [...taskai, zinDeze] : [...taskai], isd = []; let be = 0;
    const laisva = (r) => r.x >= 2 && r.x + r.w <= sc.plotis - 2 && r.y >= 2 && r.y + r.h <= dug && !uz.some((q) => q.e !== r.e && q.x < r.x + r.w && r.x < q.x + q.w && q.y < r.y + r.h && r.y < q.y + q.h);
    const vietosAt = (e, w) => { const de = { e, k: '', x: e.X + 16, y: e.Y - 13, w, h: 26 }, ka = { e, k: 'kair', x: e.X - 16 - w, y: e.Y - 13, w, h: 26 }, sm = [{ e, k: 'virs', x: e.X - w / 2, y: e.Y - 41, w, h: 26 }, { e, k: 'apac', x: e.X - w / 2, y: e.Y + 13, w, h: 25 }]; return [...(e.X < vid ? [ka, de] : [de, ka]), ...sm]; };
    for (const e of eile) {
      const sv = svarbus(e) && !visiTrumpi, ilgi = vietosAt(e, visiTrumpi ? e.WT : e.W); let r = ilgi.find(laisva), tr = !!visiTrumpi;
      if (!r && !sv && e.WT < e.W) { r = vietosAt(e, e.WT).find(laisva); tr = !!r; }
      const slept = !r && !sv; r ||= ilgi.find((q) => q.x >= 2 && q.x + q.w <= sc.plotis - 2) || ilgi[e.X < sc.plotis * 0.55 ? 0 : 1];
      if (e.classList.contains('rod')) { if (slept) be++; else uz.push(r); }
      isd.push({ e, k: r.k, tr, slept });
    }
    return { isd, be };
  };
  // Jei kuris vardas netelpa, bandoma dėlioti kita tvarka
  const tvarkos = [(a, b) => a.Y - b.Y, (a, b) => b.Y - a.Y, (a, b) => a.X - b.X, (a, b) => b.X - a.X, (a, b) => Math.abs(b.X - vid) - Math.abs(a.X - vid), (a, b) => Math.abs(a.X - vid) - Math.abs(b.X - vid)];
  let ger = dek1(tk); if (ger.be) for (const tr of [false, true]) for (const f of tvarkos) { if (!ger.be) break; const g = dek1([...tk].sort((a, b) => svarbus(b) - svarbus(a) || f(a, b)), tr); if (g.be < ger.be) ger = g; }
  for (const { e, k, tr, slept } of ger.isd) { const sp = e.firstChild, tx = tr ? e.trumpas : e.ilgas; if (sp.textContent !== tx) sp.textContent = tx; for (const q of ['kair', 'virs', 'apac']) e.classList.toggle(q, q === k); e.classList.toggle('sleptas', slept); }
}
function artimiausias(x, y, riba) { const r = $('#scena').getBoundingClientRect(); let g = null, m = riba; for (const e of $('#taikiniai').children) { if (e.style.visibility === 'hidden' || !e.dataset.t) continue; const s = Math.hypot(e.X - (x - r.left), e.Y - (y - r.top)); if (s < m) { m = s; g = e.dataset.t; } } return g; }
// Apžvalgoje arti vienas kito esantys taškai pirma priartinami, kad nebūtų paspausta ne ten
// Matavimo rezultatas lieka matomas: patarimas tik prirašomas po juo
function sakyk(tekstas) { const mat = zinute.some((z) => z.tipas === 'rodmuo'); zinute = [...zinute.filter((z) => z.tipas === 'klaida' || (mat && !z.patarimas)), { tipas: 'info', tekstas, patarimas: true }]; rodykZinia(); }
// Susigrūdus taškams pirmas palietimas tik priartina, antras – pasirenka: pirštu nepataikysi į kaimyninį automatą
function priartinta(t) {
  if (zona === 'visas' && [...$('#taikiniai').children].some((e) => e.dataset.t === t && e.burys)) { iZona(kurZona(t)); return true; }
  if (arti || !susigrude(t, zona === 'visas' ? 34 : matchMedia('(pointer:coarse)').matches ? 26 : 13)) return false; if (zona === 'visas') { iZona(kurZona(t)); return true; }
  const a = taskoEl(t), d = Math.min(...[...$('#taikiniai').children].filter((e) => e !== a && e.dataset.t && e.style.visibility !== 'hidden').map((e) => Math.hypot(e.X - a.X, e.Y - a.Y)));
  priartink(t, Math.max(0.17, Math.min(0.4, d / 28))); taikiniai(); sakyk('Priartinta. Dabar spausk tikslų tašką.'); return true;
}
const taskoEl = (t) => [...$('#taikiniai').children].find((e) => e.dataset.t === t);
function susigrude(t, riba) { const v = [...$('#taikiniai').children].filter((e) => e.dataset.t && e.style.visibility !== 'hidden'), a = v.find((e) => e.dataset.t === t); return kurZona(t) !== 'visas' && v.some((e) => e !== a && Math.hypot(e.X - a.X, e.Y - a.Y) < riba); }
function paspausta(t, klav) {
  const L = pam.logika; if (pirmas === t) { pirmas = null; piesk(); return; }
  if (pirmas) return ruosk({ d: ranka, t: pirmas, t2: t }, klav);
  const a = L.antri(eiga.s, ranka, t); if (a) { if (!telpaArti(a)) atitrauk(); pirmas = t; zinute = []; const kk = kitas(), t2 = kk && kk.v.d === ranka && kk.v.t === t && kk.v.t2, z2 = t2 ? kurZona(t2) : L.antriVisi ? 'visas' : a.length && !a.some((x) => kurZona(x) === zona) ? kurZona(a[0]) : zona; if (z2 !== zona && !(t2 && zona === 'visas')) iZona(z2, klav ? 0 : undefined); piesk(); if (klav) ($('.tk.sek') || [...document.querySelectorAll('.tk')].find((e) => e.dataset.t !== t))?.focus(); return; }
  ruosk({ d: ranka, t }, klav);
}
// Veržiant vaizdas priartinamas prie jungties, kad matytųsi, kaip ji susispaudžia
let arti = false;
// f – kokia vaizdo dalis lieka: susigrūdusiems taškams tiek, kad pirštu pataikytum
function priartink(t, f = 0.4) { const a = vaizdas.taskas(t, eiga.s), z = vaizdas.zonos[zona]; if (!a || !z || zona === 'visas') return; arti = true; sc.iZona({ i: a.toArray(), is: (vaizdas.arti?.[t] || z.is.map((x, i) => x - z.i[i])).map((x, i) => a.getComponent(i) + x), plotis: z.plotis * f, aukstis: z.aukstis * f }, 600); }
// Priartinus lieka arti, jei ir antro taško galima spausti neatitolus – telefone nereikia artinti iš naujo
function telpaArti(a) { if (!arti) return false; const o = {}; sc.kamera.updateMatrixWorld(); return a.every((x) => { const p = kurZona(x) === zona && vaizdas.taskas(x, eiga.s); if (!p) return false; sc.ekrane(p, o); return o.matosi && o.x > 16 && o.x < sc.plotis - 16 && o.y > 70 && o.y < sc.aukstis - 80; }); }
function atitrauk() { if (arti) { arti = false; sc.iZona(vaizdas.zonos[zona], 600); } }
function ruosk(v, klav) { const p = pam.logika.parametras(eiga.s, v); if (!p) return daryk(v); laukia = { v, p }; piesk(); if (p.tipas === 'sukti') priartink(v.t); if (klav) ($('#skale') || $('#slank') || $('#apacia button:not(:disabled)'))?.focus(); }

/* ---------- Apatinė juosta: kas rankoje arba kiek sukti ---------- */
function rankoje(d) { const q = pam.logika.daiktai.find((x) => x.id === d); return h('div.ranka', {}, d !== 'rankos' && minis[pam.kodas + d] && h('img', { alt: '', src: minis[pam.kodas + d] }), h('span', {}, q.pav)); }
function pieskApacia() { apaciosTurinys(); pastumk(); vietos(); }
// Vaizdas pakeliamas tiek, kiek jį uždengia apatinis langelis, o telefone nuleidžiamas po žinute, kad ji neuždengtų darbo vietos
let zinDeze = null, posJud = 0;
function pastumk() {
  const c = $('#scena').getBoundingClientRect(), z = $('#zinia').getBoundingClientRect(), par = $('#apacia .par'), n = ++posJud, buvo = sc._posl || 0; zinDeze = z.height ? { x: z.left - c.left, y: z.top - c.top, w: z.width, h: z.height } : null;
  if (par) { sc.poslink(Math.min(Math.max(0, c.bottom - par.getBoundingClientRect().top) * 0.45, sc.aukstis * 0.3)); return; }
  if (sc.kamJud) return; // kamerai sustojus bus kviečiama dar kartą
  let px = 0, m = 1; const mb = sc._mast || 1, H2 = sc.aukstis / 2;
  if (matchMedia('(max-width:860px)').matches) {
    const juo = $('#apacia').firstElementChild?.getBoundingClientRect(), dug = (juo?.height ? juo.top - c.top : sc.aukstis) - 16, mygt = $('#zonos').offsetTop + $('#zonos').offsetHeight + 14, virs = zinDeze ? zinDeze.y + zinDeze.h + 16 : mygt, tarp = (x, a, b) => Math.max(a, Math.min(b, x));
    // taškų aukštis, koks būtų vaizdo nepastūmus
    sc.kamera.updateMatrixWorld(); const o = {}, sek = [], ys = []; for (const e of $('#taikiniai').children) if (e.p) { sc.ekrane(e.p, o); const y = (o.y + buvo - H2) * mb + H2, x = (o.x - sc.plotis / 2) * mb + sc.plotis / 2; if (o.prieky && x > 0 && x < sc.plotis && y > 0 && y < sc.aukstis) { ys.push(y); if (e.classList.contains('sek')) sek.push(y); } }
    if (zinDeze) px = tarp((sc.aukstis - virs - dug) / 2 - 14, -sc.aukstis * 0.24, 0);
    // nė vienas taškas neturi atsidurti po apatine juosta; jei telpa – nė po žinute
    const plotas = Math.max(...ys) - Math.min(...ys); if (!sek.length && plotas > dug - virs) { m = Math.min(1.5, plotas / Math.max(40, dug - virs)); ys.forEach((y, i) => { ys[i] = (y - H2) / m + H2; }); } // netelpa – vaizdas atitolinamas
    if (ys.length) { const a = Math.max(...ys) - dug, b = Math.min(...ys) - virs, b2 = Math.min(...ys) - mygt; px = a <= b ? tarp(px, a, b) : a <= b2 ? a : (a + b2) / 2; }
    if (sek.length) px = tarp(px, sek[0] - dug, Math.max(sek[0] - dug, sek[0] - virs));
    px = tarp(px, -sc.aukstis * 0.4, sc.aukstis * 0.4);
  }
  if (Math.abs(px - buvo) > 0.5 || Math.abs(m - mb) > 0.005) sc.judink(220, (k) => { if (n === posJud) sc.poslink(buvo + (px - buvo) * k, mb + (m - mb) * k); }, { sesel: false });
}
function apaciosTurinys() {
  const L = pam.logika, a = $('#apacia'); if (eiga.stabdo || !ranka) { a.replaceChildren(); return; }
  if (laukia) { const { v, p } = laukia, k = kitas(), siul = k && k.v.d === v.d && k.v.t === v.t ? k.v.kiek : null, uz = () => { laukia = null; pirmas = null; vaizdas.atnaujink(eiga.s, { anim: false }); atitrauk(); piesk(); }, ok = (x) => daryk({ ...v, kiek: x }),
    // sukant detalė juda kartu: vaizdas rodo, kas būtų dabar palikus
    ziurek = (x) => { const r = L.atlikti(eiga.s, { ...v, kiek: x }); if (!r.ivykiai.some((i) => i.tipas === 'negalima')) vaizdas.atnaujink(r.s, { anim: false }); }; dek(a, p.tipas === 'sukti' ? skale(h, p, siul, ok, uz, ziurek) : p.tipas === 'slankiklis' ? slankiklis(p, siul, ok, uz, p.gyvai && ziurek) : pasirinkimas(p, ok, uz)); return; }
  const r = rankoje(ranka), t = (pirmas ? L.antri(eiga.s, ranka, pirmas) : L.galimi(eiga.s, ranka)).length;
  r.append(h('span.meist', {}, !t ? 'dabar nėra kur panaudoti' : pirmas ? (ranka === 'gnybtas' ? 'pasirink, su kuo jungti' : L.antriVisi ? `${L.taikiniai[pirmas][0].toLowerCase()} – kur kabinsi?` : 'pasirink antrą tašką') : 'pasirink vietą'), h('button', { type: 'button', id: 'padeti', onclick: () => imti(null) }, 'Atidėti')); a.replaceChildren(r);
}
function slankiklis(p, siul, ok, uz, ziurek) { // ziurek – detalė vaizde juda kartu su slankikliu (laukas gyvai: true)
  let x = p.pradzia; const dyd = h('span.dyd'), ap = h('small'), pies = h('div'), inp = h('input', { type: 'range', id: 'slank', min: String(p.min), max: String(p.max), step: String(p.zingsnis), 'aria-label': p.pav, oninput: () => { x = +inp.value; rod(); if (ziurek) ziurek(x); } }); inp.value = x;
  const rod = () => { dyd.textContent = p.beSkaiciaus ? '' : `${String(x).replace('.', ',')} ${p.vnt}`; ap.textContent = p.rodyti ? p.rodyti(x) : ''; if (p.piesinys) pies.innerHTML = p.piesinys(x); else if (!p.rodyti) pies.innerHTML = laidoPiesinys(x, p.max); inp.setAttribute('aria-valuetext', `${x} ${p.vnt} ${ap.textContent}`); }; rod();
  return h('div.par', {}, h('h3', {}, p.pav), p.apie && h('small', {}, p.apie), pies, inp, siul !== null && siul !== undefined && h('small', {}, `Šiam žingsniui: ${String(siul).replace('.', ',')} ${p.vnt}`), h('div.eil', {}, dyd, ap, h('button', { type: 'button', onclick: uz }, 'Atšaukti'), h('button.pag', { type: 'button', id: 'gerai', onclick: () => ok(x) }, p.mygtukas)));
}
// Atsakymai sumaišomi (visada vienodai), kad teisingas nebūtų vis pirmas
const svoris = (t) => { let a = 6; for (const c of t) a = Math.imul(a ^ c.charCodeAt(0), 16777619) >>> 0; a ^= a >>> 15; a = Math.imul(a, 2246822519) >>> 0; return (a ^ (a >>> 13)) >>> 0; };
function pasirinkimas(p, ok, uz) {
  return h('div.par', {}, h('h3', {}, p.pav), h('div.var', {}, [...p.variantai].sort((a, b) => svoris(a.v + a.pav + p.pav) - svoris(b.v + b.pav + p.pav)).map((q) => { const b = h('button', { type: 'button', 'data-v': q.v, onclick: () => ok(q.v) }); if (q.piesinys) b.innerHTML = kugis(q.piesinys === 'kugisA'); b.append(h('span', {}, h('strong.b', {}, q.pav), q.apie && h('small', {}, q.apie))); return b; })), h('div.eil', {}, h('button', { type: 'button', onclick: uz }, 'Atšaukti')));
}

/* ---------- Veiksmas ir jo pasekmė ---------- */
function daryk(v) {
  clearTimeout(veluok); atitrauk();
  laukia = pirmas = null; vaizdas.isvalyk(); const vieta = kurZona(v.t), { ivykiai } = eiga.daryk(v); for (const i of ivykiai) if (i.tipas === 'rodmuo') { i.zona = vieta; i.vieta = v.t2 ? pam.logika.zonos[vieta] : pam.logika.taikiniai[v.t][0]; } uzuom = null; zinute = ivykiai;
  vaizdas.atnaujink(eiga.s); ivykiai.forEach((i) => vaizdas.efektas(i, eiga.s)); issaugok();
  if ((ranka !== 'rankos' && !pam.logika.galimi(eiga.s, ranka).length) || (etapas === 'pagalba' && !eiga.stabdo && !eiga.zingsnis())) ranka = null;
  piesk(); if (document.activeElement === document.body) document.getElementById('d-' + v.d)?.focus({ preventScroll: true });
  { const q = ivykiai.find((i) => i.ziurek); if (q && zona !== q.ziurek && zona !== 'visas') { iZona(q.ziurek); piesk(); } } // pasekmė matoma kitoje vietoje
  if (eiga.stabdo) { const kl = eiga.stabdo; setTimeout(() => stabdyk(kl), kl.efektas === 'potvynis' || kl.efektas === 'lasa' ? 1100 : 350); }
  if (etapas === 'pagalba' && !eiga.stabdo) { const z = eiga.zingsnis(); if (!z) { if (!ivykiai.some((i) => i.tipas === 'rodmuo')) iZona('visas', 1200); } else if (ranka && (z.v.d === ranka || (zona !== 'visas' && !pam.logika.galimi(eiga.s, ranka).some((t) => kurZona(t) === zona)))) { const kz = kurZona(z.v.t); if (kz !== zona) veluok = setTimeout(() => { if (etapas === 'pagalba' && eiga?.zingsnis() && ranka && !pirmas) iZona(kz); }, 900); } }
  // Vaizde nebeliko ką daryti jokiu daiktu (pvz., nuimta pompa) – grįžtama į bendrą
  else if (!eiga.stabdo && zona !== 'visas' && !pam.logika.daiktai.some((d) => pam.logika.galimi(eiga.s, d.id).some((t) => kurZona(t) === zona))) iZona('visas');
}
// Naujausios klaidos paaiškinimas atvertas, kitos suskleistos, kad neuždengtų vaizdo
function suskleisk() { let k = false; for (const z of zinute) if (z.tipas === 'klaida') { z.atverta = false; k = true; } if (k) rodykZinia(); }
const maz = (t) => (/^\S?[A-ZĄČĘĖĮŠŲŪŽ]/.test(t.slice(1)) ? t : t[0].toLowerCase() + t.slice(1)); // santrumpos (LED, PE) lieka didžiosiomis
function rodykZinia() {
  let nr = 0; const el = [], kls = h('section.kls'); for (const i of zinute) { // klaidų kortelės – kartu: telefone atverta rodoma ekrano apačioje, kad liktų matoma pasekmė ir mygtukai
    if (i.tipas === 'rodmuo' && i.zona && zona !== i.zona && zona !== 'visas') el.push(h('div', {}, `${i.prietaisas}, matuota kitur (${i.vieta}): ${i.tekstas}`)); // kitos vietos rodmuo nerodomas taip, lyg būtų išmatuotas čia
    else if (i.tipas === 'rodmuo') el.push(h('div.rod', {}, h('span', {}, i.prietaisas), h('b', {}, i.tekstas)));
    else if (i.tipas === 'klaida') { if (eiga?.stabdo) continue; const k = pam.logika.klaidos[i.id], at = i.atverta ?? !nr; if (!nr++) el.push(kls); kls.append(h('div', { class: 'kl' }, h('details', { open: at, ontoggle: (e) => { i.atverta = e.target.open; } }, h('summary', {}, h('h3', {}, `Klaida: ${maz(k.pav)}`)), i.rodmuo && h('p', {}, h('strong', {}, i.rodmuo)), h('p', {}, k.pasekme), h('p', {}, h('strong', {}, 'Kodėl. '), k.kodel), h('p', {}, h('strong', {}, 'Kaip taisyti. '), k.taisyti), h('button', { type: 'button', onclick: atgal }, 'Atgal prieš klaidą'), h('button', { type: 'button', onclick: () => { zinute = zinute.filter((z) => z !== i); rodykZinia(); } }, 'Supratau, taisau')))); } else if (i.tekstas) el.push(h('div', {}, i.tekstas));
  } $('#zinia').replaceChildren(...el); if (sc) { pastumk(); vietos(); }
}
function stabdyk(i) {
  if (!eiga?.stabdo) return; const k = pam.logika.klaidos[i.id], d = $('#langas'), tikrai = etapas !== 'pagalba' && k.kritine;
  const uz = (f) => () => { d.close(); f(); };
  dek(d, h('div.virs', {}, h('p', {}, k.kritine ? 'Darbas sustabdytas: pavojinga klaida' : 'Stabtelėk: čia klaida'), h('h2', { id: 'langoPav' }, k.pav)), h('div', {}, i.rodmuo && h('p.rodm', {}, h('strong', {}, i.rodmuo)), h('dl', {}, h('dt', {}, 'Kas nutiktų'), h('dd', {}, k.pasekme), h('dt', {}, 'Kodėl'), h('dd', {}, k.kodel), h('dt', {}, 'Kaip daryti'), h('dd', {}, k.taisyti)), tikrai && h('p', {}, h('strong', {}, 'Šis bandymas neišlaikytas. '), 'Gali grįžti prieš klaidą ir mokytis toliau, bet įskaitai reikės pradėti iš naujo.'),
    h('div.eilut', {}, h('button.pag', { type: 'button', id: 'grizti', onclick: uz(atgal) }, 'Grįžti prieš klaidą'), h('button', { type: 'button', id: 'langoIsnaujo', onclick: uz(isNaujo) }, 'Pradėti iš naujo'))));
  d.oncancel = (e) => { e.preventDefault(); d.close(); atgal(); }; if (!d.open) d.showModal(); $('#grizti').focus();
}
function atgal() { if (!eiga || !eiga.atgal()) return; laukia = pirmas = uzuom = null; zinute = []; vaizdas.isvalyk(); vaizdas.atnaujink(eiga.s); issaugok(); const k = etapas === 'pagalba' && ranka ? kitas() : null, z = k && k.v.d === ranka && kurZona(k.v.t); if (z && z !== zona) iZona(z); piesk(); }
function isNaujo() { eiga.isNaujo(); laukia = pirmas = uzuom = null; ranka = null; zinute = []; vaizdas.isvalyk(); vaizdas.atnaujink(eiga.s, { anim: false }); issaugok(); iZona(etapas === 'pagalba' ? kurZona(eiga.zingsnis().v.t) : 'visas'); piesk(); }
// Telefone juosta slenka į šoną: išblukintas kraštas rodo, kad yra daugiau
function krastai() { for (const j of [$('#etapai'), $('#zonos')]) { j.classList.toggle('desD', j.scrollWidth - j.clientWidth - j.scrollLeft > 4); j.classList.toggle('kaiD', j.scrollLeft > 4); } }
for (const j of [$('#etapai'), $('#zonos')]) j.addEventListener('scroll', krastai, { passive: true }); addEventListener('resize', krastai);
function uzuomina() { uzuom = eiga.uzuomina(); if (!uzuom) { zinute = [{ tipas: 'info', tekstas: 'Viskas padaryta. Spausk „Baigiau“.' }]; piesk(); return; } laukia = pirmas = null; ranka = null; issaugok(); iZona(kurZona(uzuom.v.t)); piesk(); $('#uzuominosTekstas')?.scrollIntoView({ block: 'nearest' }); }

function baigiau() {
  const L = pam.logika, r = eiga.vertinti(), p = P.skaityk()[pam.kodas] || {}, el = $('#lenta'); ranka = null; laukia = pirmas = null; zinute = []; $('#taikiniai').replaceChildren(); $('#apacia').replaceChildren(); rodykZinia(); issaugok();
  if (etapas === 'pats') { if (!p.pats?.iskaityta || r.iskaityta) P.irasyk(pam.kodas, { pats: { balas: r.balas, iskaityta: r.iskaityta || !!p.pats?.iskaityta } }); } else if (r.iskaityta) P.irasyk(pam.kodas, { gedimai: [...new Set([...(p.gedimai || []), eiga.gedimas.id])] });
  etapuJuosta(); if (r.iskaityta) { const e = P.skaityk()[pam.kodas]; P.irasyk(pam.kodas, { eiga: { ...e.eiga, [etapas]: null } }); }
  const kl = (ids) => ids.map((id) => { const k = L.klaidos[id]; return h('li', {}, h('strong', {}, k.pav + (k.kritine ? ' (pavojinga)' : '')), h('span', {}, k.pasekme), h('span', {}, h('b', {}, 'Kodėl. '), k.kodel), h('span', {}, h('b', {}, 'Kaip taisyti. '), k.taisyti)); });
  const likus = r.klaidos.filter((id) => r.liko.includes(id)), buvus = r.klaidos.filter((id) => !r.liko.includes(id)), pries = r.kritine ? `Pavojinga klaida: ${maz(L.klaidos[r.kritine].pav)}. ${r.liko.includes(r.kritine) ? '' : 'Ji jau ištaisyta, bet tikrame darbe antro bandymo gali nebūti. '}Šio bandymo įskaityti nebegalima. Gali grįžti ir pasitreniruoti, o įskaitai pradėk iš naujo.` : !r.truksta.length && !r.liko.length ? (r.iskaityta ? (etapas === 'gedimas' && eiga.gedimas.pabaiga?.[1]) || 'Viskas padaryta ir veikia.' : `Darbas sutvarkytas, bet pakeliui buvo klaidų ar užuominų, o įskaitai reikia ${BALAI.iskaita}. Pabandyk iš naujo.`) : 'Darbas dar nebaigtas.', nera = !r.iskaityta && !r.kritine && !r.truksta.length && !r.liko.length; // taisyti nebėra ko
  el.className = ''; dek(el, h('h2' + (r.iskaityta ? '.gera' : '.bloga'), { id: 'verdiktas' }, r.iskaityta ? (etapas === 'gedimas' ? eiga.gedimas.pabaiga?.[0] || 'Gedimas pašalintas' : 'Išlaikyta') : 'Dar neišlaikyta'), !r.kritine && !r.truksta.length && h('p.rezultatas', {}, `${r.balas} iš 100`), h('p', {}, pries),
    etapas === 'gedimas' && r.iskaityta && h('p.kodel', {}, h('strong', {}, 'Priežastis. '), eiga.gedimas.priezastis, ' ', h('strong', {}, 'Taisymas. '), eiga.gedimas.taisymas),
    h('div.eilut', {}, r.iskaityta && etapas === 'pats' && h('button.pag', { type: 'button', id: 'toliau', onclick: () => eik('gedimas') }, 'Rasti gedimą'), r.iskaityta && etapas === 'gedimas' && h('button.pag', { type: 'button', id: 'toliau', onclick: () => eik('sarasas') }, 'Pasitikrinti'), r.iskaityta && etapas === 'gedimas' && h('button', { type: 'button', id: 'kitasGedimas', onclick: () => { const g = kitasGedimas(); eik('gedimas', { gedimas: g }); } }, 'Kitas gedimas'),
      r.kritine && h('button.pag', { type: 'button', id: 'darkarta', onclick: () => { el.className = 'dirba'; isNaujo(); } }, 'Pradėti iš naujo'), !r.iskaityta && !nera && h(r.kritine ? 'button' : 'button.pag', { type: 'button', id: 'taisyti', onclick: () => { eiga.stabdo = null; el.className = 'dirba'; piesk(); } }, 'Grįžti ir taisyti'), !r.kritine && h(nera ? 'button.pag' : 'button', { type: 'button', id: 'darkarta', onclick: () => { el.className = 'dirba'; isNaujo(); } }, 'Iš naujo')),
    r.truksta.length > 0 && h('div', { id: 'truksta' }, h('h3', {}, `Dar neatlikta: ${r.truksta.length} iš ${eiga.zingsniai.length}`), h('p', {}, 'Grįžk ir pagalvok, kas liko. Jei nerandi, gali pasižiūrėti, bet tai kainuos kaip užuomina.'), h('button', { type: 'button', id: 'kasLiko', onclick: () => { eiga.uzuominos++; issaugok(); dek($('#truksta'), h('h3', {}, 'Dar neatlikta'), h('ul.t', {}, r.truksta.map((z) => h('li', {}, z.pav, eiga.istorija.some((q) => z.atlikta(q)) && ' – jau buvo padaryta, bet vėliau pakeista')))); } }, `Parodyti, kas liko (−${BALAI.uzuomina})`)), likus.length > 0 && h('div', {}, h('h3', {}, 'Klaidos, kurių dar neištaisei'), h('ul.klaidos', {}, kl(likus))), buvus.length > 0 && h('div', {}, h('h3', {}, `Klaidos pakeliui, dabar jų nebėra (po −${BALAI.klaida} už kiekvieną)`), h('ul.klaidos', {}, kl(buvus))), r.uzuominos > 0 && h('p', {}, `Užuominų: ${r.uzuominos}.`));
  el.scrollTop = 0; iZona('visas', 1100); $('#taikiniai').replaceChildren();
}

/* ---------- Pasitikrinimas ---------- */
function sarasas() {
  const d = pam.duom, p = P.skaityk()[pam.kodas] || {}; eiga = null; vaizdas.atnaujink({ ...klonas(baigtaBusena(pam.logika)), on: true }, { anim: false }); iZona('visas', 0); zonuMygtukai();
  const paz = new Set(p.varneles || []), busena = h('p', { id: 'sarBusena', role: 'status' }); const rod = () => { const g = paz.size === d.kontrolinis_sarasas.length; if (g) P.irasyk(pam.kodas, { sarasas: true }); const t = issilaikyta(pam.kodas); busena.textContent = !g ? `Pažymėta ${paz.size} iš ${d.kontrolinis_sarasas.length}.` : t ? 'Pamoka išlaikyta.' : 'Sąrašas peržiūrėtas. Įskaitai dar reikia padaryti pačiam (nuo 80 balų) ir pašalinti bent vieną gedimą.'; etapuJuosta(); };
  const kop = h('button', { type: 'button', id: 'kopijuoti', onclick: async () => {
    const t = `${d.pavadinimas} – kontrolinis sąrašas\n` + d.kontrolinis_sarasas.map((x) => '[ ] ' + x).join('\n');
    // pirma senasis būdas: jis veikia ir rėmelyje, kur Clipboard API uždrausta
    const l = h('textarea', { 'aria-hidden': 'true', style: 'position:fixed;left:-9999px;top:0' }); l.value = t; document.body.append(l); l.select(); let ok = false; try { ok = document.execCommand('copy'); } catch { ok = false; } l.remove(); kop.focus();
    if (!ok) try { await navigator.clipboard.writeText(t); ok = true; } catch { ok = false; }
    kop.textContent = ok ? 'Nukopijuota' : 'Nepavyko nukopijuoti'; setTimeout(() => { kop.textContent = 'Kopijuoti sąrašą'; }, 2500); } }, 'Kopijuoti sąrašą');
  dek($('#lenta'), h('h2', {}, 'Kontrolinis sąrašas'), h('p', {}, 'Pagal tokį pat sąrašą tikrinamas ir tikras darbas. Prie kiekvieno punkto prisimink, kodėl jis čia.'), pam.atsargiai && h('p.atsarg', {}, pam.atsargiai),
    h('ul.sar', {}, d.kontrolinis_sarasas.map((x, i) => h('li', {}, h('label', {}, h('input', { type: 'checkbox', id: 'sar' + i, checked: paz.has(i), onchange: (e) => { if (e.target.checked) paz.add(i); else paz.delete(i); P.irasyk(pam.kodas, { varneles: [...paz] }); rod(); } }), h('span', {}, x))))), busena, h('div.eilut', {}, kop, h('button', { type: 'button', onclick: pradzia }, 'Į pamokų sąrašą')),
    h('h3', {}, 'Kada kviesti meistrą'), h('ul.t', {}, d.kada_kviesti_meistra.map((x) => h('li', {}, x))), saltiniai(), h('p.meist', {}, 'Pamoką dar turi peržiūrėti meistras.')); rod();
}

/* ---------- Klaviatūra ---------- */
addEventListener('keydown', (e) => {
  if ($('#langas').open) return;
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && eiga) { e.preventDefault(); atgal(); return; }
  if (e.key === 'Escape' && eiga && (ranka || laukia)) { const d = ranka; if (laukia || pirmas) { laukia = pirmas = null; vaizdas.atnaujink(eiga.s, { anim: false }); atitrauk(); piesk(); } else { imti(null); document.getElementById('d-' + d)?.focus(); } return; }
  const tk = e.target.closest?.('.tk'); if (tk && e.key.startsWith('Arrow')) { e.preventDefault(); const v = [...document.querySelectorAll('.tk')].filter((q) => q.style.visibility !== 'hidden'), dx = { ArrowRight: 1, ArrowLeft: -1 }[e.key] || 0, dy = { ArrowDown: 1, ArrowUp: -1 }[e.key] || 0; let g = null, m = 1e9; for (const q of v) { if (q === tk) continue; const a = q.X - tk.X, b = q.Y - tk.Y, pr = a * dx + b * dy; if (pr <= 4) continue; const s = pr + 2.2 * Math.abs(dx ? b : a); if (s < m) { m = s; g = q; } } g?.focus(); return; }
  if (e.target.id === 'drobe') { const k = { ArrowLeft: [-0.16, 0], ArrowRight: [0.16, 0], ArrowUp: [0, -0.12], ArrowDown: [0, 0.12] }[e.key]; if (k) { e.preventDefault(); sc.pasuk(...k); } if (e.key === '+' || e.key === '=') sc.artink(0.85); if (e.key === '-') sc.artink(1.18); }
});

/* ---------- Paleidimas ---------- */
function start() {
  $('#namo').addEventListener('click', pradzia); pradzia();
  // tekstas nupiešiamas pirmas, 3D – iš karto po jo
  requestAnimationFrame(() => setTimeout(startas3D, 0));
}
function startas3D() {
  try { sc = new Scena($('#drobe'), { ramu }); } catch (e) { $('#kraunama').textContent = 'Šis įrenginys nerodo 3D vaizdo (WebGL). Atnaujink naršyklę arba atidaryk kitame įrenginyje.'; console.info(String(e)); return; }
  { const dr = $('#drobe'); let x0, y0, t0; dr.addEventListener('pointerdown', (e) => { x0 = e.clientX; y0 = e.clientY; t0 = e.isPrimary && !e.button ? e.timeStamp : -1e9; }); dr.addEventListener('pointerup', (e) => { if (e.timeStamp - t0 < 500 && Math.hypot(e.clientX - x0, e.clientY - y0) < 7) spaustaScena(e.clientX, e.clientY); }); }
  sc.klausytojai.add(vietos); sc.poJudesio = () => { if (pam && eiga && !demo) pastumk(); }; if (!pam) { sc.krastas = 0; rodykScena(pamokos[0]); } $('#kraunama').remove();
  // bandymams: būsena ir valdymas iš testų
  window.mokykla = { kurZona, get eiga() { return eiga; }, get etapas() { return etapas; }, sc, pamokos, eik, imti, daryk, ruosk, vaizdas: () => vaizdas, get arti() { return arti; }, get zona() { return zona; }, get ranka() { return ranka; }, get pirmas() { return pirmas; }, get laukia() { return laukia; }, get pam() { return pam; } };
}
start();
