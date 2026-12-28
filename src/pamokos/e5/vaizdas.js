// E5 vaizdas: koridoriaus siena su skydeliu, dėžute, dviem perjungikliais, schemos lapu ir lubiniu šviestuvu.
import { THREE, v3, grupe, padek, tinkl, cil, deze, plokste, vamzdis } from '../../trimate/formos.js';
import { M, dazai, mediena, etikete, std } from '../../trimate/medziagos.js';
import * as D from '../../trimate/detales/elektra.js';
import { Detale, Reiksme } from '../../trimate/judesys.js';
import { LAIDAI, tinklas } from './logika.js';

const LUB = 2600, SKY = v3(-1100, 1500, 0), LIZ = v3(-850, 1420, 0), JP = { A: v3(-560, 1050, 0), B: v3(330, 1050, 0) }, DEZ = v3(-120, 2270, 0), DR = 62, LEM = v3(-120, LUB, 760), PL = v3(-120, 1480, 0), DU = 230;
const GAL = 11, K2 = ['A', 'B'], TIEK = ['tL', 'tN', 'tPE'], Y = v3(0, 1, 0);
D.SPALVA.P = 'lPilka';
const pol = (a, r, z) => v3(Math.cos((a * Math.PI) / 180) * r, Math.sin((a * Math.PI) / 180) * r, z);
// laisvų gyslų vėduoklė: iš kairės tiekimas, iš viršaus šviestuvas, iš apačios abu perjungikliai
const KAMPAS = { tL: 160, tN: 178, tPE: 196, sL: 106, sN: 90, sPE: 74, ar: 216, aj: 230, ap: 244, ag: 258, bg: 282, bp: 296, bj: 310, br: 324 };
const VIETA = (q) => (q.includes('tL') ? 158 : q.includes('tN') ? 118 : q.includes('tPE') ? 200 : q.includes('sL') ? 30 : q.includes('aj') ? 234 : q.includes('ap') ? 304 : null), LAISVA = [340, 72, 269, 0, 30, 234, 304];
const lapas = (w, h, f, px = 5) => etikete(w, h, f, { px });

