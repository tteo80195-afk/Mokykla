// Surenka vieną failą mokykla.html. Su „--visos“ – kadrai/visos.html su dar nerodomomis pamokomis (tik bandymams, į repozitoriją nepatenka).
import { build } from 'esbuild'; import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'fs'; import { resolve } from 'path';
const visos = process.argv.includes('--visos');
if (visos) rmSync('kadrai/visos.html', { force: true }); // nesurinkus naršyklės patikros turi kristi, o ne imti seną failą
const priedas = { name: 'visos', setup: (b) => b.onResolve({ filter: /pamokos\/index\.js$/ }, () => ({ path: resolve('src/pamokos/visos.js') })) };
const r = await build({ entryPoints: ['src/sasaja/app.js'], bundle: true, write: false, format: 'iife', minify: true, legalComments: 'inline', charset: 'utf8', target: 'es2022', loader: { '.json': 'json' }, plugins: visos ? [priedas] : [] });
const js = r.outputFiles[0].text.replace(/<\/script/g, '<\\/script'), css = readFileSync('src/sasaja/stilius.css', 'utf8');
const html = readFileSync('src/sasaja/puslapis.html', 'utf8').replace('/*CSS*/', () => css).replace('/*JS*/', () => js);
const kur = visos ? 'kadrai/visos.html' : 'mokykla.html'; if (visos) mkdirSync('kadrai', { recursive: true });
writeFileSync(kur, html); console.log(kur, Math.round(html.length / 1024) + ' KB');
