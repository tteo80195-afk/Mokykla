// E2 vaizdas: mokomoji siena su skydeliu, dujų vamzdžiu, trimis dėžutėmis ir dušo kampu.
import { THREE, v3, grupe, padek, tinkl, cil, deze, plokste, sukinys } from '../../trimate/formos.js';
import { M, dazai, etikete, mediena, std, fiz } from '../../trimate/medziagos.js';
import * as D from '../../trimate/detales/elektra.js';
import { gulsciukas } from '../../trimate/detales/santechnika.js';
import { Detale, Reiksme } from '../../trimate/judesys.js';
import { LAIDAI, SK, VIETOS } from './logika.js';

const lanksti = (tt, r, m = M.apvalkalas) => tinkl(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(tt), 90, r, 14), m);
const T2 = Math.PI / 2, LUB = 2500, DUJ = -700, DUS = DUJ + 1000 * (VIETOS.b.dujos + VIETOS.b.dusas);
const SKY = v3(-1560, 1500, 0), LIZ = v3(-1320, 1420, 0), KIT = v3(1060, 300, 0);
const VT = Object.fromEntries(Object.entries(VIETOS).map(([k, q]) => [k, v3(DUJ + q.dujos * 1000, q.grind * 1000, 0)])), B = VT.b;
const P = ['L', 'N', 'PE'], NUL = v3(0, -128, 48), PASUK = new THREE.Euler(0.12, Math.PI, 0);
const pol = (a, r, z) => v3(Math.cos((a * Math.PI) / 180) * r, Math.sin((a * Math.PI) / 180) * r, z);
// laisvų laidų vėduoklė (laipsniai): kairėje ateinantis kabelis, dešinėje išeinantis, viršuje trumpi laidai į lizdą
const KAMPAS = { tL: 206, tPE: 184, tN: 162, oN: -26, oPE: -4, oL: 18, pL: 124, pPE: 92, pN: 60 };
const VIETA = { L: 150, PE: 90, N: 30 }, ATS = [215, -35, 180, 0];

