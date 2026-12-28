// three.js scena: šviesa, kamera, judesiai. Piešiama tik tada, kai kas nors pasikeičia.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { sukurtiMedziagas, M } from './medziagos.js';

// Studijos aplinka atspindžiams: šviesūs skydai ir kelios tamsios juostos, kad chromas atrodytų kaip chromas
function studija() {
  const s = new THREE.Scene(), d = (w, h, dd, sp, x, y, z, k = 1) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, dd), new THREE.MeshBasicMaterial({ color: new THREE.Color(sp).multiplyScalar(k) })); m.position.set(x, y, z); s.add(m); };
  const kamb = new THREE.Mesh(new THREE.BoxGeometry(20, 12, 20), new THREE.MeshBasicMaterial({ color: '#b9b8b4', side: THREE.BackSide })); s.add(kamb);
  d(20, 0.1, 20, '#8f897f', 0, -5.9, 0); d(20, 3, 0.1, '#6d6c69', 0, -4, 9.9); d(0.1, 4, 20, '#7b7a77', 9.9, -3.6, 0);
  d(9, 0.2, 6, '#ffffff', -1, 5.8, 2, 7); d(3, 6.5, 0.2, '#ffffff', -7, 1, 7.5, 6); d(0.2, 7, 2.6, '#ffffff', 9.8, 1.5, -2, 5); d(5, 2.4, 0.2, '#fff4e4', 4.5, 3, 9.7, 4);
  d(0.5, 9, 0.3, '#2b2b2c', -4.9, 0, 9.4); d(0.4, 9, 0.6, '#262627', 9.6, 0, 0.2); d(1.2, 9, 0.3, '#3a3a3b', 1, -1, 9.8); d(0.3, 8, 3, '#4b4b4c', -9.8, -1, 0);
  return s;
}
const lengvai = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

