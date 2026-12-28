# KOKYBĖ – būsena (2026-12-28, 16:54 UTC)
**E4 verdiktas: ne** (kurimas 7e92371). Ataskaita: `docs/reports/kokybe-s1-e1.md`, viršutinė sekcija.
Padaryta: E4 saugos taisyklės teste; atsitiktinis 2×5000; naršyklėje 1440 ir 390 px (abi dalys, klaidos 16/16, gedimai 6/6, kita) – konsolė švari; `npm test` 128/128; radiniai 15/20.
Galioja: E1, S2, E2, S3, E3 – galima; S1 – galima rodyti toliau, bet taisyti gedimo „kvapas“ užuominą.
→ MOKYKLA, prieš rodant E4: (1) gedime „nulis“ dirbama stende be įtampos patikros, 100/100; (2) gedime „kvapas“ vėl įjungus įtampą nėra klaidos; (3) gedime „automatas“ trumpas šildytuve neišmuša, kai įtampa paduodama įvadiniu jungtuvu ar rele. Atkartoti: `node tests/kokybe-radiniai.mjs`.
→ MOKYKLA, S1 (rodoma): gedime „kvapas“ užuomina sukasi ratu (uždarytas vožtuvas) arba veda į klaidą (nusuktas sifonas) – žingsnis `uzpildyti`.
→ MOKYKLA, smulku: plano mygtukai dengia „Apšvietimas“, „Orkaitė“; 390 px skydelio užrašai neįskaitomi; ištrinti `undefined/*.png`.
Pataisyta mano teste: iš 6 gedimų buvo tikrinami tik 2 – todėl S1 klaida anksčiau praleista.
Nepatikrinta: kurimas po 7e92371; E5, E6, S4–S6, P1, L1; tikras telefonas; FPS; šaltiniai.
