// Naujoko keliai: spaudžiama tiesiai į vaizdą, dar nepaėmus daikto
import { atidaryk } from './atidaryk.mjs';
const { b, p } = await atidaryk(); let bl = 0; const tik = (x, k) => { console.log((x ? 'gerai ' : 'BLOGAI ') + k); if (!x) bl++; };
await p.click('#pam-S1'); await p.evaluate(() => mokykla.eik('pagalba')); await p.waitForTimeout(400); await p.click('[data-zona=ventiliai]'); await p.waitForTimeout(400);
const vt = (t) => p.evaluate((t) => { const o = {}; mokykla.sc.kamera.updateMatrixWorld(); mokykla.sc.ekrane(mokykla.vaizdas().taskas(t, mokykla.eiga.s), o); const r = document.querySelector('#scena').getBoundingClientRect(); return [o.x + r.left, o.y + r.top]; }, t);
await p.mouse.click(...await vt('ventK')); await p.waitForTimeout(300); tik(await p.evaluate(() => mokykla.eiga.s.vent.K === 0), 'tuščiomis rankomis paspaustas ventilis užsisuka');
tik(await p.evaluate(() => document.querySelector('#d-rankos .zyma')?.textContent) === 'rankoje', 'matyti, kas rankoje');
await p.click('#d-plovimo'); tik(await p.evaluate(() => [...document.querySelectorAll('.zyma')].map((e) => e.textContent).sort().join()) === 'imk šitą,rankoje', 'laikomas ir reikalingas daiktas skiriasi užrašu');
await p.evaluate(() => mokykla.imti(null)); await p.evaluate(() => { while (mokykla.eiga.zingsnis().v.d === 'rankos') mokykla.daryk(mokykla.eiga.zingsnis().v); mokykla.imti(null); }); await p.mouse.click(700, 500); tik(/Rankoje nieko nėra. Pirma paimk/.test(await p.textContent('#zinia')), 'pasakoma, ką paimti: ' + await p.textContent('#zinia'));
if (process.argv[2]) await p.screenshot({ path: process.argv[2] }); tik(!p.kl.length, 'konsolė švari ' + p.kl.join()); await b.close(); process.exit(bl ? 1 : 0);
