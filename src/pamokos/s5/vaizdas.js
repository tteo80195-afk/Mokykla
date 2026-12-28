// S5 vaizdas: vonios kampas su dušo duobe grindyse, nuotakas iki stovo, dangos sluoksniai, plytelės ir bandymai. Būsena → 3D.
import { THREE, v3, grupe, padek, tinkl, cil, deze, verzleSesiakampe } from '../../trimate/formos.js';
import { M, std, fiz, dazai, plyteles } from '../../trimate/medziagos.js';
import { rutulinis } from '../../trimate/detales/vamzdziai.js';
import { kibiras } from '../../trimate/detales/santechnika.js';
import { Detale, Reiksme, Lasai } from '../../trimate/judesys.js';
import * as D from './detales.js';
import { SK, praleidimai, kritimas, PLYSIAI } from './logika.js';

const T2 = Math.PI / 2;
const RF = 125, FT = SK.grindys * 10; // likusių grindų viršus be plytelių ir gatavos grindys, mm
const CZ = 450, VX = -650, STOV = [-1470, 75], ATS = [-1411, 122], LY = 1190; // trapo vidurys, vandens linija, stovas, atšaka, įvadų aukštis
const TB = { A: 30, B: 15, C: 35 }; // trapo apačios aukštis virš perdangos
const krastas = (s) => (s.nuol === null ? 112 : 105 + 2 * s.nuol); // duobės kraštas (nuolydis piešinyje padidintas 2 kartus)
const aukstisG = (s, x, z, pr = 0) => { const q = Math.max(Math.abs(x), Math.abs(z - CZ)); return (q <= 110 ? 105 : 105 + ((krastas(s) - 105) * (Math.min(q, 450) - 110)) / 340) + pr; };
const virsus = (s, x, z) => (s.plyt ? aukstisG(s, x, z, 15) : s.misinys ? aukstisG(s, x, z) : 0); // dušo dugno paviršius taške

// Dušo dugnas: kvadratiniai žiedai aplink trapą
function dugnas(s, vid, pr, siurkstus = false) {
  const Z = [vid, 110, 170, 240, 310, 380, 450].filter((q, i, a) => q >= vid && a.indexOf(q) === i).sort((a, b) => a - b), k = 8, n = 4 * k, pos = [], uv = [], ix = [];
  Z.forEach((q, i) => { for (let j = 0; j < n; j++) { const side = Math.floor(j / k), t = -q + (2 * q * (j % k)) / k; const [x, dz] = [[t, -q], [q, t], [-t, q], [-q, -t]][side]; const z = CZ + dz; const y = aukstisG(s, x, z, pr) + (siurkstus && q > 120 && i < Z.length - 1 ? ((j * 7 + i * 13) % 5) - 2 : 0); pos.push(x, y, z); uv.push(x / 600, -z / 600); } });
  for (let i = 0; i < Z.length - 1; i++) for (let j = 0; j < n; j++) { const a = i * n + j, b = i * n + ((j + 1) % n), c = a + n, d = b + n; ix.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); return g;
}
const plokstuma = (w, h, mt, x, y, z, rx = 0, ry = 0) => tinkl(new THREE.PlaneGeometry(w, h), mt, { x, y, z, rx, ry, seselis: false });
// Plokštuma su raštu, kurio mastelis – 600 mm
function sienele(w, h, mt, x, y, z, ry = 0) { const g = new THREE.PlaneGeometry(w, h), u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, (u.getX(i) * w) / 600, (u.getY(i) * h) / 600); return tinkl(g, mt, { x, y, z, ry, seselis: false }); }
// Grindų plotas aplink dušą (su grioveliu vamzdžiui)
const GRIOV = [[-450, 390], [-895, 390], [-1150, 325], [-1375, 95], [-1465, 185], [-1210, 440], [-905, 510], [-450, 510]];
const forma = (tsk) => new THREE.Shape(tsk.map(([x, z]) => new THREE.Vector2(x, z)));
const plokste3 = (tsk, y0, y1, mt) => { const g = new THREE.ExtrudeGeometry(forma(tsk), { depth: y1 - y0, bevelEnabled: false }); g.rotateX(T2); g.translate(0, y1, 0); const o = tinkl(g, mt); o.castShadow = false; return o; };
const APLINK = [[-1750, 0], [-450, 0], ...GRIOV, [-450, 900], [450, 900], [450, 1550], [-1750, 1550]];
const APLINK_P = [[-1750, 0], [-450, 0], [-450, 900], [450, 900], [450, 1550], [-1750, 1550]];

