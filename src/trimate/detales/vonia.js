// Vonios kambario daiktai: vonia, šviestuvai, ventiliatorius, vandens šildytuvas, dėžutė. Matmenys mm, sieninių daiktų nugara – z = 0. Modeliai savi.
import { THREE, v3, sukinys, lenktas, deze, cil, tinkl, grupe, padek, loftas, superelipse, glodinti, plokste } from '../formos.js';
import { M, etikete, std } from '../medziagos.js';
const T2 = Math.PI / 2;
const sriubele = (x, y, z, r = 3.4) => grupe(tinkl(cil(r, 1.2, 24), M.plienas, { x, y, z, rx: T2 }), tinkl(deze(r * 1.4, 0.8, 0.4, 0.1), M.juoda, { x, y, z: z + 0.7, seselis: false }), tinkl(deze(0.8, r * 1.4, 0.4, 0.1), M.juoda, { x, y, z: z + 0.7, seselis: false }));
// Etiketė: IP žymuo stambiai, po juo kita eilutė; II klasė – kvadratas kvadrate
export const ipZyma = (ip, apie = '', dvi = false) => etikete(64, 34, (x) => {
  x.fillStyle = '#fafaf6'; x.beginPath(); x.roundRect(0, 0, 64, 34, 3); x.fill(); x.strokeStyle = '#26292b'; x.lineWidth = 0.8; x.beginPath(); x.roundRect(1.2, 1.2, 61.6, 31.6, 2); x.stroke();
  x.fillStyle = '#17191a'; x.font = '700 15px Arial'; x.textBaseline = 'middle'; x.fillText(ip, 5, 12); x.font = '500 7px Arial'; x.fillText(apie, 5, 25); if (dvi) { x.lineWidth = 1.2; x.strokeRect(47, 5, 12, 12); x.strokeRect(50, 8, 6, 6); }
}, { px: 10 });

