// Elektros skaičiavimai. Be DOM ir be 3D. Vienetai: V, A, Ω, W, m, mm².

// Vienvielių varinių laidų varža 20 °C, Ω/km – IEC 60228 (LST EN 60228), 1 klasė.
export const VARZA_KM = { 1.5: 12.1, 2.5: 7.41, 4: 4.61, 6: 3.08, 10: 1.83 };
export const U_TINKLO = 230;
// Skaičiavimui priimta žmogaus kūno varža ranka–pėdos (eilė pagal IEC 60479-1).
export const R_KUNO = 1000;

export const laidoVarza = (ilgis, skerspjuvis) => {
  const r = VARZA_KM[skerspjuvis];
  if (!r) throw new Error('Nežinomas skerspjūvis: ' + skerspjuvis);
  return (r * ilgis) / 1000;
};

// Vienfazė linija: srovė teka pirmyn ir atgal, todėl ilgis imamas du kartus.
export const itamposKritimas = (srove, ilgis, skerspjuvis) => {
  const voltai = 2 * srove * laidoVarza(ilgis, skerspjuvis);
  return { voltai, procentai: (100 * voltai) / U_TINKLO };
};

// Mazgų metodas. elementai: {a, b, r} varža arba {a, b, u, r} įtampos šaltinis (a – pliusas) su vidine varža.
// Grąžina mazgų potencialus zeme atžvilgiu ir kiekvieno elemento srovę a→b.
export function spresti(elementai, zeme = 'PE') {
  const G_NUOTEKIO = 1e-10; // kad laisvi mazgai turėtų apibrėžtą potencialą
  const vardai = [...new Set(elementai.flatMap((e) => [e.a, e.b]))].filter((m) => m !== zeme);
  const nr = new Map(vardai.map((v, i) => [v, i]));
  const n = vardai.length;
  const M = vardai.map((_, i) => {
    const eil = new Float64Array(n + 1);
    eil[i] = G_NUOTEKIO;
    return eil;
  });
  for (const e of elementai) {
    const g = 1 / Math.max(e.r, 1e-6), i = nr.get(e.a), j = nr.get(e.b);
    if (e.a === e.b) continue;
    if (i !== undefined) M[i][i] += g;
    if (j !== undefined) M[j][j] += g;
    if (i !== undefined && j !== undefined) { M[i][j] -= g; M[j][i] -= g; }
    if (e.u) {
      if (i !== undefined) M[i][n] += e.u * g;
      if (j !== undefined) M[j][n] -= e.u * g;
    }
  }
  for (let k = 0; k < n; k++) {
    let p = k;
    for (let i = k + 1; i < n; i++) if (Math.abs(M[i][k]) > Math.abs(M[p][k])) p = i;
    [M[k], M[p]] = [M[p], M[k]];
    for (let i = k + 1; i < n; i++) {
      const f = M[i][k] / M[k][k];
      if (f) for (let j = k; j <= n; j++) M[i][j] -= f * M[k][j];
    }
  }
  const x = new Float64Array(n);
  for (let i = n - 1; i >= 0; i--) {
    let s = M[i][n];
    for (let j = i + 1; j < n; j++) s -= M[i][j] * x[j];
    x[i] = s / M[i][i];
  }
  const v = { [zeme]: 0 };
  vardai.forEach((m, i) => { v[m] = x[i]; });
  const sroves = elementai.map((e) => (v[e.a] - v[e.b] - (e.u || 0)) / Math.max(e.r, 1e-6));
  return { v, sroves };
}

// Automatinis jungiklis pagal IEC 60898-1 laiko–srovės ribas.
// Grąžina: tikrai (turi išjungti), gali (priklauso nuo egzemplioriaus), laikas – ilgiausias leistinas, s.
const MAGNETINE = { B: [3, 5], C: [5, 10], D: [10, 20] };
export function automatas(srove, In, charakteristika = 'B') {
  const k = +(srove / In).toFixed(6), [m1, m2] = MAGNETINE[charakteristika];
  if (k >= m2) return { tikrai: true, gali: true, laikas: 0.1, priezastis: 'trumpasis jungimas' };
  if (k >= 2.55) return { tikrai: true, gali: true, laikas: In <= 32 ? 60 : 120, priezastis: k >= m1 ? 'didelė perkrova arba trumpasis jungimas' : 'perkrova' };
  if (k >= 1.45) return { tikrai: true, gali: true, laikas: 3600, priezastis: 'perkrova' };
  if (k > 1.13) return { tikrai: false, gali: true, laikas: Infinity, priezastis: 'nedidelė perkrova' };
  return { tikrai: false, gali: false, laikas: Infinity, priezastis: '' };
}

// Srovės nuotėkio relė (bendrojo tipo) pagal IEC 61008-1: iki 0,5 IΔn neturi suveikti, nuo IΔn – privalo.
export function nuotekioRele(skirtumas, Idn = 0.03) {
  const k = +(Math.abs(skirtumas) / Idn).toFixed(6);
  if (k >= 5) return { tikrai: true, gali: true, laikas: 0.04 };
  if (k >= 2) return { tikrai: true, gali: true, laikas: 0.15 };
  if (k >= 1) return { tikrai: true, gali: true, laikas: 0.3 };
  return { tikrai: false, gali: k > 0.5, laikas: Infinity };
}

// Srovė per žmogų, palietusį laidininką su nurodytu potencialu.
export function srovePerKuna(potencialas, rKuno = R_KUNO) {
  const a = Math.abs(potencialas) / rKuno;
  let poveikis = 'nejuntama';
  if (a >= 0.0005) poveikis = 'juntama';
  if (a >= 0.01) poveikis = 'raumenys susitraukia, gali nepavykti paleisti laido';
  if (a >= 0.03) poveikis = 'gali sutrikti kvėpavimas ir širdies ritmas – pavojinga gyvybei';
  return { srove: a, mA: a * 1000, poveikis, pavojinga: a >= 0.01 };
}

export const kontaktoGalia = (srove, varza) => srove * srove * varza;
export const lempaSviecia = (galia, vardine) => Math.min(1, Math.max(0, galia / vardine));
