// L1 vaizdas: stendo siena su anga, langas ant ožių ir angoje, siūlė iš kambario ir iš lauko. Būsena → 3D.
import { THREE, v3, grupe, padek, tinkl, cil, deze } from '../../trimate/formos.js';
import { M, std, fiz, drobe, tekst, dazai, plyteles, etikete } from '../../trimate/medziagos.js';
import * as G from '../../trimate/detales/langai.js';
import { ozys, apsaugos, irankiai as I } from '../../trimate/detales/grindys.js';
import { gulsciukas } from '../../trimate/detales/santechnika.js';
import { lapas } from '../../trimate/detales/lapai.js';
import { Detale, Reiksme, Lasai } from '../../trimate/judesys.js';
import { SK, langas, sraigtai, lygu } from './logika.js';

const T2 = Math.PI / 2, AW = Math.min(...SK.W), AH = Math.min(...SK.H), Y0 = 850, WX = 1900, WH = 2650, S = 320, ZR = -140, DZ = G.PR.gylis / 2, LAU = -260; // anga, siena, rėmo plokštuma, lauko žemė
const OZ = { x: 2480, z: 1050, h: 520 }, LP = { x: 1230, y: 1500 }, TX = '#22282b', PASV = 8; // pasvirimas rodomas ryškiau
export function kurti(sc) {
  const g = new THREE.Group();
  g.add(tinkl(new THREE.PlaneGeometry(9000, 5200), plyteles(9000, 5200, 600, 600, { spalva: '#b3aea4', siule: '#98938a', blizgus: 0.5 }), { x: 900, z: 2600, rx: -T2, seselis: false }), tinkl(new THREE.PlaneGeometry(14000, 6000), std({ color: '#6d7a55', roughness: 1 }), { y: LAU, z: -S - 3000, rx: -T2, seselis: false }));
  g.add(tinkl(new THREE.PlaneGeometry(16000, 9000), new THREE.MeshBasicMaterial({ map: tekst(drobe(16, 256, (x) => { const q = x.createLinearGradient(0, 0, 0, 256); q.addColorStop(0, '#b9d3e4'); q.addColorStop(0.62, '#e3edf0'); q.addColorStop(0.7, '#b9c6a6'); q.addColorStop(1, '#93a27c'); x.fillStyle = q; x.fillRect(0, 0, 16, 256); })) }), { y: 2200, z: -S - 5900, seselis: false }));
  // siena su anga: vidus dažytas, išorė tinkuota, angokraštis – mūras
  const vid = dazai('#e6e1d5', 8, 6), isor = dazai('#c9bda6', 14, 9), mur = std({ color: '#b7a892', roughness: 0.95 }), skaidr = (m) => { const q = m.clone(); q.transparent = true; q.opacity = 0.16; q.depthWrite = false; return q; };
  const siena = new THREE.Group(), sf = new THREE.Shape([[-WX, LAU], [WX, LAU], [WX, WH], [-WX, WH]].map(([x, y]) => new THREE.Vector2(x, y))); sf.holes.push(new THREE.Path([[-AW / 2, Y0], [-AW / 2, Y0 + AH], [AW / 2, Y0 + AH], [AW / 2, Y0]].map(([x, y]) => new THREE.Vector2(x, y))));
  const sg = new THREE.ShapeGeometry(sf), uv = sg.attributes.uv; for (let q = 0; q < uv.count; q++) uv.setXY(q, uv.getX(q) / (2 * WX), uv.getY(q) / WH);
  const dal = [[tinkl(sg, vid), vid], [tinkl(sg, isor, { z: -S, ry: Math.PI }), isor]]; // anga simetriška, todėl ta pati forma tinka ir iš lauko
  for (const [w, x, y, rx, ry, rz] of [[AH, -AW / 2, Y0 + AH / 2, 0, T2, 0], [AH, AW / 2, Y0 + AH / 2, 0, -T2, 0], [WH - LAU, -WX, (WH + LAU) / 2, 0, -T2, 0], [WH - LAU, WX, (WH + LAU) / 2, 0, T2, 0]]) dal.push([tinkl(new THREE.PlaneGeometry(S, w), mur, { x, y, z: -S / 2, rx, ry, rz }), mur]); for (const [w, y, rx] of [[AW, Y0, -T2], [AW, Y0 + AH, T2], [2 * WX, WH, -T2]]) dal.push([tinkl(new THREE.PlaneGeometry(w, S), mur, { y, z: -S / 2, rx }), mur]); siena.add(...dal.map(([o]) => o)); g.add(siena);
  const saL = new THREE.DirectionalLight('#fff6e6', 1.7); saL.position.set(-1500, 2600, -4200); saL.target.position.set(0, 800, 0); g.add(saL, saL.target); // fasado šviesa: kambario pusės nepasiekia
  // byrantis kampas ir dulkės
  let k = 5; const a = () => ((k = (k * 16807) % 2147483647) / 2147483647);
  const byra = new THREE.Group(); for (let i = 0; i < 26; i++) byra.add(tinkl(new THREE.IcosahedronGeometry(6 + a() * 15, 0), i % 3 ? mur : std({ color: '#8e5a42', roughness: 1 }), { x: -AW / 2 + 8 + a() * 120 * (i % 2), y: Y0 + 6 + (i % 2 ? a() * 8 : a() * 190), z: -20 - a() * 270, rx: a() * 3, ry: a() * 3 })); byra.add(tinkl(new THREE.BoxGeometry(3, 210, 250), std({ color: '#7c4d39', roughness: 1 }), { x: -AW / 2 + 1, y: Y0 + 106, z: -S / 2 }));
  const lopas = tinkl(new THREE.BoxGeometry(2.4, 216, 256), std({ color: '#cfc9bd', roughness: 0.9 }), { x: -AW / 2 + 1, y: Y0 + 108, z: -S / 2, seselis: false });
  const dulk = new THREE.Group(); for (let i = 0; i < 60; i++) dulk.add(tinkl(new THREE.IcosahedronGeometry(2.5 + a() * 5, 0), std({ color: i % 2 ? '#d9d1c2' : '#a3947e', roughness: 1 }), { x: (a() - 0.5) * (AW - 40), y: Y0 + 2, z: -12 - a() * (S - 24) })); dulk.add(tinkl(new THREE.PlaneGeometry(AW - 4, S - 4), fiz({ color: '#d8cfbe', roughness: 1, transparent: true, opacity: 0.6, depthWrite: false }), { y: Y0 + 1, z: -S / 2, rx: -T2, seselis: false })); g.add(byra, lopas, dulk);
  // lapai ant sienos
  const sut = padek(lapas(210, 270), LP.x - 170, LP.y + 60, 2), uzs = padek(lapas(250, 300), LP.x + 110, LP.y + 44, 2), kal = padek(lapas(170, 200), LP.x + 370, LP.y + 90, 2), laik = padek(grupe(tinkl(cil(88, 22, 64), M.juodasPl, { rx: T2 }), padek(etikete(160, 160, (x) => { x.fillStyle = '#fbfaf5'; x.beginPath(); x.arc(80, 80, 80, 0, 7); x.fill(); x.strokeStyle = TX; for (let i = 0; i < 12; i++) { const q = (i * Math.PI) / 6; x.lineWidth = i % 3 ? 2 : 5; x.beginPath(); x.moveTo(80 + 72 * Math.cos(q), 80 + 72 * Math.sin(q)); x.lineTo(80 + 62 * Math.cos(q), 80 + 62 * Math.sin(q)); x.stroke(); } }, { px: 4 }), 0, 0, 11.4)), LP.x + 370, LP.y - 150, 11), rod = [[4.5, 46], [3, 64]].map(([w, L]) => { const o = grupe(tinkl(deze(w, L, 1.6, 0.6), M.juoda, { y: L / 2 - 6, seselis: false })); o.position.z = 13; laik.add(o); return o; }); g.add(sut, uzs, kal, laik);
  const pSut = (s) => (x) => { x.fillStyle = '#2f5f7d'; x.fillRect(0, 0, 202, 40); x.fillStyle = '#fff'; x.font = '700 16px sans-serif'; x.fillText('Bendrijai', 12, 26); x.fillStyle = TX; x.font = '14px sans-serif'; ['Prašau leisti pakeisti', 'langą. Nauja spalva:', 'balta (buvo ruda).'].forEach((q, i) => x.fillText(q, 12, 68 + i * 22)); if (s.leid === 'rastu') { x.save(); x.translate(100, 190); x.rotate(-0.16); x.strokeStyle = '#1f7a45'; x.lineWidth = 4; x.strokeRect(-74, -24, 148, 46); x.fillStyle = '#1f7a45'; x.textAlign = 'center'; x.font = '700 24px sans-serif'; x.fillText('SUTINKAME', 0, 8); x.restore(); } else { x.fillStyle = '#7a7a72'; x.fillText('Atsakymas: –', 12, 190); } };
  const pUzs = (s) => (x) => { x.fillStyle = TX; x.font = '700 17px sans-serif'; x.fillText('Lango užsakymas', 12, 26); x.font = '13px sans-serif'; const e = (p, r, y) => { x.font = '13px sans-serif'; x.fillText(p, 12, y); x.font = '700 14px sans-serif'; x.fillText(r, 92, y, 146); x.fillStyle = '#d9d6cc'; x.fillRect(12, y + 8, 218, 1); x.fillStyle = TX; }; const m = (q) => (!s.matas ? '?' : s.matas === 'viena' ? `${q[0]}` : q.join(' / ')); e('Plotis', m(SK.W), 62); e('Aukštis', m(SK.H), 92); e('Įstrižainės', s.matas === 'trys' ? SK.istr.join(' / ') : '?', 122); e('Tarpas', s.uzs === null ? '?' : `${s.uzs} mm iš visų pusių`, 152); const l = langas(s); x.fillText('Langas:', 12, 200); x.font = '700 24px sans-serif'; x.fillText(l ? `${l.w} × ${l.h} mm` : '?', 12, 232); };
  const pKal = (s) => (x) => { x.fillStyle = '#b8453a'; x.fillRect(0, 0, 162, 42); x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = '700 19px sans-serif'; x.fillText('Kalendorius', 81, 28); x.fillStyle = TX; x.font = '700 38px sans-serif'; x.fillText(s.z.metu ? '1 metai' : '0', 81, 110, 146); x.font = '14px sans-serif'; x.fillText(s.z.metu ? 'po montavimo' : 'metų po montavimo', 81, 146, 150); };
  const dalis = (raktas, statyk, kur = g) => { let sen = null, obj = null; return (s) => { const r = JSON.stringify(raktas(s)); if (r === sen) return obj; sen = r; if (obj) { obj.parent.remove(obj); obj.traverse((o) => { if (!o.isInstancedMesh) o.geometry?.dispose(); }); } obj = statyk(s) || new THREE.Group(); kur.add(obj); return obj; }; };
  let rent = false;
  // rėmas: vienas mazgas, kuris guli ant ožių arba stovi angoje
  g.add(padek(ozys(1000, OZ.h), OZ.x - 380, 0, OZ.z), padek(ozys(1000, OZ.h), OZ.x + 380, 0, OZ.z));
  const Rg = new THREE.Group(), Vs = new THREE.Group(); g.add(Rg); const jV = std({ color: '#eceae4', roughness: 0.55, side: THREE.DoubleSide }), jL = std({ color: '#4b565e', roughness: 0.7, side: THREE.DoubleSide });
  const tarp = (s) => { const l = langas(s); return l ? { ...l, x: (AW - l.w) / 2, y: (AH - l.h) / 2 } : { w: 1266, h: 1366, x: 15, y: 15 }; };
  const rem = dalis((s) => [langas(s), rent], (s) => { if (!s.uzs && s.uzs !== 0) return null; const l = langas(s), o = G.remas(l.w, l.h); if (rent) o.traverse((q) => { if (q.isMesh) q.material = skaidr(q.material); }); return o; }, Rg);
  const juo = dalis((s) => [s.jv, s.jl, s.uzV, s.uzL, langas(s)], (s) => {
    if (s.uzs === null) return null; const o = new THREE.Group(), t = tarp(s);
    for (const [kur, m, uz] of [[s.jv, jV, s.uzV], [s.jl, jL, s.uzL]]) { if (!kur) continue; const z = kur === 'remV' ? 1 : -1, zz = z * (DZ + 1.5);
      if (uz) { const q = padek(G.juostaAplink(t.w - 12, t.h - 12, t.x + 8, m, z, 0), 0, 6, zz), r = padek(G.juostaAplink(t.w + 2 * t.x - 3, t.h + 2 * t.y - 3, 62, m, z, T2), 0, -t.y + 1.5, zz); o.add(q, r); } else o.add(padek(G.juostaAplink(t.w + 1, t.h + 1, 58, m, z, 0.95), 0, 0, zz)); }
    return o;
  }, Rg);
  const plv = dalis((s) => [s.plev, langas(s)], (s) => { if (!s.plev || s.uzs === null) return null; const l = langas(s), m = fiz({ color: '#7fb2dc', roughness: 0.15, transparent: true, opacity: 0.5, clearcoat: 1, depthWrite: false }), o = padek(G.profilioRemas(l.w - 6, l.h - 6, G.PR.r - 20, 1.6, m), 0, 3, DZ + 0.8); o.traverse((q) => { q.castShadow = false; }); return o; }, Rg);
  const sr = dalis((s) => [s.sraig, langas(s)], (s) => { if (!s.sraig) return null; const l = langas(s), o = new THREE.Group(); for (const y of sraigtai(s, l.h)) for (const q of [-1, 1]) o.add(padek(G.sraigtas(), q * (l.w / 2 - G.PR.r + 3), y, 8, 0, q < 0 ? Math.PI : 0)); for (const x of sraigtai(s, l.w)) o.add(padek(G.sraigtas(), x - l.w / 2, l.h - G.PR.r + 3, 8, 0, 0, T2)); return o; }, Rg);
  const varS = dalis((s) => [langas(s), rent], (s) => { if (s.uzs === null) return null; const l = langas(s), v = G.varcia(l.w, l.h); if (rent) v.traverse((q) => { if (q.isMesh) q.material = skaidr(q.material); }); Vs.w = v.w; return v; }, Vs);
  const remD = new Detale(sc, Rg, { nuo: [0, 0, 500] }), varD = new Detale(sc, Vs, { nuo: [0, 120, 500] }); g.add(Vs, tinkl(deze(900, 24, 160, 5), std({ color: '#c9ad84', roughness: 0.9 }), { x: -1270, y: 12, z: 110 }));
  const atid = new Reiksme(sc, (v) => { Vs.children.forEach((o) => { o.rotation.y = -v; }); });
  // siūlės dalys angoje
  const kalD = dalis((s) => [s.kal, langas(s)], (s) => { if (!s.kal) return null; const t = tarp(s); return grupe(...[-1, 0, 1].map((q) => padek(G.kaladele(Math.max(4, t.y), 100), q * (t.w / 2 - 95), Y0 + Math.max(4, t.y) / 2, ZR))); });
  const plD = dalis((s) => [s.pl && s.rem, langas(s)], (s) => { if (!s.pl || !s.rem) return null; const t = tarp(s), o = new THREE.Group(), yy = Y0 + t.y; for (const q of [-1, 1]) for (const y of [260, t.h - 220]) o.add(padek(G.pleistas(t.x), q * (t.w / 2 + t.x / 2), yy + y, ZR + 58, 0, -T2, q * T2)); for (const x of [-t.w / 2 + 260, t.w / 2 - 260]) o.add(padek(G.pleistas(t.y), x, yy + t.h + t.y / 2, ZR + 58, 0, -T2, 0)); return o; });
  const drg = dalis((s) => [s.dreg && !s.put, langas(s)], (s) => { if (!s.dreg || s.put) return null; const m = fiz({ color: '#6f8792', roughness: 0.05, transparent: true, opacity: 0.55, clearcoat: 1, depthWrite: false }), o = new THREE.Group(); for (const q of [-1, 1]) o.add(tinkl(new THREE.PlaneGeometry(150, AH), m, { x: q * (AW / 2 - 1), y: Y0 + AH / 2, z: ZR + 30, ry: -q * T2, seselis: false })); o.add(tinkl(new THREE.PlaneGeometry(AW, 150), m, { y: Y0 + 1.4, z: ZR + 30, rx: -T2, seselis: false })); return o; });
  const put = dalis((s) => [s.put, s.nup, langas(s), s.suire], (s) => { if (!s.put) return null; const t = tarp(s); return padek(G.putos(t.w, t.h, t.x, s.nup ? 62 : 66, s.nup ? 0 : s.put === 'perdaug' ? 27 : 13, s.suire ? '#b9782f' : '#e6cf93'), 0, Y0 + t.y, ZR); });
  const pal = dalis((s) => [s.palL, s.palV, langas(s)], (s) => {
    const o = new THREE.Group(), t = tarp(s); if (s.palV) o.add(padek(I2.palangeV(AW + 90, 40), 0, Y0 + t.y + 8, 22), padek(I2.palangeV(AW - 3, 118), 0, Y0 + t.y + 8, ZR + DZ + 58));
    if (s.palL !== null) o.add(padek(grupe(padek(I2.palangeL(AW + 40), 0, 0, -95)), 0, Y0 + t.y + 14, ZR - DZ - 30, -Math.atan(s.palL / 100))); return o;
  });
  const I2 = G.irankiai;
  const gul = new Detale(sc, (() => { const o = grupe(padek(gulsciukas(), 0, 0, 0, 0, 0, T2)); g.add(o); return o; })(), { nuo: [0, 0, 260] });
  // laukas, laidas sienoje, apsaugos
  const tv = padek(G.tvora(), 0, LAU, -S - 250); g.add(tv);
  const laid = grupe(tinkl(new THREE.BoxGeometry(4, 1700, 1), M.raudona, { x: AW / 2 + 300, y: 1500, z: 1, seselis: false }), padek(etikete(150, 44, (x) => { x.fillStyle = '#c62a22'; x.font = '700 32px sans-serif'; x.fillText('laidas', 6, 32); }, { px: 3 }), AW / 2 + 226, 2270, 1.4)); g.add(laid);
  const ap = apsaugos(), apG = grupe(padek(ap.ak, -160, 62, 0, -0.15, 0.2), padek(ap.re, 20, 6, 10, 0.5), padek(G.pirstines(), 230, 16, 0, -T2, 0, 0.2)), DZz = { x: OZ.x - 1000, y: 300, z: OZ.z + 260 }; g.add(tinkl(deze(620, 26, 280, 5), std({ color: '#b98a50', roughness: 0.8 }), { x: DZz.x, y: DZz.y - 13, z: DZz.z }), tinkl(deze(560, 276, 230, 5), std({ color: '#c69a5e', roughness: 0.8 }), { x: DZz.x, y: 138, z: DZz.z }), padek(apG, DZz.x, DZz.y + 1, DZz.z));
  // pasekmės po metų
  const deme = (w, h, st, p) => { const m = std({ map: tekst(drobe(256, 256, (x) => { let q = 7; const r = () => ((q = (q * 16807) % 2147483647) / 2147483647); for (let i = 0; i < 90; i++) { const X = 30 + r() * 196, Y = 30 + r() * 196, R = 8 + r() * 34, gr = x.createRadialGradient(X, Y, 0, X, Y, R); gr.addColorStop(0, st); gr.addColorStop(1, st.replace(/[\d.]+\)$/, '0)')); x.fillStyle = gr; x.fillRect(X - R, Y - R, 2 * R, 2 * R); } })), transparent: true, depthWrite: false, roughness: 0.9 }); return tinkl(new THREE.PlaneGeometry(w, h), m, { ...p, seselis: false }); };
  const pel = grupe(deme(130, 520, 'rgba(38,48,36,.32)', { x: -AW / 2 + 2, y: Y0 + 300, z: -52, ry: T2 }), deme(130, 520, 'rgba(38,48,36,.32)', { x: AW / 2 - 2, y: Y0 + 300, z: -52, ry: -T2 }), deme(420, 150, 'rgba(38,48,36,.24)', { x: -AW / 2 - 40, y: Y0 + 40, z: 1.5 })), dre = grupe(deme(1300, 560, 'rgba(96,78,48,.2)', { y: Y0 - 270, z: 1.5 }), deme(1300, 620, 'rgba(60,52,40,.24)', { y: Y0 - 330, z: -S - 1.5, ry: Math.PI })); g.add(pel, dre);
  const lasai = new Lasai(sc, g), zybt = new THREE.PointLight('#bfe0ff', 0, 1500); zybt.position.set(AW / 2 + 120, 1500, 160); g.add(zybt);
  let bus = null, sen = null, senP = null, kr = 0;
  const veliau = (f, ms) => { const q = kr; setTimeout(() => { if (q === kr) { f(); sc.reikia(true); } }, ms); };
  function atnaujink(s, { anim = true } = {}) {
    const o = { anim }, t = tarp(s), ks = Math.atan((s.kr / 1000) * (lygu(s) ? 1 : PASV)); bus = s; for (const d of [rem, juo, plv, sr, varS, kalD, plD, drg, put, pal]) d(s);
    dal.forEach(([o2, m]) => { o2.material = rent ? skaidr(m) : m; });
    const yy = Y0 + (s.kal || s.sraig ? t.y : 0) - (s.sraig && !s.kal ? t.y * 0.6 : 0), yra = s.uzs !== null;
    remD.dek(yra, s.rem ? [0, yy, ZR] : [OZ.x, OZ.h + DZ + 4, OZ.z + t.h / 2], s.rem ? [s.rem && !s.sraig ? ks : ks * 0.8, 0, 0] : [-T2, 0, 0], { ...o, ms: 1100 });
    const vx = -t.w / 2 + G.PR.r - 13, vy = G.PR.r - 13; varD.dek(yra, s.varc === 'uzk' ? [vx, yy + vy, ZR + 14] : s.varc === 'ant' ? [OZ.x + vx, OZ.h + DZ + 18, OZ.z + t.h / 2 - vy] : [-1270 - (Vs.w || 1150) / 2, 26, 190], s.varc === 'uzk' ? [ks * 0.8, 0, 0] : s.varc === 'ant' ? [-T2, 0, 0] : [-0.13, 0, 0], { ...o, ms: 1100 });
    gul.dek(s.rem && s.pl && !s.sraig && !!s.z.lyg, [t.w / 2 - 34, yy + t.h / 2, ZR + DZ + 18], [ks, 0, 0], o);
    byra.visible = s.byra; lopas.visible = !s.byra; dulk.visible = s.dulkes; tv.visible = s.zona; laid.visible = s.ieskota && !s.palV; apG.visible = !s.aps; pel.visible = !!s.z.metu && s.palV && !s.uzV; dre.visible = !!s.z.metu && s.palL !== null && s.palL < SK.palMin;
    const p = JSON.stringify([s.leid, s.matas, s.uzs, s.z.metu]); if (p !== senP) { senP = p; sut.veid(pSut(s)); uzs.veid(pUzs(s)); kal.veid(pKal(s)); }
    rod[0].rotation.z = s.kieta ? -2.1 : -0.55; rod[1].rotation.z = s.kieta ? -1 : -0.2;
    if (sen && anim) {
      if ((s.var1 && !sen.var1) || (s.var2 && !sen.var2)) { atid.dek(1, { ms: 900 }); veliau(() => atid.dek(0, { ms: 900 }), 1300); }
      if (s.vand && !sen.vand) { const l = v3(150, Y0 + 4, ZR - 260); lasai.saltinis('pal', l, 45, { r: 3.4, dugnas: LAU, sklaida: 60 }); veliau(() => lasai.saltinis('pal', l, 0), 2200); }
    }
    sen = structuredClone(s); sc.reikia(true);
  }
  function efektas(i) { if (i.efektas === 'smugis') sc.judink(700, (t) => { zybt.intensity = (1 - t) * (Math.sin(t * 60) > 0 ? 9e5 : 2e5); }); sc.reikia(true); }
  function isvalyk() { kr++; sen = null; atid.dek(0, { anim: false }); lasai.valyk(); zybt.intensity = 0; sc.reikia(true); }
  function taskas(t, s) {
    const l = tarp(s || { uzs: null }), y = Y0 + l.y, z = ZR + DZ, ant = (x, h, u = 10) => v3(OZ.x + x, OZ.h + DZ * 2 + u, OZ.z + l.h / 2 - h);
    switch (t) {
      case 'sutik': return v3(LP.x - 170, LP.y + 40, 8); case 'lapas': return v3(LP.x + 110, LP.y + 20, 8); case 'kalend': return v3(LP.x + 370, LP.y + 70, 8); case 'laikr': return v3(LP.x + 370, LP.y - 150, 26);
      case 'apsaug': return v3(DZz.x + 10, DZz.y + 50, DZz.z + 30); case 'vyriai': return ant(-l.w / 2 + 50, 170, 24); case 'nesti': return ant(l.w / 2 - 30, l.h / 2); case 'remV': return ant(0, 22, 4); case 'remL': return ant(-l.w / 2 + 250, 4, -DZ * 2 + 4);
      case 'anga': return v3(-40, Y0 + AH / 2, -60); case 'kampas': return v3(-AW / 2 + 12, Y0 + 90, -40); case 'apacia': return v3(l.w / 2 - 95, Y0 + 8, z + 10); case 'sonai': return v3(AW / 2 - 8, y + 420, z); case 'sonas': return v3(l.w / 2 - 34, y + l.h * 0.62, z + 20); case 'sienaI': return v3(AW / 2 + 130, Y0 + 640, 4);
      case 'taskai': return v3(l.w / 2 - G.PR.r / 2, y + l.h / 2, z + 6); case 'sraigtai': return v3(-l.w / 2 + G.PR.r / 2, y + l.h - 180, z + 6); case 'atsukti': return v3(-l.w / 2 + G.PR.r / 2, y + 180, z + 6); case 'pleist': return v3(AW / 2 - 12, y + 260, z + 40); case 'remas': return v3(0, y + l.h - 30, z + 4); case 'uzkab': return v3(-l.w / 2 + G.PR.r - 6, y + 300, z + 12);
      case 'varcia': return v3(l.w / 2 - 88, y + l.h / 2 - 46, z + 54); case 'furn': return v3(l.w / 2 - 70, y + l.h - 260, z + 10); case 'tarpine': return v3(130, y + l.h - 62, z + 10); case 'plevele': return v3(-190, y + 30, z + 4); case 'palV': return v3(-300, y + (s?.palV ? 22 : -4), s?.palV ? 20 : z + 40);
      case 'siule': return v3(AW / 2 - 7, y + 190, z + 6); case 'isimti': return v3(AW / 2 - 7, y + 40, z + 6); case 'siuleV': return v3(AW / 2 - 6, y + 110, z + 34);
      case 'lauke': return v3(300, LAU + 260, -S - 120); case 'siuleL': return v3(-AW / 2 + 8, y + 330, ZR - DZ - 20); case 'palL': return v3(-250, y + 8, ZR - DZ - 110); case 'pilti': return v3(200, y + 10, ZR - DZ - 90); default: return null;
    }
  }
  const pk = (o, rx = 0, ry = 0, rz = 0) => padek(grupe(o), 0, 0, 0, rx, ry, rz), tams = (o, c) => { o.traverse((m) => { if (m.material) { m.material = m.material.clone(); m.material.color.set(c); m.material.metalness = 0; } }); return o; };
  const mini = {
    rulete: () => pk(I.rulete(), 0, -0.3), piestukas: () => pk(I.piestukas(), 0, 0, -0.7), tvora: I2.tvora, sepetys: () => pk(I2.sepetys(), 0, 0.4, -0.3), gulsciukas: () => pk(gulsciukas(), 0, 0.4, 0.3), ieskiklis: () => pk(I.ieskiklis(), 0, -0.3), graztuvas: () => pk(I2.graztuvas(), 0, 0.4), suktuvas: () => pk(I2.suktuvas(), 0, 0.4), purkstuvas: () => pk(I2.purkstuvas(), 0, 0.3), peilis: () => pk(I2.peilis(), 0, 0.3, 0.5), raktas: () => pk(I2.raktas(), 0, 0.3, 0.3), lapelis: I2.lapelis, vanduo: () => pk(I2.vanduo()),
    misinys: () => pk(I.misinys(['Remontinis', 'mišinys', 'mūrui']), 0, -0.35), juostaV: () => I2.ritinelis('#d9d6ce', '#c62a22'), juostaL: () => I2.ritinelis('#4b565e', '#3f8fd0'), kaladeles: () => pk(I2.kaladeles(), 0.35), pleistai: () => pk(I2.pleistai(), 0.4), putos: () => pk(I2.putos(), 0, 0.3), palangeL: () => pk(I2.palangeL(), 0.5, Math.PI + 0.5), palangeV: () => pk(tams(I2.palangeV(), '#948c7c'), 0.35, 0.5),
  };
  return {
    saknis: g, atnaujink, efektas, isvalyk, taskas, miniatiura: (id) => mini[id]?.(),
    rodymas: { saule: [1500, 3400, 3000], taikinys: [500, 900, 100], aprep: 3000, max: 14000 },
    rentgenas: { pav: 'Kas siūlėje', f: (v) => { rent = v; if (bus) atnaujink(bus, { anim: false }); } },
    zonos: {
      visas: { is: [1150, 2250, 5900], i: [580, 1080, 200], plotis: 5200, aukstis: 2700 },
      lapas: { is: [LP.x + 110, 1560, 1500], i: [LP.x + 100, 1500, 0], plotis: 860, aukstis: 480 },
      ozys: { is: [OZ.x - 700, 2350, 3500], i: [OZ.x - 260, 420, OZ.z], plotis: 2300, aukstis: 1300 },
      anga: { is: [420, 1900, 3000], i: [0, Y0 + 660, -100], plotis: 1750, aukstis: 1680 },
      siule: { is: [140, 1330, 640], i: [AW / 2 - 60, Y0 + 130, ZR + 40], plotis: 480, aukstis: 400 },
      lauk: { is: [-1500, 1900, -4300], i: [0, 1080, -400], plotis: 2900, aukstis: 2700 },
    },
  };
}
