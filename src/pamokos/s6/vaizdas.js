// S6 vaizdas: vonia su stovu, prietaisai, nuotekų ir vandens trasos. Būsena → 3D. Vienetas mm, galinė siena z = 0, juodos grindys y = 0.
import { THREE, v3, grupe, padek, tinkl, cil, deze, verzleSesiakampe, loftas, superelipse } from '../../trimate/formos.js';
import { M, std, fiz, dazai, plyteles, etikete } from '../../trimate/medziagos.js';
import { kibiras } from '../../trimate/detales/santechnika.js';
import { Reiksme, Lasai } from '../../trimate/judesys.js';
import { SK, VIETOS } from './logika.js';

const T2 = Math.PI / 2, FG = 190; // gatavos grindys virš juodų (piešinio prielaida)
const ST = { x: 1150, z: 120 }, YST = FG - SK.atsaka, YTR = FG - SK.trapas; // stovo atšakos ir trapo išėjimo ašys
const X = { A: 720, B: -100, C: -880, D: -880 }, Z = { A: 380, B: 380, C: 380, D: 1500 };
const sk = (x) => String(x).replace('.', ',');

export function kurti(sc) {
  const g = new THREE.Group();
  const pl = (w, h, mt, x, y, z, rx = 0, ry = 0) => tinkl(new THREE.PlaneGeometry(w, h), mt, { x, y, z, rx, ry, seselis: false });
  const mm = {
    st: std({ color: '#8d9194', roughness: 0.55 }), nuot: std({ color: '#a4a9ad', roughness: 0.5 }), k: std({ color: '#c62a22', roughness: 0.4 }), s: std({ color: '#1f63b5', roughness: 0.4 }),
    gofra: fiz({ color: '#4a4d50', roughness: 0.6, transparent: true, opacity: 0.42, depthWrite: false }), keram: std({ color: '#f1f0ec', roughness: 0.12 }), balta: std({ color: '#e9e8e3', roughness: 0.5 }),
    zyma: std({ color: '#f0b90b', roughness: 0.6 }), deme: new THREE.MeshBasicMaterial({ color: '#7a5a2e', transparent: true, opacity: 0.55, depthWrite: false }),
    vanduo: fiz({ color: '#4d9cc4', roughness: 0.03, transparent: true, opacity: 0.65, depthWrite: false }), garas: fiz({ color: '#ffffff', roughness: 1, transparent: true, opacity: 0.55, depthWrite: false }),
  };
  const atk = (a, b, r, m, seg = 24) => { const d = b.clone().sub(a), o = tinkl(cil(r, d.length(), seg), m); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(v3(0, 1, 0), d.normalize()); return o; };
  // vamzdis per taškus su R spindulio lankais kampuose
  const trasa = (t, r, m, R = 80) => {
    const c = new THREE.CurvePath(); let is = t[0];
    for (let i = 1; i < t.length - 1; i++) {
      const u = t[i - 1].clone().sub(t[i]), w = t[i + 1].clone().sub(t[i]), q = Math.min(R, u.length() / 2, w.length() / 2);
      const a = t[i].clone().add(u.setLength(q)), b = t[i].clone().add(w.setLength(q));
      if (a.distanceTo(is) > 0.5) c.add(new THREE.LineCurve3(is, a));
      c.add(new THREE.QuadraticBezierCurve3(a, t[i], b)); is = b;
    }
    c.add(new THREE.LineCurve3(is, t[t.length - 1]));
    return tinkl(new THREE.TubeGeometry(c, 160, r, 14, false), m);
  };
  const uzrasas = (eil, { w = 340, spalva = '#14406f', fonas = '#fff', dydis = 40 } = {}) => etikete(w, 26 + eil.length * (dydis + 8), (c, W, H) => { c.fillStyle = fonas; c.beginPath(); c.roundRect(0, 0, W, H, 12); c.fill(); c.fillStyle = spalva; c.font = `700 ${dydis}px sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; eil.forEach((t, i) => c.fillText(t, W / 2, 13 + (i + 0.5) * (dydis + 8), W - 14)); }, { px: 2 });
  const dalis = (raktas, statyk) => { let sen = null, obj = null; return (s) => { const r = JSON.stringify(raktas(s)); if (r === sen) return; sen = r; if (obj) g.remove(obj); obj = statyk(s) || new THREE.Group(); g.add(obj); }; };

  // ---- kambarys ----
  g.add(pl(2600, 2300, dazai('#dcd8cd', 12, 8), 0, 1150, -3), pl(1900, 2300, dazai('#d3cfc4', 10, 8), -1303, 1150, 950, 0, T2), pl(2600, 1900, dazai('#a9a59c', 14, 9), 0, 0, 950, -T2));
  // langas galinėje sienoje ir durų anga kairėje
  g.add(tinkl(deze(620, 520, 14, 4), mm.balta, { x: -420, y: 1720, z: 2 }), tinkl(deze(560, 460, 6, 2), std({ color: '#bcd6e4', roughness: 0.1 }), { x: -420, y: 1720, z: 10 }), tinkl(deze(16, 460, 10, 2), mm.balta, { x: -420, y: 1720, z: 14 }));
  const durys = std({ color: '#a98a63', roughness: 0.6 });
  g.add(tinkl(deze(16, 1900, 60, 4), durys, { x: -1292, y: 950, z: 960 }), tinkl(deze(16, 1900, 60, 4), durys, { x: -1292, y: 950, z: 1760 }), tinkl(deze(16, 70, 860, 4), durys, { x: -1292, y: 1920, z: 1360 }));
  // gatavų grindų linija ant sienų
  for (let x = -1280; x < 1060; x += 80) g.add(tinkl(deze(46, 7, 2, 0.5), mm.s, { x, y: FG, z: 0, seselis: false }));
  const gr = uzrasas(['gatavos grindys'], { w: 360 }); gr.position.set(-1070, FG + 62, 4); g.add(gr);
  // stovas su atšaka
  g.add(atk(v3(ST.x, 0, ST.z), v3(ST.x, 2300, ST.z), 55, mm.st), atk(v3(ST.x, YST, ST.z), v3(ST.x - 110, YST, ST.z), 56, mm.st));
  for (const y of [190, 900, 2100]) g.add(tinkl(cil(62, 44, 36), mm.st, { x: ST.x, y, z: ST.z }));
  const st = uzrasas(['stovas'], { w: 180 }); st.position.set(ST.x, 1050, ST.z + 62); g.add(st);
  // buto ventiliai: karštas (kairysis) ir šaltas
  const vent = [['k', 930], ['s', 1000]].map(([k, x]) => { g.add(atk(v3(x, 30, 35), v3(x, 640, 35), 12, mm[k]), tinkl(verzleSesiakampe(34, 60, 0, true), M.zalvaris, { x, y: 540, z: 35 })); const r = tinkl(deze(20, 90, 14, 5), mm[k], { y: 0 }); const h = grupe(r); h.position.set(x, 540, 66); g.add(h); return h; });
  const ventR = new Reiksme(sc, (k) => { for (const h of vent) h.rotation.z = T2 * (1 - k); }, 1);

  // ---- matavimai ----
  const matai = dalis((s) => [s.mat.siena, s.mat.stovas, s.aukstis, s.viet.T, s.nuol.T], (s) => {
    const o = new THREE.Group();
    if (s.mat.siena) { o.add(tinkl(deze(2420, 9, 3, 1), mm.zyma, { x: -80, y: 650, z: 3, seselis: false })); for (const x of [-1290, 1130]) o.add(tinkl(deze(8, 60, 4, 1), M.juodasPl, { x, y: 650, z: 4 })); const e = uzrasas(['2,6 × 1,9 m'], { w: 300 }); e.position.set(-420, 705, 5); o.add(e); }
    if (s.mat.stovas) { o.add(tinkl(new THREE.TorusGeometry(62, 9, 10, 40), mm.k, { x: ST.x - 105, y: YST, z: ST.z, ry: T2 })); const e = uzrasas([`atšaka: ${SK.atsaka} mm`, 'žemiau grindų'], { w: 250, dydis: 28, spalva: '#8a1d16' }); e.position.set(ST.x + 170, 420, ST.z + 40); e.rotation.y = 0.74; o.add(e); }
    if (s.aukstis && s.viet.T) { const e = uzrasas([`trapui reikia ${SK.trapas + Math.round(10 * VIETOS[s.viet.T].L * s.nuol.T)} mm`, `yra ${SK.atsaka} mm – telpa`], { w: 320, dydis: 28, spalva: '#1d5c2f' }); e.position.set(ST.x + 180, 590, ST.z + 40); e.rotation.y = 0.74; o.add(e); }
    return o;
  });
  // ---- prietaisai ----
  const wcM = () => { const o = new THREE.Group(); o.add(tinkl(loftas([superelipse(120, 190, 2.6, 0, 0, 30), superelipse(125, 200, 2.6, 0, 150, 40), superelipse(180, 260, 2.4, 0, 330, 60), superelipse(182, 262, 2.4, 0, 390, 60)], { seg: 48 }), mm.keram), tinkl(cil(130, 8, 40), mm.balta, { y: 394, z: 85 }), tinkl(cil(95, 9, 40), std({ color: '#c9d3d6', roughness: 0.1 }), { y: 395, z: 95 }), tinkl(deze(360, 330, 150, 24), mm.keram, { y: 560, z: -215 }), tinkl(cil(26, 10, 24), M.chromas, { y: 730, z: -215 })); return o; };
  // trapo korpusas apima visą atvado galą
  const trapM = () => { const o = new THREE.Group(), kr = std({ color: '#5f7f91', roughness: 0.5 }); for (const [w, d, x, z] of [[800, 16, 0, -350], [800, 16, 0, 434], [16, 800, -392, 42], [16, 800, 392, 42]]) o.add(tinkl(deze(w, 12, d, 3), kr, { x, y: 0, z })); o.add(tinkl(cil(70, 8, 36), M.chromasM, { y: 0 }), tinkl(new THREE.TorusGeometry(46, 5, 8, 36), M.juodasPl, { y: 5, rx: T2 }), tinkl(cil(56, FG - YTR + 34, 28), mm.st, { y: -(FG - YTR + 34) / 2 })); return o; };
  const prausM = () => { const o = new THREE.Group(); o.add(tinkl(loftas([superelipse(150, 110, 3, 0, 660, -40), superelipse(250, 190, 4, 0, 760, 0), superelipse(260, 200, 4, 0, 800, 0)], { seg: 48 }), mm.keram), tinkl(loftas([superelipse(215, 140, 3, 0, 801, 20), superelipse(214, 139, 3, 0, 803, 20)], { seg: 48 }), std({ color: '#c3cdd0', roughness: 0.1 })), tinkl(cil(17, 120, 20), M.chromas, { y: 862, z: -140 }), tinkl(deze(26, 20, 120, 8), M.chromas, { y: 915, z: -90 })); return o; };
  const prietaisai = dalis((s) => [s.viet, s.nuol, s.klota], (s) => {
    const o = new THREE.Group();
    for (const v of 'ABCD') if (!Object.values(s.viet).includes(v)) { for (const [w, d, dx, dz] of [[300, 10, 0, -150], [300, 10, 0, 150], [10, 300, -150, 0], [10, 300, 150, 0]]) o.add(tinkl(deze(w, 3, d, 0.5), mm.balta, { x: X[v] + dx, y: 2, z: Z[v] + dz + (v === 'D' ? 0 : 220), seselis: false })); const e = uzrasas([v], { w: 110, dydis: 70 }); e.rotation.x = -T2; e.position.set(X[v], 4, Z[v] + (v === 'D' ? 0 : 220)); o.add(e); }
    const { W, T, P } = s.viet;
    if (W) o.add(padek(wcM(), X[W], FG, Z[W] - (W === 'D' ? 0 : 60), 0, W === 'D' ? Math.PI : 0));
    if (T) o.add(padek(trapM(), X[T], FG, Z[T] + (T === 'D' ? -40 : 0)));
    if (P) o.add(padek(prausM(), X[P], FG, P === 'D' ? 1690 : 215, 0, P === 'D' ? Math.PI : 0));
    if (P && P !== 'D') { const x = X[P] - 300; o.add(tinkl(deze(7, 800, 3, 1), mm.zyma, { x, y: FG + 400, z: 3, seselis: false })); for (const y of [FG, FG + 800]) o.add(tinkl(deze(50, 7, 3, 1), M.juodasPl, { x, y, z: 4, seselis: false })); const e = uzrasas(['0,80 m'], { w: 170, dydis: 34 }); e.position.set(x + 20, FG + 870, 6); o.add(e); }
    // prie kiekvienos atšakos užrašytas ilgis ir nuolydis
    for (const k of ['W', 'T', 'P']) { const v = s.viet[k]; if (!v || s.nuol[k] === null) continue; const e = uzrasas([`${{ W: 'WC', T: 'trapas', P: 'praustuvas' }[k]} ${sk(VIETOS[v].L)} m`, `${sk(s.nuol[k])} cm/m`], { w: 560, dydis: 64 }); e.rotation.x = -T2; e.position.set(X[v] + (k === 'W' ? 40 : 0), 6 + (k === 'P' ? 1 : 0), v === 'D' ? 1200 : k === 'P' ? 960 : 1150); o.add(e); }
    return o;
  });
  // ---- nuotekos ----
  const drop = (s, k) => (typeof s.klota[k] === 'number' ? 10 * VIETOS[s.viet[k]].L * s.klota[k] : 0);
  const Jx = (s) => X[s.viet.T || 'B'] + 420;
  const kelias = (s, k) => {
    const v = s.viet[k], x = X[v], d = drop(s, k), be = s.klota[k] === 'be';
    if (k === 'W') { const z0 = Z[v] - 60; const galas = [v3(ST.x - 200, YST + 8, ST.z + 25), v3(ST.x - 90, YST, ST.z)]; if (be) return [v3(x, 130, z0), v3(x + 60, 150, 650), v3(x + 200, 90, 300), ...galas]; if (v === 'A') return [v3(x, YST + d, z0 - 80), ...galas]; const pr = v === 'D' ? [v3(x, YST + d, z0), v3(-1200, YST + d * 0.85, z0 - 150), v3(-1200, YST + d * 0.55, 330)] : [v3(x, YST + d, z0)]; return [...pr, v3(x + 120, YST + d * 0.8, 210), v3(700, YST + d * 0.2, 210), ...galas]; }
    const y0 = k === 'P' ? YST + d : YTR, y1 = y0 - d;
    const pab = [v3(ST.x - 210, y1, 100), v3(ST.x - 90, YST, ST.z)];
    if (be) return [v3(x, 160, v === 'D' ? 1500 : 120), v3(x + 250, 200, 700), v3(x + 500, 40, 250), v3(x + 700, 180, 500), ...pab];
    const pradz = k === 'P' ? (v === 'D' ? [v3(x, 620, 1640), v3(x, y0, 1620), v3(-1220, y0, 1450), v3(-1220, y0 - d * 0.6, 250), v3(-1080, y0 - d * 0.7, 100)] : [v3(x, FG + 560, 45), v3(x, y0, 60), v3(x + 110, y0 - d * 0.1, 100)])
      : v === 'D' ? [v3(x, y0, 1460), v3(-1150, y0, 1300), v3(-1150, y0 - d * 0.6, 300), v3(-980, y0 - d * 0.7, 130)] : [v3(x, y0, 380 + 20), v3(x + 130, y0 - d * 0.1, 380), v3(Jx(s), y0 - (d * (Jx(s) - x)) / (ST.x - x), 105)];
    return [...pradz, ...pab];
  };
  const nuot = dalis((s) => [s.viet, s.klota, s.tris, s.prav], (s) => {
    const o = new THREE.Group();
    for (const k of ['W', 'T', 'P']) {
      if (s.klota[k] === null || !s.viet[k]) continue;
      let t = kelias(s, k); const r = k === 'W' ? 55 : 25;
      // trapo atvadas baigiasi trišakyje, jei toliau eina praustuvo vamzdis
      if (k === 'T' && s.klota.P !== null && s.klota.T !== 'be' && s.viet.T !== 'D' && X[s.viet.P || 'C'] < Jx(s)) t = t.slice(0, -2);
      o.add(trasa(t, r, s.klota[k] === 'be' || (k === 'T' && SK.trapas + drop(s, k) > SK.atsaka) ? std({ color: '#c9722f', roughness: 0.6 }) : mm.nuot, 90));
      if (k === 'T' && s.klota.T !== 'be' && SK.trapas + drop(s, k) > SK.atsaka) o.add(tinkl(new THREE.TorusGeometry(48, 10, 10, 40), mm.k, { x: ST.x - 200, y: YTR - drop(s, k), z: 100, ry: T2 }));
    }
    if (s.tris) { const x = Jx(s), m = mm.st; o.add(atk(v3(x - 60, 92, 105), v3(x + 60, 92, 105), 34, m)); o.add(s.tris === '45' ? atk(v3(x - 90, 98, 190), v3(x, 92, 105), 32, m) : atk(v3(x, 98, 230), v3(x, 92, 105), 32, m)); }
    if (s.prav && s.viet.P) { const x = X[s.viet.P], z = s.viet.P === 'D' ? 1560 : 120; o.add(tinkl(cil(34, FG - 40, 24), mm.st, { x: x - 90, y: (FG - 40) / 2 + 40, z }), atk(v3(x - 90, 70, z), v3(x, 90, z - 30), 25, mm.nuot), tinkl(cil(46, 12, 32), M.chromas, { x: x - 90, y: FG + 4, z }), tinkl(deze(44, 5, 8, 2), M.juodasPl, { x: x - 90, y: FG + 12, z })); }
    return o;
  });
  // ---- gulsčiukas: burbuliukas slenka į aukštesnį galą ----
  const lygisM = (s, k) => {
    const v = s.viet[k], i = s.klota[k], p = k === 'W' ? v3(v === 'A' ? 880 : X[v] + 200, 0, 205) : k === 'T' ? v3(X[v] + 230, 0, 300) : v3(X[v] + 330, 0, 100);
    if (v === 'D') p.set(-1190, 0, k === 'W' ? 800 : k === 'P' ? 650 : 1000);
    const j = i === 'be' ? 0 : -Math.max(-1, Math.min(1, i / 2)), o = new THREE.Group(); // prietaisas kairėje, stovas dešinėje
    o.add(tinkl(deze(250, 40, 44, 6), M.geltona), tinkl(deze(96, 6, 26, 2), std({ color: '#dff08a', roughness: 0.2 }), { y: 22 }), tinkl(new THREE.SphereGeometry(12, 16, 10), mm.keram, { x: j * 30, y: 28 }));
    for (const x of [-15, 15]) o.add(tinkl(deze(3, 4, 30, 0.5), M.juodasPl, { x, y: 27 }));
    o.position.set(p.x, (k === 'W' ? 180 : 165), p.z); if (v === 'D') o.rotation.y = T2;
    return o;
  };
  const lygiai = dalis((s) => [s.lyg, s.klota, s.viet, s.uzd], (s) => !s.uzd && grupe(...['W', 'T', 'P'].filter((k) => s.lyg[k] && s.klota[k] !== null).map((k) => lygisM(s, k))));
  // ---- vandens įvadai, schema, linijos ----
  const zymos = dalis((s) => [s.viet.P, s.viet.T, s.iv, s.schema], (s) => {
    const o = new THREE.Group();
    for (const [k, v, y] of [['P', s.viet.P, FG + 560], ['D', s.viet.T, FG + 1100]]) {
      if (!v || v === 'D' || !s.iv[k]) continue;
      const kair = s.iv[k] === 'gerai';
      for (const [dx, karstas] of [[-80, kair], [80, !kair]]) { const e = uzrasas([karstas ? 'K' : 'Š'], { w: 90, dydis: 60, spalva: '#fff', fonas: karstas ? '#b3231c' : '#1a559c' }); e.position.set(X[v] + dx, k === 'P' ? FG + 990 : y + 70, 6); o.add(e, tinkl(cil(16, 10, 20), M.zalvaris, { x: X[v] + dx, y, z: 6, rx: T2 })); }
    }
    if (s.schema) { const e = uzrasas(['schema:', { kol: 'kolektorius', tris: 'trišakiai su ventiliais', be: 'be ventilių' }[s.schema]], { w: 440 }); e.position.set(300, 900, 5); o.add(e); }
    return o;
  });
  const KY = 470, SY = 380; // kolektoriaus karšto ir šalto kamieno aukščiai
  const kol = dalis((s) => [s.kol, s.schema, s.dur], (s) => {
    if (!s.kol) return null;
    const o = new THREE.Group(), be = s.schema === 'be', isejimai = s.schema === 'tris' ? [200] : [200, 300, 400];
    for (const [y, m, x0] of [[KY, mm.k, 930], [SY, mm.s, 1000]]) { o.add(atk(v3(160, y, 35), v3(440, y, 35), 20, M.zalvaris), atk(v3(440, y, 35), v3(x0, y, 35), 11, m)); for (const x of isejimai) { o.add(tinkl(cil(14, 34, 16), M.zalvaris, { x, y: y - 20, z: 35 })); if (!be && !(y === KY && x === 200)) o.add(tinkl(deze(12, 46, 10, 3), m, { x, y: y + 34, z: 56 })); } }
    if (s.dur) { for (const [w, h, x, y] of [[380, 18, 300, 590], [380, 18, 300, 290], [18, 300, 110, 440], [18, 300, 490, 440]]) o.add(tinkl(deze(w, h, 60, 4), mm.balta, { x, y, z: 45 })); const d = tinkl(deze(16, 300, 240, 3), mm.balta, { x: 100, y: 440, z: 195 }); o.add(d, tinkl(cil(9, 20, 16), M.chromas, { x: 88, y: 440, z: 290, rz: T2 })); }
    return o;
  });
  const kv = tinkl(deze(12, 46, 10, 3), mm.k, { y: 0 }), kvG = grupe(kv); kvG.position.set(200, KY + 34, 58); g.add(kvG);
  const kvR = new Reiksme(sc, (k) => { kvG.rotation.z = T2 * (1 - k); }, 1);
  // praustuvo karšto vandens rankenėlė: kolektoriuje, o trišakių schemoje – prie praustuvo
  const kvVieta = (s) => (s.schema === 'tris' && s.viet.P && s.viet.P !== 'D' ? v3(X[s.viet.P] + (s.iv.P === 'sukeista' ? 80 : -80), FG + 324, 52) : v3(200, KY + 34, 58));
  const vandKeliai = (s) => {
    const out = [];
    for (const [k, v, y] of [['P', s.viet.P, FG + 560], ['D', s.viet.T, FG + 1100], ['W', s.viet.W, FG + 140]]) {
      if (!v) continue;
      const i = k === 'P' ? 0 : k === 'D' ? 1 : 2, x0 = 200 + i * 100, kair = s.iv[k] !== 'sukeista';
      for (const karstas of k === 'W' ? [false] : [true, false]) {
        const tris = s.schema === 'tris', zf = 520 + (tris ? 0 : i * 90) + (karstas ? 0 : 45), yk = karstas ? KY : SY, xa = (tris ? 200 : x0) - (karstas ? 14 : -14), xf = X[v] + (k === 'W' ? -230 : (karstas === kair ? -80 : 80));
        const galas = v === 'D' ? [v3(xf, 30, 1750), v3(xf, y, 1750)] : [v3(xf, 30, 45), v3(xf, y, 30)];
        out.push({ k, karstas, t: [v3(xa, yk - 30, 45), v3(xa, 30, 70), v3(xa, 30, zf), v3(xf, 30, zf), ...galas], zf, x0: xa, xf });
      }
    }
    return out;
  };
  // laikiklių (ir jų skylių) vietos ilgojoje tiesioje atkarpoje
  const laikikliuX = (q, kas) => { const a = q.t[2], b = q.t[3], n = Math.max(1, Math.ceil(Math.abs(b.x - a.x) / (kas * 1000))); return Array.from({ length: n + 1 }, (_, i) => a.x + ((b.x - a.x) * i) / n); };
  const jx = (s) => (X[s.viet.P || 'C'] + 200) / 2;
  const linijos = dalis((s) => [s.viet, s.iv, s.lin, s.gofra, s.laik, s.jung], (s) => {
    if (s.lin === null) return null;
    const o = new THREE.Group();
    for (const q of vandKeliai(s)) {
      o.add(trasa(q.t, 11, q.karstas ? mm.k : mm.s, s.lin));
      if (s.schema === 'tris') { o.add(tinkl(deze(46, 30, 30, 6), M.zalvaris, { x: q.xf, y: 30, z: q.zf })); if (s.viet[q.k === 'D' ? 'T' : q.k] !== 'D') { const vy = FG + (q.k === 'W' ? 80 : 300); o.add(tinkl(cil(18, 40, 16), M.zalvaris, { x: q.xf, y: vy, z: 32 })); if (!(q.k === 'P' && q.karstas)) o.add(tinkl(deze(14, 44, 10, 3), q.karstas ? mm.k : mm.s, { x: q.xf, y: vy + 24, z: 52 })); } }
      if (s.lin < SK.lankas) for (const i of [1, 2, 3, 4]) o.add(tinkl(new THREE.SphereGeometry(21, 14, 10), mm.balta, { x: q.t[i].x, y: q.t[i].y + 6, z: q.t[i].z }));
      if (s.gofra) o.add(trasa(q.t.slice(1, -1), 21, mm.gofra, s.lin));
      if (s.laik) for (const x of laikikliuX(q, s.laik)) o.add(tinkl(deze(22, 26, 62, 6), M.plastikasPilkas, { x, y: 36, z: q.zf }));
    }
    if (s.jung) { const q = vandKeliai(s).find((x) => x.k === 'P' && x.karstas); if (q) { const x = jx(s); if (s.jung === 'presas') o.add(atk(v3(x - 40, 30, q.zf), v3(x + 40, 30, q.zf), 19, M.chromas)); else o.add(tinkl(verzleSesiakampe(48, 44, 0, true), M.zalvaris, { x, y: 30, z: q.zf, rz: T2 }), tinkl(verzleSesiakampe(40, 26, 0, true), M.zalvaris, { x: x + 38, y: 30, z: q.zf, rz: T2 })); } }
    return o;
  });
  const skyles = dalis((s) => [s.skyles, s.uzd, s.viet, s.iv, s.laik, s.schema], (s) => s.skyles && !s.uzd && grupe(...vandKeliai(s).flatMap((q) => laikikliuX(q, s.laik || SK.laikikliai).flatMap((x) => [tinkl(cil(16, 3, 20), M.juoda, { x, y: 2, z: q.zf, seselis: false }), tinkl(new THREE.RingGeometry(16, 34, 24), mm.zyma, { x, y: 4, z: q.zf, rx: -T2, seselis: false })]))));
  // ---- manometras ir siurblys ----
  const mano = dalis((s) => [s.slegis, s.lauk, s.jung, s.uzd], (s) => {
    if (s.slegis === null || s.uzd) return null;
    const bar = Math.max(0, s.slegis - (s.lauk ? (s.jung === 'presas' ? 0.2 : 1.8) : 0)), a = (-135 + (Math.min(16, bar) / 16) * 270) * Math.PI / 180;
    const o = grupe(tinkl(cil(74, 30, 40), M.chromasM, { x: 300, y: 720, z: 45, rx: T2 }), tinkl(new THREE.CircleGeometry(66, 40), mm.balta, { x: 300, y: 720, z: 61 }), atk(v3(300, 720, 64), v3(300 + 54 * Math.sin(a), 720 + 54 * Math.cos(a), 64), 4, mm.k), atk(v3(300, KY, 40), v3(300, 650, 45), 7, M.guma), tinkl(deze(150, 180, 120, 16), M.oranzine, { x: 120, y: 90, z: 300 }), atk(v3(120, 180, 300), v3(180, SY, 45), 8, M.guma));
    const e = uzrasas([`${sk(Math.round(bar * 10) / 10)} bar`], { w: 200 }); e.position.set(470, 720, 50); o.add(e);
    return o;
  });
  // ---- danga, nuotraukos, dėmė, srovė ----
  const danga = plyteles(2600, 1900, 300, 300, { spalva: '#cfc8ba', siule: '#948d80', blizgus: 0.45 });
  const dengta = new THREE.Mesh(new THREE.PlaneGeometry(2600, 1900), danga); dengta.rotation.x = -T2; dengta.position.set(0, FG, 950); dengta.receiveShadow = true; g.add(dengta);
  const fotoD = dalis((s) => [s.foto, s.uzd], (s) => {
    if (!s.foto || s.uzd) return null;
    const o = new THREE.Group();
    if (s.foto === 'gerai') { o.add(tinkl(deze(2000, 4, 30, 1), mm.zyma, { x: -300, y: 4, z: 800 }), tinkl(deze(30, 5, 700, 1), mm.zyma, { x: -1280, y: 5, z: 450 })); for (let x = -1280; x <= 700; x += 100) o.add(tinkl(deze(5, 5, 30, 0.5), M.juodasPl, { x, y: 6, z: 800 })); const e = uzrasas(['nuo kampo, m'], { w: 320 }); e.rotation.x = -T2; e.position.set(350, 8, 860); o.add(e); }
    const t = uzrasas([s.foto === 'gerai' ? 'nufotografuota, planas išsaugotas' : 'nuotrauka be rulečių ir kampo'], { w: 720 }); t.position.set(150, 1150, 6); o.add(t);
    return o;
  });
  const demeD = dalis((s) => [s.deme], (s) => s.deme && grupe(tinkl(new THREE.CircleGeometry(170, 36), mm.deme, { x: -520, y: 560, z: 1, seselis: false }), tinkl(new THREE.CircleGeometry(110, 30), mm.deme, { x: -420, y: 490, z: 2, seselis: false })));
  const sroveD = dalis((s) => [s.ciaupas, s.viet.P], (s) => s.ciaupas && s.viet.P && s.viet.P !== 'D' && tinkl(cil(8, 110, 16), mm.vanduo, { x: X[s.viet.P], y: FG + 855, z: 185, seselis: false }));

  // ---- trumpalaikės pasekmės ----
  const lasai = new Lasai(sc, g), laik = new THREE.Group(); g.add(laik);
  let pask = null, krt = 0, rent = false;
  const veliau = (f, ms) => { const k = krt; setTimeout(() => { if (k === krt) { f(); sc.reikia(true); } }, ms); };
  const bala = (x, y, z, rx, rz) => { const b = tinkl(new THREE.CircleGeometry(1, 48), mm.vanduo, { x, y, z, rx: -T2, seselis: false }); b.scale.set(rx, rz, 1); laik.add(b); return b; };
  function skaidrink() { danga.transparent = rent; danga.opacity = rent ? 0.25 : 1; danga.depthWrite = !rent; danga.needsUpdate = true; }

  function atnaujink(s, { anim = true } = {}) {
    ventR.dek(s.vanduo ? 1 : 0, { anim }); kvR.dek(s.ventP ? 1 : 0, { anim }); kvG.visible = s.kol && s.schema !== 'be';
    kvG.position.copy(kvVieta(s));
    for (const d of [matai, prietaisai, nuot, lygiai, skyles, zymos, kol, linijos, mano, fotoD, demeD, sroveD]) d(s);
    dengta.visible = s.uzd;
    pask = structuredClone(s); sc.reikia(true);
  }
  const vieta = (t, s) => {
    const T = s.viet.T || 'B', P = s.viet.P || 'C', q = vandKeliai(s).find((x) => x.k === 'P' && x.karstas);
    return {
      stovas: [ST.x - 40, 520, ST.z + 60], ventiliai: [965, 540, 90], kolVieta: [300, 400, 90], ventKol: kvVieta(s).add(v3(0, 6, 22)).toArray(), sujungimas: [jx(s), 45, q ? q.zf : 520], manometras: [300, 720, 70],
      maisytuvas: [X[P], FG + 915, P === 'D' ? 1600 : 180], schema: [300, 900, 20], ivP: [X[P], FG + 560, 20], ivD: [X[T], FG + 1100, 20],
    }[t];
  };
  function taskas(t, s) {
    const P = s.viet.P || 'C';
    if (/^v[ABCD]$/.test(t)) { const v = t[1], k = Object.keys(s.viet).find((q) => s.viet[q] === v); return v3(X[v], k ? { W: FG + 420, T: FG + 20, P: FG + 790 }[k] : 10, v === 'D' ? Z[v] : k === 'P' ? 330 : k ? 420 : 600); }
    if (t.startsWith('atv')) { const k = t[3], v = s.viet[k]; if (!v) return null; if (v === 'D') return v3(-1180, 140, k === 'W' ? 800 : k === 'P' ? 600 : 1000); if (k === 'W') return v === 'A' ? v3(900, 140, 210) : v3(X[v] + 180, 140, 210); if (k === 'T') return v3(X[v] + 180, 135, 320); return v3(X[v] + 240, 150, 90); }
    if (t.startsWith('ivad')) { const k = t[4], v = s.viet[k]; if (!v) return null; return k === 'W' ? v3(X[v], FG + 400, Z[v] + 30) : k === 'T' ? v3(X[v], FG + 8, v === 'D' ? 1460 : 420) : v3(X[v], FG + 805, v === 'D' ? 1670 : 235); }
    const V = {
      siena: [-850, 650, 8], aukstis: [ST.x - 130, 260, ST.z + 60], sankirta: [Jx(s), 110, 130], pradzia: [X[P] - 90, FG + 16, P === 'D' ? 1560 : 120], movos: [ST.x - 180, 110, 140],
      grindys: [-450, 4, 1000], laikVieta: [-300, 40, 610], linijos: [180, 40, 660], trasos: [250, 40, 950], danga: [200, FG, 1250],
    }[t] || vieta(t, s);
    return V ? v3(...V) : null;
  }
  function efektas(i, s) {
    const kur = (t) => (t === 'kolVieta' ? v3(320, SY - 30, 60) : t === 'stovas' ? v3(ST.x - 60, 500, ST.z + 40) : taskas(t, s) || v3(320, 400, 80));
    if (i.efektas === 'potvynis') { const a = kur(i.vieta); lasai.saltinis('potv', a, 220, { r: 5, greitis: [0, -60, 320], sklaida: 600, dugnas: s.uzd ? FG : 2 }); bala(a.x, (s.uzd ? FG : 0) + 3, a.z + 250, 420, 300); veliau(() => lasai.saltinis('potv', a, 0), 2600); }
    if (i.efektas === 'lasa') { const a = kur(i.vieta); lasai.saltinis('lasa', v3(a.x, a.y + 60, a.z), 14, { r: 6, dugnas: 2, sklaida: 10 }); bala(a.x, 4, a.z + 40, 170, 130); veliau(() => lasai.saltinis('lasa', a, 0), 3500); }
    if (i.efektas === 'pila') { const a = kur(i.vieta); if (a) { lasai.saltinis('pila', v3(a.x, a.y + 260, a.z), 90, { r: 6, dugnas: a.y - 10 }); veliau(() => lasai.saltinis('pila', a, 0), 1500); } }
    if (i.efektas === 'kyla') { const T = s.viet.T || 'B'; bala(X[T], FG + 8, 420, 300, 260); }
    if (i.efektas === 'stovi') { const a = kur(i.vieta); bala(a.x, 170, a.z, 170, 50); bala(a.x, 172, a.z, 90, 35); }
    if (i.efektas === 'garas') { const a = kur('maisytuvas'); for (let n = 0; n < 9; n++) laik.add(tinkl(new THREE.SphereGeometry(34 + n * 4, 14, 10), mm.garas, { x: a.x + Math.sin(n * 2.4) * 60, y: a.y + n * 38, z: a.z + Math.cos(n * 1.7) * 40, seselis: false })); }
    if (i.tipas === 'rodmuo' && i.prietaisas === 'Gulsčiukas') { const k = i.taskai[0].slice(3); if (!s.lyg[k]) laik.add(lygisM(s, k)); }
    if (i.efektas === 'silpnai' || (i.tipas === 'rodmuo' && i.prietaisas === 'Maišytuvas' && !s.ciaupas)) { const a = kur('maisytuvas'); laik.add(tinkl(cil(i.efektas ? 2.4 : 8, 110, 12), mm.vanduo, { x: a.x, y: FG + 855, z: a.z + 5, seselis: false })); }
    sc.reikia(true);
  }
  function isvalyk() { krt++; laik.clear(); lasai.valyk(); }
  const ant = (o, rx = 0, ry = 0, rz = 0) => padek(grupe(o), 0, 0, 0, rx, ry, rz);
  const vz = (a, b, r, m) => atk(v3(...a), v3(...b), r, m);
  const mini = {
    rulete: () => grupe(tinkl(deze(70, 66, 34, 12), M.geltona), tinkl(cil(20, 1, 40), M.juodasPl, { z: 17.4, rx: T2 }), tinkl(deze(90, 0.8, 19, 0.3), M.geltona, { x: 72, y: -28 })),
    planas: () => ant(grupe(tinkl(deze(150, 110, 3, 1), mm.balta), ...[[-40, 20, 60, 4], [-10, -10, 4, 60], [30, -30, 70, 4]].map(([x, y, w, h]) => tinkl(deze(w, h, 2, 0.5), mm.s, { x, y, z: 3 }))), -0.4, 0.2, 0),
    zymeklis: () => ant(grupe(vz([-60, -40, 0], [50, 30, 0], 12, M.juodasPl), vz([50, 30, 0], [72, 44, 0], 6, mm.k)), 0, 0, 0),
    ieskiklis: () => ant(grupe(tinkl(deze(60, 120, 34, 16), M.geltona), tinkl(deze(40, 34, 4, 2), M.juodasPl, { y: 24, z: 18 }), tinkl(cil(6, 6, 16), mm.k, { y: -16, z: 18, rx: T2 })), 0, 0.4, -0.2),
    greztuvas: () => ant(grupe(tinkl(deze(110, 56, 46, 16), M.melyna), tinkl(deze(36, 80, 34, 10), M.juodasPl, { x: -20, y: -60, rz: 0.2 }), vz([55, 0, 0], [130, 0, 0], 5, M.plienas)), 0, 0.3, 0),
    pjuklas: () => ant(grupe(tinkl(deze(150, 44, 3, 1), M.plienas), tinkl(deze(46, 64, 16, 10), M.oranzine, { x: -95 })), 0, 0, 0.5),
    gulsciukas: () => ant(grupe(tinkl(deze(220, 34, 26, 4), M.geltona), tinkl(deze(46, 16, 4, 6), std({ color: '#cfe86a', roughness: 0.2 }), { z: 14 })), 0, 0.2, 0.3),
    siurblys: () => grupe(tinkl(deze(120, 90, 80, 16), M.oranzine), tinkl(cil(34, 14, 32), mm.balta, { y: 66, z: 20, rx: T2 }), vz([-40, 45, 0], [70, 90, 0], 6, M.juodasPl)),
    laikrodis: () => ant(grupe(tinkl(cil(60, 20, 40), M.chromasM, { rx: T2 }), tinkl(new THREE.CircleGeometry(52, 40), mm.balta, { z: 11 }), vz([0, 0, 13], [0, 40, 13], 4, M.juodasPl), vz([0, 0, 13], [28, 0, 13], 4, M.juodasPl)), 0, 0.25, 0),
    servetele: () => ant(tinkl(deze(110, 12, 100, 6), mm.balta), 0.7, 0.3, 0.2), kibiras,
    telefonas: () => ant(grupe(tinkl(deze(80, 150, 12, 10), M.juodasPl), tinkl(deze(68, 126, 2, 1), std({ color: '#8fb4c9', roughness: 0.15 }), { z: 7 })), 0, 0.4, 0),
    valiklis: () => grupe(tinkl(new THREE.TorusGeometry(56, 6, 10, 48), M.plienas), tinkl(new THREE.TorusGeometry(38, 6, 10, 48), M.plienas), tinkl(deze(34, 30, 24, 6), mm.k, { x: 62 })),
    wc: () => ant(wcM(), 0.3, -0.6, 0), trapas: () => ant(trapM(), 0.5, 0.3, 0), praustuvas: () => ant(padek(prausM(), 0, -780, 0), 0.3, 0.4, 0),
    nuotakas: () => ant(grupe(vz([-90, -20, 0], [90, 20, 0], 34, mm.nuot), vz([60, 13, 0], [96, 21, 0], 42, mm.st)), 0, 0.4, 0),
    trisakis: () => ant(grupe(vz([-70, 0, 0], [70, 0, 0], 30, mm.st), vz([0, 0, 0], [-60, 60, 0], 30, mm.st)), 0, 0.3, 0),
    pravala: () => ant(grupe(tinkl(cil(40, 80, 24), mm.st), tinkl(cil(52, 16, 32), M.chromas, { y: 48 }), tinkl(deze(48, 8, 12, 2), M.juodasPl, { y: 60 })), 0.3, 0.3, 0),
    kolektorius: () => ant(grupe(vz([-80, 30, 0], [80, 30, 0], 18, M.zalvaris), vz([-80, -30, 0], [80, -30, 0], 18, M.zalvaris), ...[-50, 0, 50].flatMap((x) => [tinkl(deze(12, 34, 10, 3), mm.k, { x, y: 56, z: 8 }), tinkl(deze(12, 34, 10, 3), mm.s, { x, y: -56, z: 8 })])), 0, 0.3, 0),
    vamzdis: () => ant(grupe(trasa([v3(-90, -50, 0), v3(20, -50, 0), v3(20, 50, 0), v3(100, 50, 0)], 14, mm.balta, 60), trasa([v3(-90, -90, 0), v3(60, -90, 0), v3(60, 10, 0), v3(100, 10, 0)], 14, mm.k, 60)), 0, 0.3, 0),
    gofra: () => ant(grupe(vz([-100, -30, 0], [100, 30, 0], 12, mm.k), ...Array.from({ length: 11 }, (_, i) => tinkl(new THREE.TorusGeometry(24, 6, 8, 24), M.gumaPilka, { x: -75 + i * 15, y: (-75 + i * 15) * 0.3, ry: T2, rz: 0.29 }))), 0, 0.3, 0),
    laikikliai: () => ant(grupe(...[-55, 45].map((x) => grupe(tinkl(new THREE.TorusGeometry(26, 9, 10, 24, Math.PI), M.plastikasPilkas, { x }), tinkl(deze(96, 10, 34, 3), M.plastikasPilkas, { x, y: -4 })))), 0.3, 0.3, 0),
    jungtis: () => ant(grupe(vz([-100, 0, 0], [100, 0, 0], 16, mm.k), vz([-42, 0, 0], [42, 0, 0], 27, M.chromas)), 0, 0.3, 0.3),
    dureles: () => ant(grupe(tinkl(deze(150, 120, 10, 6), mm.balta), tinkl(deze(124, 94, 6, 3), M.plastikasPilkas, { z: 6 }), tinkl(cil(8, 12, 16), M.chromas, { x: 46, z: 14, rx: T2 })), 0, 0.4, 0),
    apdaila: () => ant(grupe(...[[-52, -52], [52, -52], [-52, 52], [52, 52]].map(([x, y]) => tinkl(deze(98, 98, 10, 2), std({ color: '#cfc8ba', roughness: 0.3 }), { x, y }))), -0.6, 0.3, 0),
  };
  return {
    saknis: g, atnaujink, efektas, isvalyk, taskas, miniatiura: (id) => mini[id]?.(),
    rodymas: { saule: [700, 2800, 2600], taikinys: [0, 200, 600], aprep: 2100, min: 200, max: 9000 },
    rentgenas: { pav: 'Peršviesti grindis', f: (v) => { rent = v; skaidrink(); if (pask) atnaujink(pask, { anim: false }); else sc.reikia(true); } },
    zonos: {
      visas: { is: [500, 2900, 4700], i: [0, 350, 550], plotis: 2800, aukstis: 1900 },
      planas: { is: [0, 3300, 3000], i: [-50, 150, 550], plotis: 2700, aukstis: 1900 },
      stovas: { is: [2300, 1150, 1500], i: [1050, 330, 120], plotis: 700, aukstis: 850 },
      vanduo: { is: [-300, 1800, 3300], i: [-200, 680, 100], plotis: 2000, aukstis: 1650 },
    },
  };
}
