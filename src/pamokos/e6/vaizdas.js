// E6 vaizdas: vonios kambario pjūvis ir koridorius. Juostos ir spalvotos zonos – pagal tuos pačius matmenis kaip logikoje.
import { THREE, v3, grupe, padek, tinkl, cil, deze, superelipse } from '../../trimate/formos.js';
import { M, dazai, mediena, plyteles, etikete, std } from '../../trimate/medziagos.js';
import * as D from '../../trimate/detales/elektra.js';
import * as B from '../../trimate/detales/buitis.js';
import * as W from '../../trimate/detales/vonia.js';
import * as S from '../../trimate/detales/santechnika.js';
import { Detale, Reiksme, Lasai } from '../../trimate/judesys.js';
import { VIETOS, PRIET, VONIA, PERT, SK } from './logika.js';

const T2 = Math.PI / 2, KX = 4100, ST = 780, sk = (x) => x.toFixed(2).replace(/0$/, '').replace('.', ',');
const SPALVA = { 0: '#c8322b', 1: '#e8891c', 2: '#e9c52c', 3: '#4e9a57' }, SKY = v3(2790, 1480, 0), PUR = v3(3140, 1560, 4), SUV = v3(1290, 470, 60), ILG = v3(560, 0, 470);
const GUL = { svII: [2350, ST + 150, 215], ventA: [2570, ST + 75, 250], ventB: [2750, ST + 75, 250], boil: [3090, ST + 292, 60] };
const uzr = (w, h, t, o = {}) => etikete(w, h, (x) => { if (o.fonas) { x.fillStyle = o.fonas; x.beginPath(); x.roundRect(0, 0, w, h, h * 0.18); x.fill(); } x.fillStyle = o.spalva || '#26292b'; x.font = `600 ${o.d || 15}px Arial`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, w / 2, h / 2 + 1); }, { px: o.px || 3 });

