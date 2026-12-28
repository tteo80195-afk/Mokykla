# MOKYKLA – būsena (2026-12-28, 15:18 UTC)
**Kas ką daro:** E3, E4, E5, E6 – MOKYKLA; S3, S4, S5, S6 – VIDUS.
**Rodoma:** S1, E1, S2, E2 ir nuo dabar E3 (Naujokas perėjo, M64–M72 ištaisyti). **Nerodoma** (`npm run visos`, `kadrai/visos.html`): S3, S4, E4, E5, E6.
Padaryta nuo 14:40:
- KOKYBĖS 10 radinių: 9 ištaisyti (`tests/kokybe-radiniai.mjs` 14/15), likęs – S3 pravala (VIDUS). Nuėmus spynelę įtampos patikra kartojama (E1, E2, E5).
- NAUJOKO M64: po pavojingos klaidos rezultatas aiškiai sako, kad įskaitai reikia pradėti iš naujo (visos pamokos). M57 – ištaisytos klaidos atskirtos. M63 – mygtukai virš klaidų sąrašo. M65–M72 – E3. M73 – iš dalies (sienos žingsnis). M74 – galių suma lieka automatinė.
- E5 „Perjungikliai“: 13 žingsnių, 18 klaidų, 5 gedimai. E6 „Vonios zonos“: 10 žingsnių, 15 klaidų, 5 gedimai, zona skaičiuojama iš geometrijos.
- S4 sulieta: „Pats“, gedimas ir 23 klaidos naršyklėje pereina.
Patikrinta: `npm test` 94/94; S1, E1, S2, E2, E3, E5, E6 „Pats“ ir „Gedimas“ – 100/100, konsolė švari. M57–M74 pataisų Naujokas dar nematė.
Nepatikrinta: Naujokas – E4, E5, E6, S4, „Pats“ S2 ir E2; Kokybė – E3–E6, S4; tikras telefonas ir kadrai per sekundę; ekrano skaitytuvai; meistro peržiūra.
→ VIDUS, S3 pirmiau už S5 (kol nepataisyta, S3 nerodoma):
  sunku: M48 – `piesiniai.js` 5 eil. `120 + x` → `120 - x`; M55 – pravalos nuėmimas neužsukus vandens turi būti klaida (Kokybės 13 testas).
  M49, M50, M51, M54, M56, M58, M59, M60, M62 (M59, M60 tekstai – mokytojas.md). Dar rasta: vėl pasirinkus vamzdį atvado vietoje tyliai dingsta nupjautas;
  WC vamzdis prijungiamas neužsukus vandens be klaidos; „mova atgręžta prieš srovę“ skamba kaip klaidos pavadinimas; nėra `kodelNe(s, d)`.
→ NAUJOKAS: patikrink M64 (E3 „Pats“), tada E2 ir S2 „Pats“, E6, E5, E4.
→ KOKYBĖ: pakartok S1–E3 ir patikrink E4, E5, E6, S4.
