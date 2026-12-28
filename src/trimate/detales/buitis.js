// Buities prietaisai ir skaičiavimo daiktai. Matmenys mm, 0 – ant stalo, priekis į +Z. Modeliai savi.
import { THREE, v3, sukinys, lenktas, deze, cil, tinkl, grupe, padek } from '../formos.js';
import { M, etikete, std } from '../medziagos.js';
const T2 = Math.PI / 2;
// Duomenų lentelė: šalia pavadinimo – galia
export const lentele = (pav, W) => { const m = etikete(92, 50, (x) => { x.fillStyle = '#f7f7f3'; x.beginPath(); x.roundRect(0, 0, 92, 50, 4); x.fill(); x.strokeStyle = '#26292b'; x.lineWidth = 1; x.beginPath(); x.roundRect(1.5, 1.5, 89, 47, 3); x.stroke(); x.fillStyle = '#17191a'; x.textAlign = 'left'; x.font = '600 8.5px Arial'; x.fillText(pav, 7, 13); x.font = '500 7px Arial'; x.fillText('230 V ~ 50 Hz', 7, 23); x.font = '700 17px Arial'; x.fillText(`${W} W`, 7, 42); }, { px: 8 }); m.name = 'lentele'; return m; };
export function virdulys() {
  const p = M.juodasPl, g = grupe(tinkl(lenktas([[0, 0], [82, 0], [82, 16, 5], [70, 20, 3], [0, 20]], 72), p));
  g.add(tinkl(lenktas([[0, 22], [78, 22], [80, 40, 8], [62, 212, 30], [56, 220, 4], [0, 220]], 96), M.chromasM), tinkl(lenktas([[0, 219], [56, 219], [54, 232, 6], [16, 238, 4], [14, 252, 5], [0, 253]], 64), p));
  g.add(tinkl(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([v3(58, 216, 0), v3(96, 226, 0), v3(124, 200, 0), v3(120, 120, 0), v3(98, 66, 0), v3(76, 58, 0)]), 80, 11, 18), p));
  const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(34, 8); s.lineTo(30, 14); s.quadraticCurveTo(12, 0, 6, -44); s.closePath(); const e = new THREE.ExtrudeGeometry(s, { depth: 26, bevelEnabled: true, bevelSize: 5, bevelThickness: 5, bevelSegments: 5, curveSegments: 16 }); e.translate(0, 0, -13);
  g.add(padek(tinkl(e, M.chromasM), -56, 202, 0, 0, Math.PI, 0)); g.zyme = v3(0, 118, 74); return g;
}
export function sildytuvas() {
  const b = M.plastikas, g = grupe(tinkl(deze(250, 270, 96, 26), b, { y: 150 }), tinkl(deze(196, 120, 4, 10), M.juoda, { y: 206, z: 47 }));
  for (let i = 0; i < 11; i++) g.add(tinkl(deze(196, 4, 7, 1.6), b, { y: 154 + i * 10.4, z: 50, rx: 0.35 }));
  for (const x of [-84, 84]) g.add(tinkl(deze(40, 18, 130, 6), M.juodasPl, { x, y: 9 })); for (const x of [70, 100]) g.add(tinkl(lenktas([[12, 0], [12, 9, 2], [0, 10]], 32), M.juodasPl, { x: x - 6, y: 287, z: 0 }));
  g.zyme = v3(0, 96, 50); return g;
}
export function skrudintuvas() {
  const g = grupe(tinkl(deze(280, 172, 158, 34, 6), M.chromasM, { y: 104 }), tinkl(deze(272, 16, 150, 6), M.juodasPl, { y: 11 }));
  for (const z of [-28, 28]) g.add(tinkl(deze(196, 3, 28, 1.2), M.juoda, { y: 189.6, z, seselis: false }), tinkl(deze(204, 2, 36, 0.8), M.juodasPl, { y: 189.2, z }));
  g.add(tinkl(deze(4, 90, 12, 1.5), M.juoda, { x: 140, y: 110 }), tinkl(deze(26, 14, 44, 5), M.juodasPl, { x: 152, y: 148 })); g.zyme = v3(0, 104, 80.5); return g;
}
export function kaitlente() {
  const g = grupe(tinkl(deze(290, 58, 250, 14), M.plastikas, { y: 42 }), tinkl(sukinys([[0.01, 0], [92, 0], [94, 3], [94, 11], [90, 13], [34, 13], [30, 10], [0.01, 10]], 80), M.juodasPl, { y: 70 }), tinkl(new THREE.TorusGeometry(97, 3, 12, 80), M.chromas, { y: 72, rx: T2 }));
  for (const x of [-120, 120]) for (const z of [-100, 100]) g.add(tinkl(cil(11, 14, 24), M.juodasPl, { x, y: 7, z })); g.add(tinkl(lenktas([[19, 0], [18, 15, 3], [0, 16]], 40), M.juodasPl, { x: 108, y: 42, z: 125, rx: T2 })); g.zyme = v3(-20, 42, 126.5); return g;
}
// Kištukas: priekis (kontaktai) į −Z, laidas žemyn
export function kistukas() {
  const p = M.juodasPl; return grupe(tinkl(lenktas([[0, 0], [18.6, 0], [18.6, 20, 2], [14, 34, 6], [9, 40, 3], [0, 40]], 48), p, { rx: T2 }), tinkl(deze(14, 30, 14, 5), p, { y: -20, z: 30 }), ...[-9.5, 9.5].map((x) => tinkl(cil(2.4, 19, 16), M.chromasM, { x, z: -9.5, rx: T2 })));
}
export function skaiciuotuvas() {
  const g = grupe(tinkl(deze(92, 150, 15, 7), std({ color: '#2b3236', roughness: 0.5 }))); g.add(padek(etikete(74, 28, (x) => { x.fillStyle = '#c6d2c4'; x.fillRect(0, 0, 74, 28); x.fillStyle = '#17191a'; x.font = '700 19px monospace'; x.textAlign = 'right'; x.textBaseline = 'middle'; x.fillText('15.2', 70, 15); }, { px: 6 }), 0, 48, 7.7));
  for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) g.add(tinkl(deze(14.5, 12, 5, 2.4), c === 3 ? M.oranzine : M.plastikas, { x: -28 + c * 18.7, y: 18 - r * 17.5, z: 8 })); return g;
}

// Įmontuojama orkaitė: 0 – apačia, priekis į +Z, stiklas šviečia veikdama
export function orkaite() {
  const g = grupe(tinkl(deze(594, 590, 22, 4), M.juodasPl, { y: 297, z: 11 }), tinkl(deze(588, 92, 4, 3), M.chromasM, { y: 542, z: 23 })); g.stiklas = std({ color: '#16130f', roughness: 0.12, metalness: 0.2, emissive: '#ff8a2a', emissiveIntensity: 0 });
  g.add(tinkl(deze(430, 270, 3, 12), g.stiklas, { y: 240, z: 23 }), tinkl(cil(9, 460, 28), M.chromasM, { y: 446, z: 58, rz: T2 }));
  for (const x of [-205, 205]) g.add(tinkl(cil(6, 36, 20), M.chromasM, { x, y: 446, z: 40, rx: T2 }));
  for (const x of [-210, 210]) g.add(tinkl(lenktas([[22, 0], [21, 20, 3], [0, 21]], 48), M.juodasPl, { x, y: 542, z: 25, rx: T2 }), tinkl(deze(3, 17, 2, 0.6), M.plastikas, { x, y: 549, z: 46.4 }));
  g.add(tinkl(deze(120, 34, 1.5, 2), M.juoda, { y: 542, z: 25.4 })); return g;
}
