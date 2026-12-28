// Ar telefone klaidos kortelės mygtukai telpa ekrane, o viršutinės žinutės neuždengia vaizdo: node scripts/narsykle/korteles.mjs <kodas> [kodas…]
import { atidaryk } from './atidaryk.mjs';
const kodai = process.argv.slice(2), { b, p } = await atidaryk({ mob: true }), adr = p.url().split('#')[0]; let blogai = 0;
for (const [width, height] of [[390, 844], [360, 640]]) {
  await p.setViewportSize({ width, height });
  for (const K of kodai) {
    const bandymai = (await import(`../../src/pamokos/${K.toLowerCase()}/klaidos.bandymai.js`)).default, nukirpta = []; let zemiausia = 0, n = 0;
    await p.goto(adr); await p.waitForSelector('#pam-' + K); await p.click('#pam-' + K); await p.waitForTimeout(250);
    for (const [id, z, vs, pat] of bandymai) {
      const r = await p.evaluate(async ([z, vs, pat]) => {
        mokykla.eik('pats'); for (let i = 0; i < 300 && mokykla.eiga.zingsnis() && mokykla.eiga.zingsnis().z.id !== z; i++) mokykla.daryk(mokykla.eiga.zingsnis().v);
        if (pat) Object.assign(mokykla.eiga.s, structuredClone(pat)); for (const [d, t, kiek, t2] of vs) mokykla.daryk({ d, t, kiek, t2 }); await new Promise((r) => setTimeout(r, 60));
        const kort = document.querySelector('#zinia .kls:has(details[open])'); if (!kort || document.querySelector('#langas').open) return null; // kritinė klaida rodoma atskirame lange
        const sc = document.querySelector('#scena').getBoundingClientRect(), virsuje = [...document.querySelectorAll('#zinia>div')].map((e) => (e.getBoundingClientRect().bottom - sc.top) / sc.height);
        const pasiekiamas = (e) => { const q = e.getBoundingClientRect(); return document.elementFromPoint(q.x + q.width / 2, q.y + q.height / 2) === e && q.bottom <= innerHeight; };
        return { virsuje: Math.max(0, ...virsuje), gerai: [...kort.querySelectorAll('details[open] button')].every(pasiekiamas) };
      }, [z, vs, pat]);
      if (r) { n++; zemiausia = Math.max(zemiausia, r.virsuje); if (!r.gerai) nukirpta.push(id); }
    }
    blogai += nukirpta.length; console.log(`${width}×${height} ${K} kortelių: ${n}, viršutinės žinutės iki ${Math.round(zemiausia * 100)} % vaizdo, nepasiekiami mygtukai: ${nukirpta.join(', ') || '–'}`);
  }
}
console.log('blogai:', blogai, 'konsolė:', p.kl.length ? p.kl : 'švari'); await b.close(); process.exit(blogai || p.kl.length ? 1 : 0);
