// Detalių apžiūra iš arti: node scripts/apziura.mjs <failas.js> <išvesties aplankas>
// Failas eksportuoja rinkiniai = [{ vardas, kurk(), is:[x,y,z], i:[x,y,z] }]
import { build } from 'esbuild'; import { createRequire } from 'module'; import path from 'path';
const { chromium } = createRequire('/')('playwright');
const [f, out] = process.argv.slice(2);
const r = await build({ stdin: { contents: `import {Scena} from './src/trimate/scena.js'; import * as A from '${path.resolve(f)}'; window.S=new Scena(document.querySelector('canvas'),{ramu:true}); window.A=A; window.ok=1;`, resolveDir: process.cwd() }, bundle: true, write: false, format: 'iife', loader: { '.json': 'json' } });
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: { width: 900, height: 700 } });
p.on('console', (m) => console.log(m.type(), m.text())); p.on('pageerror', (e) => console.log('KLAIDA', e.message));
await p.setContent('<body style="margin:0"><div style="width:900px;height:700px"><canvas style="width:100%;height:100%"></canvas></div>');
await p.addScriptTag({ content: r.outputFiles[0].text });
const v = await p.evaluate(() => A.rinkiniai().map((x) => x.vardas));
for (let i = 0; i < v.length; i++) {
  await p.evaluate(async (i) => { const q = (window.R ||= A.rinkiniai())[i]; S.rodyk(q.kurk(), q.sviesa || {}); S.iZona(q, 0); for (let k = 0; k < 3; k++) await new Promise((r) => requestAnimationFrame(r)); }, i);
  await p.screenshot({ path: `${out}/${v[i]}.png` });
}
await b.close();
