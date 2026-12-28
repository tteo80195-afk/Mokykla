// Praustuvo mazgo detalės. Matmenys mm. Ašis Y – aukštyn, siena – z = 0.
import { THREE, v3, loftas, superelipse, glodinti, sukinys, lenktas, sriegis, verzleSesiakampe, verzleRantyta, deze, cil, tinkl, grupe, padek, vamzdis } from '../formos.js';
import { M, pinimas, etikete, std, fiz } from '../medziagos.js';

export const P = { krastas: 850, dugnas: 716, apacia: 702, nz: 215, mz: 50, mx: 0, denis: 832 };

export function praustuvas() {
  // [a, b, n, y, cz]: vidus nuo skylės iki krašto, tada išorė žemyn ir apačia atgal prie skylės
  const vidus = glodinti([[23, 23, 2, 711, 215], [27, 27, 2, 716.5, 215], [62, 52, 2, 719, 217], [150, 98, 2.2, 734, 227], [207, 136, 2.6, 768, 240], [229, 151, 3, 812, 247], [236, 157, 3.2, 840, 250], [241, 161, 3.3, 849, 250]], 6);
  const krast = [[246, 164, 3.4, 850.5, 249], [268, 214, 7, 850.5, 221], [273, 218.5, 7, 848.5, 220], [275, 220, 7, 844, 220], [275, 220, 7, 792, 220], [272, 217, 7, 788, 220], [264, 209, 7, 788, 220], [262, 207, 7, 792, 220], [262, 207, 7, 832, 220], [250, 170, 3.4, 832, 250]];
  const apacia = glodinti([[250, 170, 3.4, 830, 250], [242, 163, 3, 800, 248], [216, 146, 2.6, 755, 240], [158, 106, 2.2, 721, 228], [66, 56, 2, 705, 217], [34, 34, 2, 702, 215], [23, 23, 2, 702, 215]], 5);
  const eil = [...vidus, ...krast, ...apacia, vidus[0]].map(([a, b, n, y, cz]) => superelipse(a, b, n, 0, y, cz));
  const g = grupe(tinkl(loftas(eil, { seg: 128, luzis: 50 }), M.keramika));
  // persipylimo anga
  const an = tinkl(sukinys([[9, 0], [11.5, 0], [12, 1], [11.5, 2.2], [9, 1.6]], 32), M.chromas, { y: 812, z: 96, rx: 1.35 });
  g.add(an, tinkl(cil(9.4, 0.6), M.juoda, { y: 812, z: 96.2, rx: 1.35, seselis: false }));
  return g;
}
export function skyleMaisytuvui() {
  return grupe(tinkl(cil(17.5, 0.5, 40), M.juoda, { x: P.mx, y: 850.6, z: P.mz, seselis: false }), tinkl(sukinys([[17.3, 0.3], [18.6, 0.6], [19.2, 0]], 40), M.keramika, { x: P.mx, y: 850.5, z: P.mz, seselis: false }),
    tinkl(cil(17.5, 0.5, 40), M.juoda, { x: P.mx, y: 831.7, z: P.mz, seselis: false }));
}

