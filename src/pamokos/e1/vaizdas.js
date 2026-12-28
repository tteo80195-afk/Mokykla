// E1 vaizdas: būsena → 3D. Skydelis, paskirstymo dėžutė, jungiklis prie durų ir lubinis šviestuvas.
import { THREE, v3, grupe, padek, tinkl, cil, deze, plokste } from '../../trimate/formos.js';
import { M, dazai, mediena, std } from '../../trimate/medziagos.js';
import * as D from '../../trimate/detales/elektra.js';
import { Detale, Reiksme } from '../../trimate/judesys.js';
import { LAIDAI, tinklas, SK } from './logika.js';

const SKY = v3(-640, 1500, 0), LIZ = v3(-400, 1420, 0), DEZ = v3(60, 2290, 0), JUN = v3(60, 1050, 0), LUB = 2600, LEM = v3(60, LUB, 760);
const SPAL = { L: 'L', N: 'N', PE: 'PE', 1: '1', P: 'P' };
D.SPALVA.P = 'lPilka';
const pol = (a, r, z) => v3(Math.cos((a * Math.PI) / 180) * r, Math.sin((a * Math.PI) / 180) * r, z);
// laisvų laidų vėduoklė dėžutėje (laipsniai): iš kairės tiekimas, iš viršaus šviestuvas, iš apačios jungiklis
const KAMPAS = { tL: 152, tN: 180, tPE: 208, sL: 112, sN: 86, sPE: 60, jL: 248, j1: 272, jP: 296, jPE: 322 };
const LIZDAI = [155, 180, 205, 25, 355, 60, 330, 90];

