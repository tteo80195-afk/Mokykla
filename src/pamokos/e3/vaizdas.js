// E3 vaizdas: stalas su prietaisais ir mokomasis stendas (skydelis, sienos pjūvis, trasos planas, skaičiavimo lapas).
import { THREE, v3, grupe, padek, tinkl, cil, deze, lenktas, sukinys } from '../../trimate/formos.js';
import { M, dazai, mediena, plyteles, etikete, std } from '../../trimate/medziagos.js';
import * as D from '../../trimate/detales/elektra.js';
import * as B from '../../trimate/detales/buitis.js';
import { Detale, Reiksme } from '../../trimate/judesys.js';
import { PRIET, AUTAI, KAB, SK, galia, kritimas, temperatura } from './logika.js';

const T2 = Math.PI / 2, ST = 760, sk = (x, n = 1) => x.toFixed(n).replace('.', ',');
const PX = { v: -1190, s: -860, k: -520, p: -170 }, LY = 1130, PZ = 300;
const SKY = v3(330, 1390, 18), SIE = v3(840, 1400, 18), TRA = v3(840, 1010, 19), LAP = v3(1330, 1290, 20);
const uzr = (w, h, t, o = {}) => etikete(w, h, (x) => { x.fillStyle = o.spalva || '#26292b'; x.font = `600 ${o.d || 15}px Arial`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, w / 2, h / 2); }, { px: 5 });