export function kurti(sc) {
  const g = new THREE.Group(), balta = std({ color: '#f0efe9', roughness: 0.42 });
  const sh = new THREE.Shape(); sh.moveTo(-1950, 0); sh.lineTo(2550, 0); sh.lineTo(2550, LUB); sh.lineTo(-1950, LUB); sh.closePath();
  const skyle = (c, r) => { const q = new THREE.Path(); q.absarc(c.x, c.y, r, 0, Math.PI * 2, true); sh.holes.push(q); }; [VT.a, VT.b, VT.c].forEach((c) => skyle(c, 34)); [LIZ, KIT].forEach((c) => skyle(c, 26));
  { const q = new THREE.Path(); q.moveTo(SKY.x - 104, SKY.y - 40); q.lineTo(SKY.x - 104, SKY.y + 64); q.lineTo(SKY.x + 104, SKY.y + 64); q.lineTo(SKY.x + 104, SKY.y - 40); q.closePath(); sh.holes.push(q); }
  const sienaM = dazai('#b9b6a8', 0.006, 0.006); sienaM.side = THREE.FrontSide; const siena = new THREE.Mesh(new THREE.ShapeGeometry(sh, 48), sienaM); siena.receiveShadow = true; g.add(siena);
  g.add(tinkl(new THREE.PlaneGeometry(4500, 2400), mediena(4, 5, [188, 158, 118]), { x: 300, z: 1200, rx: -T2, seselis: false }), tinkl(deze(DUS + 1950, 70, 14, 3), balta, { x: (DUS - 1950) / 2, y: 35, z: 7 }));
  // dujų vamzdis su čiaupu
  const dujM = std({ color: '#e9b20c', roughness: 0.4 }); g.add(tinkl(cil(11, LUB, 32), dujM, { x: DUJ, y: LUB / 2, z: 34 }), tinkl(sukinys([[11, -26], [19, -22], [19, 22], [11, 26]], 6), M.zalvaris, { x: DUJ, y: 980, z: 34 }), tinkl(deze(86, 15, 5, 2), dujM, { x: DUJ + 28, y: 980, z: 60 }), tinkl(cil(5, 20, 20), M.chromasM, { x: DUJ, y: 980, z: 54, rx: T2 }));
  for (const y of [330, 1500, 2250]) g.add(tinkl(sukinys([[11.4, -8], [14, -8], [14, 8], [11.4, 8]], 32), M.chromasM, { x: DUJ, y, z: 34 }), tinkl(cil(4, 24, 16), M.chromasM, { x: DUJ, y, z: 12, rx: T2 }));
  // dušo kampas
  const stik = fiz({ color: '#cfe3e4', roughness: 0.05, transparent: true, opacity: 0.28, clearcoat: 1, depthWrite: false, side: THREE.DoubleSide }), W = 2550 - DUS;
  g.add(tinkl(deze(W, 60, 860, 10), balta, { x: DUS + W / 2, y: 30, z: 430 }), tinkl(deze(8, 1950, 800, 1), stik, { x: DUS + 12, y: 1035, z: 420, seselis: false }), tinkl(deze(16, 1960, 16, 2), M.chromasM, { x: DUS + 12, y: 1035, z: 14 }), tinkl(deze(16, 1960, 16, 2), M.chromasM, { x: DUS + 12, y: 1035, z: 824 }), tinkl(cil(46, 4, 40), M.chromasM, { x: DUS + W / 2, y: 62, z: 430 }));
  const dx = DUS + W * 0.55; g.add(tinkl(cil(9, 1000, 24), M.chromas, { x: dx, y: 1600, z: 60 }), tinkl(cil(9, 300, 24), M.chromas, { x: dx, y: 2100, z: 210, rx: T2 }), tinkl(sukinys([[0.01, 0], [100, 0], [100, 8], [20, 20], [0.01, 20]], 64), M.chromasM, { x: dx, y: 2076, z: 350 }), tinkl(deze(260, 44, 44, 16), M.chromas, { x: dx, y: 1100, z: 60 }));
  // skydelis, veikiantis ir kitas lizdas
  const rele = D.rele(), aut = { S: D.automatas({ srove: 'B16' }), A: D.automatas({ srove: 'B10' }), B: D.automatas({ srove: 'B16' }), C: D.automatas({ srove: 'B16' }) };
  const sk = D.skydelis([{ id: 'S', o: aut.S, w: 18, uzr: ['Rūsys'] }, { id: 'rele', o: rele, w: 35.8, uzr: ['Nuotėkio', 'relė'] }, { id: 'A', o: aut.A, w: 18, uzr: ['Šviesa'] }, { id: 'B', o: aut.B, w: 18, uzr: ['Lizdai'] }, { id: 'C', o: aut.C, w: 18, uzr: ['Virtuvė'] }]);
  g.add(padek(sk, SKY.x, SKY.y, 0), padek(D.lizdas(), LIZ.x, LIZ.y, 0), padek(D.lizdas(), KIT.x, KIT.y, 0));
  const pad = { rele: new Reiksme(sc, (k) => rele.padetis(k), 1) }; for (const k of ['S', 'A', 'B', 'C']) pad[k] = new Reiksme(sc, (q) => aut[k].padetis(q), 1);
  const uzrK = { S: D.uzraktas('rūsys'), A: D.uzraktas('šviesa'), B: D.uzraktas('lizdai'), C: D.uzraktas('virtuvė') }, uzr = new Detale(sc, new THREE.Group().add(...Object.values(uzrK)), { nuo: [0, -40, 160] }); g.add(uzr.o);
  // dėžutės ir dangteliai
  const gal = std({ color: '#e7e6e1', roughness: 0.55 });
  for (const k of ['a', 'b', 'c']) g.add(padek(D.dezute(34, 50), VT[k].x, VT[k].y, 0)); for (const k of ['a', 'c']) g.add(padek(D.dezutesDangtis(44), VT[k].x, VT[k].y, 0.5));
  g.add(tinkl(cil(5, 16, 20), gal, { x: B.x - 29, y: B.y, z: -32, rz: T2, seselis: false })); const galO = tinkl(cil(5, 16, 20), gal, { x: B.x + 29, y: B.y, z: -32, rz: T2, seselis: false }); g.add(galO);
  const dang = new Detale(sc, D.dezutesDangtis(44), { nuo: [0, 0, 170] }), mech = new Detale(sc, D.lizdoMechanizmas(), { nuo: [0, -60, 160] }), rem = new Detale(sc, D.lizdoRemelis(), { nuo: [0, 0, 150] }), gul = new Detale(sc, padek(grupe(gulsciukas()), 0, 0, 0), { nuo: [0, 120, 60] });
  gul.o.children[0].scale.setScalar(0.42); g.add(dang.o, mech.o, rem.o, gul.o); const vz = new Reiksme(sc, (k) => mech.o.varztai.forEach((q) => { q.position.z = -33.6 + 2.2 * k; q.rotation.z = k * 5; }), 0);
  // kabelis su apvalkalu, kol nenuimtas
  const apv = grupe(lanksti([v3(20, 0, -32), v3(30, 4, 4), v3(52, 26, 40), v3(92, 46, 56)].map((p) => p.add(B)), 5), lanksti([v3(108, -20, 60), v3(80, -46, 62), v3(40, -62, 60), v3(8, -66, 60)].map((p) => p.add(B)), 5)); apv.visible = false; g.add(apv);
  // sienoje: kabeliai ir draudžiamos zonos
  const kab = new THREE.Group(), kelias = (...t) => kab.add(D.kabelis(t.map((p) => v3(...p)), 5)), Z = -13;
  kelias([SKY.x + 30, SKY.y - 40, Z], [SKY.x + 30, 300, Z], [B.x - 34, 300, Z]); kelias([B.x + 34, 300, Z], [KIT.x - 26, 300, Z]); kelias([SKY.x + 48, SKY.y - 40, Z], [SKY.x + 48, 1420, Z], [LIZ.x, 1420, Z]);
  const zona = (x1, x2, h, eil) => { const L = etikete(560, 80 * eil.length + 30, (x) => { x.fillStyle = '#fff'; x.beginPath(); x.roundRect(0, 0, 560, 80 * eil.length + 30, 16); x.fill(); x.fillStyle = '#8f1610'; x.textAlign = 'center'; x.textBaseline = 'middle'; eil.forEach((t, i) => { x.font = `${i ? 600 : 700} 62px Arial`; x.fillText(t, 280, 57 + i * 80); }); }, { px: 1.4 }); L.position.set((x1 + x2) / 2, 1980, 60); kab.add(L); const w = x2 - x1, m = tinkl(new THREE.PlaneGeometry(w, h), std({ color: '#c8231c', transparent: true, opacity: 0.26, depthWrite: false }), { x: (x1 + x2) / 2, y: h / 2, z: 3, seselis: false }); kab.add(m); for (const x of [x1, x2]) kab.add(tinkl(deze(6, h, 2, 0.5), M.raudona, { x, y: h / 2, z: 4, seselis: false })); };
  zona(DUJ - 1000 * SK.dujos, DUJ + 1000 * SK.dujos, LUB, ['Prie dujų', '0,5 m į šonus']); zona(DUS - 1000 * SK.dusas, DUS, 2250, ['Dušo 2 zona', '0,6 m į šoną']); g.add(kab); kab.visible = false;
  // lipnios juostos žymos ant sienos: iš kur ateina ir kur eina laidų pluoštai
  const zyma = (t, x) => { const L = etikete(46, 12, (c) => { c.fillStyle = '#efe4bd'; c.fillRect(0, 0, 46, 12); c.fillStyle = '#23282a'; c.font = '600 7px Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t, 23, 6.4); }); L.position.set(B.x + x, B.y + 42, 1); g.add(L); return L; }, zySk = zyma('Iš skydelio', -84), zyKit = zyma('Į kitą lizdą', 88);
  // laidai: t – ateinantis, o – išeinantis, p ir g – du trumpo laido galai
  const w = {}, naujas = (id, k) => { w[id] = new D.Gysla(k); g.add(w[id].g); w[id].g.visible = false; }; for (const [id, [, k]] of Object.entries(LAIDAI)) naujas(id, k); for (const k of P) naujas('g' + k, k); naujas('tilt', '1');
  const zaizda = grupe(tinkl(cil(1.62, 7, 20), std({ color: '#1d1512', roughness: 0.95 })), tinkl(cil(1.68, 3.2, 20), M.varis)); zaizda.visible = false; g.add(zaizda); // rėmo pramušta izoliacija
  const gn = Array.from({ length: 6 }, () => { const o = { 1: D.gnybtas(1), 2: D.gnybtas(2), 3: D.gnybtas(3) }, q = new THREE.Group(); Object.values(o).forEach((x) => q.add(x)); q.o = o; g.add(q); q.visible = false; return q; });
  // prietaisai
  const ind = D.indikatorius(), zA = ind.A, zB = ind.B, juM = std({ color: '#26292b', roughness: 0.5 }), viela = tinkl(new THREE.BufferGeometry(), juM);
  const matP = D.multimetras(), mat = grupe(padek(matP, 96, -118, 40, -0.05, -0.2), tinkl(cil(18.6, 34, 48), juM, { z: 22, rx: T2 }), tinkl(cil(14, 22, 40, 9), juM, { z: 48, rx: T2 }), lanksti([v3(0, 0, 56), v3(-6, -22, 78), v3(-22, -90, 70), v3(-4, -190, 50), v3(56, -214, 52), v3(94, -196, 60), v3(96, -168, 60)], 3, juM));
  const juo = (l) => tinkl(deze(l, 0.6, 16, 0.2), M.geltona, {}), jv = juo(1), jh = juo(1); const jk = tinkl(deze(66, 62, 34, 12), M.geltona); [zA, zB, viela, mat, jv, jh, jk].forEach((o) => { g.add(o); o.visible = false; });
  let rent = false; const dab = {}, tsk = {};
  const lerpT = (a, b, k) => b.map((p, i) => (a[i] || a[a.length - 1]).clone().lerp(p, k));
  function dek(id, taskai, nuogas, matomas, anim) {
    const r = JSON.stringify([taskai, nuogas, matomas]); if (dab[id]?.r === r) return; const sen = dab[id], q = w[id]; dab[id] = { r, t: taskai, n: nuogas, m: matomas }; tsk[id] = taskai;
    if (!anim || !sen || !matomas || !sen.m) { q.dek(taskai, nuogas); q.g.visible = matomas; return; }
    q.g.visible = true; sc.judink(560, (k) => { if (dab[id].r === r) q.dek(lerpT(sen.t, taskai, k), sen.n + (nuogas - sen.n) * k); });
  }
  const mq = new THREE.Quaternion().setFromEuler(PASUK), portas = (k) => mech.o.vieta[k].clone().applyQuaternion(mq).add(NUL).add(B), aukstyn = v3(0, 1, 0).applyQuaternion(mq);

  function atnaujink(s, { anim = true } = {}) {
    const o = { anim }; for (const k of ['S', 'A', 'B', 'C']) pad[k].dek(s['aut' + k] ? 1 : 0, { ...o, ms: 180 }); pad.rele.dek(s.rele ? 1 : 0, { ...o, ms: 180 });
    const pA = sk.vietos[s.uzraktas || 'B']; if (s.uzraktas) for (const q in uzrK) uzrK[q].visible = q === s.uzraktas; // kortelėje – tas automatas, kuris užrakintas
    uzr.dek(!!s.uzraktas, [SKY.x + pA.x, SKY.y + pA.y, 0], [0, 0, 0], o);
    const at = !!s.vieta && !s.idetas, kr = s.idetas && !s.lygu ? 0.05 : 0, pr = s.sudeta === 'prispausta' && !s.prisukta ? 1 : 0;
    dang.dek(!s.vieta, [B.x, B.y, 0.5], [0, 0, 0], o); galO.visible = !!s.kab; { const laisvu = at && s.jungtys.some((q) => q.length === 1); zySk.visible = laisvu; zyKit.visible = laisvu && !!s.kab; } // sujungus gnybtai kabo prie žymų, todėl jos nebereikalingos
    mech.dek(!!s.vieta, s.idetas ? [B.x + pr * 2, B.y, 1.4 + pr * 4] : [B.x + NUL.x, B.y + NUL.y, NUL.z], s.idetas ? [pr * 0.05, pr * 0.05, kr] : [PASUK.x, PASUK.y, PASUK.z], o); mech.o.degesiai.visible = s.mech === 'apdeges'; vz.dek(s.sukta ? 1 : 0, { ...o, ms: 420 });
    rem.dek(s.remelis, [B.x, B.y, 2.6], [0, 0, 0], o); gul.dek(s.lygu && !s.prisukta, [B.x, B.y + 45, 10], [0, 0, 0], o); apv.visible = !!s.kab && !s.apv && at;
    // gnybtai
    const naud = new Set(), poz = {}, n = s.galai, plikas = (id) => (id[0] === 't' ? Math.max(n, SK.galas) : n); gn.forEach((q) => { q.visible = false; });
    s.jungtys.forEach((q, i) => {
      const t = q.find((x) => x[0] === 't'), k = LAIDAI[t || q[0]][1]; let a = q.length === 1 ? KAMPAS[q[0]] : VIETA[k]; if (q.length > 1) { let j = 0; while (naud.has(a)) a = ATS[j++]; naud.add(a); }
      const r = q.length === 1 ? 64 : 60, p = B.clone().add(pol(a, r, 34)), kp = ((a - 90) * Math.PI) / 180, O = gn[i], m = q.length; if (!O) return;
      [1, 2, 3].forEach((x) => { O.o[x].visible = x === m; }); O.visible = at; O.position.copy(p); O.rotation.set(0, 0, kp); const rk = JSON.stringify(q);
      if (anim && at && O.r !== rk) { O.scale.setScalar(0.01); sc.judink(420, (x) => O.scale.setScalar(Math.max(0.01, x))); } else O.scale.setScalar(1); O.r = rk;
      const e = v3(Math.cos(kp), Math.sin(kp), 0), y = v3(-Math.sin(kp), Math.cos(kp), 0);
      // vietos gnybte pagal kampą, kad laidai nesikryžiuotų
      [...q].sort((x, z) => pol(KAMPAS[x], 1, 0).dot(e) - pol(KAMPAS[z], 1, 0).dot(e)).forEach((id, j) => { const vt = O.o[m].vieta(j); poz[id] = { port: p.clone().addScaledVector(e, vt.x).add(v3(0, 0, vt.z)), y }; });
    });
    const iPorta = (is, k, sonas) => { const h = portas(k); return [is, h.clone().addScaledVector(aukstyn, 46).add(v3(sonas, 4, -6)), h.clone().addScaledVector(aukstyn, 20), h.clone().addScaledVector(aukstyn, Math.max(0.5, n - SK.galas)), h.clone().addScaledVector(aukstyn, -Math.min(n, SK.galas))]; };
    for (const id of Object.keys(LAIDAI)) {
      const a = KAMPAS[id], k = LAIDAI[id][1], pt = id[0] === 'p', ilg = k === 'PE' && s.peIlgesne ? 1 : 0, M0 = B.clone().add(v3({ L: -13, PE: 0, N: 13 }[k], -8, 52 + ilg * 14)), jt = poz[id];
      const is = pt ? [M0, B.clone().add(pol(a, 26, 48 + ilg * 10))] : [B.clone().add(v3(id[0] === 't' ? -24 : 24, (id.slice(1) === 'PE' ? 0 : id.slice(1) === 'L' ? -2.6 : 2.6) * (id[0] === 't' ? 1 : -1), -32)), B.clone().add(pol(a, 27, -8))]; let t;
      if (id === 'oPE' && s.liz.PE === 'oPE') t = [...iPorta(is[0], 'PE', 14)].flatMap((p, i) => (i === 0 ? [p, B.clone().add(v3(30, -14, 30))] : [p]));
      else if (jt) t = [...is, jt.port.clone().addScaledVector(jt.y, -24).add(v3(0, 0, 4)), jt.port.clone().addScaledVector(jt.y, -8), jt.port.clone().addScaledVector(jt.y, Math.min(plikas(id), SK.galas) - 0.5)];
      else t = [...is, B.clone().add(pol(a, 56, pt ? 50 : 30)), B.clone().add(pol(a, 78 + ilg * 9, pt ? 52 : 42)), B.clone().add(pol(a, 94 + ilg * 16, pt ? 54 : 46))];
      dek(id, t, plikas(id), at && (id[0] === 't' || s.apv), anim);
      if (pt) { const x = { L: -1, PE: 0, N: 1 }[k], kur = P.find((q) => s.liz[q] === id); dek('g' + k, kur ? iPorta(M0, kur, x * 3) : [M0, B.clone().add(v3(x * 26, -26, 66 + ilg * 10)), B.clone().add(v3(x * 44, -42, 82 + ilg * 8)), B.clone().add(v3(x * 58, -56 - ilg * 10, 96))], n, at && s.apv, anim); }
    }
    { const q = tsk.gL, i = P.some((k) => s.liz[k] === 'pL') ? 1 : 2, d = q[i + 1].clone().sub(q[i - 1]).normalize(); zaizda.visible = !!s.pazeista && at && s.apv; zaizda.position.copy(q[i]); zaizda.quaternion.setFromUnitVectors(v3(0, 1, 0), d); }
    { const a = portas('N'), b = portas('PE'); dek('tilt', [a.clone().addScaledVector(aukstyn, -4), a.clone().addScaledVector(aukstyn, 7).add(v3(-1, 0, 5)), a.clone().lerp(b, 0.5).addScaledVector(aukstyn, 13).add(v3(0, 0, 8)), b.clone().addScaledVector(aukstyn, 7).add(v3(1, 0, 5)), b.clone().addScaledVector(aukstyn, -4)], 5, s.tilt && at, false); }
    isvalyk(); sc.reikia(true);
  }
  function isvalyk() { [zA, zB, viela, mat, jv, jh, jk].forEach((q) => { q.visible = false; }); }
  function efektas(i) {
    if (i.tipas !== 'rodmuo') return; const t = i.taskai?.[0];
    if (i.prietaisas === 'Ruletė') { const k = t[1], c = VT[k], x0 = k === 'c' ? DUS : DUJ + 11, l = Math.abs(c.x - x0); jv.scale.x = c.y; jv.rotation.set(0, 0, T2); jv.position.set(c.x - 58, c.y / 2, 12); jh.scale.x = l; jh.rotation.set(T2, 0, 0); jh.position.set((c.x + x0) / 2, c.y + 62, 3); jk.position.set(c.x - 58, 32, 26); jv.visible = jh.visible = jk.visible = true; sc.reikia(true); return; }
    if (i.prietaisas === 'Elektriko matavimas') { const q = i.tekstas.match(/(\d+(?:,\d+)?) (Ω|V)/); matP.rodyk(q[1].replace(',', '.'), q[2]); mat.position.set(B.x, B.y, 2); mat.visible = true; sc.reikia(true); return; }
    if (i.prietaisas !== 'Indikatorius') return; const liz = t === 'veikia', gal_ = (id) => tsk[id][tsk[id].length - 1].clone().add(v3(0, 0, 4));
    const a = liz ? LIZ.clone().add(v3(-9.5, 0, -7)) : gal_(i.taskai[0]), b = liz ? LIZ.clone().add(v3(9.5, 0, -7)) : gal_(i.taskai[1]), Y = v3(0, 1, 0);
    [[zA, a, -1], [zB, b, 1]].forEach(([z, p, x]) => { const d = (liz ? v3(x < 0 ? -0.72 : 0.42, -0.72, 0.5) : v3(-0.5, x * (a.y < b.y ? 0.62 : -0.62), 0.6)).normalize(); z.quaternion.setFromUnitVectors(Y, d); z.position.copy(p).addScaledVector(d, 13); z.visible = true; });
    const kr = (z, l) => z.position.clone().addScaledVector(Y.clone().applyQuaternion(z.quaternion), l), e1 = kr(zA, 64), e2 = kr(zB, 176), m = e1.clone().lerp(e2, 0.5).add(v3(-60, -40, 70));
    viela.geometry.dispose(); viela.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([e1, e1.clone().add(v3(-10, -20, 26)), m, e2.clone().add(v3(-10, -10, 24)), e2]), 40, 2.4, 10); viela.visible = true; sc.reikia(true);
  }
  function taskas(t, s) {
    const pV = (k) => v3(SKY.x + sk.vietos[k].x, SKY.y + sk.vietos[k].y, 26), c = (x, y, z) => B.clone().add(v3(x, y, z)), vid = (id, i) => { const p = tsk[id]; return p ? p[p.length - 1 - i].clone().add(v3(0, 0, 4)) : null; };
    if (LAIDAI[t]) { if (!s.vieta || s.idetas) return null; const yra = s.jungtys.some((q) => q.includes(t)), p = tsk[t]; return yra ? (t[0] === 't' && s.jungtys.some((q) => q.length === 1 && q[0] === t) ? vid(t, 0) : p[p.length - 3].clone().add(v3(0, 0, 4))) : vid(t, 1); }
    if (t.startsWith('aut')) return pV(t[3]); if (/^v[abc]$/.test(t)) return VT[t[1]].clone().add(v3(0, 0, 8));
    switch (t) {
      case 'zymos': return v3(SKY.x, SKY.y - 24, 12); case 'rele': return pV('rele').add(v3(-7, 0, 0)); case 'releT': return pV('rele').add(v3(9.5, -14, 0)); case 'uzr': return pV(s.uzraktas || 'B').add(v3(0, -48, 20)); case 'veikia': return LIZ.clone().add(v3(0, 0, 8));
      case 'dezute': return c(s.kab ? 60 : 0, s.kab ? 34 : 0, s.kab ? 50 : 4); case 'gL': case 'gN': case 'gPE': return vid(t, Object.values(s.liz).includes('p' + t.slice(1)) ? 3 : 0);
      case 'lL': case 'lN': case 'lPE': return portas(t.slice(1)).add(v3(0, -7, 8)); case 'varztai': return portas('PE').add(v3(0, -26, 8)); case 'patL': return portas('PE').addScaledVector(aukstyn, 26).add(v3(0, 0, 8)); case 'tilt': return portas('N').lerp(portas('PE'), 0.5).add(v3(0, 13, 12));
      case 'mech': return s.idetas ? c(0, 0, 10) : c(0, -160, 82); case 'priekis': return c(0, 0, 10); case 'remN': return c(36, -36, 12); default: return null;
    }
  }
  const mini = { uzraktas: () => D.uzraktas('lizdai'), indikatorius: D.indikatorius, rulete: () => grupe(tinkl(deze(70, 66, 34, 12), M.geltona), tinkl(cil(20, 1, 40), M.juodasPl, { z: 17.4, rx: T2 }), tinkl(deze(90, 0.8, 19, 0.3), M.geltona, { x: 72, y: -28 }), tinkl(deze(2, 14, 20, 0.6), M.plienas, { x: 117, y: -31 })),
    peilis: () => padek(grupe(D.apvalkaloPeilis()), 0, 0, 0, 0, 0, -0.7), zniples: D.izoliacijosZnyples, atsuktuvas: () => padek(D.atsuktuvas(), 0, 0, 0, 0, 0, -0.7), gulsciukas, elektrikas: D.salmas, kabelis: D.kabelioRite,
    gnybtas: () => grupe(padek(D.gnybtas(3), 0, 0, 0, -0.3), padek(D.gnybtas(2), 21, -6, 6, -0.3)), laidelis: () => { const q = new D.Gysla('1', { r: 2, rv: 1.1 }); q.dek([v3(-24, 0, 0), v3(-10, 12, 0), v3(10, 12, 0), v3(24, 0, 0)], 7); return q.g; }, lizdas: () => padek(grupe(D.lizdoMechanizmas()), 0, 0, 0, 0, Math.PI - 0.5), remelis: D.lizdoRemelis };
  return {
    saknis: g, atnaujink, efektas, isvalyk() { isvalyk(); sc.reikia(true); }, taskas, miniatiura: (id) => mini[id]?.(),
    rodymas: { saule: [-900, 2300, 2800], taikinys: [200, 900, 0], aprep: 2300, max: 14000, papildoma: 1.05 },
    rentgenas: { pav: 'Sienoje ir draudžiama', f: (v) => { rent = v; kab.visible = v; siena.material.transparent = v; siena.material.opacity = v ? 0.35 : 1; siena.material.needsUpdate = true; sc.reikia(true); void rent; } },
    zonos: {
      visas: { is: [500, 1250, 5400], i: [410, 1000, 0], plotis: 4560, aukstis: 2350 },
      skydelis: { is: [SKY.x + 60, SKY.y + 50, 420], i: [SKY.x + 14, SKY.y - 52, 0], plotis: 240, aukstis: 200 },
      veikia: { is: [LIZ.x + 70, LIZ.y + 60, 460], i: [LIZ.x, LIZ.y, 0], plotis: 220, aukstis: 170 },
      dezute: { is: [B.x + 30, B.y + 90, 560], i: [B.x, B.y + 6, 20], plotis: 270, aukstis: 225 },
      lizdas: { is: [B.x + 30, B.y + 60, 560], i: [B.x, B.y - 62, 20], plotis: 250, aukstis: 250 },
    },
  };
}
