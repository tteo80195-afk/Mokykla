// S2 vaizdas: linija ant sienos, stalas, pompa. Būsena → 3D.
import { THREE, v3, grupe, padek, tinkl, cil, deze } from '../../trimate/formos.js';
import { M, plyteles, mediena, std, dazai } from '../../trimate/medziagos.js';
import * as D from '../../trimate/detales/vamzdziai.js';
import { kibiras, reguliuojamasRaktas } from '../../trimate/detales/santechnika.js';
import { Detale, Reiksme, Lasai } from '../../trimate/judesys.js';
import { nuotekiai, ILGIS } from './logika.js';

const T2 = Math.PI / 2, Z = 45, Y0 = 560, MX = -160, PX = -156, KX = PX + 260, VY = Y0 + 240, ST = { x: 545, y: 640, z: 330 }, TX = -330, LX = -425;
const PD = { x: -40, y: 0, z: 330 }; // pompa
// Naujo vamzdžio ašis: tiesi arba su posūkiu; kampas (260, 0) ir galas (260, 240) nesikeičia
function asis(R) {
  if (!R) return { L: ILGIS, f: (u) => [u, 0, 0], u: ILGIS / 2 };
  const a = 260 - R, l = R * T2, L = a + l + 240 - R;
  return { L, u: a + l / 2, f: (u) => { if (u <= a) return [u, 0, 0]; if (u >= a + l) return [260, R + u - a - l, T2]; const k = (u - a) / R; return [a + R * Math.sin(k), R - R * Math.cos(k), k]; } };
}
export function kurti(sc) {
  const g = new THREE.Group();
  g.add(tinkl(new THREE.PlaneGeometry(3600, 2400), dazai('#dfe3dd', 9, 6), { y: 1200, seselis: false }));
  g.add(tinkl(new THREE.PlaneGeometry(3600, 2600), plyteles(3600, 2600, 600, 600, { spalva: '#a9a49b', siule: '#8f8b83', blizgus: 0.45 }), { z: 1300, rx: -T2, seselis: false }));
  // stalas
  const koja = std({ color: '#8c8f91', roughness: 0.4, metalness: 0.6 });
  g.add(tinkl(deze(600, 24, 440, 4), mediena(1, 1), { x: ST.x, y: ST.y - 12, z: ST.z })); for (const a of [-1, 1]) for (const b of [-1, 1]) g.add(tinkl(cil(11, ST.y - 24, 16), koja, { x: ST.x + a * 270, y: (ST.y - 24) / 2, z: ST.z + b * 190 }));
  // sena linija: stovas, ventilis, trišakis su žemiausiu čiaupu
  const stv = padek(D.tiesus16(2300, { ka: true }), -520, 0, Z, 0, 0, T2); g.add(stv); g.add(tinkl(cil(14, 40, 40), M.zalvaris, { x: -520, y: Y0, z: Z }), tinkl(cil(13, 26, 36), M.zalvaris, { x: -505, y: Y0, z: Z, rz: T2 }));
  const lv = padek(D.rutulinis(), LX, Y0, Z); g.add(padek(D.tiesus16(80), -498, Y0, Z), lv, padek(D.tiesus16(80), LX + 18, Y0, Z)); const lvR = new Reiksme(sc, (k) => { lv.rankena.rotation.z = -T2 * (1 - k); }, 1);
  const zc = padek(D.zemasCiaupas(), TX, Y0, Z); g.add(zc); const zcR = new Reiksme(sc, (k) => { zc.rankena.rotation.z = T2 * k; });
  for (const [x, y, r] of [[-520, 900, T2], [-520, 260, T2], [-245, Y0, 0], [TX, Y0 - 130, T2]]) g.add(padek(D.laikiklis(Z), x, y, Z, 0, 0, r));
  const kib = padek(kibiras(), TX, 0, 130, 0, 0.4, 0), kib2 = padek(kibiras(), KX, 0, 130, 0, -0.5, 0); g.add(kib, kib2);
  const nv = padek(D.ventilis(), KX, VY, Z); g.add(nv); const nvR = new Reiksme(sc, (k) => { nv.rankena.rotation.y = -T2 * k; });
  // keičiami vamzdžiai
  let senG = null, senR = null; const senasDek = (s) => { const r = JSON.stringify(s.sen); if (r === senR) return; senR = r; if (senG) g.remove(senG); const L = s.sen.pj === null ? 236 : MX - 4 - (TX + 20); senG = D.tiesus16(L, { b: s.sen.pj || 0, kb: s.sen.kal, zyme: s.sen.pj === null ? [MX - 4 - (TX + 20)] : [L - 26] }); if (s.sen.pj === null) senG.add(padek(D.akle16(), L - 16, 0, 0)); senG.position.set(TX + 20, Y0, Z); g.add(senG); };
  const naujG = new THREE.Group(); g.add(naujG); const nd = new Detale(sc, naujG, { nuo: [0, 160, 60] }); let nR = null, nV = null, ax = asis(null);
  const naujasDek = (n) => { const r = JSON.stringify([n.pj, n.R, n.luzes, n.kalA, n.kalB, n.matuota]); if (r === nR) return; nR = r; if (nV) naujG.remove(nV); ax = asis(n.R); const zals = n.pj === null, L = zals ? 540 : ax.L, f = zals ? (u) => [u, 0, 0] : ax.f; nV = D.vamzdis16(f, L, { a: n.pj ? -n.pj : 0, b: n.pj || 0, ka: !zals && n.kalA, kb: !zals && n.kalB, luzis: n.luzes ? { u: ax.u } : null, zyme: n.matuota ? [ILGIS - 0.5, ILGIS / 2, 26].filter((u) => u < L - 1) : [], n: n.R ? 170 : 16 }); naujG.add(nV); };
  const det = (o, nuo, t = g) => { t.add(o); return new Detale(sc, o, { nuo }); };
  const mov = det(D.mova(), [0, 120, 80]), vz = det(D.verzleB(), [0, 60, 0], naujG), zd = det(D.ziedas(), [0, 60, 0], naujG);
  const lk = { l1: det(D.laikiklis(Z), [0, 0, 130]), l2: det(D.laikiklis(Z), [0, 0, 130]) };
  // pompa ir žarna
  const pm = det(D.pompa(), [0, 0, 420]), snap = v3(KX, VY + D.SNAPAS.y, Z + D.SNAPAS.z), zK = new THREE.CatmullRomCurve3([snap.clone().add(v3(0, -6, 0)), snap.clone().add(v3(0, -90, 10)), v3(KX + 40, 420, 250), v3(PD.x + 130, 210, PD.z + 175), v3(PD.x + 34, 142, PD.z + 130), v3(PD.x + 30, 142, PD.z + 78)]);
  const zar = grupe(tinkl(new THREE.TubeGeometry(zK, 160, 8, 16), std({ color: '#25282a', roughness: 0.6 })), tinkl(cil(12, 22, 6), M.zalvaris, { x: snap.x, y: snap.y - 10, z: snap.z }), tinkl(cil(11, 20, 6), M.zalvaris, { x: PD.x + 30, y: 142, z: PD.z + 88, rx: T2 })); g.add(zar); zar.visible = false;
  const rod = new Reiksme(sc, (b) => { pm.o.rodykle.rotation.z = (135 - (b / 20) * 270) * Math.PI / 180; }), sv = new Reiksme(sc, (k) => { pm.o.svirtis.rotation.z = -0.32 * Math.abs(Math.sin(k * Math.PI)); }), ovr = new Reiksme(sc, (k) => { pm.o.varztas.rotation.y = k * T2; }); let pump = 0;
  const pl = { aklina: det(D.plokste1(false), [0, 0, 260]), dureles: det(D.plokste1(true), [0, 0, 260]) };
  // vanduo
  const srove = (x, y0, y1, z, r) => { const o = tinkl(cil(r * 0.86, y0 - y1, 24, r), M.vanduo, { x, y: (y0 + y1) / 2, z, seselis: false }); o.visible = false; g.add(o); return o; };
  const sr1 = srove(KX, VY + 12, 20, Z + 67, 5.4), sr1s = srove(KX, VY + 12, 20, Z + 67, 2.4), sr2 = srove(TX, Y0 - 262, 20, Z + 54, 4.6);
  const bala = new THREE.Mesh(new THREE.CircleGeometry(1, 64), new THREE.MeshPhysicalMaterial({ color: '#7f8f96', roughness: 0.02, transparent: true, opacity: 0.45, clearcoat: 1, depthWrite: false })); bala.rotation.x = -T2; bala.position.set(-60, 1.2, 260); bala.visible = false; g.add(bala);
  const balaR = new Reiksme(sc, (k) => { bala.visible = k > 0.01; bala.scale.set(430 * k, 300 * k, 1); }), lasai = new Lasai(sc, g);
  // įrankiai pasirodo tik darbo metu
  const ir = { zirkles: D.zirkles(), presas: D.presas(), kalib: D.kalibratorius(), r1: reguliuojamasRaktas(), r2: reguliuojamasRaktas(), spyr: D.spyruokle(230) }; for (const o of Object.values(ir)) { o.visible = false; g.add(o); }
  let irNr = 0; const irankis = (dal, ms, zg) => { const nr = ++irNr; for (const o of Object.values(ir)) o.visible = false; for (const o of dal) o.visible = true; zg(0); sc.judink(ms, (k) => { if (nr !== irNr) return; zg(k); if (k >= 1) for (const o of dal) o.visible = false; }); };
  let rent = false, pask = null;
  const ist = (x) => (x === undefined ? 0 : (100 - x) * 0.26); // kiek mm trūksta iki atramos
  const nPoza = (s) => (s.jung?.D ? { p: [PX + ist(s.jung.D.ist) + (s.jung.K ? ist(s.jung.K.ist) : 0), Y0, Z], r: [s.B ? 0 : 0.2, 0, 0] } : { p: [ST.x - 262, ST.y + 8.2, ST.z + 120], r: [-T2, 0, 0] });
  // Vamzdžio taškas pagal būseną, o ne pagal tai, kur jis dabar juda: kitaip žymeklis liktų senoje vietoje
  const pas = (v, s) => { const q = nPoza(s); return v.applyEuler(new THREE.Euler(...q.r)).add(v3(...q.p)); };
  const galas = (n, k) => { const [x, y, kr] = ax.f(n.pj === null ? 540 : k === 'A' ? 0 : ax.L); return { x, y, kr }; };

  function atnaujink(s, { anim = true } = {}) {
    const o = { anim }, n = s.n, b4 = pask, dalis = (k) => s.jung?.[k];
    lvR.dek(s.iv ? 1 : 0, { ...o, ms: 700 }); zcR.dek(s.cia ? 1 : 0, o); senasDek(s); naujasDek(n);
    // mova: ant stalo, ant seno vamzdžio
    const mK = dalis('K'); mov.dek(!!s.jung, mK ? [MX - ist(mK.ist) * -1, Y0, Z] : [ST.x - 180, ST.y + 10.7, ST.z - 90], [0, 0, 0], o);
    for (const k of ['K', 'D']) mov.o.busena(k, dalis(k)?.n ? dalis(k).ziaunos : null); mov.o.skaidri(rent);
    const p = nPoza(s); nd.dek(true, p.p, p.r, { ...o, nuo: [0, 160, 60] });
    const q = galas(n, 'B'), dir = v3(Math.cos(q.kr), Math.sin(q.kr), 0), at = (m) => [q.x + dir.x * m, q.y + dir.y * m, 0], rz = q.kr - T2, B = s.B;
    const gS = n.zied === null ? 0 : n.zied; zd.dek(n.zied !== null, at(-gS - 6 + (B?.sukta >= 0.75 ? 1.4 : 0)), [0, 0, rz], o);
    vz.dek(n.verz || !!B, at(B ? -9 + Math.min(B.sukta, 2) * 2.6 : -46), [0, 0, rz], { ...o, sukti: 0 }); vz.o.rotation.set(0, 0, rz); if (B) vz.o.rotateY(-B.sukta * Math.PI * 2);
    nv.sand.visible = s.srieg; nv.sriegis.rotation.y = s.srieg ? 0 : 0.6;
    for (const l of ['l1', 'l2']) lk[l].dek(!!s.laik[l], l === 'l1' ? [-60, Y0, Z] : [KX, Y0 + 130, Z], [0, 0, l === 'l1' ? 0 : T2], o);
    pm.dek(s.pomp, [PD.x, PD.y, PD.z], [0, 0, 0], o); zar.visible = s.pomp; rod.dek(s.pomp ? s.bar : 0, { ...o, ms: 1100 }); ovr.dek(s.pomp && !s.oras ? 1 : 0, o); if (b4 && s.pomp && s.bar > b4.bar && anim) sv.dek((pump += 4), { ms: 1500 });
    kib2.visible = !s.pomp && !!s.B; for (const k of ['aklina', 'dureles']) pl[k].dek(s.apd === k, [KX - 144, VY - 173, 92], [0, 0, 0], o); if (pl.dureles.o.dureles) pl.dureles.o.dureles.rotation.y = -1.9;
    const teka = s.iv && !!s.B && s.bandyta; nvR.dek(teka ? 1 : 0, o); sr1.visible = teka && !n.luzes; sr1s.visible = teka && !!n.luzes; sr2.visible = false;
    // nuotėkiai
    lasai.saltiniai.clear(); const nt = nuotekiai(s), mp = MX, VT = { K: [mp - 26, Y0 - 9, Z + 6], D: [mp + 28, Y0 - 9, Z + 6], B: [KX + 6, VY - 18, Z + 9], sriegis: [KX + 9, VY + 18, Z + 11] };
    if (!s.apd) for (const [k, l] of Object.entries(nt)) if (l > 0) lasai.saltinis(k, v3(...VT[k]), Math.min(40, 1.4 + l * 14), { r: 2.2, dugnas: 1, sklaida: l > 1 ? 220 : 8 }); lasai.ijunk();
    if (b4 && anim) rodykIranki(b4, s); pask = structuredClone(s); sc.reikia(true);
  }
  function rodykIranki(a, s) {
    const n = s.n, m = a.n, artyn = (k) => (k < 0.25 ? 1 - k * 4 : k > 0.8 ? (k - 0.8) * 5 : 0), jud = (k) => Math.min(1, Math.max(0, (k - 0.25) / 0.5));
    const pjauna = (p, kamp, ry = 0) => irankis([ir.zirkles], 1500, (k) => { ir.zirkles.position.copy(p).add(v3(0, 0, artyn(k) * 160)); ir.zirkles.rotation.set(-1.15, ry + kamp, 0); ir.zirkles.peilis.rotation.z = 0.35 * (1 - jud(k)); });
    if (a.sen.pj === null && s.sen.pj !== null) pjauna(v3(MX - 4, Y0, Z), (s.sen.pj * Math.PI) / 180);
    else if (m.pj !== n.pj && n.pj !== null) pjauna(v3(ST.x - 262 + ILGIS, ST.y + 8, ST.z + 120), (n.pj * Math.PI) / 180);
    for (const k of ['K', 'D']) if ((a.jung?.[k]?.n || 0) < (s.jung?.[k]?.n || 0)) { const x = MX + (k === 'K' ? -23 : 23); irankis([ir.presas], 2100, (t) => { ir.presas.rotation.x = 0.6; ir.presas.position.set(x, Y0 - artyn(t) * 113, Z + artyn(t) * 165); ir.presas.prad(1 - jud(t)); }); }
    const kal = !a.sen.kal && s.sen.kal ? 'S' : !m.kalA && n.kalA ? 'A' : !m.kalB && n.kalB ? 'B' : null;
    if (kal) { const e = galas(n, kal), p = kal === 'S' ? v3(MX - 4, Y0, Z) : pas(v3(e.x, e.y, 0), s), d = kal === 'S' ? v3(1, 0, 0) : pas(v3(e.x + Math.cos(e.kr) * (kal === 'A' ? -1 : 1), e.y + Math.sin(e.kr) * (kal === 'A' ? -1 : 1), 0), s).sub(p), qt = new THREE.Quaternion().setFromUnitVectors(v3(0, 1, 0), d.normalize()), qs = new THREE.Quaternion(); irankis([ir.kalib], 1500, (k) => { ir.kalib.position.copy(p).addScaledVector(d, -27 + artyn(k) * 90); ir.kalib.quaternion.copy(qt).multiply(qs.setFromAxisAngle(v3(0, 1, 0), jud(k) * 12)); }); }
    if (a.B && s.B && s.B.sukta > a.B.sukta) { const du = s.srieg; irankis(du ? [ir.r1, ir.r2] : [ir.r1], 1600, (k) => { const w = jud(k) * 1.1; ir.r1.position.set(KX, VY - 2, Z + artyn(k) * 120); ir.r1.rotation.set(-T2, 0, 0); ir.r1.rotateZ(0.5 - w); ir.r1.translateY(-32); ir.r2.position.set(KX, VY + 14, Z + artyn(k) * 120); ir.r2.rotation.set(-T2, 0, 0); ir.r2.rotateZ(-0.75); ir.r2.translateY(-32); }); }
  }
  let krt = 0; const veliau = (f, ms) => { const k = krt; setTimeout(() => { if (k === krt) { f(); sc.reikia(true); } }, ms); };
  function efektas(i, s) {
    const V = { senas: v3(MX - 4, Y0, Z), ventilis: v3(KX, VY, Z), ciaupas: v3(TX, Y0 - 262, Z + 54), K: v3(MX - 26, Y0, Z), D: v3(MX + 26, Y0, Z) };
    if (i.efektas === 'potvynis') { const a = V[i.vieta] || V.senas, k = i.vieta === 'K' ? -1 : 1; lasai.saltinis('potv', a, 220, { r: 4.2, greitis: i.vieta === 'ventilis' ? [0, -500, 500] : i.vieta === 'ciaupas' ? [0, -500, 0] : [1300 * k, 300, 260], sklaida: 700, dugnas: 1 }); balaR.dek(1, { ms: 2600 }); veliau(() => lasai.saltinis('potv', a, 0), 2600); }
    if (i.tekstas?.startsWith?.('Likęs vanduo')) { sr2.visible = true; veliau(() => { sr2.visible = false; }, 1500); }
    if (s.n.luzes && i.tekstas?.startsWith?.('Srovė silpna')) { sr1s.visible = true; nvR.dek(1); veliau(() => { sr1s.visible = false; nvR.dek(0); }, 3500); }
    if (i.id === 'kietai' && s.iv) { sr1.visible = true; veliau(() => { sr1.visible = false; }, 2500); }
    sc.reikia(true);
  }
  function isvalyk() { krt++; irNr++; for (const o of Object.values(ir)) o.visible = false; balaR.dek(0, { anim: false }); lasai.valyk(); }
  function taskas(t, s) {
    const n = s.n, G = (k, dz = 0) => { const e = galas(n, k); return pas(v3(e.x, e.y, 0), s).add(v3(0, 4, dz)); };
    switch (t) {
      case 'ivadas': return v3(LX + 20, Y0 + 4, Z + 34);
      case 'ciaupas': return v3(TX, Y0 - 228, Z + 34);
      case 'senas': return v3(s.sen.pj === null ? MX + 20 : MX - 8, Y0, Z + 10);
      case 'jungMova': if (s.jung?.K) return v3(MX + ist(s.jung.K.ist), Y0, Z + 12); // falls through
      case 'mova': return v3(ST.x - 180, ST.y + 10.7, ST.z - 78);
      case 'stalas': return v3(ST.x - 40, ST.y + 6, ST.z + 10);
      case 'naujas': return pas(v3(n.pj === null ? ILGIS : 120, 0, 0), s).add(v3(0, 6, 0));
      case 'galasA': return G('A'); case 'galasB': return G('B');
      case 'lenkti': return pas(v3(ax.f(ax.L / 2)[0], ax.f(ax.L / 2)[1], 0), s).add(v3(0, 6, 0));
      case 'ivoreK': case 'ivoreD': return v3(MX + (s.jung?.K ? ist(s.jung.K.ist) : 0) + (t === 'ivoreK' ? -24 : 24), Y0, Z + 10);
      case 'trasa': return v3(KX, Y0 + 20, Z);
      case 'l1': return v3(-60, Y0, Z + 10); case 'l2': return v3(KX, Y0 + 130, Z + 10);
      case 'atvamzdis': return v3(KX, VY - 14, Z + 8); case 'verzleB': return v3(KX, VY - 3, Z + 14); case 'sriegis': return v3(KX, VY + 23, Z + 14);
      case 'ventN': return v3(KX, VY + 52, Z + 40);
      case 'pompaS': return v3(PD.x - 100, 210, PD.z + 10); case 'orlaidis': return v3(PD.x + 90, 150, PD.z + 34); case 'manometras': return v3(PD.x + 30, 208, PD.z + 92); case 'pompaZ': return v3(PD.x + 42, 142, PD.z + 120);
      case 'siena': return v3(KX - 220, VY - 180, 104);
      default: return null;
    }
  }
  const mini = {
    rulete, zirkles: () => padek(grupe(D.zirkles()), 0, 0, 0, 0, 0, -0.6), spyruokle: () => padek(grupe(D.spyruokle(110)), 0, 0, 0, 0, 0, -0.8), kalibratorius: () => padek(grupe(D.kalibratorius()), 0, 0, 0, 0, 0, 2.4), presas: () => padek(grupe(D.presas()), 0, 0, 0, 0, 0.9, 0),
    raktas: () => padek(reguliuojamasRaktas(), 0, 0, 0, 0, 0, -0.7), raktai: () => grupe(padek(reguliuojamasRaktas(), -30, 0, 0, 0, 0, -0.5), padek(reguliuojamasRaktas(), 40, 0, 0, 0, 0, 0.25)), pompa: D.pompa, jungtis: () => padek(grupe(D.mova()), 0, 0, 0, 0, 0, 0.35), verzle: D.verzleB, ziedas: D.ziedas, laikiklis: () => padek(grupe(D.laikiklis(Z)), 0, 0, 0, 0, 0.6, 0),
    sandariklis: () => grupe(tinkl(new THREE.TorusGeometry(20, 7, 4, 48), std({ color: '#f7f5ef', roughness: 0.9 })), tinkl(cil(12, 14, 32), M.melyna, { rx: T2 })), vamzdis: () => padek(grupe(D.tiesus16(150, { u0: 0 })), 0, 0, 0, 0, 0.4, 0.5), apdaila: () => D.plokste1(true),
  };
  return {
    saknis: g, atnaujink, efektas, isvalyk, taskas, miniatiura: (id) => mini[id]?.(),
    rodymas: { saule: [650, 2300, 2300], taikinys: [80, 560, 200], aprep: 980, min: 60 },
    rentgenas: { pav: 'Movos pjūvis', f: (v) => { rent = v; if (pask) atnaujink(pask, { anim: false }); } },
    zonos: {
      visas: { is: [560, 1180, 2000], i: [185, 540, 160], plotis: 1520, aukstis: 960 },
      ivadas: { is: [-250, 660, 900], i: [-310, 455, 70], plotis: 420, aukstis: 380 },
      stalas: { is: [ST.x + 30, ST.y + 620, ST.z + 520], i: [ST.x - 5, ST.y, ST.z + 10], plotis: 700, aukstis: 420 },
      mova: { is: [-110, 640, 420], i: [MX, Y0, Z], plotis: 170, aukstis: 120 },
      ventilis: { is: [KX + 150, VY + 22, 465], i: [KX, VY + 10, 70], plotis: 190, aukstis: 170 },
      pompa: { is: [PD.x + 210, 520, 1050], i: [PD.x + 10, 140, PD.z], plotis: 420, aukstis: 300 },
    },
  };
}
function rulete() { return grupe(tinkl(deze(70, 66, 34, 12), M.geltona), tinkl(cil(20, 1, 40), M.juodasPl, { z: 17.4, rx: T2 }), tinkl(deze(90, 0.8, 19, 0.3), M.geltona, { x: 72, y: -28 }), tinkl(deze(2, 14, 20, 0.6), M.plienas, { x: 117, y: -31 })); }