export function kurti(sc) {
  M.lPilka ||= std({ color: '#8b9094', roughness: 0.42 });
  const g = new THREE.Group(), dM = std({ color: '#f0efe9', roughness: 0.42 });
  const sienaM = dazai('#c3bba9', 0.006, 0.006); sienaM.side = THREE.FrontSide;
  const sh = new THREE.Shape(); sh.moveTo(-1700, 0); sh.lineTo(1500, 0); sh.lineTo(1500, LUB); sh.lineTo(-1700, LUB); sh.closePath();
  const skyle = (c, r) => { const q = new THREE.Path(); q.absarc(c.x, c.y, r, 0, Math.PI * 2, true); sh.holes.push(q); }; skyle(DEZ, DR); skyle(JP.A, 34); skyle(JP.B, 34); skyle(LIZ, 26);
  const st = (x1, y1, x2, y2) => { const q = new THREE.Path(); q.moveTo(x1, y1); q.lineTo(x1, y2); q.lineTo(x2, y2); q.lineTo(x2, y1); q.closePath(); sh.holes.push(q); }; st(SKY.x - 104, SKY.y - 40, SKY.x + 104, SKY.y + 64); st(262 + DU, 1, 1092 + DU, 2052);
  const siena = new THREE.Mesh(new THREE.ShapeGeometry(sh, 48), sienaM); siena.receiveShadow = true; g.add(siena);
  g.add(tinkl(new THREE.PlaneGeometry(3200, 2600), dazai('#e6e5e0', 8, 8), { x: -100, y: LUB, z: 1300, rx: Math.PI / 2, seselis: false }), tinkl(new THREE.PlaneGeometry(3200, 2600), mediena(3, 5, [188, 156, 118]), { x: -100, z: 1300, rx: -Math.PI / 2, seselis: false }));
  // durys
  const rem = (w, h, x, y) => tinkl(deze(w, h, 26, 3), dM, { x: x + DU, y, z: 4 }); g.add(rem(80, 2092, 240, 1046), rem(80, 2092, 1114, 1046), rem(954, 80, 677, 2092));
  g.add(tinkl(deze(806, 2040, 36, 2), dM, { x: 677 + DU, y: 1026, z: -18 })); for (const [y, h] of [[1500, 860], [560, 720]]) g.add(tinkl(plokste(560, h, 7, 6, [{ x: 0, y: 0, w: 510, h: h - 50 }], 2.5), dM, { x: 677 + DU, y, z: 0 }));
  g.add(tinkl(cil(25, 8, 36), M.chromasM, { x: 322 + DU, y: 1050, z: 4, rx: Math.PI / 2 }), tinkl(cil(8, 48, 20), M.chromasM, { x: 322 + DU, y: 1050, z: 28, rx: Math.PI / 2 }), tinkl(deze(120, 16, 14, 6), M.chromasM, { x: 374 + DU, y: 1050, z: 52 }));
  g.add(tinkl(deze(2130, 70, 14, 3), dM, { x: -635, y: 35, z: 7 }), tinkl(deze(116, 70, 14, 3), dM, { x: 1442, y: 35, z: 7 }));
  // skydelis, lizdas ir elektriko kortelė
  const rele = D.rele(), aut = { A: D.automatas({ srove: 'B10' }), B: D.automatas({ srove: 'B16' }) };
  const sk = D.skydelis([{ id: 'rele', o: rele, w: 35.8, uzr: ['Nuotėkio', 'relė'] }, { id: 'A', o: aut.A, w: 18, uzr: ['Šviesa'] }, { id: 'B', o: aut.B, w: 18, uzr: ['Lizdai'] }]);
  g.add(padek(sk, SKY.x, SKY.y, 0), padek(D.lizdas(), LIZ.x, LIZ.y, 0));
  const pad = { rele: new Reiksme(sc, (k) => rele.padetis(k), 1), A: new Reiksme(sc, (k) => aut.A.padetis(k), 1), B: new Reiksme(sc, (k) => aut.B.padetis(k), 1) };
  const uzr = new Detale(sc, D.uzraktas(), { nuo: [0, -40, 160] }); g.add(uzr.o);
  const EL = v3(LIZ.x, 1590, 0); g.add(tinkl(deze(92, 62, 1.6, 0.6), std({ color: '#fbfaf5', roughness: 0.9 }), { x: EL.x, y: EL.y, z: 1 }), padek(lapas(88, 58, (x) => { x.fillStyle = '#17191a'; x.font = '700 10px Arial'; x.fillText('Elektrikas', 8, 17); x.font = '500 7px Arial'; x.fillText('patikra prieš įjungiant', 8, 30); x.strokeStyle = '#a9adad'; x.lineWidth = 0.8; x.beginPath(); x.moveTo(8, 46); x.lineTo(80, 46); x.stroke(); }, 9), EL.x, EL.y, 2.1));
  const patv = padek(lapas(62, 20, (x) => { x.strokeStyle = '#1c7a3e'; x.lineWidth = 1.6; x.strokeRect(1.5, 1.5, 59, 17); x.fillStyle = '#1c7a3e'; x.font = '700 9.5px Arial'; x.textAlign = 'center'; x.fillText('PATIKRINTA', 31, 13.4); }, 10), EL.x + 4, EL.y - 14, 2.6, 0, 0, 0.09); g.add(patv);
  // schemos lapas ant sienos
  let plM = null, plR; const planas = (k) => {
    if (plR === k && plM) return; plR = k; if (plM) { g.remove(plM); plM.material.map?.dispose(); plM.material.dispose(); plM.geometry.dispose(); }
    plM = lapas(300, 212, (x) => {
      const R_ = '#8a4b22', N_ = '#1f6fb5', J = '#17191a', P = '#7b8084', l = (c, t, w = 3) => { x.strokeStyle = c; x.lineWidth = w; x.lineJoin = 'round'; x.beginPath(); t.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.stroke(); }, tk = (a, b) => { x.fillStyle = J; x.beginPath(); x.arc(a, b, 3.2, 0, 7); x.fill(); }, tx = (t, a, b, d = 11, c = J, r = '600') => { x.fillStyle = c; x.font = `${r} ${d}px Arial`; x.fillText(t, a, b); };
      tx('Šviesa iš dviejų vietų', 14, 22, 14, J, '700');
      const perj = (cx, a) => { x.strokeStyle = '#8c8f91'; x.lineWidth = 1.4; x.strokeRect(cx - 27, 66, 54, 64); tk(cx - a * 17, 98); tk(cx + a * 17, 82); tk(cx + a * 17, 114); l(J, [[cx - a * 17, 98], [cx + a * 14, 84]], 2.4); }; perj(82, 1); perj(182, -1); tx('pirmas', 64, 144, 10); tx('antras', 164, 144, 10);
      x.strokeStyle = J; x.lineWidth = 2; x.beginPath(); x.arc(254, 98, 13, 0, 7); x.stroke(); l(J, [[245, 89], [263, 107]], 2); l(J, [[263, 89], [245, 107]], 2); tx('šviestuvas', 228, 74, 10);
      tx('L', 14, 102, 13, J, '700'); tx('N', 14, 184, 13, J, '700');
      if (!k) { x.setLineDash([5, 4]); l('#a9adad', [[28, 98], [62, 98]], 2); l('#a9adad', [[28, 180], [120, 180]], 2); x.setLineDash([]); tx('?', 126, 104, 24, '#a9adad', '700'); tx('?', 126, 188, 20, '#a9adad', '700'); return; }
      const tarp = () => { l(J, [[99, 82], [165, 82]]); l(P, [[99, 114], [165, 114]]); };
      if (k === 'fazeper') { l(R_, [[28, 98], [65, 98]]); tarp(); l(R_, [[199, 98], [241, 98]]); l(N_, [[28, 180], [254, 180], [254, 111]]); tx('fazė – per abu', 36, 58, 10, R_); tx('nulis – tiesiai', 100, 174, 10, N_); }
      if (k === 'nulisper') { l(N_, [[28, 180], [46, 180], [46, 98], [65, 98]]); tarp(); l(N_, [[199, 98], [241, 98]]); l(R_, [[28, 98], [38, 98], [38, 158], [254, 158], [254, 111]]); tx('fazė lieka šviestuve', 100, 154, 10, '#b3261e'); }
      if (k === 'pusiau') { l(R_, [[28, 98], [36, 98], [36, 48], [132, 48], [132, 82]]); l(R_, [[99, 82], [165, 82]]); l(N_, [[28, 180], [132, 180], [132, 114]]); l(N_, [[99, 114], [165, 114]]); l(J, [[65, 98], [50, 98], [50, 158], [262, 158], [262, 109]], 2); l(J, [[199, 98], [241, 98]], 2); tx('fazė ir nulis tame pačiame perjungiklyje', 60, 172, 9, '#b3261e'); }
    }, 5); plM.position.set(PL.x, PL.y, 3.4); g.add(plM);
  };
  g.add(tinkl(deze(312, 224, 2.4, 0.8), std({ color: '#fbfaf5', roughness: 0.92 }), { x: PL.x, y: PL.y, z: 1.6 })); for (const x of [-120, 120]) g.add(tinkl(deze(44, 15, 0.7, 0.3), std({ color: '#d9c98f', roughness: 0.7, transparent: true, opacity: 0.85 }), { x: PL.x + x, y: PL.y + 111, z: 3.4, rz: x / 1400 }));
  // kabeliai sienoje – matomi įjungus „Kabeliai sienoje“
  const kab = new THREE.Group(), Z = -13, kabP = {}, kel = (tevas, ...t) => { const q = D.kabelis(t.map((p) => v3(...p)), 5); tevas.add(q); return q; };
  kel(kab, [SKY.x - 20, SKY.y + 60, Z], [SKY.x - 20, DEZ.y, Z], [DEZ.x - DR, DEZ.y, Z]); kel(kab, [DEZ.x, DEZ.y + DR - 2, Z], [DEZ.x, LUB + 12, Z], [LEM.x, LUB + 12, LEM.z - 84]); kel(kab, [SKY.x + 30, SKY.y - 40, Z], [SKY.x + 30, 1420, Z], [LIZ.x, 1420, Z]);
  const TX = { A: DEZ.x - 26, B: DEZ.x + 26 }; for (const k of K2) { const s = [[TX[k], DEZ.y - 54, Z], [TX[k], 2110, Z], [JP[k].x, 2110, Z], [JP[k].x, JP[k].y + 34, Z]]; kabP[k] = kel(kab, ...s); }
  g.add(kab); kab.visible = false;
  // dėžutės ir vamzdelių galai
  g.add(padek(D.dezute(DR, 52), DEZ.x, DEZ.y, 0)); for (const k of K2) g.add(padek(D.dezute(34, 48), JP[k].x, JP[k].y, 0));
  const gal = std({ color: '#e7e6e1', roughness: 0.55 }), gA = (c, r, a) => { const p = pol(a, r, -30).add(c); g.add(tinkl(cil(6, 20, 24), gal, { x: p.x, y: p.y, z: p.z, rz: ((a - 90) * Math.PI) / 180, seselis: false }), tinkl(cil(4.6, 20.6, 24), M.juoda, { x: p.x, y: p.y, z: p.z, rz: ((a - 90) * Math.PI) / 180, seselis: false })); return p; };
  gA(DEZ, 56, 178); gA(DEZ, 56, 90); gA(DEZ, 56, 237); gA(DEZ, 56, 303); for (const k of K2) gA(JP[k], 28, 90);
  const dang = new Detale(sc, D.dezutesDangtis(74), { nuo: [0, 0, 160] }); g.add(dang.o);
  const TIP = { paprastas: { gn: ['1', '3'], spalva: '#dcdcd6' }, perj: {}, lempute: { lempute: true } }, mech = {}, rem2 = {}, klav = {};
  for (const k of K2) {
    const o = new THREE.Group(); o.tipai = {}; for (const [id, p] of Object.entries(TIP)) { const q = D.perjungiklioMechanizmas({ ...p, ...(k === 'B' && id === 'perj' && { spalva: '#cfd9dd' }) }); o.tipai[id] = q; o.add(q); }
    mech[k] = new Detale(sc, o, { nuo: [0, 0, 100] }); rem2[k] = new Detale(sc, D.jungiklioRemelis(), { nuo: [0, 0, 140] }); g.add(mech[k].o, rem2[k].o); klav[k] = new Reiksme(sc, (q) => rem2[k].o.padetis(q > 0.5), 0);
  }
  // šviestuvas ant lubų – jau prijungtas
  const lem = new THREE.Group(); lem.rotation.x = Math.PI / 2; lem.position.copy(LEM); g.add(lem); const sv = D.sviestuvas(), gau = D.gaubtas(); lem.add(sv, gau);
  const svies = new THREE.PointLight('#ffdfae', 0, 0, 0); svies.position.set(0, 0, 330); lem.add(svies);
  const svR = new Reiksme(sc, (k) => { svies.intensity = 0.55 * k; sv.lemp.emissiveIntensity = 2.6 * k; gau.med.emissiveIntensity = 1.35 * k; });
  // Perjungiklis su lempute: išjungta LED šviesa kas kelias sekundes trumpai sumirksi (retai ir silpnai; pasirinkus mažiau judesio – nemirksi)
  let mirks = null;
  const mirksnis = () => { if (!g.parent) { clearInterval(mirks); mirks = null; return; } sc.judink(280, (k) => svR.f(Math.max(svR.tikslas, 0.45 * Math.sin(Math.PI * k))), { ease: false, sesel: false }).then(() => svR.f(svR.tikslas)); };
  // gyslos, gnybtai, etiketės
  const w = {}, dedu = (id, sp) => { const q = new D.Gysla(sp); w[id] = q; g.add(q.g); };
  for (const [id, [, sp]] of Object.entries(LAIDAI)) dedu(id, sp); for (const k of K2) for (const [x, sp] of [['r', 'L'], ['j', '1'], ['p', 'P'], ['g', 'PE']]) dedu(k + x, sp);
  const gn = Array.from({ length: 9 }, () => { const q = new THREE.Group(); q.o = {}; for (let n = 1; n <= 5; n++) q.add(q.o[n] = D.gnybtas(n)); g.add(q); q.visible = false; return q; });
  const gj = Object.fromEntries(K2.map((k) => { const q = D.gnybtas(1); g.add(q); q.visible = false; return [k, q]; }));
  const et = {}, ZY = { r: 'B', j: 'T1', p: 'T2' }; for (const k of K2) for (const x of 'rjp') for (const v of [k, k.toLowerCase()]) { const q = grupe(tinkl(deze(12, 7.4, 0.5, 0.2), std({ color: '#fff7c9', roughness: 0.8 })), padek(lapas(11.4, 6.8, (c) => { c.fillStyle = '#17191a'; c.font = '700 4.8px Arial'; c.textAlign = 'center'; c.fillText(ZY[x] + (v === k ? '' : k === 'A' ? '·1' : '·2'), 5.7, 5.1); }, 24), 0, 0, 0.35)); q.visible = false; g.add(q); et[v + x] = q; }
  const ind = D.indikatorius(), zA = ind.A, zB = ind.B, viela = tinkl(new THREE.BufferGeometry(), std({ color: '#26292b', roughness: 0.5 })), zond = [zA, zB, viela]; zond.forEach((o) => { g.add(o); o.visible = false; });
  const gumulas = padek(D.juostosGumulas(), DEZ.x + 4, DEZ.y - 6, 26); gumulas.visible = false; g.add(gumulas);
  const dab = {}, tsk = {}, lerpT = (a, b, k) => b.map((p, i) => (a[i] || a[a.length - 1]).clone().lerp(p, k));
  function dek(id, taskai, matomas, anim) {
    const r = JSON.stringify([taskai, matomas]); if (dab[id]?.r === r) return; const sen = dab[id]; dab[id] = { r, t: taskai, m: matomas }; tsk[id] = taskai; const q = w[id];
    if (!matomas) { q.g.visible = false; return; } q.g.visible = true; if (!anim || !sen?.m) { q.dek(taskai, GAL); return; }
    sc.judink(560, (k) => { if (dab[id].r === r) q.dek(lerpT(sen.t, taskai, k), GAL); });
  }
  const ant = (t, u) => new THREE.CatmullRomCurve3(t).getPointAt(u); // taškas ant pačios gyslos
  const mq = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.12, Math.PI, 0)), mV = (k) => v3(JP[k].x, JP[k].y - 98, 46);
  const gnT = (k, x) => mech[k].o.tipai.perj.vieta[x].clone().applyQuaternion(mq).add(mV(k));
  function atnaujink(s, { anim = true } = {}) {
    const o = { anim }, gr = { ...o, ms: 180 }; pad.A.dek(s.automatas ? 1 : 0, gr); pad.B.dek(s.autB ? 1 : 0, gr); pad.rele.dek(s.rele ? 1 : 0, gr); uzr.dek(s.uzraktas, [SKY.x + sk.vietos.A.x, SKY.y + sk.vietos.A.y, 0], [0, 0, 0], o);
    planas(s.plan); patv.visible = s.elek; for (const k of K2) kabP[k].visible = !!s.kab[k];
    // dėžutė
    const uzd = s.dangtis, poz = {}, gr2 = s.jungtys.map((q) => [...q]), naud = new Set(); gn.forEach((q) => { q.visible = false; });
    gr2.forEach((q) => { let v = VIETA(q); if (v === null || naud.has(v)) v = LAISVA.find((x) => !naud.has(x)) ?? 45; naud.add(v); q.vt = v; });
    gr2.forEach((q, i) => {
      const kp = q.vt, a = ((kp - 90) * Math.PI) / 180, p = DEZ.clone().add(pol(kp, 66, 34)), n = q.length, O = gn[i], r = JSON.stringify(q); for (let k = 1; k <= 5; k++) O.o[k].visible = k === n; O.visible = !uzd; O.position.copy(p); O.rotation.set(0, 0, a);
      if (anim && !uzd && O.r !== r) { O.scale.setScalar(0.01); sc.judink(420, (k) => O.scale.setScalar(Math.max(0.01, k))); } else O.scale.setScalar(1); O.r = r;
      const e = v3(Math.cos(a), Math.sin(a), 0), y = v3(-Math.sin(a), Math.cos(a), 0), eil = [...q].sort((x, z) => { const kam = (id) => { let d = KAMPAS[id] - kp; while (d > 180) d -= 360; while (d < -180) d += 360; return d; }; return kam(z) - kam(x); });
      eil.forEach((id, j) => { const vt = O.o[n].vieta(j); poz[id] = { j, port: p.clone().addScaledVector(e, vt.x).add(v3(0, 0, vt.z)), y }; });
    });
    for (const id of Object.keys(LAIDAI)) {
      const a = KAMPAS[id], yra = 'ab'.includes(id[0]) ? !!s.kab[id[0].toUpperCase()] : true, nuo = id[0] === 't' ? 178 : id[0] === 's' ? 90 : id[0] === 'a' ? 237 : 303, is = pol(nuo + (a - nuo) * 0.12, 52, -30).add(DEZ), jt = poz[id];
      const t = jt ? [is, pol(a, 30, -10).add(DEZ), jt.port.clone().addScaledVector(jt.y, -30).add(v3(0, 0, 2)), jt.port.clone().addScaledVector(jt.y, -9), jt.port.clone().addScaledVector(jt.y, GAL - 0.5)] : [is, pol(a, 46, -4).add(DEZ), pol(a, 74, 26).add(DEZ), pol(a, 98, 40).add(DEZ), pol(a, 116, 44).add(DEZ)];
      dek(id, t, yra && !uzd, anim); const E = et[id]; if (E) { E.visible = s.zym[id[0].toUpperCase()] && yra && !uzd; const p = jt ? jt.port.clone().addScaledVector(jt.y, -13 - 9.5 * (jt.j % 2)).add(v3(jt.j % 2 ? 2.5 : -2.5, 0, 5)) : t[3].clone().add(v3(0, 0, 4)); E.position.copy(p); }
    }
    dang.dek(uzd, [DEZ.x, DEZ.y, 0.5], [0, 0, 0], o);
    // perjungikliai
    for (const k of K2) {
      const id_ = s.idetas[k], J = JP[k], tip = s.mech[k]; for (const q of Object.keys(TIP)) mech[k].o.tipai[q].visible = q === (tip || 'perj');
      mech[k].dek(!!tip, id_ ? [J.x, J.y, 1.4] : mV(k).toArray(), id_ ? [0, 0, 0] : [0.12, Math.PI, 0], o); rem2[k].dek(s.remelis[k], [J.x, J.y, 2.4], [0, 0, 0], o); klav[k].dek(s.kl[k], { ...o, ms: 120 });
      const LA = { g: [-66, 2], r: [-48, 42], j: [2, 62], p: [50, 42] };
      ['r', 'j', 'p', 'g'].forEach((x, i) => {
        const id = k + x, is = v3(J.x + (i - 1.5) * 5, J.y + 27, -32), kas = ['1', '2', '3'].find((q) => s.gn[k][q] === x); let t;
        if (kas) { const h = gnT(k, kas), n = v3(0, 0, -1).applyQuaternion(mq), sx = kas === '2' ? 0.25 : h.x > J.x ? 1 : -1; t = [is, v3(J.x + (h.x - J.x) * 1.5, J.y - 4, 22), h.clone().addScaledVector(n, 42).add(v3(sx * 27, 34, 0)), h.clone().addScaledVector(n, 24).add(v3(sx * 4, 4, 0)), h.clone(), h.clone().addScaledVector(n, -GAL)]; }
        else { const [a, b] = LA[x]; t = [is, v3(J.x + a * 0.3, J.y + 12 + b * 0.1, 14), v3(J.x + a * 0.75, J.y + b * 0.6, 44), v3(J.x + a, J.y + b, 56)]; }
        const mat = !!s.kab[k] && !id_; dek(id, t, mat, anim);
        if (x === 'g') { const q = gj[k], e = t[t.length - 1], d = e.clone().sub(t[t.length - 2]).normalize(); q.visible = mat; q.position.copy(e).addScaledVector(d, -GAL); q.quaternion.setFromUnitVectors(Y, d); }
        else { const E = et[id]; E.visible = s.zym[k] && mat; E.position.copy(ant(t, kas ? 0.3 : 0.68)).add(v3(0, 0, 4.5)); }
      });
    }
    const sviecia = s.automatas && s.rele ? tinklas(s).sviesa : 0; svR.dek(sviecia, { ...o, ms: 160 });
    clearInterval(mirks); mirks = !sc.ramu && s.automatas && s.rele && sviecia < 0.05 && Object.keys(s.mech).some((k) => s.mech[k] === 'lempute' && s.kab[k] && s.idetas[k]) ? setInterval(mirksnis, 3600) : null;
    zond.forEach((q) => { q.visible = false; }); gumulas.visible = false; sc.reikia(true);
  }
  function efektas(i) {
    if (i.id === 'suJuosta') { gumulas.visible = true; sc.reikia(true); } if (i.tipas !== 'rodmuo') return;
    const [t, t2] = i.taskai, liz = t === 'lizdas', prie = (id) => (id[0] === 'g' ? gnT(id[1], id[2]).add(v3(0, 0, 1)) : tsk[id][tsk[id].length - 1].clone().add(v3(0, 0, 4))), a = liz ? LIZ.clone().add(v3(-9.5, 0, -7)) : prie(t), b = liz ? LIZ.clone().add(v3(9.5, 0, -7)) : prie(t2);
    [[zA, a, a.x <= b.x ? -1 : 1], [zB, b, a.x <= b.x ? 1 : -1]].forEach(([z, p, x]) => { const d = v3(x < 0 ? -0.72 : 0.42, -0.72, 0.5).normalize(); z.quaternion.setFromUnitVectors(Y, d); z.position.copy(p).addScaledVector(d, 13); z.visible = true; });
    const kr = (z, l) => z.position.clone().addScaledVector(Y.clone().applyQuaternion(z.quaternion), l), e1 = kr(zA, 64), e2 = kr(zB, 176), m = e1.clone().lerp(e2, 0.5).add(v3(0, -110, 60));
    viela.geometry.dispose(); viela.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([e1, e1.clone().add(v3(0, -30, 26)), m, e2.clone().add(v3(0, -20, 20)), e2]), 40, 2.4, 10); viela.visible = true; sc.reikia(true);
  }
  function taskas(t, s) {
    if (LAIDAI[t]) { const p = tsk[t]; if (!p || s.dangtis) return null; return s.jungtys.some((q) => q.includes(t)) ? p[p.length - 1].clone().lerp(p[2], t[0] === 't' ? -0.35 : 0.9).add(v3(0, 0, 8)) : p[p.length - 1].clone().lerp(p[p.length - 2], 0.4); }
    const pV = (k) => v3(SKY.x + sk.vietos[k].x, SKY.y + sk.vietos[k].y, 26), m = t.match(/^(k|m|et|pat|klav|rem)([AB])$/), J = m && JP[m[2]];
    if (/^[AB][rjp]$/.test(t)) { const p = tsk[t]; return Object.values(s.gn[t[0]]).includes(t[1]) ? ant(p, 0.45) : p[p.length - 1].clone(); }
    if (/^g[AB]\d$/.test(t)) return gnT(t[1], t[2]).add(v3(0, 0, 4));
    if (m) return { k: () => v3(J.x, J.y + 16, 4), m: () => (s.idetas[m[2]] ? v3(J.x, J.y, 14) : v3(J.x, J.y - 122, 74)), et: () => v3(J.x + 2, J.y + 34, 60), pat: () => v3(J.x, J.y - 34, 84), klav: () => (s.automatas && s.rele ? v3(J.x - 30, J.y + 30, 16) : v3(J.x, J.y + 6, 16)), rem: () => v3(J.x + 38, J.y - 38, 12) }[m[1]]();
    switch (t) {
      case 'autA': return pV('A'); case 'autB': return pV('B'); case 'rele': return pV('rele').add(v3(-7, 0, 0)); case 'uzr': return pV('A').add(v3(0, -48, 20)); case 'lizdas': return LIZ.clone().add(v3(0, 0, 8)); case 'elektr': return EL.clone().add(v3(0, 0, 4));
      case 'planas': return PL.clone().add(v3(0, 0, 6)); case 'dezute': return DEZ.clone().add(v3(0, 0, 6)); case 'patD': return DEZ.clone().add(v3(0, 0, 36)); default: return null;
    }
  }
  const mini = { uzraktas: D.uzraktas, indikatorius: D.indikatorius, multimetras: D.multimetras, atsuktuvas: () => padek(D.atsuktuvas(), 0, 0, 0, 0, 0, -0.7), juosta: () => padek(grupe(D.juosta()), 0, 0, 0, 0.9), gnybtas: () => grupe(padek(D.gnybtas(4), 0, 0, 0, -0.3), padek(D.gnybtas(2), 25, -6, 6, -0.3)), dangtis: () => D.dezutesDangtis(74), remelis: D.jungiklioRemelis,
    mechanizmas: () => padek(D.perjungiklioMechanizmas(), 0, 0, 0, 0.1, Math.PI + 0.35, 0),
    piestukas: () => grupe(padek(grupe(tinkl(cil(3.6, 90, 6), std({ color: '#d8a21c', roughness: 0.5 })), tinkl(new THREE.ConeGeometry(3.6, 12, 6), mediena(1, 1), { y: 51 }), tinkl(new THREE.ConeGeometry(1.1, 3.6, 12), M.juoda, { y: 55.4 }), tinkl(cil(3.8, 8, 20), M.chromasM, { y: -47 }), tinkl(cil(3.6, 8, 20), M.raudona, { y: -54 })), 0, 0, 0, 0, 0, 2.4)),
    etiketes: () => { const q = new THREE.Group(); ['B', 'T1', 'T2'].forEach((t, i) => q.add(padek(grupe(tinkl(deze(30, 14, 0.8, 0.3), std({ color: '#fff7c9', roughness: 0.8 })), padek(lapas(28, 12, (x) => { x.fillStyle = '#17191a'; x.font = '700 9px Arial'; x.textAlign = 'center'; x.fillText(t, 14, 9.4); }, 12), 0, 0, 0.5)), (i - 1) * 5, (1 - i) * 17, i * 2, -0.2, 0.2, 0.08 * (i - 1)))); return q; },
    telefonas: () => padek(grupe(tinkl(deze(66, 136, 8, 4), M.juodasPl), padek(lapas(58, 120, (x) => { x.fillStyle = '#eef1ee'; x.fillRect(0, 0, 58, 120); x.fillStyle = '#17191a'; x.font = '600 8.6px Arial'; x.textAlign = 'center'; x.fillText('Elektrikas', 29, 40); x.fillStyle = '#1f9a4a'; x.beginPath(); x.arc(29, 88, 12, 0, 7); x.fill(); }, 6), 0, 0, 4.3)), 0, 0, 0, -0.15, 0.3, 0.1),
    kabelis: () => { const q = new THREE.Group(); q.add(tinkl(vamzdis([v3(-60, -26, 0), v3(-28, -20, 0), v3(0, 0, 0)], 5, { seg: 40 }), M.apvalkalas)); ['L', '1', 'P', 'PE'].forEach((sp, i) => { const w1 = new D.Gysla(sp); w1.dek([v3(-2, 0, 0), v3(16, 6 + (i - 1.5) * 4, 0), v3(38, 14 + (i - 1.5) * 13, 2)], GAL); q.add(w1.g); }); return q; } };
  return {
    saknis: g, atnaujink, efektas, isvalyk() { zond.forEach((q) => { q.visible = false; }); }, taskas, miniatiura: (id) => mini[id]?.(),
    rodymas: { saule: [-900, 1900, 2600], taikinys: [-150, 1700, 0], aprep: 1500, papildoma: 1.15 },
    rentgenas: { pav: 'Kabeliai sienoje', f: (v) => { kab.visible = v; siena.material.transparent = v; siena.material.opacity = v ? 0.3 : 1; siena.material.needsUpdate = true; sc.reikia(true); } },
    zonos: {
      visas: { is: [-420, 1350, 4700], i: [-200, 1720, 200], plotis: 1900, aukstis: 2350 },
      skydelis: { is: [SKY.x + 60, SKY.y + 50, 420], i: [SKY.x + 14, SKY.y - 52, 0], plotis: 240, aukstis: 200 },
      veikia: { is: [LIZ.x + 70, LIZ.y + 60, 460], i: [LIZ.x, LIZ.y + 78, 0], plotis: 220, aukstis: 270 },
      planas: { is: [PL.x + 30, PL.y - 20, 600], i: [PL.x, PL.y, 0], plotis: 350, aukstis: 270 },
      dezute: { is: [DEZ.x + 30, DEZ.y - 60, 600], i: [DEZ.x, DEZ.y, 20], plotis: 290, aukstis: 280 },
      ...Object.fromEntries(K2.map((k) => [k, { is: [JP[k].x + 50, JP[k].y + 40, 560], i: [JP[k].x, JP[k].y - 40, 20], plotis: 210, aukstis: 240 }])),
    },
  };
}