// Vienos svirties maišytuvas; pradžia – pagrindo apačia
export function maisytuvas() {
  const g = new THREE.Group();
  g.add(tinkl(lenktas([[0, 0], [25, 0, 1], [25, 5, 1.5], [22.5, 8, 2], [21.5, 60, 0], [22, 96, 2], [21, 99, 1], [0, 99]], 72), M.chromas));
  // snapas: ovalus skerspjūvis išilgai lenktos ašies
  const kr = new THREE.CatmullRomCurve3([v3(0, 52, 6), v3(0, 62, 45), v3(0, 66, 85), v3(0, 60, 118), v3(0, 50, 130)]);
  const n = 26, z = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, c = kr.getPointAt(t), d = kr.getTangentAt(t), up = v3(0, d.z, -d.y).normalize(), a = 15.5 - 3 * t, b = 12 - 1.5 * t;
    z.push((q) => { const k = q * Math.PI * 2, x = a * Math.cos(k), y = b * Math.sin(k); return [c.x + x, c.y + up.y * y, c.z + up.z * y]; });
  }
  const pab = z[n]; const cp = kr.getPointAt(1); z.push((q) => { const p = pab(q); return [p[0] * 0.9, cp.y + (p[1] - cp.y) * 0.9 - 1, cp.z + (p[2] - cp.z) * 0.9 + 0.3]; });
  g.add(tinkl(loftas(z, { seg: 48, luzis: 60 }), M.chromas));
  const aer = grupe(tinkl(lenktas([[7.5, -8], [11.5, -8, 1], [11.5, 4], [9, 4]], 48), M.chromas), tinkl(cil(8.5, 1, 32), M.plastikasPilkas, { y: -5.5 }));
  g.add(padek(aer, 0, 50, 128)); aer.name = 'aeratorius';
  // svirtis su dangteliu
  const sv = new THREE.Group(); sv.name = 'svirtis';
  sv.add(tinkl(lenktas([[21.5, 0], [22.3, 1, 0.5], [22.3, 9, 2], [20, 17, 6], [9, 21, 6], [0, 21.5]], 72), M.chromas));
  const rk = []; for (let i = 0; i <= 14; i++) { const t = i / 14, zc = 6 + t * 88, yc = 15 + t * 15 + 5 * t * t, a = 13 - 5 * t + 1.5 * Math.sin(t * 3), b = 4.6 - 1.7 * t; const s = i === 14 ? 0.6 : 1; rk.push((q) => { const k = -q * Math.PI * 2; return [a * s * Math.sign(Math.cos(k)) * Math.abs(Math.cos(k)) ** 0.75, yc + b * s * Math.sin(k), zc]; }); }
  rk.push(() => [0, 35, 94.5]);
  sv.add(tinkl(loftas(rk, { seg: 40, luzis: 60 }), M.chromas));
  sv.add(tinkl(cil(2.3, 0.6, 20), M.raudona, { x: -2.4, y: 5, z: 22.2, rx: Math.PI / 2, seselis: false }), tinkl(cil(2.3, 0.6, 20), M.melyna, { x: 2.4, y: 5, z: 22.2, rx: Math.PI / 2, seselis: false }));
  g.add(padek(sv, 0, 100, 0));
  // apačia: du lizdai M10 ir tvirtinimo smeigė
  g.add(tinkl(cil(20, 6, 48), M.zalvaris, { y: -1 }));
  for (const x of [-8, 8]) g.add(tinkl(verzleSesiakampe(13, 5, 5.2), M.zalvaris, { x, y: -7, z: 4 }), tinkl(cil(5, 0.4, 24), M.juoda, { x, y: -6.6, z: 4, seselis: false }));
  g.add(tinkl(sriegis(4, 62, 1.25, 0.5, 24), M.plienas, { y: -64, z: -9 }));
  return g;
}
export const MLIZDAS = { K: v3(-8, -7, 4), S: v3(8, -7, 4) };
export const maisytuvoTarpine = () => tinkl(sukinys([[17, 0], [24.6, 0], [24.6, 2.4], [17, 2.4], [17, 0]], 56), M.guma);
export function maisytuvoTvirtinimas() {
  const s = (r, r2, h, m) => { const f = new THREE.Shape(); f.absarc(0, 0, r, -0.75, Math.PI + 0.75, false); f.absarc(0, 0, r2, Math.PI + 0.75, -0.75, true); f.closePath(); const g = new THREE.ExtrudeGeometry(f, { depth: h, bevelEnabled: true, bevelSize: 0.4, bevelThickness: 0.4, bevelSegments: 2, curveSegments: 32 }); g.rotateX(Math.PI / 2); return tinkl(g, m); };
  // pasaga: smeigė (z = −9) eina per galinę dalį, žarnelės – per vidurį
  return grupe(padek(s(23, 11.5, 3, M.guma), 0, 0, 0, 0, 0, 0), padek(s(23, 11.5, 2.2, M.plienas), 0, -3.8, 0));
}
export const smeigesVerzle = () => tinkl(verzleSesiakampe(13, 9, 4.1), M.zalvaris);

