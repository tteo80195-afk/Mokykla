// S5 detalės: trapas, grotelės, sifono įdėklas, gulsčiukas su judančiu burbuliuku, maišytuvas, galvutė ir įrankiai. Matmenys mm.
import { THREE, v3, grupe, padek, tinkl, cil, deze, lenktas, plokste } from '../../trimate/formos.js';
import { M, std, fiz, etikete } from '../../trimate/medziagos.js';

const T2 = Math.PI / 2, TAU = Math.PI * 2;
let mm; export const mat = () => (mm ||= {
  korpusas: std({ color: '#3b4044', roughness: 0.5 }),
  junge: std({ color: '#565d62', roughness: 0.55 }),
  inox: std({ color: '#c9ced2', metalness: 1, roughness: 0.24 }),
  inoxT: std({ color: '#8e959a', metalness: 1, roughness: 0.4 }),
  idklas: fiz({ color: '#dcdfe0', roughness: 0.35, clearcoat: 0.3 }),
  akle: std({ color: '#e8751a', roughness: 0.45 }),
  plaukai: std({ color: '#3a2a1c', roughness: 0.9 }),
  pirstines: std({ color: '#2f7fc4', roughness: 0.7 }),
  popierius: std({ color: '#fbfaf6', roughness: 0.95 }),
  sepetys: std({ color: '#c9a66b', roughness: 0.8 }),
  seriai: std({ color: '#4b3b2a', roughness: 0.95 }),
  volelis: std({ color: '#3f86c9', roughness: 0.95 }),
  maisas: std({ color: '#bfb7a6', roughness: 0.9 }),
  stiklas: fiz({ color: '#dcebef', roughness: 0.03, transparent: true, opacity: 0.22, clearcoat: 1, depthWrite: false, side: THREE.DoubleSide }),
});

export const uzrasas = (w, h, tekstas, { fonas = '#ffffff', spalva = '#1f2629', dydis = h * 0.62 } = {}) => etikete(w, h, (c) => {
  c.fillStyle = fonas; c.fillRect(0, 0, w, h); c.fillStyle = spalva; c.font = `700 ${dydis}px sans-serif`; c.textBaseline = 'middle'; c.textAlign = 'center'; c.fillText(tekstas, w / 2, h / 2 + 1);
}, { px: 3 });
export const atk = (a, b, r, m, seg = 24) => { const d = b.clone().sub(a), o = tinkl(cil(r, Math.max(0.1, d.length()), seg), m); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(v3(0, 1, 0), d.normalize()); return o; };
export const lankstas = (tsk, r, m, seg = 48, itempis = 0.3) => tinkl(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(tsk, false, 'centripetal', itempis), seg, r, 20, false), m);

