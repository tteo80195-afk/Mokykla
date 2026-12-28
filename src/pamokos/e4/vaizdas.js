// E4 vaizdas: virtuvės siena su uždarytu buto skydeliu, grupių planas ir mokomasis stendas.
import { THREE, v3, grupe, padek, tinkl, cil, deze, lenktas, sukinys, vamzdis } from '../../trimate/formos.js';
import { M, dazai, mediena, plyteles, etikete, std } from '../../trimate/medziagos.js';
import * as D from '../../trimate/detales/elektra.js';
import * as B from '../../trimate/detales/buitis.js';
import { Detale, Reiksme } from '../../trimate/judesys.js';
import { GR, NUOT, AUT, GALIA, DUJOS, gyva } from './logika.js';

const T2 = Math.PI / 2, HN = v3(-560, 1560, 0), HZ = 58, PL = v3(560, 1500, 0), R = v3(1190, 1590, 0), LEN = 18, OZ = LEN + 62, DX = HN.x - 125 - DUJOS;
const VX = { iv: -80.1, rele: -44.5, a: [-17.8, 17.8, 53.4, 89] };
const uzr = (w, h, t, o = {}) => etikete(w, h, (x) => { x.fillStyle = o.spalva || '#26292b'; x.font = `600 ${o.d || 15}px Arial`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, w / 2, h / 2); }, { px: o.px || 5 });

