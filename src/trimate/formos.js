// Procedūrinės formos. Pasaulio vienetas – milimetras.
import * as THREE from 'three';
import { mergeGeometries, mergeVertices, toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
const TAU = Math.PI * 2;

// Jei tūris neigiamas, trikampiai apversti – normalės turi žiūrėti į išorę.
function laukan(g) {
  const p = g.attributes.position.array, ix = g.index?.array; const n = ix ? ix.length : p.length / 3;
  const c = [0, 0, 0]; for (let i = 0; i < p.length; i++) c[i % 3] += p[i] / (p.length / 3);
  let V = 0; const a = (i, k) => p[(ix ? ix[i] : i) * 3 + k] - c[k];
  for (let i = 0; i < n; i += 3) V += a(i, 0) * (a(i + 1, 1) * a(i + 2, 2) - a(i + 1, 2) * a(i + 2, 1)) - a(i, 1) * (a(i + 1, 0) * a(i + 2, 2) - a(i + 1, 2) * a(i + 2, 0)) + a(i, 2) * (a(i + 1, 0) * a(i + 2, 1) - a(i + 1, 1) * a(i + 2, 0));
  if (V >= 0) return g;
  if (!ix) { g = mergeVertices(g); }
  const q = g.index.array; for (let i = 0; i < q.length; i += 3) [q[i + 1], q[i + 2]] = [q[i + 2], q[i + 1]];
  if (g.attributes.normal) g.deleteAttribute('normal');
  g.computeVertexNormals();
  return g;
}

// Žiedų pynimas: ziedai[i](t) → [x, y, z], t ∈ [0, 1). Siūlė uždara, normalės glotnios iki lūžio kampo.
export function loftas(ziedai, { seg = 64, luzis = 35, uzdaras = false } = {}) {
  const pos = [], idx = [], uv = [];
  const n = ziedai.length;
  for (let i = 0; i < n; i++) for (let j = 0; j < seg; j++) {
    const p = ziedai[i](j / seg);
    pos.push(p[0], p[1], p[2]); uv.push(j / seg, i / (n - 1));
  }
  const kiek = uzdaras ? n : n - 1;
  for (let i = 0; i < kiek; i++) for (let j = 0; j < seg; j++) {
    const a = i * seg + j, b = i * seg + ((j + 1) % seg), c = ((i + 1) % n) * seg + j, d = ((i + 1) % n) * seg + ((j + 1) % seg);
    idx.push(a, c, b, b, c, d);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); laukan(g);
  return luzis >= 180 ? (g.computeVertexNormals(), g) : toCreasedNormals(g, (luzis * Math.PI) / 180);
}
export const superelipse = (a, b, n, cx, y, cz) => (t) => {
  const k = t * TAU, c = Math.cos(k), s = Math.sin(k), p = 2 / n;
  return [cx + a * Math.sign(c) * Math.abs(c) ** p, y, cz - b * Math.sign(s) * Math.abs(s) ** p];
};
// Tankesni žiedai per Catmull–Rom, kad dubuo būtų glotnus. eil: [[a,b,n,y,cz], …]
export function glodinti(eil, k = 5) {
  const out = [];
  for (let i = 0; i < eil.length - 1; i++) {
    const p0 = eil[Math.max(0, i - 1)], p1 = eil[i], p2 = eil[i + 1], p3 = eil[Math.min(eil.length - 1, i + 2)];
    for (let j = 0; j < k; j++) {
      const t = j / k, t2 = t * t, t3 = t2 * t;
      out.push(p1.map((_, m) => 0.5 * (2 * p1[m] + (p2[m] - p0[m]) * t + (2 * p0[m] - 5 * p1[m] + 4 * p2[m] - p3[m]) * t2 + (3 * p1[m] - p0[m] - 3 * p2[m] + p3[m]) * t3)));
    }
  }
  out.push(eil[eil.length - 1]);
  return out;
}

// Sukinys: taškai [r, y] nuo apačios iki viršaus išorėje. Kampai lieka aštrūs, lankai glotnūs.
export function sukinys(taskai, seg = 64, luzis = 30) {
  const g = new THREE.LatheGeometry(taskai.map(([r, y]) => new THREE.Vector2(Math.max(r, 0.0001), y)), seg);
  return toCreasedNormals(laukan(g), (luzis * Math.PI) / 180);
}
// Sukinio profilis su užapvalintais kampais: [r, y, spindulys?]
export function profilis(t, zingsniu = 4) {
  const out = [];
  t.forEach((p, i) => {
    const R = p[2] || 0;
    if (!R || i === 0 || i === t.length - 1) return out.push([p[0], p[1]]);
    const a = t[i - 1], b = t[i + 1];
    const u = [a[0] - p[0], a[1] - p[1]], w = [b[0] - p[0], b[1] - p[1]];
    const lu = Math.hypot(...u), lw = Math.hypot(...w), r = Math.min(R, lu / 2, lw / 2);
    const s = [p[0] + (u[0] / lu) * r, p[1] + (u[1] / lu) * r], e = [p[0] + (w[0] / lw) * r, p[1] + (w[1] / lw) * r];
    for (let k = 0; k <= zingsniu; k++) {
      const q = k / zingsniu;
      out.push([(1 - q) ** 2 * s[0] + 2 * q * (1 - q) * p[0] + q * q * e[0], (1 - q) ** 2 * s[1] + 2 * q * (1 - q) * p[1] + q * q * e[1]]);
    }
  });
  return out;
}
export const lenktas = (t, seg = 64, luzis = 30) => sukinys(profilis(t), seg, luzis);

// Sriegis: tikras sraigtinis pjūklo profilis (ašis Y).
export function sriegis(r, ilgis, zingsnis = 1.8, gylis = 0.9, seg = 48) {
  const eil = Math.max(4, Math.round((ilgis / zingsnis) * 6)), z = [];
  const pj = (f) => { f -= Math.floor(f); return f < 0.5 ? f * 2 : 2 - f * 2; };
  z.push((t) => [0.7 * r * Math.cos(t * TAU), 0, -0.7 * r * Math.sin(t * TAU)]);
  for (let i = 0; i <= eil; i++) {
    const y = (i / eil) * ilgis, galas = Math.min(1, Math.min(i, eil - i) / 4);
    z.push((t) => { const R = r - gylis + gylis * galas * pj(y / zingsnis - t); return [R * Math.cos(t * TAU), y, -R * Math.sin(t * TAU)]; });
  }
  z.push((t) => [0.7 * r * Math.cos(t * TAU), ilgis, -0.7 * r * Math.sin(t * TAU)]);
  return loftas(z, { seg, luzis: 80 });
}

// Šešiakampė veržlė su nuožulnomis ir skyle. s – raktas (atstumas tarp plokštumų).
export function verzleSesiakampe(s, h, skyle, dangtis = false) {
  const ap = s / 2, kampas = ap / Math.cos(Math.PI / 6);
  const hex = (t) => { const k = ((t * TAU) % (Math.PI / 3)) - Math.PI / 6; return ap / Math.cos(k); };
  const z = (y, R, sk = 0) => (t) => { const r = sk || Math.min(hex(t), R); return [r * Math.cos(t * TAU), y, -r * Math.sin(t * TAU)]; };
  const ch = kampas - ap, eil = [];
  const pr = dangtis ? 0.01 : skyle;
  eil.push(z(0, 0, pr), z(0, ap * 0.97), z(ch * 0.35, ap + ch * 0.55), z(ch * 0.7, kampas), z(h - ch * 0.7, kampas), z(h - ch * 0.35, ap + ch * 0.55), z(h, ap * 0.97), z(h, 0, pr));
  if (!dangtis) eil.push(z(0, 0, pr));
  return loftas(eil, { seg: 72, luzis: 22 });
}
// Rantyta rankinė veržlė (plastikinė, sifono).
export function verzleRantyta(r, h, skyle, dantu = 24, gylis = 1.6) {
  const d = (t) => { const f = Math.cos(t * TAU * dantu); return gylis * Math.max(-0.35, Math.min(0.35, f)) / 0.7; };
  const z = (y, R, k = 1) => (t) => { const q = R + k * d(t); return [q * Math.cos(t * TAU), y, -q * Math.sin(t * TAU)]; };
  return loftas([z(0, skyle, 0), z(0, r - 3, 0), z(1.5, r - 1, 0.5), z(3, r), z(h - 5, r), z(h - 2.5, r - 2, 0.4), z(h, r - 5, 0), z(h, skyle, 0), z(0, skyle, 0)], { seg: dantu * 8, luzis: 30 });
}

// Dėžė su užapvalintomis briaunomis
export function deze(w, h, d, r = 1, seg = 3) {
  r = Math.min(r, w / 2 - 0.01, h / 2 - 0.01, d / 2 - 0.01);
  const s = new THREE.Shape(), a = w / 2 - r, b = h / 2 - r;
  s.absarc(a, b, r, 0, Math.PI / 2); s.absarc(-a, b, r, Math.PI / 2, Math.PI); s.absarc(-a, -b, r, Math.PI, 1.5 * Math.PI); s.absarc(a, -b, r, 1.5 * Math.PI, TAU);
  const s2 = new THREE.Shape(s.getPoints(seg * 2).map((p) => p.multiplyScalar(1)));
  const rr = Math.min(r, d / 2) * 0.9;
  const g = new THREE.ExtrudeGeometry(s2, { depth: d - 2 * rr, bevelEnabled: true, bevelThickness: rr, bevelSize: rr * 0.98, bevelOffset: -rr * 0.98, bevelSegments: seg, curveSegments: seg * 2 });
  g.translate(0, 0, -(d - 2 * rr) / 2);
  return toCreasedNormals(g, 0.45);
}
// Plokštė pagal kontūrą su skylėmis; skyles: [{x,y,r}] arba [{x,y,w,h}]
export function plokste(w, h, d, r, skyles = [], fazka = 0.6) {
  const s = new THREE.Shape(), a = w / 2 - r, b = h / 2 - r;
  s.absarc(a, b, r, 0, Math.PI / 2); s.absarc(-a, b, r, Math.PI / 2, Math.PI); s.absarc(-a, -b, r, Math.PI, 1.5 * Math.PI); s.absarc(a, -b, r, 1.5 * Math.PI, TAU);
  for (const q of skyles) {
    const p = new THREE.Path();
    if (q.r) p.absarc(q.x, q.y, q.r, 0, TAU, true);
    else { p.moveTo(q.x - q.w / 2, q.y - q.h / 2); p.lineTo(q.x - q.w / 2, q.y + q.h / 2); p.lineTo(q.x + q.w / 2, q.y + q.h / 2); p.lineTo(q.x + q.w / 2, q.y - q.h / 2); p.closePath(); }
    s.holes.push(p);
  }
  const f = Math.min(fazka, d / 2.2);
  const g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * f, bevelEnabled: f > 0, bevelThickness: f, bevelSize: f, bevelOffset: -f, bevelSegments: 3, curveSegments: 24 });
  g.translate(0, 0, f);
  return toCreasedNormals(g, 0.35);
}
export function vamzdis(taskai, r, { seg = 60, rad = 14, uzdari = true, tensija = 0.5 } = {}) {
  const kr = taskai.isCurve ? taskai : new THREE.CatmullRomCurve3(taskai, false, 'centripetal', tensija);
  const g = new THREE.TubeGeometry(kr, seg, r, rad, false);
  return g;
}
export const cil = (r, h, seg = 32, r2 = r) => new THREE.CylinderGeometry(r2, r, h, seg);
export const tinkl = (g, m, { x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, seselis = true, vardas } = {}) => {
  const o = new THREE.Mesh(g, m);
  o.position.set(x, y, z); o.rotation.set(rx, ry, rz);
  o.castShadow = seselis; o.receiveShadow = true;
  if (vardas) o.name = vardas;
  return o;
};
export const grupe = (...v) => { const g = new THREE.Group(); v.filter(Boolean).forEach((o) => g.add(o)); return g; };
export const padek = (o, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { o.position.set(x, y, z); o.rotation.set(rx, ry, rz); return o; };
export { mergeGeometries, mergeVertices, THREE };
