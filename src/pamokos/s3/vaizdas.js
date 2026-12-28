// S3 vaizdas: praustuvas, atvadas su nuolydžiu, stovas su trišakiu, WC ir vėdinimas. Būsena → 3D.
import { THREE, v3, grupe, padek, tinkl, cil, deze, lenktas, sukinys } from '../../trimate/formos.js';
import { M, plyteles, std, dazai, fiz } from '../../trimate/medziagos.js';
import { rutulinis } from '../../trimate/detales/vamzdziai.js';
import { praustuvas, maisytuvas, kibiras, gulsciukas } from '../../trimate/detales/santechnika.js';
import { Detale, Reiksme, Lasai } from '../../trimate/judesys.js';
import { nuotekis } from './logika.js';

const T2 = Math.PI / 2, BX = -1100, SX = 900, Z = 70, YT = 300, WX = 1350, MX = 720, PX = BX + 5, TOP = 1350;
const pilka = () => std({ color: '#9aa0a4', roughness: 0.55 }); // PP vamzdis
const R = (dn) => (dn || 50) / 2;
const yS = (s) => YT + (s.nuol || 0) * 10; // praustuvo galo aukštis
const yx = (s, x) => YT + ((MX - x) / (MX - PX)) * (yS(s) - YT); // vamzdžio aukštis ties x
// atkarpa tarp dviejų taškų
function atk(a, b, r, m) {
  const d = b.clone().sub(a), o = tinkl(cil(r, d.length(), 28), m);
  o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(v3(0, 1, 0), d.normalize()); return o;
}
const lauzte = (tsk, r, m) => grupe(...tsk.slice(1).map((p, i) => atk(tsk[i], p, r, m)), ...tsk.slice(1, -1).map((p) => tinkl(new THREE.SphereGeometry(r, 24, 16), m, { x: p.x, y: p.y, z: p.z })));
// mova (platėjantis galas) ašyje a → b
const movaG = (a, b, r, m) => atk(a, b, r + 5, m);
// gabalas ant grindų: ašis X, dešinysis galas pjautas kampu
function ruosinys(L, r, kampas) {
  const g = cil(r, L, 36); g.rotateZ(-T2); const p = g.attributes.position, t = Math.tan((kampas * Math.PI) / 180);
  for (let i = 0; i < p.count; i++) if (p.getX(i) > L / 2 - 1) p.setX(i, p.getX(i) + p.getY(i) * t);
  g.computeVertexNormals(); return g;
}
function apkaba(r, tvirta) {
  const m = tvirta ? M.chromasM : M.juodasPl;
  return grupe(tinkl(new THREE.TorusGeometry(r + 3, tvirta ? 4 : 3, 10, 40, tvirta ? Math.PI * 2 : Math.PI * 1.75), m, { ry: T2, rx: tvirta ? 0 : 0.4 }), tinkl(cil(4, Z - r - 3, 12), M.chromasM, { z: -(Z + r + 3) / 2, rx: T2 }), tinkl(deze(34, 34, 5, 3), M.chromasM, { z: -Z + 2.5 }));
}
function klozetas() {
  const k = M.keramika;
  const dubuo = tinkl(lenktas([[0, 0], [105, 0, 8], [100, 120, 30], [185, 300, 40], [190, 400, 4], [178, 410, 4], [150, 400, 20], [95, 270, 40], [0, 250]], 64), k, { z: 330 });
  dubuo.scale.set(0.95, 1, 1.25);
  const bak = tinkl(deze(380, 420, 170, 26), k, { y: 620, z: 95 }), dang = tinkl(deze(396, 30, 186, 10), k, { y: 845, z: 95 });
  const mygt = tinkl(cil(26, 14, 40), M.chromas, { y: 868, z: 95 });
  const g = grupe(dubuo, bak, dang, mygt, tinkl(deze(230, 320, 150, 40), k, { y: 250, z: 150 })); g.mygt = mygt; return g;
}
function sifonasS3(tipas) {
  const b = fiz({ color: '#f4f4f1', roughness: 0.3, clearcoat: 0.3 }), g = new THREE.Group(), v = (x, y, z) => v3(x, y, z);
  if (tipas === 'tiesiai') { g.add(atk(v(BX, 704, 215), v(BX, 600, 215), 20, b)); g.isejimas = v(BX, 600, 215); return g; }
  g.add(tinkl(cil(34, 16, 40), b, { x: BX, y: 696, z: 215 }));
  if (tipas === 75) { g.add(atk(v(BX, 690, 215), v(BX, 640, 215), 20, b), tinkl(lenktas([[0, 0], [34, 0, 12], [46, 30, 8], [46, 118, 6], [36, 130, 4], [0, 130]], 56), b, { x: BX, y: 515, z: 215 })); g.isejimas = v(BX, 615, 170); }
  else { g.add(atk(v(BX, 690, 215), v(BX, 668, 215), 20, b), tinkl(cil(62, 40, 48), b, { x: BX, y: 650, z: 215 })); g.isejimas = v(BX, 650, 155); }
  return g;
}
export function kurti(sc) {
  const g = new THREE.Group();
  g.add(tinkl(new THREE.PlaneGeometry(4000, 2400), dazai('#dfe3dd', 10, 6), { y: 1200, z: -2, seselis: false }));
  g.add(tinkl(new THREE.PlaneGeometry(4000, 2400), plyteles(4000, 2400, 600, 600, { spalva: '#a9a49b', siule: '#8f8b83', blizgus: 0.45 }), { z: 1200, rx: -T2, seselis: false }));
  // praustuvas su maišytuvu ir vandens ventiliu
  g.add(padek(praustuvas(), BX, 0, 0), padek(maisytuvas(), BX, 850.5, 50));
  const tk = M.chromas; g.add(lauzte([v3(-1600, 500, 40), v3(BX - 60, 500, 40), v3(BX - 60, 800, 40), v3(BX - 30, 840, 55)], 8, tk));
  const lv = padek(rutulinis(), -1450, 500, 40); g.add(lv); const lvR = new Reiksme(sc, (k) => { lv.rankena.rotation.z = -T2 * (1 - k); }, 1);
  // stovas
  const st = pilka(); g.add(atk(v3(SX, 0, Z), v3(SX, TOP, Z), 55, st));
  for (const y of [30, 700, 1180]) g.add(tinkl(cil(61, 40, 40), st, { x: SX, y, z: Z }));
  for (const y of [520, 1100]) g.add(padek(apkaba(55, true), SX, y, Z, 0, 0, T2));
  const wc = padek(klozetas(), WX, 0, 0); g.add(wc);
  // keičiamos dalys: perpiešiamos, kai pasikeičia jų būsena
  const dalis = (raktas, statyk) => { let sen = null, obj = null; return (s) => { const r = JSON.stringify(raktas(s)); if (r === sen) return obj; sen = r; if (obj) g.remove(obj); obj = statyk(s) || new THREE.Group(); g.add(obj); return obj; }; };
  let rent = false;
  const movos = fiz({ color: '#8b9196', roughness: 0.5 });
  // 87° – stačia atšaka; 45 – alkūnė ir 45° atšaka, srovė įteka žemyn (pasrovui); 45pries – atvirkščiai
  const fit = dalis((s) => [s.tris], (s) => {
    if (!s.tris) return grupe(tinkl(cil(56, 90, 40), M.juodasPl, { x: SX, y: YT - 90, z: Z, seselis: false }));
    const kr = s.tris === '87' ? 0 : s.tris === '45' ? -1 : 1, a = v3(MX - 10, YT, Z), e = v3(MX + 45, YT, Z), b = v3(SX, YT + kr * (SX - e.x), Z);
    const tarp = (k) => e.clone().lerp(b, k);
    const o = grupe(movaG(a, v3(MX + 30, YT, Z), 25, movos), tinkl(cil(62, 160, 40), movos, { x: SX, y: b.y, z: Z }), lauzte([v3(MX + 30, YT, Z), e, b], 26, movos));
    if (kr) o.add(movaG(v3(MX + 30, YT, Z), e, 26, movos), movaG(e, tarp(0.18), 26, movos)); // alkūnės movos abipus posūkio
    o.add(movaG(tarp(0.45), b, 31, movos)); // trišakio atšaka
    return o;
  });
  const ziedas = dalis((s) => [s.tris && s.ziedas, s.tepta, s.ivest], (s) => s.tris && s.ziedas && tinkl(new THREE.TorusGeometry(28, 4, 12, 48), s.tepta ? std({ color: '#2e3a40', roughness: 0.08, metalness: 0.3 }) : std({ color: '#16181a', roughness: 0.9 }), { x: MX - 12, y: YT, z: Z, ry: T2 }));
  const linija = dalis((s) => [s.dn, s.ivest, s.tarp, s.nuol, s.trasa, s.wcd], (s) => {
    const o = new THREE.Group(), m = pilka();
    if (s.ivest) {
      const galas = v3(MX + 30 - (s.tarp ?? 10), YT, Z), pr = v3(PX, yS(s), Z);
      o.add(tinkl(new THREE.TorusGeometry(R(s.dn) + 1.5, 4, 10, 40), std({ color: '#1f63b5', roughness: 0.5 }), { x: MX - 12 - (s.tarp ?? 10), y: YT, z: Z, ry: T2 })); // atitraukimo žyma
      o.add(s.trasa === 'aplinkui' ? lauzte([pr, v3(PX, yS(s), 430), v3(-200, yx(s, -200), 430), v3(-200, yx(s, -200), Z), galas], R(s.dn), m) : atk(pr, galas, R(s.dn), m));
    }
    if (s.wcd) o.add(lauzte([v3(WX, 250, 140), v3(WX, 215, Z), v3(SX + 50, 180, Z)], R(s.wcd), m), movaG(v3(SX + 45, 180, Z), v3(SX + 80, 184, Z), R(s.wcd), movos));
    return o;
  });
  const pl = dalis((s) => [s.dn, s.pj, s.nusk, s.ivest], (s) => {
    if (!s.dn || s.ivest) return null;
    const r = R(s.dn), x0 = -620, x1 = s.pj === null ? 260 : 80, o = grupe(tinkl(ruosinys(x1 - x0, r, s.pj || 0), pilka(), { x: (x0 + x1) / 2, y: r + 1, z: 380 }));
    if (s.pj === null) o.add(tinkl(new THREE.TorusGeometry(r + 0.6, 0.9, 8, 40), M.raudona, { x: 80, y: r + 1, z: 380, ry: T2 }));
    else if (s.nusk) o.add(tinkl(cil(r - 3, 8, 36, r), std({ color: '#c3c8cb', roughness: 0.35 }), { x: x1 + 3, y: r + 1, z: 380, rz: -T2 }));
    else for (let i = 0; i < 9; i++) { const k = (i / 9) * Math.PI * 2; o.add(tinkl(deze(7, 2.5, 4, 0.4), st, { x: x1 + 3 + Math.sin(k) * r * Math.tan((s.pj * Math.PI) / 180), y: r + 1 + Math.sin(k) * r, z: 380 + Math.cos(k) * r })); }
    return o;
  });
  const prav = dalis((s) => [s.prav, s.nuol, s.dn], (s) => {
    if (!s.prav) return null;
    const y = yS(s), atv = s.prav === 'neuzsukta' ? 16 : 0, m = pilka();
    return grupe(tinkl(cil(31, 56, 40), m, { x: PX, y, z: Z }), atk(v3(PX, y, Z), v3(PX, y, Z + 34), 27, m), tinkl(cil(31, 12, 12), M.juodasPl, { x: PX, y, z: Z + 38 + atv, rx: T2 }), tinkl(deze(34, 9, 10, 2), M.juodasPl, { x: PX, y, z: Z + 48 + atv, rz: atv ? 0.6 : 0 }));
  });
  const sif = dalis((s) => [s.sif, s.nuol, s.prav], (s) => {
    if (!s.sif) return null;
    const o = sifonasS3(s.sif), e = o.isejimas, y = s.prav ? yS(s) + 28 : yS(s);
    o.add(lauzte([e, v3(BX, e.y, Z), v3(BX, y, Z), ...(s.prav ? [] : [v3(PX, y, Z)])], 20, fiz({ color: '#f4f4f1', roughness: 0.35 })));
    return o;
  });
  const apk = dalis((s) => [s.a1, s.a2, s.nuol, s.dn], (s) => grupe(s.a1 && padek(apkaba(R(s.dn), s.a1 === 'tvirta'), MX - 45, yx(s, MX - 45), Z), s.a2 && padek(apkaba(R(s.dn), s.a2 === 'tvirta'), -120, yx(s, -120), Z)));
  const virsus = dalis((s) => [s.vozt], (s) => {
    const m = pilka(), vz = () => { const v = grupe(tinkl(cil(57, 30, 40), m, { y: 15 }), tinkl(lenktas([[0, 0], [72, 0, 6], [72, 62, 18], [30, 92, 10], [0, 94]], 48), M.plastikas, { y: 30 })); for (let i = 0; i < 5; i++) v.add(tinkl(cil(73, 4, 40), M.juodasPl, { y: 42 + i * 8 })); return v; };
    if (!s.vozt) return tinkl(cil(50, 2, 40), M.juoda, { x: SX, y: TOP + 2, z: Z, seselis: false });
    if (s.vozt === 'kanalas') { const o = grupe(lauzte([v3(SX, TOP, Z), v3(SX, TOP + 90, Z), v3(SX - 260, TOP + 90, 30)], 50, m), tinkl(deze(150, 150, 8, 3), M.plastikas, { x: SX - 310, y: TOP + 90, z: 4 })); for (let i = -2; i <= 2; i++) o.add(tinkl(deze(120, 7, 4, 1), M.juodasPl, { x: SX - 310, y: TOP + 90 + i * 22, z: 9 })); return o; }
    if (s.vozt === 'gulscias') return grupe(lauzte([v3(SX, TOP, Z), v3(SX, TOP + 70, Z), v3(SX - 70, TOP + 70, Z)], 55, m), padek(vz(), SX - 70, TOP + 70, Z, 0, 0, T2));
    return padek(vz(), SX, TOP, Z);
  });
  const apd = dalis((s) => [s.apd], (s) => {
    if (!s.apd) return null;
    const m = std({ color: '#e9e6df', roughness: 0.6 }), o = grupe(tinkl(deze(1980, 390, 14, 3), m, { x: -140, y: 315, z: 150 }), tinkl(deze(1980, 14, 140, 3), m, { x: -140, y: 510, z: 80 }));
    if (s.apd === 'dureles') o.add(tinkl(deze(200, 200, 8, 3), M.plastikas, { x: PX + 40, y: 345, z: 160 }), tinkl(cil(9, 12, 20), M.chromas, { x: PX + 115, y: 345, z: 170, rx: T2 }));
    return o;
  });
  const gl = det(gulsciukas(), [0, 120, 60]);
  function det(o, nuo) { g.add(o); return new Detale(sc, o, { nuo }); }
  const kib = padek(kibiras(), BX, 0, 215); g.add(kib);
  // nuotėkiai ir balos
  const lasai = new Lasai(sc, g);
  const bala = new THREE.Mesh(new THREE.CircleGeometry(1, 64), new THREE.MeshPhysicalMaterial({ color: '#7f8f96', roughness: 0.02, transparent: true, opacity: 0.45, clearcoat: 1, depthWrite: false })); bala.rotation.x = -T2; bala.visible = false; g.add(bala);
  const balaR = new Reiksme(sc, (k) => { bala.visible = k > 0.01; bala.scale.set(380 * k, 260 * k, 1); });
  let pask = null, krt = 0;
  const veliau = (f, ms) => { const k = krt; setTimeout(() => { if (k === krt) { f(); sc.reikia(true); } }, ms); };
  const skaidrink = () => { for (const m of [movos]) { m.transparent = rent; m.opacity = rent ? 0.28 : 1; m.depthWrite = !rent; m.needsUpdate = true; } };

  function atnaujink(s, { anim = true } = {}) {
    lvR.dek(s.iv ? 1 : 0, { anim, ms: 700 });
    for (const d of [fit, ziedas, linija, pl, prav, sif, apk, virsus, apd]) d(s);
    skaidrink(); kib.visible = !!s.kib && !s.apd; // prieš dengiant kibiras išnešamas
    const u = Math.atan2(yS(s) - YT, MX - PX);
    gl.dek(s.nuol !== null && !s.apd, [-850, yx(s, -850) + R(s.dn) + 20, Z], [0, 0, -u], { anim });
    pask = structuredClone(s); sc.reikia(true);
  }
  const vietos = (s) => ({ A: v3(MX - 8, YT - 28, Z + 12), P: v3(PX, yS(s) - 30, Z + 40), sifonas: v3(BX, 590, 215), wc: v3(SX - 20, YT, Z + 60) });
  function efektas(i, s) {
    const V = vietos(s), a = V[i.vieta] || V.sifonas;
    if (i.efektas === 'potvynis') {
      lasai.saltinis('potv', a, 220, { r: 4.2, greitis: [0, -200, 260], sklaida: 650, dugnas: 1 }); bala.position.set(a.x, 1.2, 300); balaR.dek(1, { ms: 2600 }); veliau(() => lasai.saltinis('potv', a, 0), 2600);
    }
    if (i.efektas === 'lasa') { lasai.saltinis('lasa', a, 9, { r: 3, dugnas: 1, sklaida: 6 }); veliau(() => lasai.saltinis('lasa', a, 0), 3500); }
    sc.reikia(true);
  }
  function isvalyk() { krt++; balaR.dek(0, { anim: false }); lasai.valyk(); }
  function taskas(t, s) {
    const n = vietos(s);
    switch (t) {
      case 'ventilis': return v3(-1450, 500, 90);
      case 'ciaupas': return v3(BX, 915, 150);
      case 'sifonas': return v3(BX, 560, s.sif ? 262 : 215);
      case 'pradzia': return v3(PX, yS(s), 120);
      case 'galasP': return v3(-850, yx(s, -850) + 35, Z + 10);
      case 'trasa': return v3(-150, 330, 90);
      case 'atvadas': return v3(-350, yx(s, -350), 95);
      case 'a2': return v3(-120, yx(s, -120), 95);
      case 'siena': return v3(300, 420, s.apd ? 165 : 150);
      case 'galas': return v3(80, 40, 380);
      case 'stovas': return v3(SX, 420, 130);
      case 'movaA': return s.ivest || s.tris ? v3(MX, YT + 4, Z + 34) : n.wc.clone().add(v3(-80, 0, 0));
      case 'a1': return v3(MX - 60, yx(s, MX - 60), Z + 30);
      case 'wc': return v3(1150, 200, 140);
      case 'nuleidimas': return v3(WX, 882, 95);
      case 'virsus': return v3(SX, TOP + (s.vozt ? 100 : 20), Z + 40);
      default: return null;
    }
  }
  const ant = (o, rx = 0, ry = 0, rz = 0) => padek(grupe(o), 0, 0, 0, rx, ry, rz);
  const vm = (L, r = 25) => tinkl(cil(r, L, 36), pilka(), { rz: -T2 });
  const mini = {
    rulete: () => grupe(tinkl(deze(70, 66, 34, 12), M.geltona), tinkl(cil(20, 1, 40), M.juodasPl, { z: 17.4, rx: T2 }), tinkl(deze(90, 0.8, 19, 0.3), M.geltona, { x: 72, y: -28 })),
    pjuklas: () => ant(grupe(tinkl(deze(220, 50, 2, 0.5), M.chromasM), tinkl(deze(220, 10, 7, 2), M.juodasPl, { y: 26 }), tinkl(deze(90, 40, 16, 12), M.geltona, { x: -145, y: 14 })), 0, 0, -0.5),
    peilis: () => ant(grupe(tinkl(deze(110, 28, 16, 8), M.raudona), tinkl(deze(70, 16, 1.5, 0.3), M.chromasM, { x: 85, y: 4 })), 0, 0, 0.6),
    gulsciukas: () => ant(gulsciukas(), 0, 0, 0.3), servetele: () => ant(tinkl(deze(90, 90, 8, 3), std({ color: '#fbfaf6', roughness: 0.95 })), -0.5, 0, 0.3), kibiras,
    vamzdis: () => ant(vm(220), 0, 0.5, 0.5),
    trisakis: () => ant(grupe(tinkl(cil(30, 150, 36), movos), atk(v3(0, -10, 0), v3(70, 60, 0), 27, movos)), 0, 0, 0),
    pravala: () => ant(grupe(vm(110, 30), tinkl(cil(33, 16, 12), M.juodasPl, { x: 63, rz: -T2 })), 0, 0.6, 0.2),
    ziedas: () => ant(tinkl(new THREE.TorusGeometry(30, 6, 12, 48), M.juodasPl), -0.6),
    tepalas: () => ant(grupe(tinkl(cil(24, 90, 36), M.plastikas), tinkl(cil(14, 22, 36), M.raudona, { y: 56 })), 0, 0, 0.2),
    apkaba: () => ant(apkaba(25, true), 0, 0.7, 0),
    sifonas: () => { const o = sifonasS3(75); o.position.set(-BX, -600, -215); return grupe(o); },
    voztuvas: () => grupe(tinkl(lenktas([[0, 0], [52, 0, 6], [52, 46, 14], [22, 68, 8], [0, 70]], 48), M.plastikas), tinkl(cil(40, 24, 40), pilka(), { y: -12 }), tinkl(sukinys([[52.5, 18], [53, 24], [52.5, 30]], 48), M.juodasPl)),
    apdaila: () => ant(grupe(tinkl(deze(220, 130, 10, 3), std({ color: '#e9e6df', roughness: 0.6 })), tinkl(deze(60, 60, 6, 2), M.plastikas, { x: -50, z: 8 })), 0, 0.5, 0),
  };
  return {
    saknis: g, atnaujink, efektas, isvalyk, taskas, miniatiura: (id) => mini[id]?.(),
    rodymas: { saule: [900, 2600, 2500], taikinys: [0, 600, 100], aprep: 1800, min: 60 },
    rentgenas: { pav: 'Movos pjūvis', f: (v) => { rent = v; if (pask) atnaujink(pask, { anim: false }); } },
    zonos: {
      visas: { is: [300, 1500, 3300], i: [0, 650, 100], plotis: 3100, aukstis: 1700 },
      praustuvas: { is: [BX + 420, 1000, 1500], i: [BX, 560, 100], plotis: 1000, aukstis: 850 },
      galas: { is: [-100, 700, 1350], i: [-150, 60, 350], plotis: 950, aukstis: 450 },
      stovas: { is: [MX - 180, 560, 950], i: [MX + 110, 250, Z], plotis: 460, aukstis: 380 },
      wc: { is: [WX - 300, 1100, 1900], i: [WX - 150, 480, 120], plotis: 850, aukstis: 850 },
      virsus: { is: [SX - 420, TOP + 200, 1050], i: [SX - 110, TOP + 60, Z], plotis: 620, aukstis: 420 },
    },
  };
}
