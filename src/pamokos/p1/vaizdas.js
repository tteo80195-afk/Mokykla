// P1 vaizdas: kambarys be priekinės sienos, pagrindo sluoksniai, eilės ir pjovimo vieta. Būsena → 3D.
import { THREE, v3, grupe, padek, tinkl, cil, deze, vamzdis } from '../../trimate/formos.js';
import { M, std, fiz, drobe, tekst, dazai, etikete } from '../../trimate/medziagos.js';
import { lenta, pakas, ritinys, ozys, apsaugos, irankiai as I } from '../../trimate/detales/grindys.js';
import { lapas } from '../../trimate/detales/lapai.js';
import { juostosRitinys } from '../../trimate/detales/vonia.js';
import { Detale, Reiksme } from '../../trimate/judesys.js';
import { pletimasis } from '../../fizika/grindys.js';
import { SK, rastas, gabalai, laisva, paskutine } from './logika.js';

const T2 = Math.PI / 2, X0 = -SK.L / 2, X1 = SK.L / 2, D = SK.D, H = 1250;
const DUR = { z0: 560, z1: 1400, s: 120 }, VMZ = { x: X1 - 110, z: 900 }, KAU = { x: -620, z: 1330 }, DUO = { x: 640, z: 1330 }, OZ = { x: 2330, z: 900, h: 520 }, LP = { x: 760, y: 780 };
const E3Z = 560, FZ = 960; // iki kur atverčiamas paklotas ir plėvelė
function betonas(rx, ry, c = [139, 138, 134]) {
  let k = 5; const a = () => ((k = (k * 16807) % 2147483647) / 2147483647);
  const t = drobe(512, 512, (x) => { x.fillStyle = `rgb(${c})`; x.fillRect(0, 0, 512, 512); for (let i = 0; i < 90; i++) { const r = 20 + a() * 70, X = a() * 512, Y = a() * 512, d = a() > 0.5 ? '255,255,250' : '70,68,62'; for (const dx of [-512, 0, 512]) for (const dy of [-512, 0, 512]) { const g = x.createRadialGradient(X + dx, Y + dy, 0, X + dx, Y + dy, r); g.addColorStop(0, `rgba(${d},.09)`); g.addColorStop(1, `rgba(${d},0)`); x.fillStyle = g; x.fillRect(X + dx - r, Y + dy - r, 2 * r, 2 * r); } } for (let i = 0; i < 2600; i++) { x.fillStyle = a() > 0.5 ? 'rgba(60,58,54,.22)' : 'rgba(240,238,230,.2)'; x.fillRect(a() * 512, a() * 512, 1 + a() * 1.6, 1 + a() * 1.6); } });
  return std({ map: tekst(t, { rx, ry }), roughness: 0.93 });
}
const TX = '#22282b';

