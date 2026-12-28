// S4 detalės: potinkinis rėmas su bakeliu, pakabinamas puodas, nuotekų dalys. Matmenys mm (piešiniui), siena z = 0, gatavų grindų žyma rėmo y = 0.
import { THREE, v3, grupe, padek, tinkl, cil, deze, loftas, lenktas, sriegis, verzleSesiakampe, plokste } from '../../trimate/formos.js';
import { M, std, fiz, etikete } from '../../trimate/medziagos.js';

const T2 = Math.PI / 2, TAU = Math.PI * 2;
let mm; export const mat = () => (mm ||= {
  remas: std({ color: '#2e5a86', roughness: 0.42, metalness: 0.25 }),
  cinkas: std({ color: '#aeb4b8', metalness: 0.85, roughness: 0.38 }),
  bakelis: fiz({ color: '#dfe3e2', roughness: 0.4, clearcoat: 0.2 }),
  juodasPE: std({ color: '#33373a', roughness: 0.5 }),
  ppPilkas: std({ color: '#8d9194', roughness: 0.55 }),
  oranzine: std({ color: '#e8751a', roughness: 0.45 }),
  gkA: std({ color: '#a7c6b2', roughness: 0.9 }),
  gkB: std({ color: '#c3dccb', roughness: 0.9 }),
  gipsas: std({ color: '#e2ded3', roughness: 0.9 }),
  tarpine: std({ color: '#6b7075', roughness: 0.95 }),
  kepure: std({ color: '#d5452f', roughness: 0.45 }),
  popierius: std({ color: '#fbfaf6', roughness: 0.95 }),
  dezes: std({ color: '#b58a57', roughness: 0.9 }),
  blizgusTepalas: std({ color: '#3f6f7d', roughness: 0.05, metalness: 0.35 }),
  sausaGuma: std({ color: '#141516', roughness: 0.95 }),
});
const sk = (x, y, z, r, m = M.juoda, rz = 0) => tinkl(cil(r, 0.8, 28), m, { x, y, z, rx: T2, rz, seselis: false });
export const atk = (a, b, r, m, seg = 28) => { const d = b.clone().sub(a), o = tinkl(cil(r, d.length(), seg), m); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(v3(0, 1, 0), d.normalize()); return o; };
export const lankstas = (tsk, r, m, seg = 48, itempis = 0.5) => { const c = new THREE.CatmullRomCurve3(tsk, false, 'centripetal', itempis); return grupe(tinkl(new THREE.TubeGeometry(c, seg, r, 22, false), m)); };
const ziedas = (p, r, t, m, rx = 0, ry = 0, rz = 0) => tinkl(new THREE.TorusGeometry(r, t, 10, 40), m, { x: p.x, y: p.y, z: p.z, rx, ry, rz });

