// S5 slankiklių paveikslėliai (SVG), be 3D. Šriftas 11 vnt. iš 240: telefone ir kompiuteryje išeina ne mažiau kaip 14 px.
const svg = (w, h = 86) => `<svg viewBox="0 0 240 ${h}" role="img" aria-hidden="true" style="width:100%;height:auto">${w}</svg>`;
const t = (x, y, tekstas, dar = '') => `<text x="${x}" y="${y}" font-size="11" fill="currentColor" paint-order="stroke" stroke="#fff" stroke-width="3" ${dar}>${tekstas}</text>`;
const r = (x) => Math.round(x * 10) / 10;
// Gulsčiuko burbuliukas visada eina į AUKŠTESNĮ galą. x > 0 – aukščiau dešinysis galas.
export const burbulas = (x) => Math.max(-44, Math.min(44, x * 13));
export const gulsciukas = (x, kairys, desinys) => {
  const kamp = Math.max(-9, Math.min(9, x * 3));
  return svg(`<g transform="rotate(${-kamp} 120 38)"><rect x="20" y="22" width="200" height="32" rx="6" fill="#f0b90b"/><rect x="62" y="29" width="116" height="18" rx="9" fill="#dff08a" stroke="#222426"/><line x1="105" y1="29" x2="105" y2="47" stroke="#222426"/><line x1="135" y1="29" x2="135" y2="47" stroke="#222426"/><ellipse cx="${120 + burbulas(x)}" cy="38" rx="11" ry="7" fill="#fbfaf6" stroke="#5c6165"/></g>${t(20, 78, kairys)}${t(220, 78, desinys, 'text-anchor="end"')}`);
};
// Nuotako kritimas nuo trapo (kairėje) iki stovo (dešinėje). Aukščių skirtumas piešinyje padidintas.
export const nuotakas = (cm) => {
  const y0 = 26, y1 = 26 + cm * 9;
  return svg(`<rect x="6" y="${y0 - 14}" width="26" height="28" rx="3" fill="#8d9194"/><rect x="216" y="8" width="16" height="80" fill="#8d9194"/><path d="M32 ${y0}L216 ${r(y1)}" stroke="#5c6165" stroke-width="12" fill="none"/><line x1="32" y1="${y0}" x2="216" y2="${y0}" stroke="#1f63b5" stroke-width="1.5" stroke-dasharray="5 4"/>${t(36, 14, 'trapas')}${t(212, 14, 'stovas', 'text-anchor="end"')}${t(120, 82, cm > 0 ? `stovo pusė ${String(cm).replace('.', ',')} cm žemiau` : cm < 0 ? `stovo pusė ${String(-cm).replace('.', ',')} cm aukščiau` : 'visiškai gulsčiai', 'text-anchor="middle"')}`, 96);
};
// Dušo grindų pjūvis nuo trapo iki krašto. mm – kiek kraštas aukščiau trapo jungės.
export const nuolydis = (mm) => {
  const y0 = 56, y1 = 56 - mm * 2.4, vand = mm < 5;
  const bala = mm <= 0 ? `<path d="M150 ${r(y1 - 2)}L232 ${r(y1 - 2)}" stroke="#5aa7c4" stroke-width="7"/>` : vand ? `<path d="M70 ${r(y0 - 3)}Q130 ${r(y0 - 14)} 190 ${r(y1 - 3)}" stroke="#5aa7c4" stroke-width="5" fill="none"/>` : '';
  return svg(`<path d="M50 ${y0}L232 ${r(y1)}L232 86L50 86Z" fill="#b9b2a6" stroke="#5c6165"/><rect x="8" y="${y0}" width="42" height="7" fill="#8d9194" stroke="#5c6165"/>${bala}<line x1="50" y1="${y0}" x2="232" y2="${y0}" stroke="#1f63b5" stroke-width="1.5" stroke-dasharray="5 4"/>${t(8, 74, 'trapas')}${t(232, Math.min(74, Math.max(12, y1 - 7)), 'kraštas', 'text-anchor="end"')}`, 92);
};
// Vamzdžio galas movoje
export const istumta = (x) => svg(`<path d="M118 14h100v50H118z" fill="#c9ccce" stroke="#5c6165"/><rect x="122" y="17" width="8" height="44" fill="#1c1d1e"/><rect x="${18 + x}" y="24" width="100" height="30" fill="#8d9194" stroke="#5c6165"/><line x1="218" y1="6" x2="218" y2="70" stroke="#1f63b5" stroke-width="3" stroke-dasharray="5 4"/>${t(230, 82, 'movos dugnas – brūkšninė linija', 'text-anchor="end"')}`);
// Dviejų juostos galų persidengimas
export const perdanga = (cm) => svg(`<rect x="10" y="26" width="${110 + cm * 6}" height="26" rx="3" fill="#c9b26a" stroke="#5c6165"/><rect x="120" y="32" width="110" height="26" rx="3" fill="#a9934d" stroke="#5c6165" opacity="0.9"/>${cm ? `<path d="M120 66H${120 + cm * 6}M120 61v10M${120 + cm * 6} 61v10" stroke="#1f2629" stroke-width="1.5"/>` : ''}${t(10, 16, 'juosta')}${t(230, 16, 'kitas galas', 'text-anchor="end"')}${t(120, 82, cm ? `persidengia ${cm} cm` : 'galai tik suglausti', 'text-anchor="middle"')}`);
// Hidroizoliacijos aukštis ant sienos, galvutė – 180 cm. Užrašai dešinėje, tarp jų visada ne mažiau kaip eilutė.
export const aukstis = (cm) => {
  const y = (h) => 100 - h * 0.36, g = y(180) + 4, d = cm >= 180 ? Math.min(y(cm) + 4, g - 18) : Math.max(y(cm) + 4, g + 18);
  return svg(`<rect x="20" y="${r(y(250))}" width="100" height="90" fill="#e6e2d8" stroke="#5c6165"/><rect x="20" y="${r(y(cm))}" width="100" height="${r(cm * 0.36)}" fill="#3f8ea3"/><line x1="10" y1="${r(y(180))}" x2="132" y2="${r(y(180))}" stroke="#c62a22" stroke-width="2" stroke-dasharray="6 4"/><circle cx="102" cy="${r(y(180))}" r="7" fill="#b6babd" stroke="#1f2629"/><path d="M120 ${r(y(cm))}L136 ${r(d - 4)}" stroke="#1f63b5" fill="none"/>${t(138, r(g), 'galvutė 180 cm')}${t(138, r(d), `danga iki ${cm} cm`)}${t(20, 112, 'grindys')}`, 116);
};
// Grotelės ir plytelė. mm > 0 – grotelės kyšo virš plytelės.
export const groteles = (mm) => svg(`<rect x="10" y="44" width="80" height="14" fill="#d9d3c6" stroke="#5c6165"/><rect x="150" y="44" width="80" height="14" fill="#d9d3c6" stroke="#5c6165"/><rect x="92" y="${r(44 - mm * 3)}" width="56" height="8" fill="#b6babd" stroke="#1f2629"/>${mm > 0 ? '<path d="M50 41h40M150 41h40" stroke="#5aa7c4" stroke-width="4"/>' : ''}<line x1="0" y1="44" x2="240" y2="44" stroke="#1f63b5" stroke-width="1" stroke-dasharray="4 4"/>${t(10, 72, 'plytelė')}${t(120, 72, 'grotelės', 'text-anchor="middle"')}`);
