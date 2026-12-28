// S1 vaizdas: būsena → 3D. Praustuvas pakabintas, ventiliai ir nuotako mova jau sienoje.
import { THREE, v3, grupe, padek, tinkl, cil, deze, loftas, superelipse } from '../../trimate/formos.js';
import { M, plyteles, mediena, std } from '../../trimate/medziagos.js';
import * as D from '../../trimate/detales/santechnika.js';
import { Detale, Reiksme, Lasai } from '../../trimate/judesys.js';
import L, { nuotekiai } from './logika.js';

const VX = { K: -75, S: 75 }, VY = 520, NZ = D.P.nz, MZ = D.P.mz, ST = { x: 640, y: 640, z: 330 }, IY = 552, GR = 50; // GR – grindų lygis: praustuvo viršus (850) nuo jų 0,80 m
const UP = v3(0, 1, 0);
export function kurti(sc) {
  const g = new THREE.Group();
  // patalpa
  const plyt = plyteles(3600, 2400, 600, 300, { spalva: '#c3cac7', siule: '#e4e5e1' });
  g.add(tinkl(new THREE.PlaneGeometry(3600, 2400), plyt, { y: 1200, seselis: false }));
  g.add(tinkl(new THREE.PlaneGeometry(3600, 2600), plyteles(3600, 2600, 600, 600, { spalva: '#a9a49b', siule: '#8f8b83', blizgus: 0.45 }), { y: GR, z: 1300, rx: -Math.PI / 2, seselis: false }));
  g.add(D.praustuvas(), D.skyleMaisytuvui());
  const juoda = tinkl(cil(23, 0.6, 40), M.juoda, { y: 709, z: NZ, seselis: false }); g.add(juoda);
  for (const x of [-190, 190]) g.add(tinkl(deze(30, 60, 24, 5), M.keramika, { x, y: 800, z: 12 }));
  // stalas
  const lenta = mediena(1, 1), koja = std({ color: '#8c8f91', roughness: 0.4, metalness: 0.6 });
  g.add(tinkl(deze(520, 24, 420, 4), lenta, { x: ST.x + 20, y: ST.y - 12, z: ST.z }));
  for (const a of [-1, 1]) for (const b of [-1, 1]) g.add(tinkl(cil(11, ST.y - 24 - GR, 16), koja, { x: ST.x + 20 + a * 230, y: (ST.y - 24 + GR) / 2, z: ST.z + b * 180 }));
  g.add(tinkl(deze(230, 3, 300, 1.4), std({ color: '#6f8791', roughness: 0.95 }), { x: ST.x - 60, y: ST.y + 1.5, z: ST.z }));
  // ventiliai
  const vent = {}, ran = {}, akl = {};
  for (const p of ['K', 'S']) { vent[p] = padek(D.kampinisVentilis(p), VX[p], VY, 0); g.add(vent[p]); ran[p] = new Reiksme(sc, (k) => { vent[p].rankena.rotation.y = -k * Math.PI * 2 * 1.75; }, 1); akl[p] = new Detale(sc, D.akle(), { nuo: [0, 70, 60] }); g.add(akl[p].o); }
  g.add(padek(D.nuotekuMova(), 0, IY, 0));
  // detalės
  const det = (o, nuo) => { const q = new Detale(sc, o, { nuo }); g.add(o); return q; };
  const mais = det(D.maisytuvas(), [0, 160, 40]), mObj = mais.o, svirt = mObj.getObjectByName('svirtis'), aer = mObj.getObjectByName('aeratorius');
  const sv = new Reiksme(sc, (k) => { svirt.rotation.x = -k * 0.42; });
  const aerR = new Reiksme(sc, (k) => { aer.position.y = 50 - k * 60; aer.rotation.y = k * 12; aer.visible = k < 0.98; });
  const pad = det(D.maisytuvoTarpine(), [0, 0, 60]), tvG = det(D.maisytuvoTvirtinimas(), [0, -70, 0]), tvV = det(D.smeigesVerzle(), [0, -90, 0]);
  const vtV = det(D.nuotakoTarpine(), [0, 90, 0]), vtA = det(D.nuotakoTarpine(), [0, -120, 60]), voz = det(D.nuotakas(), [0, 150, 0]), vver = det(D.nuotakoVerzle(), [0, -130, 60]);
  const kamst = new Reiksme(sc, (k) => { voz.o.dangtelis.position.y = 7 - 5.4 * k; });
  const sif = det(D.sifonas(), [0, -60, 160]), kug = det(D.kugineTarpine(), [0, 90, 0]), isv = det(D.isvadas(172), [0, 0, 120]), roz = det(D.rozete(), [0, 0, 100]);
  const puod = new Reiksme(sc, (k) => { sif.o.puodas.position.set(0, -k * 90, k * 60); sif.o.puodas.rotation.y = k * 6; });
  const nuos = grupe(...Array.from({ length: 7 }, (_, i) => tinkl(new THREE.TorusGeometry(9 + i * 2, 1.6, 6, 20, 4), std({ color: '#4b4136', roughness: 1 }), { y: i * 2.4, rx: 1.4 + i * 0.13, rz: i })));
  padek(nuos, 0, D.SIF.apacia + 8, 0); sif.o.add(nuos);
  const kib = det(D.kibiras(), [0, 0, 320]), gul = det(D.gulsciukas(), [0, 160, 60]);
  const tiesus = new THREE.Group(), tm = std({ color: '#d9dad6', roughness: 0.5 });
  const banga = (kr, r) => { const n = 220, z = []; for (let i = 0; i <= n; i++) { const t = i / n, c = kr.getPointAt(t), d = kr.getTangentAt(t), a = v3(1, 0, 0), b = d.clone().cross(a).normalize(), R = r + 1.7 * Math.sin(i * 1.05); z.push((q) => { const k = q * Math.PI * 2, x = R * Math.cos(k), y = R * Math.sin(k); return [c.x + a.x * x + b.x * y, c.y + a.y * x + b.y * y, c.z + a.z * x + b.z * y]; }); } return loftas(z, { seg: 28, luzis: 180 }); };
  tiesus.add(tinkl(banga(new THREE.CatmullRomCurve3([v3(0, 655, NZ), v3(0, 610, NZ - 4), v3(0, 570, NZ - 60), v3(0, 553, NZ - 130), v3(0, IY, 10)]), 17), tm)); const ties = det(tiesus, [0, -60, 160]);
  // plokščios tarpinės matomos prie laisvo galo
  const z = { K: new D.Zarnele('K'), S: new D.Zarnele('S') }, zd = {};
  for (const p of ['K', 'S']) { g.add(z[p].g); z[p].g.visible = false; }
  // vanduo
  const srv = tinkl(cil(6.2, 1, 24, 7.2), M.vanduo, { seselis: false }); srv.visible = false; g.add(srv);
  const srv2 = tinkl(cil(5, 1, 20), M.vanduo, { seselis: false }); srv2.visible = false; g.add(srv2);
  const dub = new THREE.Mesh(new THREE.CircleGeometry(1, 72), M.vanduo); dub.rotation.x = -Math.PI / 2; dub.visible = false; g.add(dub);
  const dubR = new Reiksme(sc, (k) => { dub.visible = k > 0.02; const y = 722 + 70 * k; dub.position.set(0, y, 217 + 26 * k); dub.scale.set(70 + 150 * k ** 0.6, 55 + 92 * k ** 0.6, 1); });
  const bala = new THREE.Mesh(new THREE.CircleGeometry(1, 64), new THREE.MeshPhysicalMaterial({ color: '#7f8f96', roughness: 0.02, transparent: true, opacity: 0.45, clearcoat: 1, depthWrite: false })); bala.rotation.x = -Math.PI / 2; bala.position.set(0, 1.2, 260); bala.visible = false; g.add(bala);
  const balaR = new Reiksme(sc, (k) => { bala.visible = k > 0.01; bala.scale.set(420 * k, 300 * k, 1); });
  const lasai = new Lasai(sc, g, GR);
  const popM = std({ color: '#fdfcf8', roughness: 0.95, side: THREE.DoubleSide }), pop = grupe(tinkl(new THREE.PlaneGeometry(46, 30, 12, 1), popM)), dem = tinkl(new THREE.CircleGeometry(8, 24), std({ color: '#8fb4c2', roughness: 0.6 }), { z: 0.6, y: -4, seselis: false }); pop.add(dem); pop.visible = false; g.add(pop);
  let rent = false, pask = null;

  const galasLaisvas = (s, p) => (s.ideta ? { b: v3(VX[p] * 0.78, 585, 78), db: v3(0, 1, 0.12).normalize() } : { b: v3(ST.x - 60 + (p === 'K' ? -70 : 60), ST.y + 14, ST.z + 175), db: v3(p === 'K' ? 0.35 : -0.35, 0, -1).normalize() });
  const mPoza = (s) => (s.ideta ? { p: v3(0, 851 + (s.pad ? 2.4 : 0), MZ), q: new THREE.Quaternion() } : { p: v3(ST.x - 60, ST.y + 28, ST.z - 60), q: new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0)) });
  const zTaskai = (s, p) => {
    const m = mPoza(s), h = s.ml[p] ? Math.min(0, s.ml[p].sukta) * 7 : 0, a = v3(D.MLIZDAS[p].x, D.MLIZDAS[p].y + 5 + h, D.MLIZDAS[p].z).applyQuaternion(m.q).add(m.p), da = UP.clone().applyQuaternion(m.q);
    const j = s.zv[p]; if (j) return { a, da, b: v3(VX[j.kur], VY + 17, D.VENT.z), db: UP.clone(), v: j.susukta ? 1 : 0, sv: 95 }; const l = galasLaisvas(s, p); return { a, da, ...l, v: 0, sv: s.ideta ? 80 : 40 };
  };
  const zKreive = (p, t) => { z[p].kreive(t.a, t.da, t.b, t.db, t.sv, t.v); };

  function atnaujink(s, { anim = true } = {}) {
    const o = { anim };
    for (const p of ['K', 'S']) { ran[p].dek(s.vent[p], { ...o, ms: 900 }); akl[p].dek(s.akle[p], [VX[p], VY + 16, D.VENT.z], [0, 0, 0], { ...o, sukti: 3 }); }
    const m = mPoza(s), e = new THREE.Euler().setFromQuaternion(m.q); mais.dek(true, m.p.toArray(), [e.x, e.y, e.z], o);
    pad.dek(s.pad, s.ideta ? [0, 851, MZ] : [ST.x - 60, ST.y + 28, ST.z - 60], s.ideta ? [0, 0, 0] : [Math.PI / 2, 0, 0], o);
    tvG.dek(s.tvirt !== null, [0, 831.4, MZ], [0, 0, 0], o); tvV.dek(s.tvirt !== null, [0, 816.2 - (s.tvirt ? 0 : 6), MZ - 9], [0, (s.tvirt || 0) * 2, 0], { ...o, sukti: 3 });
    vtV.dek(s.vt.vir, [0, 717.6, NZ], [0, 0, 0], o); voz.dek(s.vozt, [0, 721.5, NZ], [0, 0, 0], o); vtA.dek(s.vt.ap, [0, 695.2, NZ], [0, 0, 0], o);
    vver.dek(s.vverzle !== null, [0, 680.6 - (s.vverzle >= 0.125 ? 0 : 4), NZ], [0, (s.vverzle || 0) * 6, 0], { ...o, sukti: 2 }); kamst.dek(s.kamstis ? 1 : 0, o); juoda.visible = !s.vozt;
    const f = s.sif && !s.sif.tiesus, dy = f ? s.sif.nuleista - 4 : 0;
    sif.dek(!s.sif?.tiesus, f ? [0, 654 + dy, NZ] : [ST.x + 170, ST.y + 180, ST.z + 40], [0, 0, 0], o);
    const kA = s.kug === 'atvirksciai'; kug.dek(!!s.kug && !(f && s.sif.sukta >= 0.125 && !rent), f ? [0, 652 + dy + (kA ? 9 : 0), NZ] : [ST.x + 170, ST.y + 180 + (kA ? 11 : 1), ST.z + 40], [kA ? Math.PI : 0, 0, 0], o);
    const y1 = 654 + dy + D.SIF.isejimas, z1 = NZ - 44; isv.dek(!!f, [0, y1, z1], [-Math.atan2(y1 - IY, z1), 0, 0], o); roz.dek(!!f, [0, IY, 14.5], [0, 0, 0], o);
    ties.dek(!!s.sif?.tiesus, [0, 0, 0], [0, 0, 0], o); puod.dek(s.puodas ? 0 : 1, o); nuos.visible = s.uzkimsta;
    sif.o.lygis(s.uztvara ? D.UZTVARA : 0); sif.o.skaidrus(rent);
    kib.dek(s.kibiras, [0, GR, 190], [0, 0.5, 0], o); kib.o.vanduo.visible = !s.akle.K || !s.akle.S;
    gul.dek(false, [], [], o); sv.dek(s.svirtis ? 1 : 0, o); aerR.dek(s.purk === 'yra' ? 0 : 1, { ...o, ms: 700 });
    for (const p of ['K', 'S']) {
      const yra = !!s.ml[p]; z[p].tarp.visible = !!s.gt[p]; const t = yra && zTaskai(s, p), r = JSON.stringify(t); if (!yra) { z[p].g.visible = false; zd[p] = null; continue; }
      if (zd[p]?.r === r) continue; const sen = zd[p]?.t || { ...t, a: t.a.clone().addScaledVector(t.da, -90), b: t.b.clone().addScaledVector(t.da, -90) }; zd[p] = { r, t }; z[p].g.visible = true;
      if (!anim) { zKreive(p, t); continue; }
      sc.judink(700, (k) => { if (zd[p]?.r !== r) return; zKreive(p, { a: sen.a.clone().lerp(t.a, k), da: sen.da.clone().lerp(t.da, k).normalize(), b: sen.b.clone().lerp(t.b, k), db: sen.db.clone().lerp(t.db, k).normalize(), sv: sen.sv + (t.sv - sen.sv) * k, v: t.v * k }); });
    }
    dubR.dek(s.dubuo ? 1 : 0, { ...o, ms: s.dubuo ? 1600 : 1400 });
    const teka = s.svirtis && (s.vent.K || s.vent.S), mP = mais.o.position; srv.visible = srv2.visible = false;
    if (teka) { const y0 = 892, y1b = 724; srv.scale.set(s.nesvaru ? 0.45 : 1, y0 - y1b, s.nesvaru ? 0.45 : 1); srv.position.set(0, (y0 + y1b) / 2, MZ + 128); srv.visible = true; } void mP;
    // nuotėkiai – tiek, kiek suskaičiavo fizika
    const n = nuotekiai(s, teka), VT = { ventK: [VX.K, VY + 17, D.VENT.z + 11], ventS: [VX.S, VY + 17, D.VENT.z + 11], vozt: [0, 681, NZ + 31], sifonas: [0, 640 + dy, NZ + 27] };
    for (const p of ['K', 'S']) if (s.zv[p]) VT['ml' + p] = [VX[s.zv[p].kur], VY + 30, D.VENT.z + 9];
    lasai.saltiniai.clear(); for (const [k, q] of Object.entries(n)) if (q > 0 && VT[k]) lasai.saltinis(k, v3(...VT[k]), Math.min(40, 1.2 + q * 18), { r: 2.6, dugnas: GR + (s.kibiras ? 24 : 1), sklaida: q > 0.35 ? 260 : 10 }); lasai.ijunk();
    pop.visible = false; pask = s; sc.reikia(true);
  }
  // Trumpi vaizdai po veiksmo
  function efektas(i, s) {
    if (i.efektas === 'potvynis') { const p = i.vieta, a = p === 'nuotakas' ? v3(0, 700, NZ) : v3(VX[p], VY + 30, D.VENT.z); lasai.saltinis('potv', a, 220, { r: 4.5, greitis: p === 'nuotakas' ? [0, -300, 0] : [0, 1500, 500], sklaida: 900 }); balaR.dek(1, { ms: 2600 }); setTimeout(() => { lasai.saltinis('potv', a, 0); }, 2600); }
    if (i.efektas === 'plovimas') { const a = v3(VX[i.vieta], VY + 26, D.VENT.z + 8); lasai.saltinis('plov', a, 120, { r: 3.2, greitis: [-VX[i.vieta] * 1.2, 200, 560], sklaida: 60, dugnas: 40 }); setTimeout(() => lasai.saltinis('plov', a, 0), 1500); }
    if (i.id === 'beKibiro') { balaR.dek(0.45, { ms: 1200 }); }
    if (i.efektas === 'sausa' || (i.efektas === 'lasa' && i.vieta)) { const v = i.efektas === 'sausa' ? i.vieta : { ventK: 'jK', ventS: 'jS', mlK: 'mlAp', mlS: 'mlAp', vozt: 'skyleAp', sifonas: 'sifVerzle' }[i.vieta], a = taskas(v, s); if (!a) return; pop.position.copy(a).add(v3(0, -10, 16)); pop.lookAt(sc.kamera.position); dem.visible = i.efektas === 'lasa'; pop.visible = true; sc.reikia(true); }
    if (i.prietaisas === 'Ruletė') { gul.dek(true, [0, 870, 408], [0, 0, 0]); }
  }
  function isvalyk() { balaR.dek(0, { anim: false }); lasai.valyk(); pop.visible = false; }
  function taskas(t, s) {
    const p = t.slice(-1), dy = s.sif && !s.sif.tiesus ? s.sif.nuleista - 4 : 0;
    switch (t) {
      case 'ventK': case 'ventS': return v3(VX[p], VY - 4, 92);
      case 'jK': case 'jS': return v3(VX[p], VY + 24, D.VENT.z + 12);
      case 'galasK': case 'galasS': return zd[p] ? zd[p].t.b.clone().addScaledVector(zd[p].t.db, 6) : null;
      case 'mlK': case 'mlS': { const m = mPoza(s); return v3(D.MLIZDAS[p].x * 2.6, D.MLIZDAS[p].y, D.MLIZDAS[p].z).applyQuaternion(m.q).add(m.p); }
      case 'mpad': { const m = mPoza(s); return v3(0, 2, 34).applyQuaternion(m.q).add(m.p); }
      case 'sifGalas': return v3(ST.x + 170, ST.y + 184, ST.z + 40);
      case 'grindys': return v3(0, GR + 120, 200);
      case 'praustuvas': return v3(-150, 852, 425);
      case 'anga': return v3(0, 855, MZ);
      case 'smeige': return v3(0, 812, MZ - 4);
      case 'mlAp': return v3(0, 800, MZ + 6);
      case 'skyle': return v3(0, 724, NZ);
      case 'skyleAp': return v3(0, 688, NZ + 24);
      case 'voztGalas': return v3(0, 654, NZ + 18);
      case 'sifVerzle': return v3(0, 652 + dy, NZ + 26);
      case 'puodas': return v3(0, 654 + dy - 142, NZ + 34);
      case 'svirtis': return v3(0, 975, MZ + 60);
      case 'purk': return v3(0, 895, MZ + 130);
      case 'kamstis': return v3(0, 732, NZ);
      default: return null;
    }
  }
  const mini = {
    rankos: null, kibiras: D.kibiras, raktas: () => padek(D.reguliuojamasRaktas(), 0, 0, 0, 0, 0, -0.7), vraktas: () => vamzdinis(), gulsciukas: D.gulsciukas, plovimo: () => plovimoZarna(), popierius: D.popierius,
    zarnele: () => { const q = grupe(); ['K', 'S'].forEach((p, i) => { const h = new D.Zarnele(p); h.kreive(v3(-40 + i * 34, 90, 0), v3(-0.3, 1, 0).normalize(), v3(10 + i * 34, -90, 0), v3(-0.2, 1, 0).normalize(), 40); q.add(h.g); }); return q; },
    padas: D.maisytuvoTarpine, maisytuvas: D.maisytuvas, tvirtinimas: () => grupe(D.maisytuvoTvirtinimas(), padek(D.smeigesVerzle(), 0, -24, 0)), tarpine: () => grupe(...[-12, 12].map((x) => tinkl(new THREE.TorusGeometry(6, 2, 12, 36), M.guma, { x, rx: Math.PI / 2, y: x / 6 }))),
    vtarpine: () => grupe(D.nuotakoTarpine(), padek(D.nuotakoTarpine(), 22, -26, 10)), voztuvas: D.nuotakas, vverzle: D.nuotakoVerzle, kugine: D.kugineTarpine, sifonas: () => { const q = D.sifonas(); q.vidus.visible = false; return q; }, tiesus: () => tinkl(banga(new THREE.CatmullRomCurve3([v3(0, 90, 0), v3(0, 30, 0), v3(0, -30, -30), v3(0, -60, -110)]), 17), tm),
  };
  return {
    saknis: g, atnaujink, efektas, isvalyk, taskas, miniatiura: (id) => mini[id]?.(),
    rodymas: { saule: [650, 2300, 2300], taikinys: [150, 620, 200], aprep: 980 },
    rentgenas: { pav: 'Sifono pjūvis', f: (v) => { rent = v; if (pask) atnaujink(pask, { anim: false }); } },
    // sukant žarnelę žiūrima iš šono: matyti tarpas ir juodas žiedas
    arti: { mlK: [-420, 330, 150], mlS: [420, 330, 150] },
    zonos: {
      visas: { is: [860, 1290, 2100], i: [330, 610, 180], plotis: 1420, aukstis: 940 },
      ventiliai: { is: [0, 680, 900], i: [0, 555, 70], plotis: 300, aukstis: 270 },
      stalas: { is: [ST.x + 60, ST.y + 480, ST.z + 720], i: [ST.x + 30, ST.y + 70, ST.z + 20], plotis: 480, aukstis: 340 },
      virsus: { is: [230, 1290, 950], i: [0, 850, 170], plotis: 600, aukstis: 400 },
      apacia: { is: [185, 628, 96], i: [0, 806, 50], plotis: 150, aukstis: 150 },
      sifonas: { is: [330, 700, 720], i: [0, 620, 180], plotis: 300, aukstis: 300 },
    },
    paruosta: L,
  };
}
function vamzdinis() { return grupe(tinkl(cil(9.5, 170, 6), M.plienas), tinkl(cil(6.6, 171, 24), M.juoda), tinkl(cil(3, 120, 16), M.plienas, { y: -60, rz: Math.PI / 2 })); }
function plovimoZarna() { const kr = []; for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 4; kr.push(v3(60 * Math.cos(a), i * 1.4, 60 * Math.sin(a))); } kr.push(v3(80, 80, 60)); return grupe(tinkl(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(kr), 160, 8, 14), std({ color: '#3f7d4d', roughness: 0.45 })), padek(tinkl(cil(11, 22, 24), M.zalvaris), 82, 92, 64, 0.5, 0, -0.5)); }
void superelipse;