// Akrilinė vonia 1700 × 750 su priekine plokšte; kampas (0, 0, 0) – prie sienos dešinėje, ilgis į −X
export function vonia(L = 1700, W = 750, H = 560) {
  const cx = -L / 2, cz = W / 2, balta = std({ color: '#f1f0ec', roughness: 0.12 });
  const vid = glodinti([[540, 190, 3, 120], [600, 215, 3, 124], [650, 250, 3.4, 160], [700, 290, 4, 320], [735, 312, 4.6, 500], [745, 318, 5, H - 6]], 6);
  const eil = [...vid, [754, 324, 5.4, H], [L / 2 - 6, W / 2 - 6, 26, H], [L / 2, W / 2, 30, H - 5], [L / 2, W / 2, 30, H - 42], [L / 2 - 8, W / 2 - 8, 30, H - 44], [752, 326, 5, H - 46], [742, 320, 4.6, 490], [708, 297, 4, 310], [658, 257, 3.4, 150], [600, 215, 3, 108]].map(([a, b, n, y]) => superelipse(a, b, n, cx, y, cz));
  const g = grupe(tinkl(loftas([superelipse(1, 1, 2, cx, 119, cz), ...eil, superelipse(1, 1, 2, cx, 107, cz), superelipse(1, 1, 2, cx, 119, cz)], { seg: 160, luzis: 50 }), balta));
  g.add(tinkl(deze(L - 24, H - 60, 16, 4), balta, { x: cx, y: (H - 60) / 2 + 18, z: W - 22 }), tinkl(deze(16, H - 60, W - 40, 4), balta, { x: -14, y: (H - 60) / 2 + 18, z: cz }));
  g.add(tinkl(lenktas([[0, 0], [35, 0], [35, 3, 1.5], [22, 5], [0, 5]], 56), M.chromas, { x: -L + 420, y: 121, z: cz }), tinkl(lenktas([[0, 0], [33, 0], [33, 6, 3], [0, 9]], 56), M.chromas, { x: -L + 128, y: H - 110, z: cz, rz: -T2 }));
  return g;
}
// Sieninis maišytuvas su dušo stovu
export function voniosMaisytuvas() {
  const g = grupe(tinkl(cil(23, 210, 48), M.chromas, { z: 62, rz: T2 })), tb = (t, r) => tinkl(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(t.map((q) => v3(...q))), 90, r, 20), M.chromas);
  for (const s of [-1, 1]) g.add(tinkl(sukinys([[0.1, 0], [34, 0], [32, 10], [17, 14], [15, 62]], 48), M.chromas, { x: s * 75, rx: T2 }), tinkl(cil(25, 34, 48), M.chromas, { x: s * 122, z: 62, rz: T2 }));
  g.add(tb([[0, -8, 66], [0, -30, 90], [0, -34, 150], [0, -46, 176]], 13), tb([[0, 20, 62], [16, -60, 86], [150, -110, 90], [250, 60, 70], [246, 420, 66], [240, 700, 66]], 7));
  g.add(tinkl(cil(10, 760, 32), M.chromas, { x: 240, y: 500, z: 48 })); for (const y of [150, 850]) g.add(tinkl(cil(12, 48, 24), M.chromas, { x: 240, y, z: 24, rx: T2 }));
  g.add(padek(grupe(tinkl(cil(11, 130, 28), M.chromas, { y: -60 }), tinkl(lenktas([[0, 0], [52, 0, 4], [48, 16, 6], [12, 26], [0, 26]], 56), M.chromas, { y: 12, rx: -T2 + 3.14, z: 14 })), 240, 760, 74, 0.45));
  return g;
}
// Kambarinis šviestuvas: medžiaginis gaubtas, atvira lemputė
export function kambarinis() {
  const med = std({ color: '#d8c7a4', roughness: 0.95, side: THREE.DoubleSide }), g = grupe(tinkl(lenktas([[0, 0], [48, 0], [48, 8, 4], [30, 16], [0, 17]], 56), M.zalvaris, { rx: T2 }), tinkl(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([v3(0, 0, 10), v3(0, -14, 60), v3(0, 0, 96), v3(0, 34, 100)]), 50, 6, 16), M.zalvaris));
  g.add(tinkl(sukinys([[96, -8], [62, 120], [60.6, 120], [94.6, -8], [96, -8]], 72), med, { y: 28, z: 100 }), tinkl(cil(16, 40, 32), M.plastikas, { y: 52, z: 100 }), tinkl(lenktas([[12, 0], [26, 34, 12], [22, 54, 12], [0, 62]], 40), std({ color: '#fff6dc', roughness: 0.4, emissive: '#ffcf87', emissiveIntensity: 0.5 }), { y: 70, z: 100 }));
  g.add(tinkl(sukinys([[96.6, -10], [97.4, -10], [96, -2], [95.4, -2]], 72), M.zalvaris, { y: 28, z: 100 })); const e = padek(ipZyma('IP 20', 'I klasė'), 0, -52, 40); g.add(tinkl(deze(68, 38, 2, 2), M.plastikas, { y: -52, z: 38.4 }), tinkl(cil(2, 34, 12), M.zalvaris, { y: -24, z: 36 }), e); g.zyme = v3(0, -52, 44); return g;
}
// Vonios šviestuvas: sandarus gaubtas su tarpine
export function voniosSviestuvas() {
  const st = std({ color: '#fbf6ea', roughness: 0.25, emissive: '#ffe4b0', emissiveIntensity: 0.35, transparent: true, opacity: 0.96 }), g = grupe(tinkl(lenktas([[0, 0], [130, 0], [130, 26, 6], [120, 34, 3], [0, 34]], 96), M.plastikas, { rx: T2 }), tinkl(sukinys([[114, 0], [121, 0], [121, 4], [114, 4], [114, 0]], 96), M.guma, { z: 34, rx: T2 }), tinkl(lenktas([[116, 0], [114, 16, 10], [84, 46, 40], [0, 58]], 96), st, { z: 37, rx: T2 }));
  for (let i = 0; i < 3; i++) { const a = -T2 + (i * Math.PI * 2) / 3 + 0.5; g.add(sriubele(125 * Math.cos(a), 125 * Math.sin(a), 32)); }
  g.add(tinkl(deze(68, 38, 6, 3), M.plastikas, { y: -146, z: 3 }), padek(ipZyma('IP 44', 'II klasė', true), 0, -146, 6.6)); g.zyme = v3(0, -146, 10); g.gaubtas = st;
  g.vanduo = tinkl(new THREE.CircleGeometry(104, 48, Math.PI * 1.15, Math.PI * 0.7), std({ color: '#5f9fb8', roughness: 0.1, transparent: true, opacity: 0.75 }), { z: 91, seselis: false }); g.rasa = new THREE.Group(); let r = 5; const at = () => (r = (r * 48271) % 2147483647) / 2147483647;
  for (let i = 0; i < 46; i++) { const a = at() * 6.283, q = 20 + 78 * at(), z = 37 + 58 * Math.sqrt(Math.max(0.05, 1 - (q / 118) ** 2)); g.rasa.add(tinkl(new THREE.SphereGeometry(1.6 + 2.6 * at(), 12, 8), std({ color: '#7fb4c8', roughness: 0.05, transparent: true, opacity: 0.8 }), { x: q * Math.cos(a), y: q * Math.sin(a), z, seselis: false })); }
  g.add(g.vanduo, g.rasa); g.vanduo.visible = g.rasa.visible = false; return g;
}
// Ištraukiamasis ventiliatorius 150 × 150
export function ventiliatorius(ip) {
  const ger = ip === 'IP 44', pl = ger ? M.plastikas : std({ color: '#ded9cb', roughness: 0.6 }), g = grupe(tinkl(plokste(150, 150, 26, ger ? 14 : 4, [{ x: 0, y: 12, r: 50 }], 2), pl), tinkl(cil(50, 1, 64), M.juoda, { y: 12, z: 2, rx: T2, seselis: false })), m = new THREE.Group();
  for (let i = 0; i < 7; i++) { const b = tinkl(deze(15, 38, 1.6, 0.6), M.plastikasPilkas); b.position.y = 27; b.rotation.y = 0.7; const q = grupe(b); q.rotation.z = (i * Math.PI * 2) / 7; m.add(q); } m.add(tinkl(lenktas([[0, 0], [13, 0], [12, 9, 3], [0, 11]], 32), M.plastikasPilkas, { z: -4, rx: T2 })); g.add(padek(m, 0, 12, 11)); g.mentes = m;
  if (ger) for (let i = -4; i <= 4; i++) { const w = 2 * Math.sqrt(50 * 50 - (i * 11) ** 2); g.add(tinkl(deze(w, 2.4, 9, 0.8), pl, { y: 12 + i * 11, z: 24, rx: 0.5 })); } else for (const a of [0, T2]) for (let i = -2; i <= 2; i++) { const w = 2 * Math.sqrt(50 * 50 - (i * 18) ** 2); g.add(tinkl(deze(w, 3, 3, 0.8), pl, { x: a ? i * 18 : 0, y: 12 + (a ? 0 : i * 18), z: 24, rz: a })); }
  g.add(padek(ipZyma(ip, 'ventiliatorius'), 0, -56, 26.4)); g.zyme = v3(0, -56, 30);
  // kondensatas: lašai ant grotelių ir korpuso, etiketė lieka švari
  g.rasa = new THREE.Group(); let r = 11; const at = () => (r = (r * 48271) % 2147483647) / 2147483647, las = std({ color: '#7fb4c8', roughness: 0.05, transparent: true, opacity: 0.85 });
  for (let i = 0; i < 60; i++) { const x = -68 + 136 * at(), y = -36 + 106 * at(), d = 1.4 + 2.2 * at(), gr = Math.hypot(x, y - 12) < 51; g.rasa.add(tinkl(new THREE.SphereGeometry(d, 12, 8), las, { x, y: gr ? 12 + Math.round((y - 12) / 11) * 11 : y, z: gr ? 29 : 26.6, seselis: false })); }
  g.add(g.rasa); g.rasa.visible = false; return g;
}
export function boileris() {
  const e = std({ color: '#f4f4f1', roughness: 0.22 }), g = grupe(tinkl(lenktas([[0, -270], [150, -262, 60], [186, -200, 40], [186, 200, 40], [150, 262, 60], [0, 270]], 96), e, { z: 205 }), tinkl(deze(90, 40, 24, 4), M.plastikasPilkas, { y: 150, z: 10 }), tinkl(deze(90, 40, 24, 4), M.plastikasPilkas, { y: -150, z: 10 }));
  g.add(padek(ipZyma('IP X4', 'stacionarus'), 0, -60, 391.8), tinkl(lenktas([[0, 0], [22, 0], [20, 14, 3], [0, 15]], 40), M.plastikasPilkas, { y: -140, z: 389, rx: T2 }));
  for (const [x, m] of [[-60, M.melyna], [60, M.raudona]]) g.add(tinkl(cil(10, 40, 24), M.chromasM, { x, y: -282, z: 205 }), tinkl(cil(12, 6, 24), m, { x, y: -268, z: 205 })); g.zyme = v3(0, -60, 396); return g;
}
export function dezuteSieninei() {
  const p = std({ color: '#c9ccca', roughness: 0.55 }), g = grupe(tinkl(deze(104, 104, 40, 6), p, { z: 20 }), tinkl(deze(100, 100, 7, 5), p, { z: 43 }), tinkl(deze(101, 101, 1.4, 4), M.guma, { z: 39.6 })); for (const x of [-40, 40]) for (const y of [-40, 40]) g.add(sriubele(x, y, 46.4));
  for (const x of [-24, 24]) g.add(tinkl(lenktas([[0, 0], [15, 0], [15, 6], [11, 14, 2], [6, 16], [0, 16]], 32), M.guma, { x, y: -52, z: 20, rx: Math.PI })); return g;
}
export function lupa() {
  return grupe(tinkl(sukinys([[34, -5], [40, -5], [41, 0], [40, 5], [34, 5], [34, -5]], 72), M.chromasM, { rx: T2 }), tinkl(cil(34, 3, 64), M.skaidrus, { rx: T2, seselis: false }), tinkl(lenktas([[0, 0], [6, 0], [7, 20, 2], [9, 40, 6], [9, 96, 6], [0, 102]], 40), M.juodasPl, { y: -40, rx: Math.PI }));
}
export function telefonas() {
  const e = etikete(62, 126, (x) => { x.fillStyle = '#123b42'; x.beginPath(); x.roundRect(0, 0, 62, 126, 7); x.fill(); x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = '700 9px Arial'; x.fillText('Elektrikas', 31, 34); x.fillStyle = '#2f9a5a'; x.beginPath(); x.arc(31, 92, 13, 0, 7); x.fill(); x.fillStyle = '#fff'; x.font = '15px Arial'; x.fillText('✆', 31, 97.5); }, { px: 8 }); e.position.z = 4.6;
  return grupe(tinkl(deze(70, 142, 9, 4), M.juodasPl), e);
}
export function juostosRitinys(spalva = '#e08a1e') { const m = std({ color: spalva, roughness: 0.45 }); return grupe(tinkl(sukinys([[30, -12], [46, -12], [46, 12], [30, 12], [30, -12]], 72), m), tinkl(sukinys([[27, -12.4], [30.2, -12.4], [30.2, 12.4], [27, 12.4], [27, -12.4]], 72), std({ color: '#cdb48a', roughness: 0.9 })), tinkl(deze(0.8, 24, 46, 0.2), m, { x: 45.8, z: 22 })); }
