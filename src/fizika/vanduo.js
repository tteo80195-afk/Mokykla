// Vandens skaičiavimai. Be DOM ir be 3D. Slėgis bar, ilgiai mm, srautas l/min.
export const G = 9.81, RO = 1000;
export const barIPa = (b) => b * 1e5;
export const stulpelioSlegis = (mm) => (RO * G * mm) / 1000 / 1e5; // bar

// Ištekėjimas pro plyšį: Q = Cd · A · √(2Δp/ρ). A mm², p bar → l/min.
export const istekejimas = (plotas, bar, Cd = 0.6) =>
  bar <= 0 || plotas <= 0 ? 0 : Cd * plotas * 1e-6 * Math.sqrt((2 * barIPa(bar)) / RO) * 60000;

// Srieginė sandūra su plokščia arba kūgine tarpine. suktaApsisukimu – kiek veržlė pasukta
// PO TO, kai ranka pajuntamas pasipriešinimas (neigiama – dar laisva).
// Modelis supaprastintas: tarpinė sandari, kai suspausta tarp [min, max]; ribas duoda pamokos duomenys.
export function sandura({ tarpine = true, sukta = 0, min = 0.125, max = 0.5, taisyklinga = true }) {
  if (sukta < -0.5) return { sandari: false, plysys: 6, busena: 'laisva' };
  if (!tarpine) return { sandari: false, plysys: 0.8, busena: 'be tarpinės' };
  if (!taisyklinga) return { sandari: false, plysys: 0.5, busena: 'tarpinė įdėta neteisingai' };
  if (sukta > max) return { sandari: false, plysys: 0.15 + 0.4 * (sukta - max), busena: 'pertempta, tarpinė sužalota' };
  if (sukta < min) return { sandari: false, plysys: 0.05 + 0.6 * (min - sukta), busena: 'neužveržta' };
  return { sandari: true, plysys: 0, busena: 'sandari' };
}
export const nuotekis = (sand, bar) => istekejimas(sand.plysys, bar);
// 1 lašas ≈ 0,05 ml
export const lasaiPerMinute = (lmin) => (lmin * 1000) / 0.05;
export function nuotekioZodziai(lmin) {
  const l = lasaiPerMinute(lmin);
  if (lmin <= 0) return 'sausa';
  if (l < 120) return `laša, apie ${Math.max(1, Math.round(l))} lašų per minutę`;
  if (lmin < 1) return `teka plona srovele, apie ${lmin.toFixed(2).replace('.', ',')} l/min`;
  return `purškia, apie ${lmin.toFixed(1).replace('.', ',')} l/min`;
}

// Nuolydis: aukščių skirtumas (mm) per ilgį (mm), procentais. Teigiamas – vanduo teka nuo sifono.
export const nuolydis = (skirtumas, ilgis) => (100 * skirtumas) / ilgis;
// Greitis dalinai pripildytame vamzdyje – Manningo formulė (pusiau pilnas: R = D/4), m/s.
export const nuotekuGreitis = (vidinisD, nuolydisProc, n = 0.011) =>
  nuolydisProc <= 0 ? 0 : (1 / n) * Math.pow(vidinisD / 4000, 2 / 3) * Math.sqrt(nuolydisProc / 100);

// Sifono hidraulinė užtvara: vandens stulpelis, kurį turi įveikti kanalizacijos oras.
export function uztvara(gylis, oroSlegisPa = 0) {
  const laikoPa = (RO * G * Math.max(0, gylis)) / 1000;
  return { laikoPa, islaiko: gylis > 0 && laikoPa > Math.abs(oroSlegisPa), gylis: Math.max(0, gylis) };
}
// Garavimas: kiek mm užtvaros lieka po tiek dienų (greitis mm per dieną).
export const uztvaraPoGaravimo = (gylis, dienos, mmPerDiena) => Math.max(0, gylis - dienos * mmPerDiena);

// Srautas pro maišytuvą: k – srautas (l/min) esant 3 bar ir visai atidarytam ventiliui.
export const srautas = (bar, atidaryta = 1, k = 6) => (bar <= 0 ? 0 : k * atidaryta * Math.sqrt(bar / 3));
export const pilnejimoLaikas = (litrai, lmin) => (lmin <= 0 ? Infinity : (litrai / lmin) * 60);
// Mišinio temperatūra, kai karšto dalis d (0..1).
export const misinys = (tKarsto, tSalto, d) => tKarsto * d + tSalto * (1 - d);
