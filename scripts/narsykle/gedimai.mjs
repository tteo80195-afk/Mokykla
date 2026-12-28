// Visi pamokos gedimai telefono ir kompiuterio dydžiu: kiekvieno žingsnio taškas turi būti matomas savo vaizde
// VISOS=1 node scripts/narsykle/gedimai.mjs S2 mobilus|stalas
import { atidaryk } from './atidaryk.mjs';
const [kod, dydis] = process.argv.slice(2), { b, p } = await atidaryk({ mob: dydis === 'mobilus', greitai: true, ramu: true }); let blogai = 0;
await p.click('#pam-' + kod); await p.waitForTimeout(300);
for (const id of await p.evaluate(() => mokykla.pam.logika.gedimai.map((g) => g.id))) {
  let rastas = false; for (let i = 0; i < 200 && !rastas; i++) { await p.evaluate(() => mokykla.eik('gedimas')); rastas = await p.evaluate((id) => mokykla.eiga.gedimas.id === id, id); }
  const r = await p.evaluate(async () => {
    const blogi = []; let n = 0; for (; n < 120; n++) {
      const z = mokykla.eiga.zingsnis(); if (!z) break; const v = z.v; if (v.d !== mokykla.ranka) mokykla.imti(v.d);
      for (const t of [v.t, v.t2].filter(Boolean)) {
        if (document.querySelector('#v-' + t)) continue; document.querySelector(`[data-zona="${mokykla.kurZona(t)}"]`).click(); await new Promise((g) => setTimeout(g, 90));
        const e = document.querySelector(`.tk[data-t="${t}"]`), s = document.querySelector('#scena').getBoundingClientRect();
        if (!e || e.style.visibility === 'hidden' || e.X < 8 || e.Y < 8 || e.X > s.width - 8 || e.Y > s.height - 8) blogi.push(`${z.z.id}: ${v.d} → ${t}`);
        if (v.t2 && t === v.t) e?.click();
      }
      mokykla.daryk(v);
    }
    return { blogi, n, baigta: !mokykla.eiga.zingsnis() };
  });
  if (!rastas || !r.baigta || r.blogi.length) blogai++; console.log(kod, dydis, id, r.n, r.baigta ? 'pašalinta' : 'NEBAIGTA', r.blogi.join(' | '));
}
console.log(kod, dydis, 'blogai:', blogai, 'konsolė:', p.kl.join(' | ') || 'švari'); await b.close(); process.exit(blogai ? 1 : 0);
