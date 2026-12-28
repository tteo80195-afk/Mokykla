// Kiekviena klaida sąsajoje: ar matoma pasekmė, paaiškinimas ir kelias atgal. node scripts/narsykle/klaidos.mjs S1 [kadrų aplankas]
import { atidaryk } from './atidaryk.mjs'; import { kelias } from '../../src/variklis/variklis.js';
const [, , kod, kadr] = process.argv, L = (await import(`../../src/pamokos/${kod.toLowerCase()}/logika.js`)).default, rasta = new Map();
const sar = (await import(`../../src/pamokos/${kod.toLowerCase()}/klaidos.bandymai.js`)).default, viso = Object.keys(L.klaidos).length;
for (const [id, z, v, pat] of sar) rasta.set(id, { s: { ...kelias(L, L.pradine(), L.zingsniai.slice(0, L.zingsniai.findIndex((q) => q.id === z))).s, ...pat }, v });
const { b, p } = await atidaryk({ mob: !!process.env.MOB, greitai: !kadr }); p.setDefaultTimeout(6000); await p.click('#pam-' + kod); let blogai = 0; const paslepta = [];
for (const [id, { s, v }] of rasta) {
  await p.evaluate(({ s }) => { mokykla.eik('pats'); mokykla.eiga.s = s; }, { s }); await p.evaluate((v) => { for (const [d, t, kiek, t2] of v) { if (mokykla.eiga.stabdo) break; mokykla.imti(d); mokykla.daryk({ d, t, ...(t2 && { t2 }), ...(kiek !== undefined && { kiek }) }); } }, v); if (await p.evaluate(() => !!mokykla.eiga.stabdo)) await p.waitForSelector('#langas[open]'); else await p.waitForTimeout(250);
  const k = L.klaidos[id], matau = () => p.evaluate(() => { const l = document.querySelector('#langas'); return { langas: l.open, kortele: !!document.querySelector('#zinia .kl'), t: (l.open ? l : document.querySelector('#zinia')).textContent }; }), turi = (t) => t.includes(k.pasekme) && t.includes(k.kodel) && t.includes(k.taisyti);
  let r = await matau(), kaip = 'iškart'; const foto = async () => { if (kadr) await p.screenshot({ path: `${kadr}/kl-${kod}-${id}.png` }); };
  if (!turi(r.t)) { kaip = 'baigus'; if (r.langas) { await p.click('#langas #grizti'); } await p.click('#baigiau'); r = { t: await p.textContent('#lenta'), langas: false }; paslepta.push(id); if (/^Išlaikyta/.test(r.t)) { blogai++; console.log('IŠLAIKYTA SU KLAIDA', id); } }
  await foto(); if (!turi(r.t) || (k.kritine && kaip === 'iškart' && !r.langas)) { blogai++; console.log('BLOGAI', id, JSON.stringify(v), r.t.slice(0, 200)); }
  if (kaip === 'iškart') { if (r.langas) await p.click('#grizti'); else await p.click('#zinia .kl button'); if (v.length === 1 && JSON.stringify(await p.evaluate(() => mokykla.eiga.s)) !== JSON.stringify(s)) { blogai++; console.log('ATGAL NEGRĄŽINO', id); } }
}
console.log(kod, 'klaidų parodyta', rasta.size, 'iš', viso, 'nerasta:', Object.keys(L.klaidos).filter((k) => !rasta.has(k)).join(', ') || '–', 'pasirodo tik bandant ar baigus:', paslepta.join(', ') || '–', '\nblogai:', blogai, 'konsolė:', p.kl.join('\n') || 'švari'); await b.close();
