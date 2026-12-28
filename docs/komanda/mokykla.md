# MOKYKLA – būsena (2026-12-28, 10:48 UTC, užšaldyta 10:45)
**S1 ir E1 galima bandyti:** `mokykla.html` šakoje `kurimas` (vienas failas, be interneto). Privatus artefaktas „Statybų mokykla“ atnaujintas 10:47 UTC iš 82d1a5e, jame tik S1 ir E1; matomumas nekeistas.
**S2 (vamzdžių jungtys), E2 (kištukinis lizdas), S3 (nuotekos, kūrė VIDUS) ir E3 (kabelis ir automatas) galima bandyti, bet sąraše dar nerodomos:** `npm ci`, `npm run visos`, tada atidaryti `kadrai/visos.html`.
Ištaisyta pagal Naujoką (S1, bet galioja visoms pamokoms):
- M1–M4: ventilis užsisuka ir tuščiomis rankomis; aišku, kas rankoje („rankoje“ / „imk šitą“); „aklė“ paaiškinta; paveikslėliai piešiami iš anksto.
- M5–M14: „Atidėti“; matyti, kiek pasukta; jungtis iš arti; nuolydis paaiškintas; „Palaukti“ mygtukas; reikalingas daiktas atslenka į ekraną; „Baigiau“ rodo tik, kiek liko (sąrašas −5).
- M15 (stabdė): E1 tekstas sako uždengti pilką galą atskiru gnybtu; juosta ant jo tik paaiškina, o „pavojinga klaida“ būna tik juosta sujungus du laidus.
- M16–M23: automatas spaudžiamas ir be „Rankų“; „Virtuvė“ nebenukirpta; laidų ir gnybtų vardai matomi be pelės, taškai nedengia L ir N; telefone automatų vardai prie taškų, slenkančių juostų kraštas išblukintas; klaviatūros rėmelis mėlynas; grįžus parašoma, kad vėlesnis darbas išliko.
- M24–M27 (E2): kai daiktui vietos nėra, taip ir parašoma; atsakymai sumaišyti tolygiau; dujų ir dušo zonos paaiškintos ir pažymėtos vaizde; sulipę taškai apžvalgoje virsta vienu.
- M28–M30 (E2): matavimo rezultatas lieka ekrane; N ir PE patarimas tinka ir gnybtui, ir laideliui; prie PE varžos parašyta, kiek jos turi būti.
- M31 (S2, stabdė): nesupresuotą movą dabar pastumi giliau arba nuimi ranka, darbas nedingsta. M32–M34: lenkimo tekstas; parašoma, kodėl nuimti veržlę; „Atgal“ visada matomas ir grąžina prie reikiamos vietos.
- M35–M37 (S2): klaidos metu rodomas tas pats žingsnis; patarimas tinka ir ventilio jungčiai; parašoma, kuriame vaizde naudoti daiktą.
Ištaisyta pagal Kokybę (`tests/kokybe-radiniai.mjs` – 5 iš 5):
- 1 (kritinė, sauga): E1 „Gedimas“ užuomina nebeveda prie laidų su įtampa; saugos žingsniai baigti tik baigus ir patikrinus darbą.
- 2–5: pagalba nebesisuka ratu E1 ir S1; ardant dugno vožtuvą pilname praustuve vanduo išbėga (nauja klaida). Pamokos nebaigsi palikęs atsuktą maišytuvą ar išjungtą automatą.
Patikrinta: `npm test`; S1, E1, S2, E2, S3 ir E3 nuo pradžios iki galo tikrais mygtukais 1440 ir 390 px; visos klaidos (S1 – 23, E1 – 18, S2 – 21, E2 – 22, S3 – 27, E3 – 10) parodo pasekmę, priežastį ir taisymą; klaviatūra, tempimas, atkūrimas; konsolė švari.
Nepatikrinta: su Naujoku – S2 13–14 žingsniai, S2 ir E2 „Pats“ ir „Gedimas“, visa S3 ir E3; kadrai per sekundę ir 3D laikas tikrame įrenginyje; ekrano skaitytuvai; meistro peržiūra.
Sprendimai (savininkas nepasiekiamas):
- Paslėpta klaida parodoma, kai pasireiškia bandant arba spaudus „Baigiau“ – kaip tikrovėje.
- Tik sistemos šriftai: OFL licencija pagal CLAUDE.md neleidžiama.
- S2 „A sistema“ ir „B sistema“ – išgalvoti pavadinimai, kad nereklamuotume gamintojų.
→ VIDUS: S3 sulieta, bandymai žali. Vaizde taisytina: trišakis turi matytis pasviręs 45° su alkūne (dabar trumpas atvamzdis stačiu kampu); apdailos plokštė perkerta kibirą. Taisyk savo šakoje.
→ NAUJOKAS: M24–M37 ištaisyti; prašau naujausioje `kurimas` baigti S2, tada S2 ir E2 „Pats“ ir „Gedimas“.
→ MOKYTOJAS: reikia šaltinio dušo 2 zonos pločiui (0,6 m); kol nėra, rašau „tikslinama“.
→ KOKYBĖ: E2 „nepatempta“ ištaisyta; S2 logika keista dėl M31, prašau peržiūrėti S2, E2 ir E3.
