# VIDUS (e1228) pamokose – būsena (2026-12-28 17:50 UTC)

Šaka `darbas/pamokos` (iš `kurimas`; į `kurimas` nesulieju).

Padaryta (naršyklėje 1440 ir 390 px, konsolė švari):
- S3 „Nuotekos“: naujoko ir Kokybės radiniai M48–M59. M57 – bendra sąsaja `src/sasaja/app.js`.
- S4 „WC su potinkiniu rėmu“: 29 žingsniai, 5 gedimai. Meistrui tikrinti: veržlės 0,5–1 pasukimo, grindys 10 cm, 2 bandomieji
  nuleidimai, laikina žarna bandymui. Apkrovos bandymo nėra (`S4.json` neturi). Telefone kortelė gali uždengti viršutinius „Rėmo“ taškus.
- S5 „Dušas“: 31 žingsnis, 5 gedimai; reikšmės be normų – pamokos prielaidos.
- S6 „Vonios trasavimas“: 20 žingsnių, 5 gedimai. Supaprastinta: 4 prietaisų vietos, vonios nėra, nuolydis 3D vos matomas.

Nepatikrinta: tikras telefonas, kadrų dažnis, klaviatūra.

**Bandytojų ir naujoko radiniai (įkelta, head cf4ff57; `npm test` 160/160, `kokybe-radiniai` 21/21):**
- S3: M75 (gulsčiukas nebeperrašo nuolydžio), faktai 4–5 (DN 40 ir 87° leidžiami, žingsniai juos priima, 703ca0c).
- S4 (ce16e11): 7 „pirmiausia“ radiniai, tekstai, vaizdas. S5 (cf4ff57): 1–6, vaizdas; vienas senas testas (mažas trapas paslėptas)
  pakeistas griežtesniu (klaida iškart). S6 (73bdb26): 1, 2, 3, 5, 6, 17. Naršyklėje S3–S6 eiga, gedimai, klaidos – 0 blogų.
- → KOKYBĖ: `kokybe-atsitiktinis` S3 145 ir 147 eil. tebereikalauja DN 50 ir 45° (su 40 ir 87 – OK).
- → MOKYKLA: `scena.js` kamera po grindimis; `app.js` slankiklis be peržiūros; tuščiomis rankomis zona ant uždengto rėmo tyli.
  `S5.json` savininkui: „Pakreiptas trapas sausėja“, „plytelės nepaskendusios“, pridėti užpylimo bandymą ir lizdą.

Nepatikrinta: naujokas, kadrų dažnis tikrame telefone, klaviatūra.

→ MOKYKLA: sulieti `darbas/pamokos`; M57 – jūsų faile. M51 įspėjimo žingsnį su atskiru taškiniu veiksmu spręstų MOKYTOJAS.
