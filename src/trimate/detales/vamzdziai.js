// S2 detalės: daugiasluoksnis vamzdis, presuojama mova, užveržiama jungtis, čiaupai, įrankiai. mm.
import { THREE, v3, grupe, padek, tinkl, cil, deze, loftas, lenktas, sukinys, sriegis, verzleSesiakampe, plokste } from '../formos.js';
import { M, std, fiz, drobe, tekst, etikete } from '../medziagos.js';
const T2 = Math.PI / 2, TAU = Math.PI * 2;
let mm; const mat = () => (mm ||= (() => {
  // užrašas ant vamzdžio: išgalvota „A sistema“, tikrų prekės ženklų nenaudojame
  const c = drobe(2048, 128, (x) => { x.fillStyle = '#f4f3ee'; x.fillRect(0, 0, 2048, 128); x.fillStyle = '#23282b'; x.font = '600 25px sans-serif'; x.textBaseline = 'middle'; x.fillText('A sistema   PE-RT/Al/PE-RT   16 × 2   10 bar   95 °C', 60, 64); x.fillText('A sistema   PE-RT/Al/PE-RT   16 × 2   10 bar   95 °C', 1084, 64); });
  return { vamzdis: fiz({ map: tekst(c), roughness: 0.42, clearcoat: 0.12, clearcoatRoughness: 0.4 }), pe: std({ color: '#f4f3ee', roughness: 0.45, side: 2 }), al: std({ color: '#aeb4b8', metalness: 0.9, roughness: 0.35, side: 2 }), balta: std({ color: '#ffffff', roughness: 0.9 }), nerud: std({ color: '#ccd0d2', metalness: 1, roughness: 0.2 }), nerudS: std({ color: '#ccd0d2', metalness: 1, roughness: 0.2, transparent: true, opacity: 0.28, depthWrite: false }), zalsv: std({ color: '#2c7f6d', roughness: 0.4 }), raud: std({ color: '#b5402f', roughness: 0.42 }), gipsas: std({ color: '#f0eee8', roughness: 0.9 }) };
})());

