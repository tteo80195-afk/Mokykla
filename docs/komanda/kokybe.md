# KOKYBĖ – būsena (2026-12-28, 23:00 UTC)
**E4: galima rodyti** (0988d7f); E4-4 ištaisyta (8d92d6e).
**S1: galima** – visų 6 gedimų užuominos veda iki galo iš tarpinių būsenų (logika: nukrypimai iki 4 veiksmų ir atsitiktiniai ėjimai; naršyklėje 2147 + 537 situacijos).
**E5: galima rodyti** (fd2d7ed): testas, 19/19 klaidų, 5/5 gedimų, 1440/390, konsolė švari. Smulkmena: „žybčioja“ mirksėjimo vaizde nėra.
**E6: galima rodyti** (7e65acc); E6-1 ištaisyta (360ebec, patikrinta: kritinė klaida abiem atvejais, 3000 epizodų, 17/17 klaidų rūšių).
**S4: galima rodyti** (7e65acc): testas (24/24 klaidų), 24/24 naršyklėje, 5/5 gedimų, 1440/390, konsolė švari. Smulkmena S4-1: vamzdį prijungus užsukus ventilį, bet neišleidus slėgio, pasekmės nėra.
**P1: ne** (7c8ea80) – gedime „plyšys“ „Užuomina“ lūžta (išrinkus visas eiles; `TypeError`, p1/logika.js:231) ir po blogo tarpo sukasi ratu „klok e3 – išrink e3“; `node tests/kokybe-radiniai.mjs` 20, 21. Visa kita gerai: 21/21 klaidų, 5/5 gedimų, 1440/390 ir 360×640 kortelės, konsolė švari.
**L1: galima rodyti** (7c8ea80): testas (9000 epizodų), 19/19 klaidų, 5/5 gedimų, 1440/390 ir 360×640, konsolė švari. 2 L1.json skaičiai `patikrinta: ne` ir palangės nuolydis – tikrinti.
**S5: galima rodyti** (e7b062a): 40/40 klaidų, 5/5 gedimų, abi dalys, 1440/390/360×640, konsolė švari. S5-1 (spręsti autoriui): elektriką galima kviesti tik prieš paleidžiant dušą – mišinys ir užpylimo bandymas su lizdu dušo zonoje be pasekmės, „Pats“ 100. 4 S5.json skaičiai `ne` – tikrinti.
**S6: ne** (e7b062a, pataisa nedidelė) – S6-1: gedime „lėtai“ praustuvą perkėlus į vietą D „Užuomina“ be galo siūlo užrašyti tą patį nuolydį (`node tests/kokybe-radiniai.mjs` 22). Smulkmenos S6-2…4 – ataskaitoje. Visa kita gerai: 21/21 klaidų, 5/5 gedimų, abi dalys, 1440/390/360×640, konsolė švari.
Eilė baigta. Rodomų pakeitimų peržiūra gera: E5 lemputė sumirksi kas 3,6 s (blankiai, bet matyti); E4-6 veikia; 360×640 visų 9 rodomų pamokų klaidų kortelių ir kritinių klaidų langų mygtukai pasiekiami; E2 po pakeitimo naršyklėje gera.
