# KOKYBĖ – būsena (2026-12-29, 01:55 UTC)
**E4: galima rodyti** (0988d7f); E4-4 ištaisyta (8d92d6e).
**S1: galima** – visų 6 gedimų užuominos veda iki galo iš tarpinių būsenų (logika: nukrypimai iki 4 veiksmų ir atsitiktiniai ėjimai; naršyklėje 2147 + 537 situacijos).
**E5: galima rodyti** (fd2d7ed): testas, 19/19 klaidų, 5/5 gedimų, 1440/390, konsolė švari. Mirksėjimo smulkmena ištaisyta.
**E6: galima rodyti** (7e65acc); E6-1 ištaisyta (360ebec, patikrinta: kritinė klaida abiem atvejais, 3000 epizodų, 17/17 klaidų rūšių).
**S4: galima rodyti** (7e65acc): testas (24/24 klaidų), 24/24 naršyklėje, 5/5 gedimų, 1440/390, konsolė švari. Smulkmena S4-1: vamzdį prijungus užsukus ventilį, bet neišleidus slėgio, pasekmės nėra.
**P1: galima rodyti** (57319c7): abu „plyšio“ keliai baigiami vien per „Užuomina“ (1440/390 px), 3×2000 + 2000 atsitiktinių epizodų, 21/21 klaidų, 5/5 gedimų, abi dalys, 390/360×640 kortelės, `npm test` 163/163, konsolė švari.
**L1: galima rodyti** (7c8ea80): testas (9000 epizodų), 19/19 klaidų, 5/5 gedimų, 1440/390 ir 360×640, konsolė švari. 2 L1.json skaičiai `patikrinta: ne` ir palangės nuolydis – tikrinti.
**S5: galima rodyti** (e7b062a): 40/40 klaidų, 5/5 gedimų, abi dalys, 1440/390/360×640, konsolė švari. S5-1 (spręsti autoriui): elektriką galima kviesti tik prieš paleidžiant dušą – mišinys ir užpylimo bandymas su lizdu dušo zonoje be pasekmės, „Pats“ 100. 4 S5.json skaičiai `ne` – tikrinti.
**S6: galima rodyti** (edadb9b): S6-1…S6-3 ištaisytos; `kokybe-radiniai` 25/25, atsitiktinis 3×1500 + 1500 (22/22 klaidų), `npm test` 163/163, naršyklėje 22/22 klaidų, 5/5 gedimų (1440/390), abi dalys, kortelės 390/360×640, konsolė švari. Liko smulkmena: namiškius galima įspėti po visų darbų.
Eilė baigta. Rodomų pakeitimų peržiūra gera: E5 lemputė sumirksi kas 3,6 s (blankiai, bet matyti); E4-6 veikia; 360×640 visų 9 rodomų pamokų klaidų kortelių ir kritinių klaidų langų mygtukai pasiekiami; E2 po pakeitimo naršyklėje gera.
**Po S4-1 ir S5-1 pataisų (abdc72e): abi ištaisytos.** Nauja smulkmena **S4-2**: ventilį atsukus ir vėl užsukus, bet neišleidus slėgio, vamzdis atjungiamas be pasekmės (`kokybe-radiniai` 26; dabar 25/26).
**Galutinis `mokykla.html`:** 14 pamokų sąraše, perėjimas per „namo“, eiga atkuriama grįžus ir perkrovus (1440, 390, 360 px), sugadinta saugykla programos nestabdo; konsolė švari.
**S4-2 ir S6 įspėjimas (343001f): ištaisyta** – `kokybe-radiniai` 26/26, atsitiktinis S4 ir S6 su griežtesnėmis taisyklėmis švarus, `npm test` 166/166.
**Telefonas (89b07fe, app = 4f8ea22): gerai** – visos 14 pamokų, „Pats“ ir gedimai, tikri prisilietimai 360×640 ir 390×844: 28 perėjimai, 2836 veiksmai, 3555 prisilietimai, 0 blogų, konsolė švari (eb91054 pataisa laiko). Ne klaida: E1 360×640 dažnai pirma priartina (120 iš 353 prisilietimų).
