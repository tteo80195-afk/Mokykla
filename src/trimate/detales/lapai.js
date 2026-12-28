// Prie sienos priklijuotas popieriaus lapas; „veid“ perpiešia turinį
import { grupe, padek, tinkl, deze } from '../formos.js';
import { std, etikete } from '../medziagos.js';
export const lapas = (w, h, f) => { const g = grupe(tinkl(deze(w, h, 1.6, 0.4), std({ color: '#fbfaf5', roughness: 0.8 })), tinkl(deze(34, 14, 0.6, 0.2), std({ color: '#e9d9a0', roughness: 0.7, transparent: true, opacity: 0.85 }), { y: h / 2, z: 1.4, rz: 0.06 })); g.veid = (p) => { if (g.e) { g.remove(g.e); g.e.material.map.dispose(); } g.e = padek(etikete(w - 8, h - 8, p, { px: 4 }), 0, 0, 1.6); g.add(g.e); }; if (f) g.veid(f); return g; };