// Vamzdis 16 × 2 palei tašką grąžinančią funkciją f(u∈[0,L]) → [x, y, kryptis]. a/b – pjūvio kampai, ka/kb – ar kalibruoti galai.
export function vamzdis16(f, L, { a = 0, b = 0, ka = true, kb = true, luzis = null, zyme = [], n = 120, u0 = 0 } = {}) {
  const g = new THREE.Group(), m = mat(), R = 8;
  const ziedas = (u, r, kreiv = 0, suplotas = 0) => { const [x, y, k] = f(u), dx = Math.cos(k), dy = Math.sin(k); let p = 1, q = 1; if (luzis) { const w = Math.exp(-(((u - luzis.u) / 13) ** 2)); p = 1 - 0.62 * w; q = 1 + 0.32 * w; } q *= 1 + suplotas; p *= 1 - suplotas; const tg = Math.tan((kreiv * Math.PI) / 180);
    return (t) => { const c = r * Math.cos(t * TAU) * p, s = r * Math.sin(t * TAU) * q, o = tg * c; return [x - dy * c + dx * o, y + dx * c + dy * o, s]; }; };
  const us = []; for (let i = 0; i <= n; i++) us.push((i / n) * L);
  const kr = (u) => (u < 14 ? a * (1 - u / 14) : u > L - 14 ? b * (1 - (L - u) / 14) : 0), su = (u) => (!ka && u < 12 ? 0.07 * (1 - u / 12) : !kb && u > L - 12 ? 0.07 * (1 - (L - u) / 12) : 0);
  const eil = [...new Set([0, 3, 7, 12, 14, L - 14, L - 12, L - 7, L - 3, L, ...us])].sort((x, y) => x - y).filter((u) => u >= 0 && u <= L);
  const isor = loftas(eil.map((u) => ziedas(u, R, kr(u), su(u))), { seg: 36, luzis: 180 }), uv = isor.attributes.uv; // užrašas eina išilgai
  for (let i = 0; i < eil.length; i++) for (let j = 0; j < 36; j++) uv.setXY(i * 36 + j, (eil[i] + u0) / 320, 1 - (((j / 36) * 1.6 + 0.1) % 1.6));
  g.add(tinkl(isor, m.vamzdis));
  for (const [u, kamp, kal, z] of [[0, a, ka, 1], [L, b, kb, -1]]) { // galas: PE, aliuminis, PE, nuožula, vidus
    const s = kal ? 0 : 0.07, zd = (r1, r2, mt, d = 0) => tinkl(loftas([ziedas(u, r1, kamp, s), ziedas(u + z * d, r2, kamp, s)], { seg: 48, luzis: 180 }), mt, { seselis: false });
    g.add(zd(R, 7, m.pe), zd(7, 6.6, m.al)); if (kal) g.add(zd(6.6, 6, m.pe, 2.2)); else { g.add(zd(6.6, 6, m.pe)); for (const t of [0.12, 0.37, 0.8]) { const q = ziedas(u, 6.1, kamp, s)(t); g.add(tinkl(new THREE.TorusGeometry(1.5, 0.22, 5, 10, 3.6), m.pe, { x: q[0] - z * 0.4, y: q[1], z: q[2], rx: t * 9, seselis: false })); } }
    const v = tinkl(loftas([ziedas(u + z * (kal ? 2.2 : 0), 6, kamp, s), ziedas(u + z * 26, 6)], { seg: 36, luzis: 180 }), m.pe, { seselis: false }); g.add(v); const [x, y, k] = f(u + z * 24); const d = tinkl(new THREE.CircleGeometry(6, 24), M.juoda, { x, y, seselis: false }); d.rotation.set(0, z * -T2, 0); d.rotation.order = 'ZYX'; d.rotation.z = k; g.add(d); d.material = std({ color: '#3c3a36', roughness: 1, side: 2 });
  }
  for (const u of zyme) g.add(tinkl(loftas([ziedas(u - 0.6, R + 0.06), ziedas(u + 0.6, R + 0.06)], { seg: 36, luzis: 180 }), M.juodasPl, { seselis: false }));
  return g;
}
export const tiesus16 = (L, o) => vamzdis16((u) => [u, 0, 0], L, { n: 12, ...o });