export class Scena {
  constructor(drobe, { ramu = false } = {}) {
    this.drobe = drobe; this.ramu = ramu;
    const r = (this.r = new THREE.WebGLRenderer({ canvas: drobe, antialias: true, powerPreference: 'high-performance' }));
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = 0.94;
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.shadowMap.autoUpdate = false;
    this.scena = new THREE.Scene();
    this.scena.background = new THREE.Color('#e9e7e2');
    const pm = new THREE.PMREMGenerator(r);
    this.scena.environment = pm.fromScene(studija(), 0.012).texture;
    this.scena.environmentIntensity = 0.6; pm.dispose();
    this.kamera = new THREE.PerspectiveCamera(34, 1, 8, 14000);
    const s = (this.saule = new THREE.DirectionalLight('#fff6ea', 1.9));
    s.castShadow = true; s.shadow.mapSize.set(2048, 2048); s.shadow.radius = 5; s.shadow.normalBias = 1.2; s.shadow.bias = -0.0004;
    this.scena.add(s, s.target);
    this.sviesa = new THREE.HemisphereLight('#ffffff', '#cfc9bd', 0.4); this.scena.add(this.sviesa);
    const pap = (this.papild = new THREE.DirectionalLight('#eef3f6', 0.45)); pap.position.set(-1500, -900, 900); this.scena.add(pap);
    if (!M.chromas) sukurtiMedziagas();
    this.saknis = null;
    const o = (this.valdymas = new OrbitControls(this.kamera, drobe));
    o.enableDamping = !ramu; o.dampingFactor = 0.12; o.enablePan = true; o.panSpeed = 0.7; o.rotateSpeed = 0.75; o.zoomSpeed = 0.9;
    o.addEventListener('change', () => this.reikia());
    o.addEventListener('start', () => { this.kamJud = null; });
    this.judesiai = new Set(); this.klausytojai = new Set(); this.nuolatiniai = new Set();
    this.uzsakyta = false; this.kadrai = 0;
    this._ro = new ResizeObserver(() => this.dydis()); this._ro.observe(drobe.parentElement);
    this.dydis();
  }
  dydis() {
    const p = this.drobe.parentElement, w = Math.max(1, p.clientWidth), h = Math.max(1, p.clientHeight);
    this.r.setSize(w, h, false); this.kamera.aspect = w / h;
    this.plotis = w; this.aukstis = h; this.poslink(this._posl || 0, this._mast);
    if (this.zona && !this.kamJud) this.iZona(this.zona, 0);
    this.reikia(true);
  }
  // Rodoma pamokos šaknis; šviesa nustatoma pagal pamoką
  rodyk(saknis, { saule = [700, 2200, 1900], taikinys = [0, 700, 200], aprep = 900, papildoma = 0.45, min = 90, max = 6000 } = {}) {
    if (this.saknis) this.scena.remove(this.saknis);
    this.saknis = saknis; if (saknis) this.scena.add(saknis);
    this.saule.position.set(...saule); this.saule.target.position.set(...taikinys);
    const c = this.saule.shadow.camera; c.left = c.bottom = -aprep; c.right = c.top = aprep; c.near = 100; c.far = 6000; c.updateProjectionMatrix();
    this.papild.intensity = papildoma; this.valdymas.minDistance = min; this.valdymas.maxDistance = max;
    this.reikia(true);
  }
  reikia(sesel = false) {
    if (sesel) this.r.shadowMap.needsUpdate = true;
    if (!this.uzsakyta) { this.uzsakyta = true; requestAnimationFrame((t) => this.kadras(t)); }
  }
  kadras(t) {
    this.uzsakyta = false; this.kadrai++;
    const dt = Math.min(0.05, (t - (this.pask || t)) / 1000); this.pask = t;
    let gyva = false, baigta = false;
    for (const j of [...this.judesiai]) {
      j.t0 ??= t; const k = j.ms ? Math.min(1, (t - j.t0) / j.ms) : 1;
      j.f(j.ease ? lengvai(k) : k); if (j.sesel !== false) this.r.shadowMap.needsUpdate = true;
      if (k >= 1) { this.judesiai.delete(j); j.ok(); } else gyva = true;
    }
    if (this.kamJud) {
      const j = this.kamJud; j.t0 ??= t; const k = j.ms ? Math.min(1, (t - j.t0) / j.ms) : 1, e = lengvai(k);
      this.valdymas.target.lerpVectors(j.t1, j.t2, e); this.kamera.position.lerpVectors(j.p1, j.p2, e);
      if (k >= 1) { this.kamJud = null; baigta = true; j.ok?.(); } else gyva = true;
    }
    for (const f of this.nuolatiniai) { f(dt, t / 1000); gyva = true; }
    this.valdymas.maxPolarAngle = this.kamJud ? Math.PI : this.zemiausiai();
    if (this.valdymas.update()) gyva = true;
    if (baigta) this.poJudesio?.();
    this.r.render(this.scena, this.kamera);
    for (const f of this.klausytojai) f();
    if (gyva) this.reikia();
  }
  // Judesys nuo 0 iki 1; f(k) kviečiama kas kadrą
  judink(ms, f, { ease = true, sesel = true } = {}) {
    if (this.ramu) ms = 0;
    return new Promise((ok) => { this.judesiai.add({ ms, f, ease, ok, sesel }); this.reikia(); });
  }
  iZona(z, ms = 900) {
    this.zona = z;
    const t2 = new THREE.Vector3(...z.i), p2 = new THREE.Vector3(...z.is);
    // siaurame ekrane atsitraukiama tiek, kad tilptų reikiamas plotis
    const reikPl = z.plotis || 0, reikAuk = ((z.aukstis || 0) * this.aukstis) / Math.max(120, this.aukstis - (this.krastas || 0)), k = Math.tan((this.kamera.fov * Math.PI) / 360);
    let d = p2.distanceTo(t2);
    if (reikPl) d = Math.max(reikPl / (2 * k * this.kamera.aspect), reikAuk / (2 * k));
    p2.sub(t2).setLength(d).add(t2);
    if (this.ramu || !ms) { this.kamJud = null; this.valdymas.target.copy(t2); this.kamera.position.copy(p2); this.valdymas.update(); this.reikia(); this.poJudesio?.(); return Promise.resolve(); }
    return new Promise((ok) => { this.kamJud = { ms, ok, p1: this.kamera.position.clone(), p2, t1: this.valdymas.target.clone(), t2 }; this.reikia(); });
  }
  // Vaizdas pakeliamas (px > 0) ar nuleidžiamas ir m kartų atitolinamas, kad langeliai neuždengtų darbo vietos
  poslink(px, m = 1) { this._posl = px; this._mast = m; const w = this.plotis, h = this.aukstis; if (px || m !== 1) this.kamera.setViewOffset(w, h, (w - m * w) / 2, (h - m * h) / 2 + m * px, m * w, m * h); else this.kamera.clearViewOffset(); this.kamera.updateProjectionMatrix(); this.reikia(); }
  // Didžiausias posvyris, kad kamera nenulįstų po grindimis (y = 0), nebent pats pamokos vaizdas žiūri iš apačios
  zemiausiai() { const t = this.valdymas.target, d = this.kamera.position.distanceTo(t) || 1, riba = Math.min(40, this.zona?.is[1] ?? 40); return Math.acos(Math.max(-0.999, Math.min(0.999, (riba - t.y) / d))); }
  pasuk(a, b) { const o = this.kamera.position.clone().sub(this.valdymas.target), s = new THREE.Spherical().setFromVector3(o); s.theta += a; s.phi = Math.min(this.zemiausiai(), Math.max(0.05, s.phi + b)); this.kamJud = null; this.kamera.position.setFromSpherical(s).add(this.valdymas.target); this.reikia(); }
  artink(k) { const o = this.kamera.position.clone().sub(this.valdymas.target); o.setLength(Math.min(this.valdymas.maxDistance, Math.max(this.valdymas.minDistance, o.length() * k))); this.kamJud = null; this.kamera.position.copy(this.valdymas.target).add(o); this.reikia(); }
  ekrane(p, out = {}) {
    const v = (this._v ||= new THREE.Vector3()); v.copy(p).project(this.kamera);
    out.x = (v.x * 0.5 + 0.5) * this.plotis; out.y = (-v.y * 0.5 + 0.5) * this.aukstis; out.prieky = v.z < 1; out.matosi = out.prieky && Math.abs(v.x) < 1.02 && Math.abs(v.y) < 1.02;
    return out;
  }
  // Daikto paveikslėlis juostai – iš tikro 3D modelio
  miniatiura(o, px = 160, { ax = 0.5, ay = 0.45, mast = 1 } = {}) {
    const sc = (this._mSc ||= (() => { const s = new THREE.Scene(); s.environment = this.scena.environment; s.environmentIntensity = 0.9; const l = new THREE.DirectionalLight('#fff', 1.8); l.position.set(0.6, 1.4, 1); s.add(l); return s; })());
    const tl = (this._mT ||= new THREE.WebGLRenderTarget(px, px, { samples: 4, colorSpace: THREE.SRGBColorSpace }));
    sc.add(o); o.updateMatrixWorld(true);
    const b = new THREE.Box3().setFromObject(o), c = b.getCenter(new THREE.Vector3()), R = b.getBoundingSphere(new THREE.Sphere()).radius;
    const k = new THREE.OrthographicCamera(-R, R, R, -R, 0.1, R * 20), z = (R * 0.92) / mast; k.left = k.bottom = -z; k.right = k.top = z; k.updateProjectionMatrix();
    k.position.set(Math.sin(ax) * Math.cos(ay), Math.sin(ay), Math.cos(ax) * Math.cos(ay)).multiplyScalar(R * 6).add(c); k.lookAt(c);
    const r = this.r, sen = r.toneMapping; r.setRenderTarget(tl); r.setClearColor(0, 0); r.clear(); r.render(sc, k);
    const d = new Uint8Array(px * px * 4); r.readRenderTargetPixels(tl, 0, 0, px, px, d); r.setRenderTarget(null); r.toneMapping = sen;
    sc.remove(o);
    const cv = document.createElement('canvas'); cv.width = cv.height = px; const x = cv.getContext('2d'), im = x.createImageData(px, px);
    const g = (v) => { v /= 255; return 255 * (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055); };
    for (let j = 0; j < px; j++) for (let i = 0; i < px; i++) {
      const a = ((px - 1 - j) * px + i) * 4, q = (j * px + i) * 4, al = d[a + 3] / 255 || 1;
      for (let n = 0; n < 3; n++) im.data[q + n] = g(Math.min(255, d[a + n] / al)); im.data[q + 3] = d[a + 3];
    }
    x.putImageData(im, 0, 0); this.reikia(true);
    return cv.toDataURL('image/png');
  }
}
