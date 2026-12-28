// Būsena → vaizdas: kiekviena detalė žino savo vietą; pasikeitus – nuslenka į ją.
import { THREE, v3, tinkl, cil } from './formos.js';
import { M } from './medziagos.js';

export class Detale {
  constructor(scena, o, { nuo = [0, 0, 120] } = {}) { this.sc = scena; this.o = o; this.nuo = nuo; this.rakt = null; o.visible = false; }
  // matoma, vieta [x,y,z], posūkis [rx,ry,rz]; sukti – kiek apsisukimų padaro judėdama aplink savo Y
  dek(matoma, p = [0, 0, 0], r = [0, 0, 0], { anim = true, nuo = this.nuo, sukti = 0, ms = 650 } = {}) {
    const rakt = JSON.stringify([matoma, matoma && p, matoma && r]); if (rakt === this.rakt) return; const buvo = this.rakt && this.o.visible; this.rakt = rakt;
    const o = this.o, q2 = new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)), p2 = v3(...p), nr = (this.nr = (this.nr || 0) + 1);
    if (!matoma) { if (!buvo || !anim) { o.visible = false; this.sc.reikia(true); return; } const p1 = o.position.clone(), e = p1.clone().add(v3(...nuo)); this.sc.judink(ms * 0.8, (k) => { if (nr !== this.nr) return; o.position.lerpVectors(p1, e, k); if (k >= 1) o.visible = false; }); return; }
    const p1 = buvo ? o.position.clone() : p2.clone().add(v3(...nuo)), q1 = buvo ? o.quaternion.clone() : q2.clone(); o.visible = true;
    if (!anim) { o.position.copy(p2); o.quaternion.copy(q2); this.sc.reikia(true); return; }
    const as = new THREE.Quaternion(); const Y = v3(0, 1, 0);
    this.sc.judink(ms, (k) => { if (nr !== this.nr) return; o.position.lerpVectors(p1, p2, k); o.quaternion.slerpQuaternions(q1, q2, k); if (sukti) o.quaternion.multiply(as.setFromAxisAngle(Y, (1 - k) * sukti * Math.PI * 2)); });
  }
}
// Vieno skaičiaus judesys (rankenėlė, svirtis)
export class Reiksme {
  constructor(scena, f, pradzia = 0) { this.sc = scena; this.f = f; this.v = pradzia; this.tikslas = pradzia; f(pradzia); }
  dek(v, { anim = true, ms = 500 } = {}) { if (v === this.tikslas) return; this.tikslas = v; const a = this.v, nr = (this.nr = (this.nr || 0) + 1); if (!anim) { this.v = v; this.f(v); this.sc.reikia(true); return; } this.sc.judink(ms, (k) => { if (nr !== this.nr) return; this.v = a + (v - a) * k; this.f(this.v); }); }
}
// Lašai ir purslai: viena InstancedMesh, tikras laisvas kritimas (mm/s²)
export class Lasai {
  constructor(scena, tevas, grindys = 0) {
    this.sc = scena; this.max = 260; this.d = []; this.saltiniai = new Map(); this.grindys = grindys;
    this.m = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 10, 8), M.vanduoL ||= new THREE.MeshPhysicalMaterial({ color: '#9fd3e6', roughness: 0.02, metalness: 0, clearcoat: 1, transparent: true, opacity: 0.85 }), this.max);
    this.m.count = 0; this.m.frustumCulled = false; tevas.add(this.m); this.t = new THREE.Matrix4(); this.f = (dt) => this.zingsnis(dt); this.gyva = false;
  }
  saltinis(id, p, perSek, { r = 2.4, greitis = [0, 0, 0], sklaida = 0, dugnas = this.grindys } = {}) { if (!perSek) this.saltiniai.delete(id); else this.saltiniai.set(id, { p, perSek, r, greitis, sklaida, dugnas, k: 1 }); this.ijunk(); }
  valyk() { this.saltiniai.clear(); this.d = []; this.m.count = 0; this.ijunk(); this.sc.reikia(); }
  ijunk() { const reikia = this.saltiniai.size || this.d.length; if (reikia && !this.gyva) { this.gyva = true; this.sc.nuolatiniai.add(this.f); this.sc.reikia(); } if (!reikia && this.gyva) { this.gyva = false; this.sc.nuolatiniai.delete(this.f); } }
  zingsnis(dt) {
    const a = () => Math.random() - 0.5;
    for (const s of this.saltiniai.values()) { s.k += dt * s.perSek; while (s.k >= 1 && this.d.length < this.max) { s.k--; this.d.push({ x: s.p.x + a() * 2, y: s.p.y, z: s.p.z + a() * 2, u: s.greitis[0] + a() * s.sklaida, v: s.greitis[1] + a() * s.sklaida, w: s.greitis[2] + a() * s.sklaida, r: s.r * (0.8 + Math.random() * 0.4), g: s.dugnas }); } s.k = Math.min(s.k, 1); }
    this.d = this.d.filter((q) => { q.v -= 9810 * dt; q.x += q.u * dt; q.y += q.v * dt; q.z = Math.max(3, q.z + q.w * dt); if (q.y > q.g) return true; if (q.r > 1.6 && !q.t) { q.y = q.g; q.v = 350 * Math.random() + 150; q.u = a() * 260; q.w = a() * 260; q.r *= 0.5; q.t = 1; return true; } return false; });
    this.d.forEach((q, i) => { const e = Math.min(2.4, 1 + Math.abs(q.v) / 2600); this.t.makeScale(q.r, q.r * e, q.r); this.t.setPosition(q.x, q.y, q.z); this.m.setMatrixAt(i, this.t); });
    this.m.count = this.d.length; this.m.instanceMatrix.needsUpdate = true; this.ijunk();
  }
}
export const srove = (r1, r2, h) => tinkl(cil(r1, h, 24, r2), M.vanduo, { seselis: false });
