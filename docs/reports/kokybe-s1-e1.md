# KOKYBĖ: galutinė pakartota patikra po pataisų (951d52b, su kurimas iki „E1, E2, E5: skydelis arčiau“), 2026-12-28 ~16:05 UTC

## Verdiktas: **S1, E1, S2, E2, S3, E3 galima rodyti**

| Pamoka | Rodyti? | Liko |
|---|---|---|
| S1 | galima | 2 reti užuominos atvejai (žemiau) |
| E1 | galima | R3, R4 ištaisyti |
| S2 | galima | R5, R6 ištaisyti |
| E2 | galima | R3, R7, R8 ištaisyti |
| S3 | galima | R9 (burbuliukas), R10 (pravala) ištaisyti |
| E3 | galima | R11 (tekstas) ištaisytas |

Žemiau esanti ankstesnė sekcija (su „ne“) galioja senesniam kodui; ji palikta dėl atkartojimo žingsnių.

Liko smulkmenos (tik S1, rasta atsitiktiniu testu, naršyklėje nebandyta):
- „Gedimas“ lėtai bėga: nuėmus sifoną ir vietoj jo prijungus tiesų vamzdį, užuomina siūlo sifono dugną, kurio nėra (2 kartai per 5000 epizodų, sėkla 1).
- Nuėmus žarnelę su atsuktu maišytuvu pagalba siūlo svirtį, kurios sąsaja nerodo (3–5 kartai per 5000, keliai > 20 veiksmų).
- Atkartoti: `node tests/kokybe-atsitiktinis.mjs S1 5000 1` (ir sėkla 7).

Patikrinta: `npm test` 95/95; `kokybe-radiniai.mjs` 15/15; atsitiktinis perrinkimas su savomis saugos taisyklėmis, 5000 epizodų, sėklos 1 ir 7 – E1, S2, E2, S3, E3 be pažeidimų; naršyklėje visos šešios, 1440 ir 390 px: abi dalys, `klaidos.mjs` (23, 18, 23, 22, 27, 10), `gedimai.mjs` – blogų 0, konsolė švari; `mokykla.html` atitinka šaltinius.

Nepatikrinta: E4, E5, E6, S4, P1, L1 naršyklėje; nauji „Baigta, kai“ tekstai ir pataisyti vaizdai akimis (kadrus žiūrėjau tik eaa3bf9); paskelbtas artefaktas; tikras telefonas; FPS; šaltinių ir normų atitiktis.

---

# KOKYBĖ: S1, E1, S2, E2, S3, E3 (kurimas d19765d), 2026-12-28 ~14:50 UTC

## Verdiktas

| Pamoka | Rodyti? | Kodėl |
|---|---|---|
| S1 (rodoma) | **galima** | 2 vidutinės užuominų klaidos (R1, R2), 2 smulkmenos |
| E1 (rodoma) | **ne, kol nepataisyta R3** | saugos eilę galima apeiti ir gauti 100 iš 100; R4 pagalba veda į kritinę klaidą |
| S2 (rodoma) | **ne** | R5 kritinė: bandymas „išlaikomas“ atjungta jungtimi, jungiama su 8,6 bar; R6 pagalba įstringa |
| E2 (rodoma) | **ne** | R3 saugos eilė; R7 pagalba įstringa; R8 smulkmena |
| S3 (nerodoma) | **ne** | R9 gulsčiuko burbuliukas rodo atvirkščiai (tai ir Naujoko M48); R10 smulkmena |
| E3 (nerodoma) | **galima** (po Naujoko bandymo) | tik tekstai: R11 |

„Ne“ E1 – griežtas vertinimas pagal STANDARTAS.md („Privaloma eilė … Praleidus – pamoka stabdoma“). Pataisa maža.

## Radiniai ir atkartojimas

`node tests/kokybe-radiniai.mjs` – 5/15: seni 5 laikosi, 10 naujų krenta (kiekvienas žemiau turi savo eilutę teste; R9, R11 – tekstas / piešinys).