// Lanksti žarnelė: kreivė keičiama, galai – antgaliai
export class Zarnele {
  constructor(spalva) {
    this.g = new THREE.Group(); this.m = pinimas(3, 30);
    this.v = tinkl(new THREE.BufferGeometry(), this.m); this.g.add(this.v);
    const mova = () => tinkl(lenktas([[5, 0], [7.4, 0, 0.6], [7.4, 6], [6.9, 7], [7.4, 8], [7.4, 14], [6.9, 15], [7.2, 16], [6.8, 20, 1], [5.6, 20]], 36), M.chromasM);
    // viršus: ilgas M10 antgalis su žiedu, apačia: G3/8 veržlė su plokščia tarpine
    this.vir = grupe(tinkl(sriegis(5, 9, 1, 0.5, 28), M.zalvaris, { y: 0 }), tinkl(verzleSesiakampe(11, 6, 3), M.zalvaris, { y: -7 }), tinkl(cil(4.6, 14, 24), M.chromasM, { y: -12 }), padek(mova(), 0, -36, 0));
    this.vir.add(tinkl(new THREE.TorusGeometry(4.9, 0.9, 10, 32), M.guma, { y: -0.4, rx: Math.PI / 2 }));
    this.vz = grupe(tinkl(verzleSesiakampe(19, 13, 8.2), M.chromas), tinkl(lenktas([[7, 13], [8.6, 13], [7.6, 16, 1], [6, 16.5]], 36), M.chromas), tinkl(cil(8.1, 0.4, 32), M.juoda, { y: 2.2, seselis: false }));
    this.tarp = tinkl(sukinys([[4.2, 0], [7.9, 0], [7.9, 2], [4.2, 2], [4.2, 0]], 32), M.guma, { y: 0.6 }); this.vz.add(this.tarp);
    const mv = padek(mova(), 0, 35, 0, Math.PI); this.ap = grupe(this.vz, mv, tinkl(sukinys([[6.9, 0], [7.7, 0], [7.7, 3.5], [6.9, 3.5]], 32), spalva === 'K' ? M.raudona : M.melyna, { y: 25 }));
    this.g.add(this.vir, this.ap);
  }
  // a – viršutinio galo taškas ir kryptis (kur žiūri sriegis), b – apatinio galo veržlės plokštuma ir kryptis nuo ventilio į žarną
  kreive(a, da, b, db, svyra = 60, vija = 0) {
    const up = v3(0, 1, 0);
    this.vir.position.copy(a); this.vir.quaternion.setFromUnitVectors(up, da);
    this.ap.position.copy(b); this.ap.quaternion.setFromUnitVectors(up, db);
    const p0 = a.clone().addScaledVector(da, -34), p3 = b.clone().addScaledVector(db, 33);
    const bz = new THREE.CubicBezierCurve3(p0, p0.clone().addScaledVector(da, -svyra), p3.clone().addScaledVector(db, svyra), p3); let kr = bz;
    if (vija) { kr = new THREE.Curve(); kr.getPoint = (t, o = new THREE.Vector3()) => { bz.getPoint(t, o); const A = 11 * vija * Math.sin(Math.PI * t) ** 0.7, f = t * Math.PI * 6; o.x += A * Math.cos(f); o.z += A * Math.sin(f); return o; }; }
    this.v.geometry.dispose(); this.v.geometry = new THREE.TubeGeometry(kr, 70, 6.1, 18, false);
    const L = kr.getLength(); this.m.map.repeat.set(3, 3); this.m.map.repeat.set(L / 12, 3); this.m.bumpMap.repeat.set(L / 12, 3);
  }
}

