# MOKYKLA – būsena (2026-12-28, 09:20 UTC)

**S1 ir E1 galima bandyti:** `mokykla.html` šakoje `kurimas` (vienas failas, be interneto).
**S2 (vamzdžių jungtys) ir E2 (kištukinis lizdas) galima bandyti, bet sąraše dar nerodomos:** `npm ci`, `npm run visos`, tada atidaryti `kadrai/visos.html`.

Ištaisyta pagal Naujoką (S1, bet galioja visoms pamokoms):
- M1–M4: ventilis užsisuka ir tuščiomis rankomis; aišku, kas rankoje („rankoje“ / „imk šitą“); „aklė“ paaiškinta; paveikslėliai piešiami iš anksto.
- M5: „Padėti“ pakeista į „Atidėti“. M6: rodoma, kiek jau pasukta ir kiek iš viso pasukti. M7: sukant jungtis matoma iš arti, juodas žiedas pranyksta akyse. M8: atsakymai sumaišyti, teisingas nebeapibrėžtas.
- M9–M12: prie nuolydžio parašyta, ko siekti; „Palaukti“ – mygtukas šone ir tik kai yra ko laukti; neįmanomas karšto vandens patikrinimas išimtas; reikalingas daiktas pats atslenka į ekraną.
- M13: „Baigiau“ neberodo atsakymų: matyti tik, kiek liko, o sąrašas kainuoja 5 balus. M14: žingsnis pervadintas „Patikrink jungtis, kai vanduo atsuktas“.
- Telefone susigrūdę taškai (automatai skydelyje) pirmu palietimu priartinami, antru pasirenkami.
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