- **R5 (S2, kritinė, naršyklėje patvirtinta).** „Pats“ → slėgio bandymo žingsnis → Rankos: užveržiama veržlė (atsukti) → Pompa 9 bar → Manometras du kartus: „Jungtys sausos. Bandymas išlaikytas“, nors vamzdis atjungtas ir galas atviras. Tada žiedas → Rankos: atvamzdis – vamzdis prijungiamas su 8,6 bar be klaidos. Pakartojus bandymą gaunama 100 iš 100.
- **R6 (S2, aukšta, naršyklėje).** „Su pagalba“, „Užmauk veržlę ir žiedą“: mova, vamzdis į movą, tada žiedas anksčiau už veržlę (be klaidos) → pagalba siūlo Rankos → vamzdžio galas, o taško nėra. Išeitis tik „Atgal“, „Iš naujo“ arba movą nuimti savo nuožiūra. Atsitiktinis testas: ~150 kartų per 5000 epizodų.
- **R7 (E2, aukšta, naršyklėje).** „Su pagalba“, „Sujunk laidus dėžutėje“: PE laidelį įkišti į lizdo ⏚ anksčiau, nei sujungtas dėžutėje (be klaidos) → pagalba siūlo PE gnybtą, kurio antrojo taško nėra. Tas pats su L ir N.
- **R3 (E1, E2, sauga, naršyklėje E1).** „Pats“: išjungti automatą → indikatorius (lizdas, L–N, L–PE, N–PE, lizdas) → tik tada spynelė → baigti darbą: „Išlaikyta 100 iš 100“. Taip pat praeina nuėmus spynelę po patikros ir uždėjus vėl, netikrinus iš naujo. Siūlymas: nuimant spynelę ar įjungiant automatą išvalyti patikrą, matavimus be spynelės neįskaityti.
- **R4 (E1, vidutinė, naršyklėje).** „Su pagalba“, „Uždaryk viską“: atsukti šviestuvo varžtus, viską uždėti, nuimti spynelę → pagalba liepia nuimti gaubtą → „Automatas neužrakintas“; po „Grįžti prieš klaidą“ siūlo tą patį. Ratą nutraukia tik pačiam uždėta spynelė.
- **R1 (S1 „Gedimas“, lėtai bėga, vidutinė).** Kibiras → Rankos: sifono veržlė (nuimamas visas sifonas) → užuomina rodo į sifono dugną, kurio nebėra; kad reikia pakabinti sifoną, nepasako.
- **R2 (S1 „Pats“, vidutinė).** Praleisti apatinę dugno vožtuvo tarpinę, pripilti praustuvą (laša) → „Užuomina“ liepia nusukti sifoną ir veržlę, neatidarius vožtuvo → potvynis, kritinė klaida. Su sėkla 1 – 104, su sėkla 7 – 110 kartų per 5000 epizodų.
- **R8 (E2, smulkmena).** Pamoką galima baigti palikus spynelę ant kito automato (ta grandinė lieka išjungta).
- **R9 (S3, vidutinė, fizika).** `src/pamokos/s3/piesiniai.js:5` `cx="${120 + x}"`: pakėlus praustuvo (kairį) galą burbuliukas eina į dešinę, tikrame gulsčiuke – į aukštesnį galą.
- **R10 (S3, smulkmena).** Gedimas „dangtelis“: pravalą nuimti neužsukus vandens galima be pasekmės (įsukti atgal – jau klaida, tad iki galo apeiti neišeina).
- **R11 (E3, smulkmena).** „Akimirksniu C16 išjungia tik nuo 160 A, o B16 – nuo 80 A“ prieštarauja tos pačios pamokos „B – nuo 3–5, C – nuo 5–10“: 80 ir 160 A yra garantuoto išjungimo ribos, ne „tik nuo“.

Dar smulkmenos:
- 390 px: kai rankoje yra daiktas, kitas paryškintas įrankis („imk šitą“) dažnai lieka už juostos krašto (`src/sasaja/app.js:135` paslenka tik tuščiomis rankomis; matyta S3, E3 kadruose).
- S1: po 15 min patikrinimo dar kartą paveržus sifono veržlę pamoka lieka baigta (`SVARIAI=1 node tests/kokybe-atsitiktinis.mjs S1 3000 1`).
- S1: nuėmus žarnelę su atsuktu maišytuvu pagalba siūlo „svirtį“, kurios sąsaja nerodo (tik atsitiktiniame teste, ilgas kelias).
- Įkeltas `mokykla.html` atsilieka nuo šaltinių: `npm run surinkti` pakeičia vieną MOKYTOJO sakinį („…pro angą matyti pati veržlė…“).

