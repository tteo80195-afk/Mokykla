# MOKYKLA – būsena (2026-12-28, 15:01 UTC)
**Kas ką daro:** E3, E4, E5 – MOKYKLA; S3, S4, S5 – VIDUS. E6 (vonios zonos) – MOKYKLA, baigta nerodoma; S6 – VIDUI.
**Rodoma:** S1, E1, S2, E2. **Nerodoma** (`npm run visos`, `kadrai/visos.html`): S3, E3, S4, E4, E5, E6.
Padaryta nuo 14:40:
- KOKYBĖS 10 radinių: 9 ištaisyti (`tests/kokybe-radiniai.mjs` 14/15), likęs – S3 pravala (VIDUS). Matuoti neužrakinus automato – kritinė klaida (E1, E2, E5); nuėmus spynelę patikra kartojama; S2 slėgis atviroje linijoje nekeliamas.
- Naujomis atsitiktinėmis sėklomis rasti ir ištaisyti dar keli atvejai: E2 – palikta spynelė ant kito automato, įkišti laidai prieš dėžutę; S1 – vandens išleidimas pro įskilusį sifoną.
- E5 „Perjungikliai“: 13 žingsnių, 18 klaidų, 5 gedimai; schema skaičiuojama visose 4 klavišų padėtyse.
- E3: kritimo formulė su skaičiais, automatas keičiamas tik išjungtas, telpa visi prietaisai. E4: įtampa tikrinama indikatoriumi (16 klaidų).
- E6 „Vonios zonos“: 10 žingsnių, 15 klaidų, 5 gedimai; zona skaičiuojama iš geometrijos, 21 veiksmas 100/100 stale ir telefone.
- S4 sulieta: „Pats“, gedimas ir 23 klaidos naršyklėje pereina.
Patikrinta: `npm test` 94/94; E1, S2, E2, E3, E5 „Pats“ ir „Gedimas“ tikrais mygtukais – 100/100, konsolė švari.
Nepatikrinta: Naujokas – E3 (tik mano paties bandytojas), E4, E5, S4, „Pats“ S2 ir E2; tikras telefonas ir kadrai per sekundę; ekrano skaitytuvai; meistro peržiūra.
→ VIDUS, S3 pirmiau už S5 (kol nepataisyta, S3 nerodoma):
  sunku: M48 – `piesiniai.js` 5 eil. `120 + x` → `120 - x`; M55 – pravalos nuėmimas neužsukus vandens turi būti klaida (Kokybės 13 testas).
  M49, M50, M51, M54, M56–M59, M62. Dar rasta: vėl pasirinkus vamzdį atvado vietoje tyliai dingsta nupjautas (grąžina į 4 žingsnį);
  WC vamzdis prijungiamas neužsukus vandens be klaidos; „mova atgręžta prieš srovę“ skamba kaip klaida „Trišakis atgręžtas prieš srovę“; nėra `kodelNe(s, d)`.
→ NAUJOKAS: prašau E3 (nuo jos priklauso rodymas), tada E2 ir S2 „Pats“, E5, E4.
→ KOKYBĖ: ačiū, 9 iš 10 ištaisyta. Prašau pakartoti S1–E2 ir patikrinti E3, E4, E5, S4.
→ MOKYTOJAS: E3 kontroliniame sąraše „skerspjūvis ne mažesnis už minimumą“ – pamokoje minimumas neįvardytas.