export function kurti(sc) {
  const g = new THREE.Group(), m = D.mat();
  const permat = []; // medžiagos, kurias peršviečia mygtukas
  const pm = (mt, op = 1) => { mt.userData.op = op; if (op < 1) { mt.transparent = true; mt.opacity = op; } mt.side = THREE.DoubleSide; permat.push(mt); return mt; };
  // ---- patalpa ----
  const siena = dazai('#d9d5cb', 12, 9);
  g.add(plokstuma(2200, 2500, siena, -650, 1250, -2), plokstuma(1550, 2500, dazai('#d2cec4', 9, 9), 452, 1250, 775, 0, -T2), plokstuma(2200, 1550, dazai('#8f8b84', 10, 7), -650, 0, 775, -T2));
  const lyg = pm(dazai('#aba69c', 6, 6)); lyg.map = null;
  g.add(plokste3(APLINK, 0, RF, lyg));
  // gatavų grindų ir dušo galvutės žymos ant sienų
  const bruksniai = (y, sp, x0, x1, z) => { const o = new THREE.Group(), mt = std({ color: sp, roughness: 0.7 }); for (let x = x0; x < x1 - 20; x += 60) o.add(tinkl(deze(34, 5, 1.6, 0.4), mt, { x: x + 17, y, z, seselis: false })); return o; };
  g.add(bruksniai(FT, '#1f63b5', -860, -450, 1), bruksniai(FT + SK.galvute * 10, '#b3372b', -450, 450, 13));
  const eg = D.uzrasas(200, 40, 'gatavos grindys', { spalva: '#14406f', dydis: 23 }); eg.position.set(-570, FT + 34, 3); g.add(eg);
  const ed = D.uzrasas(360, 64, `dušo galvutė ${SK.galvute} cm`, { spalva: '#8c2318', dydis: 35 }); ed.position.set(-250, FT + SK.galvute * 10 - 50, 13); g.add(ed);
  // ---- vandens linija: ventilis, čiaupas virš kibiro, atvadas į sieną ----
  const pl = fiz({ color: '#eceae4', roughness: 0.4 });
  g.add(D.atk(v3(VX, RF, 40), v3(VX, 1260, 40), 13, pl), D.atk(v3(VX, 1260, 40), v3(VX + 120, 1260, 40), 13, pl), D.atk(v3(VX + 120, 1260, 40), v3(VX + 120, 1260, -10), 13, pl), tinkl(new THREE.SphereGeometry(16, 20, 14), pl, { x: VX, y: 1260, z: 40 }));
  for (const y of [300, 1000]) g.add(tinkl(deze(40, 18, 40, 4), M.plienas, { x: VX, y, z: 20 }));
  const vent = padek(rutulinis(), VX, 760, 40, 0, 0, T2); g.add(vent);
  const ventR = new Reiksme(sc, (k) => { vent.rankena.rotation.z = -T2 * (1 - k); }, 1);
  g.add(tinkl(verzleSesiakampe(36, 34, 0, true), M.zalvaris, { x: VX, y: 483, z: 40 }), D.atk(v3(VX, 500, 40), v3(VX, 500, 110), 14, M.chromas), D.lankstas([v3(VX, 500, 106), v3(VX, 498, 132), v3(VX, 478, 148), v3(VX, 450, 150)], 9, M.chromas, 24), tinkl(cil(11, 14, 24), M.chromas, { x: VX, y: 444, z: 150 }), tinkl(cil(6, 22, 20), M.chromas, { x: VX, y: 516, z: 100 }));
  const rankenele = tinkl(deze(54, 10, 10, 3), M.melyna, { x: VX, y: 528, z: 100 }); g.add(rankenele);
  const ciaupR = new Reiksme(sc, (k) => { rankenele.rotation.y = T2 * k; }, 0);
  const kib = padek(kibiras(), VX, RF, 180); g.add(kib);
  // ---- stovas su atšaka ----
  g.add(D.atk(v3(STOV[0], 0, STOV[1]), v3(STOV[0], 1600, STOV[1]), 55, M.ppPilkas));
  for (const y of [300, 900, 1560]) g.add(tinkl(cil(62, 40, 40), M.ppPilkas, { x: STOV[0], y, z: STOV[1] }));
  g.add(D.atk(v3(STOV[0], 50, STOV[1]), v3(ATS[0], 50, ATS[1]), 38, M.ppPilkas));
  // ---- langas, taburetė su apsauga ----
  const remas = std({ color: '#f4f2ec', roughness: 0.5 }), LX = -990, LYY = 1650;
  g.add(plokstuma(300, 360, new THREE.MeshBasicMaterial({ color: '#bcdcef' }), LX, LYY, 0));
  for (const [x, y, w, h] of [[-165, 0, 30, 420], [165, 0, 30, 420], [0, 195, 360, 30], [0, -195, 360, 30]]) g.add(tinkl(deze(w, h, 34, 4), remas, { x: LX + x, y: LYY + y, z: 14 }));
  const sasaja = new THREE.Group(); sasaja.position.set(LX - 148, LYY, 26); g.add(sasaja);
  sasaja.add(tinkl(deze(296, 26, 24, 4), remas, { x: 148, y: 165 }), tinkl(deze(296, 26, 24, 4), remas, { x: 148, y: -165 }), tinkl(deze(26, 356, 24, 4), remas, { x: 13 }), tinkl(deze(26, 356, 24, 4), remas, { x: 283 }), tinkl(deze(248, 308, 4, 1), m.stiklas, { x: 148, seselis: false }), tinkl(deze(14, 70, 18, 4), M.chromasM, { x: 280, z: 20 }));
  const langR = new Reiksme(sc, (k) => { sasaja.rotation.y = -1.25 * k; }, 0);
  g.add(padek(D.taburete(), -930, RF, 1080));
  const apsauga = padek(D.pirstinesAkiniai(), -955, RF + 256, 1090); g.add(apsauga);
  // ---- lizdas dešinėje sienoje ----
  const dalis = (raktas, statyk, tevas = g) => { let sen = null, obj = null; return (s) => { const r = JSON.stringify(raktas(s)); if (r === sen) return obj; sen = r; if (obj) tevas.remove(obj); obj = statyk(s) || new THREE.Group(); tevas.add(obj); return obj; }; };
  const lizdas = dalis((s) => [s.lizdas], (s) => padek(D.lizdas(s.lizdas), 446, 1240, 760, 0, -T2));
  // ---- išmatuoti dydžiai ----
  const matmenys = dalis((s) => [s.mg && !s.misinys, s.mt && !s.misinys && s.vamzd === null], (s) => {
    const o = new THREE.Group(), j = M.geltona;
    if (s.mg && !s.misinys) { o.add(tinkl(deze(14, FT, 3, 1), j, { x: 432, y: FT / 2, z: 640, seselis: false }), tinkl(deze(70, 5, 5, 1), M.juodasPl, { x: 432, y: FT, z: 640, seselis: false })); const e = D.uzrasas(110, 44, `${SK.grindys} cm`, { dydis: 27 }); e.position.set(350, 66, 660); o.add(e); }
    if (s.mt && !s.misinys && s.vamzd === null) { for (const [a, b] of [[[-110, 560], [-930, 560]], [[-930, 560], [-1380, 200]]]) for (let i = 0; i < 1; i += 0.12) o.add(D.atk(v3(a[0] + (b[0] - a[0]) * i, RF + 5, a[1] + (b[1] - a[1]) * i), v3(a[0] + (b[0] - a[0]) * (i + 0.07), RF + 5, a[1] + (b[1] - a[1]) * (i + 0.07)), 4, j, 8)); const e = D.uzrasas(120, 44, `${String(SK.trasa).replace('.', ',')} m`, { dydis: 27 }); e.position.set(-760, RF + 8, 620); e.rotation.x = -T2; o.add(e); }
    return o;
  });
  // gatavų grindų aukštis dušo vietoje, kol grindys dar neišlietos: kad matytųsi, ar trapas telpa
  const lygisG = dalis((s) => [!!s.trapas && !s.misinys], (s) => {
    if (!s.trapas || s.misinys) return null;
    const o = new THREE.Group(), mt = std({ color: '#1f63b5', roughness: 0.7 });
    for (let q = -450; q < 440; q += 90) { o.add(D.atk(v3(q, FT, 900), v3(q + 50, FT, 900), 4, mt, 8), D.atk(v3(-450, FT, q + 450), v3(-450, FT, q + 500), 4, mt, 8)); }
    const e = D.uzrasas(230, 44, 'gatavų grindų aukštis', { spalva: '#14406f', dydis: 21 }); e.position.set(-250, FT + 26, 900); o.add(e);
    return o;
  });
  // ---- trapas ir nuotakas ----
  const trapas = dalis((s) => [s.trapas, s.trapas && !s.misinys ? [s.tx, s.tz] : 0], (s) => {
    if (!s.trapas) return null;
    const h = SK.trapai[s.trapas].h * 10, o = D.trapas(h);
    // jungė pakrypusi: +x aukščiau, kai tx > 0; priekis aukščiau, kai tz > 0
    const tr = grupe(o); o.position.y = -h; tr.position.set(0, TB[s.trapas] + h, CZ); if (!s.misinys) tr.rotation.set(-s.tz * 0.025, 0, s.tx * 0.025); return tr;
  });
  const vamzdis = dalis((s) => [s.vamzd, s.jT, s.jS, s.trapas], (s) => {
    if (s.vamzd === null || !s.trapas) return null;
    const y0 = TB[s.trapas] + 45, y3 = y0 - s.vamzd * 10, o = new THREE.Group();
    const atT = s.jT === null ? 55 : (100 - s.jT) * 0.7, atS = s.jS === null ? 55 : (100 - s.jS) * 0.7;
    const P = [[-96 - atT, 450], [-900, 450], [-1170, 385], [ATS[0] + atS * 0.79, ATS[1] + atS * 0.62]], L = P.slice(1).map((p, i) => Math.hypot(p[0] - P[i][0], p[1] - P[i][1])), viso = L.reduce((a, b) => a + b, 0);
    let l = 0; const t3 = P.map((p, i) => { if (i) l += L[i - 1]; return v3(p[0], y0 + ((y3 - y0) * l) / viso, p[1]); });
    o.add(D.lankstas(t3, 25, std({ color: '#b9bec2', roughness: 0.55 }), 64, 0.05));
    o.add(tinkl(new THREE.TorusGeometry(30, 7, 10, 32), M.ppPilkas, { x: -100, y: y0, z: 450, ry: T2 }), tinkl(new THREE.TorusGeometry(31, 7, 10, 32), M.ppPilkas, { x: ATS[0], y: 50, z: ATS[1], ry: Math.atan2(0.79, 0.62) }));
    if (s.jT !== null && s.jT < 100) o.add(tinkl(new THREE.TorusGeometry(27, 4, 8, 28), M.geltona, { x: -106 - atT, y: y0, z: 450, ry: T2 }));
    if (s.jS !== null && s.jS < 100) o.add(tinkl(new THREE.TorusGeometry(27, 4, 8, 28), M.geltona, { x: ATS[0] + (atS + 10) * 0.79, y: y3, z: ATS[1] + (atS + 10) * 0.62, ry: Math.atan2(0.79, 0.62) }));
    return o;
  });
  // ---- mišinys, dulkės, gruntas ----
  const misM = pm(std({ color: '#8b857a', roughness: 0.7 })), uzpM = pm(std({ color: '#9d978c', roughness: 0.9 }));
  const briauna = std({ color: '#4f4a42', roughness: 1 });
  // įstrižos briaunos: keturios plokštumos sueina į trapą
  const briaunos = (s) => (s.nuol === null || s.nuol === 0 ? [] : [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([a, b]) => D.atk(v3(a * 112, aukstisG(s, a * 112, CZ + b * 112, 1), CZ + b * 112), v3(a * 446, aukstisG(s, a * 446, CZ + b * 446, 1), CZ + b * 446), 2.2, briauna, 6)));
  const misinys = dalis((s) => [s.misinys, s.nuol], (s) => s.misinys && grupe(tinkl(dugnas(s, 110, 0, s.nuol === null), misM), ...briaunos(s), plokste3(GRIOV, 0, RF - 1, uzpM), ...[[0, 897, 900, 12], [-447, 450, 12, 900]].map(([x, z, w, d]) => tinkl(deze(w, krastas(s), d, 1), misM, { x, y: krastas(s) / 2, z }))));
  const spalvink = (s) => {
    const sp = s.grunt ? (s.gsausas ? ['#8fa2ab', 0.85] : ['#6f8fa0', 0.12]) : s.sausa ? ['#938d80', 0.95] : ['#69635a', 0.35];
    misM.color.set(sp[0]); misM.roughness = sp[1];
    gruntM.color.set(s.gsausas ? '#8fa2ab' : '#5f859a'); gruntM.roughness = s.gsausas ? 0.85 : 0.1;
  };
  const dulkes = dalis((s) => [s.misinys && s.sausa && !s.svaru && !s.plyt && !s.hi, s.nuol], (s) => {
    if (!(s.misinys && s.sausa && !s.svaru && !s.plyt && !s.hi)) return null;
    const n = 220, o = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 6, 4), std({ color: '#5e5446', roughness: 1 }), n), t = new THREE.Matrix4();
    for (let i = 0; i < n; i++) { const x = ((i * 733) % 860) - 430, z = ((i * 397) % 860) + 20, r = 2 + ((i * 13) % 6); t.makeScale(r * 1.6, r * 0.6, r); t.setPosition(x, aukstisG(s, x, z, 1.5), z); o.setMatrixAt(i, t); }
    return o;
  });
  // gruntas ant šlapių sienų (tamsesnis, kol šlapias)
  const gruntM = pm(std({ color: '#6f8fa0', roughness: 0.15 }), 0.5);
  const gruntS = dalis((s) => [s.misinys && s.grunt && !s.hi && !s.plyt, s.nuol], (s) => {
    if (!(s.misinys && s.grunt && !s.hi && !s.plyt)) return null;
    const E = krastas(s), h = FT + SK.aukstis * 10 - E;
    return grupe(plokstuma(900, h, gruntM, 0, E + h / 2, 0.8), plokstuma(900, h, gruntM, 449, E + h / 2, 450, 0, -T2));
  });
  // ---- sandariklis, juosta, manžetės, danga ----
  const sandM = pm(std({ color: '#2b79b8', roughness: 0.05, metalness: 0.2 })), juostM = pm(std({ color: '#d9dde0', roughness: 0.7 })), kraM = std({ color: '#e0b21a', roughness: 0.7 });
  const virsY = (s) => FT + (s.aukst || SK.aukstis) * 10;
  // sandūros: grindų ir sienų, vertikalus kampas, atviri dušo kraštai
  const sandurai = (s, plotis, mt, pr, virs, sutrumpinta = 0, gyl = 0) => { // gyl – kiek arčiau kambario nei sandariklis
    const E = krastas(s) + pr, o = new THREE.Group(), h = virs - E, box = (w, hh, d, x, y, z) => o.add(tinkl(deze(w, hh, d, 0.6), mt, { x, y, z, seselis: false }));
    box(900 - sutrumpinta, 3, plotis, -sutrumpinta / 2, E, plotis / 2); box(900 - sutrumpinta, plotis, 3, -sutrumpinta / 2, E + plotis / 2, 2.5 + gyl);
    box(plotis, 3, 900, 450 - plotis / 2, E + 0.6, 450); box(3, plotis, 900, 447.5 - gyl, E + plotis / 2, 450);
    box(plotis, h, 3, 450 - plotis / 2, E + h / 2, 3.5 + gyl); box(3, h, plotis, 446.5 - gyl, E + h / 2, plotis / 2);
    box(900, 3, plotis, 0, E + 1.2, 900 - plotis / 2); box(plotis, 3, 900, -450 + plotis / 2, E + 1.8, 450);
    return o;
  };
  const sand = dalis((s) => [s.misinys && s.sand && !s.plyt, s.nuol, s.aukst], (s) => s.misinys && s.sand && !s.plyt && grupe(sandurai(s, 56, sandM, 1.5, virsY(s)), ...[-75, 75].map((x) => tinkl(new THREE.CircleGeometry(72, 32), sandM, { x, y: LY, z: 2, seselis: false })), tinkl(new THREE.RingGeometry(70, 160, 4, 1), sandM, { y: 106.5, z: CZ, rx: -T2, rz: T2 / 2, seselis: false })));
  const juosta = dalis((s) => [s.juosta, s.nuol, s.aukst, !!s.plyt, !!s.hi], (s) => {
    if (s.juosta === null || s.plyt) return null;
    const o = sandurai(s, 46, juostM, 4, virsY(s), s.juosta === 0 ? 70 : 0, 3), E = krastas(s) + 4;
    if (!s.hi) for (const [y, z] of [[1.6, 46], [46, 7.5]]) o.add(tinkl(deze(900, 3, 4, 0.6), kraM, { y: E + y, z, seselis: false }));
    // persidengimas kampe
    if (s.juosta && !s.hi) { const w = s.juosta * 14; o.add(tinkl(deze(w, 4, 56, 0.6), std({ color: '#aab6c0', roughness: 0.6 }), { x: 450 - w / 2, y: E + 4, z: 28, seselis: false }), tinkl(deze(w, 56, 4, 0.6), std({ color: '#aab6c0', roughness: 0.6 }), { x: 450 - w / 2, y: E + 28, z: 10, seselis: false })); }
    return o;
  });
  const manz = dalis((s) => [s.manz, s.manzT, !!s.plyt], (s) => {
    if (s.plyt) return null;
    const o = new THREE.Group();
    if (s.manz) for (const x of [-75, 75]) o.add(padek(D.manzete(s.manz === 'sava' ? '#c7ced3' : '#3a3a3a'), x, LY, 6));
    if (s.manzT) o.add(tinkl(new THREE.RingGeometry(80, 190, 4, 1), juostM, { y: 110, z: CZ, rx: -T2, rz: T2 / 2, seselis: false }));
    return o;
  });
  const h1 = pm(std({ color: '#86cdbd', roughness: 0.5 }), 0.8), h2 = pm(std({ color: '#3f9c8c', roughness: 0.6 }), 0.93);
  const danga = dalis((s) => [s.hi, s.aukst, s.nuol, s.kryptisBloga, !!s.plyt], (s) => {
    if (!s.hi || s.plyt || !s.misinys) return null;
    const mt = s.hi > 1 ? h2 : h1, E = krastas(s), y1 = FT + s.aukst * 10, h = y1 - E, o = grupe(tinkl(dugnas(s, 70, s.hi > 1 ? 8.5 : 8), mt), plokstuma(900, h, mt, 0, E + h / 2, 9 + (s.hi > 1 ? 0.3 : 0)), plokstuma(900, h, mt, 441 - (s.hi > 1 ? 0.3 : 0), E + h / 2, 450, 0, -T2));
    const e = D.uzrasas(150, 40, `danga iki ${s.aukst} cm`, { spalva: '#14406f', dydis: 21 }); e.position.set(300, y1 + 26, 11); o.add(e);
    if (s.kryptisBloga) for (let x = -380; x < 420; x += 170) o.add(tinkl(deze(9, h * 0.7, 1, 0.3), h1, { x, y: E + h * 0.4, z: 10.5, seselis: false }));
    return o;
  });
  // ---- aklė, vanduo, žyma ----
  const akle = D.akle(); g.add(akle); const akleD = new Detale(sc, akle, { nuo: [0, 160, 0] });
  const vanduo = tinkl(new THREE.PlaneGeometry(896, 896), fiz({ color: '#1f6fd0', roughness: 0.03, transparent: true, opacity: 0.55, clearcoat: 1, depthWrite: false }), { y: 121, z: CZ, rx: -T2, seselis: false }); vanduo.visible = false; g.add(vanduo);
  const vandR = new Reiksme(sc, (y) => { vanduo.position.y = y; }, 121);
  const zymaG = new THREE.Group(); g.add(zymaG);
  zymaG.add(tinkl(deze(3, 5, 130, 0.6), M.raudona, { x: 443, y: 122, z: 210, seselis: false })); const ez = D.uzrasas(150, 56, 'žyma', { spalva: '#8c2318', dydis: 40 }); ez.position.set(360, 185, 230); ez.rotation.order = 'YXZ'; ez.rotation.set(-0.6, -0.55, 0); zymaG.add(ez);
  // ---- plytelės ----
  const tex = (siule, spalva, bl) => { const t = plyteles(600, 600, 300, 300, { spalva, siule, blizgus: bl }); return pm(t); };
  const wT = [tex('#4f4a42', '#dfe4e2', 0.18), tex('#f2efe6', '#dfe4e2', 0.18)], fT = [tex('#3f3b35', '#9aa19f', 0.45), tex('#d8d3c6', '#9aa19f', 0.45)];
  const aplT = plyteles(600, 600, 300, 300, { spalva: '#b9b2a6', siule: '#e2ddd2', blizgus: 0.45 }); for (const t of [aplT.map, aplT.bumpMap]) t.repeat.set(1 / 600, 1 / 600); pm(aplT);
  const plyt = dalis((s) => [!!s.plyt, s.glaist, s.nuol, s.plyt === 'betarpo'], (s) => {
    if (!s.plyt) return null;
    const i = s.glaist ? 1 : 0, E = krastas(s) + 15, h = 2100 - E, tp = s.plyt === 'betarpo' ? 0 : 7;
    return grupe(tinkl(dugnas(s, 80, 15), fT[i]), plokste3(APLINK_P, RF, FT, aplT), sienele(900 - tp, h, wT[i], -tp / 2, E + tp + h / 2, 11), sienele(900 - tp, h, wT[i], 439, E + tp + h / 2, 450 + tp / 2, -T2), tinkl(deze(900, 14, 4, 1), M.chromasM, { y: krastas(s) + 8, z: 902 }), tinkl(deze(4, 14, 900, 1), M.chromasM, { x: -452, y: krastas(s) + 8, z: 450 }));
  });
  const siule = dalis((s) => [!!s.plyt, s.kampai, s.nuol], (s) => {
    if (!s.plyt || !s.kampai) return null;
    const E = krastas(s) + 17, o = new THREE.Group(), blog = s.kampai === 'suskile';
    const mt = std({ color: s.kampai === 'silikonas' ? '#ffffff' : blog ? '#1b1a17' : '#8b8579', roughness: s.kampai === 'silikonas' ? 0.25 : 0.95 });
    const juost = (a, b) => { const n = blog ? 9 : 1; for (let i = 0; i < n; i++) { const p = a.clone().lerp(b, i / n), q = a.clone().lerp(b, (i + (blog ? 0.78 : 1)) / n); if (blog) p.y += (i % 2) * 7, q.y += ((i + 1) % 2) * 5; o.add(D.atk(p, q, blog ? 8 + (i % 3) * 3 : 8, mt, 10)); } };
    juost(v3(-450, E, 14), v3(436, E, 14)); juost(v3(436, E, 14), v3(436, E, 900)); juost(v3(436, E, 14), v3(436, 2100, 14));
    return o;
  });
  // ---- grotelės, įdėklas, kvapas, balos ----
  const grot = D.groteles(); g.add(grot);
  const idkl = dalis((s) => [s.atidar && s.idk, s.plauk, s.isplauta, s.atidar && virsus(s, -230, 760)], (s) => s.atidar && s.idk && padek(D.idklas(s.plauk ? 9 : s.isplauta ? 0 : 4), -230, virsus(s, -230, 760), 760));
  const kvapas = dalis((s) => [!!s.plyt && !s.idk && !s.atidar], (s) => {
    if (!(s.plyt && !s.idk && !s.atidar)) return null;
    const mt = new THREE.MeshBasicMaterial({ color: '#7f8a2c', transparent: true, opacity: 0.6, depthWrite: false }), o = new THREE.Group();
    for (const [x, f] of [[-45, 0], [5, 2], [50, 4]]) o.add(D.lankstas([0, 1, 2, 3, 4, 5].map((i) => v3(x + Math.sin(i * 1.6 + f) * 26, 128 + i * 52, CZ + Math.cos(i * 1.2 + f) * 14)), 6, mt, 40, 0.5));
    const e = D.uzrasas(120, 40, 'kvapas', { spalva: '#4d5512', dydis: 23 }); e.position.set(0, 440, CZ); o.add(e);
    return o;
  });
  const bloga = (s) => ({ grot: s.grot > SK.grotMax, nuol: s.nuol !== null && (s.nuol < SK.nuolMin || s.nuol > SK.nuolMax) });
  const balosM = fiz({ color: '#4f93b8', roughness: 0.02, transparent: true, opacity: 0.55, clearcoat: 1, depthWrite: false });
  const bala = dalis((s) => { const b = bloga(s); return [!!s.plyt && !s.atidar && (s.bala || (s.teka && (s.plauk || b.grot || b.nuol))), s.plauk, s.grot, s.nuol]; }, (s) => {
    const b = bloga(s); if (!(s.plyt && !s.atidar && (s.bala || (s.teka && (s.plauk || b.grot || b.nuol))))) return null;
    const kraste = b.nuol && s.nuol < SK.nuolMin, o = new THREE.Group();
    const d = (x, z, rx, rz, vid = 0) => { const q = tinkl(vid ? new THREE.RingGeometry(vid, 1, 48) : new THREE.CircleGeometry(1, 48), balosM, { x, y: virsus(s, x, z) + 5, z, rx: -T2, seselis: false }); q.scale.set(rx, rz, 1); o.add(q); };
    if (kraste) { d(-300, 640, 120, 170); d(250, 780, 150, 90); } else d(0, CZ, 210, 180, b.grot && !s.plauk ? 0.4 : 0);
    return o;
  });
  // ---- maišytuvas, laikiklis, skylės, pertvara ----
  const ivadai = dalis((s) => [s.akles, s.maisyt, !!s.plyt], (s) => {
    const o = new THREE.Group(), z = s.plyt ? 12 : 0;
    for (const x of [-75, 75]) { o.add(tinkl(cil(15, 30, 24), M.zalvaris, { x, y: LY, z: z + 12, rx: T2 })); if (!s.maisyt) o.add(s.akles ? tinkl(verzleSesiakampe(36, 20, 0, true), M.zalvaris, { x, y: LY, z: z + 24, rx: T2 }) : tinkl(new THREE.CircleGeometry(10, 24), M.juoda, { x, y: LY, z: z + 27.5, seselis: false })); }
    return o;
  });
  const mais = D.maisytuvas(); g.add(mais); const maisD = new Detale(sc, mais, { nuo: [0, 0, 180] });
  const laik = D.laikiklis(); g.add(laik); const laikD = new Detale(sc, laik, { nuo: [0, 0, 180] });
  const HX = 250, HY = FT + SK.galvute * 10 - 700;
  const zarna = dalis((s) => [s.laik && s.maisyt], (s) => s.laik && s.maisyt && D.lankstas([v3(0, LY - 45, 82), v3(30, LY - 190, 110), v3(130, LY - 230, 130), v3(230, LY - 60, 100), v3(232, 1500, 70), v3(HX, HY + 690, 75)], 9, M.chromasM, 72, 0.4));
  const skyles = dalis((s) => [s.gr && !s.laik, s.hole], (s) => s.gr && !s.laik && grupe(...[HY + 20, HY + 720].map((y) => tinkl(new THREE.CircleGeometry(s.hole ? 15 : 10, 24), s.hole ? std({ color: '#eef4f6', roughness: 0.15 }) : M.juoda, { x: HX, y, z: 13, seselis: false }))));
  const pert = dalis((s) => [s.pertv], (s) => s.pertv && padek(D.stikloPertvara(s.pertv === 'grindys'), -454, krastas(s) + 15, 6));
  // ---- matavimai ir servetėlės ----
  const laikini = new THREE.Group(); g.add(laikini);
  const lasai = new Lasai(sc, g);
  const nuotekis = new THREE.Mesh(new THREE.CircleGeometry(1, 48), balosM); nuotekis.rotation.x = -T2; nuotekis.visible = false; g.add(nuotekis);
  const potv = tinkl(new THREE.CircleGeometry(1, 64), balosM, { rx: -T2, seselis: false }); potv.visible = false; g.add(potv);
  const potvR = new Reiksme(sc, (k) => { potv.visible = k > 0.01; potv.scale.set(560 * k, 420 * k, 1); });
  let krt = 0, pask = null, nukrito = false, rent = false, lstream = false;
  const veliau = (f, ms) => { const k = krt; setTimeout(() => { if (k === krt) { f(); sc.reikia(true); } }, ms); };
  const skaidrink = () => { for (const mt of permat) { const op = rent ? 0.2 : mt.userData.op; mt.transparent = op < 1; mt.opacity = op; mt.depthWrite = op >= 1; mt.needsUpdate = true; } };

  function atnaujink(s, { anim = true } = {}) {
    ventR.dek(s.iv ? 1 : 0, { anim, ms: 700 }); ciaupR.dek(s.isl && !s.iv ? 1 : 0, { anim, ms: 500 }); langR.dek(s.langas ? 1 : 0, { anim, ms: 800 });
    apsauga.visible = !s.pirst;
    for (const d of [lizdas, matmenys, lygisG, trapas, vamzdis, misinys, dulkes, gruntS, sand, juosta, manz, danga, plyt, siule, idkl, kvapas, bala, ivadai, zarna, skyles, pert]) d(s);
    spalvink(s);
    h1.roughness = h2.roughness = s.lauk ? 0.75 : 0.08;
    const ay = 114; akleD.dek(s.akle, [0, ay, CZ], [0, 0, 0], { anim });
    if (!s.vanduo) nukrito = false;
    vanduo.visible = s.vanduo; zymaG.visible = s.vanduo;
    const mm = nukrito ? Math.min(12, kritimas(praleidimai(s).reduce((a, k) => a + (PLYSIAI[k] || 0), 0))) : 0; vandR.dek(121 - mm, { anim, ms: 1500 });
    // grotelės
    grot.visible = !!s.plyt && !s.akle;
    if (s.plyt) { if (s.atidar) { grot.position.set(-300, virsus(s, -300, 600) + 8, 600); grot.rotation.set(0, 0.5, 0); } else { grot.position.set(0, 120 + (s.grot ?? 3) * 3, CZ); grot.rotation.set(0, 0, 0); } }
    maisD.dek(s.maisyt, [0, LY, 12], [0, 0, 0], { anim });
    laikD.dek(s.laik, [HX, HY, 12], [0, 0, 0], { anim });
    const teka = s.teka && s.iv;
    if (teka) { const p = s.laik ? v3(HX - 6, HY + 672, 170) : v3(0, LY - 52, 90); lasai.saltinis('dus', p, 190, { r: 2.6, greitis: s.laik ? [-380, -500, 420] : [0, -300, 500], sklaida: 190, dugnas: virsus(s, 0, CZ) + 2 }); lstream = true; }
    else if (lstream) { lasai.saltinis('dus', v3(0, 0, 0), 0); lstream = false; }
    pask = structuredClone(s); sc.reikia(true);
  }
  function isvalyk() { krt++; laikini.clear(); lasai.valyk(); lstream = false; nuotekis.visible = false; potvR.dek(0, { anim: false }); }

  function taskas(t, s) {
    const tr = s.trapas ? TB[s.trapas] + SK.trapai[s.trapas].h * 10 : 105, y = (x, z, pr = 6) => virsus(s, x, z) + pr, E = krastas(s);
    const V = {
      ventilis: () => [VX, 762, 100], ciaupas: () => [VX, 448, 165], lizdas: () => [440, 1240, 760], langas: () => [-990, 1650, 60], pirstinesT: () => (s.pirst ? [-930, 390, 1080] : [-930, 420, 1090]),
      gylis: () => [430, 100, 640], trasa: () => [-900, s.vamzd === null ? 40 : 75, 450],
      duobe: () => [0, s.trapas && s.misinys ? y(230, 640, 20) : 60, s.trapas ? 640 : CZ], junge: () => [95, tr + 8, CZ - 60], lygisX: () => [-95, tr + 14, CZ], lygisZ: () => [0, tr + 14, CZ + 105], trapasP: () => [0, s.plyt ? 150 : tr + 24, CZ], groteles: () => [66, 135 + (s.grot ?? 3) * 3, CZ - 75], idklas: () => [-230, y(-230, 760, 80), 760],
      jungtisT: () => [-130, 80, CZ], jungtisS: () => [ATS[0] + 20, 70, ATS[1] + 16],
      grindys: () => [-170, y(-170, 690), 690], nuolydisL: () => [-310, y(-310, CZ), CZ], nuolydisP: () => [0, y(0, 760), 760], zyma: () => [440, 126, 210], salia: () => [-540, RF + (s.plyt ? 20 : 5), 700],
      sanduros: () => [200, E + 40, 40], sienos: () => [-220, 1050, 20], virsus: () => [120, FT + (s.aukst || 0) * 10 - 130, 20], plytelesT: () => [-220, 900, 20], siules: () => [-150, 600, 14], kampaiP: () => [436, E + 30, 240],
      ivadai: () => [95, LY + 10, 30], akles: () => [-75, LY, 60], ivadaiM: () => [-112, LY + 6, 90], maisytuvasT: () => [0, LY + 40, s.maisyt ? 170 : 40], laikiklisV: () => [HX, s.gr && !s.laik ? HY + 110 : 1420, s.laik ? 75 : 20], pertvaraV: () => [-452, s.pertv ? 320 : 170, 800],
    }[t];
    return V ? v3(...V()) : null;
  }
  function efektas(i, s) {
    if (i.tipas === 'rodmuo' && i.prietaisas === 'Gulsčiukas') {
      const t = i.taskai[0], tr = TB[s.trapas] + SK.trapai[s.trapas]?.h * 10;
      const bur = (v) => (v === 0 ? 0 : Math.sign(v) * Math.min(22, 8 + Math.abs(v) * 3));
      if (t === 'lygisX') laikini.add(padek(D.lygis(bur(s.tx)), 0, tr + 6, CZ, 0, 0, s.tx * 0.025));
      else if (t === 'lygisZ') laikini.add(padek(D.lygis(-bur(s.tz)), 0, tr + 6, CZ, 0, T2, s.tz * 0.025));
      else {
        const v = s.nuol ?? 0, L = t === 'nuolydisL', kamp = Math.atan((krastas(s) - 105) / 340), a = -bur(v);
        const o = D.lygis(a, 300); const x = L ? -275 : 0, z = L ? CZ : CZ + 275; o.position.set(x, aukstisG(s, x, z, s.plyt ? 17 : 3), z); o.rotation.order = 'YXZ'; o.rotation.set(0, L ? 0 : T2, -kamp); laikini.add(o);
      }
    }
    if (i.tipas === 'rodmuo' && i.prietaisas === 'Servetėlė') { const p = taskas(i.taskai[0], s); if (p) laikini.add(padek(D.servetele(), p.x, i.taskai[0] === 'ivadaiM' ? p.y - 40 : p.y - 8, p.z + (i.taskai[0] === 'ivadaiM' ? 10 : 40), i.taskai[0] === 'ivadaiM' ? T2 : 0.2)); }
    if (i.tipas === 'rodmuo' && i.prietaisas === 'Ieškiklis') for (const y of [HY + 20, HY + 720]) laikini.add(tinkl(new THREE.TorusGeometry(34, 4, 8, 32), std({ color: '#2b8a47', roughness: 0.6 }), { x: HX, y, z: 16, seselis: false }));
    if (i.efektas) {
      const p = taskas(i.vieta, s) || v3(0, 120, CZ), dug = (s.plyt ? virsus(s, 0, CZ) : s.misinys ? 118 : 2);
      if (i.efektas === 'potvynis') { lasai.saltinis('potv', p, 230, { r: 4.4, greitis: [-260, -60, 460], sklaida: 520, dugnas: FT }); potv.position.set(Math.min(0, p.x), FT + 3, 700); potvR.dek(1, { ms: 2600 }); veliau(() => lasai.saltinis('potv', p, 0), 2800); }
      if (i.efektas === 'lasa') {
        if (s.vanduo && !s.plyt) { nukrito = true; vandR.dek(121 - 9, { ms: 2200 }); }
        lasai.saltinis('lasa', p, 8, { r: 4, dugnas: i.vieta === 'ivadaiM' ? FT : 2, sklaida: 6 });
        const q = i.vieta === 'ivadaiM' ? [-90, FT + 3, 110] : i.vieta === 'jungtisT' ? [-150, 40, CZ] : i.vieta === 'jungtisS' ? [ATS[0] + 60, 6, ATS[1] + 70] : i.vieta === 'pertvaraV' ? [-452, dug + 6, 800] : [-520, RF + (s.plyt ? 18 : 3), 690];
        nuotekis.position.set(...q); nuotekis.scale.set(110, 85, 1); nuotekis.visible = true;
        veliau(() => lasai.saltinis('lasa', p, 0), 3500);
      }
    }
    sc.reikia(true);
  }
  const ant = (o, rx = 0, ry = 0, rz = 0) => padek(grupe(o), 0, 0, 0, rx, ry, rz);
  const vamzd = () => D.lankstas([v3(-130, -20, 0), v3(-40, -20, 0), v3(40, 10, 0), v3(130, 20, 0)], 30, std({ color: '#b9bec2', roughness: 0.55 }), 40);
  const mini = {
    rulete: () => ant(D.rulete(), 0.2, 0.3, 0), gulsciukas: () => ant(D.lygis(8), 0.35, 0.3, 0.2), kibiras, servetele: () => ant(D.servetele(), 0.9, 0, 0.3), liniuote: () => ant(D.liniuote(), 0.2, 0.3, 0.55),
    sepetys: () => ant(D.sepetys(), 0.25, 0.4, 0.2), volelis: () => ant(D.volelis(), 0, 0.35, 0.25), teptukas: () => ant(D.teptukas(), 0, 0.3, 0.7), mentele: () => ant(D.mentele(), 0, 0.3, 0.7), peilis: () => ant(D.peilis(), 0, 0, 0.6), laikrodis: () => ant(D.laikrodis(), 0, 0.25, 0), ieskiklis: () => ant(D.ieskiklis(), 0, 0.4, -0.2), greztuvas: () => ant(D.greztuvas(), 0, 0.2, 0.12),
    trapas: () => ant(grupe(D.trapas(90), padek(D.groteles(), 0, 96, 0)), 0.55, 0.6, 0), vamzdis: () => ant(vamzd(), 0.3, 0.4, 0.3), misinys: () => ant(D.maisas('#6f6a60', 'NUOLYDŽIUI'), 0, 0.35, 0),
    gruntas: () => ant(D.kibirelis('#3f7f96', 'GRUNTAS'), 0.2, 0, 0), juosta: () => ant(D.ritinys(), 0.3, 0.4, 0), manzetes: () => ant(grupe(padek(D.manzete('#c7ced3'), -40, -20, 0), padek(D.manzete('#aab4ba'), 45, 35, 12)), 0, 0.25, 0), manzeteT: () => ant(D.manzete('#9fb4c4'), 0, 0.3, 0.785), akle: () => ant(D.akle(), 0.6, 0.3, 0),
    plyteles: () => ant(D.pakeliaiPlyteliu(), 0, 0.4, 0), glaistas: () => ant(D.maisas('#8b8579', 'GLAISTAS'), 0, 0.35, 0), silikonas: () => ant(D.tubele('#e9ecee'), 0, 0.3, -0.6), maisytuvas: () => ant(D.maisytuvas(), 0.3, 0.45, 0), laikiklis: () => ant(D.laikiklis(), 0, 0.6, -0.5), pertvara: () => ant(D.stikloPertvara(false), 0, 0.9, 0), ideklas: () => ant(D.idklas(false), 0.5, 0.3, 0),
    elektrikas: () => ant(D.zmogus('#e8a21a'), 0, 0.3, 0), meistras: () => ant(D.zmogus('#2a6ea8'), 0, 0.3, 0),
  };
  return {
    saknis: g, atnaujink, efektas, isvalyk, taskas, miniatiura: (id) => mini[id]?.(),
    rodymas: { saule: [-900, 2600, 2400], taikinys: [-300, 300, 400], aprep: 1900, min: 60 },
    rentgenas: { pav: 'Peršviesti grindis', f: (v) => { rent = v; skaidrink(); if (pask) atnaujink(pask, { anim: false }); else sc.reikia(true); } },
    zonos: {
      visas: { is: [-1500, 2100, 3400], i: [-450, 650, 350], plotis: 2300, aukstis: 2150 },
      vanduo: { is: [VX + 250, 1000, 1500], i: [VX, 610, 80], plotis: 560, aukstis: 720 },
      elektra: { is: [-700, 1500, 1700], i: [440, 1250, 740], plotis: 700, aukstis: 640 },
      patalpa: { is: [-500, 1500, 2900], i: [-950, 1000, 500], plotis: 800, aukstis: 1700 },
      duobe: { is: [-520, 1550, 1800], i: [-30, 100, 480], plotis: 1150, aukstis: 900 },
      trapas: { is: [-230, 780, 1150], i: [-40, 110, 520], plotis: 700, aukstis: 560 },
      nuotakas: { is: [-500, 1500, 1500], i: [-760, 40, 350], plotis: 1600, aukstis: 800 },
      sienos: { is: [-1100, 1600, 2500], i: [0, 1080, 150], plotis: 1150, aukstis: 2350 },
      maisytuvas: { is: [-350, 1700, 2500], i: [60, 1530, 40], plotis: 760, aukstis: 1100 },
    },
  };
}