„Tikrinti“ (normų neišgalvoju, šaltinių netikrinau): E3 „lemputės prigęsta“ lizdų linijoje; E3 gedimo „šilta siena“ taisymas „grąžinti B16“ skamba, lyg automatą keistų pats mokinys; S3 oro vožtuvas vietoj vėdinimo virš stogo („kitas stovas vėdinamas“).

S3 ir E3 kadrai (1440 ir 390): kitas žingsnis aiškus, vidinių užrašų ir rašybos klaidų nepastebėta, mygtukai turinio ilgam neuždengia.

## Kas patikrinta

- `npm ci`, `npm test` 70/70.
- Atsitiktinis perrinkimas: po 5000 epizodų, sėklos 1 ir 7, visos šešios. Saugos ir pabaigos taisyklės dabar parašytos visoms (`tests/kokybe-atsitiktinis.mjs`); niekas nelūžta, neaprašytų klaidų nėra; E3 be pažeidimų. E4 papildomai tik bendra patikra be savų saugos taisyklių – nelūžta, pagalba pasiekia pabaigą.
- Naršyklėje tikrais mygtukais (`visos.html`), visos šešios, 1440 ir 390 px: abi dalys, `klaidos.mjs` (S1 23, E1 18, S2 23, E2 22, S3 27, E3 10) ir `gedimai.mjs` – perėjo, blogų 0, konsolė švari (testo 8 s laiko riba apkrautoje mašinoje per maža – leista su 40 s).
- Radiniai, patvirtinti ir naršyklėje: R3 (E1), R4, R5, R6, R7; R3 (E2) – tik logikoje.
- Nepatikrinta: E4 (ne šios užduoties), paskelbtas artefaktas, tikras telefonas, FPS, šaltinių atitiktis, R1, R2, R8, R10 naršyklėje (tik logikoje).

---

# KOKYBĖ: pakartota po `app.js` keitimo (kurimas 9a6462d), 2026-12-28 ~11:48 UTC

## S1 ir E1 galima skelbti. S2 ir E2 naršyklėje irgi pereina.

- S1, E1, S2, E2: abi dalys tikrais mygtukais 1440 ir 390 px – perėjo, konsolė švari.
- `klaidos.mjs`: S1 23/23, E1 18/18, S2 21/21, E2 22/22, blogų 0.
- `npm test` 63/63, `kokybe-radiniai.mjs` 5/5.
- Nepatikrinta: S3 ir E3 naršyklėje, paskelbto artefakto turinys, tikras telefonas, FPS, šaltinių atitiktis.

---

# KOKYBĖ: galutinė patikra po užšaldymo (kurimas f776dee), 2026-12-28 ~11:07 UTC

## S1 ir E1 galima skelbti.

- Naršyklėje tikrais mygtukais: S1 ir E1, abi dalys, 1440 ir 390 px – perėjo, konsolė švari (testo 8 s laiko riba apkrautoje mašinoje neužtenka – leista su 40 s; programa ta pati).
- Klaidos sąsajoje (`klaidos.mjs`): S1 23/23, E1 18/18, blogų 0.
- `tests/kokybe-radiniai.mjs` 5/5.
- `acaa074`: atsitiktinis perrinkimas S1, E1, S2, E2, S3, E3 po 1500 epizodų – be pažeidimų (saugos taisyklės savos tik S1 ir E1; kitoms – nelūžta, pagalba pasiekia pabaigą, klaidos aprašytos).
- Nepatikrinta: paskelbto privataus artefakto turinys, tikras telefonas, FPS, šaltinių atitiktis, S2/E2/S3/E3 naršyklėje.

---

# KOKYBĖ: pakartota po pataisų (kurimas 3cd5cb8), 2026-12-28 ~09:27 UTC

## Verdiktas: **S1 ir E1 galima skelbti** (logikos lygiu). Visi 5 radiniai ištaisyti.