// Presuojama mova: ašis X, centras 0. Pusė „K“ – kairė. busena: null | 'U16' | kita
export function mova() {
  const g = new THREE.Group(), m = mat(); g.add(tinkl(lenktas([[4.4, -3], [11, -3, 0.8], [11, 3, 0.8], [4.4, 3], [4.4, -3]], 56), M.zalvaris, { rz: T2 }));
  g.dalys = {};
  for (const [k, z] of [['K', -1], ['D', 1]]) {
    const p = new THREE.Group(); if (z < 0) p.rotation.y = Math.PI; g.add(p);
    p.add(tinkl(lenktas([[4.4, 0], [5.9, 0], [5.9, 4], [5.6, 4.5], [5.9, 5], [5.9, 9], [5.2, 9], [5.2, 11], [5.9, 11], [5.9, 16], [5.2, 16], [5.2, 18], [5.9, 18], [5.9, 23], [5.4, 26, 1], [4.4, 26], [4.4, 0]], 40), M.zalvaris, { x: 3, rz: -T2, seselis: false }));
    for (const x of [13, 20]) p.add(tinkl(new THREE.TorusGeometry(5.35, 0.85, 10, 36), M.guma, { x, ry: T2, seselis: false }));
    // žiedas su trimis kontrolinėmis angomis
    for (let i = 0; i < 3; i++) { const s = new THREE.Shape(), a = i * TAU / 3 - TAU / 3 + 0.36 + (z > 0 ? Math.PI - 0.35 : 0.35), b = a + TAU / 3 - 0.72; s.absarc(0, 0, 10.6, a, b, false); s.absarc(0, 0, 8.25, b, a, true); s.closePath(); const q = new THREE.ExtrudeGeometry(s, { depth: 5.2, bevelEnabled: true, bevelSize: 0.25, bevelThickness: 0.25, bevelOffset: -0.25, bevelSegments: 2, curveSegments: 14 }); p.add(tinkl(q, k === 'K' ? M.juodasPl : M.juodasPl, { x: 3.2, ry: T2 })); }
    p.add(tinkl(lenktas([[8.25, 8.6], [10.6, 8.6, 0.3], [10.6, 10.2, 0.3], [8.25, 10.2], [8.25, 8.6]], 48), M.juodasPl, { rz: -T2 }));
    const iv = (prof) => tinkl(sukinys(prof, 64, 24), m.nerud, { rz: -T2 }), lyg = [[8.2, 10], [9.1, 10], [9.1, 29], [9.5, 29.7], [9.5, 30.3], [8.6, 30.6], [8.2, 30], [8.2, 10]];
    const U = [[8, 10], [9.1, 10], [9.1, 11.6], [8.2, 12.3], [8.2, 15.8], [9.25, 16.6], [9.25, 18.4], [8.2, 19.2], [8.2, 22.7], [9.1, 23.4], [9.1, 29], [9.5, 29.7], [9.5, 30.3], [8.6, 30.6], [8, 30], [8, 10]];
    const X = [[8, 10], [9.1, 10], [9.1, 13], [8.7, 15], [9.6, 17], [8.5, 18], [8.5, 25], [10, 26.2], [9.1, 27.5], [9.1, 29], [9.5, 29.7], [9.5, 30.3], [8.6, 30.6], [8, 30], [8, 10]];
    const v = { lyg: iv(lyg), U16: iv(U), kita: iv(X) }; Object.values(v).forEach((o) => p.add(o)); g.dalys[k] = v;
    if (k === 'D') { const e = etikete(11, 4.4, (x) => { x.fillStyle = '#2b3134'; x.font = '700 3.2px sans-serif'; x.textBaseline = 'middle'; x.textAlign = 'center'; x.fillText('U 16×2', 5.5, 2.3); }, { px: 30 }); e.position.set(20, 0, 9.18); p.add(e); g.uzr = e; }
  }
  g.busena = (k, b) => { const v = g.dalys[k]; v.lyg.visible = !b; v.U16.visible = b === 'U16'; v.kita.visible = !!b && b !== 'U16'; if (k === 'D') g.uzr.visible = !b; };
  g.skaidri = (t) => { for (const v of Object.values(g.dalys)) for (const o of Object.values(v)) { o.material = t ? m.nerudS : m.nerud; o.castShadow = !t; } if (t) g.uzr.visible = false; };
  g.busena('K', null); g.busena('D', null); return g;
}
// Užveržiama jungtis: ašis Y, vamzdis ateina iš apačios; 0 – vamzdžio atrama. Naujas ventilis virš jos.
export const verzleB = () => grupe(tinkl(verzleSesiakampe(25, 15, 11), M.chromas), tinkl(lenktas([[8.3, 0], [11, 0], [11.5, -4, 1.5], [9.4, -7, 1], [8.3, -7], [8.3, 0]], 56), M.chromas));
export function ziedas() { const s = new THREE.Shape(), a = 0.13; s.absarc(0, 0, 10.4, a, TAU - a, false); s.absarc(0, 0, 8.1, TAU - a, a, true); s.closePath(); return grupe(tinkl(new THREE.ExtrudeGeometry(s, { depth: 6, bevelEnabled: true, bevelSize: 0.6, bevelThickness: 0.9, bevelOffset: -0.6, bevelSegments: 3, curveSegments: 40 }), M.zalvaris, { rx: -T2 })); }
const KAKL = 18;
export function ventilis() {
  const g = new THREE.Group();
  g.add(tinkl(lenktas([[4.2, -22], [5.2, -22, 0.6], [5.9, -20], [5.9, -13], [5.2, -13], [5.2, -11], [5.9, -11], [5.9, -7], [5.2, -7], [5.2, -5], [5.9, -5], [5.9, 0], [4.2, 0], [4.2, -22]], 40), M.zalvaris), tinkl(new THREE.TorusGeometry(5.35, 0.85, 10, 36), M.guma, { y: -12, rx: T2 }), tinkl(new THREE.TorusGeometry(5.35, 0.85, 10, 36), M.guma, { y: -6, rx: T2 }));
  g.add(tinkl(sriegis(10.6, 12, 1.4, 0.8), M.zalvaris, { y: -4 }), tinkl(verzleSesiakampe(24, 11, 8), M.zalvaris, { y: 8.4 }));
  g.sriegis = grupe(tinkl(sriegis(9.6, 9, 1.8, 0.8), M.zalvaris, { y: 19 })); g.sand = grupe(...[20.2, 22, 23.8].map((y, i) => tinkl(new THREE.TorusGeometry(9.7, 0.75, 7, 40), std({ color: '#f7f5ef', roughness: 0.95 }), { y, rx: T2 + (i - 1) * 0.07 }))); g.add(g.sriegis, g.sand);
  const k = new THREE.Group(); k.position.y = 27 + KAKL; g.add(k, tinkl(lenktas([[8, 26], [12.5, 26, 0.8], [12.5, 29, 0.8], [10.8, 30.5], [10.8, 27 + KAKL + 1], [8, 27 + KAKL + 1], [8, 26]], 48), M.chromas)); // kaklelis: prie veržlės telpa du raktai; korpusas: ašis Y, snapas į priekį
  k.add(tinkl(lenktas([[8, 0], [14, 0, 1], [14, 10, 2], [12, 13, 1], [12, 34, 2], [15, 38, 2], [15, 46, 2], [9, 50, 2], [0, 50]], 56), M.chromas));
  k.add(tinkl(lenktas([[0, -45], [27, -45], [27, -43.5, 1], [23, -39, 4], [11, -36, 2], [9, -30, 2], [9, 0], [0, 0]], 56), M.chromas, { y: 24, rx: T2 }));
  const sn = new THREE.CatmullRomCurve3([v3(0, 24, 6), v3(0, 25, 34), v3(0, 21, 56), v3(0, 6, 66), v3(0, -6, 67)]); k.add(tinkl(new THREE.TubeGeometry(sn, 60, 8.4, 28), M.chromas), tinkl(lenktas([[6.5, -9], [10, -9, 0.8], [10, 3, 1], [6.5, 4], [6.5, -9]], 48), M.chromas, { y: -6, z: 67, seselis: true }), tinkl(cil(6.6, 0.5, 28), M.juoda, { y: -14, z: 67, seselis: false }));
  const r = grupe(tinkl(cil(7, 10, 32), M.chromas, { y: 5 }), tinkl(deze(12, 7, 46, 3), M.chromas, { y: 12, z: 16 })); r.position.y = 50; k.add(r); g.rankena = r; g.add(k); return g;
}
export const SNAPAS = { y: 27 + KAKL - 15, z: 67 };
// Linijos rutulinis ventilis: ašis X
export function rutulinis() {
  const g = grupe(tinkl(verzleSesiakampe(26, 13, 8), M.chromasM, { x: -33, rz: -T2 }), tinkl(verzleSesiakampe(26, 13, 8), M.chromasM, { x: 20, rz: -T2 }), tinkl(lenktas([[8, -21], [12, -21], [17, -12, 5], [17, 12, 5], [12, 21], [8, 21], [8, -21]], 56), M.chromasM, { rz: -T2 }), tinkl(cil(6, 14, 28), M.chromasM, { z: 20, rx: T2 }));
  const r = new THREE.Group(); r.position.z = 28; r.add(tinkl(deze(84, 13, 3.4, 1.5), M.raudona, { x: 32 }), tinkl(verzleSesiakampe(9, 5, 2), M.plienas, { rx: T2 })); g.add(r); g.rankena = r; return g;
}
// Žemiausias čiaupas: trišakis, atšaka žemyn, maišinis čiaupas su snapu
export function zemasCiaupas(h = 210) {
  const g = grupe(tinkl(lenktas([[8, -24], [13, -24, 1], [13, 24, 1], [8, 24], [8, -24]], 48), M.zalvaris, { rz: T2 }), tinkl(cil(13, 22, 40), M.zalvaris, { y: -14 }), padek(tiesus16(h - 10), 0, -22, 0, 0, 0, -T2));
  const k = grupe(tinkl(verzleSesiakampe(24, 14, 8), M.chromasM, { y: 14 }), tinkl(lenktas([[0, -18], [12, -18, 2], [13, 14, 2], [0, 14]], 48), M.chromas), tinkl(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([v3(0, 0, 8), v3(0, 0, 34), v3(0, -8, 50), v3(0, -26, 54)]), 50, 7.6, 24), M.chromas), tinkl(cil(9.4, 10, 36), M.chromas, { y: -24, z: 54 }), tinkl(cil(6.4, 0.5, 28), M.juoda, { y: -29.1, z: 54, seselis: false }));
  const r = grupe(tinkl(cil(5, 12, 24), M.chromas, { rx: T2, z: 6 }), tinkl(deze(46, 9, 6, 2.6), M.melyna, { z: 13 })); r.position.set(0, 4, 13); k.add(r); g.rankena = r; k.position.y = -h - 22; g.add(k); g.snapas = v3(0, -h - 52, 54); return g;
}
export const akle16 = () => grupe(tinkl(lenktas([[8.2, 0], [10.6, 0, 0.6], [10.6, 18, 1.5], [7, 22, 1.5], [0, 22]], 48), M.zalvaris, { rz: -T2 }), tinkl(sukinys([[8.2, 3], [11, 3], [11, 5], [8.2, 5]], 48), M.zalvaris, { rz: -T2 }));
// Laikiklis: ašis X, vamzdis 45 mm nuo sienos
export function laikiklis(z = 45) {
  const s = new THREE.Shape(), a = 0.62; s.absarc(0, 0, 10.6, T2 + a - Math.PI / 2 + 0.35, TAU + T2 - a - Math.PI / 2 - 0.35, false); s.absarc(0, 0, 8.3, TAU + T2 - a - Math.PI / 2 - 0.35, T2 + a - Math.PI / 2 + 0.35, true); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: 12, bevelEnabled: true, bevelSize: 0.5, bevelThickness: 0.5, bevelOffset: -0.5, bevelSegments: 2, curveSegments: 30 }); g.translate(0, 0, -6);
  const m = std({ color: '#5d6468', roughness: 0.5 }); // atviras į priekį
  return grupe(padek(grupe(tinkl(g, m)), 0, 0, 0, 0, -T2, 0), tinkl(deze(12, 14, z - 11, 1.5), m, { z: -(z - 11) / 2 - 10 }), tinkl(deze(16, 30, 4, 1.4), m, { z: -z + 2.5 }));
}
// ---- įrankiai ----
const isp = (pts, d, m, o = {}) => { const s = new THREE.Shape(); s.moveTo(...pts[0]); for (const p of pts.slice(1)) p.length === 2 ? s.lineTo(...p) : s.quadraticCurveTo(...p); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: d - 2, bevelEnabled: true, bevelSize: 1, bevelThickness: 1, bevelSegments: 3, curveSegments: 16 }); g.translate(0, 0, -d / 2 + 1); return tinkl(g, m, o); };
export function zirkles() { // 0 – pjovimo vieta
  const g = new THREE.Group(), a = new THREE.Group(), b = new THREE.Group(), m = mat();
  a.add(isp([[-15, 6], [15, 6], [22, -6, 15, -20], [12, -60], [16, -110, 10, -160], [-4, -160], [-6, -110, -6, -60], [-24, -14, -15, 6]].map((p) => p), 16, m.raud), tinkl(new THREE.TorusGeometry(10.5, 3, 10, 30, Math.PI), M.plienas, { y: 3, rz: Math.PI }));
  b.add(isp([[-6, 0], [6, 0], [8, 26], [0, 34, -10, 22]], 2.4, M.plienas, { y: 8 }), isp([[8, 4], [26, -10, 30, -60], [44, -112, 40, -152], [28, -154], [28, -110, 16, -58], [2, -14]], 14, M.juodasPl)); b.position.x = 6; g.add(a, b); g.peilis = b; g.rotation.z = 0; return g;
}
export function kalibratorius() { return grupe(tinkl(lenktas([[0, 0], [3.4, 0], [5.9, 4, 1], [5.9, 26], [8.4, 29], [8.4, 33], [0, 33]], 40), M.plienas), ...[0, 1, 2].map((i) => padek(tinkl(deze(1, 26, 12.6, 0.3), M.plienas, { y: 15 }), 0, 0, 0, 0, i * Math.PI / 3, 0)), tinkl(lenktas([[0, 33], [15, 33, 2], [17, 40, 3], [13, 52, 6], [13, 76, 6], [18, 92, 6], [15, 100, 4], [0, 100]], 48), mat().zalsv)); }
export function spyruokle(L = 300) { const kr = []; const n = 60; for (let i = 0; i <= n * 10; i++) { const a = (i / 10) * TAU; kr.push(v3(4.7 * Math.cos(a), (i / (n * 10)) * L, 4.7 * Math.sin(a))); } const k = new THREE.CatmullRomCurve3(kr); return grupe(tinkl(new THREE.TubeGeometry(k, n * 14, 1.1, 6), M.plienas), tinkl(new THREE.TorusGeometry(8, 1.6, 10, 30), M.plienas, { y: L + 8 })); }
export function presas() { // 0 – žiaunų centras, ašis X (vamzdis), kotas atgal +Z
  const g = new THREE.Group(), m = mat(), z = [];
  for (const s of [1, -1]) { const q = new THREE.Group(); q.position.set(0, 0, 34); q.add(padek(grupe(isp([[-10, 1.2], [-10.6, 10.6, 0, 11.4], [10.6, 10.6, 10, 1.2], [30, 2], [40, 14, 34, 26], [10, 26, -18, 20], [-22, 8, -20, 1.2]].map((p) => p), 15, M.plienas)), 0, 0, -34, 0, -T2, 0)); q.scale.y = s; g.add(q); z.push(q); }
  g.add(tinkl(deze(26, 46, 34, 5), M.juodasPl, { z: 70 }), tinkl(lenktas([[0, 84], [20, 84, 3], [22, 96, 3], [22, 200, 5], [28, 206, 5], [28, 262, 8], [0, 262]], 48), m.raud, { rx: T2 }), tinkl(deze(24, 96, 40, 9), M.juodasPl, { y: -58, z: 178, rx: 0.16 }), tinkl(deze(34, 34, 76, 6), M.juodasPl, { y: -112, z: 184 }), tinkl(deze(8, 14, 9, 2.5), M.juoda, { y: -32, z: 152 }));
  g.prad = (k) => { z[0].rotation.x = -k * 0.3; z[1].rotation.x = k * 0.3; }; return g;
}
export function pompa() {
  const g = new THREE.Group(), md = std({ color: '#2d5f9a', roughness: 0.42 });
  g.add(tinkl(deze(300, 12, 150, 5), md, { y: 8 }), ...[[-146, 0, 8, 150], [146, 0, 8, 150], [0, -71, 300, 8], [0, 71, 300, 8]].map(([x, z, w, d]) => tinkl(deze(w, 120, d, 3), md, { x, z, y: 66 })), tinkl(new THREE.PlaneGeometry(286, 136), M.vanduo, { y: 92, rx: -T2, seselis: false }));
  g.add(tinkl(deze(150, 9, 44, 3), M.plienas, { x: 65, y: 130 }), tinkl(cil(17, 74, 40), M.plienas, { x: 30, y: 168 }), tinkl(cil(6, 60, 24), M.chromas, { x: 30, y: 222 }));
  const s = grupe(tinkl(cil(8.5, 250, 24), M.plienas, { x: -110, rz: T2 }), tinkl(cil(12.5, 90, 28), M.juodasPl, { x: -210, rz: T2 }), tinkl(cil(7, 34, 24), M.plienas, { rx: T2 })); s.position.set(100, 206, 0); g.add(tinkl(deze(12, 80, 26, 3), M.plienas, { x: 100, y: 170 }), s); g.svirtis = s;
  // kolektorius: manometras, oro varžtas, žarnos atvadas
  g.add(tinkl(cil(11, 62, 32), M.zalvaris, { x: 30, y: 142, z: 48, rx: T2 }), tinkl(cil(6, 30, 24), M.zalvaris, { x: 30, y: 160, z: 70 }));
  const mn = new THREE.Group(); mn.position.set(30, 208, 78); g.add(mn); mn.add(tinkl(lenktas([[0, -13], [36, -13, 3], [38, -9, 2], [38, 9, 2], [35, 11, 1], [34, 8], [0, 8]], 64), M.juodasPl, { rx: T2 }));
  const ck = etikete(68, 68, (x) => { x.translate(34, 34); x.fillStyle = '#fdfdfb'; x.beginPath(); x.arc(0, 0, 33.6, 0, TAU); x.fill(); x.fillStyle = '#1b2022'; x.strokeStyle = '#1b2022'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '700 6.4px sans-serif'; for (let i = 0; i <= 40; i++) { const a = (135 + (i / 40) * 270) * Math.PI / 180, l = i % 10 === 0 ? 7 : i % 2 === 0 ? 4 : 2.2; x.lineWidth = i % 10 === 0 ? 1.2 : 0.5; x.beginPath(); x.moveTo(31 * Math.cos(a), 31 * Math.sin(a)); x.lineTo((31 - l) * Math.cos(a), (31 - l) * Math.sin(a)); x.stroke(); if (i % 10 === 0) x.fillText(String(i / 2), 19.5 * Math.cos(a), 19.5 * Math.sin(a)); } x.font = '600 6px sans-serif'; x.fillText('bar', 0, 17); }, { px: 12 }); ck.position.z = 8.4; mn.add(ck);
  const rd = grupe(tinkl(deze(1.8, 27, 0.8, 0.3), M.raudona, { y: 10 }), tinkl(cil(3, 1.6, 20), M.juodasPl, { rx: T2 })); rd.position.z = 9.6; mn.add(rd); g.rodykle = rd; mn.add(tinkl(new THREE.CircleGeometry(34, 48), fiz({ color: '#fff', transparent: true, opacity: 0.08, roughness: 0.02, clearcoat: 1, depthWrite: false }), { z: 11, seselis: false }));
  g.varztas = grupe(tinkl(cil(5, 12, 24), M.zalvaris, { y: 6 }), tinkl(deze(22, 7, 4, 1.6), M.chromas, { y: 15 })); g.varztas.position.set(86, 134, 30); g.add(g.varztas); g.zarna = v3(30, 142, 82); return g;
}
export const rodyklesKampas = (bar) => (-(135 + (Math.min(20, bar) / 20) * 270 - 90) * Math.PI) / 180 - Math.PI * 0; // 0 bar – kairėje apačioje
export const plokste1 = (dureles) => { const m = mat(), g = new THREE.Group(), W = 560, H = 508; // kraštas su briaunomis, skylė snapui, durelės ties veržle
  g.add(tinkl(plokste(W, H, 10, 4, [{ x: 144, y: 232, r: 11 }, ...(dureles ? [{ x: 144, y: 137, w: 104, h: 104 }] : [])], 1.2), m.gipsas), ...[[-W / 2 + 6, 0, 12, H], [W / 2 - 6, 0, 12, H], [0, H / 2 - 6, W, 12], [0, -H / 2 + 6, W, 12]].map(([x, y, w, h]) => tinkl(deze(w, h, 86, 2), m.gipsas, { x, y, z: -42 })));
  if (dureles) { const d = new THREE.Group(); d.position.set(94, 137, 9); d.add(tinkl(deze(100, 100, 4, 1.5), M.plastikas, { x: 50 }), tinkl(cil(5, 3, 24), M.plastikasPilkas, { x: 90, z: 3, rx: T2 })); g.add(tinkl(plokste(112, 112, 3, 4, [{ x: 0, y: 0, w: 102, h: 102 }], 0.8), M.plastikas, { x: 144, y: 137, z: 9 }), d); g.dureles = d; } return g; };
void mm;
