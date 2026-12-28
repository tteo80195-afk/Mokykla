// Ar telefone (360×640) žinutė neuždengia taško, kurį reikia spausti. node scripts/narsykle/uzdengta.mjs E5 [aplankas kadrams]
import { atidaryk } from './atidaryk.mjs'; const kod = process.argv[2], kur = process.argv[3];
const { b, p } = await atidaryk({ mob: true }); await p.setViewportSize({ width: 360, height: 640 }); await p.click('#pam-' + kod); await p.waitForTimeout(300); await p.evaluate(() => mokykla.eik('pagalba'));
let n = 0, blogai = 0, uzrasu = 0, dalis = 0;
for (; n < 160; n++) {
  const z = await p.evaluate(() => { const z = mokykla.eiga.zingsnis(); if (!z?.v) return null; if (mokykla.ranka !== z.v.d) mokykla.imti(z.v.d); mokykla.daryk(z.v); return z.z.id + ' ' + JSON.stringify(z.v); }); if (!z) break; await p.waitForTimeout(1300);
  const m = await p.evaluate(() => {
    const c = document.querySelector('#scena').getBoundingClientRect(), a = document.querySelector('#zinia').getBoundingClientRect(), t = [...document.querySelectorAll('#taikiniai .tk')].filter((e) => e.style.visibility !== 'hidden');
    const po = (x1, y1, x2, y2) => a.height > 0 && y2 > a.top + 1 && y1 < a.bottom - 1 && x2 > a.left && x1 < a.right;
    return { dalis: a.height / c.height, sek: t.filter((e) => e.classList.contains('sek') && po(c.left + e.X - 6, c.top + e.Y - 6, c.left + e.X + 6, c.top + e.Y + 6)).length, uzr: t.filter((e) => { const r = e.firstChild.getBoundingClientRect(), s = getComputedStyle(e.firstChild); return r.width && s.visibility !== 'hidden' && s.opacity !== '0' && po(r.left, r.top, r.right, r.bottom); }).length };
  });
  dalis = Math.max(dalis, m.dalis); uzrasu += m.uzr; if (m.sek) { blogai++; console.log('BLOGAI po veiksmo', n, z); if (kur) await p.screenshot({ path: `${kur}/uzdengta-${kod}-${n}.png` }); }
}
console.log(kod, 'veiksmų', n, 'užrašų ant žinutės', uzrasu, 'didžiausia žinutės dalis', dalis.toFixed(2), 'blogai:', blogai, 'konsolė:', p.kl.join('\n') || 'švari'); await b.close();
