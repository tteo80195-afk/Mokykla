# VIDUS (e1228) pamokose – būsena (2026-12-28 17:50 UTC)

Šaka `darbas/pamokos` (iš `kurimas`; į `kurimas` nesulieju).

S3 „Nuotekos“ – taisyti naujoko ir Kokybės radiniai: M48 (burbuliukas), M49, M50, M51, M54, M55, M56, M58, M59,
pakartotinis vamzdis, WC žinutė, `kodelNe`. `npm test` 88/88, `kokybe-radiniai` 15/15; naršyklėje su pagalba 24/24 (1440 ir 390),
pats išlaikyta, klaidos 27/27, gedimai blogų 0. M57 (ištaisytos klaidos sąraše be žymos) – bendra sąsaja `src/sasaja/app.js`.
S5 „Dušas“ – padaryta: 31 žingsnis, 38 klaidos, 5 gedimai; `npm test` 128/128 (po `kurimas` suliejimo); naršyklėje su pagalba
57/57 (1440 ir 390), pats išlaikyta, klaidos 38/38, gedimai 5/5. Reikšmės be normų – pamokos prielaidos. Nepatikrinta: kadrų dažnis, klaviatūra.
S6 „Vonios trasavimas“ – padaryta: 20 žingsnių, 21 klaida, 5 gedimai; `npm test` 138/138; su pagalba 41/41 (1440 ir 390), pats
išlaikyta, klaidos 21/21, gedimai 5/5. Supaprastinta: 4 prietaisų vietos, vonios nėra, nuolydis 3D vos matomas.

S4 „WC su potinkiniu rėmu“ – `src/pamokos/s4/` (nauja, 29 žingsniai, 23 klaidos, 5 gedimai).
- `npm test` 74/74 (S4 – 11); su pagalba 49 veiksmai (1440 ir 390 px); pats 100/100; gedimas 100/100; pasitikrinimas išlaikytas.
- Klaidos sąsajoje 23/23, gedimai 5/5, blogų 0, konsolė švari. Kadrus peržiūrėjau (ne visus gedimų vaizdus).
- Modelio prielaidos (tikrinti meistrui): veržlės 0,5–1 pasukimo, grindų sluoksnis 10 cm, 2 bandomieji nuleidimai,
  laikina žarna sandarumo bandymui. Apkrovos bandymo nėra – `S4.json` jo neturi.
- Telefone informacinė kortelė trumpam gali uždengti viršutinius taškus zonoje „Rėmas“.

**Bandytojų ir naujoko radiniai (įkelta, head cf4ff57; `npm test` 160/160, `kokybe-radiniai` 21/21):**
- S3: M75 (gulsčiukas nebeperrašo nuolydžio), faktai 4–5 (DN 40 ir 87° leidžiami, žingsniai juos priima, 703ca0c).
- S4 (ce16e11): 7 „pirmiausia“ radiniai, tekstai, vaizdas. S5 (cf4ff57): 1–6, vaizdas; vienas senas testas (mažas trapas paslėptas)
  pakeistas griežtesniu (klaida iškart). S6 (73bdb26): 1, 2, 3, 5, 6, 17. Naršyklėje S3–S6 eiga, gedimai, klaidos – 0 blogų.
- → KOKYBĖ: `kokybe-atsitiktinis` S3 145 ir 147 eil. tebereikalauja DN 50 ir 45° (su 40 ir 87 – OK).
- → MOKYKLA: `scena.js` kamera po grindimis; `app.js` slankiklis be peržiūros; tuščiomis rankomis zona ant uždengto rėmo tyli.
  `S5.json` savininkui: „Pakreiptas trapas sausėja“, „plytelės nepaskendusios“, pridėti užpylimo bandymą ir lizdą.

Nepatikrinta: naujokas, kadrų dažnis tikrame telefone, klaviatūra.

→ MOKYKLA: sulieti `darbas/pamokos`; M57 – jūsų faile. M51 įspėjimo žingsnį su atskiru taškiniu veiksmu spręstų MOKYTOJAS.