export function kurti(sc) {
  M.lPilka ||= std({ color: '#8b9094', roughness: 0.42 });
  const g = new THREE.Group();
  // siena su angomis
  const sienaM = dazai('#aebab3', 0.006, 0.006); sienaM.side = THREE.FrontSide;
  const sh = new THREE.Shape(); sh.moveTo(-1700, 0); sh.lineTo(1500, 0); sh.lineTo(1500, LUB); sh.lineTo(-1700, LUB); sh.closePath();
  const skyle = (x, y, r) => { const q = new THREE.Path(); q.absarc(x, y, r, 0, Math.PI * 2, true); sh.holes.push(q); }; skyle(DEZ.x, DEZ.y, 50); skyle(JUN.x, JUN.y, 34); skyle(LIZ.x, LIZ.y, 26);
  const st = (x1, y1, x2, y2) => { const q = new THREE.Path(); q.moveTo(x1, y1); q.lineTo(x1, y2); q.lineTo(x2, y2); q.lineTo(x2, y1); q.closePath(); sh.holes.push(q); }; st(SKY.x - 104, SKY.y - 40, SKY.x + 104, SKY.y + 64); st(262, 1, 1092, 2052);
  const siena = new THREE.Mesh(new THREE.ShapeGeometry(sh, 48), sienaM); siena.receiveShadow = true; g.add(siena);
  const lubM = dazai('#e6e5e0', 8, 8); g.add(tinkl(new THREE.PlaneGeometry(3200, 2600), lubM, { x: -100, y: LUB, z: 1300, rx: Math.PI / 2, seselis: false }));
  g.add(tinkl(new THREE.PlaneGeometry(3200, 2600), mediena(3, 5, [201, 170, 128]), { x: -100, z: 1300, rx: -Math.PI / 2, seselis: false }));
  // durys
  const dM = std({ color: '#f0efe9', roughness: 0.42 }), rem = (w, h, x, y) => tinkl(deze(w, h, 26, 3), dM, { x, y, z: 4 }); g.add(rem(80, 2092, 222 + 18, 1046), rem(80, 2092, 1132 - 18, 1046), rem(954, 80, 677, 2092));
  g.add(tinkl(deze(806, 2040, 36, 2), dM, { x: 677, y: 1026, z: -18 })); for (const [y, h] of [[1500, 860], [560, 720]]) g.add(tinkl(plokste(560, h, 7, 6, [{ x: 0, y: 0, w: 510, h: h - 50 }], 2.5), dM, { x: 677, y, z: 0 }));
  g.add(tinkl(cil(25, 8, 36), M.chromasM, { x: 322, y: 1050, z: 4, rx: Math.PI / 2 }), tinkl(cil(8, 48, 20), M.chromasM, { x: 322, y: 1050, z: 28, rx: Math.PI / 2 }), tinkl(deze(120, 16, 14, 6), M.chromasM, { x: 374, y: 1050, z: 52 }));
  g.add(tinkl(deze(1880, 70, 14, 3), dM, { x: -742, y: 35, z: 7 }), tinkl(deze(340, 70, 14, 3), dM, { x: 1330, y: 35, z: 7 }));
  // skydelis ir lizdas
  const rele = D.rele(), aut = { A: D.automatas({ srove: 'B10' }), B: D.automatas({ srove: 'B16' }), C: D.automatas({ srove: 'B16' }) };
  const sk = D.skydelis([{ id: 'rele', o: rele, w: 35.8, uzr: ['Nuotėkio', 'relė'] }, { id: 'A', o: aut.A, w: 18, uzr: ['Šviesa'] }, { id: 'B', o: aut.B, w: 18, uzr: ['Lizdai'] }, { id: 'C', o: aut.C, w: 18, uzr: ['Virtuvė'] }]);
  g.add(padek(sk, SKY.x, SKY.y, 0), padek(D.lizdas(), LIZ.x, LIZ.y, 0));
  const pad = { rele: new Reiksme(sc, (k) => rele.padetis(k), 1), A: new Reiksme(sc, (k) => aut.A.padetis(k), 1), B: new Reiksme(sc, (k) => aut.B.padetis(k), 1), C: new Reiksme(sc, (k) => aut.C.padetis(k), 1) };
  const uzr = new Detale(sc, D.uzraktas(), { nuo: [0, -40, 160] }); g.add(uzr.o);
  // kabeliai sienoje – matomi įjungus „Kabeliai sienoje“
  const kab = new THREE.Group(), kelias = (...t) => kab.add(D.kabelis(t.map((p) => v3(...p)), 5)); const Z = -13;
  kelias([SKY.x - 20, SKY.y + 60, Z], [SKY.x - 20, 2290, Z], [DEZ.x - 48, 2290, Z]); kelias([DEZ.x, DEZ.y - 48, Z], [JUN.x, JUN.y + 34, Z]); kelias([DEZ.x, DEZ.y + 48, Z], [DEZ.x, LUB + 12, Z], [LEM.x, LUB + 12, LEM.z - 84]);
  kelias([SKY.x + 30, SKY.y - 40, Z], [SKY.x + 30, 1420, Z], [LIZ.x, 1420, Z]); g.add(kab); kab.visible = false;
  // dėžutės
  g.add(padek(D.dezute(50, 52), DEZ.x, DEZ.y, 0), padek(D.dezute(34, 48), JUN.x, JUN.y, 0));
  const gal = std({ color: '#e7e6e1', roughness: 0.55 }); for (const [c, r, a] of [[DEZ, 46, 180], [DEZ, 46, 90], [DEZ, 46, 270], [JUN, 30, 90]]) { const p = pol(a, r, -30).add(c); g.add(tinkl(cil(5, 18, 20), gal, { x: p.x, y: p.y, z: p.z, rz: a % 180 ? 0 : Math.PI / 2, seselis: false })); }
  const dang = new Detale(sc, D.dezutesDangtis(62), { nuo: [0, 0, 160] }); g.add(dang.o);
  const mech = new Detale(sc, D.jungiklioMechanizmas(), { nuo: [0, 0, 100] }), rem2 = new Detale(sc, D.jungiklioRemelis(), { nuo: [0, 0, 140] }); g.add(mech.o, rem2.o);
  const klav = new Reiksme(sc, (k) => rem2.o.padetis(k > 0.5), 0);
  // šviestuvas ant lubų: vietinė +Z žiūri žemyn, vietinė +Y – į kambarį
  const lem = new THREE.Group(); lem.rotation.x = Math.PI / 2; lem.position.copy(LEM); g.add(lem); const sv = D.sviestuvas(); lem.add(sv);
  const gau = new Detale(sc, D.gaubtas(), { nuo: [0, 0, 220] }); lem.add(gau.o);
  const svies = new THREE.PointLight('#ffdfae', 0, 0, 0); svies.position.set(0, 0, 330); lem.add(svies);
  const svR = new Reiksme(sc, (k) => { svies.intensity = 0.55 * k; sv.lemp.emissiveIntensity = 2.6 * k; gau.o.med.emissiveIntensity = 1.35 * k; });
  // laidai
  const w = {}, dedu = (id, sp, tevas) => { const q = new D.Gysla(SPAL[sp], id.startsWith('sv') ? {} : {}); w[id] = q; tevas.add(q.g); };
  for (const [id, [, sp]] of Object.entries(LAIDAI)) dedu(id, sp, g); for (const [id, sp] of [['jgL', 'L'], ['jg1', '1'], ['jgP', 'P'], ['jgPE', 'PE']]) dedu(id, sp, g); for (const [id, sp] of [['svL', 'L'], ['svN', 'N'], ['svPE', 'PE']]) dedu(id, sp, lem);
  const gn = Array.from({ length: 8 }, () => { const o = { 1: D.gnybtas(1), 2: D.gnybtas(2), 3: D.gnybtas(3) }, q = new THREE.Group(); Object.values(o).forEach((x) => q.add(x)); q.o = o; g.add(q); q.visible = false; return q; });
  const gj = ['jgP', 'jgPE'].map(() => { const q = D.gnybtas(1); g.add(q); q.visible = false; return q; });
  // indikatorius ir multimetro zondai
  const ind = D.indikatorius(), zA = ind.A, zB = ind.B, juM = std({ color: '#26292b', roughness: 0.5 }), viela = tinkl(new THREE.BufferGeometry(), juM); [zA, zB, viela].forEach((o) => { g.add(o); o.visible = false; });
  let rent = false, pask = null; const dab = {}, tsk = {};

  const lerpT = (a, b, k) => b.map((p, i) => (a[i] || a[a.length - 1]).clone().lerp(p, k));
  function dek(id, taskai, nuogas, matomas, anim) {
    const r = JSON.stringify([taskai, nuogas, matomas]); if (dab[id]?.r === r) return; const sen = dab[id]; dab[id] = { r, t: taskai, n: nuogas }; tsk[id] = taskai; const q = w[id];
    if (!matomas) { if (!anim || !sen) { q.g.visible = false; return; } } q.g.visible = true;
    if (!anim || !sen) { q.dek(taskai, nuogas); if (!matomas) q.g.visible = false; return; }
    sc.judink(560, (k) => { if (dab[id].r !== r) return; q.dek(lerpT(sen.t, taskai, k), sen.n + (nuogas - sen.n) * k); if (k >= 1 && !matomas) q.g.visible = false; });
  }
  // gnybto vieta ir posūkis: laidai įeina iš dėžutės centro pusės
  const gnVieta = (a, uzd) => ({ p: DEZ.clone().add(uzd ? pol(a, 14, -30) : pol(a, 60, 32)), a: ((a - 90) * Math.PI) / 180 });
  function atnaujink(s, { anim = true } = {}) {
    const o = { anim }; pad.A.dek(s.automatas ? 1 : 0, { ...o, ms: 180 }); pad.B.dek(s.autB ? 1 : 0, { ...o, ms: 180 }); pad.C.dek(s.autC ? 1 : 0, { ...o, ms: 180 }); pad.rele.dek(s.rele ? 1 : 0, { ...o, ms: 180 });
    const pA = sk.vietos.A; uzr.dek(s.uzraktas, [SKY.x + pA.x, SKY.y + pA.y, 0], [0, 0, 0], o);
    // dėžutė
    const uzd = s.dangtis, nD = s.galai.dezute || 0, naud = new Set(), poz = {};
    const gr = s.jungtys.map((q) => [...q]); if (s.izol.jP) gr.push(['jP']);
    gr.forEach((q) => { let k = ['tL', 'tN', 'tPE'].findIndex((t) => q.includes(t)); if (k < 0) k = q.includes('jP') && q.length === 1 ? 6 : 3; while (naud.has(k)) k = (k + 1) % 8; naud.add(k); q.vt = k; });
    gn.forEach((q) => { q.visible = false; });
    gr.forEach((q, i) => {
      const { p, a } = gnVieta(LIZDAI[q.vt], uzd), n = q.length, O = gn[i], T = [1, 2, 3].forEach((k) => { O.o[k].visible = k === n; }); void T; O.visible = !uzd || !anim; O.position.copy(p); O.rotation.set(0, 0, a); if (uzd) O.visible = false;
      if (anim && !uzd && O.r !== JSON.stringify(q)) { O.scale.setScalar(0.01); sc.judink(420, (k) => O.scale.setScalar(Math.max(0.01, k))); } else O.scale.setScalar(1); O.r = JSON.stringify(q);
      const e = v3(Math.cos(a), Math.sin(a), 0), y = v3(-Math.sin(a), Math.cos(a), 0);
      q.forEach((id, j) => { const vt = O.o[n].vieta(j), port = p.clone().addScaledVector(e, vt.x).add(v3(0, 0, vt.z)); poz[id] = { port, y }; });
    });
    for (const id of Object.keys(LAIDAI)) {
      const a = KAMPAS[id], is = pol(a, 44, -34).add(DEZ), jt = poz[id]; let t; const plik = id[0] === 't' ? Math.max(nD, SK.galas) : nD;
      if (jt) { const il = Math.max(0, plik - SK.galas); t = [is, pol(a, 26, -14).add(DEZ), jt.port.clone().addScaledVector(jt.y, -26).add(v3(0, 0, uzd ? 0 : 3)), jt.port.clone().addScaledVector(jt.y, -8), jt.port.clone().addScaledVector(jt.y, plik ? Math.min(plik, SK.galas) - 0.5 : 0)]; void il; }
      else t = uzd ? [is, pol(a, 20, -26).add(DEZ), pol(a, 12, -20).add(DEZ), pol(a + 40, 20, -22).add(DEZ)] : [is, pol(a, 34, -4).add(DEZ), pol(a, 58, 26).add(DEZ), pol(a, 82, 40).add(DEZ), pol(a, 98, 44).add(DEZ)];
      dek(id, t, plik, !uzd, anim);
    }
    dang.dek(uzd, [DEZ.x, DEZ.y, 0.5], [0, 0, 0], o);
    // jungiklis
    const id_ = s.idetas, mp = id_ ? [JUN.x, JUN.y, 1.4] : [JUN.x, JUN.y - 92, 46], nJ = s.galai.jungiklis || 0;
    mech.dek(true, mp, id_ ? [0, 0, 0] : [0.12, Math.PI, 0], o); rem2.dek(s.remelis, [JUN.x, JUN.y, 2.4], [0, 0, 0], o); klav.dek(s.on ? 1 : 0, { ...o, ms: 120 });
    const mq = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.12, Math.PI, 0)), mV = v3(JUN.x, JUN.y - 92, 46);
    const LA = { jgL: [-44, 44], jg1: [44, 44], jgP: [62, 4], jgPE: [-62, 4] };
    ['jgL', 'jg1', 'jgP', 'jgPE'].forEach((id, i) => {
      const is = v3(JUN.x + (i - 1.5) * 6, JUN.y + 28, -34), kas = Object.keys(s.jung).find((k) => s.jung[k] === id); let t;
      if (kas) { const h = mech.o.vieta[kas].clone().applyQuaternion(mq).add(mV), n = v3(0, 0, -1).applyQuaternion(mq); t = [is, v3(JUN.x + (h.x - JUN.x) * 1.6, JUN.y - 6, 24), h.clone().addScaledVector(n, 40).add(v3(h.x > JUN.x ? 27 : -27, 30, 0)), h.clone().addScaledVector(n, 22).add(v3(h.x > JUN.x ? 5 : -5, 2, 0)), h.clone().addScaledVector(n, Math.max(0, nJ - SK.galas)), h.clone().addScaledVector(n, -Math.min(nJ, SK.galas))]; }
      else { const [x, y] = LA[id]; t = [is, v3(JUN.x + x * 0.3, JUN.y + 12 + y * 0.1, 14), v3(JUN.x + x * 0.75, JUN.y + y * 0.6, 44), v3(JUN.x + x, JUN.y + y, 56)]; }
      dek(id, t, nJ, !id_, anim);
      if (id === 'jgP' || id === 'jgPE') { const q = gj[id === 'jgP' ? 0 : 1], e = t[t.length - 1], d = e.clone().sub(t[t.length - 2]).normalize(); q.visible = !!s.izol[id] && !id_; q.position.copy(e).addScaledVector(d, -SK.galas); q.quaternion.setFromUnitVectors(v3(0, 1, 0), d); }
    });
    // šviestuvas (vietinės koordinatės)
    const nS = s.galai.sviestuvas || 0; [['svL', -1], ['svN', 0], ['svPE', 1]].forEach(([id, i]) => {
      const kas = Object.keys(s.svies).find((k) => s.svies[k] === id), is = v3(i * 2.6, -84, -14); let t;
      if (kas) { const h = D.SVG[kas].clone().add(v3(0, -0.8, -2)); t = [is, v3(i * 5, -87, 10), v3(h.x * 1.5, -78, 22), v3(h.x, -64, 13), h.clone().add(v3(0, -Math.max(0, nS - SK.galas), 0)), h.clone().add(v3(0, Math.min(nS, SK.galas), 0))]; } else t = [is, v3(i * 8, -88, 14), v3(i * 26, -98, 34), v3(i * 40, -104, 52)];
      dek(id, t, nS, !s.gaubtas, anim);
    });
    gau.dek(s.gaubtas, [0, 0, 0], [0, 0, 0], o);
    const n = tinklas(s); svR.dek(s.automatas && s.rele ? n.sviesa : 0, { ...o, ms: 160 });
    [zA, zB, viela, gumulas].forEach((q) => { q.visible = false; }); pask = s; sc.reikia(true);
  }
  function efektas(i, s) {
    if (i.id === 'suJuosta') { gumulas.visible = true; sc.reikia(true); }
    if (i.tipas !== 'rodmuo') return; const liz = i.taskai[0] === 'lizdas';
    const a = liz ? LIZ.clone().add(v3(-9.5, 0, -7)) : i.taskai[0] === 'korpusas' ? taskas('korpusas', s).add(v3(-20, -4, 0)) : prie(i.taskai[0]), b = liz ? LIZ.clone().add(v3(9.5, 0, -7)) : i.taskai[1] === 'PE' ? taskas('korpusas', s).add(v3(60, 10, 40)) : prie(i.taskai[1]);
    const lub = i.taskai[0] === 'korpusas', kr = (x) => (lub ? v3(x * 0.5, -0.6, 0.7) : v3(x < 0 ? -0.72 : 0.42, -0.72, 0.5)).normalize(), Y = v3(0, 1, 0);
    [[zA, a, -1], [zB, b, 1]].forEach(([z, p, x]) => { const d = kr(p === a ? (a.x <= b.x ? -1 : 1) : a.x <= b.x ? 1 : -1); void x; z.quaternion.setFromUnitVectors(Y, d); z.position.copy(p).addScaledVector(d, 13); z.visible = !(i.prietaisas === 'Multimetras' && false); });
    const e1 = zA.position.clone().addScaledVector(v3(0, 1, 0).applyQuaternion(zA.quaternion), 64), e2 = zB.position.clone().addScaledVector(v3(0, 1, 0).applyQuaternion(zB.quaternion), 176), m = e1.clone().lerp(e2, 0.5).add(v3(0, -110, 60));
    viela.geometry.dispose(); viela.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([e1, e1.clone().add(v3(0, -30, 26)), m, e2.clone().add(v3(0, -20, 20)), e2]), 40, 2.4, 10); viela.visible = true; sc.reikia(true);
  }
  // matuojama per gnybto bandymo angą
  const prie = (id) => { const t = tsk[id]; return t[t.length - 1].clone().add(v3(0, 0, 4)); };
  const lemT = (x, y, z) => v3(LEM.x + x, LUB - z, LEM.z + y);
  function taskas(t, s) {
    if (LAIDAI[t]) { const p = tsk[t]; if (!p || s.dangtis) return null; const yra = s.jungtys.some((q) => q.includes(t)) || s.izol[t]; return yra ? p[p.length - 1].clone().lerp(p[p.length - 3], t[0] === 't' ? -0.35 : 0.9).add(v3(0, 0, 8)) : p[p.length - 1].clone().lerp(p[p.length - 2], 0.4); }
    const pV = (k) => v3(SKY.x + sk.vietos[k].x, SKY.y + sk.vietos[k].y, 26), jx = (id) => { const p = tsk[id]; return s.jung.L === id || s.jung[1] === id ? p[2].clone() : p[p.length - 1].clone(); };
    switch (t) {
      case 'autA': return pV('A'); case 'autB': return pV('B'); case 'autC': return pV('C'); case 'rele': return pV('rele').add(v3(-7, 0, 0)); case 'releT': return pV('rele').add(v3(9.5, -14, 0));
      case 'uzr': return pV('A').add(v3(0, -48, 20)); case 'lizdas': return LIZ.clone().add(v3(0, 0, 8));
      case 'dezute': return DEZ.clone().add(v3(0, 0, 6)); case 'patD': return DEZ.clone().add(v3(0, 0, 40)); case 'akle': return DEZ.clone().add(pol(330, 60, 40));
      case 'jgL': case 'jg1': case 'jgP': case 'jgPE': return jx(t);
      case 'jungL': case 'jung1': { const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.12, Math.PI, 0)); return mech.o.vieta[t.slice(4)].clone().applyQuaternion(q).add(v3(JUN.x, JUN.y - 92, 50)); }
      case 'jungiklis': return s.idetas ? v3(JUN.x, JUN.y, 14) : v3(JUN.x, JUN.y - 122, 74); case 'patJ': return v3(JUN.x, JUN.y - 34, 80);
      case 'klavisas': return v3(JUN.x, JUN.y + 6, 16); case 'remN': return v3(JUN.x + 38, JUN.y - 38, 12);
      case 'svL': case 'svN': case 'svPE': { const p = tsk[t], i = Object.values(s.svies).includes(t) ? 2 : p.length - 1; return lemT(p[i].x, p[i].y, p[i].z); }
      case 'svgL': return lemT(-12, -60, 18); case 'svgN': return lemT(0, -60, 18); case 'svgPE': return lemT(12, -60, 18); case 'svVarztai': return lemT(0, -41, 18);
      case 'patS': return lemT(0, -72, 24); case 'korpusas': return lemT(88, 30, 6); case 'sviestuvas': return s.gaubtas ? lemT(0, 0, 106) : lemT(-60, 40, 10);
      default: return null;
    }
  }
  const mini = { uzraktas: D.uzraktas, indikatorius: D.indikatorius, zniples: D.izoliacijosZnyples, gnybtas: () => grupe(padek(D.gnybtas(3), 0, 0, 0, -0.3), padek(D.gnybtas(2), 21, -6, 6, -0.3)), atsuktuvas: () => padek(D.atsuktuvas(), 0, 0, 0, 0, 0, -0.7), multimetras: D.multimetras, dangtis: () => D.dezutesDangtis(62), remelis: D.jungiklioRemelis, gaubtas: D.gaubtas, juosta: () => padek(grupe(D.juosta()), 0, 0, 0, 0.9) };
  const gumulas = padek(D.juostosGumulas(), DEZ.x + 4, DEZ.y - 6, 26); gumulas.visible = false; g.add(gumulas);
  return {
    saknis: g, atnaujink, efektas, isvalyk() { [zA, zB, viela].forEach((q) => { q.visible = false; }); }, taskas, miniatiura: (id) => mini[id]?.(),
    rodymas: { saule: [-900, 1900, 2600], taikinys: [0, 1700, 0], aprep: 1500, papildoma: 1.15 },
    rentgenas: { pav: 'Kabeliai sienoje', f: (v) => { rent = v; kab.visible = v; siena.material.transparent = v; siena.material.opacity = v ? 0.3 : 1; siena.material.needsUpdate = true; sc.reikia(true); if (pask) void rent; } },
    zonos: {
      visas: { is: [-420, 1350, 4700], i: [-60, 1730, 200], plotis: 1700, aukstis: 2350 },
      skydelis: { is: [SKY.x + 60, SKY.y + 50, 420], i: [SKY.x + 14, SKY.y - 52, 0], plotis: 240, aukstis: 200 },
      veikia: { is: [LIZ.x + 70, LIZ.y + 60, 460], i: [LIZ.x, LIZ.y, 0], plotis: 220, aukstis: 170 },
      dezute: { is: [DEZ.x + 40, DEZ.y - 60, 560], i: [DEZ.x, DEZ.y, 20], plotis: 250, aukstis: 240 },
      jungiklis: { is: [JUN.x + 50, JUN.y + 40, 560], i: [JUN.x, JUN.y - 40, 20], plotis: 210, aukstis: 230 },
      sviestuvas: { is: [LEM.x + 60, LUB - 470, LEM.z + 190], i: [LEM.x, LUB - 20, LEM.z - 26], plotis: 270, aukstis: 250 },
    },
  };
}
