// Bendra naršyklės pradžia bandymams: atidaro surinktą mokykla.html, renka konsolės pranešimus
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire('/')('playwright');
export const failas = fileURLToPath(new URL(process.env.VISOS ? '../../kadrai/visos.html' : '../../mokykla.html', import.meta.url));
export async function atidaryk({ mob = false, w = mob ? 390 : 1440, h = mob ? 844 : 900, ramu = true, greitai = false } = {}) {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: mob, isMobile: mob, reducedMotion: ramu ? 'reduce' : 'no-preference' }), p = await c.newPage(); p.kl = [];
  // „GPU stall“ – tik programinės vaizdo plokštės pranešimas ekrano kadro metu
  p.on('console', (m) => { if (!/GPU stall/.test(m.text())) p.kl.push(m.type() + ': ' + m.text()); }); p.on('pageerror', (e) => p.kl.push('KLAIDA ' + e.stack));
  await p.goto('file://' + failas); await p.waitForFunction(() => window.mokykla, null, { timeout: 20000 }); if (greitai) await p.evaluate(() => { mokykla.sc.r.setPixelRatio(0.25); mokykla.sc.reikia(true); }); // mažiau taškų – išdėstymas ir spaudimas tie patys
  await p.waitForTimeout(200); return { b, p };
}
