// Grindų klojimo detalės ir įrankiai: lentos, ritiniai, matuokliai, pjūklas. Matmenys – mm.
import { THREE, v3, grupe, padek, tinkl, cil, deze, lenktas, sukinys, vamzdis } from '../formos.js';
import { M, std, fiz, drobe, tekst, etikete } from '../medziagos.js';

const T2 = Math.PI / 2;
let sk = 11; const ats = () => ((sk = (sk * 48271) % 2147483647) / 2147483647);
// Ąžuolo raštas vienai lentai: gyslos, šakelės ir porų brūkšneliai
export function azuolas(c = [201, 170, 128]) {
  const p = (bump) => drobe(1024, 172, (x, w, h) => {
    x.fillStyle = bump ? '#808080' : `rgb(${c})`; x.fillRect(0, 0, w, h); const sak = [0, 1].map(() => [ats() * w, h * (0.25 + ats() * 0.5), 9 + ats() * 12]).slice(0, ats() > 0.45 ? 2 : 1);
    for (let i = 0; i < 60; i++) { const y0 = (i / 60) * h + ats() * 5, f = ats() * 6; x.strokeStyle = bump ? `rgba(40,40,40,${0.1 + ats() * 0.2})` : `rgba(${105 + ats() * 30},${70 + ats() * 20},${38 + ats() * 15},${0.07 + ats() * 0.17})`; x.lineWidth = 0.7 + ats() * 2.4; x.beginPath(); for (let k = 0; k <= w; k += 12) { let y = y0 + Math.sin(k / 170 + f) * 4; for (const [a, b, r] of sak) { const e = Math.exp(-(((k - a) / (r * 5)) ** 2)); y += Math.sign(y0 - b || 1) * e * r * 1.6 * Math.exp(-Math.abs(y0 - b) / (r * 3)); } x.lineTo(k, y); } x.stroke(); }
    for (let i = 0; i < 420; i++) { x.fillStyle = bump ? 'rgba(0,0,0,.4)' : `rgba(92,62,34,${0.12 + ats() * 0.2})`; x.fillRect(ats() * w, ats() * h, 8 + ats() * 26, 0.9); }
    if (!bump) for (const [a, b, r] of sak) { const g = x.createRadialGradient(a, b, 1, a, b, r); g.addColorStop(0, 'rgba(70,42,22,.8)'); g.addColorStop(0.5, 'rgba(100,64,34,.45)'); g.addColorStop(1, 'rgba(110,72,40,0)'); x.fillStyle = g; x.beginPath(); x.ellipse(a, b, r * 1.5, r * 0.8, 0, 0, 7); x.fill(); }
  });
  return std({ map: tekst(p(false)), bumpMap: tekst(p(true), { srgb: false }), bumpScale: 0.5, roughness: 0.52 });
}
let azl = null;
export const azuolai = () => (azl ||= [[168, 143, 112], [158, 133, 102], [176, 153, 123], [150, 126, 97], [170, 142, 107]].map(azuolas));
// Lenta su juodu apatiniu sluoksniu; x0..x1, z0..z1, y – apačia. Segmentai reikalingi, kad grindys galėtų išsipūsti.
export function lenta(x0, x1, z0, z1, y, h, n) {
  const L = x1 - x0, W = z1 - z0, g = new THREE.BoxGeometry(L, h, W, Math.max(2, Math.round(L / 60)), 1, 6), uv = g.attributes.uv, nr = g.attributes.normal, p = g.attributes.position;
  const nuo = ((n * 0.37) % 1) * Math.max(0, 1 - L / 1200);
  for (let i = 0; i < uv.count; i++) if (Math.abs(nr.getY(i)) > 0.5) uv.setXY(i, nuo + (p.getX(i) + L / 2) / 1200, (p.getZ(i) + W / 2) / 200); else uv.setXY(i, nuo + p.getX(i) / 1200, 0.02);
  const m = tinkl(g, azuolai()[(n * 7) % 5], { x: (x0 + x1) / 2, y: y + h / 2, z: (z0 + z1) / 2 }); m.bazine = p.array.slice(); return m;
}
export function pakas(L = 1200, W = 200, H = 58) {
  const g = grupe(tinkl(deze(L, H, W, 2), std({ color: '#c9ad84', roughness: 0.8 })), tinkl(deze(L + 2, H + 2, W + 2, 3), fiz({ color: '#eef4f6', roughness: 0.12, transparent: true, opacity: 0.22, clearcoat: 1, depthWrite: false }), { seselis: false }));
  g.add(padek(etikete(300, 46, (x) => { x.fillStyle = '#fdfdfb'; x.fillRect(0, 0, 300, 46); x.fillStyle = '#2b5d4a'; x.fillRect(0, 0, 46, 46); x.fillStyle = '#22282b'; x.font = '700 18px sans-serif'; x.fillText('Laminatas 8 mm', 58, 21); x.font = '13px sans-serif'; x.fillText('1200 × 200 mm · neatidarytas', 58, 38); }, { px: 3 }), 0, 0, W / 2 + 2)); return g;
}
export function ritinys(L, r, spalva, m) {
  const g = grupe(tinkl(cil(r, L, 48), m || std({ color: spalva, roughness: 0.75 }), { rz: T2 }));
  for (const k of [-1, 1]) { g.add(tinkl(cil(r * 0.42, 3, 32), std({ color: '#b99c71', roughness: 0.9 }), { x: k * (L / 2), rz: T2 }), tinkl(cil(r * 0.34, 4, 32), M.juoda, { x: k * (L / 2 + 0.2), rz: T2 })); for (const q of [0.58, 0.74, 0.9]) g.add(tinkl(new THREE.TorusGeometry(r * q, 0.5, 6, 48), std({ color: '#7d8a80', roughness: 0.9 }), { x: k * (L / 2 + 0.2), ry: T2, seselis: false })); }
  return g;
}
export function ozys(L = 620, H = 520) {
  const m = std({ color: '#c69a5e', roughness: 0.8 }), g = grupe(tinkl(deze(70, 55, L, 4), m, { y: H - 28 }));
  for (const z of [-1, 1]) { for (const x of [-1, 1]) g.add(tinkl(deze(38, H - 20, 24, 3), m, { x: x * 105, y: (H - 40) / 2, z: z * (L / 2 - 70), rz: x * 0.3 })); g.add(tinkl(deze(210, 34, 18, 3), m, { y: 190, z: z * (L / 2 - 70) })); }
  return g;
}
export function apsaugos() {
  const st = fiz({ color: '#8fc3d6', roughness: 0.05, transparent: true, opacity: 0.62, clearcoat: 1, depthWrite: false });
  const ak = grupe(tinkl(deze(68, 48, 5, 12), st, { x: -37, seselis: false }), tinkl(deze(68, 48, 5, 12), st, { x: 37, seselis: false }), tinkl(deze(150, 9, 9, 3), M.juodasPl, { y: 24 }), tinkl(deze(16, 8, 9, 3), M.juodasPl, { y: 8 }), ...[-37, 37].map((x) => { const r = tinkl(new THREE.TorusGeometry(31, 3.4, 10, 44), M.juodasPl, { x }); r.scale.set(1.14, 0.8, 1); return r; }), tinkl(deze(6, 9, 120, 2), M.juodasPl, { x: -74, y: 20, z: -60 }), tinkl(deze(6, 9, 120, 2), M.juodasPl, { x: 74, y: 20, z: -60 }));
  const re = grupe(tinkl(lenktas([[0, 58], [34, 50, 16], [62, 22, 18], [66, 0, 4], [60, 0]], 56), std({ color: '#f2f3f1', roughness: 0.85 })), tinkl(cil(17, 8, 40), M.melyna, { x: 26, y: 40, z: 22, rx: 0.6, rz: -0.5 }), tinkl(new THREE.TorusGeometry(62, 2.4, 8, 50), std({ color: '#cfd2cc', roughness: 0.8 }), { rx: T2, y: 3 }), tinkl(deze(44, 3, 9, 1), M.chromasM, { y: 27, z: -57, rx: -0.9 }), ...[0, 1].map((i) => tinkl(vamzdis([v3(-60, 4, -12 + i * 24), v3(-92, 3, 30 + i * 24), v3(-40, 3, 92 + i * 22), v3(40, 3, 92 + i * 22), v3(92, 3, 30 + i * 24), v3(60, 4, -12 + i * 24)], 2.2), M.geltona)));
  const lank = new THREE.TorusGeometry(82, 7, 12, 50, Math.PI), au = grupe(tinkl(lank, M.juodasPl), ...[-1, 1].map((k) => grupe(tinkl(lenktas([[0, 0], [38, 0, 8], [42, 24, 12], [0, 32]], 48), M.raudona, { x: k * 84, y: -8, rz: k * -T2 }), tinkl(new THREE.TorusGeometry(28, 9, 12, 40), M.juodasPl, { x: k * 78, y: -8, ry: T2 }))));
  return { ak, re, au };
}
// ---------- Įrankiai ----------
export const irankiai = {
  rulete() { const g = grupe(tinkl(deze(76, 72, 34, 14), M.geltona), tinkl(cil(24, 36, 40), M.juodasPl, { rx: T2 }), tinkl(deze(120, 19, 1.2, 0.4), std({ color: '#f4e27a', roughness: 0.4 }), { x: 92, y: -27 }), tinkl(deze(3, 26, 12, 1), M.chromasM, { x: 152, y: -30 })); for (let i = 0; i < 11; i++) g.add(tinkl(deze(0.9, i % 5 ? 7 : 14, 0.4, 0.1), M.juoda, { x: 44 + i * 10, y: -23, z: 0.9 })); return g; },
  termometras() { return grupe(tinkl(deze(92, 92, 18, 10), M.plastikas), padek(etikete(74, 66, (x) => { x.fillStyle = '#cdd8cf'; x.beginPath(); x.roundRect(0, 0, 74, 66, 4); x.fill(); x.fillStyle = '#17201c'; x.textAlign = 'center'; x.font = '700 24px sans-serif'; x.fillText('20 °C', 37, 29); x.fillText('52 %', 37, 57); }), 0, 0, 9.4)); },
  cm() { const g = grupe(tinkl(lenktas([[0, 0], [38, 0, 8], [38, 150, 14], [22, 172, 6], [22, 190], [0, 190]], 56), M.plienas), tinkl(cil(33, 20, 48), M.juodasPl, { y: 212, rx: T2, z: 0 }), padek(etikete(56, 56, (x) => { x.fillStyle = '#fbfbf8'; x.beginPath(); x.arc(28, 28, 28, 0, 7); x.fill(); x.strokeStyle = '#333'; x.lineWidth = 1; for (let i = 0; i <= 10; i++) { const a = 2.4 + (i / 10) * 4.5; x.beginPath(); x.moveTo(28 + 23 * Math.cos(a), 28 + 23 * Math.sin(a)); x.lineTo(28 + 18 * Math.cos(a), 28 + 18 * Math.sin(a)); x.stroke(); } x.strokeStyle = '#c62a22'; x.lineWidth = 2; x.beginPath(); x.moveTo(28, 28); x.lineTo(24, 10); x.stroke(); x.fillStyle = '#222'; x.font = '700 9px sans-serif'; x.textAlign = 'center'; x.fillText('% CM', 28, 45); }), 0, 212, 10.6)); return g; },
  liniuote(L = 2000) { const g = grupe(tinkl(deze(L, 80, 18, 2), std({ color: '#c9ced1', metalness: 0.85, roughness: 0.35 }))); for (const x of [-L / 2 + 3, L / 2 - 3]) g.add(tinkl(deze(8, 82, 20, 2), M.raudona, { x })); return g; },
  slif() { const d = std({ color: '#1f5f8a', roughness: 0.42 }); return grupe(tinkl(cil(33, 170, 40), d, { rz: T2 }), tinkl(cil(37, 60, 40), M.juodasPl, { rz: T2, x: -80 }), tinkl(cil(30, 70, 40), M.chromasM, { x: 105, y: -14 }), tinkl(cil(62, 20, 56), M.juodasPl, { x: 105, y: -58 }), tinkl(cil(56, 8, 56), M.plienas, { x: 105, y: -71 }), tinkl(cil(12, 110, 24), M.juodasPl, { x: 88, z: 80, rx: T2 })); },
  siurblys() { return grupe(tinkl(lenktas([[0, 0], [85, 0, 14], [92, 110, 10], [0, 112]], 56), std({ color: '#8b9298', roughness: 0.5 }), { y: 20 }), tinkl(lenktas([[0, 0], [92, 0, 4], [88, 60, 30], [0, 78]], 56), M.oranzine, { y: 133 }), ...[-1, 1].map((k) => tinkl(cil(20, 16, 32), M.guma, { x: k * 62, y: 18, z: 52, rx: T2 })), tinkl(vamzdis([v3(80, 90, 30), v3(160, 130, 50), v3(185, 40, 90), v3(150, 8, 150)], 13), M.guma), tinkl(deze(110, 16, 36, 6), M.juodasPl, { x: 145, y: 8, z: 172 })); },
  piestukas() { return grupe(tinkl(cil(5, 130, 6), M.raudona, { rz: T2 }), tinkl(cil(0.6, 20, 24, 5), std({ color: '#e2c08d', roughness: 0.8 }), { x: 75, rz: T2 }), tinkl(cil(0.3, 6, 16, 1.4), M.juoda, { x: 83, rz: T2 })); },
  pjuklas() { const d = std({ color: '#1f5f8a', roughness: 0.42 }); const g = grupe(tinkl(deze(190, 66, 62, 22), d), tinkl(deze(150, 30, 46, 13), M.juodasPl, { x: -8, y: 72 }), tinkl(deze(26, 60, 42, 10), d, { x: 66, y: 48 }), tinkl(deze(26, 60, 42, 10), d, { x: -78, y: 48 }), tinkl(deze(60, 46, 44, 8), M.chromasM, { x: 72, y: -44 }), tinkl(deze(170, 5, 74, 2), M.plienas, { x: 34, y: -70 }), tinkl(deze(9, 80, 1.6, 0.4), M.plienas, { x: 80, y: -108 })); for (let i = 0; i < 9; i++) g.add(tinkl(deze(4, 5, 1.6, 0.3), M.plienas, { x: 86, y: -76 - i * 8, rz: 0.78 })); return g; },
  karuna() { const g = grupe(tinkl(new THREE.CylinderGeometry(21, 21, 38, 56, 1, true), std({ color: '#c62a22', roughness: 0.4, side: THREE.DoubleSide })), tinkl(cil(21, 4, 56), M.plienas, { y: 20 }), tinkl(cil(3.2, 62, 20), M.chromasM, { y: -6 }), tinkl(cil(6, 46, 6), M.plienas, { y: 44 })); for (let i = 0; i < 20; i++) { const a = (i / 20) * Math.PI * 2; g.add(tinkl(deze(3.4, 5, 1.4, 0.3), M.plienas, { x: 21 * Math.cos(a), y: -20, z: 21 * Math.sin(a), ry: -a + T2, rz: 0.6 })); } return g; },
  plaktukas() { const k = std({ color: '#b98a50', roughness: 0.7 }); return grupe(tinkl(cil(11, 230, 24, 13), k, { rz: 0.5, x: -20, y: 20 }), tinkl(cil(27, 82, 40), M.guma, { x: -76, y: 122, rz: 0.5 + T2 }), tinkl(deze(170, 34, 60, 4), std({ color: '#2f6fae', roughness: 0.5 }), { x: 40, y: -96, z: 20 }), tinkl(deze(170, 12, 20, 2), M.juodasPl, { x: 40, y: -84, z: 58 })); },
  ieskiklis() { return grupe(tinkl(deze(80, 170, 32, 16), M.geltona), tinkl(deze(66, 60, 34, 8), M.juodasPl, { y: 40 }), padek(etikete(54, 40, (x) => { x.fillStyle = '#12281d'; x.fillRect(0, 0, 54, 40); x.fillStyle = '#56e08a'; for (let i = 0; i < 6; i++) x.fillRect(6 + i * 7.4, 32 - i * 4, 5, 4 + i * 4); }), 0, 42, 17.4), tinkl(cil(9, 6, 32), M.raudona, { y: -20, z: 17, rx: T2 })); },
  misinys([e1, e2, e3] = ['Išlyginamasis', 'mišinys', 'pagrindui']) { const g = grupe(tinkl(deze(230, 330, 90, 30), std({ color: '#d9d3c4', roughness: 0.9 }))); g.add(padek(etikete(180, 170, (x) => { x.fillStyle = '#2f6fae'; x.fillRect(0, 0, 180, 170); x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = '700 24px sans-serif'; x.fillText(e1, 90, 62); x.fillText(e2, 90, 92); x.font = '17px sans-serif'; x.fillText(e3, 90, 126); }, { px: 3 }), 0, 0, 45.6)); return g; },
  plevele() { return padek(ritinys(330, 44, '#bcd6e2', fiz({ color: '#bcd6e2', roughness: 0.16, clearcoat: 0.8 })), 0, 0, 0, 0, 0.5, 0.2); },
  paklotas() { return padek(ritinys(300, 72, '#7f8f78'), 0, 0, 0, 0, 0.5, 0.2); },
  tarpiklis(t = 10) { return grupe(tinkl(deze(44, 30, t, 1.2), M.melyna), tinkl(deze(44, 6, t + 14, 1.2), M.melyna, { y: 17 })); },
  profilis() { const m = std({ color: '#c8b68f', metalness: 0.85, roughness: 0.32 }); return grupe(tinkl(deze(280, 4, 42, 1.6), m, { y: 6 }), tinkl(deze(280, 14, 4, 0.6), m, { y: -2 }), ...[-9, 9].map((z) => tinkl(deze(280, 1.4, 2, 0.4), M.chromasM, { y: 8.2, z }))); },
  juoste(L = 300) { return grupe(tinkl(deze(L, 70, 16, 4), std({ color: '#f2efe8', roughness: 0.5 }))); },
};
