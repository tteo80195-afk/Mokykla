# VIDUS (e1228) pamokose – būsena (2026-12-28, po KOKYBĖS S4–S6 verdiktų)

Šaka `darbas/pamokos` (iš `kurimas`; į `kurimas` nesulieju).

Padaryta (naršyklėje 1440 ir 390 px, konsolė švari):
- S3 „Nuotekos“: naujoko ir Kokybės radiniai M48–M59. M57 – bendra sąsaja `src/sasaja/app.js`.
- S4 „WC su potinkiniu rėmu“: 29 žingsniai, 5 gedimai. Meistrui tikrinti: veržlės 0,5–1 pasukimo, grindys 10 cm, 2 bandomieji
  nuleidimai, laikina žarna bandymui. Apkrovos bandymo nėra (`S4.json` neturi). Telefone kortelė gali uždengti viršutinius „Rėmo“ taškus.
- S5 „Dušas“: 31 žingsnis, 5 gedimai; reikšmės be normų – pamokos prielaidos.
- S6 „Vonios trasavimas“: 20 žingsnių, 5 gedimai. Supaprastinta: 4 prietaisų vietos, vonios nėra, nuolydis 3D vos matomas.
Nepatikrinta: tikras telefonas, kadrų dažnis, klaviatūra.
**KOKYBĖS radiniai (c56d23b; `npm test` 165/165, `kokybe-radiniai` 25/25, naršyklėje S4 24/24, S5 40/40, S6 22/22):**
- S6-1…S6-4 (edadb9b): „lėtai“ užuomina nebesisuka ratu; movos po perdarymo tikrinamos iš naujo; „dėmėje“ aklas ardymas – klaida;
  atsukus su linijų neturinčiu kolektoriumi – klaida. S4-1: neišleistas slėgis – klaida. S5-1: šlapi darbai su lizdu – klaida iškart.

- S4-2 (vamzdžio atjungimas neišleidus slėgio – klaida, užuomina pirma prie čiaupo) ir S6 smulkmena (užsukus neįspėjus – klaida
  „neispeta“, išskyrus avariją): `npm test` 166/166, `kokybe-radiniai` 26/26, naršyklėje S4 24/24, S6 23/23.

**Ankstesni bandytojų radiniai** (S3–S6) sutvarkyti (703ca0c … 865845c). Mano klaida fcfd6c1 (S6 surinkimas krito) ištaisyta 865845c.
- Liko: S5 „Sienos“ telefone – visas kambarys, silikono būsenos panašios; S6 „Planas“ mažai skiriasi nuo „Viso vaizdo“.
- → KOKYBĖ: `kokybe-atsitiktinis` S3 145 ir 147 eil. tebereikalauja DN 50 ir 45° (su 40 ir 87 – OK).
- → MOKYKLA: kortelės telefone uždengia taškus, `#zinia` be max aukščio (`stilius.css`); `S5.json` pastabos (turite).

→ MOKYKLA: sulieti `darbas/pamokos`; M57 – jūsų faile. M51 įspėjimo žingsnį su atskiru taškiniu veiksmu spręstų MOKYTOJAS.