- `node tests/kokybe-radiniai.mjs` – 5/5 (buvo 0/5). `npm test` – 52/52.
- `node tests/kokybe-atsitiktinis.mjs <S1|E1|S2|E2> 3000 1`: S1, E1, S2 – be pažeidimų; klaidų rūšių pasiekta 23/23, 14/18 (E1; nepasiekta beApsaugos, nematuota, nepatempta, neuzverzta – jas tikrina `klaidos.mjs`), 21/21.
- E2 (dar nerodoma), smulku: įstačius mechanizmą nepatempus laidų, „su pagalba“ nepasiūlo jo išimti ir patempti – veda pas elektriką, kur įrašoma „nepatempta“. Atitinka „paslėptos klaidos“ taisyklę; spręsti MOKYKLAI.
- Ankstesni „S2 lūžta / užstringa“ rezultatai buvo mano testo klaida (naudojau `kelias()`, kuris negrįžta į ankstesnį žingsnį); testas pataisytas, programa nekalta.
- Nepatikrinta šiame paleidime: naršyklė su `3cd5cb8` (tikri mygtukai) – bus po užšaldymo 10:45.

---

# Ankstesnis radinys: pamokos S1 ir E1 (kurimas 976235a), 2026-12-28 ~08:50 UTC

## Verdiktas: **E1 dar neskelbti** be 1 pataisos (saugos klaida). S1 – 3 vidutiniai radiniai.

Atkartoti: `node tests/kokybe-radiniai.mjs` (dabar 0/5, pataisius turi būti 5/5).

| # | Svarba | Radinys | Kaip atkartoti |
|---|---|---|---|
| 1 | **Kritinė (sauga)** | E1 „Gedimas“, visi 6 gedimai: kartą išjungus ir vėl įjungus automatą (natūralu tikrinant požymį) „Užuomina“ liepia **atsukti dėžutę / nuimti gaubtą su įtampa** → „Darbas sustabdytas: pavojinga klaida“. Saugos žingsniai laikomi atliktais, nes `atlikta()` priima `s.z.ijungta` (`e1/logika.js`, `atjungti`…`indPo`) | Gedimas → Rankos → automatas „Šviesa“ 2 kartus → Užuomina. Patvirtinta naršyklėje: `kadrai/e1-gedimas-uzuomina-itampa.jpg` |
| 2 | Vidutinė | E1 „Išbandyk“: išjungus automatą „su pagalba“ be galo siūlo klavišą ir niekada – įjungti automatą | pereiti iki „Išbandyk“, išjungti automatą |
| 3 | Vidutinė | S1 „pilnas“: užsukus ventilius (svirtis atsukta) pagalba be galo siūlo svirtį, neliepia atsukti vandens | žr. testą |
| 4 | Vidutinė | S1 gedimas „lėtai bėga“: atsukus maišytuvą užuomina liepia nusukti sifono dugną, programa atsako „Pirma uždaryk maišytuvą“ | Gedimas → svirtis → Užuomina |
| 5 | Vidutinė („kiekviena klaida turi pasekmę“) | S1: praustuve 8 l, nuimamas sifonas, dugno vožtuvo veržlė ir pats vožtuvas – jokios pasekmės, vanduo dingsta | išbandyti pilnu praustuvu → kamštis → svirtis → ardyti iš apačios |

Smulkiau (netestuojama, sprendžia MOKYKLA): S1 pamoką galima baigti palikus atsuktą maišytuvą; E1 – palikus automatą išjungtą ir užrakintą (kelias: … → T mygtukas → spynelė).

## Kas patikrinta ir gerai
- `npm test` 38/38; `eiga.mjs` S1, E1 abi dalys 1440 ir 390 px – pereina, konsolė švari; `kita.mjs` 0 blogų; `klaidos.mjs` 22/22 ir 18/18 su pasekme.
- `node tests/kokybe-atsitiktinis.mjs S1|E1 3000 1` – atsitiktiniai sąsajos leidžiami veiksmai (489 tūkst. / 223 tūkst.): programa nelūžta nė karto, visos klaidos aprašytos; E1 jokio atsitiktinio kelio, kur laidai keičiami ar atidaroma be atjungimo ir spynelės **be klaidos**, nerasta (sauga neprašokama).
- „Atgal“ / „Iš naujo“ yra variklyje visada – visiškai įstrigti negalima; radiniai 2–4 yra pagalbos, ne variklio.

## Nepatikrinta
Tikras telefonas, kadrai per sekundę, ekrano skaitytuvai, meistro peržiūra, ar skaičiai atitinka šaltinius.