// Trapas: apačia y = 0, jungės viršus y = h. Atvamzdis į kairę (−x), 45 mm virš apačios.
export function trapas(h) {
  const m = mat(), g = new THREE.Group();
  const ky = h - 8;
  g.add(tinkl(lenktas([[0, 8], [62, 8, 6], [72, 20], [72, ky - 6], [66, ky], [58, ky], [58, 24], [0, 20]], 48), m.korpusas));
  // jungė – kvadratinė plokštė su anga
  g.add(tinkl(plokste(220, 220, 8, 10, [{ x: 0, y: 0, r: 58 }], 1), m.junge, { y: h, rx: T2 }));
  for (const x of [-88, 88]) for (const z of [-88, 88]) g.add(tinkl(cil(6, 2, 16), m.inoxT, { x, y: h + 0.8, z }));
  g.add(tinkl(cil(30, 40, 28), m.korpusas, { x: -82, y: 45, rz: T2 }), tinkl(new THREE.TorusGeometry(30, 4, 10, 32), M.guma, { x: -102, y: 45, ry: T2 }));
  g.add(tinkl(new THREE.CircleGeometry(57, 40), M.juoda, { y: 22, rx: -T2, seselis: false }));
  // reguliuojamos kojelės
  for (const [x, z] of [[-70, -70], [70, -70], [-70, 70], [70, 70]]) g.add(tinkl(cil(5, 14, 12), m.inoxT, { x, y: 7, z }), tinkl(cil(11, 3, 16), M.juodasPl, { x, y: 1.5, z }), tinkl(deze(16, 4, 16, 1), m.korpusas, { x: x * 0.9, y: 16, z: z * 0.9 }));
  return g;
}
// Grotelės: rėmelis ir plokštelė su plyšiais, viršus y = 0
export function groteles() {
  const m = mat(), sk = [];
  for (let i = -2; i <= 2; i++) sk.push({ x: 0, y: i * 24, w: 108, h: 8 });
  return grupe(tinkl(plokste(150, 150, 6, 3, [{ x: 0, y: 0, w: 132, h: 132 }], 0.6), m.inoxT, { y: 0, rx: T2 }), tinkl(plokste(128, 128, 5, 4, sk, 0.6), m.inox, { y: -0.5, rx: T2 }));
}
// Sifono įdėklas: puodelis su rankena, apačia y = 0; plaukai – kiek sruogų (0 – išplautas), su jomis ir apnašos
export function idklas(plaukai) {
  const m = mat(), g = grupe(tinkl(lenktas([[0, 0], [44, 0, 6], [50, 56], [54, 58], [54, 63], [46, 63], [42, 8], [0, 8]], 40), m.idklas), tinkl(new THREE.TorusGeometry(30, 3.5, 8, 28, Math.PI), m.inoxT, { y: 62 }));
  if (plaukai) g.add(tinkl(new THREE.TorusGeometry(48, 6, 8, 32), m.plaukai, { y: 54, rx: T2 }));
  if (plaukai) for (let i = 0; i < plaukai; i++) { const a = (i / 9) * TAU, r = 16 + (i % 3) * 9; g.add(lankstas([v3(r * Math.cos(a), 56 + (i % 2) * 8, r * Math.sin(a)), v3(Math.cos(a + 1) * 30, 74, Math.sin(a + 1) * 30), v3(Math.cos(a + 2.6) * 22, 62, Math.sin(a + 2.6) * 22), v3(Math.cos(a + 3.8) * 44, 66, Math.sin(a + 3.8) * 44)], 2, m.plaukai, 24)); }
  return g;
}
export const akle = () => grupe(tinkl(cil(56, 20, 40), mat().akle), tinkl(new THREE.TorusGeometry(56, 4, 10, 40), M.guma, { y: -6, rx: T2 }), tinkl(deze(70, 14, 14, 5), mat().akle, { y: 16 }));
// Gulsčiukas: ilgis išilgai x, burbuliukas pastumiamas į tą pusę, kuri aukštesnė (+x, kai b > 0)
export function lygis(b, ilgis = 240) {
  const g = grupe(tinkl(deze(ilgis, 22, 30, 4), M.geltona, { y: 11 }), tinkl(deze(74, 4, 20, 1), M.juodasPl, { y: 23 }));
  g.add(tinkl(cil(8, 62, 20), fiz({ color: '#c9ec6a', roughness: 0.05, transparent: true, opacity: 0.75, depthWrite: false }), { y: 29, rz: T2, seselis: false }));
  const bur = tinkl(new THREE.SphereGeometry(7, 20, 14), std({ color: '#f7fdf0', roughness: 0.05 }), { x: Math.max(-22, Math.min(22, b)), y: 33, seselis: false }); bur.scale.set(1.5, 0.8, 0.8); g.add(bur);
  for (const x of [-12, 12]) g.add(tinkl(new THREE.TorusGeometry(8.6, 0.9, 6, 24), M.juodasPl, { x, y: 29, ry: T2, seselis: false }));
  return g;
}
export const servetele = () => grupe(tinkl(deze(86, 7, 86, 3), mat().popierius), tinkl(deze(84, 1, 1.4, 0.4), M.plastikasPilkas, { y: 4 }));
export function maisytuvas() {
  const m = mat(), g = new THREE.Group();
  for (const x of [-75, 75]) g.add(tinkl(cil(34, 12, 36), M.chromas, { x, z: 8, rx: T2 }), tinkl(cil(15, 56, 24), M.chromasM, { x, z: 40, rx: T2 }));
  g.add(tinkl(cil(26, 200, 40), M.chromas, { z: 72, rz: T2 }), tinkl(cil(22, 44, 32), M.chromas, { z: 100, rx: T2 }), tinkl(deze(20, 14, 82, 6), M.chromas, { y: 4, z: 150 }), tinkl(cil(12, 30, 24), M.chromasM, { y: -34, z: 72 }));
  for (const x of [-104, 104]) g.add(tinkl(cil(20, 14, 28), m.inoxT, { x, z: 72, rz: T2 }));
  return g;
}
// Laikiklis su galvute: vamzdis nuo y = 0 iki 750, galvutė viršuje, palinkusi į priekį
export function laikiklis() {
  const g = grupe(tinkl(cil(10, 750, 24), M.chromas, { y: 375, z: 52 }));
  for (const y of [20, 720]) g.add(tinkl(cil(26, 8, 32), M.chromasM, { y, z: 4, rx: T2 }), tinkl(cil(9, 46, 20), M.chromas, { y, z: 28, rx: T2 }));
  const galva = grupe(tinkl(cil(62, 20, 40), M.chromas), tinkl(cil(54, 4, 40), mat().inoxT, { y: -11 }), tinkl(cil(14, 70, 24), M.chromas, { z: -48, rx: T2 }));
  padek(galva, 0, 700, 130, 0.45); g.add(galva);
  return g;
}
export const stikloPertvara = (grindyse) => {
  const m = mat(), g = grupe(tinkl(deze(8, 1960, 870, 2), m.stiklas, { y: 980, z: 445, seselis: false }), tinkl(deze(22, 2000, 14, 3), m.inox, { y: 1000, z: 8 }), tinkl(deze(12, 10, 870, 2), m.inox, { y: 5, z: 445 }));
  if (grindyse) for (const z of [620, 830]) g.add(tinkl(deze(70, 12, 44, 3), m.inoxT, { x: 22, y: 14, z }), tinkl(cil(9, 14, 16), M.chromas, { x: 40, y: 26, z }));
  return g;
};
export function lizdas(yra) {
  const g = grupe(tinkl(deze(86, 86, 12, 8), M.plastikas));
  if (yra) { g.add(tinkl(cil(27, 4, 32), M.plastikasPilkas, { z: 6, rx: T2 })); for (const x of [-11, 11]) g.add(tinkl(cil(4, 3, 16), M.juoda, { x, z: 8, rx: T2 })); }
  return g;
}
export function taburete() {
  const m = std({ color: '#b98d55', roughness: 0.7 }), g = grupe(tinkl(deze(380, 30, 300, 6), m, { y: 240 }));
  for (const x of [-160, 160]) for (const z of [-120, 120]) g.add(tinkl(deze(34, 228, 34, 5), m, { x, y: 114, z }));
  return g;
}
export function pirstinesAkiniai() {
  const m = mat(), g = new THREE.Group();
  for (const [x, rz] of [[-95, 0.25], [-35, -0.15]]) { const p = grupe(tinkl(deze(56, 22, 70, 10), m.pirstines, { y: 11 })); for (let i = 0; i < 4; i++) p.add(tinkl(deze(11, 18, 48, 5), m.pirstines, { x: -19.5 + i * 13, y: 10, z: -52 })); p.add(tinkl(deze(16, 18, 40, 7), m.pirstines, { x: 34, y: 10, z: -12, ry: -0.6 }), tinkl(deze(58, 24, 16, 6), M.juodasPl, { y: 11, z: 40 })); padek(p, x, 0, 0, 0, rz); g.add(p); }
  for (const x of [52, 116]) g.add(tinkl(new THREE.TorusGeometry(28, 5, 10, 32), M.juodasPl, { x, y: 30, z: 0 }), tinkl(new THREE.CircleGeometry(27, 32), m.stiklas, { x, y: 30, z: 0, seselis: false }));
  g.add(tinkl(deze(12, 6, 6, 2), M.juodasPl, { x: 84, y: 34 }));
  return g;
}
export const rulete = () => grupe(tinkl(deze(70, 66, 34, 12), M.geltona), tinkl(cil(20, 1, 40), M.juodasPl, { z: 17.4, rx: T2 }), tinkl(deze(90, 0.8, 19, 0.3), M.geltona, { x: 72, y: -28 }));
export const sepetys = () => grupe(tinkl(deze(190, 30, 56, 8), mat().sepetys), tinkl(deze(180, 36, 48, 3), mat().seriai, { y: -32 }));
export const volelis = () => grupe(tinkl(cil(34, 170, 32), mat().volelis, { rz: T2 }), lankstas([v3(92, 0, 0), v3(110, -10, 0), v3(100, -52, 0), v3(20, -62, 0), v3(0, -88, 0)], 5, M.chromasM, 40), tinkl(deze(30, 100, 30, 10), M.raudona, { y: -136 }));
export const teptukas = () => grupe(tinkl(deze(74, 40, 18, 4), M.plienas), tinkl(deze(72, 58, 14, 3), mat().seriai, { y: 46 }), tinkl(deze(26, 130, 14, 6), mat().sepetys, { y: -82 }));
export const mentele = () => { const s = new THREE.Shape(); s.moveTo(-60, 0); s.lineTo(60, 0); s.lineTo(14, -90); s.lineTo(-14, -90); s.closePath(); return grupe(tinkl(new THREE.ExtrudeGeometry(s, { depth: 3, bevelEnabled: false }), M.plienas), tinkl(cil(16, 110, 20), mat().sepetys, { y: -145 })); };
export const peilis = () => grupe(tinkl(deze(110, 28, 16, 8), M.raudona), tinkl(deze(70, 16, 1.5, 0.3), M.chromasM, { x: 85, y: 4 }));
export const liniuote = () => grupe(tinkl(deze(420, 46, 16, 3), M.chromasM), tinkl(deze(420, 6, 18, 1), M.juodasPl, { y: 18 }));
export function laikrodis() {
  const c = etikete(96, 96, (x, w, h) => { x.translate(w / 2, h / 2); x.fillStyle = '#fdfdfb'; x.beginPath(); x.arc(0, 0, 46, 0, TAU); x.fill(); x.strokeStyle = '#1f2629'; for (let i = 0; i < 60; i += 5) { const a = (i / 60) * TAU; x.lineWidth = i % 15 ? 1.4 : 3; x.beginPath(); x.moveTo(40 * Math.sin(a), -40 * Math.cos(a)); x.lineTo(45 * Math.sin(a), -45 * Math.cos(a)); x.stroke(); } x.lineWidth = 4; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -30); x.moveTo(0, 0); x.lineTo(34, 0); x.stroke(); }, { px: 3 });
  c.position.z = 14; return grupe(tinkl(cil(54, 24, 48), M.raudona, { rx: T2 }), c, tinkl(cil(7, 20, 20), M.chromas, { y: 62 }));
}
export function ieskiklis() {
  const g = grupe(tinkl(deze(82, 170, 30, 16), M.geltona), tinkl(deze(60, 54, 3, 2), std({ color: '#20343a', roughness: 0.2 }), { y: 30, z: 16 }), tinkl(cil(11, 5, 24), M.juodasPl, { y: -30, z: 16, rx: T2 }));
  for (const [x, sp] of [[-16, '#2bb24c'], [0, '#e8a21a'], [16, '#d5362a']]) g.add(tinkl(cil(5.5, 3, 20), std({ color: sp, roughness: 0.3 }), { x, y: 68, z: 16, rx: T2 }));
  return g;
}
export const greztuvas = () => grupe(tinkl(deze(150, 62, 52, 16), M.raudona), tinkl(cil(22, 40, 32), M.juodasPl, { x: 95, rz: -T2 }), tinkl(cil(13, 24, 6), M.chromasM, { x: 126, rz: -T2 }), tinkl(cil(5, 92, 20), M.plienas, { x: 182, rz: -T2 }), tinkl(deze(38, 96, 34, 10), M.juodasPl, { x: -34, y: -68, rz: -0.22 }), tinkl(deze(70, 34, 46, 8), M.raudona, { x: -52, y: -122 }));
export const maisas = (sp, tekstas) => { const e = uzrasas(150, 50, tekstas, { fonas: sp, spalva: '#ffffff', dydis: 24 }); e.position.set(0, 10, 47); return grupe(tinkl(deze(170, 230, 90, 30), mat().maisas), e); };
export const kibirelis = (sp, tekstas) => { const e = uzrasas(110, 40, tekstas, { fonas: sp, spalva: '#ffffff', dydis: 20 }); e.position.set(0, 66, 76); return grupe(tinkl(lenktas([[0, 0], [66, 0, 6], [76, 130], [80, 132], [80, 142], [0, 142]], 40), M.plastikas), e, tinkl(new THREE.TorusGeometry(76, 3, 8, 30, Math.PI), M.chromasM, { y: 136 })); };
export const ritinys = () => grupe(tinkl(new THREE.TorusGeometry(70, 26, 16, 40), std({ color: '#9fb4c4', roughness: 0.8 })), tinkl(deze(120, 46, 4, 1), std({ color: '#9fb4c4', roughness: 0.8 }), { x: 60, y: -74, z: 6 }));
export const manzete = (sp = '#3f6d8f') => grupe(tinkl(plokste(130, 130, 4, 8, [{ x: 0, y: 0, r: 16 }], 0.8), std({ color: sp, roughness: 0.85 })), tinkl(new THREE.TorusGeometry(20, 5, 10, 28), M.guma, { z: 4 }));
export const tubele = (sp) => grupe(tinkl(cil(26, 190, 28), std({ color: sp, roughness: 0.4 })), tinkl(cil(8, 50, 16, 3), M.plastikas, { y: 120 }), tinkl(cil(27, 40, 28), M.plastikas, { y: -20 }));
export const pakeliaiPlyteliu = () => grupe(...[[-52, -52], [52, -52], [-52, 52], [52, 52]].map(([x, y], i) => tinkl(deze(98, 98, 10, 2), std({ color: i % 3 ? '#cfd6d8' : '#c2cacd', roughness: 0.2 }), { x, y })));
export const zmogus = (sp) => grupe(tinkl(new THREE.SphereGeometry(34, 24, 18), std({ color: '#e0b48f', roughness: 0.8 }), { y: 92 }), tinkl(new THREE.SphereGeometry(40, 24, 12, 0, TAU, 0, Math.PI / 2), std({ color: sp, roughness: 0.4 }), { y: 102 }), tinkl(lenktas([[0, -80], [62, -80], [58, 20, 30], [20, 54], [0, 54]], 32), std({ color: sp, roughness: 0.7 })));