export function kurti(sc) {
  const g = new THREE.Group();
  g.add(tinkl(new THREE.PlaneGeometry(4600, 2600), dazai('#cfd6d3', 9, 6), { x: 100, y: 1300, seselis: false }), tinkl(new THREE.PlaneGeometry(4600, 2600), plyteles(4600, 2600, 600, 600, { spalva: '#a9a49b', siule: '#8f8b83', blizgus: 0.45 }), { x: 100, z: 1300, rx: -T2, seselis: false }));
  // stalas ir stendo lenta
  const koja = std({ color: '#8c8f91', roughness: 0.4, metalness: 0.6 }); g.add(tinkl(deze(1420, 28, 560, 5), mediena(2, 1), { x: -680, y: ST - 14, z: 290 }));
  for (const x of [-1350, -10]) for (const z of [50, 530]) g.add(tinkl(cil(15, ST - 28, 20), koja, { x, y: (ST - 28) / 2, z }));
  g.add(tinkl(deze(1480, 900, 18, 5), mediena(2, 1.4, [226, 206, 172]), { x: 820, y: 1290, z: 9 })); for (const x of [110, 1530]) for (const y of [868, 1712]) g.add(padek(D.varztas(7), x, y, 18));
  // prietaisai, lizdai virš stalo, laidai su kištukais
  const mod = { v: B.virdulys(), s: B.sildytuvas(), k: B.skrudintuvas(), p: B.kaitlente() }, kist = {}, gul = {}, lent = {};
  for (const k of Object.keys(PRIET)) {
    const o = padek(mod[k], PX[k], ST, PZ), l = lent[k] = padek(B.lentele(...PRIET[k]), o.zyme.x, o.zyme.y, o.zyme.z + 1.2); if (k === 'v') { l.rotation.x = -0.1; l.position.z += 5; } o.add(l); g.add(o, padek(D.lizdas({ sekli: true }), PX[k], LY, 0));
    const laid = (tt) => tinkl(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(tt), 70, 4, 12), M.juodasPl), gal = v3(PX[k] + (k === 'v' ? 40 : 70), ST + 14, PZ - 60);
    kist[k] = grupe(padek(B.kistukas(), PX[k], LY, 0), laid([v3(PX[k], LY - 30, 30), v3(PX[k], LY - 130, 34), v3(PX[k] + 30, ST + 90, 60), v3(PX[k] + 66, ST + 8, 120), gal]));
    gul[k] = grupe(padek(B.kistukas(), PX[k] + 148, ST + 20, PZ + 150, 0, Math.PI, 0), laid([v3(PX[k] + 148, ST + 6, PZ + 120), v3(PX[k] + 150, ST + 5, PZ + 40), v3(PX[k] + 120, ST + 5, PZ - 40), gal])); g.add(kist[k], gul[k]);
  }
  // skydelis: bėgelis, automatai, relė
  const pl = std({ color: '#f0f0ec', roughness: 0.4 }); g.add(tinkl(deze(330, 184, 10, 6), pl, { x: SKY.x, y: SKY.y + 4, z: SKY.z + 5 }), padek(uzr(300, 24, 'Mokomasis skydelis be įtampos', { d: 16 }), SKY.x, SKY.y + 74, SKY.z + 10.6), tinkl(deze(290, 35, 7, 1), M.chromasM, { x: SKY.x, y: SKY.y, z: SKY.z + 14 }));
  const kont = (x, w) => { for (const [a, b, c, d] of [[-w / 2, 0, 1.2, 92], [w / 2, 0, 1.2, 92], [0, 46, w, 1.2], [0, -46, w, 1.2]]) g.add(tinkl(new THREE.BoxGeometry(c, d, 0.4), M.plastikasPilkas, { x: SKY.x + x + a, y: SKY.y + b, z: SKY.z + 10.4, seselis: false })); }; kont(-46, 42); kont(34, 24);
  g.add(padek(uzr(90, 16, 'Relė', { d: 12 }), SKY.x - 46, SKY.y - 62, SKY.z + 10.6), padek(uzr(110, 16, 'Automatas', { d: 12 }), SKY.x + 34, SKY.y - 62, SKY.z + 10.6));
  const aut = {}, autR = {}; for (const k of Object.keys(AUTAI)) { const o = D.automatas({ srove: k }); aut[k] = new Detale(sc, o, { nuo: [0, 40, 160] }); autR[k] = new Reiksme(sc, (q) => o.padetis(q), 0); g.add(o); }
  const rel = new Detale(sc, D.rele(), { nuo: [0, 40, 160] }); g.add(rel.o);
  // bandymo rankenėlė, mygtukas ir ekranas
  const RA = v3(SKY.x - 92, SKY.y - 196, SKY.z), MY = v3(SKY.x + 92, SKY.y - 196, SKY.z); g.add(tinkl(deze(330, 196, 14, 6), std({ color: '#39464c', roughness: 0.5 }), { x: SKY.x, y: SKY.y - 196, z: SKY.z + 7 }));
  const rank = grupe(tinkl(lenktas([[30, 0], [30, 5, 2], [24, 8, 2], [22, 26, 4], [0, 27]], 64), M.juodasPl, { rx: T2 }), tinkl(deze(4, 20, 2, 0.8), M.plastikas, { y: 11, z: 27 })); g.add(padek(rank, RA.x, RA.y, RA.z + 14));
  const skal = etikete(110, 110, (x) => { x.strokeStyle = '#f4f3ee'; x.lineWidth = 1.6; for (let i = 0; i <= 10; i++) { const a = Math.PI * (0.75 + 0.15 * i); x.beginPath(); x.moveTo(55 + 36 * Math.cos(a), 55 + 36 * Math.sin(a)); x.lineTo(55 + 43 * Math.cos(a), 55 + 43 * Math.sin(a)); x.stroke(); } }, { px: 6 }); g.add(padek(skal, RA.x, RA.y, RA.z + 14.4), padek(uzr(150, 18, 'Bandymo srovė', { d: 13, spalva: '#fff' }), RA.x, RA.y - 62, RA.z + 14.6), padek(uzr(150, 18, 'Viena valanda', { d: 13, spalva: '#fff' }), MY.x, RA.y - 62, RA.z + 14.6));
  const myg = tinkl(lenktas([[21, 0], [21, 12, 4], [0, 13]], 48), std({ color: '#2f8f57', roughness: 0.4 }), { x: MY.x, y: MY.y, z: MY.z + 14, rx: T2 }); g.add(tinkl(sukinys([[21, 0], [28, 0], [28, 6], [21, 6]], 48), M.chromasM, { x: MY.x, y: MY.y, z: MY.z + 14, rx: T2 }), myg);
  const rankR = new Reiksme(sc, (a) => { rank.rotation.z = 2.36 - (a / 160) * 4.71; }, 0);
  let ekr = null, ekT = null; const rodyk = (t) => { if (t === ekT) return; ekT = t; if (ekr) { g.remove(ekr); ekr.material.map?.dispose(); ekr.material.dispose(); ekr.geometry.dispose(); } ekr = etikete(150, 40, (x) => { x.fillStyle = '#c6d2c4'; x.fillRect(0, 0, 150, 40); x.fillStyle = '#17191a'; x.font = '700 28px monospace'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, 75, 22); }, { px: 5 }); ekr.position.set(SKY.x, SKY.y - 127, SKY.z + 14.8); g.add(ekr); };
  // sienos pjūvis: statramsčiai, vata, vamzdelis, nupjauta gipso plokštė
  const S = new THREE.Group(); padek(S, SIE.x, SIE.y, SIE.z); g.add(S); const med = mediena(1, 1, [214, 180, 132]), gips = std({ color: '#e9e6de', roughness: 0.9 });
  const vataM = std({ color: '#d9c877', roughness: 1 }), vata = new THREE.PlaneGeometry(330, 250, 110, 84), p = vata.attributes.position; let sd = 7; const ats = () => (sd = (sd * 48271) % 2147483647) / 2147483647; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, 58 + 5 * Math.sin(x * 0.06 + 2 * Math.sin(y * 0.05)) + 4 * Math.sin(y * 0.11 + x * 0.03) + 7 * ats()); } vata.computeVertexNormals();
  S.add(tinkl(vata, vataM), tinkl(deze(420, 12, 110, 2), med, { y: 131, z: 55 }), tinkl(deze(420, 12, 110, 2), med, { y: -131, z: 55 })); for (const x of [-187, 187]) S.add(tinkl(deze(45, 250, 100, 2), med, { x, z: 50 }));
  S.add(tinkl(deze(420, 70, 12.5, 1), gips, { y: 102, z: 112 }), tinkl(deze(420, 44, 12.5, 1), gips, { y: -115, z: 112 }), padek(uzr(360, 26, 'Tikra siena: vata ir vamzdelis', { d: 17 }), 0, 102, 118.6));
  const vamz = []; for (let i = 0; i <= 150; i++) vamz.push([i % 4 < 2 ? 17 : 15, -225 + i * 1.8]); vamz.push([12.5, 45], [12.5, -225]); S.add(tinkl(sukinys(vamz, 40, 25), std({ color: '#8f979b', roughness: 0.6, side: THREE.DoubleSide }), { y: 8, z: 82, rz: -T2 }));
  // kabelio pavyzdys: apvalkalas ir trys gyslos
  const kabG = {}, sil = []; for (const [k, [, s]] of Object.entries(KAB)) { const o = new THREE.Group(), r = s === 1.5 ? 8 : 10, m = M.apvalkalas.clone(); sil.push(m); o.add(tinkl(cil(r, 350, 32), m, { x: -85, rz: T2 })); [['L', 1], ['N', 0], ['PE', -1]].forEach(([q, i]) => { const w = new D.Gysla(q, { r: s === 1.5 ? 3 : 3.6, rv: s === 1.5 ? 1.7 : 2.25 }); w.dek([v3(80, i * 3, 0), v3(96, i * 5, 2), v3(118, i * 20, 8), v3(150, i * 34, 16)], 22); if (k === 'al') { w.cu.material = w.gal.material = M.aliuminis ||= std({ color: '#d5d9db', metalness: 0.9, roughness: 0.35 }); } o.add(w.g); });
    kabG[k] = new Detale(sc, o, { nuo: [260, 0, 40] }); S.add(o); }
  const suod = new THREE.Mesh(new THREE.PlaneGeometry(320, 120), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 96; const x = c.getContext('2d'), q = x.createLinearGradient(0, 0, 0, 96); q.addColorStop(0, 'rgba(52,28,10,0)'); q.addColorStop(0.5, 'rgba(52,28,10,.9)'); q.addColorStop(1, 'rgba(52,28,10,0)'); x.fillStyle = q; x.fillRect(0, 0, 256, 96); return new THREE.CanvasTexture(c); })(), opacity: 0 })); suod.position.set(-10, 8, 74); S.add(suod);
  const c0 = sil[0].color.clone(), c1 = new THREE.Color('#d8431a'), kaitra = new Reiksme(sc, (k) => { for (const m of sil) { m.color.lerpColors(c0, c1, k); m.emissive.set('#c22f08').multiplyScalar(k * 0.55); } suod.material.opacity = Math.max(0, k - 0.35) * 1.4; suod.visible = k > 0.35; }, 0);
  // planas ir lapas: perpiešiami pasikeitus
  const keist = (vt, w, h, f) => { let m = null, r = null; return (d) => { const q = JSON.stringify(d); if (q === r) return; r = q; if (m) { g.remove(m); m.material.map?.dispose(); m.material.dispose(); m.geometry.dispose(); } m = etikete(w, h, (x) => f(x, d), { px: 4 }); m.position.copy(vt); g.add(m); }; };
  g.add(tinkl(deze(430, 260, 3, 1), std({ color: '#fbfaf5', roughness: 0.9 }), { x: TRA.x, y: TRA.y, z: TRA.z }), tinkl(deze(400, 560, 3, 1), std({ color: '#fbfaf5', roughness: 0.9 }), { x: LAP.x, y: LAP.y, z: LAP.z }), tinkl(deze(120, 30, 16, 5), M.chromasM, { x: LAP.x, y: LAP.y + 278, z: LAP.z + 6 }));
  const planas = keist(TRA.clone().add(v3(0, 0, 2.2)), 430, 260, (x, d) => { x.strokeStyle = '#26292b'; x.lineWidth = 5; x.strokeRect(24, 44, 382, 194); x.beginPath(); x.moveTo(170, 44); x.lineTo(170, 150); x.moveTo(290, 238); x.lineTo(290, 120); x.stroke(); x.fillStyle = '#26292b'; x.font = '600 19px Arial'; x.fillText('Trasos planas', 24, 29); x.strokeStyle = '#0c5f6a'; x.lineWidth = 5; x.setLineDash([12, 6]); x.beginPath(); x.moveTo(58, 92); x.lineTo(58, 218); x.lineTo(230, 218); x.lineTo(230, 72); x.lineTo(380, 72); x.lineTo(380, 184); x.stroke(); x.setLineDash([]); x.fillStyle = '#26292b'; x.fillRect(42, 62, 32, 32); x.beginPath(); x.arc(380, 194, 13, 0, 7); x.fill(); x.font = '600 17px Arial'; x.fillText('skydelis', 82, 84); x.fillText('lizdai', 312, 226); x.fillStyle = '#0c5f6a'; x.font = '700 25px Arial'; x.fillText(d ? `${SK.ilgis} m` : '? m', 96, 204); });
  const lapas = keist(LAP.clone().add(v3(0, 0, 2.2)), 400, 560, (x, e) => {
    x.fillStyle = '#17191a'; x.font = '700 25px Arial'; x.fillText('Linijos skaičiavimas', 24, 62); let y = 100; x.lineWidth = 1; x.strokeStyle = '#b9bdb9';
    for (const [a, b, c] of e.eil) { x.font = '500 19px Arial'; x.fillStyle = '#3d4447'; x.fillText(a, 24, y); x.font = '700 20px Arial'; x.fillStyle = c ? '#17191a' : '#0c4f9a'; x.textAlign = 'right'; x.fillText(b, 376, y); x.textAlign = 'left'; x.beginPath(); x.moveTo(24, y + 10); x.lineTo(376, y + 10); x.stroke(); y += 36; }
    if (e.elek) { x.strokeStyle = '#0c4f9a'; x.lineWidth = 3; x.beginPath(); x.moveTo(236, 524); x.bezierCurveTo(258, 478, 268, 552, 282, 512); x.bezierCurveTo(296, 484, 300, 544, 318, 514); x.bezierCurveTo(330, 496, 340, 530, 368, 506); x.stroke(); }
  });
  let pask = null;
  function atnaujink(s, { anim = true } = {}) {
    const o = { anim }; pask = s;
    for (const k of Object.keys(PRIET)) { const yra = k !== 'p' || !!s.z.palikta; mod[k].visible = yra; kist[k].visible = yra && s.ij[k]; gul[k].visible = yra && !s.ij[k]; }
    for (const k of Object.keys(AUTAI)) { aut[k].dek(s.aut === k, [SKY.x + 34, SKY.y, SKY.z + 62], [0, 0, 0], o); autR[k].dek(s.autIj ? 1 : 0, { ...o, ms: 160 }); }
    rel.dek(s.rele, [SKY.x - 46, SKY.y, SKY.z + 62], [0, 0, 0], o); rankR.dek(s.z.rodyti || 0, o); rodyk(s.z.rodyti ? `${s.z.rodyti} A` : '– – –');
    for (const k of Object.keys(KAB)) kabG[k].dek(s.kab === k, [0, 8, 82], [0, 0, 0], o);
    planas(s.ilg); const W = galia(s), sr = (k) => (s.skait[k] && s.ij[k] ? `${PRIET[k][1]} W` : s.ij[k] ? '?' : 'neįjungta');
    if (s.apzvalga) lapas({ elek: false, eil: ['Virdulys', 'Šildytuvas', 'Skrudintuvas', 'Iš viso', 'Srovė', 'Siena', 'Automatas', 'Kabelis', 'Ilgis', 'Kritimas'].map((x) => [x, '?']) }); else lapas({ elek: s.elek, eil: [...['v', 's', 'k', ...(s.z.palikta ? ['p'] : [])].map((k) => [PRIET[k][0], sr(k)]), ['Iš viso', s.srove ? `${W} W` : '?'], ['Srovė', s.srove ? `${sk(s.srove)} A` : '?'], ['Siena', s.kloj ? (s.kloj === 'A2' ? 'šiltinama' : 'po tinku') : '?'], ['Automatas', s.aut || '?'], ['Kabelis', s.kab ? (s.kab === 'al' ? '2,5 mm² (šviesus)' : `${KAB[s.kab][0]}`) : '?'], ['Ilgis', s.ilg ? `${SK.ilgis} m` : '?'], ['Kritimas', s.krit !== null ? `${sk(s.krit)} %` : '?'], ['Nuotėkio relė', s.rele ? '30 mA' : '?'], ['Elektriko parašas', '', 1]].slice(0, 13) });
    kaitra.dek(s.z.palikta && s.autIj && temperatura(s) > SK.Tr ? 0.7 : s.stendas ? 0.16 : 0, { ...o, ms: 900 }); sc.reikia(true);
  }
  let krt = 0; const veliau = (f, ms) => { const k = krt; setTimeout(() => { if (k === krt) { f(); sc.reikia(true); } }, ms); };
  function efektas(i, s) {
    if (i.efektas === 'kaista') kaitra.dek(1, { ms: 1800 });
    if (i.efektas === 'automatas' && s.aut) { autR[s.aut].dek(1, { anim: false }); veliau(() => autR[s.aut].dek(0, { ms: 90 }), 380); }
    if (i.tipas === 'rodmuo' && i.prietaisas === 'Stendas') rodyk(i.tekstas);
    if (i.tipas === 'rodmuo' && i.tekstas.includes('°C')) { myg.position.z = SKY.z + 8; veliau(() => { myg.position.z = SKY.z + 14; }, 500); }
    sc.reikia(true);
  }
  function isvalyk() { krt++; myg.position.z = SKY.z + 14; if (pask) kaitra.dek(0, { anim: false }); sc.reikia(true); }
  function taskas(t) {
    if (PRIET[t]) return mod[t].visible ? mod[t].position.clone().add(mod[t].zyme).add(v3(28, -4, 10)) : null;
    switch (t) {
      case 'begelis': return v3(SKY.x + 34, SKY.y - 34, SKY.z + 40); case 'svirt': return v3(SKY.x + 34, SKY.y + 2, SKY.z + 92); case 'vietaR': return v3(SKY.x - 46, SKY.y, SKY.z + 22);
      case 'rankena': return RA.clone().add(v3(0, 0, 44)); case 'mygt': return MY.clone().add(v3(0, 0, 30));
      case 'siena': return SIE.clone().add(v3(-90, -54, 84)); case 'vamzdelis': return SIE.clone().add(v3(20, 8, 102)); case 'trasa': return TRA.clone().add(v3(-157, -88, 8)); case 'lapas': return LAP.clone().add(v3(-20, 0, 8)); default: return null;
    }
  }
  const mini = { skaiciuotuvas: () => padek(grupe(B.skaiciuotuvas()), 0, 0, 0, 0, 0, -0.14), rulete: () => grupe(tinkl(deze(70, 66, 34, 12), M.geltona), tinkl(cil(20, 1, 40), M.juodasPl, { z: 17.4, rx: T2 }), tinkl(deze(90, 0.8, 19, 0.3), M.geltona, { x: 72, y: -28 }), tinkl(deze(2, 14, 20, 0.6), M.plienas, { x: 117, y: -31 })), elektrikas: D.salmas, automatas: () => grupe(padek(D.automatas({ srove: 'B16' }), -13, 0, 0), padek(D.automatas({ srove: 'B20' }), 13, 0, 0)), rele: D.rele, kabelis: D.kabelioRite };
  return {
    saknis: g, atnaujink, efektas, isvalyk, taskas, miniatiura: (id) => mini[id]?.(),
    rodymas: { saule: [-500, 2500, 2600], taikinys: [100, 1050, 100], aprep: 1750, max: 9000 },
    rentgenas: { pav: 'Be vatos', f: (v) => { S.children[0].visible = !v; sc.reikia(true); } },
    zonos: {
      visas: { is: [300, 1500, 3600], i: [90, 1170, 100], plotis: 3000, aukstis: 1250 },
      prietaisai: { is: [-500, 1230, 1900], i: [-610, 960, 200], plotis: 1560, aukstis: 560 },
      skydelis: { is: [SKY.x + 60, SKY.y - 60, 1100], i: [SKY.x, SKY.y - 92, 30], plotis: 360, aukstis: 440 },
      siena: { is: [SIE.x + 120, 1330, 1250], i: [SIE.x + 14, 1212, 50], plotis: 520, aukstis: 720 },
      lapas: { is: [LAP.x, LAP.y + 20, 1200], i: [LAP.x, LAP.y, 20], plotis: 430, aukstis: 600 },
    },
  };
}
