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