export function kurti(sc) {
  const g = new THREE.Group(), pl = std({ color: '#f0f0ec', roughness: 0.4 });
  g.add(tinkl(new THREE.PlaneGeometry(4600, 2700), dazai('#d3d6cf', 9, 6), { x: 100, y: 1350, seselis: false }), tinkl(new THREE.PlaneGeometry(4600, 2600), plyteles(4600, 2600, 600, 600, { spalva: '#a9a49b', siule: '#8f8b83', blizgus: 0.45 }), { x: 100, z: 1300, rx: -T2, seselis: false }));
  // dujų vamzdis
  const duj = std({ color: '#d9b21c', roughness: 0.4 }); g.add(tinkl(cil(11, 2700, 28), duj, { x: DX, y: 1350, z: 34 })); for (const y of [500, 1300, 2100]) g.add(tinkl(deze(34, 14, 48, 3), M.plienas, { x: DX, y, z: 20 }));
  g.add(padek(uzr(70, 22, 'DUJOS', { d: 17 }), DX, 1680, 45.6));

  // --- buto skydelis (virštinkinis, gaubtas uždarytas)
  const H = new THREE.Group(); H.position.set(HN.x, HN.y, 0); g.add(H);
  for (const [x, y, w, h] of [[-122, 0, 6, 236], [122, 0, 6, 236], [0, 117, 250, 6], [0, -117, 250, 6]]) H.add(tinkl(deze(w, h, HZ, 2), pl, { x, y, z: HZ / 2 }));
  const hIv = D.jungtuvas(), hR = D.rele(), hA = ['B10', 'B16', 'B16', 'B16'].map((k) => D.automatas({ srove: k })), eile = [{ id: 'iv', o: hIv, w: 35.6, uzr: [] }, { id: 'rele', o: hR, w: 35.6, uzr: [] }];
  hA.forEach((o, i) => { eile.push({ id: 'a' + i, o, w: 17.8, uzr: [] }); if (i < 3) eile.push({ id: 'n' + i, o: D.akle(), w: 17.8, uzr: [] }); }); H.add(padek(D.skydelis(eile), 0, 0, HZ));
  const pIv = new Reiksme(sc, (k) => hIv.padetis(k), 1), pR = new Reiksme(sc, (k) => hR.padetis(k), 1), pA = hA.map((o) => new Reiksme(sc, (k) => o.padetis(k), 1));
  hA.forEach((o, i) => H.add(padek(uzr(16, 10, String(i + 1), { d: 9, px: 14 }), VX.a[i], 43, HZ + 9.3)));
  // perpiešiama plokštelė
  const keist = (tev, vt, w, h, f, px = 4) => { let m = null, r = null; return (d) => { const q = JSON.stringify(d); if (q === r) return; r = q; if (m) { tev.remove(m); m.material.map?.dispose(); m.material.dispose(); m.geometry.dispose(); } m = etikete(w, h, (x) => f(x, d), { px }); m.position.copy(vt); tev.add(m); }; };
  const zym = VX.a.map((x, i) => keist(H, v3(x, -27, HZ + 9.4), 34, 19, (c, t) => { c.fillStyle = t ? '#fffdf4' : '#f7efcf'; c.fillRect(0, 0, 34, 19); c.strokeStyle = t ? '#8c8f91' : '#b3882a'; c.lineWidth = 0.6; if (!t) c.setLineDash([2, 1.4]); c.strokeRect(0.6, 0.6, 32.8, 17.8); c.fillStyle = '#17191a'; c.textAlign = 'center'; c.textBaseline = 'middle'; const z = t ? t.split(' ') : ['?']; c.font = `600 ${t ? 5.2 : 10}px Arial`; z.forEach((q, j) => c.fillText(q, 17, 9.8 + (j - (z.length - 1) / 2) * 6.6)); }, 14));
  const datL = keist(H, v3(-62, -74, HZ + 9.4), 92, 26, (c, d) => { c.fillStyle = '#fffdf4'; c.fillRect(0, 0, 92, 26); c.strokeStyle = '#8c8f91'; c.lineWidth = 0.6; c.strokeRect(0.6, 0.6, 90.8, 24.8); c.fillStyle = '#17191a'; c.font = '600 6px Arial'; c.fillText('Relė bandyta (mygtukas T):', 5, 9); c.font = 'italic 600 9px Arial'; c.fillStyle = '#0c4f9a'; c.fillText(d ? 'šiandien' : '', 22, 21); if (!d) { c.strokeStyle = '#8c8f91'; c.beginPath(); c.moveTo(14, 21); c.lineTo(78, 21); c.stroke(); } }, 10);
  H.add(padek(etikete(92, 26, (c) => { c.fillStyle = '#f2c21a'; c.beginPath(); c.moveTo(13, 3); c.lineTo(24, 23); c.lineTo(2, 23); c.closePath(); c.fill(); c.strokeStyle = '#17191a'; c.lineWidth = 1.4; c.stroke(); c.fillStyle = '#17191a'; c.beginPath(); c.moveTo(14, 8); c.lineTo(10, 16); c.lineTo(13, 16); c.lineTo(12, 21); c.lineTo(16.4, 13.6); c.lineTo(13.4, 13.6); c.closePath(); c.fill(); c.font = '600 6.4px Arial'; c.fillText('Gaubtą atidaro', 30, 11); c.fillText('tik elektrikas', 30, 20); }, { px: 10 }), 50, -74, HZ + 9.4));
  g.add(tinkl(deze(120, 150, 2, 1), std({ color: '#fbfaf5', roughness: 0.9 }), { x: HN.x + 210, y: HN.y + 10, z: 2 }), padek(etikete(116, 146, (c) => { c.fillStyle = '#17191a'; c.font = '700 11px Arial'; c.fillText('Svarbūs numeriai', 8, 20); c.font = '600 9.4px Arial'; ['Elektrikas', 'Tinklų operatorius', 'Namo prižiūrėtojas'].forEach((t, i) => { c.fillText(t, 8, 44 + i * 26); c.strokeStyle = '#a9adad'; c.beginPath(); c.moveTo(8, 52 + i * 26); c.lineTo(108, 52 + i * 26); c.stroke(); }); c.fillStyle = '#b3241c'; c.font = '700 12px Arial'; c.fillText('Dūmai, ugnis – 112', 8, 130); }, { px: 8 }), HN.x + 210, HN.y + 10, 3.4), tinkl(cil(4, 5, 20), M.raudona, { x: HN.x + 210, y: HN.y + 78, z: 5, rx: T2 }));

  // --- virtuvė: spintelės, orkaitė, prietaisai
  const KX = -140, fas = std({ color: '#e9ebe6', roughness: 0.45 }), ST = 900; g.add(tinkl(deze(1260, 38, 610, 4), mediena(2, 1), { x: KX, y: ST - 19, z: 305 }), tinkl(deze(1236, 100, 520, 2), M.juodasPl, { x: KX, y: 50, z: 262 }), tinkl(deze(1236, 760, 560, 2), std({ color: '#c9ccc6', roughness: 0.6 }), { x: KX, y: 480, z: 282 }));
  for (const x of [-466, 466]) g.add(tinkl(deze(296, 750, 18, 3), fas, { x: KX + x, y: 480, z: 572 }), tinkl(cil(5, 150, 20), M.chromasM, { x: KX + x - Math.sign(x) * 116, y: 740, z: 606 }));
  const ork = padek(B.orkaite(), KX, 182, 560); g.add(ork, tinkl(deze(594, 64, 18, 3), fas, { x: KX, y: 140, z: 572 }));
  const LY = 1130; g.add(padek(uzr(230, 34, 'Virtuvės lizdas', { d: 24 }), KX - 90, LY + 158, 1), padek(uzr(230, 34, 'Kambario lizdas', { d: 24 }), KX + 250, LY + 158, 1)); const vir = padek(B.virdulys(), KX - 90, ST, 260), sil = padek(B.sildytuvas(), KX + 380, ST, 260); g.add(vir, sil, padek(D.lizdas({ sekli: true }), KX - 90, LY + 90, 0), padek(D.lizdas({ sekli: true }), KX + 250, LY + 90, 0));
  const laid = (t) => tinkl(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(t), 70, 4, 12), M.juodasPl);
  g.add(padek(B.kistukas(), KX - 90, LY + 90, 0), laid([v3(KX - 90, LY + 60, 30), v3(KX - 88, LY - 60, 34), v3(KX - 70, ST + 60, 60), v3(KX - 30, ST + 7, 120), v3(KX - 60, ST + 12, 200)]));
  const sKi = grupe(padek(B.kistukas(), KX + 250, LY + 90, 0), laid([v3(KX + 250, LY + 60, 30), v3(KX + 252, LY - 60, 34), v3(KX + 280, ST + 50, 60), v3(KX + 320, ST + 7, 130), v3(KX + 360, ST + 20, 214)])), sGu = grupe(padek(B.kistukas(), KX + 190, ST + 20, 420, 0, Math.PI, 0), laid([v3(KX + 190, ST + 6, 390), v3(KX + 194, ST + 5, 310), v3(KX + 270, ST + 5, 190), v3(KX + 360, ST + 20, 214)])); g.add(sKi, sGu);
  const LM = v3(KX + 60, 1820, 0), lem = D.sviestuvas(), gau = D.gaubtas(); g.add(padek(grupe(lem, gau), LM.x, LM.y, 0));
  const zied = std({ color: '#2b3b46', roughness: 0.3, emissive: '#3aa0ff', emissiveIntensity: 0 }), kais = std({ color: '#2a1410', roughness: 0.6, emissive: '#ff5a1f', emissiveIntensity: 0 });
  vir.add(tinkl(cil(79.5, 5, 72), zied, { y: 22.5, seselis: false })); sil.add(tinkl(deze(188, 114, 1.5, 6), kais, { y: 206, z: 49, seselis: false }));
  const sviesa = [new Reiksme(sc, (k) => { gau.med.emissiveIntensity = 0.9 * k; lem.lemp.emissiveIntensity = k; }, 1), new Reiksme(sc, (k) => { zied.emissiveIntensity = 1.6 * k; }, 1), new Reiksme(sc, (k) => { ork.stiklas.emissiveIntensity = 0.55 * k; }, 1), new Reiksme(sc, (k) => { kais.emissiveIntensity = 1.3 * k; }, 1)];
  // kabeliai sienoje (mygtukas „Kabeliai sienoje“)
  const kab = new THREE.Group(); kab.visible = false; g.add(kab); const lin = (...t) => kab.add(D.kabelis(t.map((p) => v3(...p, 6)), 5));
  lin([HN.x + VX.a[0], HN.y + 110], [HN.x + VX.a[0], LM.y], [LM.x - 150, LM.y]); lin([HN.x + VX.a[1], HN.y - 120], [HN.x + VX.a[1], 1330], [KX - 90, 1330], [KX - 90, LY + 130]); lin([HN.x + VX.a[2], HN.y - 120], [HN.x + VX.a[2], 1360], [KX + 80, 1360], [KX + 80, 910]); lin([HN.x + VX.a[3], HN.y - 120], [HN.x + VX.a[3], 1390], [KX + 250, 1390], [KX + 250, LY + 130]);
  // ruletės juosta tarp dujų vamzdžio ir skydelio
  const rul = new Detale(sc, grupe(tinkl(deze(DUJOS - 11, 34, 0.8, 0.3), std({ color: '#d9dcd8', roughness: 0.5 })), padek(uzr(150, 32, `${DUJOS} mm`, { d: 27, px: 6 }), 0, 0, 0.7), tinkl(deze(60, 58, 30, 10), M.geltona, { x: DUJOS / 2 - 40, y: 16, z: 2 })), { nuo: [0, 0, 200] }); g.add(rul.o);

  // --- planas
  g.add(tinkl(deze(430, 540, 3, 1), std({ color: '#fbfaf5', roughness: 0.9 }), { x: PL.x, y: PL.y, z: 3 }), tinkl(deze(120, 30, 16, 5), M.chromasM, { x: PL.x, y: PL.y + 268, z: 8 }));
  const EY = [150, 240, 330, 420], planas = keist(g, v3(PL.x, PL.y, 4.8), 430, 540, (x, p) => {
    x.fillStyle = '#17191a'; x.font = '700 25px Arial'; x.fillText('Buto grupių planas', 24, 62); x.font = '500 14px Arial'; x.fillText('relės', 62, 100); x.fillText('automatai', 142, 100); x.fillText('įprastas nuotėkis', 262, 100);
    const rasalas = '#0c4f9a', d = (y, h) => { x.strokeStyle = rasalas; x.lineWidth = 3; x.strokeRect(58, y, 48, h); x.fillStyle = rasalas; x.font = '700 13px Arial'; x.textAlign = 'center'; x.fillText('30', 82, y + h / 2 - 2); x.fillText('mA', 82, y + h / 2 + 13); x.textAlign = 'left'; };
    if (p.rel === 'viena') d(EY[0] - 26, EY[3] - EY[0] + 52); else if (p.rel === 'dvi') { d(EY[0] - 26, 142); d(EY[2] - 26, 142); } else { x.strokeStyle = '#8c8f91'; x.lineWidth = 2; x.setLineDash([7, 5]); x.strokeRect(58, EY[0] - 26, 48, EY[3] - EY[0] + 52); x.setLineDash([]); x.fillStyle = '#17191a'; x.font = '700 28px Arial'; x.fillText('?', 74, 296); }
    GR.forEach((n, i) => {
      const y = EY[i], k = i === 0 ? p.lemp : i === 2 ? p.ork : 'atskirai', savo = k === 'atskirai'; x.lineWidth = 3;
      x.strokeStyle = savo ? (i % 2 ? '#26292b' : rasalas) : '#8c8f91'; x.fillStyle = x.strokeStyle;
      if (k !== 'kartu') { x.setLineDash(savo ? [] : [7, 5]); x.beginPath(); x.moveTo(106, y); x.lineTo(150, y); x.moveTo(196, y); x.lineTo(240, y); x.stroke(); x.strokeRect(150, y - 17, 46, 34); x.setLineDash([]); x.font = '700 16px Arial'; x.textAlign = 'center'; x.fillText(savo ? (i ? 'B16' : 'B10') : '?', 173, y + 6); x.textAlign = 'left'; }
      else { x.strokeStyle = rasalas; x.beginPath(); x.moveTo(240, y); x.lineTo(218, y); x.lineTo(218, EY[1]); x.stroke(); }
      x.fillStyle = '#17191a'; x.font = '600 18px Arial'; x.fillText(n, 248, y - 2); x.font = '500 15px Arial'; x.fillStyle = '#3d4447'; x.fillText(`${NUOT[i]} mA${i === 1 ? ` · ${GALIA.virdulys} W` : i === 2 ? ` · ${GALIA.orkaite} W` : i === 3 ? ` · ${GALIA.sildytuvas} W` : ''}`, 248, y + 18);
    });
    x.fillStyle = '#3d4447'; x.font = '500 14px Arial'; x.fillText('Planą įgyvendina atestuotas elektrikas.', 24, 512);
  });

  // --- stendas
  const S = new THREE.Group(); S.position.copy(R); g.add(S); const el = (o) => { S.add(o); return o; };
  el(tinkl(deze(500, 620, LEN, 5), mediena(1.2, 1.4, [226, 206, 172]), { y: -170, z: LEN / 2 })); for (const x of [-238, 238]) for (const y of [128, -468]) S.add(padek(D.varztas(6), x, y, LEN));
  S.add(padek(uzr(300, 24, 'Mokomasis stendas', { d: 18 }), 0, 116, LEN + 0.6), tinkl(deze(400, 35, 7, 1), M.chromasM, { x: -20, z: LEN + 10 }), tinkl(deze(400, 27, 1, 0.3), std({ color: '#8e9396', metalness: 0.9, roughness: 0.4 }), { x: -20, z: LEN + 13.8 }));
  const X = { jun: -150, rele: -70, a1: 25, a2: 85 }, W = { jun: 38, rele: 38, a1: 20, a2: 20 };
  for (const k of Object.keys(X)) for (const [a, b, c, d] of [[-W[k] / 2, 0, 1.4, 92], [W[k] / 2, 0, 1.4, 92], [0, 46, W[k], 1.4], [0, -46, W[k], 1.4]]) S.add(tinkl(new THREE.BoxGeometry(c, d, 0.5), M.plastikasPilkas, { x: X[k] + a, y: b, z: LEN + 0.5, seselis: false }));
  // aparatai: varžtai viršuje ir apačioje, dažų žymė ant priveržtų
  const zalia = std({ color: '#1f9a4a', roughness: 0.5 }), zenk = { apar: [], aut: [], syn: [] };
  const gnyb = (o, xs, k, raid) => { for (const x of xs) for (const y of [32, -32]) { o.add(padek(D.varztas(3.8), x, y, 0.2)); const m = tinkl(deze(7.4, 1.5, 0.6, 0.2), zalia, { x: x + 2.2, y: y - 1.6, z: 2.2, rz: -0.6, seselis: false }); o.add(m); zenk[k].push(m); o.add(tinkl(cil(3.2, 0.4, 20), M.juoda, { x, y: Math.sign(y) * 42.1, z: -12, seselis: false })); } raid?.forEach((r, i) => { for (const y of [38, -38]) o.add(padek(uzr(7, 7, r, { d: 5.4, px: 20 }), Math.sign(xs[i]) * 15.4, y, 0.3)); }); return o; };
  const mj = gnyb(D.jungtuvas(), [-9, 9], 'apar', ['L', 'N']), mr = gnyb(D.rele(), [-9, 9], 'apar', ['L', 'N']), dJ = new Detale(sc, mj, { nuo: [0, 0, 170] }), dR = new Detale(sc, mr, { nuo: [0, 0, 170] }); S.add(mj, mr); const sR = new Reiksme(sc, (k) => mr.padetis(k), 1);
  const dA = {}, sA = {}; for (const a of ['a1', 'a2']) for (const k of Object.keys(AUT)) { const o = gnyb(D.automatas({ srove: k }), [0], 'aut'); dA[a + k] = new Detale(sc, o, { nuo: [0, 0, 170] }); sA[a + k] = new Reiksme(sc, (q) => o.padetis(q), 1); S.add(o); }
  // šynos
  const BY = -132, BX = { N0: -168, N1: -80, PE: 8 }, SY = {}; for (const [k, sp, t] of [['N0', '#2f74b5', 'N prieš relę'], ['N1', '#2f74b5', 'N po relės'], ['PE', '#3c9a4c', 'PE']]) { const o = SY[k] = padek(D.syna(5, sp), BX[k], BY, LEN); S.add(o, padek(uzr(76, 13, t, { d: 9.6, px: 8 }), BX[k] + 13, BY + 20, LEN + 0.6)); if (k !== 'N0') for (let i = 0; i < 3; i++) { const p = o.gn(i), m = tinkl(deze(7.4, 1.5, 0.6, 0.2), zalia, { x: p.x + 2.2, y: -1.6, z: 28.4, rz: -0.6, seselis: false }); o.add(m); zenk.syn.push(m); } }
  const gn = (k, i, y) => v3(BX[k], BY, LEN).add(SY[k].gn(i)).add(v3(0, y, 0));
  // laidai: šynos gnybtas 0 – maitinimui, 1 ir 2 – grupėms, 3 ir 4 – ne savo vietoje atsidūrusioms gysloms
  const laidas = (sp) => { const q = new D.Gysla(sp, { r: 2.1, rv: 1.05 }); S.add(q.g); return q; }, Zz = OZ - 12, ap = (k, dx, y) => v3(X[k] + dx, y, Zz);
  const lL1 = laidas('L'), lL2 = laidas('L'), lL3 = laidas('L'), lN = laidas('N'), lN1 = laidas('N'), lN0 = laidas('N');
  lL1.dek([ap('jun', -9, -39), ap('jun', -9, -58), v3(-140, -68, 74), v3(-108, -66, 60), v3(-103, -48, 48), v3(-103, 30, 48), v3(-100, 54, 60), v3(-84, 58, Zz), ap('rele', -9, 50), ap('rele', -9, 39)], 5);
  lN.dek([ap('jun', 9, -39), ap('jun', 9, -48), v3(-130, -55, 62), v3(-119, -46, 48), v3(-118, 30, 48), v3(-116, 64, 56), v3(-96, 74, 64), v3(-66, 70, Zz), ap('rele', 9, 54), ap('rele', 9, 39)], 5);
  lL2.dek([ap('rele', -9, -39), ap('rele', -9, -56), v3(-70, -68, 84), v3(-38, -66, 74), v3(-28, -48, 48), v3(-28, 30, 48), v3(-22, 58, 56), v3(6, 64, Zz), v3(24, 58, Zz), ap('a1', 0, 39)], 5);
  lL3.dek([ap('a1', 2, 40), ap('a1', 3, 56), v3(40, 68, Zz), v3(70, 68, Zz), ap('a2', -1, 56), ap('a2', 0, 39)], 5);
  lN1.dek([ap('rele', 9, -39), ap('rele', 9, -60), v3(-72, -84, 58), v3(BX.N1 - 24, -102, 46), gn('N1', 0, 22), gn('N1', 0, 7)], 5);
  // maitinimo kabelis nuo kištuko: viela aukštyn kairiuoju kraštu, PE – tiesiai į savo šyną
  const KP = v3(150, -364, LEN), apv = M.juodasPl; el(padek(D.lizdas({ sekli: true }), KP.x, KP.y, LEN)); const mL = laidas('L'), mN = laidas('N'), mPE = laidas('PE');
  mL.dek([v3(-232, -224, 26), v3(-233, -150, 26), v3(-232, 40, 30), v3(-222, 70, 50), v3(-180, 74, Zz), ap('jun', -9, 56), ap('jun', -9, 39)], 5); mN.dek([v3(-226, -224, 26), v3(-226, -150, 26), v3(-225, 40, 34), v3(-210, 84, 50), v3(-160, 88, Zz), ap('jun', 9, 60), ap('jun', 9, 39)], 5); mPE.dek([v3(-220, -224, 26), v3(-212, -206, 26), v3(-150, -196, 26), v3(-40, -192, 28), v3(BX.PE - 28, -176, 34), gn('PE', 0, -24), gn('PE', 0, -7)], 5);
  const kL = laidas('L'), kN = laidas('N'); kL.dek([v3(-232, -224, 26), v3(-234, -205, 28), v3(-238, -186, 34)], 8); kN.dek([v3(-226, -224, 26), v3(-226, -200, 30), v3(-227, -176, 38)], 8);
  lN0.dek([ap('jun', 9, -40), v3(-146, -62, 62), v3(-170, -92, 48), gn('N0', 0, 24), gn('N0', 0, 7)], 5);
  const toli = [v3(-60, -412, 26), v3(-190, -412, 26), v3(-226, -390, 26), v3(-226, -300, 26), v3(-226, -218, 26)]; S.add(tinkl(vamzdis(toli, 5, { seg: 90 }), apv));
  const kiIn = el(grupe(padek(B.kistukas(), KP.x, KP.y, LEN), tinkl(vamzdis([v3(KP.x, KP.y - 34, LEN + 30), v3(KP.x - 8, KP.y - 54, LEN + 28), v3(80, -424, 28), v3(-60, -412, 26)], 5, { seg: 60 }), apv)));
  el(tinkl(deze(150, 12, 90, 3), mediena(1, 1), { x: 140, y: -466, z: LEN + 45 })); const kiOut = el(grupe(padek(B.kistukas(), 146, -441, LEN + 66, 0, Math.PI + 0.35, T2), tinkl(vamzdis([v3(108, -441, LEN + 48), v3(78, -443, LEN + 46), v3(20, -424, 30), v3(-60, -412, 26)], 5, { seg: 60 }), apv)));
  S.add(padek(uzr(130, 14, 'Stendo kištukas', { d: 11.5, px: 8 }), KP.x, KP.y + 50, LEN + 0.6));
  // grupių kabeliai
  const GX = [92, 142], GY = -216, gys = [], KN = ['L', 'N', 'PE'];
  GX.forEach((x, i) => { S.add(tinkl(cil(i ? 6.4 : 5.6, 62, 28), M.apvalkalas, { x, y: GY - 26, z: LEN + 14 }), tinkl(deze(26, 9, 22, 2), M.plastikasPilkas, { x, y: GY - 36, z: LEN + 11 }), padek(uzr(56, 11, i ? 'Lizdai' : 'Šviesa', { d: 9.5, px: 9 }), x, GY - 62, LEN + 0.6), padek(uzr(56, 10, i ? '2,5 mm²' : '1,5 mm²', { d: 8, px: 9 }), x, GY - 73, LEN + 0.6)); gys.push(Object.fromEntries(KN.map((k) => { const q = new D.Gysla(k, { r: i ? 2.1 : 1.8, rv: i ? 1.05 : 0.85 }); S.add(q.g); return [k, q]; }))); });
  const kelG = (i, k, kur) => {
    const x = GX[i], z = LEN + 14, pr = [v3(x + (KN.indexOf(k) - 1) * 3.4, GY + 2, z)];
    if (!kur) return [...pr, v3(x + (KN.indexOf(k) - 1) * 9, GY + 20, z + 6), v3(x + (KN.indexOf(k) - 1) * 14, GY + 38, z + 14)];
    if (k === 'L') return i ? [...pr, v3(x - 6, -170, 44), v3(112, -120, 58), v3(90, -74, Zz), ap('a2', 0, -52), ap('a2', 0, -39)] : [...pr, v3(x - 6, -180, 44), v3(62, -120, 58), v3(30, -74, Zz), ap('a1', 0, -52), ap('a1', 0, -39)];
    const savo = (k === 'N' && kur !== 'PE') || kur === k, nr = savo ? 1 + i : 3 + i, e = gn(kur, nr, 0), l = GY + 14 + 6 * (k === 'N' ? 1 : 0) + 3 * i;
    return [...pr, v3(x - 16, l, z + 8 + 6 * i), v3(Math.min(x - 24, e.x + 24), l + 3, z + 8 + 6 * i), v3(e.x + 5, l + 16, z + 12), v3(e.x, BY - 26, e.z), v3(e.x, BY - 7, e.z)];
  };
  // bandymo dėžutė
  const BD = v3(-75, -322, LEN), PB = { bApkr: -145, bPerk: -75, bNuot: -5 }; el(tinkl(deze(250, 138, 26, 6), std({ color: '#39464c', roughness: 0.5 }), { x: BD.x, y: BD.y, z: LEN + 13 }));
  const mygt = {}; for (const [k, t, sp] of [['bApkr', 'Apkrova', '#2f8f57'], ['bPerk', 'Perkrova', '#c97a1c'], ['bNuot', 'Nuotėkis', '#b3342b']]) { const m = mygt[k] = tinkl(lenktas([[15, 0], [15, 10, 3], [0, 11]], 48), std({ color: sp, roughness: 0.4 }), { x: PB[k], y: BD.y - 18, z: LEN + 26, rx: T2 }); S.add(m, tinkl(sukinys([[15, 0], [20, 0], [20, 5], [15, 5]], 48), M.chromasM, { x: PB[k], y: BD.y - 18, z: LEN + 26, rx: T2 }), padek(uzr(70, 14, t, { d: 12, spalva: '#fff', px: 8 }), PB[k], BD.y - 50, LEN + 26.5)); }
  const ekr = keist(S, v3(BD.x, BD.y + 38, LEN + 26.6), 200, 36, (x, t) => { x.fillStyle = '#c6d2c4'; x.fillRect(0, 0, 200, 36); x.fillStyle = '#17191a'; x.font = '700 20px monospace'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, 100, 19); }, 6);
  // multimetras su laidais prie N1 arba PE šynos
  const mm = D.multimetras(); mm.rodyk('0.0', 'Ω'); const mmG = grupe(padek(mm, 190, -70, LEN + 18), ...['N1', 'PE'].flatMap((k, i) => { const e = gn(k, 2, 0).add(v3(0, 0, 10)); return [tinkl(vamzdis([v3(172 + 36 * i, -122, LEN + 36), v3(160, -160, 70), v3((e.x + 150) / 2, BY - 34, 96), v3(e.x + 10, BY - 14, e.z + 40), v3(e.x + 3, BY - 4, e.z + 22)], 2.2, { seg: 60 }), i ? M.raudona : M.juoda), tinkl(cil(3.4, 30, 20, 2), i ? M.raudona : M.juoda, { x: e.x + 1.5, y: BY - 2, z: e.z + 16, rx: T2 })]; })), dM = new Detale(sc, mmG, { nuo: [120, 0, 120] }); S.add(mmG);

  // dviejų polių indikatorius: rodomas tik matuojant
  const ind = D.indikatorius(), zA = ind.A, zB = ind.B, viela = tinkl(new THREE.BufferGeometry(), std({ color: '#26292b', roughness: 0.5 })), indD = [zA, zB, viela]; indD.forEach((q) => { S.add(q); q.visible = false; });
  function matuok(t, s) {
    const liz = t === 'lizS', a = liz ? v3(KP.x - 9.5, KP.y, LEN - 7 + 12) : s.jun ? v3(X.jun - 9, 34, OZ) : v3(-238, -184, 38), b = liz ? v3(KP.x + 9.5, KP.y, LEN - 7 + 12) : s.jun ? v3(X.jun + 9, 34, OZ) : v3(-227, -174, 42), Y = v3(0, 1, 0);
    [[zA, a, liz ? v3(-0.55, 0.35, 0.75) : v3(-0.05, -0.75, 0.6)], [zB, b, liz ? v3(0.5, 0.6, 0.65) : v3(0.55, 0.62, 0.6)]].forEach(([z, p, d]) => { d.normalize(); z.quaternion.setFromUnitVectors(Y, d); z.position.copy(p).addScaledVector(d, 13); z.visible = true; });
    const kr = (z, l) => z.position.clone().addScaledVector(Y.clone().applyQuaternion(z.quaternion), l), e1 = kr(zA, 64), e2 = kr(zB, 176), m = e1.clone().lerp(e2, 0.5).add(v3(0, 0, 60));
    viela.geometry.dispose(); viela.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([e1, e1.clone().add(v3(0, 0, 26)), m, e2.clone().add(v3(0, 0, 24)), e2]), 40, 2.4, 10); viela.visible = true;
  }
  let pask = null;
  function atnaujink(s, { anim = true } = {}) {
    const o = { anim }, gr = { ...o, ms: 160 }; pask = s; indD.forEach((q) => { q.visible = false; });
    pIv.dek(s.n.iv ? 1 : 0, gr); pR.dek(s.n.rele ? 1 : 0, gr); s.n.a.forEach((x, i) => pA[i].dek(x ? 1 : 0, gr)); s.zym.forEach((z, i) => zym[i](z)); datL(s.data);
    sviesa.forEach((q, i) => q.dek(gyva(s, i) && (i !== 3 || s.sild) ? 1 : 0, gr)); sKi.visible = s.sild; sGu.visible = !s.sild; rul.dek(s.dujos, [DX + DUJOS / 2 + 5, HN.y - 40, HZ + 6], [0, 0, 0], o); planas(s.plan);
    kiIn.visible = s.kist; kiOut.visible = !s.kist; dJ.dek(s.jun, [X.jun, 0, OZ], [0, 0, 0], o); dR.dek(s.rele, [X.rele, 0, OZ], [0, 0, 0], o); sR.dek(1, gr); for (const a of ['a1', 'a2']) for (const k of Object.keys(AUT)) { dA[a + k].dek(s[a] === k, [X[a], 0, OZ], [0, 0, 0], o); sA[a + k].dek(1, gr); }
    lL1.g.visible = s.L1; lL2.g.visible = s.L2 && s.rele; lL3.g.visible = s.L2; lN.g.visible = s.rN; lN1.g.visible = s.N1; lN0.g.visible = mL.g.visible = mN.g.visible = s.jun; kL.g.visible = kN.g.visible = !s.jun;
    s.g.forEach((q, i) => KN.forEach((k) => { const kur = q[k], r = String(kur); if (gys[i][k].kur !== r) { gys[i][k].kur = r; gys[i][k].dek(kelG(i, k, kur), kur ? 5 : 9); } }));
    for (const k of Object.keys(zenk)) zenk[k].forEach((m) => { m.visible = s.sv[k] === 'mom'; }); dM.dek((s.mat.N || s.mat.PE) && !s.band.apkr, [0, 0, 0], [0, 0, 0], o);
    ekr(s.band.nuot ? 'RELĖ' : s.band.perk ? 'AUTOMATAS' : s.band.apkr ? 'GERAI' : '– – –'); sc.reikia(true);
  }
  let krt = 0; const veliau = (f, ms) => { const k = krt; setTimeout(() => { if (k === krt) { f(); sc.reikia(true); } }, ms); };
  const spustel = (m) => { const z = LEN + 26; m.position.z = z - 5; veliau(() => { m.position.z = z; }, 350); };
  function efektas(i, s) {
    if (i.efektas === 'perk') { spustel(mygt.bPerk); const k = 'a2' + s.a2; veliau(() => sA[k].dek(0, { ms: 90 }), 500); veliau(() => sA[k].dek(1, { ms: 300 }), 2600); }
    if (i.efektas === 'nuot') { spustel(i.tipas === 'klaida' ? mygt.bApkr : mygt.bNuot); veliau(() => sR.dek(0, { ms: 90 }), 300); veliau(() => sR.dek(1, { ms: 300 }), 2600); }
    if (i.prietaisas === 'Indikatorius') matuok(i.taskai[0], s);
    if (i.taskai?.[0] === 'bApkr') spustel(mygt.bApkr);
    const kr = i.efektas?.match?.(/^nA(\d)$/); if (kr) { pA[kr[1]].dek(1, { anim: false }); veliau(() => pA[kr[1]].dek(0, { ms: 90 }), 350); }
    if (i.efektas === 'nRele') { pR.dek(1, { anim: false }); veliau(() => pR.dek(0, { ms: 90 }), 350); }
    if (i.efektas === 'T') { hR.mygtukas.position.z = 15.4; veliau(() => { hR.mygtukas.position.z = 17.5; }, 400); }
    sc.reikia(true);
  }
  function isvalyk() { krt++; hR.mygtukas.position.z = 17.5; for (const m of Object.values(mygt)) m.position.z = LEN + 26; if (pask) atnaujink(pask, { anim: false }); sc.reikia(true); }
  const h = (x, y, z = 22) => v3(HN.x + x, HN.y + y, HZ + z), r = (x, y, z) => R.clone().add(v3(x, y, z)), pn = (x, y) => v3(PL.x - 215 + x, PL.y + 270 - y, 8);
  function taskas(t, s) {
    let m = t.match(/^nA(\d)$/); if (m) return h(VX.a[m[1]], 12, 30); m = t.match(/^zA(\d)$/); if (m) return h(VX.a[m[1]], -27, 12);
    switch (t) {
      case 'nIv': return h(VX.iv, 12, 30); case 'nRele': return h(VX.rele - 9, 12, 30); case 'nT': return h(VX.rele + 9.5, 13, 26); case 'gaubtas': return h(-112, 104, 14); case 'data': return h(-62, -76, 12); case 'skamb': return v3(HN.x + 210, HN.y + 20, 8);
      case 'prSild': return s.sild ? v3(KX + 250, LY + 90, 44) : v3(KX + 190, ST + 34, 410); case 'dujos': return v3(DX + DUJOS / 2, HN.y - 40, 40);
      case 'pLemp': return pn(218, EY[0]); case 'pOrk': return pn(218, EY[2]); case 'pRel': return pn(82, (EY[1] + EY[2]) / 2);
      case 'kist': return r(KP.x, KP.y, LEN + 46); case 'lizS': return r(KP.x, KP.y, LEN + 14); case 'stG': return s.jun ? r(X.jun, 40, OZ + 10) : r(-230, -182, 44); case 'v1': return r(X.jun, 0, 34); case 'v2': return r(X.rele, 0, 34); case 'v3': return r(X.a1, 0, s.a1 ? 100 : 34); case 'v4': return r(X.a2, 0, s.a2 ? 100 : 34);
      case 'rIn': return r(X.rele - 12, 44, OZ); case 'rN': return r(X.rele + 12, 44, OZ); case 'aIn': return r((X.a1 + X.a2) / 2, 50, OZ); case 'rOut': return r(X.rele - 9, -44, OZ); case 'G1': return r(X.a1, -46, OZ); case 'G2': return r(X.a2, -46, OZ);
      case 'N0': case 'N1': case 'PE': return r(BX[t], BY, LEN + 30); case 'vApar': return r((X.jun + X.rele) / 2, -34, OZ + 6); case 'vAut': return r((X.a1 + X.a2) / 2, -34, OZ + 6); case 'vSyn': return r((BX.N1 + BX.PE) / 2, BY, LEN + 32); case 'laidai': return r(-28, -70, OZ);
      case 'bApkr': case 'bPerk': case 'bNuot': return r(PB[t], BD.y - 18, LEN + 40); default: return null;
    }
  }
  const lank = (sp) => { const q = new D.Gysla(sp, { r: 5, rv: 2.6 }); q.dek([v3(-60, -26, 0), v3(-26, 30, 0), v3(26, -30, 0), v3(60, 26, 0)], 20); return q.g; };
  const kabM = (w) => { const o = grupe(tinkl(cil(w * 3, 90, 28), M.apvalkalas, { y: -40 })); KN.forEach((k, i) => { const q = new D.Gysla(k, { r: w * 0.95, rv: w * 0.5 }); q.dek([v3((i - 1) * w * 1.4, 0, 0), v3((i - 1) * w * 2.4, 24, 0), v3((i - 1) * w * 4.4, 62, 0)], 14); o.add(q.g); }); return o; };
  const mini = { piestukas: () => padek(grupe(tinkl(cil(5, 120, 6), M.geltona), tinkl(cil(5, 18, 6, 0.6), mediena(1, 1), { y: 69 }), tinkl(cil(1.7, 5, 6, 0.3), M.juoda, { y: 76 }), tinkl(cil(5.4, 12, 20), M.chromasM, { y: -64 }), tinkl(cil(5, 10, 20), M.raudona, { y: -75 })), 0, 0, 0, 0, 0, -0.7), dinam: () => grupe(D.atsuktuvas(), tinkl(cil(17.4, 20, 40), M.juodasPl, { y: 16 }), padek(uzr(26, 11, '3 Nm', { d: 9, spalva: '#fff', px: 12 }), 0, 16, 17.6)), multimetras: D.multimetras, indikatorius: D.indikatorius,
    rulete: () => grupe(tinkl(deze(70, 66, 34, 12), M.geltona), tinkl(cil(20, 1, 40), M.juodasPl, { z: 17.4, rx: T2 }), tinkl(deze(90, 0.8, 19, 0.3), M.geltona, { x: 72, y: -28 }), tinkl(deze(2, 14, 20, 0.6), M.plienas, { x: 117, y: -31 })), telefonas: () => grupe(tinkl(deze(72, 150, 9, 10), M.juodasPl), tinkl(deze(66, 142, 1, 7), std({ color: '#27506b', roughness: 0.15, emissive: '#1b4a66', emissiveIntensity: 0.5 }), { z: 4.6 }), tinkl(cil(13, 1, 32), std({ color: '#2f9e57' }), { y: -44, z: 5.4, rx: T2 })),
    jungtuvas: D.jungtuvas, rele: D.rele, automatas: () => grupe(padek(D.automatas({ srove: 'B10' }), -20), D.automatas({ srove: 'B16' }), padek(D.automatas({ srove: 'B25' }), 20)), rudas: () => lank('L'), melynas: () => lank('N'), kab1: () => kabM(5), kab2: () => kabM(6.4) };
  return {
    saknis: g, atnaujink, efektas, isvalyk, taskas, miniatiura: (id) => mini[id]?.(),
    rodymas: { saule: [-500, 2500, 2600], taikinys: [0, 1100, 100], aprep: 1850, max: 9000 },
    rentgenas: { pav: 'Kabeliai sienoje', f: (v) => { kab.visible = v; sc.reikia(true); } },
    zonos: {
      visas: { is: [250, 1500, 4000], i: [60, 1080, 100], plotis: 3080, aukstis: 1720 },
      namai: { is: [HN.x + 30, HN.y + 30, 800], i: [HN.x + 4, HN.y - 4, 40], plotis: 264, aukstis: 256 },
      butas: { is: [-400, 1500, 2800], i: [-450, 1180, 100], plotis: 1840, aukstis: 1420 },
      planas: { is: [PL.x, PL.y + 20, 1200], i: [PL.x, PL.y, 10], plotis: 460, aukstis: 580 },
      stendas: { is: [R.x + 20, R.y - 60, 900], i: [R.x - 24, R.y - 84, 40], plotis: 440, aukstis: 400 },
      bandymas: { is: [R.x + 30, R.y - 250, 900], i: [R.x, R.y - 312, 30], plotis: 460, aukstis: 340 },
    },
  };
}
