// Elektros detalės. Matmenys mm. Prietaisų priekis žiūri į +Z.
import { THREE, v3, loftas, sukinys, lenktas, sriegis, deze, plokste, cil, tinkl, grupe, padek, verzleRantyta } from '../formos.js';
import { M, etikete, std, fiz } from '../medziagos.js';

const T2 = Math.PI / 2;
const rasyk = (w, h, eil, k) => etikete(w, h, (x) => eil.forEach(([t, px, py, dydis, sp = '#26292b', st = '600', al = 'center']) => { x.font = `${st} ${dydis}px "Helvetica Neue",Arial,sans-serif`; x.fillStyle = sp; x.textAlign = al; x.textBaseline = 'middle'; x.fillText(t, px, py); }), k);
const varztas = (r = 3.2, x = 0, y = 0, z = 0) => { const g = grupe(tinkl(lenktas([[0, 0], [r, 0, 0.4], [r, 1.1, 0.7], [0, 1.6]], 28), M.plienas, { rx: T2 }), tinkl(new THREE.BoxGeometry(r * 1.4, 0.7, 0.3), M.juoda, { z: 1.6, seselis: false }), tinkl(new THREE.BoxGeometry(0.7, r * 1.4, 0.3), M.juoda, { z: 1.6, seselis: false })); return padek(g, x, y, z); };

export const SPALVA = { L: 'lRuda', N: 'lMelyna', PE: 'lPE', '1': 'lJuoda' };

// Viena gysla: kreivė per taškus, izoliacija ir nuvalytas varinis galas. Taškus galima keisti.
export class Gysla {
  constructor(spalva, { r = 1.5, rv = 0.72 } = {}) {
    this.r = r; this.rv = rv; this.t = null; this.nuogas = 0;
    this.iz = tinkl(new THREE.BufferGeometry(), M[SPALVA[spalva]]); this.cu = tinkl(new THREE.BufferGeometry(), M.varis);
    this.g = grupe(this.iz, this.cu);
  }
  dek(taskai, nuogas = this.nuogas) {
    this.t = taskai.map((p) => p.clone()); this.nuogas = nuogas;
    const kr = new THREE.CatmullRomCurve3(this.t, false, 'centripetal'), L = kr.getLength(), k = Math.max(0.5, 1 - nuogas / L);
    const dalis = (a, b) => { const c = new THREE.Curve(); c.getPoint = (u, o = new THREE.Vector3()) => kr.getPointAt(Math.min(1, a + (b - a) * u), o); return c; };
    this.iz.geometry.dispose(); this.cu.geometry.dispose();
    this.iz.geometry = new THREE.TubeGeometry(dalis(0, k), 44, this.r, 12, false);
    // galas uždaromas mažu dangteliu
    const g = new THREE.TubeGeometry(dalis(Math.max(0, k - 0.02), 1), 10, this.rv, 10, false); this.cu.geometry = g;
    if (!this.gal) { this.gal = tinkl(new THREE.CircleGeometry(this.rv, 12), M.varis); this.gal2 = tinkl(new THREE.CircleGeometry(this.r, 16), M.varis); this.g.add(this.gal, this.gal2); this.gal2.material = this.iz.material; }
    const e = kr.getPointAt(1), d = kr.getTangentAt(1), e2 = kr.getPointAt(k), d2 = kr.getTangentAt(k), z = v3(0, 0, 1);
    this.gal.position.copy(e); this.gal.quaternion.setFromUnitVectors(z, d); this.gal2.position.copy(e2); this.gal2.quaternion.setFromUnitVectors(z, d2);
    if (nuogas <= 0) { this.gal.scale.setScalar(1.3); } else this.gal.scale.setScalar(1);
    this.galas = e;
  }
}

// Svirtinis gnybtas su n vietų. Laidai įeina iš −Y pusės (y = 0), svirtys į +Z.
export function gnybtas(n = 3) {
  const w = n * 6.1 + 1.6, g = new THREE.Group();
  const kor = fiz({ color: '#dfe6e8', roughness: 0.1, transparent: true, opacity: 0.42, clearcoat: 1, depthWrite: false });
  g.add(tinkl(deze(w, 18.5, 8.4, 1.1), kor, { y: 9.2 }), tinkl(deze(w - 1.6, 3, 2, 0.4), M.plienas, { y: 11, z: -1.6 }));
  g.add(tinkl(deze(w, 5, 8.6, 1), std({ color: '#c9ced0', roughness: 0.4 }), { y: 16.6 }));
  for (let i = 0; i < n; i++) {
    const x = (i - (n - 1) / 2) * 6.1;
    g.add(tinkl(cil(2.1, 0.5, 20), M.juoda, { x, y: -0.05, z: -0.6, seselis: false }));
    const sv = grupe(tinkl(deze(5, 12.5, 1.7, 0.6), M.oranzine, { y: -5.6 }), tinkl(deze(5, 2, 3, 0.6), M.oranzine, { y: 0, z: -1 })); sv.name = 'svirtis' + i;
    g.add(padek(sv, x, 14.6, 4.7));
  }
  g.plotis = w; g.vieta = (i) => v3((i - (n - 1) / 2) * 6.1, 0, -0.6);
  return g;
}

