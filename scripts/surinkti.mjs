// Surenka vieną failą mokykla.html
import { build } from 'esbuild'; import { readFileSync, writeFileSync } from 'fs';
const r = await build({ entryPoints: ['src/sasaja/app.js'], bundle: true, write: false, format: 'iife', minify: true, legalComments: 'inline', charset: 'utf8', target: 'es2022', loader: { '.json': 'json' } });
const js = r.outputFiles[0].text.replace(/<\/script/g, '<\\/script'), css = readFileSync('src/sasaja/stilius.css', 'utf8');
const html = readFileSync('src/sasaja/puslapis.html', 'utf8').replace('/*CSS*/', () => css).replace('/*JS*/', () => js);
writeFileSync('mokykla.html', html); console.log('mokykla.html', Math.round(html.length / 1024) + ' KB');