// ---- rėmas su bakeliu: kūnas (be kojų). y = 0 – gatavų grindų žyma ----
export function remoKunas() {
  const m = mat(), g = new THREE.Group();
  const prof = (x, y, w, h, z = 62, d = 46) => tinkl(deze(w, h, d, 4), m.remas, { x, y, z });
  for (const x of [-235, 235]) {
    g.add(prof(x, 555, 44, 1150));
    // gatavų grindų žyma ant statramsčio: geltona juosta su brūkšniu
    g.add(tinkl(deze(52, 14, 3, 1), M.geltona, { x, y: 0, z: 87 }), tinkl(deze(52, 2.4, 1, 0.4), M.juodasPl, { x, y: 0, z: 89 }));
    for (let y = 120; y < 1100; y += 110) g.add(sk(x, y, 85.6, 5));
  }
  g.add(prof(0, 1125, 520, 40), prof(0, 590, 430, 36), prof(0, 150, 430, 36, 50, 30));
  // plokštė puodo smeigėms: abiem atstumams po angą
  g.add(tinkl(deze(430, 74, 10, 3), m.cinkas, { y: 320, z: 82 }));
  for (const x of [-115, -90, 90, 115]) g.add(sk(x, 320, 87.5, 8.5), ziedas(v3(x, 320, 87.6), 10, 1.4, M.chromasM));
  // viršutiniai laikikliai prie sienos
  for (const s of [-1, 1]) g.add(tinkl(deze(76, 24, 8, 2), m.cinkas, { x: s * 272, y: 1080, z: 44 }), tinkl(deze(8, 24, 44, 2), m.cinkas, { x: s * 304, y: 1080, z: 24 }), tinkl(deze(56, 62, 6, 2), m.cinkas, { x: s * 300, y: 1080, z: 4 }), sk(s * 300, 1080, 7.6, 7));
  return g;
}
export function bakelis() {
  const m = mat(), g = new THREE.Group();
  g.plast = fiz({ color: '#dfe3e2', roughness: 0.4, clearcoat: 0.2 });
  g.add(tinkl(deze(424, 490, 104, 34), g.plast, { y: 865, z: 96 }));
  // aptarnavimo anga: tamsi niša su kraštu
  const anga = new THREE.Group(); anga.position.set(0, 1000, 148.5); g.add(anga);
  anga.add(tinkl(plokste(246, 164, 4, 10, [{ x: 0, y: 0, w: 226, h: 144 }], 1), m.bakelis, { z: 0 }), tinkl(deze(226, 144, 2, 0.8), M.juodasPl, { z: 0.2, seselis: false }));
  // nuleidimo vožtuvas: cilindras su mygtuku ir strypeliais
  anga.add(tinkl(cil(26, 70, 36), M.plastikas, { x: 8, y: -20, z: 16 }), tinkl(cil(30, 10, 36), M.plastikasPilkas, { x: 8, y: 18, z: 16 }), tinkl(cil(15, 14, 30), M.chromas, { x: 8, y: -52, z: 16 }));
  for (const x of [56, 84]) anga.add(tinkl(cil(4.5, 26, 16), M.chromasM, { x, y: 22, z: 12, rx: T2 }), sk(x, 22, 25.6, 5.2, M.plastikas));
  // nuleidimo mygtukas vožtuvo priekyje (kol nėra plokštelės)
  anga.add(tinkl(cil(21, 8, 32), M.plastikasPilkas, { x: 8, y: -12, z: 40, rx: T2 }), tinkl(cil(15, 8, 32), M.melyna, { x: 8, y: -12, z: 43, rx: T2 }));
  // pripildymo plūdė
  anga.add(tinkl(cil(20, 46, 24), M.plastikasPilkas, { x: 92, y: -36, z: 10 }));
  return g;
}
// Kampinis ventilis bakelio viduje: rankenėlė sukasi aplink Z
export function bakelioVentilis() {
  const g = grupe(tinkl(cil(14, 30, 28), M.zalvaris, { rx: T2 }), tinkl(cil(9, 34, 24), M.chromasM, { x: -26, rz: T2 }), tinkl(verzleSesiakampe(22, 10, 8), M.chromasM, { x: -34, rz: -T2 }));
  const r = grupe(tinkl(cil(10, 10, 24), M.chromas, { rx: T2 }), tinkl(deze(46, 11, 8, 3), M.melyna, { z: 8 }));
  r.position.z = 19; g.add(r); g.rankena = r; return g;
}
// Nuleidimo vamzdis nuo bakelio į puodą (rėmo koordinatėmis)
export function nuleidimoVamzdis() {
  return grupe(tinkl(cil(33, 30, 32), M.plastikas, { y: 612, z: 92 }), lankstas([v3(0, 618, 92), v3(0, 470, 92), v3(0, 395, 96), v3(0, 362, 122), v3(0, 360, 162)], 23, M.plastikas), ziedas(v3(0, 360, 160), 24, 3, M.plastikasPilkas), sk(0, 360, 162.2, 19));
}
export function smeige(x) {
  return grupe(tinkl(cil(6, 70, 20), M.chromasM, { x, y: 320, z: 118, rx: T2 }), tinkl(sriegis(6.5, 82, 2, 0.8, 24), M.chromas, { x, y: 320, z: 152, rx: T2 }), tinkl(verzleSesiakampe(19, 9, 6.4), M.chromasM, { x, y: 320, z: 88, rx: T2 }));
}
export const dangtelisS = (x) => grupe(tinkl(cil(10, 48, 24), mat().kepure, { x, y: 320, z: 216, rx: T2 }), tinkl(cil(12, 6, 24), mat().kepure, { x, y: 320, z: 194, rx: T2 }));
export const dangteliaiV = () => grupe(tinkl(cil(30, 18, 32), mat().kepure, { y: 360, z: 168, rx: T2 }), tinkl(cil(52, 18, 36), mat().kepure, { y: 220, z: 176, rx: T2 }));
export function laikiklisA(uzdarytas) {
  const m = mat(), g = grupe(tinkl(deze(30, 60, 18, 3), m.cinkas, { y: 156, z: 72 }), tinkl(deze(22, 14, 66, 3), m.cinkas, { y: 168, z: 100 }));
  if (uzdarytas) g.add(ziedas(v3(0, 220, 128), 49, 6, m.cinkas), tinkl(deze(34, 18, 20, 4), M.geltona, { y: 274, z: 128 }));
  else g.add(tinkl(new THREE.TorusGeometry(49, 6, 10, 40, Math.PI), m.cinkas, { y: 220, z: 128, rz: Math.PI }), tinkl(new THREE.TorusGeometry(49, 6, 10, 24, Math.PI / 2), m.cinkas, { x: -17.5, y: 257.5, z: 128, rz: Math.PI * (140 / 180) }), tinkl(cil(8, 20, 20), M.chromasM, { x: -49, y: 220, z: 128, rx: T2 }));
  return g;
}
// ---- pakabinamas puodas. z = 0 – nugara (prie plytelių), y = 400 – viršaus briauna ----
export function puodas() {
  const k = M.keramika, g = new THREE.Group();
  // horizontalūs pjūviai: [a, priekis, y]; nugara plokščia
  const z = (a, pr, y, galas = 0) => (t) => { const q = t * TAU, c = Math.cos(q), s = Math.sin(q); const x = a * Math.sign(c) * Math.abs(c) ** 0.72; const zz = s >= 0 ? galas + (pr - galas) * (0.34 + 0.66 * Math.abs(s) ** 0.9) : galas + (pr - galas) * 0.34 * (1 - Math.abs(s) ** 0.07); return [x, y, zz]; };
  const eil = [
    z(60, 90, 98), z(128, 250, 120), z(160, 390, 180), z(176, 480, 260), z(184, 528, 340), z(186, 540, 386), z(183, 537, 398),
    z(150, 500, 400, 92), z(140, 488, 392, 100), z(122, 455, 340, 130), z(90, 390, 285, 170), z(45, 300, 250, 215),
  ];
  g.add(tinkl(loftas(eil, { seg: 72, luzis: 55 }), k));
  // vanduo dubenyje
  const v = tinkl(new THREE.CircleGeometry(1, 48), M.vanduo, { y: 281, z: 285, rx: -T2, seselis: false }); v.scale.set(80, 92, 1); g.add(v); g.vanduo = v;
  // sėdynė: ovalus žiedas su lankstais
  const ov = (a, b, y) => (t) => [a * Math.cos(t * TAU), y, 322 - b * Math.sin(t * TAU)];
  g.add(tinkl(loftas([ov(180, 204, 402), ov(182, 207, 414), ov(176, 201, 419), ov(128, 156, 418), ov(122, 150, 412), ov(126, 154, 402)], { seg: 72, luzis: 40, uzdaras: true }), M.plastikas));
  for (const x of [-80, 80]) g.add(tinkl(cil(14, 34, 24), M.chromas, { x, y: 416, z: 118, rz: T2 }));
  // nugaros angos: smeigėms, nuleidimui, nuotekoms (matyti, kai puodas apsuktas)
  for (const x of [-90, 90]) g.add(sk(x, 320, -1, 11), ziedas(v3(x, 320, -1), 13, 2, M.plastikasPilkas));
  g.add(sk(0, 360, -1.5, 26), sk(0, 220, -1.5, 52), ziedas(v3(0, 220, -1.5), 54, 3, M.plastikasPilkas), ziedas(v3(0, 360, -1.5), 28, 2.5, M.plastikasPilkas));
  return g;
}
export function puodoVerzles() {
  const g = new THREE.Group();
  for (const s of [-1, 1]) g.add(tinkl(cil(17, 4, 28), M.chromasM, { x: s * 184, y: 310, z: 80, rz: T2 }), tinkl(verzleSesiakampe(19, 12, 6), M.chromas, { x: s * 186, y: 310, z: 80, rz: -s * T2 }), tinkl(sriegis(5.5, 14, 1.75, 0.7, 20), M.chromasM, { x: s * 196, y: 310, z: 80, rz: -s * T2 }));
  return g;
}
export const itrukimas = () => grupe(lankstas([v3(-182, 372, 120), v3(-185, 345, 150), v3(-182, 330, 140), v3(-186, 300, 185), v3(-176, 262, 225), v3(-178, 240, 260)], 2.2, M.juoda, 60, 0.1));
export function tarpine() {
  return grupe(tinkl(plokste(352, 290, 5, 90, [{ x: -90, y: 68, r: 12 }, { x: 90, y: 68, r: 12 }, { x: 0, y: 108, r: 28 }, { x: 0, y: -32, r: 56 }], 0.8), mat().tarpine, { y: 252 }));
}
export function atvamzdziai(sausos) {
  const m = mat(), g = grupe(tinkl(cil(22, 62, 32), M.plastikas, { y: 360, z: 214, rx: T2 }), tinkl(cil(45, 62, 36), M.plastikas, { y: 220, z: 214, rx: T2 }), sk(0, 360, 245.6, 18), sk(0, 220, 245.6, 40));
  const gum = sausos ? m.sausaGuma : m.blizgusTepalas;
  g.add(ziedas(v3(0, 360, 228), 23.5, 4, gum, sausos ? 0.28 : 0, sausos ? 0.3 : 0), ziedas(v3(0, 220, 228), 46.5, 5, gum, sausos ? -0.22 : 0, sausos ? 0.2 : 0));
  return g;
}
export function plokstele() {
  const g = grupe(tinkl(deze(246, 164, 11, 8), M.plastikas), tinkl(cil(40, 5, 48), M.plastikasPilkas, { x: -44, z: 6, rx: T2 }), tinkl(cil(37, 7, 48), M.chromas, { x: -44, z: 7, rx: T2 }), tinkl(cil(28, 5, 40), M.plastikasPilkas, { x: 52, z: 6, rx: T2 }), tinkl(cil(25, 7, 40), M.chromas, { x: 52, z: 7, rx: T2 }));
  return g;
}
export const angosDezute = () => grupe(tinkl(plokste(232, 150, 40, 6, [{ x: 0, y: 0, w: 214, h: 132 }], 1), M.plastikasPilkas), tinkl(plokste(256, 174, 4, 10, [{ x: 0, y: 0, w: 214, h: 132 }], 1), M.plastikasPilkas, { z: 38 }));
export function pakuote() {
  const m = mat(), g = grupe(tinkl(deze(520, 140, 260, 6), m.dezes, { y: 70 }), tinkl(deze(524, 6, 40, 2), std({ color: '#8e6a40', roughness: 0.9 }), { y: 141 }));
  const e = etikete(250, 110, (x, w, h) => { x.fillStyle = '#fdfdfa'; x.fillRect(0, 0, w, h); x.fillStyle = '#1f2629'; x.font = '700 22px sans-serif'; x.fillText('Potinkinis rėmas', 10, 30); x.font = '600 18px sans-serif'; x.fillText('pakabinamam WC, 112 cm', 10, 60); x.font = '400 16px sans-serif'; x.fillText('bakelis 12 cm · modelis A-112', 10, 90); }, { px: 3 });
  e.rotation.x = -T2; e.position.set(-60, 144.5, 25); g.add(e);
  return g;
}
export const instrukcija = () => { const g = grupe(tinkl(deze(150, 200, 8, 2), M.plastikas), tinkl(deze(150, 46, 1, 0.4), mat().remas, { y: 77, z: 4.6 })); for (let i = 0; i < 6; i++) g.add(tinkl(deze(110, 5, 1, 0.4), M.juodasPl, { y: 30 - i * 20, z: 4.6 })); return g; };
export function greztuvas() {
  const m = mat();
  return grupe(tinkl(deze(150, 62, 52, 16), M.raudona), tinkl(cil(22, 40, 32), M.juodasPl, { x: 95, rz: -T2 }), tinkl(cil(13, 24, 6), M.chromasM, { x: 126, rz: -T2 }), tinkl(cil(5, 92, 20), M.plienas, { x: 182, rz: -T2 }), tinkl(new THREE.TorusGeometry(5.4, 1.6, 8, 24), m.cinkas, { x: 170, ry: T2 }), tinkl(deze(38, 96, 34, 10), M.juodasPl, { x: -34, y: -68, rz: -0.22 }), tinkl(deze(70, 34, 46, 8), M.raudona, { x: -52, y: -122 }), tinkl(deze(10, 22, 10, 3), M.geltona, { x: 2, y: -38 }));
}
export function ieskiklis() {
  const g = grupe(tinkl(deze(82, 170, 30, 16), M.geltona), tinkl(deze(60, 54, 3, 2), std({ color: '#20343a', roughness: 0.2 }), { y: 30, z: 16 }), tinkl(cil(11, 5, 24), M.juodasPl, { y: -30, z: 16, rx: T2 }), tinkl(deze(46, 10, 3, 1), M.juodasPl, { y: -58, z: 16 }));
  for (const [x, sp] of [[-16, '#2bb24c'], [0, '#e8a21a'], [16, '#d5362a']]) g.add(tinkl(cil(5.5, 3, 20), std({ color: sp, roughness: 0.3 }), { x, y: 68, z: 16, rx: T2 }));
  return g;
}
export function varztai() {
  const m = mat(), g = new THREE.Group();
  for (const [x, rz] of [[-22, 0.08], [22, -0.12]]) g.add(padek(grupe(tinkl(verzleSesiakampe(17, 11, 0, true), M.chromasM, { y: 36 }), tinkl(cil(13, 3, 28), M.chromasM, { y: 33 }), tinkl(cil(5, 70, 20), m.cinkas), tinkl(cil(8, 46, 20), m.kepure, { y: -14 }), tinkl(sriegis(5.4, 24, 2.4, 1.1, 16), m.cinkas, { y: -52 })), x, 0, 0, 0, 0, rz));
  return g;
}
export function galvute() { return grupe(tinkl(cil(15, 3, 28), M.chromasM, { rx: T2 }), tinkl(verzleSesiakampe(18, 11, 0, true), M.chromas, { z: 1.5, rx: T2 })); }
export function verzliaraktis() {
  const s = new THREE.Shape(); s.moveTo(-9, -110); s.lineTo(-9, 44); s.quadraticCurveTo(-26, 52, -24, 74); s.quadraticCurveTo(-22, 90, -10, 94); s.lineTo(-8, 70); s.lineTo(8, 70); s.lineTo(10, 94); s.quadraticCurveTo(22, 90, 24, 74); s.quadraticCurveTo(26, 52, 9, 44); s.lineTo(9, -110); s.quadraticCurveTo(0, -122, -9, -110);
  const g = new THREE.ExtrudeGeometry(s, { depth: 8, bevelEnabled: true, bevelSize: 1.2, bevelThickness: 1.2, bevelSegments: 3, curveSegments: 16 }); g.translate(0, 0, -4);
  return grupe(tinkl(g, M.chromasM), tinkl(new THREE.TorusGeometry(17, 7, 8, 12), M.chromasM, { y: -128 }));
}
export function laikrodis() {
  const c = etikete(96, 96, (x, w, h) => { x.translate(w / 2, h / 2); x.fillStyle = '#fdfdfb'; x.beginPath(); x.arc(0, 0, 46, 0, TAU); x.fill(); x.strokeStyle = '#1f2629'; for (let i = 0; i < 60; i += 5) { const a = (i / 60) * TAU; x.lineWidth = i % 15 ? 1.4 : 3; x.beginPath(); x.moveTo(40 * Math.sin(a), -40 * Math.cos(a)); x.lineTo(45 * Math.sin(a), -45 * Math.cos(a)); x.stroke(); } x.lineWidth = 4; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -30); x.moveTo(0, 0); x.lineTo(34, 0); x.stroke(); }, { px: 3 });
  c.position.z = 14; return grupe(tinkl(cil(54, 24, 48), mat().kepure, { rx: T2 }), c, tinkl(cil(7, 20, 20), M.chromas, { y: 62 }));
}
export const tepalas = () => grupe(tinkl(lenktas([[0, 0], [27, 0, 4], [30, 70, 6], [16, 92, 4], [13, 100], [0, 100]], 40), M.plastikas), tinkl(cil(14, 22, 28), M.raudona, { y: 108 }), tinkl(cil(30.4, 40, 40), mat().remas, { y: 40 }));
export function servetele() { return grupe(tinkl(deze(90, 90, 7, 3), mat().popierius), tinkl(deze(88, 1.4, 1, 0.4), M.plastikasPilkas, { z: 4 })); }
