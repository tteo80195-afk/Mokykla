// Ar telefone (360×640) reikiamo taško neuždengia žinutė ar apatinė juosta ir ar jį galima paspausti.
// JUDESIAI=1 – su kameros judesiais (lėčiau). Eina „Su pagalba“, „Pats“ ir visus gedimus. node scripts/narsykle/uzdengta.mjs E5 [aplankas kadrams]
import { atidaryk } from './atidaryk.mjs'; const kod = process.argv[2], kur = process.argv[3];
const { b, p } = await atidaryk({ mob: true, greitai: true, ramu: !process.env.JUDESIAI }); await p.setViewportSize({ width: 360, height: 640 }); await p.click('#pam-' + kod); await p.waitForTimeout(300);
let viso = 0, dengia = 0, nepasp = 0, liesta = 0, kadru = 0; const rez = ['pagalba', 'pats', ...(await p.evaluate(() => mokykla.pam.logika.gedimai.map((g) => g.id)))];
for (const r of rez) {
  if (r === 'pagalba' || r === 'pats') await p.evaluate((r) => mokykla.eik(r), r);
  else for (let i = 0, rastas = false; i < 200 && !rastas; i++) { await p.evaluate(() => mokykla.eik('gedimas')); rastas = await p.evaluate((id) => mokykla.eiga.gedimas.id === id, r); }
  for (let n = 0; n < 160; n++) {
    const z = await p.evaluate(() => { const z = mokykla.eiga.zingsnis(); if (!z?.v) return null; if (mokykla.ranka !== z.v.d) mokykla.imti(z.v.d); return { v: z.v, id: z.z.id, zona: mokykla.kurZona(z.v.t) }; }); if (!z) break;
    // žinutė po ankstesnio veiksmo lieka, jei įrankis rankoje tas pats; vaizdas – to taško vieta arba bendras, kaip pasirinktų mokinys
    if (!(await p.$('#v-' + z.v.t))) {
      if ((await p.evaluate(() => mokykla.zona)) !== z.zona) await p.evaluate((q) => document.querySelector(`[data-zona="${q}"]`)?.click(), z.zona); await p.waitForTimeout(process.env.JUDESIAI ? 1300 : 110); viso++;
      const m = await p.evaluate((t) => {
        const e = document.querySelector(`#taikiniai .tk[data-t="${t}"]`); if (!e || e.style.visibility === 'hidden') return { nera: true };
        const c = document.querySelector('#scena').getBoundingClientRect(), a = document.querySelector('#zinia').getBoundingClientRect(), x = c.left + e.X, y = c.top + e.Y, q = document.elementFromPoint(x, y);
        return { zinute: a.height > 0 && y + 6 > a.top + 1 && y - 6 < a.bottom - 1 && x + 6 > a.left && x - 6 < a.right, blokas: !q || q.closest('#apacia,#zonos,#lenta,#virsus') ? (q?.closest('[id]')?.id || 'už krašto') : '', kitas: q && q.closest('.tk') !== e ? q.closest('.tk')?.dataset.t || q.closest('[id]')?.id || '?' : '' };
      }, z.v.t);
      if (m.kitas && !m.blokas) { // taškai arti vienas kito – ar tikras prisilietimas tenka reikiamam
        liesta++; const buvo = await p.evaluate(() => JSON.stringify(mokykla.eiga.s)); let rez2 = '';
        for (let k = 0; k < 3 && !rez2; k++) {
          const q = await p.evaluate((t) => { const e = document.querySelector(`#taikiniai .tk[data-t="${t}"]`), c = document.querySelector('#scena').getBoundingClientRect(); return e && [c.left + e.X, c.top + e.Y]; }, z.v.t); if (!q) { rez2 = 'taško nėra'; break; }
          await p.touchscreen.tap(...q); await p.waitForTimeout(process.env.JUDESIAI ? 1100 : 110);
          rez2 = await p.evaluate(([v, buvo]) => { const s = JSON.stringify(mokykla.eiga.s); if (mokykla.laukia) return mokykla.laukia.v.t === v.t ? 'gerai' : 'kitas: ' + mokykla.laukia.v.t; if (mokykla.pirmas) return mokykla.pirmas === v.t ? 'gerai' : 'kitas: ' + mokykla.pirmas; if (s === buvo) return ''; return s === JSON.stringify(mokykla.pam.logika.atlikti(JSON.parse(buvo), v).s) ? 'atlikta' : 'kitas veiksmas'; }, [z.v, buvo]);
        }
        if (rez2 !== 'gerai' && rez2 !== 'atlikta') { nepasp++; console.log('BLOGAI', r, z.id, JSON.stringify(z.v), 'palietus:', rez2 || 'nieko', '(viršuje', m.kitas + ')'); if (kur && kadru++ < 4) await p.screenshot({ path: `${kur}/uzdengta-${kod}-${kadru}.png` }); }
        if (rez2 === 'atlikta') continue;
      } else if (m.zinute || m.blokas || m.nera) { if (m.blokas || m.nera) nepasp++; else dengia++; console.log(m.blokas || m.nera ? 'BLOGAI' : 'dengia', r, z.id, JSON.stringify(z.v), m.nera ? 'taško nėra' : m.blokas || 'žinutė'); if (kur && kadru++ < 4) await p.screenshot({ path: `${kur}/uzdengta-${kod}-${kadru}.png` }); }
    }
    await p.evaluate((v) => mokykla.daryk(v), z.v);
  }
}
console.log(kod, 'taškų', viso, 'po žinute:', dengia, 'paliesta tikrai:', liesta, 'blogai:', nepasp, 'konsolė:', p.kl.join('\n') || 'švari'); await b.close();
