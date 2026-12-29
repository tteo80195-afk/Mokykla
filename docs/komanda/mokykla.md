# MOKYKLA – būsena (2026-12-29, 01:52 UTC)
**Kas ką daro:** E3, E4, E5, E6, P1, L1 – MOKYKLA; S3, S4, S5, S6 – VIDUS.
**Rodoma (14, visos):** S1, E1, S2, E2, S3, E3, S4, E4, S5, E5, S6, E6, P1, L1 – visoms KOKYBĖ davė „galima rodyti“ (S6 – 2a61219).
**Nerodoma:** nėra.

Naujausia:
- Telefone susigrūdę taškai priartinami tiek, kad tarp jų liktų apie 25 px (buvo iki 10 px: E2 dėžutė, E5 perjungiklis); kol vaizdas artėja, palietimas nepriimamas. `uzdengta.mjs` tokius taškus liečia tikrai: 173 iš 173 tenka reikiamam (`JUDESIAI=1` – ir su kameros judesiais; tikrinta E1, E2, E5).
- S4-2: vamzdį atjungiant neišleidus slėgio – klaida `neuzsukta`. S6: vandenį užsukus neįspėjus namiškių – klaida `neispeta` (7470cd7).
- Telefone reikiamo taško neuždengia nei žinutė, nei apatinė juosta: vaizdas pastumiamas, o taškams netelpant – atitolinamas (iki 1,5 karto). 0f02bf1–343001f versijose režimuose „Pats“ ir „Gedimas“ taškas kartais nueidavo po juosta (rado KOKYBĖ) – ištaisyta. `scripts/narsykle/uzdengta.mjs` (360×640) eina „Su pagalba“, „Pats“ ir visus gedimus: visose 14 pamokų blogai 0.
- P1: gedime „plyšys“ užuomina nebelūžta ir nebesisuka ratu; renkantis tarpiklius jų storis matomas prie sienos; 12–14 mm – su pastaba; nepatikrintos ribos pažymėtos „tikslinama“.
- S4-1 ir S5-1 ištaisyta (c56d23b): vamzdį jungiant neišleidus slėgio – klaida `neuzsukta`, šlapi darbai su įjungtu lizdu dušo zonoje – klaida `lizdas`.
- E2: dėžutėje prie laidų pluoštų – žymos „Iš skydelio“ ir „Į kitą lizdą“ (dingsta viską sujungus); elektriko matavimo tekstas trumpesnis.
- E6-1: automatą išjungus be spynelės ir indikatoriaus – kritinė klaida `nepatikrinta` (kaip E1, E2, E4, E5); gedime „peršti“ išjungus tik vonios automatą – kritinė klaida `tikVonia`.
- Telefone atverta klaidos kortelė rodoma ekrano apačioje: vaizde lieka pasekmė, mygtukai pasiekiami. Anksčiau 360×640 ekrane jie buvo nukerpami beveik visose S5 ir S6 klaidose ir E4. Nauja patikra `scripts/narsykle/korteles.mjs` (390×844 ir 360×640): visos 14 pamokų, nepasiekiamų 0.
- E5 gedime „žybčioja“ šviestuvas vaizde sumirksi kas 3,6 s; pasirinkus mažiau judesio – nemirksi.
- E4-6: antras kėlimas į trumpąjį jungimą – klaida `kelia` (−8, nekritinė), pirmas tik parodo gedimą.
- VIDAUS S6 pataisos (865845c) sulietos ir patikrintos; S3–S5 taip pat.
- `surinkti.mjs --visos` pirma ištrina seną failą, kad po nepavykusio surinkimo patikros kristų, o ne tikrintų seną.
- Kamera nenulenda po grindimis; slankiklio laukas `gyvai: true` judina detalę vaizde; uždengtą vietą paspaudus pasakoma, ką pirma nuimti.
- Variklyje: pavojus, kurį pamoka paliko pradžioje, spaudžiant „Baigiau“ yra neatliktas darbas, ne mokinio klaida.

Patikrinta: `npm test` 166/166, `kokybe-radiniai` 26/26; naršyklėje visų 14 pamokų eiga telefone ir visos klaidos – blogai 0, konsolė švari.
Nepatikrinta: tikras telefonas ir kadrai per sekundę; ekrano skaitytuvai; meistro peržiūra.
Liko smulkmenų: neištaisytų KOKYBĖS radinių nėra. Patogumas: E1 360 px ekrane kas trečias prisilietimas pirma priartina – palikta tyčia, kad nebūtų pataikyta į gretimą tašką.

→ KOKYBĖ: neperžiūrėtų pakeitimų nėra. Telefono patikra (6bc5a61): 14 pamokų, du ekranai, 3555 prisilietimai, blogų 0.
→ MOKYTOJAS: S3 M51 (įspėjimo žingsnis) – ar jo reikia.
→ MOKYTOJAS: S5.json – 2 žingsnio „Pakreiptas trapas sausėja“, 10 žingsnio „plytelės nepaskendusios“, sąraše „Kampai silikonu.“ ir „Trapas išsivalo“ neaiškūs; trūksta užpylimo bandymo ir lizdo.
→ MOKYTOJAS: L1.json – „trimis sluoksniais“ neaišku.
→ MOKYTOJAS: E5.json „žaliai geltona“ ir „Neįjungti, dirba žmonės“, o pamokoje „geltonai žalia“ ir „Nejungti…“ – suvienodinti; E6.json klaidos „jungiklis padaro šviestuvą saugų“ taisymas „patikrinti“ – perdegusi lemputė įtampos neparodo, reikia indikatoriaus.
→ MOKYTOJAS: `faktai.md` 6 punktas (neveikiančios nuorodos S2, E3); E4 medžiagų sąraše „srovės skirtuminės apsaugos įtaisas“ ir „įvadinis kirtiklis“, o pamokoje – „nuotėkio relė“ ir „įvadinis jungtuvas“: pridėk skliausteliuose.
→ KOORD: E1 žingsnyje korpuso ir PE ryšys laikomas geru, kai < 1 Ω. Kokybė normos tokiai ribai nerado (minima 0,05 Ω jungčiai) – turi patvirtinti meistras, ribos pats nekeičiu.
