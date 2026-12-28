// Plastikinis langas ir jo montavimo įrankiai. Matmenys – mm. Lango pradžia – apačios vidurys, kambario pusė +z.
import { THREE, v3, grupe, padek, tinkl, cil, deze, lenktas, vamzdis } from '../formos.js';
import { M, std, fiz, drobe, tekst, etikete } from '../medziagos.js';

const T2 = Math.PI / 2;
export const PR = { r: 62, v: 76, gylis: 70 }; // rėmo ir varčios profilio plotis, gylis
const pvc = () => fiz({ color: '#f4f4f1', roughness: 0.28, clearcoat: 0.35, clearcoatRoughness: 0.25 });
// Kampu suleistas rėmas: keturi 45° nupjauti profiliai su laipteliu
export function profilioRemas(w, h, p, d, m) {
  const g = new THREE.Group(), kr = (L, ry, x, y) => { const s = new THREE.Shape([[-L / 2, 0], [L / 2, 0], [L / 2 - p, p], [-L / 2 + p, p]].map(([a, b]) => new THREE.Vector2(a, b))); const ge = new THREE.ExtrudeGeometry(s, { depth: d - 5, bevelEnabled: true, bevelThickness: 2.5, bevelSize: 2.2, bevelOffset: -2.2, bevelSegments: 3 }); ge.translate(0, 0, -d / 2 + 2.5); g.add(tinkl(ge, m, { x, y, rz: ry })); };
  kr(w, 0, 0, 0); kr(w, Math.PI, 0, h); kr(h, -T2, -w / 2, h / 2); kr(h, T2, w / 2, h / 2); return g;
}
export function remas(w, h) {
  const m = pvc(), g = profilioRemas(w, h, PR.r, PR.gylis, m); const v = padek(profilioRemas(w - 2 * PR.r + 8, h - 2 * PR.r + 8, 9, 30, std({ color: '#2a2c2e', roughness: 0.8 })), 0, PR.r - 4, -18); g.add(v); // tarpinė aplink varčią
  for (const y of [170, h - 170]) g.add(tinkl(cil(8, 74, 24), M.plastikas, { x: -w / 2 + PR.r - 6, y, z: PR.gylis / 2 + 5 })); return g;
}
export function varcia(w0, h0) { // sutelpa į w0 × h0 rėmą; pradžia – vyrių ašis
  const w = w0 - 2 * PR.r + 26, h = h0 - 2 * PR.r + 26, m = pvc(), g = new THREE.Group(), o = padek(new THREE.Group(), w / 2, 0, 0);
  const st = fiz({ color: '#cfe3e8', roughness: 0.03, transparent: true, opacity: 0.26, clearcoat: 1, depthWrite: false });
  o.add(profilioRemas(w, h, PR.v, 62, m), tinkl(new THREE.BoxGeometry(w - 2 * PR.v + 6, h - 2 * PR.v + 6, 24), st, { y: h / 2, seselis: false }), padek(profilioRemas(w - 2 * PR.v + 6, h - 2 * PR.v + 6, 6, 40, M.juodasPl), 0, PR.v - 3, 0));
  const r = padek(grupe(tinkl(deze(28, 70, 9, 6), M.plastikas), tinkl(cil(9, 34, 24), M.plastikas, { z: 18, rx: T2 }), tinkl(deze(20, 128, 14, 7), M.plastikas, { y: -52, z: 36 })), w / 2 - PR.v / 2, h / 2, 34); o.add(r); g.add(o);
  for (const y of [170 - 49, h0 - 170 - 49]) g.add(tinkl(cil(8.6, 60, 24), M.plastikas, { x: -8, y, z: 40 })); g.rankena = r; g.w = w; g.h = h; return g;
}
// Juosta aplink rėmą: ziedas – dengia siūlę; laisva – kabo atlošta nuo rėmo krašto
export function juostaAplink(w, h, plotis, m, kryptis, kampas) {
  const g = new THREE.Group(), kr = (L, x, y, rz) => { const q = padek(new THREE.Group(), x, y, 0, 0, 0, rz), p = padek(new THREE.Group(), 0, 0, 0, kryptis * kampas); p.add(tinkl(new THREE.BoxGeometry(kampas ? L : L + 2 * plotis, plotis, 1.2), m, { y: plotis / 2, seselis: false })); q.add(p); g.add(q); };
  kr(w, 0, h, 0); kr(w, 0, 0, Math.PI); kr(h, w / 2, h / 2, -T2); kr(h, -w / 2, h / 2, T2); return g;
}
let puM = null;
// Putų žiedas siūlėje: „iskyla“ – kiek mm putos išlenda iš siūlės
export function putos(w, h, tarpas, gylis, iskyla, spalva = '#e6cf93') {
  puM ||= {}; const m = (puM[spalva] ||= std({ color: spalva, roughness: 0.95 })), g = new THREE.Group(), T = tarpas + 1; let k = 9; const a = () => ((k = (k * 16807) % 2147483647) / 2147483647);
  g.add(tinkl(new THREE.BoxGeometry(w + 2 * T, T, gylis), m, { y: -T / 2 }), tinkl(new THREE.BoxGeometry(w + 2 * T, T, gylis), m, { y: h + T / 2 }), ...[-1, 1].map((q) => tinkl(new THREE.BoxGeometry(T, h, gylis), m, { x: q * (w / 2 + T / 2), y: h / 2 })));
  if (iskyla) { const ge = new THREE.SphereGeometry(1, 14, 10), n = Math.round((2 * (w + h)) / 13), im = new THREE.InstancedMesh(ge, m, n * 2), t = new THREE.Matrix4(), q = new THREE.Quaternion(), P = 2 * (w + h); im.castShadow = im.receiveShadow = true;
    for (let i = 0; i < n * 2; i++) { let s = ((i % n) / n) * P; const z = i < n ? 1 : -1; let x, y; if (s < w) { x = s - w / 2; y = -T / 2; } else if ((s -= w) < h) { x = w / 2 + T / 2; y = s; } else if ((s -= h) < w) { x = w / 2 - s; y = h + T / 2; } else { x = -w / 2 - T / 2; y = h - (s - w); } const r = iskyla * (0.7 + a() * 0.4); t.compose(v3(x + (a() - 0.5) * 6, y + (a() - 0.5) * 6, z * (gylis / 2 - r * 0.25)), q, v3(r * 1.15, r * 1.1, r)); im.setMatrixAt(i, t); } g.add(im); }
  return g;
}
export function kaladele(h, w = 100) { return tinkl(deze(w, h, 62, 1.5), std({ color: '#2f6fae', roughness: 0.5 })); }
export function pleistas(t, L = 110) { const s = new THREE.Shape([[0, 0], [L, t * 0.45], [L, t * 1.1 + 3], [0, t * 0.55]].map(([a, b]) => new THREE.Vector2(a, b))), g = new THREE.ExtrudeGeometry(s, { depth: 42, bevelEnabled: true, bevelThickness: 0.8, bevelSize: 0.6, bevelOffset: -0.6, bevelSegments: 2 }); g.translate(-L / 2, -t / 2, -21); return tinkl(g, std({ color: '#d9a765', roughness: 0.75 })); }
export function sraigtas(L = 130) { return grupe(tinkl(cil(3.4, L, 16), M.zalvaris, { x: L / 2, rz: T2 }), tinkl(cil(6.6, 3.5, 24), M.zalvaris, { x: 1, rz: T2 })); }
const DRYZ = () => tekst(drobe(64, 32, (x) => { x.fillStyle = '#f5f5f2'; x.fillRect(0, 0, 64, 32); x.fillStyle = '#d02b22'; x.beginPath(); x.moveTo(0, 32); x.lineTo(16, 0); x.lineTo(48, 0); x.lineTo(32, 32); x.fill(); }));
export function tvora(w = 2600, d = 1300, h = 950) {
  const g = new THREE.Group(), t = DRYZ(), pl = (L) => { const q = t.clone(); q.repeat.set(L / 140, 1); q.needsUpdate = true; return std({ map: q, roughness: 0.6, side: THREE.DoubleSide }); };
  for (const [x, z] of [[-w / 2, 0], [w / 2, 0], [-w / 2, -d], [w / 2, -d]]) g.add(tinkl(cil(16, h, 24), M.geltona, { x, y: h / 2, z }), tinkl(cil(120, 26, 40), M.juodasPl, { x, y: 13, z }));
  for (const y of [h - 70, h - 420]) { g.add(tinkl(new THREE.PlaneGeometry(w, 70), pl(w), { y, z: -d, seselis: false })); for (const x of [-w / 2, w / 2]) g.add(tinkl(new THREE.PlaneGeometry(d, 70), pl(d), { x, y, z: -d / 2, ry: T2, seselis: false })); } return g;
}
export function pirstines() { const m = std({ color: '#e08a1e', roughness: 0.85 }), v = (k) => { const g = grupe(tinkl(deze(76, 90, 22, 10), m), tinkl(deze(70, 46, 26, 8), M.juodasPl, { y: -62 }), tinkl(deze(20, 60, 18, 8), m, { x: k * 46, y: 4, rz: -k * 0.6 })); for (let i = 0; i < 4; i++) g.add(tinkl(deze(17, 62 + (i === 1 || i === 2 ? 14 : 0), 18, 8), m, { x: -28 + i * 18.6, y: 70 })); return g; }; return grupe(padek(v(-1), -50, 0, 0, 0, 0, 0.12), padek(v(1), 52, 0, 8, 0, 0, -0.12)); }
export const irankiai = {
  tvora() { const t = DRYZ(); t.repeat.set(8, 1); return padek(grupe(tinkl(new THREE.CylinderGeometry(70, 70, 60, 56, 1, true), std({ map: t, roughness: 0.6 })), tinkl(new THREE.RingGeometry(34, 70, 56), std({ color: '#efe9df', roughness: 0.8 }), { y: 30, rx: -T2 }), tinkl(new THREE.CylinderGeometry(34, 34, 60, 40, 1, true), std({ color: '#b99c71', side: THREE.DoubleSide, roughness: 0.9 })), tinkl(deze(120, 58, 1.4, 0.5), std({ map: t.clone(), roughness: 0.6 }), { x: 60, z: 70 })), 0, 0, 0, 0.5); },
  sepetys() { const g = grupe(tinkl(deze(210, 26, 54, 10), std({ color: '#c69a5e', roughness: 0.7 })), tinkl(deze(120, 22, 32, 9), std({ color: '#c69a5e', roughness: 0.7 }), { x: 150 })); for (let i = 0; i < 24; i++) for (let j = 0; j < 4; j++) g.add(tinkl(cil(3.4, 46, 6, 2.4), M.juodasPl, { x: -96 + i * 8.3, y: -34, z: -18 + j * 12, seselis: false })); return g; },
  graztuvas() { const d = std({ color: '#1f5f8a', roughness: 0.42 }); return grupe(tinkl(deze(200, 78, 66, 22), d), tinkl(cil(28, 60, 40, 22), M.juodasPl, { x: 128, rz: -T2 }), tinkl(cil(17, 34, 32), M.juodasPl, { x: 172, rz: T2 }), tinkl(cil(5, 150, 16), M.plienas, { x: 262, rz: T2 }), tinkl(vamzdis([v3(-86, 26, 0), v3(-150, 8, 0), v3(-150, -84, 0), v3(-86, -100, 0)], 19), M.juodasPl), tinkl(deze(56, 82, 56, 12), d, { x: -58, y: -66 }), tinkl(cil(14, 120, 24), M.juodasPl, { x: 96, y: -86 }), tinkl(cil(34, 14, 40), M.juodasPl, { x: 96, rz: T2 })); },
  suktuvas() { const d = std({ color: '#2b8a6a', roughness: 0.42 }); return grupe(tinkl(cil(30, 130, 40), d, { rz: T2 }), tinkl(cil(26, 46, 40, 17), M.juodasPl, { x: 86, rz: -T2 }), tinkl(cil(4, 44, 6), M.plienas, { x: 126, rz: T2 }), tinkl(deze(42, 120, 38, 14), M.juodasPl, { x: -22, y: -78, rz: -0.14 }), tinkl(deze(96, 40, 62, 8), d, { x: -26, y: -150 })); },
  purkstuvas() { const b = fiz({ color: '#dcebf0', roughness: 0.1, transparent: true, opacity: 0.6, clearcoat: 1 }); return grupe(tinkl(lenktas([[0, 0], [44, 0, 8], [46, 100, 26], [18, 140, 8], [18, 156], [0, 156]], 56), b), tinkl(lenktas([[0, 4], [41, 4, 6], [42, 76, 3], [0, 76]], 56), M.vanduo, { seselis: false }), tinkl(cil(21, 22, 40), M.melyna, { y: 164 }), tinkl(deze(92, 32, 32, 9), M.melyna, { x: -14, y: 190 }), tinkl(cil(8, 16, 24), M.oranzine, { x: -66, y: 194, rz: T2 }), tinkl(deze(10, 56, 18, 4), M.oranzine, { x: -36, y: 158, rz: -0.35 })); },
  peilis() { return grupe(tinkl(deze(150, 30, 20, 9), M.geltona), tinkl(deze(70, 32, 22, 9), M.juodasPl, { x: -44 }), tinkl(deze(90, 18, 1.2, 0.4), M.plienas, { x: 112, y: 2 }), ...[90, 110, 130].map((x) => tinkl(deze(0.8, 18, 1.4, 0.2), M.juodasPl, { x, y: 2, rz: 0.4 }))); },
  raktas() { return grupe(tinkl(vamzdis([v3(-90, 0, 0), v3(50, 0, 0), v3(66, -4, 0), v3(72, -18, 0), v3(72, -62, 0)], 7, { rad: 6, seg: 80 }), M.juodasPl), tinkl(cil(7, 1, 6), M.juodasPl, { x: -90, rz: T2 })); },
  lapelis() { return padek(etikete(100, 140, (x) => { x.fillStyle = '#b5af98'; x.fillRect(0, 0, 100, 140); x.strokeStyle = '#5d7f95'; x.lineWidth = 1; for (let i = 1; i < 10; i++) { x.beginPath(); x.moveTo(0, i * 14); x.lineTo(100, i * 14); x.stroke(); } x.strokeStyle = '#6b675c'; x.lineWidth = 3; x.strokeRect(0.5, 0.5, 99, 139); }, { px: 4, side: THREE.DoubleSide }), 0, 0, 0, -0.2, 0, 0.12); },
  vanduo() { const b = fiz({ color: '#dcebf0', roughness: 0.05, transparent: true, opacity: 0.45, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }); return grupe(tinkl(lenktas([[0, 0], [52, 0, 10], [58, 120, 30], [50, 180, 10], [60, 205]], 56), b), tinkl(lenktas([[0, 5], [48, 5, 8], [54, 112], [0, 112]], 56), M.vanduo, { seselis: false }), tinkl(vamzdis([v3(48, 172, 0), v3(100, 160, 0), v3(104, 80, 0), v3(56, 48, 0)], 8), b)); },
  ritinelis(spalva, kr) { return padek(grupe(tinkl(cil(64, 74, 56), std({ color: spalva, roughness: 0.6 })), tinkl(cil(26, 76, 40), std({ color: '#b99c71', roughness: 0.9 })), tinkl(cil(22, 77, 40), M.juoda), tinkl(deze(130, 72, 1.4, 0.5), std({ color: spalva, roughness: 0.6 }), { x: 65, z: 63 }), tinkl(deze(130, 9, 1.6, 0.5), std({ color: kr }), { x: 65, y: 26, z: 63.2 }), tinkl(cil(64.4, 9, 56), std({ color: kr }), { y: 26 })), 0, 0, 0, 0.45); },
  kaladeles: () => grupe(padek(kaladele(16, 100), 0, 0, 0, 0, 0.3), padek(kaladele(16, 100), 14, 17, 10, 0, -0.2), padek(kaladele(10, 100), 0, 31, 0, 0, 0.5)),
  pleistai: () => grupe(padek(pleistas(16), 0, 0, 0, 0, 0.3), padek(pleistas(16), 20, 6, 50, 0.1, Math.PI - 0.2)),
  putos() { return grupe(tinkl(lenktas([[0, 0], [32, 0, 4], [32, 186, 18], [14, 204], [0, 204]], 56), std({ color: '#d8b13c', roughness: 0.4 }), { y: 26 }), tinkl(cil(32.4, 80, 56), std({ color: '#f5f3ea', roughness: 0.5 }), { y: 120 }), tinkl(deze(46, 30, 34, 8), M.juodasPl, { y: 8 }), tinkl(cil(5, 210, 20), M.chromasM, { x: 118, y: 4, rz: T2 }), tinkl(deze(30, 112, 30, 10), M.juodasPl, { x: -26, y: -44, rz: -0.3 }), tinkl(deze(8, 56, 16, 3), M.raudona, { x: 12, y: -30, rz: 0.15 }), tinkl(deze(70, 22, 26, 7), M.juodasPl, { x: 6, y: 2 })); },
  palangeL: (L = 300) => grupe(tinkl(new THREE.BoxGeometry(L, 1.8, 190), std({ color: '#7b8084', roughness: 0.4, metalness: 0.35 })), tinkl(new THREE.BoxGeometry(L, 32, 1.8), std({ color: '#7b8084', roughness: 0.4, metalness: 0.35 }), { y: -16, z: -95 }), tinkl(new THREE.BoxGeometry(L, 26, 1.8), std({ color: '#7b8084', roughness: 0.4, metalness: 0.35 }), { y: 13, z: 95 })),
  palangeV: (L = 300, d = 190) => tinkl(deze(L, 26, d, 9), std({ color: '#f0ede5', roughness: 0.35 })),
};
