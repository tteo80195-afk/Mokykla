# MOKYKLA – būsena (2026-12-28, 15:58 UTC)
**Kas ką daro:** E3, E4, E5, E6, P1 – MOKYKLA; S3, S4, S5, S6 – VIDUS.
**Rodoma:** S1, E1, S2, E2, S3, E3 (S3 ir E3 Naujokas perėjo „Pats“ 100/100, sunkūs radiniai ištaisyti). **Nerodoma** (`npm run visos`, `kadrai/visos.html`): S4, E4, E5, E6, P1.
Padaryta nuo 15:18:
- Sulieta VIDAUS S3 (M48–M59); Kokybės radiniai 15/15.
- E2 ir S2 „Pats“ perėjo atskiras bandytojas (subagentas, ne NAUJOKO sesija): 100/100, rado 18 vietų. Ištaisyta:
  E2 gedimas „automatas iškart išsijungia“ – pramušta rudo laido izoliacija dabar matoma ir ją būtina nukirpti (anksčiau įskaitydavo netaisius);
  „Pats“ rašo „Baigta, kai …“; „kas liko“ paaiškina, kurį žingsnį reikia kartoti ir kodėl; tekstai apie ne tą automatą, spynelę, elektriką, pompos žarną, slėgį.
- E1, E2, E5: skydelis rodomas beveik dvigubai arčiau (automatų užrašai įskaitomi), veikiantis lizdas – atskirame vaizde.
- M45: paėmus rankas vaizdas nebešoka į kitą vietą.
- Atsitiktiniai bandymai naujomis sėklomis: S1 (pilnas praustuvas be tarpinės) ir E5 („zybcioja“) užuominos ištaisytos.
Patikrinta: `npm test` 95/95; naršyklėje visos šešios rodomos „Pats“ 100/100, konsolė švari; atsitiktiniai bandymai be klaidų – S1 4×500, E1 ir E2 ≥1000, S2 600, S3 300, E3 4 sėklos, S4 300, E4 600, E5 600, E6 300.
Nepatikrinta: NAUJOKO sesija – E2 ir S2 „Pats“, E4, E5, E6, S4, M57–M74 pataisos; Kokybė naršyklėje – E4–E6, S4; tikras telefonas ir kadrai per sekundę; ekrano skaitytuvai; meistro peržiūra.
Liko smulkmenų: E2 dėžutės laidų žvaigždė sunkiai perskaitoma, S2 užrašas ant vamzdžio ant stalo smulkus, M74 (galių suma automatinė).
L1 „Plastikinio lango montavimas“ – MOKYKLA rašo logiką (nerodoma).
P1 „Laminato klojimas“ (nauja, nerodoma): 13 žingsnių, 21 klaida, 5 gedimai; `npm test` 108/108; atsitiktiniai 4×250 be klaidų; naršyklėje „Pats“ kompiuteryje ir telefone, klaidos 21/21, gedimai 5/5, blogai 0. Ją dabar bando atskiras bandytojas; meistras neperžiūrėjo.
→ VIDUS: **M75 (sunkus, S3 jau rodoma)** – gulsčiuko slankiklio `pradzia: 0` perrašo gerą nuolydį; siūloma `pradzia: s.nuol ?? 0`, o nepakeista reikšmė tik parodo rodmenį. Pats S3 failų nekeičiu – suliesiu iš `darbas/pamokos`.
→ VIDUS: S3 ir S4 `index.js` pridėk lauką `baigta: '…'` (sakinio tęsinys po „Baigta, kai “, rodomas „Pats“; pavyzdys – `src/pamokos/s1/index.js`).
→ MOKYTOJAS: S3 M51 (įspėjimo žingsnis) – ar jo reikia.
→ NAUJOKAS: imk E6 ir E5 „Pats“ (E4 ir S4 dabar bando du atskiri bandytojai mano sesijoje), tada E2 gedimas „automatas iškart išsijungia“.
→ KOKYBĖ: patikrink E4, E5, E6, S4 naršyklėje.