// Kampinis ventilis G1/2 × G3/8; pradžia – taškas ant sienos, išėjimas aukštyn
export const VENT = { z: 52, y: 27 };
export function kampinisVentilis(puse) {
  const g = new THREE.Group();
  g.add(tinkl(lenktas([[11, 0], [27, 0], [27, 1.5, 1], [24, 6, 5], [12, 9.5, 2], [11, 9.5]], 64), M.chromas, { rx: Math.PI / 2 }));
  g.add(tinkl(lenktas([[10.5, 0], [10.5, 34], [13.5, 37, 1], [13.5, 64, 1], [11, 66]], 56), M.chromas, { rx: Math.PI / 2 }));
  g.add(tinkl(lenktas([[10, 0], [10, 10], [9, 14, 1], [8.8, 16]], 48), M.chromas, { z: VENT.z, y: 8 }));
  g.add(tinkl(sriegis(8.3, 11, 1.34, 0.8, 40), M.chromasM, { z: VENT.z, y: 16 }), tinkl(cil(5, 0.4, 28), M.juoda, { z: VENT.z, y: 27.1, seselis: false }));
  // rankenėlė su briaunomis
  const r = new THREE.Group(); r.name = 'rankena';
  const z = (y, R, k) => (t) => { const q = R - k * (0.5 + 0.5 * Math.cos(t * Math.PI * 2 * 9)) ** 3; return [q * Math.cos(t * Math.PI * 2), y, -q * Math.sin(t * Math.PI * 2)]; };
  r.add(tinkl(loftas([z(0, 9, 0), z(0, 17, 0), z(1.5, 18.5, 0.6), z(4, 19, 2.4), z(17, 18, 2.2), z(20.5, 16, 0.8), z(21.5, 13, 0), z(20.9, 9.5, 0), z(20.9, 0.01, 0)], { seg: 108, luzis: 45 }), M.chromas));
  const pl = new THREE.Group(); pl.rotation.x = Math.PI / 2; pl.position.z = 68; g.add(pl);
  pl.add(tinkl(cil(9, 0.8, 36), puse === 'K' ? M.raudona : M.melyna, { y: 21.1, seselis: false }));
  const e = etikete(12, 12, (x) => { x.fillStyle = '#fff'; x.font = '700 9px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(puse === 'K' ? 'K' : 'Š', 6, 6.6); }, { px: 16 });
  e.rotation.x = -Math.PI / 2; e.position.y = 21.7; pl.add(e);
  // žymė, kad matytųsi sukimas
  r.add(tinkl(deze(2, 1.2, 6, 0.4), M.juodasPl, { y: 21, z: -13.4 }));
  g.add(padek(r, 0, 0, 68, Math.PI / 2)); g.rankena = r;
  return g;
}
export const akle = () => grupe(tinkl(verzleSesiakampe(19, 12, 0, true), M.zalvaris), tinkl(lenktas([[8, 11.5], [7.6, 12], [7.6, 13.4, 1], [0, 14]], 40), M.zalvaris));

// Nuotako vožtuvas G1 1/4: lėkštė su dangteliu; pradžia – flanšo apačia dubenyje
export function nuotakas() {
  const g = new THREE.Group();
  g.add(tinkl(lenktas([[20, -1], [32, -0.6], [32.5, 0.6, 0.6], [30, 2.4, 1.5], [23, 1, 1], [21, -4], [20, -4]], 72), M.chromas));
  const d = grupe(tinkl(lenktas([[0, 0], [28, 0, 0.6], [28.6, 1.2, 0.8], [26, 3.4, 2], [0, 5]], 72), M.chromas), tinkl(cil(4, 24, 20), M.plastikasPilkas, { y: -12 })); d.name = 'dangtelis';
  g.add(padek(d, 0, 7, 0));
  g.add(tinkl(sriegis(20.6, 60, 2.31, 1, 56), M.chromasM, { y: -68 }), tinkl(cil(17, 0.5, 40), M.juoda, { y: -68.2, seselis: false }));
  g.dangtelis = d;
  return g;
}
export const nuotakoTarpine = () => tinkl(lenktas([[20.8, 0], [31, 0, 0.8], [30, 5, 1.5], [20.8, 6.5]], 56), M.guma);
export const nuotakoVerzle = () => grupe(tinkl(verzleRantyta(31, 13, 20.8, 8, 3), M.juodasPl), tinkl(sukinys([[20.8, 13], [30, 13], [30, 14.6], [20.8, 14.6]], 56), M.plastikas));

// Butelinis sifonas. Pradžia – įvado vamzdžio viršus (ties nuotako sriegio galu). kritimas – kiek išleidimas nuleistas.
// Užtvara – nuo išleidimo dugno iki panardinto vamzdžio galo
export const UZTVARA = 54;
export const SIF = { ivadas: 84, kunoVirsus: -70, isejimas: -96, apacia: -178, vandensLygis: -104 };
export function sifonas() {
  const g = new THREE.Group(), b = (this_ => this_)(fiz({ color: '#f4f4f1', roughness: 0.3, clearcoat: 0.3, clearcoatRoughness: 0.25 }));
  g.plast = b;
  g.ver = grupe(tinkl(verzleRantyta(26, 19, 16.2, 20, 1.8), b)); padek(g.ver, 0, -6, 0); g.add(g.ver);
  const tr = tinkl(cil(16, 72, 48), b, { y: -36 }); g.add(tr);
  // galva
  const k = new THREE.Group();
  k.add(tinkl(lenktas([[16.5, 0], [19, 0], [19, -3], [24, -3, 1], [24, -15, 2], [31, -20, 3], [31, -46, 1], [28.5, -47], [28.5, -52]].reverse(), 72), b, { y: SIF.kunoVirsus }));
  k.add(padek(tinkl(verzleRantyta(24, 17, 16.4, 20, 1.6), b), 0, SIF.kunoVirsus + 3, 0, Math.PI));
  k.children[1].position.y = SIF.kunoVirsus + 6;
  // puodelis su briaunomis
  const pd = (y, R, r) => (t) => { const q = R + r * Math.max(0, Math.cos(t * Math.PI * 2 * 14)) ** 0.5; return [q * Math.cos(t * Math.PI * 2), y, -q * Math.sin(t * Math.PI * 2)]; };
  const Y = SIF.kunoVirsus - 52;
  g.puodas = tinkl(loftas([pd(Y, 28, 0), pd(Y, 33, 0), pd(Y - 2, 34, 0), pd(Y - 4, 34, 1.6), pd(Y - 18, 34, 1.6), pd(Y - 20, 33, 0), pd(Y - 21, 31, 0), pd(Y - 46, 30, 0), pd(Y - 53, 27, 0), pd(Y - 56, 21, 0), pd(Y - 56.5, 0.01, 0)].reverse(), { seg: 168, luzis: 40 }), b); k.add(g.puodas);
  // horizontalus atvamzdis į sieną
  k.add(tinkl(cil(20, 20, 48), b, { y: SIF.isejimas, z: -36, rx: Math.PI / 2 }));
  g.isv = padek(tinkl(verzleRantyta(24, 18, 16.4, 20, 1.6), b), 0, SIF.isejimas, -40, -Math.PI / 2); k.add(g.isv);
  g.add(k);
  // vidus „pjūviui“: panardintas vamzdis ir vanduo
  g.vidus = grupe(tinkl(cil(13, 96, 36), fiz({ color: '#cfd6d8', roughness: 0.3, transparent: true, opacity: 0.55, depthWrite: false }), { y: SIF.kunoVirsus - 48, seselis: false }));
  g.vandens = tinkl(cil(27.5, 1, 40), M.vanduo, { seselis: false }); g.vidus.add(g.vandens); g.add(g.vidus);
  g.vidus.visible = false;
  g.lygis = (mm) => { // mm – užtvaros gylis virš panardinto vamzdžio galo
    const apac = SIF.apacia + 4, galas = SIF.kunoVirsus - 96, h = mm <= 0 ? 0.5 : galas - apac + mm; g.vandens.scale.y = h; g.vandens.position.y = apac + h / 2; };
  g.lygis(0);
  g.skaidrus = (t) => { b.transparent = t; b.opacity = t ? 0.28 : 1; b.depthWrite = !t; b.needsUpdate = true; g.vidus.visible = t; };
  return g;
}
export const kugineTarpine = () => tinkl(lenktas([[15.8, 0], [20.4, 0, 0.4], [20.4, 2, 0.4], [17, 9, 0.6], [15.8, 9]], 56), M.gumaPilka);
// Vamzdis į sieną su rozete; ilgis mm, pradžia prie sifono, ašis −Z
export function isvadas(ilgis) {
  return grupe(tinkl(cil(16, ilgis, 48), M.plastikas, { z: -ilgis / 2, rx: Math.PI / 2 }));
}
export const rozete = () => grupe(tinkl(lenktas([[16.3, 0], [41, 0], [41, 1.5, 1], [34, 9, 6], [18, 13, 2], [16.3, 13]], 72), M.plastikas, { rx: Math.PI / 2 }));
export function nuotekuMova() {
  return grupe(tinkl(lenktas([[22, 0], [29, 0], [29, 6, 1], [27, 8], [27, 14, 1], [22, 14]], 64), M.ppPilkas, { rx: Math.PI / 2 }), tinkl(sukinys([[16.5, 9], [18, 13.5], [22.5, 14.5], [23, 9]], 56), M.guma, { rx: Math.PI / 2 }), tinkl(cil(17, 0.6, 40), M.juoda, { z: 9, rx: Math.PI / 2, seselis: false }));
}
// Kibiras
export function kibiras() {
  const m = std({ color: '#3d6f8e', roughness: 0.5, side: THREE.DoubleSide });
  const g = grupe(tinkl(lenktas([[0, 0], [95, 0, 6], [128, 215], [133, 218, 1], [133, 226, 2], [127, 226], [92, 5], [0, 4]], 72), m));
  const l = tinkl(new THREE.TorusGeometry(128, 2.4, 10, 60, Math.PI), M.plienas, { y: 212, rx: 0.5 }); g.add(l);
  for (const x of [-131, 131]) g.add(tinkl(cil(9, 6), m, { x, y: 212, rz: Math.PI / 2 }));
  g.vanduo = tinkl(cil(100, 1.5, 48), M.vanduo, { y: 22, seselis: false }); g.vanduo.visible = false; g.add(g.vanduo);
  return g;
}
export function reguliuojamasRaktas() {
  const s = new THREE.Shape(); // kotas
  s.moveTo(-9, 0); s.quadraticCurveTo(-12, -90, -11, -165); s.quadraticCurveTo(-11, -178, 0, -178); s.quadraticCurveTo(11, -178, 11, -165); s.quadraticCurveTo(12, -90, 9, 0); s.closePath();
  const h = new THREE.Path(); h.absarc(0, -164, 5, 0, Math.PI * 2, true); s.holes.push(h);
  const ex = (sh, d) => { const g = new THREE.ExtrudeGeometry(sh, { depth: d - 2, bevelEnabled: true, bevelSize: 1, bevelThickness: 1, bevelSegments: 3, curveSegments: 20 }); g.translate(0, 0, -d / 2 + 1); return g; };
  const gal = new THREE.Shape(); gal.moveTo(-9, -6); gal.bezierCurveTo(-26, 2, -30, 16, -26, 30); gal.lineTo(-20, 47); gal.lineTo(-9.8, 47); gal.lineTo(-9.8, 20); gal.lineTo(24, 20); gal.bezierCurveTo(25, 8, 18, -2, 9, -6); gal.closePath();
  const zd = new THREE.Shape(); zd.moveTo(9.8, 21); zd.lineTo(9.8, 45); zd.lineTo(17, 45); zd.quadraticCurveTo(24, 38, 25, 21); zd.closePath();
  return grupe(tinkl(ex(s, 8), M.chromasM), tinkl(ex(gal, 14), M.chromasM), tinkl(ex(zd, 12), M.plienas), tinkl(verzleRantyta(6.5, 12, 0.1, 12, 1.2), M.plienas, { x: 9, y: 9, rz: Math.PI / 2 }));
}
export function popierius() {
  const g = grupe(tinkl(lenktas([[20, 0], [52, 0, 1], [52, 100, 1], [20, 100], [20, 0]], 64), std({ color: '#fbfaf6', roughness: 0.95 })), tinkl(sukinys([[18.5, -0.5], [20.5, -0.5], [20.5, 100.5], [18.5, 100.5], [18.5, -0.5]], 48), std({ color: '#b08d62', roughness: 0.9, side: 2 })));
  g.add(tinkl(new THREE.BoxGeometry(56, 99, 0.6), std({ color: '#fbfaf6', roughness: 0.95 }), { x: 27, y: 50, z: 51.8, ry: 0.06 }));
  return g;
}
export function gulsciukas() {
  const g = grupe(tinkl(deze(150, 38, 20, 3), M.geltona), tinkl(deze(152, 5, 21, 1), M.juodasPl, { y: 17.5 }), tinkl(deze(152, 5, 21, 1), M.juodasPl, { y: -17.5 }));
  g.add(tinkl(cil(6.5, 42, 24), fiz({ color: '#c9ea5a', roughness: 0.05, transparent: true, opacity: 0.85 }), { y: 6, rz: Math.PI / 2, z: 5 }), tinkl(deze(12, 5, 5, 2.4), M.plastikas, { y: 9, z: 8 }));
  for (const x of [-8, 8]) g.add(tinkl(new THREE.TorusGeometry(6.7, 0.4, 6, 30), M.juodasPl, { x, y: 6, z: 5, ry: Math.PI / 2 }));
  return g;
}
export { vamzdis };