export function dezute(r = 34, gylis = 46) {
  const m = std({ color: '#d5702a', roughness: 0.6, side: THREE.DoubleSide });
  const g = grupe(tinkl(sukinys([[r, 1], [r, -gylis], [0.01, -gylis]], 64), m, { rx: T2, seselis: false }), tinkl(sukinys([[r - 0.2, 1.2], [r + 2.5, 1.2], [r + 2.5, 0.1], [r - 0.2, 0.1], [r - 0.2, 1.2]], 64), m, { rx: T2 }));
  for (const a of [T2, -T2, 0, Math.PI]) g.add(tinkl(cil(3.4, 12, 16), m, { x: (r - 3) * Math.cos(a), y: (r - 3) * Math.sin(a), z: -7, rx: T2 }), tinkl(cil(1.2, 0.3, 12), M.juoda, { x: (r - 3) * Math.cos(a), y: (r - 3) * Math.sin(a), z: -0.9, rx: T2, seselis: false }));
  return g;
}
export const dezutesDangtis = (r = 46) => grupe(tinkl(lenktas([[0, 3.6], [r - 4, 3.2, 2], [r, 1.2, 1], [r, 0], [0, 0]], 72), M.plastikas, { rx: T2 }), varztas(2.6, -24, 0, 3), varztas(2.6, 24, 0, 3));

