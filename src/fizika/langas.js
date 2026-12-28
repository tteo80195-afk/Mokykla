// Lango montavimo skaičiavimai: tarpai, tvirtinimo taškai, nuokrypiai. Be DOM ir be 3D. Ilgiai – mm.
// Tvirtinimo taškai vienoje kraštinėje: pirmas ir paskutinis – „kampas“ nuo galų, tarp jų ne daugiau kaip „max“
export function taskai(ilgis, kampas, max) {
  const vid = ilgis - 2 * kampas; if (vid <= 0) return [ilgis / 2];
  const n = Math.max(1, Math.ceil(vid / max)); return Array.from({ length: n + 1 }, (_, i) => kampas + (vid * i) / n);
}
export const didziausiasTarpas = (t) => t.slice(1).reduce((m, x, i) => Math.max(m, x - t[i]), 0);
// Mažiausias tarpas vienoje pusėje, kai langas pastatytas per vidurį
export const tarpas = (matavimai, langas) => (Math.min(...matavimai) - langas) / 2;
// Kiek mm rėmas nukrypsta per visą savo ilgį
export const nuokrypis = (mmMetrui, ilgis) => (Math.abs(mmMetrui) * ilgis) / 1000;
// Palangės galo aukščių skirtumas
export const kritimas = (procentai, gylis) => (procentai / 100) * gylis;
