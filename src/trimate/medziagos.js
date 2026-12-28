import * as THREE from 'three';

const drobe = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; };
const tekst = (c, { srgb = true, rx = 1, ry = 1 } = {}) => {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
};
const std = (p) => new THREE.MeshStandardMaterial(p);
const fiz = (p) => new THREE.MeshPhysicalMaterial(p);
let sekla = 7;
const ats = () => ((sekla = (sekla * 16807) % 2147483647) / 2147483647);

export function pinimas(repX, repY) {
  const c = drobe(64, 64, (x) => {
    x.fillStyle = '#4c5053'; x.fillRect(0, 0, 64, 64);
    // sruogos po 3 vieleles, pinamos per dvi
    for (let k = 0; k < 2; k++) for (let i = -2; i < 6; i++) {
      x.save(); x.beginPath();
      for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) if ((a + b) % 2 === k) x.rect(a * 16, b * 16, 16, 16);
      x.clip();
      for (let v = 0; v < 3; v++) {
        x.strokeStyle = ['#dfe3e4', '#f4f6f6', '#a9aeb1'][v]; x.lineWidth = 3.6; x.beginPath();
        const o = i * 16 + v * 4.6 + 3;
        if (k) { x.moveTo(o - 32, -8); x.lineTo(o + 48, 72); } else { x.moveTo(o + 48, -8); x.lineTo(o - 32, 72); }
        x.stroke();
      }
      x.restore();
    }
  });
  const m = tekst(c, { rx: repX, ry: repY }), b = tekst(c, { srgb: false, rx: repX, ry: repY });
  return std({ map: m, bumpMap: b, bumpScale: 1.2, metalness: 0.75, roughness: 0.38 });
}

export function plyteles(w, h, pw, ph, { spalva = '#eceae4', siule = '#c9c5bb', ivairove = 5, blizgus = 0.22 } = {}) {
  const px = 256, py = Math.round((256 * ph) / pw), n = 2;
  const pies = (bump) => drobe(px * n, py * n, (x) => {
    x.fillStyle = bump ? '#000' : siule; x.fillRect(0, 0, px * n, py * n);
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const d = Math.round((ats() - 0.5) * ivairove);
      if (bump) x.fillStyle = '#fff';
      else { const cl = new THREE.Color(spalva); cl.offsetHSL(0, 0, d / 255); x.fillStyle = '#' + cl.getHexString(); }
      x.beginPath(); x.roundRect(i * px + 2, j * py + 2, px - 4, py - 4, 3); x.fill();
    }
  });
  const o = { rx: w / (pw * n), ry: h / (ph * n) };
  return fiz({ map: tekst(pies(false), o), bumpMap: tekst(pies(true), { ...o, srgb: false }), bumpScale: 1.5, roughness: blizgus, clearcoat: 0.3, clearcoatRoughness: 0.15 });
}
export function mediena(rx = 1, ry = 1, spalva = [222, 198, 160]) {
  const c = drobe(512, 256, (x, w, h) => {
    x.fillStyle = `rgb(${spalva})`; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 110; i++) {
      const y = ats() * h, a = 2 + ats() * 9, f = ats() * 6, t = 0.03 + ats() * 0.09;
      x.strokeStyle = `rgba(120,80,40,${t})`; x.lineWidth = 0.6 + ats() * 1.8; x.beginPath();
      for (let k = 0; k <= w; k += 16) x.lineTo(k, y + Math.sin(k / 90 + f) * a);
      x.stroke();
    }
  });
  return std({ map: tekst(c, { rx, ry }), roughness: 0.62 });
}
export function dazai(spalva = '#efece6', rx = 6, ry = 6) {
  const b = drobe(256, 256, (x) => {
    const d = x.createImageData(256, 256);
    for (let i = 0; i < d.data.length; i += 4) { const v = 118 + ats() * 20; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; }
    x.putImageData(d, 0, 0);
  });
  return std({ color: spalva, roughness: 0.92, bumpMap: tekst(b, { srgb: false, rx, ry }), bumpScale: 0.6 });
}
// Užrašas ar etiketė kaip atskira plokštuma
export function etikete(w, h, piesti, { px = 12, ...kita } = {}) {
  const c = drobe(Math.round(w * px), Math.round(h * px), (x, W, H) => { x.scale(px, px); piesti(x, w, h); });
  const t = tekst(c);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), std({ map: t, transparent: true, roughness: 0.5, polygonOffset: true, polygonOffsetFactor: -2, ...kita }));
  m.receiveShadow = true;
  return m;
}
// Geltonai žalias apsauginis laidas: dvi juostos išilgai
export function geltonaZalia() {
  const c = drobe(64, 8, (x) => { x.fillStyle = '#f2cf12'; x.fillRect(0, 0, 64, 8); x.fillStyle = '#1f8a3b'; x.fillRect(0, 0, 14, 8); x.fillRect(32, 0, 14, 8); });
  const t = tekst(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.rotation = Math.PI / 2;
  return std({ map: t, roughness: 0.42 });
}

export const M = {};
export function sukurtiMedziagas() {
  Object.assign(M, {
    chromas: std({ color: '#dfe3e6', metalness: 1, roughness: 0.07 }),
    chromasM: std({ color: '#c3c8cc', metalness: 1, roughness: 0.28 }),
    plienas: std({ color: '#b6babd', metalness: 1, roughness: 0.34 }),
    zalvaris: std({ color: '#d1a955', metalness: 1, roughness: 0.27 }),
    varis: std({ color: '#d5804f', metalness: 1, roughness: 0.25 }),
    keramika: fiz({ color: '#eeedea', roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.04, side: THREE.DoubleSide }),
    plastikas: fiz({ color: '#f3f3f0', roughness: 0.34, clearcoat: 0.25, clearcoatRoughness: 0.3 }),
    plastikasPilkas: std({ color: '#9aa0a3', roughness: 0.5 }),
    ppPilkas: std({ color: '#8d9194', roughness: 0.55 }),
    guma: std({ color: '#1c1d1e', roughness: 0.78 }),
    gumaPilka: std({ color: '#4a4d50', roughness: 0.7 }),
    juoda: std({ color: '#0b0b0c', roughness: 0.95 }),
    juodasPl: std({ color: '#222426', roughness: 0.48 }),
    raudona: std({ color: '#c62a22', roughness: 0.4 }),
    melyna: std({ color: '#1f63b5', roughness: 0.4 }),
    oranzine: std({ color: '#ec7a12', roughness: 0.38 }),
    geltona: std({ color: '#f0b90b', roughness: 0.45 }),
    skaidrus: fiz({ color: '#e9f1f3', roughness: 0.08, transparent: true, opacity: 0.34, clearcoat: 1, depthWrite: false }),
    vanduo: fiz({ color: '#8cc6dc', roughness: 0.03, transparent: true, opacity: 0.55, clearcoat: 1, depthWrite: false }),
    lRuda: std({ color: '#6e3a1c', roughness: 0.42 }),
    lMelyna: std({ color: '#1f6fc4', roughness: 0.42 }),
    lJuoda: std({ color: '#1d1d1f', roughness: 0.42 }),
    lPE: geltonaZalia(),
    apvalkalas: std({ color: '#e7e6e1', roughness: 0.55 }),
    vamzdelis: std({ color: '#8f9498', roughness: 0.6 }),
  });
  return M;
}
export { drobe, tekst, std, fiz };
