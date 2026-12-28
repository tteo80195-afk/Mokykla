// Pamokos variklis: be DOM ir be 3D, todėl visą pamoką galima pereiti su node.
export const BALAI = { klaida: 8, uzuomina: 5, iskaita: 80 };
export const klonas = (o) => structuredClone(o);

// Pereina pamoką teisingu keliu nuo duotos būsenos. Naudoja „Pamatai“, testai ir gedimų paruošimas.
export function kelias(logika, s, zingsniai = logika.zingsniai, riba = 300) {
  const veiksmai = [];
  for (const z of zingsniai) while (!z.atlikta(s)) {
    if (veiksmai.length > riba) throw new Error('Užstrigta žingsnyje ' + z.id);
    const v = z.kitas(s), r = logika.atlikti(s, v);
    const blogai = r.ivykiai.find((i) => i.tipas === 'negalima' || i.tipas === 'klaida');
    if (blogai) throw new Error(`Žingsnis ${z.id}: ${JSON.stringify(v)} → ${blogai.id || blogai.tekstas}`);
    veiksmai.push({ v, zingsnis: z.id }); s = r.s;
  }
  return { s, veiksmai };
}

export class Eiga {
  // rezimas: 'pamatai' | 'pagalba' | 'pats' | 'gedimas'
  constructor(logika, rezimas, { gedimas = null, pradine = null } = {}) {
    this.logika = logika; this.rezimas = rezimas; this.gedimas = gedimas;
    this.pirma = pradine || (gedimas ? gedimas.paruosti(klonas(baigtaBusena(logika))) : logika.pradine());
    // gedimo, kurį paliko kitas, pasekmės mokiniui neskaičiuojamos kaip jo klaidos
    this.paveldetos = new Set(gedimas ? logika.bukle(this.pirma) : []);
    this.isNaujo();
  }
  isNaujo() {
    this.s = klonas(this.pirma); this.istorija = []; this.klaidos = new Map(); this.uzuominos = 0; this.kritine = null; this.stabdo = null; this.baigta = false; this.veiksmu = 0;
  }
  get zingsniai() { return this.gedimas ? this.gedimas.zingsniai : this.logika.zingsniai; }
  zingsnis() { const nr = this.zingsniai.findIndex((z) => !z.atlikta(this.s)); return nr < 0 ? null : { nr, z: this.zingsniai[nr], v: this.zingsniai[nr].kitas(this.s) }; }
  daryk(v) {
    if (this.stabdo) return { ivykiai: [] };
    const pries = new Set(this.logika.bukle(this.s)), r = this.logika.atlikti(this.s, v), ivykiai = r.ivykiai.map((i) => (i.tipas === 'klaida' && this.paveldetos.has(i.id) && pries.has(i.id) ? { ...i, tipas: 'pasekme', tekstas: i.rodmuo || this.logika.klaidos[i.id].pasekme } : i));
    if (ivykiai.some((i) => i.tipas === 'negalima')) return { ivykiai: ivykiai.map((i) => ({ ...i })) };
    this.istorija.push(this.s); if (this.istorija.length > 400) this.istorija.shift();
    this.s = r.s; this.veiksmu++;
    // su pagalba paslėpta klaida parodoma iš karto, savarankiškai – tik kai pasireiškia
    if (this.rezimas === 'pagalba') for (const id of this.logika.bukle(this.s)) if (!pries.has(id) && !ivykiai.some((i) => i.id === id)) ivykiai.push({ tipas: 'klaida', id, pastebeta: true });
    for (const i of ivykiai) if (i.tipas === 'klaida') this.uzrasyk(i);
    const kl = ivykiai.find((i) => i.tipas === 'klaida');
    if (kl && (this.logika.klaidos[kl.id].kritine || this.rezimas === 'pagalba')) this.stabdo = kl;
    return { ivykiai };
  }
  uzrasyk(i) {
    const a = this.logika.klaidos[i.id]; if (!a) throw new Error('Neaprašyta klaida ' + i.id);
    this.klaidos.set(i.id, (this.klaidos.get(i.id) || 0) + 1); if (a.kritine) this.kritine = i.id;
  }
  galimaAtgal() { return this.istorija.length > 0; }
  atgal() { if (!this.istorija.length) return false; this.s = this.istorija.pop(); this.stabdo = null; return true; }
  tesk() { this.stabdo = null; } // savarankiškai: taisyti neatsukant
  uzuomina() { if (this.uzuomBus !== this.s) this.uzuominos++; this.uzuomBus = this.s; return this.zingsnis(); }
  balas() { return Math.max(0, 100 - BALAI.klaida * this.klaidos.size - BALAI.uzuomina * this.uzuominos); }
  // „Baigiau“: kas dar neatlikta ir kokios paslėptos klaidos liko
  vertinti() {
    const truksta = this.zingsniai.filter((z) => !z.atlikta(this.s)), liko = this.logika.bukle(this.s).filter((id) => !this.logika.ispejimai?.includes(id));
    // pavojus, kurį pamoka paliko pradžioje ir kurio mokinys dar neištaisė, yra neatliktas darbas, ne jo klaida
    const nuoPradziu = new Set(this.gedimas ? [] : this.logika.bukle(this.logika.pradine())), buvo = [...this.istorija, this.s].map((q) => (nuoPradziu.size ? this.logika.bukle(q) : []));
    for (const id of liko) if (!this.paveldetos.has(id) && !(nuoPradziu.has(id) && !this.klaidos.has(id) && buvo.every((b) => b.includes(id)))) this.uzrasyk({ id });
    const balas = this.balas(); this.baigta = !truksta.length && !liko.length;
    return { balas, truksta, liko, kritine: this.kritine, iskaityta: this.baigta && !this.kritine && balas >= BALAI.iskaita, klaidos: [...this.klaidos.keys()], uzuominos: this.uzuominos };
  }
}
const _baigta = new WeakMap();
export function baigtaBusena(logika) { if (!_baigta.has(logika)) _baigta.set(logika, kelias(logika, logika.pradine()).s); return _baigta.get(logika); }
