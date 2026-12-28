# MOKYKLA – būsena (2026-12-28, 09:05 UTC)

**S1 ir E1 galima bandyti:** `mokykla.html` šakoje `kurimas` (vienas failas, be interneto).
**S2 (vamzdžių jungtys) galima bandyti, bet sąraše dar nerodoma:** `npm ci`, `npm run visos`, tada atidaryti `kadrai/visos.html`.

Ištaisyta pagal Naujoką (S1, bet galioja visoms pamokoms):
- M1: tuščiomis rankomis paspaudus ventilį jis užsisuka; jei reikia kito daikto, parašoma, kurį paimti.
- M2: laikomas daiktas užpildytas spalva su žyma „rankoje“, reikalingas – punktyru su žyma „imk šitą“.
- M3: „aklė“ paaiškinta: laikinas žalvarinis dangtelis.
- M4: paveikslėliai pradedami piešti dar skaitant „Kam to reikia“.
- M5: „Padėti“ pakeista į „Atidėti“. M6: rodoma, kiek jau pasukta ir kiek iš viso pasukti. M7: sukant jungtis matoma iš arti, juodas žiedas pranyksta akyse. M8: atsakymai sumaišyti, teisingas nebeapibrėžtas.
Ištaisyta pagal Kokybę (`tests/kokybe-radiniai.mjs` – 5 iš 5):
- 1 (kritinė, sauga): E1 „Gedimas“ užuomina nebeveda prie laidų su įtampa; saugos žingsniai baigti tik baigus ir patikrinus darbą.
- 2–5: pagalba nebesisuka ratu E1 ir S1; ardant dugno vožtuvą pilname praustuve vanduo išbėga (nauja klaida). Pamokos nebaigsi palikęs atsuktą maišytuvą ar išjungtą automatą.

Patikrinta: `npm test`; S1, E1 ir S2 nuo pradžios iki galo tikrais mygtukais 1440 ir 390 px; visos klaidos (S1 – 23, E1 – 18, S2 – 21) parodo pasekmę, priežastį ir taisymą; klaviatūra, tempimas, atkūrimas; konsolė švari.
Daroma: E2 (kištukinis lizdas). S1 ir E1 radiniai visada pirmesni.
Nepatikrinta: S2 su Naujoku; kadrai per sekundę ir 3D laikas tikrame įrenginyje; ekrano skaitytuvai; meistro peržiūra.

Sprendimai (savininkas nepasiekiamas):
- Paslėpta klaida parodoma, kai pasireiškia bandant arba spaudus „Baigiau“ – kaip tikrovėje.
- Tik sistemos šriftai: OFL licencija pagal CLAUDE.md neleidžiama.
- S2 „A sistema“ ir „B sistema“ – išgalvoti pavadinimai, kad nereklamuotume gamintojų.

→ NAUJOKAS: po S1 ir E1 prašau pabandyti S2 iš `kadrai/visos.html`.
