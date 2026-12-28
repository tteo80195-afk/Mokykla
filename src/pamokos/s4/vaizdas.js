// S4 vaizdas: mūro siena, potinkinis rėmas, nuotekos, vanduo, apdaila ir puodas. Būsena → 3D.
import { THREE, v3, grupe, padek, tinkl, cil, deze, sriegis, verzleSesiakampe, plokste } from '../../trimate/formos.js';
import { M, std, fiz, dazai, plyteles, etikete } from '../../trimate/medziagos.js';
import { rutulinis } from '../../trimate/detales/vamzdziai.js';
import { kibiras, gulsciukas } from '../../trimate/detales/santechnika.js';
import { Detale, Reiksme, Lasai } from '../../trimate/judesys.js';
import * as D from './detales.js';
import { SK } from './logika.js';

const T2 = Math.PI / 2, FG = SK.grindys * 10;
const VX = -640, SX = 640, SZ = 70; // vandens linija ir stovas
const FY = (s) => (s.kojos ?? 0) * 10; // rėmo žymos aukštis virš juodų grindų
const pakreipta = (s) => ({ z: (s.h - SK.lygisH) * -0.012, x: (s.v - SK.lygisV) * 0.008 });

export function kurti(sc) {
  const g = new THREE.Group(), m = D.mat();
  const plane = (w, h, mt, x, y, z, rx = 0) => tinkl(new THREE.PlaneGeometry(w, h), mt, { x, y, z, rx, seselis: false });
  g.add(plane(4600, 2400, dazai('#d9d5cb', 14, 8), 300, 1200, -2), plane(4600, 2200, dazai('#aaa59c', 14, 7), 300, 0, 1100, -T2));
  // ---- vandens linija: ventilis, čiaupas virš kibiro, atvadas iki rėmo ----
  const pl = fiz({ color: '#eceae4', roughness: 0.4 });
  g.add(D.atk(v3(VX, 0, 40), v3(VX, 690, 40), 13, pl), D.atk(v3(VX, 750, 40), v3(VX, 1160, 40), 13, pl), D.atk(v3(VX, 1160, 40), v3(-450, 1160, 40), 13, pl), tinkl(new THREE.SphereGeometry(15, 20, 14), pl, { x: VX, y: 1160, z: 40 }));
  for (const y of [240, 960]) g.add(tinkl(deze(40, 18, 40, 4), m.cinkas, { x: VX, y, z: 20 }));
  const vent = padek(rutulinis(), VX, 720, 40, 0, 0, T2); g.add(vent);
  const ventR = new Reiksme(sc, (k) => { vent.rankena.rotation.z = -T2 * (1 - k); }, 1);
  // čiaupas: trišakis, korpusas į priekį, snapas žemyn
  g.add(tinkl(verzleSesiakampe(36, 34, 0, true), M.zalvaris, { x: VX, y: 453, z: 40 }), D.atk(v3(VX, 470, 40), v3(VX, 470, 92), 14, M.chromas), D.lankstas([v3(VX, 470, 90), v3(VX, 468, 112), v3(VX, 448, 124), v3(VX, 415, 124)], 9, M.chromas, 24), tinkl(cil(11, 14, 24), M.chromas, { x: VX, y: 408, z: 124 }));
  const cr = grupe(tinkl(cil(6, 20, 20), M.chromas), tinkl(deze(54, 10, 10, 3), M.melyna, { y: 14 })); cr.position.set(VX, 494, 88); g.add(cr);
  const kib = padek(kibiras(), VX, 0, 195); g.add(kib);
  const akle = grupe(tinkl(verzleSesiakampe(34, 20, 0, true), M.zalvaris, { rz: -T2 })); padek(akle, -450, 1160, 40); g.add(akle);
  // ---- stovas su atvado mova ----
  const st = m.ppPilkas; g.add(D.atk(v3(SX, 0, SZ), v3(SX, 1500, SZ), 55, st));
  for (const y of [60, 760, 1470]) g.add(tinkl(cil(62, 44, 40), st, { x: SX, y, z: SZ }));
  for (const y of [520, 1200]) g.add(tinkl(new THREE.TorusGeometry(58, 5, 10, 40), M.chromasM, { x: SX, y, z: SZ, rx: T2 }), tinkl(deze(36, 20, 60, 3), M.chromasM, { x: SX, y, z: 8 }));
  g.add(D.atk(v3(SX - 20, 118, SZ), v3(500, 118, 95), 57, st), tinkl(new THREE.TorusGeometry(60, 9, 12, 48), st, { x: 500, y: 118, z: 95, ry: T2 }), tinkl(new THREE.CircleGeometry(52, 40), M.juoda, { x: 499, y: 118, z: 95, ry: -T2, seselis: false }));

  // keičiamos dalys: perpiešiamos, kai pasikeičia jų būsena
  const dalis = (raktas, statyk, tevas = g) => { let sen = null, obj = null; return (s) => { const r = JSON.stringify(raktas(s)); if (r === sen) return obj; sen = r; if (obj) tevas.remove(obj); obj = statyk(s) || new THREE.Group(); tevas.add(obj); return obj; }; };
  // ---- žymos ant sienos ----
  const zymos = dalis((s) => [s.zyma, s.iesk.s, s.iesk.g, !!s.plokste], (s) => {
    if (s.plokste) return null;
    const o = new THREE.Group(), zm = std({ color: '#1f63b5', roughness: 0.7 }), j = std({ color: '#d5662a', roughness: 0.7 }), zl = std({ color: '#2b8a47', roughness: 0.7 });
    if (s.zyma) {
      const y = s.zyma === 'gatavos' ? FG : 4;
      for (let x = -420; x < 420; x += 40) o.add(tinkl(deze(24, 5, 1.2, 0.4), zm, { x, y, z: 0, seselis: false }));
      for (let yy = y; yy < 1350; yy += 60) o.add(tinkl(deze(4, 34, 1.2, 0.4), zm, { x: 0, y: yy + 17, z: -0.2, seselis: false }));
      const e = etikete(190, 36, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.fillStyle = '#14406f'; c.font = '700 22px sans-serif'; c.textBaseline = 'middle'; c.fillText(s.zyma === 'gatavos' ? 'gatavos grindys' : 'juodos grindys', 8, h / 2 + 1); }, { px: 3 });
      e.position.set(-462, y + 26, 1); o.add(e);
    }
    if (s.iesk.s) {
      for (let y = 320; y < 1700; y += 90) o.add(tinkl(deze(9, 56, 1.2, 0.4), j, { x: 410, y, z: 0, seselis: false }));
      const e = etikete(92, 36, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.fillStyle = '#8a3a0c'; c.font = '700 22px sans-serif'; c.textBaseline = 'middle'; c.textAlign = 'center'; c.fillText('laidas', w / 2, h / 2 + 1); }, { px: 3 });
      e.position.set(470, 1330, 1); o.add(e);
      for (const x of [-300, 300]) o.add(tinkl(new THREE.TorusGeometry(46, 3.5, 8, 40), zl, { x, y: 1180, z: 1, seselis: false }));
    }
    if (s.iesk.g) for (const x of [-235, 235]) o.add(tinkl(new THREE.TorusGeometry(56, 3.5, 8, 40), zl, { x, y: 1.5, z: 118, rx: T2, seselis: false }));
    return o;
  });
  const skyles = dalis((s) => [s.gr.g, s.gr.s], (s) => {
    const o = new THREE.Group();
    if (s.gr.g) for (const x of [-235, 235]) o.add(tinkl(cil(10, 1.4, 24), M.juoda, { x, y: 1, z: 140, seselis: false }), tinkl(new THREE.RingGeometry(10, 24, 24), m.dezes, { x, y: 1.4, z: 140, rx: -T2, seselis: false }));
    if (s.gr.s) for (const x of [-300, 300]) o.add(tinkl(cil(10, 1.4, 24), M.juoda, { x, y: 1080 + FY(s), z: 1, rx: T2, seselis: false }));
    return o;
  });
  // ---- rėmas ----
  const remas = new THREE.Group(); g.add(remas);
  const kunas = grupe(D.remoKunas()); remas.add(kunas);
  const bak = D.bakelis(); kunas.add(bak, D.nuleidimoVamzdis());
  const bv = D.bakelioVentilis(); padek(bv, -66, 1016, 164); kunas.add(bv);
  const bvR = new Reiksme(sc, (k) => { bv.rankena.rotation.z = T2 * (1 - k); }, 0);
  // kojos ir pėdos
  const kojos = [-235, 235].map((x) => { const k = tinkl(cil(15, 1, 24), m.cinkas, { x, z: 62 }); const p = grupe(tinkl(deze(92, 9, 120, 3), m.cinkas, { z: 36 }), tinkl(cil(8, 2, 20), M.juoda, { y: 4.4, z: 78, seselis: false })); p.position.set(x, 4.5, 62); g.add(p); remas.add(k); return { k, p }; });
  const kojuR = new Reiksme(sc, (y) => { remas.position.y = y; for (const q of kojos) { const h = Math.max(30, y + 60); q.k.scale.y = h; q.k.position.y = -y + h / 2; } }, 0);
  const smeig = dalis((s) => [s.smeiges, s.dang, s.tarp, s.puodas], (s) => s.smeiges && grupe(D.smeige(-s.smeiges / 2), D.smeige(s.smeiges / 2), ...(s.dang && !s.tarp && !s.puodas ? [D.dangtelisS(-s.smeiges / 2), D.dangtelisS(s.smeiges / 2)] : [])), kunas);
  const dang = dalis((s) => [s.dang && !s.tarp && !s.puodas && !s.plyteles], (s) => s.dang && !s.tarp && !s.puodas && !s.plyteles && D.dangteliaiV(), kunas);
  const laik = dalis((s) => [s.lock], (s) => D.laikiklisA(s.lock), kunas);
  const varztai = dalis((s) => [s.tv, s.verz, FY(s)], (s) => {
    const o = new THREE.Group(), galva = (v) => { const q = D.galvute(); if (!v) q.position.z = 14; return q; };
    if (s.tv.g) for (const x of [-235, 235]) o.add(padek(grupe(galva(s.verz.g)), x, 11, 140, -T2));
    if (s.tv.s) for (const x of [-300, 300]) o.add(padek(grupe(galva(s.verz.s)), x, 1080 + FY(s), 8));
    if (s.tv.s === 'gipsas') for (const x of [-300, 300]) o.add(tinkl(plokste(150, 190, 12, 4, [{ x: 0, y: 0, r: 22 }], 1), m.gipsas, { x, y: 1080 + FY(s), z: 9 }));
    return o;
  });
  // ---- nuotekos ----
  const sj = (s) => Math.min(230, 220 + FY(s) - 40); // alkūnės ir perėjimo sandūra
  const per = dalis((s) => [s.per, s.tepta, s.nusk, sj(s)], (s) => {
    const o = new THREE.Group();
    // žiedas stovo movoje (kol vamzdis neįstumtas): sausas matinis, pateptas blizga
    if (!s.per) { o.add(tinkl(new THREE.TorusGeometry(57, 7, 12, 48), s.tepta ? m.blizgusTepalas : m.sausaGuma, { x: 486, y: 118, z: 95, ry: T2 })); return o; }
    const ist = s.per.ist ?? 40, galas = 500 + (ist - 70) * 0.9, y0 = sj(s), y1 = { zemyn: 150, gulsciai: 118, aukstyn: 88 }[s.per.kr];
    o.add(D.lankstas([v3(0, y0, 95), v3(6, y0 - 45, 95), v3(45, y1 + 6, 95), v3(120, y1 - (y1 - 118) * 0.14, 95), v3(galas, 118 - (galas < 500 ? (118 - y1) * ((500 - galas) / 440) : 0), 95)], 50, m.ppPilkas, 60, 0.1));
    o.add(tinkl(new THREE.TorusGeometry(52, 8, 12, 48), m.ppPilkas, { x: 0, y: y0, z: 95, rx: T2 }), tinkl(new THREE.TorusGeometry(46, 4, 10, 40), s.tepta ? m.blizgusTepalas : m.sausaGuma, { x: 0, y: y0 + 4, z: 95, rx: T2 }));
    if (ist < 100) o.add(tinkl(new THREE.TorusGeometry(51, 3, 8, 40), M.geltona, { x: galas - (100 - ist) * 0.3 - 12, y: 118, z: 95, ry: T2 }));
    return o;
  });
  const alk = dalis((s) => [s.alk, FY(s)], (s) => {
    if (s.alk === null) return null;
    const y = 220 + FY(s), y0 = sj(s), ak = y0 - 22 + (100 - s.alk) * 0.9;
    const o = grupe(D.lankstas([v3(0, y, 172), v3(0, y, 130), v3(0, y - 14, 104), v3(0, y - 42, 95), v3(0, ak, 95)], 43, m.juodasPE, 48, 0.1), tinkl(new THREE.TorusGeometry(46, 8, 12, 48), m.juodasPE, { x: 0, y, z: 170 }), tinkl(new THREE.CircleGeometry(38, 36), M.juoda, { x: 0, y, z: 175, seselis: false }));
    if (s.alk < 100) o.add(tinkl(new THREE.TorusGeometry(45, 3, 8, 40), M.geltona, { x: 0, y: ak + 14, z: 95, rx: T2 }));
    return o;
  });
  const lieka = dalis((s) => [s.per, s.nusk, s.remas], (s) => {
    if (s.per || !s.remas) return null;
    const o = grupe(D.lankstas([v3(150, 52, 290), v3(153, 52, 365), v3(178, 52, 402), v3(225, 52, 418), v3(330, 52, 420), v3(430, 52, 420)], 50, m.ppPilkas, 60, 0.1), tinkl(new THREE.TorusGeometry(53, 7, 12, 48), m.ppPilkas, { x: 150, y: 52, z: 292 }));
    if (s.nusk) o.add(tinkl(new THREE.CylinderGeometry(42, 50, 16, 40), std({ color: '#c6cbce', roughness: 0.35 }), { x: 438, y: 52, z: 420, rz: -T2 }), tinkl(new THREE.CircleGeometry(40, 36), M.juoda, { x: 446.4, y: 52, z: 420, ry: T2, seselis: false }));
    else { o.add(tinkl(new THREE.CircleGeometry(44, 36), M.juoda, { x: 430.6, y: 52, z: 420, ry: T2, seselis: false }), tinkl(new THREE.TorusGeometry(49.6, 1.4, 6, 40), M.raudona, { x: 430.6, y: 52, z: 420, ry: T2 })); for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2; o.add(tinkl(deze(10, 3, 5, 0.6), m.ppPilkas, { x: 434, y: 52 + Math.sin(a) * 49, z: 420 + Math.cos(a) * 49, rx: a })); } }
    return o;
  });
  // ---- vandens įvadas į bakelį ----
  const vanduoV = dalis((s) => [s.vamzd, FY(s), s.remas], (s) => {
    if (!s.remas) return null;
    const y = 1060 + FY(s), o = grupe(tinkl(cil(15, 26, 24), M.zalvaris, { x: -222, y, z: 96, rz: T2 }));
    if (!s.vamzd) return o;
    o.add(D.lankstas([v3(-452, 1160, 40), v3(-390, 1160, 45), v3(-320, (1160 + y) / 2 + 10, 90), v3(-270, y, 96), v3(-236, y, 96)], 11, pl, 48, 0.2));
    const laisva = s.vamzd === 'ranka';
    o.add(tinkl(verzleSesiakampe(36, 17, 11), M.chromas, { x: laisva ? -262 : -248, y, z: 96, rz: -T2 }));
    if (s.vamzd === 'jega') o.add(D.lankstas([v3(-240, y + 18, 110), v3(-226, y + 8, 114), v3(-232, y - 2, 115), v3(-216, y - 14, 110)], 2.4, M.raudona, 30, 0.1));
    return o;
  });
  const bandJ = dalis((s) => [s.bandJ, FY(s)], (s) => {
    if (!s.bandJ) return null;
    const y = FY(s);
    return grupe(D.lankstas([v3(0, 360 + y, 162), v3(24, 358 + y, 222), v3(92, 330 + y, 252), v3(108, 270 + y, 250), v3(70, 226 + y, 232), v3(8, 220 + y, 200), v3(0, 220 + y, 170)], 24, m.oranzine, 72, 0.3), tinkl(new THREE.TorusGeometry(27, 5, 10, 32), M.chromasM, { y: 360 + y, z: 168 }), tinkl(new THREE.TorusGeometry(40, 5, 10, 32), M.chromasM, { y: 220 + y, z: 180 }));
  });
  // ---- apdaila: plokštės, dėžutė, plytelės, grindys ----
  const skylesF = (s) => (s.plokste === 'maza' ? [{ x: 0, y: 1060, w: 64, h: 40 }] : [{ x: 0, y: 1000, w: 230, h: 150 }]).concat([{ x: -90, y: 320, r: 12 }, { x: 90, y: 320, r: 12 }, { x: 0, y: 360, r: 30 }, { x: 0, y: 220, r: 57 }]);
  const X0 = -340, X1 = 560, WP = X1 - X0, XC = (X0 + X1) / 2;
  // plokštė su angomis: angos rėmo koordinatėmis (nuo žymos), plokštė – nuo gatavų grindų
  const sien = (s, mt, z, d, sk) => { const h = 1360 - FG, yc = FG + h / 2; return tinkl(plokste(WP, h, d, 3, sk.map((q) => ({ ...q, x: q.x - XC, y: q.y + FY(s) - yc })), 0.8), mt, { x: XC, y: yc, z }); };
  const skaidrios = [];
  let rent = false;
  const pil = (mt) => { skaidrios.push(mt); return mt; };
  const gkA = pil(m.gkA.clone()), gkB = pil(m.gkB.clone());
  const pltS = plyteles(600, 600, 300, 300, { spalva: '#e4ded2', siule: '#a9a295', blizgus: 0.3 }); for (const t of [pltS.map, pltS.bumpMap]) t.repeat.set(1 / 600, 1 / 600); pil(pltS);
  const pltG = plyteles(4600, 2200, 300, 300, { spalva: '#b9b2a6', siule: '#8f897d', blizgus: 0.45 });
  const apd = dalis((s) => [s.plokste, s.plyteles, FY(s), s.tarp], (s) => {
    if (!s.plokste) return null;
    const sk = skylesF(s), o = grupe(sien(s, gkA, 150, 12.5, sk), sien(s, gkB, 162.5, 12.5, sk));
    for (const x of [X0 + 6, X1 - 6]) o.add(tinkl(deze(12, 1360 - FG, 150, 2), gkA, { x, y: FG + (1360 - FG) / 2, z: 75 }));
    o.add(tinkl(deze(WP, 14, 176, 2), gkB, { x: XC, y: 1367, z: 87 }));
    for (const x of [X0 + 40, XC, X1 - 40]) for (let y = 220; y < 1340; y += 220) o.add(tinkl(cil(5, 1, 16), M.plastikasPilkas, { x, y, z: 175.4, rx: T2, seselis: false }));
    if (s.plyteles) o.add(sien(s, pltS, 175, 11, sk));
    return o;
  });
  // gatavos grindys: išlyginamasis sluoksnis ir plytelės per visą patalpą
  const grind = dalis((s) => [s.plyteles], (s) => s.plyteles && grupe(tinkl(deze(4600, FG - 10, 2200, 2), dazai('#9d988e', 10, 6), { x: 300, y: (FG - 10) / 2, z: 1100 }), plane(4600, 2200, pltG, 300, FG, 1100, -T2)));
  const dez = dalis((s) => [s.dez, !!s.plokstele, FY(s)], (s) => s.dez && !s.plokstele && padek(D.angosDezute(), 0, 1000 + FY(s), 148));
  // vanduo bakelyje ir jo žyma – matomi pro angą, kol neuždėta plokštelė
  const bakV = dalis((s) => [s.remas, s.plokstele, !!(s.iv && s.vamzd && s.kamp > 0)], (s) => {
    if (!s.remas || s.plokstele) return null;
    const o = grupe(tinkl(deze(150, 4, 1.5, 0.3), M.raudona, { x: -36, y: 975, z: 151, seselis: false }));
    if (s.iv && s.vamzd && s.kamp > 0) o.add(tinkl(new THREE.PlaneGeometry(220, 44), fiz({ color: '#4f9fd1', roughness: 0.05, transparent: true, opacity: 0.85 }), { y: 953, z: 150.6, seselis: false }));
    const e = etikete(78, 18, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.fillStyle = '#a3241a'; c.font = '700 11px sans-serif'; c.textBaseline = 'middle'; c.textAlign = 'center'; c.fillText('vandens žyma', w / 2, h / 2 + 1); }, { px: 3 });
    e.position.set(-69, 955, 152); o.add(e);
    return o;
  }, kunas);
  const atv = dalis((s) => [s.atv, s.puodas, FY(s)], (s) => s.atv && !s.puodas && padek(D.atvamzdziai(s.atv === 'sausos'), 0, FY(s), 0));
  const tarp = dalis((s) => [s.tarp, s.puodas, FY(s)], (s) => s.tarp && padek(D.tarpine(), 0, FY(s), 188));
  const kp = D.puodas(); g.add(kp); const puodoD = dalis((s) => [s.puodas, s.sukta, s.tarp], (s) => s.puodas && grupe(D.puodoVerzles(), ...((s.sukta > SK.verzMax || (!s.tarp && s.sukta > 0)) ? [D.itrukimas()] : [])), kp);
  const plk = D.plokstele(); g.add(plk); const plkD = new Detale(sc, plk, { nuo: [0, 0, 160] });
  // puodas: ant grindų (nugara į žiūrovą) arba pakabintas
  let pRak = null, pNr = 0;
  const deti = (s, anim) => {
    const kab = s.puodas, t = pakreipta(s), p2 = kab ? v3(0, FY(s), 190) : v3(850, (s.plyteles ? FG : 0) - 96, 760), e = new THREE.Euler(0, kab ? 0 : Math.PI - 0.85, kab ? t.z : 0), q2 = new THREE.Quaternion().setFromEuler(e);
    if (!kab && s.plyteles) p2.set(960, -96, 760);
    const rk = JSON.stringify([p2, kab, e.z]); if (rk === pRak) return; const buvo = pRak !== null; pRak = rk; const nr = ++pNr;
    if (!anim || !buvo) { kp.position.copy(p2); kp.quaternion.copy(q2); return; }
    const p1 = kp.position.clone(), q1 = kp.quaternion.clone(); sc.judink(900, (k) => { if (nr !== pNr) return; kp.position.lerpVectors(p1, p2, k); kp.position.y += Math.sin(Math.PI * k) * 160; kp.quaternion.slerpQuaternions(q1, q2, k); });
  };
  // ---- daiktai šalia ----
  const pak = padek(D.pakuote(), 1310, 0, 1060, 0, -0.2, 0); g.add(pak);
  const gl1 = gulsciukas(), gl2 = gulsciukas(), gl3 = gulsciukas(); for (const o of [gl1, gl2, gl3]) g.add(o);
  const gd1 = new Detale(sc, gl1, { nuo: [0, 140, 60] }), gd2 = new Detale(sc, gl2, { nuo: [140, 0, 60] }), gd3 = new Detale(sc, gl3, { nuo: [0, 140, 0] });
  const serv = {}; for (const k of ['J', 'M', 'A', 'P']) { const o = k === 'J' ? grupe(tinkl(cil(20, 34, 20), m.popierius, { rz: T2 }), tinkl(deze(24, 34, 4, 1.5), m.popierius, { y: -26, z: 8, rz: 0.2 })) : tinkl(deze(96, 7, 96, 3), m.popierius); g.add(o); serv[k] = new Detale(sc, o, { nuo: [0, 60, 90] }); }
  // nuotėkiai ir balos
  const lasai = new Lasai(sc, g);
  const bala = new THREE.Mesh(new THREE.CircleGeometry(1, 64), new THREE.MeshPhysicalMaterial({ color: '#7f8f96', roughness: 0.02, transparent: true, opacity: 0.45, clearcoat: 1, depthWrite: false })); bala.rotation.x = -T2; bala.visible = false; g.add(bala);
  const balaR = new Reiksme(sc, (k) => { bala.visible = k > 0.01; bala.scale.set(340 * k, 240 * k, 1); });
  let pask = null, krt = 0;
  const veliau = (f, ms) => { const k = krt; setTimeout(() => { if (k === krt) { f(); sc.reikia(true); } }, ms); };
  const skaidrink = () => { for (const mt of [...skaidrios, bak.plast]) { mt.transparent = rent; mt.opacity = rent ? (mt === bak.plast ? 0.45 : 0.22) : 1; mt.depthWrite = !rent; mt.needsUpdate = true; } };

  function atnaujink(s, { anim = true } = {}) {
    ventR.dek(s.iv ? 1 : 0, { anim, ms: 700 }); bvR.dek(s.kamp / 100, { anim, ms: 700 });
    remas.visible = s.remas; for (const q of kojos) q.p.visible = s.remas; pak.visible = !s.remas;
    pak.position.y = s.plyteles ? FG : 0; kib.position.y = s.plyteles ? FG : 0;
    akle.visible = !s.vamzd;
    kojuR.dek(FY(s), { anim, ms: 700 });
    const t = pakreipta(s), tik = s.remas; kunas.rotation.set(tik ? t.x : 0, 0, tik ? t.z : 0);
    for (const d of [zymos, skyles, varztai, per, alk, lieka, vanduoV, bandJ, apd, grind, dez, bakV, atv, tarp]) d(s);
    smeig(s); dang(s); laik(s); puodoD(s);
    deti(s, anim);
    kp.vanduo.visible = s.puodas;
    plkD.dek(!!s.plokstele, [0, 1000 + FY(s), 192], [0, 0, 0], { anim });
    const atv3 = s.remas && !s.plokste && !s.verz.g && !s.verz.s;
    gd1.dek(atv3 && s.gulsc && s.h !== 0, [0, 1166 + FY(s), 65], [0, 0, t.z], { anim });
    gd2.dek(atv3 && s.gulsc && s.v !== 0, [276, 760 + FY(s), 70], [0, 0, T2 + t.z], { anim });
    gd3.dek(s.puodas && s.gulsc && s.puodL && !s.plokstele, [0, 440 + FY(s), 560], [0, 0, t.z], { anim });
    serv.J.dek(s.band.J && !s.plokste, [-272, 1060 + FY(s), 96], [0, 0, 0], { anim });
    serv.M.dek(s.band.M && !s.plokste, [455, 8, 150], [0, 0.2, 0], { anim });
    serv.A.dek(s.band.A && !s.plokste, [0, 8, 150], [0, -0.2, 0], { anim });
    serv.P.dek(s.puodas && s.galas.sausa, [0, FG + 6, 430], [0, 0.3, 0], { anim });
    pask = structuredClone(s); sc.reikia(true);
  }
  const vietos = (s) => ({ jungtisV: v3(-236, 1052 + FY(s), 112), atvadasT: v3(492, 70, 130), alkuneT: v3(0, sj(s) - 20, 145), poPuodu: v3(0, 215 + FY(s), 205), nuleidVamzdis: v3(0, 355 + FY(s), 185) });
  function efektas(i, s) {
    const V = vietos(s), a = V[i.vieta] || V.nuleidVamzdis;
    if (i.efektas === 'potvynis') { lasai.saltinis('potv', a, 220, { r: 4.2, greitis: [0, -100, 320], sklaida: 600, dugnas: s.plyteles ? FG : 1 }); bala.position.set(a.x, (s.plyteles ? FG : 0) + 1.6, 420); balaR.dek(1, { ms: 2600 }); veliau(() => lasai.saltinis('potv', a, 0), 2600); }
    if (i.efektas === 'lasa') { lasai.saltinis('lasa', a, 9, { r: 3.4, dugnas: s.plyteles ? FG : 1, sklaida: 6 }); bala.position.set(a.x, (s.plyteles ? FG : 0) + 1.6, a.z + 60); balaR.dek(0.35, { ms: 2600 }); veliau(() => lasai.saltinis('lasa', a, 0), 3500); }
    sc.reikia(true);
  }
  function isvalyk() { krt++; balaR.dek(0, { anim: false }); lasai.valyk(); }
  function taskas(t, s) {
    const y = FY(s), V = {
      ventilis: [VX, 720, 90], ciaupas: [VX, 462, 128], deze: [1250, (s.plyteles ? FG : 0) + 150, 1085], skyles: [850, (s.plyteles ? FG : 0) + 222, 762],
      zymaS: [-340, s.zyma === 'juodos' ? 4 : FG, 6], vieta: [0, 620, 100], smeigiuVieta: [0, 320 + y, 210], lygisH: [0, 1135 + y, 90], lygisV: [240, 760 + y, 92], sienaT: [300, 1080 + y, 20], remStum: [-240, 800 + y, 92], siena: [230, 700, 188],
      kojos: [-235, 45, 108], grindysT: [235, 14, 160], galasP: [430, 60, 440], atvadasT: [492, 118, 150], perejimas: [240, 150, 150], alkuneT: [0, Math.max(150, sj(s)), 145], laikiklisA: [-55, 232 + y, 165], nuleidVamzdis: [0, 372 + y, 232],
      anga: [88, 1046 + y, 188], kampinis: [-78, 1028 + y, 190], jungtisV: [-238, 1060 + y, 115], nuleidimas: s.plokstele ? [-44, 1000 + y, 202] : [8, 988 + y, 196], bakelis: [160, 870 + y, 155], plokstele: [-104, 950 + y, 200],
      atvamzdziai: [0, 280 + y, 252], verzles: [190, 310 + y, 272], puodasT: [-70, 418 + y, 660], poPuodu: [70, FG + 6, 430],
    }[t];
    return V ? v3(...V) : null;
  }
  const ant = (o, rx = 0, ry = 0, rz = 0) => padek(grupe(o), 0, 0, 0, rx, ry, rz);
  const mini = {
    instrukcija: () => ant(D.instrukcija(), -0.2, 0.3, -0.08),
    rulete: () => grupe(tinkl(deze(70, 66, 34, 12), M.geltona), tinkl(cil(20, 1, 40), M.juodasPl, { z: 17.4, rx: T2 }), tinkl(deze(90, 0.8, 19, 0.3), M.geltona, { x: 72, y: -28 })),
    ieskiklis: () => ant(D.ieskiklis(), 0, 0.4, -0.2), gulsciukas: () => ant(gulsciukas(), 0, 0, 0.3), greztuvas: () => ant(D.greztuvas(), 0, 0.2, 0.12),
    raktas: () => ant(D.verzliaraktis(), 0, 0.2, -0.75),
    peilis: () => ant(grupe(tinkl(deze(110, 28, 16, 8), M.raudona), tinkl(deze(70, 16, 1.5, 0.3), M.chromasM, { x: 85, y: 4 })), 0, 0, 0.6),
    servetele: () => ant(D.servetele(), -0.5, 0, 0.3), laikrodis: () => ant(D.laikrodis(), 0, 0.25, 0),
    remas: () => { const o = grupe(D.remoKunas(), D.bakelis(), D.nuleidimoVamzdis()); for (const x of [-235, 235]) o.add(tinkl(cil(15, 130, 16), m.cinkas, { x, y: -60, z: 62 })); return ant(o, 0, 0.4, 0); },
    smeiges: () => ant(grupe(padek(grupe(D.smeige(0)), -26, -320, -150), padek(grupe(D.smeige(0)), 26, -320, -150)), 0, T2 - 0.5, 0),
    tvirtinimai: () => ant(D.varztai(), 0, 0, 0.3), tepalas: () => ant(D.tepalas(), 0, 0, 0.2),
    perejimas: () => ant(grupe(D.lankstas([v3(-90, 90, 0), v3(-85, 30, 0), v3(-30, 0, 0), v3(120, -10, 0)], 50, m.ppPilkas, 40, 0.1), tinkl(new THREE.TorusGeometry(52, 9, 10, 40), m.ppPilkas, { x: -90, y: 90, rx: T2 })), 0.3, 0.3, 0),
    alkune: () => ant(grupe(D.lankstas([v3(0, 60, 90), v3(0, 58, 30), v3(0, 25, 0), v3(0, -60, 0)], 43, m.juodasPE, 40, 0.1), tinkl(new THREE.TorusGeometry(46, 8, 12, 48), m.juodasPE, { y: 60, z: 88 })), 0, 1.0, 0),
    vamzdis: () => ant(grupe(D.lankstas([v3(-120, -40, 0), v3(-40, -40, 0), v3(20, 20, 0), v3(100, 30, 0)], 13, std({ color: '#f4f3ee', roughness: 0.4 }), 40), tinkl(verzleSesiakampe(36, 20, 11), M.chromas, { x: 110, y: 30, rz: -T2 })), 0, 0.3, 0.3),
    bandymoJ: () => ant(grupe(D.lankstas([v3(-90, 60, 0), v3(-20, 70, 0), v3(20, 0, 0), v3(-10, -70, 0), v3(-90, -70, 0)], 28, m.oranzine, 48), tinkl(new THREE.TorusGeometry(30, 6, 10, 32), M.chromasM, { x: -90, y: 60, ry: T2 })), 0, 0.3, 0),
    dangteliai: () => ant(grupe(padek(grupe(D.dangtelisS(0)), -28, -320, -216), padek(grupe(D.dangtelisS(0)), 28, -320, -216)), 0.2, 0.7, 0),
    dezute: () => ant(D.angosDezute(), 0, 0.6, 0),
    plokste: () => ant(grupe(tinkl(plokste(220, 260, 12, 3, [{ x: 0, y: 50, w: 100, h: 70 }], 0.8), m.gkA), tinkl(plokste(220, 260, 12, 3, [{ x: 0, y: 50, w: 100, h: 70 }], 0.8), m.gkB, { x: 22, y: -22, z: 26 })), 0, 0.4, 0),
    plyteles: () => ant(grupe(...[[-52, -52], [52, -52], [-52, 52], [52, 52]].map(([x, y], i) => tinkl(deze(98, 98, 10, 2), std({ color: i % 3 ? '#e4ded2' : '#d6cfc1', roughness: 0.25 }), { x, y }))), 0, 0.4, 0),
    tarpine: () => ant(padek(grupe(D.tarpine()), 0, -280, 0), 0, 0.4, 0),
    puodas: () => { const q = D.puodas(); q.vanduo.visible = false; return ant(padek(grupe(q), 0, -250, -270), 0.35, -0.8, 0); },
    plokstele: () => ant(D.plokstele(), 0, 0.4, 0),
    kibiras,
  };
  return {
    saknis: g, atnaujink, efektas, isvalyk, taskas, miniatiura: (id) => mini[id]?.(),
    rodymas: { saule: [900, 2600, 2500], taikinys: [200, 600, 100], aprep: 1900, min: 60 },
    rentgenas: { pav: 'Peršviesti sieną', f: (v) => { rent = v; skaidrink(); if (pask) atnaujink(pask, { anim: false }); else sc.reikia(true); } },
    zonos: {
      visas: { is: [650, 1500, 3900], i: [330, 560, 200], plotis: 2350, aukstis: 1650 },
      vanduo: { is: [VX + 450, 1000, 1500], i: [VX + 30, 570, 60], plotis: 520, aukstis: 850 },
      paruosimas: { is: [1150, 1300, 2800], i: [1070, 150, 850], plotis: 930, aukstis: 640 },
      remas: { is: [300, 1050, 2700], i: [0, 640, 100], plotis: 820, aukstis: 1380 },
      apacia: { is: [120, 900, 1500], i: [120, 170, 150], plotis: 900, aukstis: 560 },
      bakelis: { is: [160, 1380, 1200], i: [-60, 1070, 130], plotis: 530, aukstis: 420 },
      wc: { is: [1000, 1150, 1600], i: [0, 300, 370], plotis: 800, aukstis: 680 },
    },
  };
}
