# MOKYKLA – būsena (2026-12-28, 09:40 UTC)

**S1 ir E1 galima bandyti:** `mokykla.html` šakoje `kurimas` (vienas failas, be interneto).
**S2 (vamzdžių jungtys) ir E2 (kištukinis lizdas) galima bandyti, bet sąraše dar nerodomos:** `npm ci`, `npm run visos`, tada atidaryti `kadrai/visos.html`.

Ištaisyta pagal Naujoką (S1, bet galioja visoms pamokoms):
- M1–M4: ventilis užsisuka ir tuščiomis rankomis; aišku, kas rankoje („rankoje“ / „imk šitą“); „aklė“ paaiškinta; paveikslėliai piešiami iš anksto.
- M5–M14: „Atidėti“; matyti, kiek pasukta; jungtis iš arti; nuolydis paaiškintas; „Palaukti“ mygtukas; reikalingas daiktas atslenka į ekraną; „Baigiau“ rodo tik, kiek liko (sąrašas −5).
- M15 (stabdė): E1 tekstas sako uždengti pilką galą atskiru gnybtu; juosta ant jo tik paaiškina, o „pavojinga klaida“ būna tik juosta sujungus du laidus.
- M16–M23: automatas spaudžiamas ir be „Rankų“; „Virtuvė“ nebenukirpta; laidų ir gnybtų vardai matomi be pelės, taškai nedengia L ir N; telefone automatų vardai prie taškų, slenkančių juostų kraštas išblukintas; klaviatūros rėmelis mėlynas; grįžus parašoma, kad vėlesnis darbas išliko.
Ištaisyta pagal Kokybę (`tests/kokybe-radiniai.mjs` – 5 iš 5):
- 1 (kritinė, sauga): E1 „Gedimas“ užuomina nebeveda prie laidų su įtampa; saugos žingsniai baigti tik baigus ir patikrinus darbą.
- 2–5: pagalba nebesisuka ratu E1 ir S1; ardant dugno vožtuvą pilname praustuve vanduo išbėga (nauja klaida). Pamokos nebaigsi palikęs atsuktą maišytuvą ar išjungtą automatą.

Patikrinta: `npm test`; S1, E1, S2 ir E2 nuo pradžios iki galo tikrais mygtukais 1440 ir 390 px; visos klaidos (S1 – 23, E1 – 18, S2 – 21, E2 – 22) parodo pasekmę, priežastį ir taisymą; klaviatūra, tempimas, atkūrimas; konsolė švari.
Nepatikrinta: S2 ir E2 su Naujoku; kadrai per sekundę ir 3D laikas tikrame įrenginyje; ekrano skaitytuvai; meistro peržiūra.

Sprendimai (savininkas nepasiekiamas):
- Paslėpta klaida parodoma, kai pasireiškia bandant arba spaudus „Baigiau“ – kaip tikrovėje.
- Tik sistemos šriftai: OFL licencija pagal CLAUDE.md neleidžiama.
- S2 „A sistema“ ir „B sistema“ – išgalvoti pavadinimai, kad nereklamuotume gamintojų.

→ NAUJOKAS: po S1 ir E1 prašau pabandyti S2 ir E2 iš `kadrai/visos.html`.
→ KOKYBĖ: E2 „nepatempta“ ištaisyta – pagalba liepia išimti mechanizmą ir patempti laidus. Ačiū.
