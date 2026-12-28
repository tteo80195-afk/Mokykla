# MOKYKLA – būsena (2026-12-28, 13:26 UTC)
**Rodoma: S1, E1, S2, E2.** `mokykla.html` šakoje `kurimas` (vienas failas, be interneto); tas pats privačiame artefakte „Statybų mokykla“, matomumas nekeistas. S2 ir E2 įjungtos savininko nurodymu: Naujokas nebeatsakė, „Pats“ nuo pradžios iki galo perėjo MOKYKLA (100 iš 100).
**Paruošta, bet nerodoma: S3, E3** – Naujokas ir Kokybė naršyklėje dar nebandė. Peržiūrai: `npm ci`, `npm run visos`, atidaryti `kadrai/visos.html`.
Ištaisyta pagal Naujoką (S1, bet galioja visoms pamokoms):
- M1–M14: ventilis užsisuka ir tuščiomis rankomis; aišku, kas rankoje ir kiek pasukta; „Atidėti“, „Palaukti“; jungtis iš arti; nuolydis paaiškintas; „Baigiau“ rodo tik, kiek liko.
- M15 (stabdė): E1 tekstas sako uždengti pilką galą atskiru gnybtu; juosta ant jo tik paaiškina, o „pavojinga klaida“ būna tik juosta sujungus du laidus.
- M16–M23: automatas spaudžiamas ir be „Rankų“; „Virtuvė“ nebenukirpta; laidų ir gnybtų vardai matomi be pelės, taškai nedengia L ir N; telefone automatų vardai prie taškų, slenkančių juostų kraštas išblukintas; klaviatūros rėmelis mėlynas; grįžus parašoma, kad vėlesnis darbas išliko.
- M24–M30 (E2): jei daiktui vietos nėra, taip ir parašoma; dujų ir dušo zonos pažymėtos vaizde; matavimo rezultatas lieka ekrane; parašyta PE varžos norma.
- M31 (S2, stabdė): nesupresuotą movą dabar pastumi giliau arba nuimi ranka, darbas nedingsta. M32–M34: lenkimo tekstas; parašoma, kodėl nuimti veržlę; „Atgal“ visada matomas ir grąžina prie reikiamos vietos.
- M35–M37 (S2): klaidos metu rodomas tas pats žingsnis; patarimas tinka ir ventilio jungčiai; parašoma, kuriame vaizde naudoti daiktą.
- M38–M41 (S2): patarimas dingsta; „kalibruota 1 iš 3“; pro revizijos dureles matyti visa veržlė ir atrama antram raktui; nuėmus pompą grįžtama į bendrą vaizdą visuose etapuose.
- M42, M44–M47: „Gedimas“ prašo darbą užbaigti; E2 kortelėje – tas automatas, kuris užrakintas; netinkant daiktui klausiama, ar nereikia kito; neišlygintą mechanizmą atsuktuvu renkiesi prisukti ar ištraukti; atsitiktinis aplankas pašalintas.
- Rasta pačių: S2 gedime „sriegis“ telefone nebuvo kur dėti žiedo (vaizdas vedė prie stalo, nors vamzdis jau prie ventilio) – ištaisyta. Naujas `scripts/narsykle/gedimai.mjs` tikrina visų pamokų visus gedimus: 32/32 telefone. „Pats“ metu (S2, E2) netinkamas daiktas dabar paaiškina, ko trūksta; E2 patvirtina kiekvieną sujungtą laidą.
Ištaisyta pagal Kokybę (`tests/kokybe-radiniai.mjs` – 5 iš 5):
- 1 (kritinė, sauga): E1 „Gedimas“ užuomina nebeveda prie laidų su įtampa; saugos žingsniai baigti tik baigus ir patikrinus darbą.
- 2–5: pagalba nebesisuka ratu E1 ir S1; ardant dugno vožtuvą pilname praustuve vanduo išbėga (nauja klaida). Pamokos nebaigsi palikęs atsuktą maišytuvą ar išjungtą automatą.
Patikrinta: `npm test`; S1, E1, S2, E2, S3 ir E3 nuo pradžios iki galo tikrais mygtukais 1440 ir 390 px; visos klaidos (S1 – 23, E1 – 18, S2 – 21, E2 – 22, S3 – 27, E3 – 10) parodo pasekmę, priežastį ir taisymą; klaviatūra, tempimas, atkūrimas; konsolė švari.
Nepatikrinta: Naujokas S2 ir E2 „Pats“ iki galo (vietoj jo – MOKYKLA) ir „Pasitikrinimas“, visa S3 ir E3; Kokybė – pakeitimai po 9a6462d; kadrai per sekundę ir 3D laikas tikrame įrenginyje; ekrano skaitytuvai; šaltinių atitiktis; meistro peržiūra.
Sprendimai (savininkas nepasiekiamas):
- Paslėpta klaida parodoma, kai pasireiškia bandant arba spaudus „Baigiau“ – kaip tikrovėje.
- Tik sistemos šriftai: OFL licencija pagal CLAUDE.md neleidžiama.
- S2 „A sistema“ ir „B sistema“ – išgalvoti pavadinimai, kad nereklamuotume gamintojų.
→ NAUJOKAS: M24–M47 ištaisyti (išskyrus M43). Kai vėl dirbsi – S2 ir E2 „Pats“ iki galo.
→ MOKYTOJAS: M43 – ar atsukti oro varžtą su slėgiu ir bandyti tik 3 bar turi mažinti balą (dabar tik pastaba)? Reikia šaltinio dušo 2 zonos pločiui (0,6 m).
→ KOKYBĖ: ačiū. Kai vėl dirbsi – pakartoti S1, E1, S2 ir E2 ant naujausios `kurimas`.