// Moduliniai aparatai. Priekio aukštis lange – 45 mm.
function modulis(w, spalva = '#eff0ed') {
  const m = std({ color: spalva, roughness: 0.42 }), g = new THREE.Group();
  g.add(tinkl(deze(w - 0.5, 84, 44, 1), m, { z: -22 }), tinkl(deze(w - 0.5, 45, 22, 1.2), m, { z: 6 }));
  return g;
}
export function automatas({ srove = 'B10', pavadinimas = '' } = {}) {
  const g = modulis(17.8);
  const sv = grupe(tinkl(cil(4.6, 12.4, 28), M.juodasPl, { rz: T2 }), tinkl(deze(12, 4.2, 12, 1.2), M.juodasPl, { z: 7 })); sv.name = 'svirtele';
  g.add(tinkl(deze(13.6, 17, 1, 0.4), std({ color: '#d7d9d6', roughness: 0.5 }), { z: 16.9, y: 1 }));
  g.add(padek(sv, 0, 1, 15.5));
  const e = rasyk(16, 12, [[srove, 8, 3.8, 5, '#17191a', '700'], ['230/400 V~', 8, 8, 2.1], ['6000', 5.4, 10.8, 2], ['3', 10.8, 10.8, 2]], { px: 24 }); e.position.set(0, 15.4, 17.15); g.add(e);
  g.lang = tinkl(deze(5, 2.6, 0.6, 0.3), std({ color: '#c62a22', roughness: 0.4 }), { y: -9.6, z: 17.1, seselis: false }); g.add(g.lang);
  const j = rasyk(16, 5, [['I · įj.   O · išj.', 8, 2.5, 2, '#555']], { px: 24 }); j.position.set(0, -13, 17.15); g.add(j);
  g.svirtis = sv; g.padetis = (k) => { sv.rotation.x = -0.72 + 1.44 * (1 - k); g.lang.material.color.set(k > 0.5 ? '#c62a22' : '#1f8a3b'); }; // 1 – įjungta (svirtelė viršuje)
  g.padetis(1);
  return g;
}
export function rele() {
  const g = modulis(35.6);
  const sv = grupe(tinkl(cil(4.6, 14, 28), M.juodasPl, { rz: T2 }), tinkl(deze(13.4, 4.4, 12, 1.2), M.juodasPl, { z: 7 }));
  g.add(tinkl(deze(15.6, 17, 1, 0.4), std({ color: '#d7d9d6', roughness: 0.5 }), { x: -7, y: 1, z: 16.9 }), padek(sv, -7, 1, 15.5));
  const e = rasyk(34, 12, [['IΔn 30 mA', 11, 3.8, 4, '#17191a', '700'], ['25 A  230 V~', 11, 8.4, 2.4], ['A', 28, 4, 3.4, '#17191a', '700']], { px: 20 }); e.position.set(0, 15.4, 17.15); g.add(e);
  const t = grupe(tinkl(deze(7, 7, 4, 1), M.geltona), (() => { const q = rasyk(6, 6, [['T', 3, 3.2, 4.6, '#17191a', '700']], { px: 20 }); q.position.z = 2.1; return q; })()); g.add(padek(t, 9.5, 1, 17.5)); g.mygtukas = t;
  const p = rasyk(34, 6, [['Bandymas – mygtukas T', 17, 3, 2.3, '#555']], { px: 20 }); p.position.set(0, -13.5, 17.15); g.add(p);
  g.svirtis = sv; g.padetis = (k) => { sv.rotation.x = -0.72 + 1.44 * (1 - k); }; g.padetis(1);
  return g;
}
export function jungtuvas() {
  const g = modulis(35.6), sv = grupe(tinkl(cil(4.6, 27, 28), M.juodasPl, { rz: T2 }), tinkl(deze(26, 4.6, 12, 1.2), M.juodasPl, { z: 7 }));
  g.add(tinkl(deze(28.6, 17, 1, 0.4), std({ color: '#d7d9d6', roughness: 0.5 }), { y: 1, z: 16.9 }), padek(sv, 0, 1, 15.5));
  const e = rasyk(34, 12, [['40 A', 17, 3.8, 5, '#17191a', '700'], ['240 V~   I – O', 17, 9, 2.4]], { px: 20 }); e.position.set(0, 15.4, 17.15); g.add(e);
  const p = rasyk(34, 6, [['Įvadinis', 17, 3, 3.2, '#555']], { px: 20 }); p.position.set(0, -13.5, 17.15); g.add(p);
  g.svirtis = sv; g.padetis = (k) => { sv.rotation.x = -0.72 + 1.44 * (1 - k); }; g.padetis(1);
  return g;
}
// Aklė tuščiai modulio vietai
export const akle = () => tinkl(deze(17.4, 45, 14, 1), std({ color: '#e4e5e1', roughness: 0.5 }), { z: 6 });
// Šyna su n varžtinių gnybtų, žingsnis 13 mm; spalva – izoliacinis laikiklis
export function syna(n = 5, spalva = '#2f74b5') {
  const w = n * 13 + 4, g = grupe(tinkl(deze(w + 6, 12, 14, 1.5), std({ color: spalva, roughness: 0.45 }), { z: 7 }), tinkl(deze(w, 16, 13, 1), M.zalvaris, { z: 20 }));
  g.gn = (i) => v3((i - (n - 1) / 2) * 13, 0, 20); for (let i = 0; i < n; i++) { const p = g.gn(i); g.add(varztas(3.6, p.x, 0, 26.4)); for (const y of [-8.1, 8.1]) g.add(tinkl(cil(2.8, 0.3, 18), M.juoda, { x: p.x, y, z: 20, seselis: false })); }
  return g;
}
// Potinkinis skydelis su langu; x išdėstymas – x0 kairysis kraštas
export function skydelis(eile) {
  const W = 250, H = 240, g = new THREE.Group(), m = std({ color: '#f0f0ec', roughness: 0.4 });
  const plotis = eile.reduce((a, e) => a + e.w, 0) + 18 * 2;
  g.add(tinkl(plokste(W, H, 9, 8, [{ x: 0, y: 12, w: 200, h: 46.5 }], 1.5), m));
  g.add(tinkl(new THREE.BoxGeometry(206, 100, 1), M.plastikasPilkas, { y: 12, z: -48 }), tinkl(deze(204, 35, 7, 1), M.chromasM, { y: 12, z: -44 }));
  let x = -plotis / 2 + 18; g.vietos = {};
  for (const e of eile) { x += e.w / 2; padek(e.o, x, 12, -2); g.add(e.o); g.vietos[e.id] = v3(x, 12, 0); x += e.w / 2;
    const l = rasyk(e.w, 14, e.uzr.map((t, i) => [t, e.w / 2, 4 + i * 5, 3.9, '#2b2e30', '600']), { px: 14 }); l.position.set(x - e.w / 2, 12 - 33, 9.2); g.add(l); }
  // aklės tuščioms vietoms
  const pild = (a, b) => { if (b - a > 1) g.add(tinkl(deze(b - a, 45, 6, 0.8), std({ color: '#e4e5e1', roughness: 0.5 }), { x: (a + b) / 2, y: 12, z: 5 })); };
  pild(-100, -plotis / 2 + 18); pild(x, 100);
  const pav = rasyk(120, 14, [['Buto skydelis', 60, 7, 8, '#3a3e40', '600']], { px: 10 }); pav.position.set(0, 74, 9.2); g.add(pav);
  for (const [a, b] of [[-112, -104], [112, -104], [-112, 104], [112, 104]]) g.add(varztas(3.4, a, b, 9));
  return g;
}
// Automato fiksatorius, spynelė ir įspėjamoji kortelė
export function uzraktas(grandine = 'apšvietimas') {
  const g = new THREE.Group(), R = std({ color: '#c8231c', roughness: 0.36 });
  g.add(tinkl(deze(15.4, 15, 15, 1.6), R, { z: 24, y: -2 }), tinkl(deze(10, 5, 9, 1), R, { z: 32, y: -9 }));
  g.add(tinkl(new THREE.TorusGeometry(9, 2, 14, 36, Math.PI), M.chromas, { y: -23, z: 33 }));
  for (const x of [-9, 9]) g.add(tinkl(cil(2, 14, 18), M.chromas, { x, y: -29, z: 33 }));
  g.add(tinkl(deze(28, 25, 13, 3), R, { y: -46, z: 33 }), tinkl(cil(3.6, 0.6, 24), M.zalvaris, { y: -50, z: 39.7, rx: T2 }));
  const k = grupe(tinkl(plokste(46, 74, 1, 4, [{ x: 0, y: 31, r: 3 }], 0.3), std({ color: '#fbfaf5', roughness: 0.6 })), padek(etikete(46, 74, (x) => {
    x.fillStyle = '#c8231c'; x.beginPath(); x.roundRect(0, 11, 46, 21, 0); x.fill(); x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = '700 7.4px Arial'; x.fillText('NEJUNGTI', 23, 21); x.font = '700 4.6px Arial'; x.fillText('Dirba žmonės', 23, 28);
    x.fillStyle = '#26292b'; x.textAlign = 'left'; x.font = '600 4px Arial'; ['Grandinė: ' + grandine, 'Kas: ______________', 'Data: _____________', 'Tel.: ______________'].forEach((t, i) => x.fillText(t, 3, 42 + i * 8.4));
  }, { px: 14 }), 0, 0, 1.05));
  g.add(padek(k, 27, -84, 36, 0, -0.12, 0.14), tinkl(new THREE.TorusGeometry(7, 0.5, 8, 30), M.juodasPl, { x: 17, y: -52, z: 36, rz: 0.4 }));
  return g;
}
// Izoliacinės juostos ritinėlis
export function juosta() {
  const jm = std({ color: '#1d1e20', roughness: 0.42 });
  return grupe(tinkl(sukinys([[17, -9], [30, -9], [30.6, -8.4], [30.6, 8.4], [30, 9], [17, 9], [17, -9]], 72), jm), tinkl(sukinys([[15.5, -9.4], [17.2, -9.4], [17.2, 9.4], [15.5, 9.4], [15.5, -9.4]], 72), std({ color: '#b98f5c', roughness: 0.8 })),
    tinkl(deze(0.6, 17.5, 24, 0.1), jm, { x: 30.3, z: 10 }));
}
// Susuktų laidų gumulas po juosta (klaidai parodyti)
export function juostosGumulas() {
  const t = []; for (let i = 0; i <= 60; i++) { const y = -24 + i * 0.8, g = Math.sin((i / 60) * Math.PI) ** 0.35; t.push([Math.max(0.6, (7.4 + (i % 7 === 0 ? 1.1 : 0) + 1.4 * Math.sin(i * 0.8)) * g), y]); }
  return grupe(tinkl(sukinys(t, 40), std({ color: '#1d1e20', roughness: 0.42 }), { rz: 1.2 }));
}
export function lizdas({ sekli = false } = {}) { // sekli – kai už lizdo siena be skylės
  const g = new THREE.Group(); const p = M.plastikas;
  g.add(tinkl(plokste(82, 82, 9, 7, [{ x: 0, y: 0, r: 27.5 }], 2), p));
  g.add(tinkl(sukinys([[0.01, -12], [19.7, -12], [19.7, 7], [27.5, 8.4], [27.5, 0], [22, -14], [0.01, -14]], 72), p, { rx: T2 }));
  for (const x of [-9.5, 9.5]) g.add(tinkl(cil(2.7, 0.6, 24), M.juoda, { x, z: -11.7, rx: T2, seselis: false }));
  for (const s of [-1, 1]) g.add(tinkl(deze(5, 2.2, 13, 0.6), M.plienas, { y: s * 18.6, z: -2 }));
  g.add(varztas(2.6, 0, 0, -12));
  if (sekli) { g.add(tinkl(new THREE.CircleGeometry(27, 56), std({ color: '#d9d9d5', roughness: 0.6 }), { z: 0.7 }), tinkl(new THREE.CircleGeometry(19.7, 56), std({ color: '#c3c4c0', roughness: 0.7 }), { z: 0.9 }), varztas(2.6, 0, 0, 0.9)); for (const x of [-9.5, 9.5]) g.add(tinkl(cil(2.7, 0.6, 24), M.juoda, { x, z: 1, rx: T2, seselis: false })); }
  return g;
}
// Jungiklio mechanizmas: metalinis rėmas, plastikinis korpusas, gale gnybtai L ir 1 (↗)
export function jungiklioMechanizmas() {
  const g = new THREE.Group();
  const s = [-30, 30].map((x) => ({ x, y: 0, w: 3.6, h: 9 })).concat([-30, 30].map((y) => ({ x: 0, y, w: 9, h: 3.6 })));
  g.add(tinkl(plokste(71, 71, 1.6, 9, [{ x: 0, y: 0, w: 43, h: 43 }, ...s], 0.3), M.plienas));
  const k = std({ color: '#e9e9e4', roughness: 0.45 }), kt = std({ color: '#cfd2cf', roughness: 0.5 });
  g.add(tinkl(deze(43, 43, 9, 1.4), k, { z: 2 }), tinkl(deze(41, 40, 19, 1.8), k, { z: -10 }));
  g.klav = tinkl(deze(24, 32, 4, 1.2), kt, { z: 6.4 }); g.add(g.klav);
  // galas (žiūrint iš nugaros)
  for (const [x, t] of [[10, 'L'], [-10, '1']]) {
    g.add(tinkl(deze(12, 9, 4, 0.8), kt, { x, y: -11, z: -20 }), tinkl(cil(2, 0.5, 20), M.juoda, { x, y: -11, z: -22.1, rx: T2, seselis: false }), tinkl(deze(8, 6, 3, 0.8), M.oranzine, { x, y: 1, z: -20.4 }));
    const e = rasyk(12, 8, [[t === '1' ? '↗ 1' : 'L', 6, 4.2, 6.2, '#17191a', '700']], { px: 22 }); e.rotation.y = Math.PI; e.position.set(x, 11, -19.65); g.add(e);
  }
  for (const x of [-26, 26]) g.add(tinkl(deze(6, 12, 9, 1), M.chromasM, { x, y: 0, z: -8 }), varztas(2.8, x, 14, 1.4));
  g.vieta = { L: v3(10, -11, -22), 1: v3(-10, -11, -22) };
  return g;
}
// Perjungiklis: trys gnybtai nugarėlėje, pažymėti tik skaičiais. gn – kurie gnybtai yra (paprastas jungiklis – ['1', '3']).
export function perjungiklioMechanizmas({ gn = ['1', '2', '3'], spalva = '#e9e9e4', lempute = false } = {}) {
  const g = new THREE.Group(), s = [-30, 30].map((x) => ({ x, y: 0, w: 3.6, h: 9 })).concat([-30, 30].map((y) => ({ x: 0, y, w: 9, h: 3.6 })));
  g.add(tinkl(plokste(71, 71, 1.6, 9, [{ x: 0, y: 0, w: 43, h: 43 }, ...s], 0.3), M.plienas));
  const k = std({ color: spalva, roughness: 0.45 }), kt = std({ color: '#cfd2cf', roughness: 0.5 });
  g.add(tinkl(deze(43, 43, 9, 1.4), k, { z: 2 }), tinkl(deze(42, 40, 19, 1.8), k, { z: -10 }), tinkl(deze(24, 32, 4, 1.2), kt, { z: 6.4 }));
  if (lempute) g.add(tinkl(deze(7, 4, 3, 1), std({ color: '#ff9a3c', emissive: '#ff7a1c', emissiveIntensity: 0.9 }), { y: -13, z: -20.5 }), tinkl(deze(6, 3, 2, 0.8), std({ color: '#ff9a3c', emissive: '#ff7a1c', emissiveIntensity: 0.9 }), { y: 10, z: 8.6 }));
  g.vieta = {};
  ['1', '2', '3'].forEach((t, i) => {
    const x = 13.4 - 13.4 * i; g.vieta[t] = v3(x, -11, -22); if (!gn.includes(t)) return;
    g.add(tinkl(deze(11, 9, 4, 0.8), kt, { x, y: -11, z: -20 }), tinkl(cil(2, 0.5, 20), M.juoda, { x, y: -11, z: -22.1, rx: T2, seselis: false }), tinkl(deze(7.4, 6, 3, 0.8), M.oranzine, { x, y: 0, z: -20.4 }));
    const e = rasyk(8, 8, [[t, 4, 4.2, 6.6, '#17191a', '700']], { px: 22 }); e.rotation.y = Math.PI; e.position.set(x, 11, -19.65); g.add(e);
  });
  for (const x of [-26, 26]) g.add(tinkl(deze(6, 12, 9, 1), M.chromasM, { x, y: 0, z: -8 }), varztas(2.8, x, 14, 1.4));
  return g;
}
export function jungiklioRemelis() {
  const g = new THREE.Group();
  g.add(tinkl(plokste(82, 82, 9, 7, [{ x: 0, y: 0, w: 56, h: 56 }], 2.2), M.plastikas, { z: 0 }));
  const k = new THREE.Group(), zd = [];
  for (let i = 0; i <= 10; i++) { const y = -27.4 + (54.8 * i) / 10; zd.push([y, 3.2 + 1.5 * ((y / 27.4) ** 2)]); }
  const sh = new THREE.Shape(); sh.moveTo(-27.4, 0); zd.forEach(([y, z]) => sh.lineTo(y, z)); sh.lineTo(27.4, 0); sh.closePath();
  const eg = new THREE.ExtrudeGeometry(sh, { depth: 54, bevelEnabled: true, bevelSize: 0.5, bevelThickness: 0.5, bevelSegments: 2, curveSegments: 8 }); eg.translate(0, 0, -27);
  k.add(tinkl(eg, M.plastikas, { ry: -T2, rx: 0, rz: -T2 })); k.children[0].rotation.set(0, 0, 0);
  eg.applyMatrix4(new THREE.Matrix4().makeBasis(v3(0, 1, 0), v3(0, 0, 1), v3(1, 0, 0)));
  g.klav = k; g.add(padek(k, 0, 0, 6)); g.padetis = (on) => { k.rotation.x = on ? 0.07 : -0.07; };
  g.padetis(0);
  return g;
}
// Šviestuvas: +Z – į kambarį
export const SVG = { L: v3(-9, -52, 13), N: v3(0, -52, 13), PE: v3(9, -52, 13) };
export function sviestuvas() {
  const g = new THREE.Group(), m = std({ color: '#ecebe6', roughness: 0.42, side: THREE.DoubleSide });
  g.add(tinkl(sukinys([[0.01, 1], [6.5, 1], [6.5, 3], [128, 3], [140, 5], [140, 14], [138, 14], [138, 6], [128, 5], [12, 5]].slice(3), 96), m, { rx: T2 }));
  g.add(tinkl(plokste(256, 256, 2, 127.9, [{ x: 0, y: -84, r: 9 }], 0.2), m, { z: 2.4 }));
  g.add(tinkl(sukinys([[7, 0], [9.4, 0], [9.4, 3], [7, 3], [7, 0]], 32), M.guma, { y: -84, z: 3, rx: T2 }));
  // patronas ir lemputė
  const pat = grupe(tinkl(lenktas([[0, 0], [26, 0, 1], [26, 6, 1], [21, 9], [21, 40, 1], [18, 40], [18, 12]], 56), std({ color: '#f4f3ee', roughness: 0.25 }), { rx: T2 })); g.add(padek(pat, 0, 6, 4, -1.12)); 
  g.lemp = std({ color: '#f7f5ee', roughness: 0.5, emissive: '#ffdca0', emissiveIntensity: 0 });
  const lp = grupe(tinkl(sriegis(13.2, 16, 3.6, 0.9, 36), M.chromasM, { rx: T2 }), tinkl(lenktas([[13, 16], [19, 22, 2], [21, 46, 1], [0, 46]], 48), std({ color: '#e6e6e2', roughness: 0.5 }), { rx: T2 }), tinkl(lenktas([[21, 46], [30, 62, 12], [29, 84, 16], [0, 96]], 56), g.lemp, { rx: T2 })); pat.add(padek(lp, 0, 0, 24));
  // trijų vietų varžtinis gnybtynas su užrašais
  const gn = grupe(tinkl(deze(30, 17, 12, 1.2), std({ color: '#f2f1ec', roughness: 0.4 }), { z: 6 }));
  [['L', -9], ['N', 0], ['PE', 9]].forEach(([, x]) => { gn.add(tinkl(cil(3.1, 0.5, 24), M.juoda, { x, y: 3, z: 12.1, rx: T2, seselis: false }), varztas(2.5, x, 3, 11.4), tinkl(cil(2.2, 0.5, 20), M.juoda, { x, y: -8.6, z: 7, seselis: false })); });
  const e = rasyk(28, 6, [['L', 5, 3.2, 5, '#17191a', '700'], ['N', 14, 3.2, 5, '#17191a', '700']], { px: 24 }); e.position.set(0, -3.6, 12.15); gn.add(e);
  const z = etikete(9, 9, (x) => { x.strokeStyle = '#17191a'; x.lineWidth = 0.8; x.beginPath(); x.arc(4.5, 4.5, 3.9, 0, 7); x.stroke(); x.beginPath(); x.moveTo(4.5, 1.6); x.lineTo(4.5, 4.4); x.moveTo(2, 4.4); x.lineTo(7, 4.4); x.moveTo(2.8, 5.7); x.lineTo(6.2, 5.7); x.moveTo(3.6, 7); x.lineTo(5.4, 7); x.stroke(); }, { px: 24 }); z.scale.setScalar(0.56); z.position.set(9, -3.6, 12.2); gn.add(z);
  g.add(padek(gn, 0, -44, 4));
  // vidiniai laidai iki patrono ir įžeminimo ąselė
  const la = (sp, t) => { const q = new Gysla(sp, { r: 1.15, rv: 0.6 }); q.dek(t, 0); return q.g; };
  g.add(la('L', [v3(-9, -36, 10), v3(-13, -28, 13), v3(-14, -16, 14), v3(-10, -8, 12)]), la('N', [v3(0, -36, 10), v3(1, -29, 14), v3(4, -20, 14), v3(6, -10, 12)]), la('PE', [v3(9, -36, 10), v3(18, -27, 14), v3(36, -30, 11), v3(44, -36, 7)]));
  g.add(varztas(4, 45, -37, 5), tinkl(sukinys([[4, 0], [6, 0], [6, 0.8], [4, 0.8]], 24), M.plienas, { x: 45, y: -37, z: 5, rx: T2 }));
  for (const [x, y] of [[-88, 30], [88, 30]]) g.add(varztas(4.4, x, y, 4.4));
  return g;
}
export function gaubtas() {
  const m = fiz({ color: '#f6f4ee', roughness: 0.28, clearcoat: 0.6, emissive: '#ffe2b0', emissiveIntensity: 0 });
  const g = grupe(tinkl(lenktas([[137, 8], [137, 16, 2], [134, 40, 30], [96, 92, 60], [0, 106]].reverse(), 96), m, { rx: T2 })); g.med = m; return g;
}
// Įrankiai
export function indikatorius() {
  const g = new THREE.Group(), d = std({ color: '#26292b', roughness: 0.5 }), r = std({ color: '#c8231c', roughness: 0.42 });
  const zondas = (m, il) => grupe(tinkl(lenktas([[0, 0], [2.1, 1], [2.1, 18], [5, 20, 1], [7, 26, 2], [10, 28], [10, 31, 1], [8.6, 33], [9.4, il, 4], [5, il + 6, 2], [0, il + 6]].map(([a, b, c]) => [a, b, c]), 36), m), tinkl(sukinys([[0.01, -14], [1, -10], [1.6, 1], [0.01, 1]], 20), M.plienas));
  const A = zondas(d, 60), B = zondas(d, 78);
  const kor = grupe(tinkl(deze(30, 110, 19, 5), d, { y: 128 }), tinkl(deze(27, 26, 20, 4), r, { y: 88 }));
  const ek = etikete(24, 70, (x) => {
    x.fillStyle = '#c9d6cf'; x.fillRect(3, 3, 18, 13); x.fillStyle = '#17191a'; x.font = '700 8px monospace'; x.textAlign = 'center'; x.fillText('0', 12, 13);
    ['400', '230', '120', '50', '24', '12'].forEach((t, i) => { x.fillStyle = i < 4 ? '#7a2a24' : '#5a5f3a'; x.beginPath(); x.arc(6, 23 + i * 7.6, 1.7, 0, 7); x.fill(); x.fillStyle = '#eceded'; x.font = '600 5px Arial'; x.fillText(t + ' V', 15, 24.8 + i * 7.6); });
  }, { px: 10 }); ek.position.set(0, 134, 9.7); kor.add(ek); B.add(kor);
  g.A = A; g.B = B; g.add(padek(A, -34, 0, 0), padek(B, 20, 0, 0)); 
  g.add(tinkl(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([v3(-34, 64, 0), v3(-36, 120, 4), v3(-20, 200, 8), v3(8, 214, 4), v3(20, 182, 0)]), 50, 2.4, 10), d));
  return g;
}
export function multimetras() {
  const g = new THREE.Group(), d = std({ color: '#25282a', roughness: 0.55 });
  g.add(tinkl(deze(78, 150, 32, 9), M.geltona), tinkl(deze(66, 138, 34, 6), d));
  g.rodyk = (sk, vnt) => { if (g.ek) { g.remove(g.ek); g.ek.material.map?.dispose(); g.ek.material.dispose(); g.ek.geometry.dispose(); } const e = etikete(56, 34, (x) => { x.fillStyle = '#c6d2c4'; x.fillRect(0, 0, 56, 34); x.fillStyle = '#17191a'; x.font = '700 19px monospace'; x.textAlign = 'right'; x.fillText(sk, 47, 27); x.font = '600 7px Arial'; x.fillText(vnt, 54, 9); }, { px: 6 }); e.position.set(0, 44, 17.2); g.add(e); g.ek = e; };
  g.rodyk('0.L', 'Ω');
  g.add(tinkl(verzleRantyta(20, 9, 0.1, 16, 1), M.juodasPl, { y: -8, z: 16, rx: T2 }), tinkl(deze(3, 18, 2, 0.6), M.plastikas, { y: 0, z: 25.5 }));
  for (const [x, m] of [[-18, M.juoda], [0, M.juoda], [18, M.raudona]]) g.add(tinkl(sukinys([[2.4, 0], [5.4, 0], [5.4, 2.4], [2.4, 2.4]], 24), m, { x, y: -52, z: 16.5, rx: T2 }), tinkl(cil(2.3, 0.4), M.juoda, { x, y: -52, z: 17, rx: T2 }));
  return g;
}
export function izoliacijosZnyples() {
  const g = new THREE.Group(), ex = (s, d, m, z = 0) => { const q = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: 1.4, bevelThickness: 1.4, bevelSegments: 4, curveSegments: 24 }); q.translate(0, 0, -d / 2 + z); return tinkl(q, m); };
  const k = (sg) => { const s = new THREE.Shape(); s.moveTo(sg * 2, -4); s.bezierCurveTo(sg * 16, -14, sg * 30, -50, sg * 25, -128); s.quadraticCurveTo(sg * 24, -136, sg * 17, -134); s.quadraticCurveTo(sg * 12, -132, sg * 14, -120); s.bezierCurveTo(sg * 18, -60, sg * 9, -28, sg * -7, -8); s.closePath(); return s; };
  g.add(ex(k(1), 9, M.raudona), ex(k(-1), 9, M.raudona));
  const z = (sg) => { const s = new THREE.Shape(); s.moveTo(sg * -9, -12); s.lineTo(sg * 10, -14); s.quadraticCurveTo(sg * 17, 4, sg * 14, 24); s.lineTo(sg * 9, 50); s.lineTo(sg * 1, 50); s.lineTo(sg * 1, 42); s.absarc(sg * 1, 39, 2, T2, -T2, sg > 0); s.lineTo(sg * 1, 34); s.absarc(sg * 1, 31, 1.6, T2, -T2, sg > 0); s.lineTo(sg * 1, 10); s.closePath(); return s; };
  g.add(ex(z(1), 5, M.chromasM, 3), ex(z(-1), 5, M.chromasM, -3), tinkl(cil(6, 15, 32), M.plienas, { y: 0, rx: T2 }));
  return g;
}
export function atsuktuvas() {
  const z = (y, R, k = 0) => (t) => { const q = R - k * (0.5 + 0.5 * Math.cos(t * Math.PI * 12)) ** 2; return [q * Math.cos(t * Math.PI * 2), y, -q * Math.sin(t * Math.PI * 2)]; };
  return grupe(tinkl(loftas([z(0, 0.01), z(0, 8), z(3, 11), z(12, 11, 1), z(22, 15, 2.4), z(70, 16, 2.8), z(88, 14, 2), z(96, 9), z(98, 0.01)], { seg: 96, luzis: 40 }), M.raudona), tinkl(lenktas([[0, 98], [8, 97], [15.4, 84, 4], [15.4, 78], [14.8, 78]].reverse(), 48), M.geltona, { y: 0.4 }),
    tinkl(cil(4, 74, 24), M.geltona, { y: -37 }), tinkl(cil(2.6, 16, 20), M.plienas, { y: -82 }), tinkl(sukinys([[0.01, -98], [1.2, -96], [2.6, -90]], 4), M.plienas));
}
// Kištukinio lizdo mechanizmas su varžtiniais gnybtais gale. Laidai įeina iš viršaus (+Y).
const zemeZenklas = (d) => etikete(9, 9, (x) => { x.strokeStyle = '#17191a'; x.lineWidth = 0.8; x.beginPath(); x.arc(4.5, 4.5, 3.9, 0, 7); x.stroke(); x.beginPath(); x.moveTo(4.5, 1.6); x.lineTo(4.5, 4.4); x.moveTo(2, 4.4); x.lineTo(7, 4.4); x.moveTo(2.8, 5.7); x.lineTo(6.2, 5.7); x.moveTo(3.6, 7); x.lineTo(5.4, 7); x.stroke(); }, { px: d });
export function lizdoMechanizmas() {
  const g = new THREE.Group(), kt = std({ color: '#e4e4df', roughness: 0.45 }), pl = M.plastikas.clone();
  const s = [-30, 30].map((x) => ({ x, y: 0, w: 3.6, h: 9 })).concat([-30, 30].map((y) => ({ x: 0, y, w: 9, h: 3.6 })));
  g.add(tinkl(plokste(71, 71, 1.6, 9, [{ x: 0, y: 0, r: 22.5 }, ...s], 0.3), M.plienas));
  g.add(tinkl(sukinys([[0.01, -12], [19.7, -12], [19.7, 8.2], [21.6, 8.8], [22.4, 8.2], [22.4, -14], [0.01, -14]], 72), pl, { rx: T2 }));
  for (const x of [-9.5, 9.5]) g.add(tinkl(cil(2.7, 0.6, 24), M.juoda, { x, z: -11.7, rx: T2, seselis: false }));
  for (const y of [-1, 1]) g.add(tinkl(deze(5, 2.2, 15, 0.6), M.plienas, { y: y * 18.6, z: -3 }));
  g.add(varztas(2.6, 0, 0, -12));
  // galas: korpusas, trys gnybtai, užrašai ir nuvalymo ilgio žyma
  g.add(tinkl(deze(46, 42, 14, 2), kt, { z: -20 }));
  g.vieta = {}; g.varztai = [];
  for (const [k, x] of [['L', 14], ['PE', 0], ['N', -14]]) {
    g.add(tinkl(deze(11.5, 17, 7, 1), std({ color: '#cfd2cf', roughness: 0.5 }), { x, y: 11, z: -28 }), tinkl(cil(2.3, 0.5, 20), M.juoda, { x, y: 19.6, z: -27.5, seselis: false }));
    const vz = varztas(3.2, x, 12.5, -31.4); vz.rotation.y = Math.PI; g.add(vz); g.varztai.push(vz);
    const e = k === 'PE' ? zemeZenklas(26) : rasyk(9, 9, [[k, 4.5, 4.7, 7.6, '#17191a', '700']], { px: 26 }); if (k === 'PE') e.scale.setScalar(0.86); e.rotation.y = Math.PI; e.position.set(x, -3, -27.15); g.add(e);
    g.vieta[k] = v3(x, 19.8, -27.5);
  }
  const il = etikete(34, 9, (x) => { x.strokeStyle = '#17191a'; x.lineWidth = 0.5; x.strokeRect(1, 2.6, 11, 3.6); x.fillStyle = '#b9683c'; x.fillRect(1.3, 2.9, 10.4, 3); x.fillStyle = '#17191a'; x.font = '600 5.4px Arial'; x.textBaseline = 'middle'; x.fillText('11 mm', 14.4, 4.7); }, { px: 22 }); il.rotation.y = Math.PI; il.position.set(0, -13.5, -27.15); g.add(il);
  for (const x of [-26, 26]) g.add(tinkl(deze(6, 12, 9, 1), M.chromasM, { x, y: 0, z: -8 }), varztas(2.8, x, 14, 1.4));
  // perkaitimo žymės
  const dg = grupe(tinkl(new THREE.RingGeometry(4, 19, 48), std({ color: '#4a2d17', roughness: 0.8, transparent: true, opacity: 0.72 }), { x: 0, z: -11.6, seselis: false }), tinkl(deze(12.2, 17.6, 7.2, 1), std({ color: '#5a3a22', roughness: 0.8 }), { x: 14, y: 11, z: -28.2 })); dg.visible = false; g.add(dg); g.degesiai = dg;
  return g;
}
export function lizdoRemelis() {
  return grupe(tinkl(plokste(82, 82, 9, 7, [{ x: 0, y: 0, r: 24.5 }], 2), M.plastikas), tinkl(sukinys([[22.6, 1], [22.6, 8.2], [24.6, 8.8], [24.6, 1]], 72), M.plastikas, { rx: T2 }));
}
// Apvalkalo peilis: apverstas kablys su mažu geležte viduje
export function apvalkaloPeilis() {
  const s = new THREE.Shape(); s.moveTo(-5, 0); s.lineTo(5, 0); s.lineTo(5, -26); s.absarc(-5, -34, 13, 0.9, -Math.PI * 0.9, true); s.lineTo(-12, -38); s.absarc(-5, -34, 7.4, -Math.PI * 0.85, 0.9, false); s.lineTo(-5, -22); s.closePath();
  const e = new THREE.ExtrudeGeometry(s, { depth: 3, bevelEnabled: true, bevelSize: 0.5, bevelThickness: 0.5, bevelSegments: 2, curveSegments: 24 }); e.translate(0, 0, -1.5);
  const r = grupe(tinkl(e, M.plienas)); const kot = atsuktuvas().children[0]; kot.material = M.geltona; r.add(kot); return r;
}
// Elektriko šalmas – ženklas, kad šį darbą atlieka kitas žmogus
export function salmas() {
  const m = std({ color: '#f0b90b', roughness: 0.32 });
  const g = grupe(tinkl(lenktas([[108, 0], [108, 20, 10], [98, 70, 50], [50, 112, 50], [0, 118]], 64), m), tinkl(sukinys([[104, 0], [122, -3], [124, 0], [108, 6]], 64), m));
  g.add(tinkl(deze(26, 14, 190, 6), m, { y: 108 }), tinkl(deze(120, 5, 62, 2), m, { y: 1, z: 118, rx: 0.16 }));
  const e = etikete(60, 40, (x) => { x.fillStyle = '#17191a'; x.beginPath(); x.moveTo(36, 3); x.lineTo(20, 22); x.lineTo(29, 22); x.lineTo(24, 38); x.lineTo(41, 17); x.lineTo(31, 17); x.closePath(); x.fill(); }, { px: 5 }); e.position.set(0, 52, 107); e.rotation.x = -0.22; g.add(e); return g;
}
export function kabelioRite() {
  const g = new THREE.Group(), t = []; for (let i = 0; i <= 130; i++) { const a = i * 0.26, r = 78 + 5 * Math.sin(i * 1.7); t.push(v3(r * Math.cos(a), r * Math.sin(a), 13 * Math.sin(i * 0.37))); }
  const e = t[130], d = v3(-Math.sin(130 * 0.26), Math.cos(130 * 0.26), 0); t.push(e.clone().addScaledVector(d, 45)); g.add(tinkl(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(t), 420, 5.2, 12), M.apvalkalas));
  const p = e.clone().addScaledVector(d, 45), n = v3(-d.y, d.x, 0); [['L', -1], ['PE', 0], ['N', 1]].forEach(([k, i]) => { const q = new Gysla(k, { r: 2, rv: 1 }); q.dek([p.clone(), p.clone().addScaledVector(d, 12).addScaledVector(n, i * 5), p.clone().addScaledVector(d, 44).addScaledVector(n, i * 13)], 12); g.add(q.g); });
  return g;
}
// Kabelis (apvalkalas), einantis sienoje
export const kabelis = (taskai, r = 4.3, m = M.apvalkalas) => tinkl(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(taskai, false, 'catmullrom', 0.05), 120, r, 12), m, { seselis: false });
export { varztas };
