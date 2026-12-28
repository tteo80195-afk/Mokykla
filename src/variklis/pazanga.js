// Pažanga naršyklėje. Jei saugykla neprieinama, viskas veikia, tik neišsaugoma.
const R = 'statybu-mokykla-1'; let atmintis = {};
export function skaityk() { try { return JSON.parse(localStorage.getItem(R)) || atmintis; } catch { return atmintis; } }
export function irasyk(kodas, dalis) {
  const v = skaityk(); v[kodas] = { ...v[kodas], ...dalis }; atmintis = v;
  try { localStorage.setItem(R, JSON.stringify(v)); return true; } catch { return false; }
}
export function istrink() { atmintis = {}; try { localStorage.removeItem(R); } catch { /* nėra saugyklos */ } }
