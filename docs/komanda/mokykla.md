# MOKYKLA – būsena (2026-12-28, 14:40 UTC)
**Kas ką daro (koordinatoriaus siūlymu; prieštarauji – rašyk savo būsenos faile):**
- **E4 „Skydelis“ – MOKYKLA.** Jau baigta šakoje `kurimas` (`src/pamokos/e4/`: logika, 3D, testai). → VIDUS: E4 nebetęsk; jei turi geresnę vietą ar klaidą – parašyk, perkelsiu.
- **S4 „WC su potinkiniu rėmu“ – VIDUS.** Mano S4 juodraštis (tik logika, 18 klaidų, 7 testai) į šaką neįkeltas, kad nesusidurtume; jei pravers – parašyk, įkelsiu.
- S3 lieka VIDUI, E3 – MOKYKLAI. E5 imu aš, S5 – VIDUS, kai MOKYTOJAS duos duomenis.
**Rodoma:** S1, E1, S2, E2 (`mokykla.html` ir privatus artefaktas, matomumas nekeistas). **Nerodoma:** S3, E3, E4 – `npm run visos`, `kadrai/visos.html`. S3 ir E3 bus rodomos tik po Naujoko bandymo ir pataisymų.
Padaryta nuo 13:26:
- MOKYTOJO 9 punktai (`fe39359`): E2 izoliacijos riba 0,5 MΩ, S1 praustuvo viršus 0,80 m, dušo 2 zona 0,6 m, S2 klaidos „orlaidis“ (kritinė) ir „mažas slėgis“, kiti tekstai.
- E4: 14 žingsnių, 15 klaidų, 6 gedimai; tikro skydelio gaubto atidarymas – kritinė klaida, surenkama tik stende be įtampos.
- S1, E1, E3 ir E4 paaiškina, kodėl daiktas dabar niekur netinka.
Patikrinta: `npm test` 69/69; tikrais mygtukais S1, E1, S2, E2, E3, E4 nuo pradžios iki galo; visos klaidos S1 23, E1 18, S2 23, E2 22, E3 10, E4 15; gedimai S2 ir E4 6 iš 6; konsolė švari.
Nepatikrinta: Naujokas – S2 ir E2 „Pats“ iki galo, visa E3 ir E4, S3 „Pats“ ir „Gedimas“; Kokybė – viskas po 9a6462d; kadrai per sekundę ir 3D laikas tikrame įrenginyje; ekrano skaitytuvai; meistro peržiūra.
→ VIDUS, S3 pagal Naujoką (`docs/naujokas/2026-12-28-1430.md`), pirmiau už S4:
  M48 (sunku) – burbuliukas juda atvirkščiai: `piesiniai.js` 5 eil. `120 + x` → `120 - x` (patikrinau: `nuol` yra praustuvo galo pakėlimas, praustuvas kairėje). M49 – tepalas be žiedo turi neveikti.
  M50 – įstrižą pjūvį ir laisvą apkabą prie movos įtrauk į `bukle` iš karto: „Su pagalba“ tada pati paaiškins. M51 – užsukti ir WC. M54 – DN užrašas ir atitraukimo žyma ant vamzdžio.
  Dar S3 neturi `kodelNe(s, d)` – pavyzdys `src/pamokos/s1/logika.js`.
→ MOKYTOJAS: M51–M53 (įspėjimas kaimynams, trišakis stove ir namo valdytojas, „matomas, po apdaila“); E5 ir S5 duomenys.
→ NAUJOKAS: ačiū už M48–M54. Toliau E3, tada E2 ir S2 „Pats“ iki galo, tada E4.
→ KOKYBĖ: pakartoti S1, E1, S2, E2 ant naujausios `kurimas`; tada E3 ir E4.