export function kurti(sc) {
  const g = new THREE.Group(), pilka = std({ color: '#d8d3c8', roughness: 0.95 });
  g.add(tinkl(new THREE.PlaneGeometry(9000, 7000), pilka, { x: 300, y: -31, z: 1200, rx: -T2, seselis: false }));
  const grindM = betonas(4, 2.4); g.add(tinkl(new THREE.BoxGeometry(SK.L + DUR.s + 520, 30, D), grindM, { x: -(DUR.s + 520) / 2, y: -15, z: D / 2 }));
  // sienos: galinė, dešinė ir kairė su durų anga; priekinė nupjauta prie grindų
  const sm = dazai('#e7e3d8', 10, 5), pj = std({ color: '#b9b2a4', roughness: 0.9 });
  const siena = (w, h, d, x, y, z) => g.add(tinkl(new THREE.BoxGeometry(w, h, d), sm, { x, y, z }), tinkl(new THREE.BoxGeometry(w, 3, d), pj, { x, y: y + h / 2 + 1, z, seselis: false }));
  siena(SK.L + 2 * DUR.s, H, DUR.s, 0, H / 2, -DUR.s / 2); siena(DUR.s, H, D, X1 + DUR.s / 2, H / 2, D / 2);
  siena(DUR.s, H, DUR.z0, X0 - DUR.s / 2, H / 2, DUR.z0 / 2); siena(DUR.s, H, D - DUR.z1, X0 - DUR.s / 2, H / 2, (D + DUR.z1) / 2);
  g.add(tinkl(new THREE.BoxGeometry(SK.L + 2 * DUR.s, 42, 90), pj, { y: -9, z: D + 45 }));
  // durų stakta: apvadas išsikiša į kambarį, todėl lenta į jį atsiremia
  const stM = std({ color: '#f1eee6', roughness: 0.45 }), stakta = (dy) => { const o = new THREE.Group(); for (const z of [DUR.z0 - 30, DUR.z1 + 30]) o.add(tinkl(deze(16, H - 10 - dy, 74, 2), stM, { x: X0 + 8, y: dy + (H - 10 - dy) / 2, z })); for (const z of [DUR.z0 + 9, DUR.z1 - 9]) o.add(tinkl(deze(DUR.s + 6, H - 10 - dy, 18, 2), stM, { x: X0 - DUR.s / 2, y: dy + (H - 10 - dy) / 2, z })); return o; };
  // gretimo kambario grindys
  for (let i = 0; i < 9; i++) g.add(lenta(X0 - DUR.s - 520, X0 - DUR.s + 40, i * 200 + 1, Math.min(i * 200 + 199, D), 3, 8, 40 + i));
  // šildymo vamzdis
  g.add(tinkl(cil(SK.vamzdis / 2, H + 60, 32), M.plastikas, { x: VMZ.x, y: H / 2 - 30, z: VMZ.z })); for (const y of [380, 1050]) g.add(tinkl(deze(X1 - VMZ.x, 9, 9, 2), M.chromasM, { x: (X1 + VMZ.x) / 2, y, z: VMZ.z }), tinkl(cil(15, 14, 32), M.chromasM, { x: VMZ.x, y, z: VMZ.z }));
  // lapai ant sienos
  const instr = padek(lapas(210, 297, (x) => { x.fillStyle = '#2b5d4a'; x.fillRect(0, 0, 202, 44); x.fillStyle = '#fff'; x.font = '700 18px sans-serif'; x.fillText('Klojimo instrukcija', 12, 28); x.fillStyle = TX; x.font = '700 14px sans-serif'; [['Laukti', `${SK.h} h`], ['Oras', '15–25 °C'], ['Pagrindas', `iki ${SK.cmRiba} % CM`], ['Nelygumai', `iki ${SK.lygumas} mm / 2 m`], ['Tarpas', '8–10 mm'], ['Siūlės', 'kas 30 cm ar daugiau'], ['Eilė', 'bent 50 mm']].forEach(([a, b], i) => { const y = 76 + i * 29; x.font = '13px sans-serif'; x.fillText(a, 12, y); x.font = '700 13px sans-serif'; x.fillText(b, 80, y, 116); x.fillStyle = '#d9d6cc'; x.fillRect(12, y + 8, 178, 1); x.fillStyle = TX; }); }), LP.x, LP.y, 2);
  const planas = padek(lapas(297, 210), LP.x + 290, LP.y + 44, 2), kalend = padek(lapas(180, 220), LP.x - 250, LP.y + 38, 2), term = padek(I.termometras(), LP.x + 200, LP.y - 150, 10); g.add(instr, planas, kalend, term);
  const plPies = (s) => (x) => { x.fillStyle = TX; x.font = '700 16px sans-serif'; x.fillText('Eilių planas', 12, 24); const W = 150, h = 150, m = h / D, x0 = 14, y0 = 40; x.strokeStyle = '#444'; x.lineWidth = 2; x.strokeRect(x0, y0, W, h); if (!s.planas) { x.font = '13px sans-serif'; x.fillStyle = '#7a7a72'; x.fillText('pirma eilė – ?', 178, 62); return; } let z = SK.tarpas, i = 0; while (z < D - SK.tarpas - 1) { const w = Math.min(i ? SK.plotis : s.planas, D - SK.tarpas - z); x.fillStyle = i === 0 || z + w >= D - SK.tarpas - 1 ? '#e2b35c' : i % 2 ? '#d8c4a0' : '#cbb48c'; x.fillRect(x0 + 2, y0 + z * m, W - 4, w * m - 1); z += w; i++; } const p = paskutine(s.planas); x.fillStyle = TX; x.font = '13px sans-serif'; x.fillText('pirma', 178, 52); x.fillText('paskutinė', 178, 168); x.font = '700 16px sans-serif'; x.fillText(`${s.planas} mm`, 178, 72); x.fillStyle = p < SK.eile ? '#c62a22' : TX; x.fillText(`${p} mm`, 178, 188); };
  const kaPies = (s) => (x) => { x.fillStyle = '#b8453a'; x.fillRect(0, 0, 172, 46); x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = '700 20px sans-serif'; x.fillText('Kalendorius', 86, 30); x.fillStyle = TX; x.font = '700 44px sans-serif'; x.fillText(s.z.metai && s.eil.eL ? '1 metai' : '0', 86, 122, 156); x.font = '15px sans-serif'; x.fillText('nuo paklojimo', 86, 160); };
  // keičiamos dalys: perpiešiamos, kai pasikeičia jų būsena
  const dalis = (raktas, statyk) => { let sen = null, obj = null; return (s) => { const r = JSON.stringify(raktas(s)); if (r === sen) return obj; sen = r; if (obj) { g.remove(obj); obj.traverse((o) => o.geometry?.dispose()); } obj = statyk(s) || new THREE.Group(); g.add(obj); return obj; }; };
  const det = (o, nuo) => { g.add(o); return new Detale(sc, o, { nuo }); };
  let rent = false; const perm = (m, op) => { const q = m.clone(); q.transparent = true; q.opacity = op; q.depthWrite = false; return q; };
  const lyg = (s) => s.pakl * 2 + 1, virs = (s) => lyg(s) + 8;
  // pagrindo ypatybės: kauburys, duobė, dulkės
  const demes = {}, deme = (r, st) => { const o = deme0(r, st); o.renderOrder = -1; return o; }, deme0 = (r, st) => { const m = std({ map: tekst(drobe(256, 256, (x) => { const q = x.createRadialGradient(128, 128, 0, 128, 128, 126); st.forEach(([k, c]) => q.addColorStop(k, c)); x.fillStyle = q; x.fillRect(0, 0, 256, 256); })), transparent: true, roughness: 0.95, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }); return tinkl(new THREE.CircleGeometry(r, 64), m, { rx: -T2, seselis: false }); };
  { const ge = new THREE.SphereGeometry(1, 64, 20, 0, Math.PI * 2, 0, T2); demes.kaub = padek(grupe(), KAU.x, 0, KAU.z); const o = tinkl(ge, betonas(1.2, 0.6, [146, 144, 139])); o.scale.set(190, SK.kaub, 150); demes.kaub.add(o, padek(deme(215, [[0, 'rgba(60,56,48,0)'], [0.74, 'rgba(60,56,48,.1)'], [0.86, 'rgba(60,56,48,.3)'], [1, 'rgba(60,56,48,0)']]), 0, 0.4, 0, -T2)); }
  demes.duob = padek(deme(200, [[0, 'rgba(58,54,47,.62)'], [0.55, 'rgba(66,62,54,.5)'], [0.86, 'rgba(70,66,58,.22)'], [0.93, 'rgba(190,188,182,.2)'], [1, 'rgba(255,255,255,0)']]), DUO.x, 0.5, DUO.z, -T2);
  demes.uz = padek(deme(215, [[0, 'rgba(158,157,152,1)'], [0.9, 'rgba(158,157,152,1)'], [1, 'rgba(158,157,152,0)']]), DUO.x, 0.6, DUO.z, -T2); demes.sl = padek(deme(205, [[0, 'rgba(160,159,154,.75)'], [0.8, 'rgba(160,159,154,.5)'], [1, 'rgba(160,159,154,0)']]), KAU.x, 0.6, KAU.z, -T2); g.add(...Object.values(demes));
  const trup = new THREE.Group(); { let k = 3; const a = () => ((k = (k * 16807) % 2147483647) / 2147483647), m = [std({ color: '#7e7a70', roughness: 1 }), std({ color: '#d2cdc0', roughness: 1 })]; for (let i = 0; i < 70; i++) { const r = 3 + a() * 5, o = tinkl(new THREE.IcosahedronGeometry(r, 0), m[i % 2], { x: X0 + 120 + a() * (SK.L - 240), y: r * 0.5, z: i < 45 ? 620 + a() * 960 : 80 + a() * 520, rx: a() * 3, ry: a() * 3 }); trup.add(o); } } g.add(trup);
  const zymes = dalis((s) => [s.lyg, s.kaub, s.duob], (s) => { if (s.lyg !== 'rasta') return null; const o = new THREE.Group(); for (const [y, p, t] of [[s.kaub, KAU, `+${SK.kaub} mm`], [s.duob, DUO, `−${SK.duob} mm`]]) if (y) o.add(tinkl(new THREE.TorusGeometry(220, 2, 6, 80), M.raudona, { x: p.x, y: 1.4, z: p.z, rx: T2, seselis: false }), padek(etikete(190, 66, (x) => { x.fillStyle = 'rgba(198,42,34,.95)'; x.font = '700 50px sans-serif'; x.textAlign = 'center'; x.fillText(t, 95, 50); }, { px: 3 }), p.x, 1.6, p.z + 268, -T2)); return o; });
  const linD = det(I.liniuote(), [0, 200, 200]), cmD = det(I.cm(), [0, 260, 0]);
  const skyl = tinkl(cil(26, 0.4, 32), M.juoda, { x: -300, y: 0.2, z: 330, seselis: false }); g.add(skyl);
  // plėvelė (permatoma) su siūle ir užlaidomis; atvertus – susukta iki FZ
  const plM = fiz({ color: '#8fb0bf', roughness: 0.18, transparent: true, opacity: 0.34, clearcoat: 0.6, depthWrite: false, side: THREE.DoubleSide });
  const plev = dalis((s) => [s.plev, s.siule, s.atv, !!s.juoste], (s) => {
    if (!s.plev) return null; const lov = s.plev === 'lovio', e = lov ? 0 : 45, z1 = s.atv ? FZ : D - e, o = new THREE.Group(), u = s.juoste ? 60 : 95;
    o.add(tinkl(new THREE.PlaneGeometry(SK.L / 2 + 100 - e, z1 - e), plM, { x: X0 + e + (SK.L / 2 + 100 - e) / 2, y: 0.7, z: (z1 + e) / 2, rx: -T2, seselis: false }), tinkl(new THREE.PlaneGeometry(SK.L / 2 + 100 - e, z1 - e), plM, { x: X1 - e - (SK.L / 2 + 100 - e) / 2, y: 0.9, z: (z1 + e) / 2, rx: -T2, seselis: false }));
    if (lov) o.add(tinkl(new THREE.PlaneGeometry(SK.L, u), plM, { y: u / 2, z: 0.8, seselis: false }), tinkl(new THREE.PlaneGeometry(z1, u), plM, { x: X1 - 1.5, y: u / 2, z: z1 / 2, ry: -T2, seselis: false }), tinkl(new THREE.PlaneGeometry(DUR.z0 - 70, u), plM, { x: X0 + 1.5, y: u / 2, z: (DUR.z0 - 70) / 2, ry: T2, seselis: false }));
    for (const x of [-100, 100]) o.add(tinkl(new THREE.BoxGeometry(s.siule ? 2.4 : 7, 0.5, z1 - e), std({ color: s.siule ? '#6d9bb1' : '#2f6480', roughness: 0.4 }), { x, y: 1.1, z: (z1 + e) / 2, seselis: false }));
    if (s.siule) o.add(tinkl(new THREE.BoxGeometry(76, 0.6, z1 - e), std({ color: '#b3b8bb', roughness: 0.25, metalness: 0.45 }), { x: 100, y: 1.4, z: (z1 + e) / 2, seselis: false }));
    if (s.atv) o.add(padek(ritinys(SK.L - 40, 26, '#9cc6da', fiz({ color: '#a8cddf', roughness: 0.2, clearcoat: 0.6 })), 0, 26, FZ)); return o;
  });
  const pkM = std({ color: '#7f8f78', roughness: 0.95 }), pkP = perm(pkM, 0.2);
  const pakl = dalis((s) => [s.pakl, s.atv, rent], (s) => {
    if (!s.pakl) return null; const o = new THREE.Group(), z1 = s.atv ? E3Z : D - 4;
    for (let i = 0; i < s.pakl; i++) { const st = i ? 700 : 1000; for (let x = X0 + 4; x < X1 - 5; x += st) { const w = Math.min(st, X1 - 4 - x); o.add(tinkl(new THREE.BoxGeometry(w - 2.5, 2, z1 - 4 - i * 90), rent ? pkP : pkM, { x: x + w / 2, y: 2 + i * 2, z: 4 + (z1 - 4 - i * 90) / 2, seselis: false })); } }
    if (s.atv) o.add(padek(ritinys(SK.L - 10, 34, '#7f8f78'), 0, 36, E3Z + 30)); return o;
  });
  // eilės; „tarpas“ prie sienų matomas tikro dydžio
  const juod = std({ color: '#2a2019', roughness: 0.9 }), tarpM = new THREE.MeshBasicMaterial({ color: '#26231f' }); let lentos = [];
  const eiles = dalis((s) => [s.eil, s.tarpas, s.pakl, s.atv, s.durys, rent], (s) => {
    lentos = []; const r = rastas(s), t = s.tarpas ?? SK.tarpas, y = lyg(s), o = new THREE.Group(); let z = t;
    if (r.length && t && !rent) { const zg = r.length > 3 ? D : t + s.eil.e1.pl + (r.length - 1) * SK.plotis, q = (w, d, x, zz) => o.add(tinkl(new THREE.BoxGeometry(w, 1, d), tarpM, { x, y: y + 0.6, z: zz, seselis: false })); q(SK.L, t, 0, t / 2); q(t, zg, X1 - t / 2, zg / 2); q(t, Math.min(zg, DUR.z0 - 66), X0 + t / 2, Math.min(zg, DUR.z0 - 66) / 2); } // tarpo šešėlis
    r.forEach((st, i) => {
      const pl = i ? SK.plotis : s.eil.e1.pl, z1 = Math.min(z + pl, D - t), e = s.eil[['e1', 'e2', 'e3', 'eL'][Math.min(i, 3)]], pr = i ? (e.k ? 2.4 : 11) : 0, G = gabalai(st); let x = X0 + t; const nd = s.durys && z1 > DUR.z0 + 18 && z < DUR.z1 - 18 ? (s.durys === 'istisai' ? DUR.s - 38 : 45) + t : 0; x -= nd; // prie durų eilė tęsiasi po stakta iki profilio
      o.add(tinkl(new THREE.BoxGeometry(SK.L - 2 * t + nd, 3, z1 - z), rent ? perm(juod, 0.1) : juod, { x: -nd / 2, y: y + 1.5, z: (z + z1) / 2, seselis: false }));
      G.forEach((w, j) => { const x1 = j === G.length - 1 ? X1 - t : X0 + SK.tarpas + G.slice(0, j + 1).reduce((a, b) => a + b); const l = lenta(x + (j ? 1.2 : 0), x1 - (j < G.length - 1 ? 1.2 : 0), z + pr, z1, y, 8, i * 3 + j + 1); if (rent) l.material = perm(l.material, 0.22); o.add(l); lentos.push(l); x = x1; }); z = z1;
    });
    if (s.eil.eL) o.add(padek(tinkl(cil((s.skyle ?? SK.vamzdis) / 2 + (s.skyle === null ? 1 : 0), 0.6, 48), M.juoda, { seselis: false }), VMZ.x, y + 8.1, VMZ.z)); return o;
  });
  // iškilimas: kauburys, kai nėra vietos plėstis, arba išbrinkusios briaunos ties plėvelės siūle
  const lenk = (k, br) => { for (const m of lentos) { const p = m.geometry.attributes.position, b = m.bazine, W = m.geometry.parameters.depth; for (let i = 0; i < p.count; i++) { const x = b[3 * i] + m.position.x, zv = b[3 * i + 2], z = zv + m.position.z, r = Math.hypot((x - 50) / 900, (z - 850) / 620); let dy = r < 1 ? k * Math.cos((r * Math.PI) / 2) ** 2 : 0; if (br && Math.abs(x - 100) < 420) dy += br * (Math.abs(zv) / (W / 2)) ** 4 * Math.cos(((x - 100) / 420) * T2) ** 2; p.setY(i, b[3 * i + 1] + dy); } p.needsUpdate = true; m.geometry.computeVertexNormals(); } };
  const drg = padek(deme(1, [[0, 'rgba(58,38,20,.13)'], [0.6, 'rgba(58,38,20,.08)'], [1, 'rgba(58,38,20,0)']]), 100, 0, D / 2, -T2); drg.scale.set(430, D / 2 - 20, 1); g.add(drg);
  let kv = 0, bv = 0; const kauR = new Reiksme(sc, (v) => { kv = v; lenk(kv, bv); }), briR = new Reiksme(sc, (v) => { bv = v; lenk(kv, bv); });
  // vamzdžio lenta ir pirmos eilės lenta ant ožių
  const gabV = dalis((s) => [s.skyle, !!s.eil.eL, s.pakl, !!s.plev], (s) => { if (s.skyle === null || s.eil.eL) return null; const o = grupe(lenta(-260, 90, -100, 100, 0, 8, 9), padek(tinkl(cil(s.skyle / 2, 0.8, 48), M.juoda, { seselis: false }), 0, 8.1, 0)); return padek(o, VMZ.x - 130, lyg(s) + 1, VMZ.z + 260); });
  g.add(padek(ozys(), OZ.x - 330, -30, OZ.z), padek(ozys(), OZ.x + 330, -30, OZ.z));
  const kozl = dalis((s) => [s.planas, s.pj, !!s.eil.e1], (s) => {
    if (s.eil.e1) return null; const o = new THREE.Group(), y = OZ.h - 30, p = s.planas, nup = p && s.pj === p && p < SK.plotis;
    if (nup) o.add(lenta(-600, 600, -100, -100 + p, y, 8, 1), lenta(-600, 600, -100 + p + 34, 134, y, 8, 1)); else o.add(lenta(-600, 600, -100, 100, y, 8, 1)); if (p && !nup && p < SK.plotis) o.add(tinkl(new THREE.BoxGeometry(1200, 0.6, 2.4), M.raudona, { y: y + 8.4, z: -100 + p, seselis: false }));
    return padek(o, OZ.x, 0, OZ.z);
  });
  const ap = apsaugos(), apG = grupe(padek(ap.ak, -150, 62, 0, -0.15, 0.2), padek(ap.re, 30, 6, 10, 0.5), padek(ap.au, 210, 52, 0, -0.35)); const DZ = { x: OZ.x - 40, y: 190, z: OZ.z + 640 }; g.add(tinkl(deze(560, 24, 240, 4), std({ color: '#b98a50', roughness: 0.8 }), { x: DZ.x, y: DZ.y - 12, z: DZ.z }), tinkl(deze(520, 210, 200, 4), std({ color: '#c69a5e', roughness: 0.8 }), { x: DZ.x, y: 74, z: DZ.z }), padek(apG, DZ.x, DZ.y + 1, DZ.z));
  const paku = [0, 1, 2, 3].map(() => det(pakas(), [0, 400, 0]));
  const tarpk = dalis((s) => [s.tarp, lyg(s), !!s.juoste, rent], (s) => { if (!s.tarp || (s.juoste && !rent)) return null; const o = new THREE.Group(), t = s.tarp, y = lyg(s) + 15; for (let x = X0 + 160; x < X1; x += 440) o.add(padek(I.tarpiklis(t), x, y, t / 2)); for (const z of [170, 480, 800, 1120, 1480]) { o.add(padek(I.tarpiklis(t), X1 - t / 2, y, z, 0, T2)); if (z < DUR.z0 - 70 || z > DUR.z1 + 70) o.add(padek(I.tarpiklis(t), X0 + t / 2, y, z, 0, T2)); } return o; });
  const stak = dalis((s) => [s.stakta === 'trumpinta', s.pakl, !!s.eil.eL], (s) => stakta(s.stakta === 'trumpinta' ? 14 : 0));
  const durys = dalis((s) => [s.durys, s.pakl], (s) => {
    if (!s.durys) return null; if (s.durys === 'istisai') return null; const y = lyg(s), o = new THREE.Group(), z0 = DUR.z0 + 18, z1 = DUR.z1 - 18; const m = std({ color: '#c8b68f', metalness: 0.85, roughness: 0.32 }); o.add(tinkl(deze(z1 - z0, 5, 60, 2), m, { x: X0 - 62, y: y + 10, z: (z0 + z1) / 2, ry: T2 }), ...[-14, 14].map((q) => tinkl(deze(z1 - z0, 1.4, 3, 0.4), M.chromasM, { x: X0 - 62 + q, y: y + 13, z: (z0 + z1) / 2, ry: T2, seselis: false }))); return o;
  });
  const radinys = grupe(tinkl(vamzdis([v3(X0 + 60, 300, 1), v3(-700, 303, 1), v3(200, 298, 1), v3(X1 - 60, 300, 1)], 2, { rad: 6 }), M.raudona, { seselis: false }), padek(etikete(360, 60, (x) => { x.fillStyle = '#c62a22'; x.font = '700 38px sans-serif'; x.fillText('laidas – 30 cm', 6, 42); }, { px: 3 }), -900, 345, 1.4)); g.add(radinys);
  const juos = dalis((s) => [s.juoste, s.pakl], (s) => {
    if (!s.juoste) return null; const o = new THREE.Group(), y = virs(s) + 35.5, m = std({ color: '#f2efe8', roughness: 0.5 }), f = (L, x, z, ry) => { const q = padek(new THREE.Group(), x, y, z, 0, ry); q.add(tinkl(deze(L, 70, SK.juoste, 4), m)); const n = Math.max(2, Math.round(L / 480)); for (let i = 0; i < n; i++) { const X = -L / 2 + (L * (i + 0.5)) / n; q.add(s.juoste === 'siena' ? tinkl(cil(5, 2, 20), M.chromasM, { x: X, z: 8.4, rx: T2 }) : tinkl(cil(5, 30, 20), M.chromasM, { x: X, y: -20, z: 16, rx: 0.7 })); } o.add(q); };
    f(SK.L, 0, 8, 0); f(D - 16, X1 - 8, D / 2 + 8, -T2); f(DUR.z0 - 84, X0 + 8, (DUR.z0 - 84) / 2 + 16, T2); f(D - DUR.z1 - 68, X0 + 8, (D + DUR.z1 + 68) / 2, T2); o.add(tinkl(new THREE.TorusGeometry(22, 8, 12, 48), M.plastikas, { x: VMZ.x, y: virs(s) + 1, z: VMZ.z, rx: T2 })); return o;
  });
  // užrašai prie tarpų: kiek mm palikta iki sienos ir aplink vamzdį
  const matm = dalis((s) => [!!s.eil.e1, !!s.eil.eL, s.tarpas, s.skyle, !!s.juoste, lyg(s)], (s) => {
    if (!s.eil.e1 || s.juoste) return null; const o = new THREE.Group(), y = virs(s) + 0.5, u = (v, x, z, w) => { const sp = v >= SK.tarpMin && v <= SK.tarpMax ? '#17614a' : '#b3241c'; o.add(padek(etikete(w * 3, 78, (c) => { c.fillStyle = 'rgba(255,254,250,.94)'; c.beginPath(); c.roundRect(2, 2, w * 3 - 4, 74, 12); c.fill(); c.strokeStyle = c.fillStyle = sp; c.lineWidth = 4; c.stroke(); c.font = '700 46px sans-serif'; c.textAlign = 'center'; c.fillText(`${String(v).replace('.', ',')} mm`, w * 1.5, 55); }, { px: 3 }), x, y, z, -T2)); return o.children.at(-1).scale.set(1 / 3, 1 / 3, 1); };
    const t = s.tarpas; u(t, 60, t + 34, 62); o.add(...[36, 84].map((x) => tinkl(new THREE.BoxGeometry(1.6, 0.8, 17), t >= SK.tarpMin ? M.juoda : M.raudona, { x, y, z: t + 11, seselis: false }))); if (s.eil.eL && s.skyle !== null) u((s.skyle - SK.vamzdis) / 2, VMZ.x - 62, VMZ.z + 34, 62); return o;
  });
  const zybt = new THREE.PointLight('#bfe0ff', 0, 1500); zybt.position.set(-300, 120, 160); g.add(zybt); const kib = grupe(...[0, 1, 2, 3, 4, 5, 6].map((i) => tinkl(deze(70, 3, 3, 1), std({ color: '#fff6c2', emissive: '#ffd84a', emissiveIntensity: 3 }), { x: 40 * Math.cos(i * 0.9), y: 40 * Math.sin(i * 0.9), rz: i * 0.9, seselis: false }))); kib.position.set(-300, 60, 40); kib.visible = false; g.add(kib);
  let bus = null, kr = 0, senP = null;
  const kilimas = (s) => (s.eil.eL && s.z.metai && laisva(s) < pletimasis(SK.L, SK.plet) ? 42 : 0), brinkimas = (s) => (s.eil.eL && s.z.metai && s.plev && (!s.siule || s.plev === 'trumpa') ? 22 : 0);
  function atnaujink(s, { anim = true } = {}) {
    bus = s; const o = { anim }; for (const d of [zymes, plev, pakl, eiles, gabV, kozl, tarpk, stak, durys, juos, matm]) d(s);
    demes.kaub.visible = s.kaub; demes.sl.visible = !s.kaub; demes.duob.visible = s.duob; demes.uz.visible = !s.duob; { const m = !s.pakl || s.atv || rent; for (const k of ['kaub', 'sl', 'duob', 'uz']) demes[k].visible &&= m; } trup.visible = s.trup; radinys.visible = s.ieskota && !s.juoste; apG.visible = !s.apsaugos; skyl.visible = s.cm && !s.plev;
    for (const m of trup.children) m.visible = !s.atv || m.position.z > FZ + 40;
    linD.dek(s.lyg === 'rasta' && (!s.plev || s.atv) && (s.kaub || s.duob), [0, s.kaub ? 46 : 40, KAU.z - 40], [0, 0, s.kaub ? -0.003 : 0], o); cmD.dek(s.cm && !s.plev, [-230, 0, 330], [0, 0.3, 0], o);
    paku.forEach((q, i) => { const lauk = s.plev || s.eil.e1; q.dek(!s.eil.eL, lauk ? [OZ.x + (i % 2 ? 110 : -110) * 0, -1 + 60 * i, OZ.z - 560] : [150 + (i % 2) * 14, 30 + Math.floor(i / 2) * 60, 700 + (i % 2) * 215], [0, 0, 0], { anim, ms: 500 + i * 80 }); });
    const p = JSON.stringify([s.planas, s.z.metai && !!s.eil.eL]); if (p !== senP) { senP = p; planas.veid(plPies(s)); kalend.veid(kaPies(s)); }
    kauR.dek(kilimas(s), { anim, ms: 1600 }); briR.dek(brinkimas(s), { anim, ms: 1600 }); lenk(kv, bv); drg.visible = brinkimas(s) > 0; drg.position.y = virs(s) + 9; sc.reikia(true);
  }
  function efektas(i) { if (i.efektas === 'smugis') { const k = ++kr; kib.visible = true; sc.judink(700, (t) => { zybt.intensity = (1 - t) * (Math.sin(t * 60) > 0 ? 9e5 : 2e5); if (t >= 1 && k === kr) kib.visible = false; }); } sc.reikia(true); }
  function isvalyk() { kr++; kib.visible = false; zybt.intensity = 0; sc.reikia(true); }
  function taskas(t, s) {
    const y = s ? virs(s) : 12, pl = s?.eil.e1?.pl || s?.planas || SK.plotis, r = (n) => SK.tarpas + pl + (n - 0.5) * SK.plotis;
    switch (t) {
      case 'lapas': return v3(LP.x, LP.y - 20, 8); case 'planas': return v3(LP.x + 290, LP.y + 40, 8); case 'kalend': return v3(LP.x - 250, LP.y + 30, 8); case 'term': return v3(LP.x + 200, LP.y - 150, 24);
      case 'kamb': return v3(-1000, 4, 260); case 'pakai': return v3(150, 126, 820); case 'pagr': return v3(-900, y, s?.atv ? 1240 : 760); case 'kaub': return v3(KAU.x, 8, KAU.z); case 'duob': return v3(DUO.x, 4, DUO.z); case 'siule': return v3(100, 4, s?.atv ? 780 : 1000); case 'atv': return s?.atv ? v3(-900, 60, E3Z + 30) : v3(-900, y, 1560); case 'grind': return v3(500, y, 1050);
      case 'e1': return v3(-300, y, SK.tarpas + pl / 2); case 'e2': return v3(-300, y, r(1)); case 'e3': return v3(-300, y, r(2)); case 'eL': return v3(-300, y, 1100);
      case 'sienaT': return v3(-300, 8, 6); case 'tarp': return v3(-20, y + 22, 8); case 'krast': return v3(-100, y, 14); case 'siena': return v3(-60, 120, 4); case 'apacia': return v3(-240, s?.juoste ? y + 40 : y + 10, s?.juoste ? 17 : 8);
      case 'vamz': return v3(VMZ.x, y + 4, VMZ.z + 14); case 'stakta': return v3(X0 + 18, 24, DUR.z0 - 30); case 'durys': return v3(X0 - 60, y + 4, (DUR.z0 + DUR.z1) / 2); case 'kozl': return v3(OZ.x, OZ.h - 18, OZ.z); case 'apsaug': return v3(OZ.x - 10, 250, OZ.z + 650); default: return null;
    }
  }
  const ant = (o, rx = 0, ry = 0, rz = 0) => padek(grupe(o), 0, 0, 0, rx, ry, rz);
  const tamsink = (o, c) => { o.traverse((m) => { if (m.material) { m.material = m.material.clone(); m.material.color.set(c); m.material.metalness = 0; m.material.roughness = 0.6; } }); return o; }; // mažoje piktogramoje šviesios detalės kitaip išblunka
  const mini = {
    rulete: () => ant(I.rulete(), 0, -0.3), termometras: () => ant(I.termometras(), 0, -0.3), cm: () => ant(I.cm()), liniuote: () => ant(I.liniuote(420), 0, 0.4, 0.4), slif: () => ant(I.slif(), 0, -0.5, 0.15), siurblys: () => ant(I.siurblys(), 0, -0.4), piestukas: () => ant(I.piestukas(), 0, 0, -0.7),
    pjuklas: () => ant(I.pjuklas(), 0, -0.4), karuna: () => ant(I.karuna(), 0.2), plaktukas: () => ant(I.plaktukas(), 0, -0.3), ieskiklis: () => ant(I.ieskiklis(), 0, -0.3), misinys: () => ant(I.misinys(), 0, -0.35), plevele: I.plevele, paklotas: I.paklotas, lipni: () => ant(juostosRitinys('#c9ccce'), 0.7),
    tarpikliai: () => grupe(padek(I.tarpiklis(12), -20, 0, 0, 0.3, 0.5), padek(I.tarpiklis(12), 26, -18, 26, 0.3, 0.1)), lenta: () => ant(grupe(tamsink(lenta(-190, 190, -60, 60, 0, 10, 1), '#a08c74'), tinkl(deze(380, 4, 8, 1), std({ color: '#b99c71', roughness: 0.8 }), { y: 5, z: 63 })), 0.5, 0.45), profilis: () => ant(tamsink(I.profilis(), '#8f7a4c'), 0.5, 0.4), juoste: () => ant(tamsink(I.juoste(), '#b9b1a0'), 0, 0.45, 0.1),
  };
  return {
    saknis: g, atnaujink, efektas, isvalyk, taskas, miniatiura: (id) => mini[id]?.(),
    rodymas: { saule: [1300, 3200, 2900], taikinys: [300, 0, 800], aprep: 2700, max: 12000 },
    rentgenas: { pav: 'Kas po grindimis', f: (v) => { rent = v; if (bus) atnaujink(bus, { anim: false }); } },
    zonos: {
      visas: { is: [500, 2750, 5000], i: [350, 260, 760], plotis: 4700, aukstis: 2100 },
      lapas: { is: [LP.x + 60, 800, 1500], i: [LP.x + 60, 760, 0], plotis: 900, aukstis: 480 },
      pagr: { is: [0, 2450, 3300], i: [0, 60, 690], plotis: 3250, aukstis: 1650 },
      krastas: { is: [-160, 640, 400], i: [-160, 40, 20], plotis: 560, aukstis: 330 },
      vamz: { is: [VMZ.x - 330, 480, VMZ.z + 640], i: [VMZ.x - 60, 15, VMZ.z + 80], plotis: 520, aukstis: 420 },
      dur: { is: [X0 + 950, 760, DUR.z1 + 260], i: [X0, 60, 900], plotis: 1250, aukstis: 800 },
      pjov: { is: [OZ.x + 200, 1500, 3300], i: [OZ.x, 290, 1080], plotis: 1500, aukstis: 950 },
    },
  };
}