export function kurti(sc) {
  const g = new THREE.Group(), X0 = VONIA.x0, wV = PERT - X0, wK = KX - PERT - 100, gyl = 2400;
  // vonios kambarys ir koridorius
  g.add(tinkl(new THREE.PlaneGeometry(wV, 2600), plyteles(wV, 2600, 600, 300, { spalva: '#dfe5e4', siule: '#b9c1bf', ivairove: 3 }), { x: X0 + wV / 2, y: 1300, seselis: false }), tinkl(new THREE.PlaneGeometry(wV, gyl), plyteles(wV, gyl, 600, 600, { spalva: '#8f9aa0', siule: '#737c81', blizgus: 0.45 }), { x: X0 + wV / 2, z: gyl / 2, rx: -T2, seselis: false }));
  g.add(tinkl(new THREE.PlaneGeometry(wK, 2600), dazai('#e9e2d3', 4, 6), { x: PERT + 100 + wK / 2, y: 1300, seselis: false }), tinkl(new THREE.PlaneGeometry(wK, gyl), mediena(3, 4, [196, 160, 116]), { x: PERT + 100 + wK / 2, z: gyl / 2, rx: -T2, seselis: false }));
  const siena = dazai('#d9d4c8', 3, 6); g.add(tinkl(deze(100, 2600, 420, 1), siena, { x: PERT + 50, y: 1300, z: 210 }), tinkl(deze(60, 2600, 900, 1), siena, { x: X0 - 31, y: 1300, z: 450 }));
  g.add(W.vonia(), padek(W.voniosMaisytuvas(), -900, 740, 0), padek(uzr(560, 60, 'Mokomasis stendas be įtampos', { d: 34, fonas: '#fbfaf5' }), 1010, 2520, 2));
  // praustuvas, veidrodis, vamzdžiai ir suvienodinimo laidas
  g.add(padek(grupe(S.praustuvas(), padek(S.maisytuvas(), 0, 849, S.P.mz)), 1150, 0, 0), tinkl(deze(560, 720, 6, 3), std({ color: '#b9cbd0', metalness: 0.75, roughness: 0.16 }), { x: 1150, y: 1450, z: 5 }), tinkl(deze(580, 740, 4, 3), M.chromasM, { x: 1150, y: 1450, z: 2 }));
  g.add(tinkl(cil(20, 700, 32), M.plastikas, { x: 1150, y: 352, z: S.P.nz }), tinkl(cil(11, 620, 24), M.varis, { x: SUV.x, y: 340, z: 40 }), tinkl(cil(11, 620, 24), M.varis, { x: SUV.x + 60, y: 340, z: 40 }), tinkl(deze(34, 22, 34, 3), M.chromasM, { x: SUV.x, y: SUV.y, z: 42 }), tinkl(cil(4, 26, 16), M.plienas, { x: SUV.x + 22, y: SUV.y, z: 52, rz: T2 }));
  const laid = (t) => { const q = new D.Gysla('PE', { r: 5, rv: 3 }); q.dek(t.map((p) => v3(...p)), 12); return q.g; }, sx = SUV.x, sy = SUV.y;
  const laidas = { prijungtas: laid([[1520, 300, 6], [1470, 320, 30], [sx + 90, sy - 40, 70], [sx + 34, sy, 62]]), laisvas: laid([[1520, 300, 6], [1480, 330, 40], [sx + 130, 300, 90], [sx + 80, 210, 110]]) }; g.add(laidas.prijungtas, laidas.laisvas, tinkl(cil(16, 8, 32), M.plastikas, { x: 1520, y: 300, z: 4, rx: T2 }));
  // koridoriaus stalas, skydelis, plano lapas
  g.add(tinkl(deze(1160, 28, 420, 4), mediena(2, 1), { x: 2760, y: ST - 14, z: 230 })); for (const x of [2210, 3310]) for (const z of [50, 410]) g.add(tinkl(cil(14, ST - 28, 20), M.chromasM, { x, y: (ST - 28) / 2, z }));
  const aut = D.automatas({ srove: 'B10' }), rel = D.rele(); g.add(tinkl(deze(170, 200, 12, 8), std({ color: '#f0f0ec', roughness: 0.4 }), { x: SKY.x, y: SKY.y, z: 6 }), tinkl(deze(130, 35, 7, 1), M.chromasM, { x: SKY.x, y: SKY.y, z: 15 }), padek(rel, SKY.x - 24, SKY.y, 62), padek(aut, SKY.x + 26, SKY.y, 62), padek(uzr(150, 24, 'Vonia', { d: 17 }), SKY.x, SKY.y + 78, 12.6)); const autR = new Reiksme(sc, (k) => aut.padetis(k), 1);
  g.add(tinkl(deze(320, 320, 4, 2), std({ color: '#fbfaf5', roughness: 0.9 }), { x: PUR.x, y: PUR.y, z: 2 })); let planas = null, pl0 = null;
  const pies = (d) => { if (pl0 === d) return; pl0 = d; if (planas) { g.remove(planas); planas.material.map?.dispose(); planas.material.dispose(); planas.geometry.dispose(); }
    planas = etikete(310, 310, (x) => { x.fillStyle = '#26292b'; x.font = '600 20px Arial'; x.fillText('Dušas be padėklo', 16, 30); x.strokeStyle = '#26292b'; x.lineWidth = 7; x.beginPath(); x.moveTo(24, 286); x.lineTo(24, 56); x.lineTo(290, 56); x.stroke();
      x.lineWidth = 2; x.strokeRect(196, 206, 34, 34); for (let i = 1; i < 4; i++) { x.beginPath(); x.moveTo(196 + i * 8.5, 208); x.lineTo(196 + i * 8.5, 238); x.stroke(); } x.beginPath(); x.moveTo(118, 60); x.lineTo(118, 128); x.stroke(); x.beginPath(); x.arc(118, 138, 17, 0, 7); x.stroke(); for (let i = 0; i < 8; i++) { x.beginPath(); x.arc(118 + 10 * Math.cos(i * 0.785), 138 + 10 * Math.sin(i * 0.785), 1.6, 0, 7); x.fill(); }
      x.font = '500 16px Arial'; x.fillText('purkštukas', 142, 134); x.fillText('trapas', 190, 264); if (d) { x.strokeStyle = SPALVA[1]; x.lineWidth = 5; x.beginPath(); x.moveTo(104, 138); x.lineTo(132, 138); x.moveTo(118, 124); x.lineTo(118, 152); x.stroke(); x.setLineDash([9, 6]); x.lineWidth = 3; x.beginPath(); x.arc(118, 138, 72, -0.95, 4.09); x.stroke(); } }, { px: 4 }); planas.position.copy(PUR).add(v3(0, 0, 0.6)); g.add(planas); };
  // šildytuvas su ilgintuvu iš koridoriaus
  const sild = grupe(padek(B.sildytuvas(), ILG.x, 0, ILG.z, 0, -0.25)); sild.add(tinkl(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([v3(ILG.x + 90, 20, ILG.z - 50), v3(ILG.x + 220, 8, ILG.z + 60), v3(1100, 7, 760), v3(1700, 7, 640), v3(2060, 7, 600), v3(2230, 9, 500), v3(2215, 120, 120), v3(2205, 268, 40)]), 160, 6, 12), M.oranzine), padek(B.kistukas(), 2205, 300, 0)); g.add(sild, padek(D.lizdas({ sekli: true }), 2205, 300, 0));
  // prietaisai
  const jung = D.jungiklioRemelis(), liz = D.lizdas({ sekli: true }), mod = { svK: W.kambarinis(), svII: W.voniosSviestuvas(), ventA: W.ventiliatorius('IP 44'), ventB: W.ventiliatorius('IP 20'), boil: W.boileris(), lizdas: liz, jung, dez: W.dezuteSieninei() }, det = {};
  const deg = tinkl(new THREE.CircleGeometry(25, 48), std({ color: '#5a3414', roughness: 1, transparent: true, opacity: 0.62 }), { z: 1.4, seselis: false }); liz.add(deg); for (const k of Object.keys(mod)) { det[k] = new Detale(sc, mod[k], { nuo: [0, 0, 260] }); g.add(mod[k]); }
  const lasai = new Lasai(sc, g, 0);
  // zonos: spalvoti plotai ir juostos
  const Zg = new THREE.Group(), Tg = new THREE.Group(); g.add(Zg, Tg); let zr = null;
  const plotas = (geo, z, o) => tinkl(geo, new THREE.MeshBasicMaterial({ color: SPALVA[z], transparent: true, opacity: 0.2, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -1 }), { ...o, seselis: false });
  const jm = {}; for (const z of [0, 1, 2, 3]) jm[z] = std({ color: SPALVA[z], roughness: 0.55 }); const J = 26, vert = (x, y0, y1, z) => tinkl(deze(J, y1 - y0, 1.6, 0.4), jm[z], { x, y: (y0 + y1) / 2, z: 1.6, seselis: false }), hor = (a, b, y, z) => tinkl(deze(b - a, J, 1.6, 0.4), jm[z], { x: (a + b) / 2, y, z: 1.6, seselis: false });
  // plotas grindyse iki atstumo r nuo vonios krašto (prie kairės sienos nukirstas)
  const kont = (r) => { const s = []; s.push([X0, 750 + r]); s.push([0, 750 + r]); for (let i = 0; i <= 24; i++) { const a = T2 - (i / 24) * T2; s.push([r * Math.cos(a), 750 + r * Math.sin(a)]); } s.push([r, 0]); return s; };
  const grind = (r0, r1, z) => { const lim = ([x, q]) => [Math.min(x, PERT), Math.min(q, gyl)], a = kont(r1).map(lim), b = kont(r0).map(lim).reverse(), sh = new THREE.Shape(); [...a, ...b].forEach(([x, q], i) => (i ? sh.lineTo(x, -q) : sh.moveTo(x, -q))); return plotas(new THREE.ShapeGeometry(sh), z, { y: 3, rx: -T2 }); };
  const lankas = (r, z) => { const t = kont(r).filter(([x, q]) => x <= PERT && q <= gyl); if (t.length < 2) return new THREE.Group(); const o = new THREE.Group(); for (let i = 1; i < t.length; i++) { const [a, b] = t[i - 1], [c, d] = t[i], l = Math.hypot(c - a, d - b); o.add(tinkl(deze(l + 3, 1.6, J, 0.4), jm[z], { x: (a + c) / 2, y: 3.4, z: (b + d) / 2, ry: -Math.atan2(d - b, c - a), seselis: false })); } return o; };
  const zyma = (x, y, t, z) => padek(uzr(300, 84, t, { d: 56, fonas: SPALVA[z], spalva: z === 2 ? '#17191a' : '#fff' }), x, y, 4);
  let turis = false;
  function zonosPiesk(s) {
    const r = JSON.stringify([s.z0, s.z1, s.z2, s.z3, turis]); if (r === zr) return; zr = r; for (const q of [Zg, Tg]) { q.traverse((o) => o.geometry?.dispose()); q.clear(); }
    const h = (s.z1 || SK.h1) * 1000, r2 = (s.z2 || SK.w2) * 1000, r3 = r2 + (s.z3 || SK.w3) * 1000, x3 = Math.min(r3, PERT);
    if (s.z0) { Zg.add(plotas(new THREE.ShapeGeometry(new THREE.Shape(Array.from({ length: 96 }, (_, i) => { const [x, , q] = superelipse(728, 306, 4.6, 0, 0, 0)(i / 96); return new THREE.Vector2(x, q); }))), 0, { x: X0 / 2, y: 500, z: 375, rx: -T2 })); const y = VONIA.h + 1.5; for (const [x, z, w, d] of [[X0 / 2, 26, 1640, 18], [X0 / 2, 724, 1640, 18], [X0 + 26, 375, 18, 690], [-26, 375, 18, 690]]) Tg.add(tinkl(deze(w, 1.6, d, 0.4), jm[0], { x, y, z, seselis: false })); Tg.add(padek(uzr(300, 84, '0 zona', { d: 56, fonas: SPALVA[0], spalva: '#fff' }), X0 / 2, 440, 753)); }
    if (s.z1) { Zg.add(plotas(new THREE.PlaneGeometry(1700, h - 560), 1, { x: X0 / 2, y: (h + 560) / 2, z: 1 })); Tg.add(hor(X0, 0, h, 1), vert(-J / 2, 560, h, 1), zyma(-1535, h + 60, '1 zona', 1), zyma(-170, h + 60, `${sk(s.z1)} m`, 1)); }
    if (s.z2) { Zg.add(plotas(new THREE.PlaneGeometry(r2, h), 2, { x: r2 / 2, y: h / 2, z: 1 }), grind(0, r2, 2)); Tg.add(vert(Math.min(r2, PERT) - J / 2, 0, h, 2), hor(0, r2, h, 2), lankas(r2, 2), zyma(Math.max(165, r2 / 2), h - 75, '2 zona', 2), zyma(Math.max(165, r2 / 2), 60, `${sk(s.z2)} m`, 2)); }
    if (s.z3) { Zg.add(plotas(new THREE.PlaneGeometry(x3 - r2, h), 3, { x: (x3 + r2) / 2, y: h / 2, z: 1 }), grind(r2, r3, 3)); Tg.add(hor(r2, x3, h, 3), vert(x3 - J / 2, 0, h, 3), lankas(r3, 3), zyma(x3 - 170, h - 75, '3 zona', 3), zyma(x3 - 170, 60, r3 > PERT ? `iki ${sk(s.z3)} m` : `${sk(s.z3)} m`, 3)); }
    if (turis) { const dz = (x0, x1, y0, y1, z0, z1, z) => { const o = plotas(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), z, { x: (x0 + x1) / 2, y: (y0 + y1) / 2, z: (z0 + z1) / 2 }); o.material.opacity = 0.12; o.material.side = THREE.FrontSide; Zg.add(o); }; if (s.z1) dz(X0, 0, 560, h, 4, 750, 1); if (s.z2) { dz(0, r2, 6, h, 4, 750, 2); dz(X0, r2, 6, h, 752, 750 + r2, 2); } }
  }
  let bus = null, rake = 0, suk = 0;
  function atnaujink(s, { anim = true } = {}) {
    const o = { anim, ms: 750 }; bus = s; zonosPiesk(s); pies(s.dusas === 'purk');
    for (const k of Object.keys(PRIET)) { const v = VIETOS[s.kur[k]], p = v ? [v.x, v.y + (k === 'boil' ? -10 : 0), k === 'svK' || k === 'boil' ? 0 : 1] : GUL[k]; det[k].dek(true, p, v ? [0, 0, 0] : [k === 'boil' || k === 'svII' ? 0 : -0.12, 0, 0], o); }
    sild.visible = s.ilg; const nut = s.ged === 'persti' && !s.elek; laidas.prijungtas.visible = s.suv === 'prijungtas' && !nut; laidas.laisvas.visible = !laidas.prijungtas.visible;
    autR.dek(s.isj || (s.lemp && !s.elek) ? 0 : 1, { ...o, ms: 160 }); rel.padetis(s.ged === 'rele' ? 0 : 1);
    mod.svII.rasa.visible = s.ged === 'rele'; mod.ventA.rasa.visible = s.ged === 'vent'; mod.svII.vanduo.visible = s.ged === 'gaubte'; mod.svII.gaubtas.emissiveIntensity = s.isj || (s.lemp && !s.elek) || s.ged === 'rele' ? 0 : s.ged === 'gaubte' ? 0.1 : 0.35; deg.visible = s.ged === 'lizdas'; lasai.valyk(); const v = VIETOS[s.kur.svII]; if (s.ged === 'gaubte' && v) lasai.saltinis('gaubtas', v3(v.x, v.y - 118, 60), 1.4, { r: 3, dugnas: 4 }); sc.reikia(true);
  }
  function taskas(t) {
    if (PRIET[t]) { const o = mod[t], v = bus && VIETOS[bus.kur[t]], p = v ? v3(v.x, v.y - (t === 'boil' ? 10 : 0), 0) : v3(...(GUL[t] || [0, 0, 0])); return p.add(o.zyme || v3(0, 0, t === 'dez' ? 50 : 14)); }
    if (t[0] === 'v' && VIETOS[t.slice(1)]) { const v = VIETOS[t.slice(1)]; return v3(v.x, v.y, 20); }
    switch (t) {
      case 'z0': return v3(X0 / 2, 530, 420); case 'z1': return v3(-1050, 1300, 8); case 'z2': return v3(300, 760, 8); case 'z3': return v3(1650, 760, 8);
      case 'ilg': return ILG.clone().add(v3(0, 200, 60)); case 'suv': return SUV.clone().add(v3(40, -30, 40)); case 'ciaupas': return v3(-900, 740, 130); case 'pur': return v3(PUR.x - 37, PUR.y + 17, 12); case 'skyd': return v3(SKY.x + 26, SKY.y, 100); default: return null;
    }
  }
  const mini = { juosta: () => grupe(padek(W.juostosRitinys(SPALVA[1]), 0, 0, 0, 0.9), padek(W.juostosRitinys(SPALVA[2]), 40, 30, -50, 0.9)), lupa: () => padek(W.lupa(), 0, 0, 0, 0, 0, -0.7), telefonas: () => padek(W.telefonas(), 0, 0, 0, 0, -0.25, -0.12) };
  return {
    saknis: g, atnaujink, efektas: () => sc.reikia(true), isvalyk: () => sc.reikia(true), taskas, miniatiura: (id) => mini[id]?.(),
    rodymas: { saule: [-300, 3000, 3000], taikinys: [700, 1000, 200], aprep: 2700, max: 12000 },
    rentgenas: { pav: 'Zonos erdvėje', f: (v) => { turis = v; if (bus) zonosPiesk(bus); sc.reikia(true); } },
    zonos: {
      visas: { is: [900, 1900, 6400], i: [820, 1230, 300], plotis: 5300, aukstis: 2750 },
      vonia: { is: [-500, 1750, 4000], i: [-800, 1330, 100], plotis: 2000, aukstis: 2250 },
      salia: { is: [500, 1500, 3800], i: [250, 1260, 100], plotis: 1450, aukstis: 2700 },
      praust: { is: [1250, 1300, 3400], i: [1290, 1130, 100], plotis: 1350, aukstis: 2350 },
      stalas: { is: [2760, 1650, 3300], i: [2740, 1420, 100], plotis: 1300, aukstis: 2100 },
    },
  };
}
