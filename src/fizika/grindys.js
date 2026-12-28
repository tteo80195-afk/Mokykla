// Plaukiojančių grindų skaičiavimai: eilės, siūlės, plėtimasis. Be DOM ir be 3D. Ilgiai – mm.
// Vienos eilės gabalai, kai pirmas gabalas – „pradzia“
export function eile(ilgis, pradzia, lenta) {
  const g = [Math.min(pradzia, ilgis)]; let liko = ilgis - g[0];
  while (liko > 0) { const x = Math.min(lenta, liko); g.push(x); liko -= x; }
  return g;
}
// Kiek lieka nupjovus paskutinę eilės lentą
export const atraiza = (gabalai, lenta) => lenta - gabalai[gabalai.length - 1];
// Galinių siūlių vietos nuo eilės pradžios
export const siules = (gabalai) => { let x = 0; return gabalai.slice(0, -1).map((g) => (x += g)); };
// Mažiausias dviejų gretimų eilių siūlių perstūmimas
export function poslinkis(a, b) { let m = Infinity; for (const p of siules(a)) for (const q of siules(b)) m = Math.min(m, Math.abs(p - q)); return m; }
export const paskutineEile = (plotis, pirma, lentosPlotis) => (plotis - pirma) % lentosPlotis || lentosPlotis;
// Kiek mm grindys pailgėja: „mmMetrui“ – gamintojo tarpo taisyklė (1,5 mm vienam metrui)
export const pletimasis = (ilgis, mmMetrui = 1.5) => (ilgis / 1000) * mmMetrui;
// Atsirėmusių grindų kauburio aukštis: seklus lankas, kurio ilgis viršija stygą „perteklius“ mm
export const kauburys = (styga, perteklius) => (perteklius <= 0 ? 0 : Math.sqrt((3 * styga * perteklius) / 8));
