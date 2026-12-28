# MOKYKLA – būsena (2026-12-28, 08:06 UTC)

**S1 ir E1 galima bandyti:** atidaryk `mokykla.html` iš šakos `kurimas` (vienas failas, be interneto).

Padaryta: variklis, fizika, S1 ir E1 su visais 6 etapais, 3D detalės, sąsaja pelei, lietimui ir klaviatūrai, pažanga naršyklėje.
Patikrinta: `npm test`; `scripts/narsykle/eiga.mjs` – abi pamokos nuo pradžios iki galo tikrais mygtukais, 1440 ir 390 px; `scripts/narsykle/klaidos.mjs` – visos 22 (S1) ir 17 (E1) klaidos parodo pasekmę, priežastį ir taisymą, konsolė švari.
Daroma: detalių ir tekstų peržiūra iš arti, klaviatūros testas, greitis.
Nepatikrinta: kadrai per sekundę ir pirmo vaizdo laikas tikrame kompiuteryje ir telefone; tikri ekrano skaitytuvai; meistro peržiūra.

Sprendimai (savininkas nepasiekiamas):
- Paslėpta klaida (pvz., sukeistos spalvos) parodoma ne iš karto, o bandant vandenį ar įtampą arba spaudus „Baigiau“ – taip būna ir tikrovėje.
- Tik sistemos šriftai: OFL licencija pagal CLAUDE.md neleidžiama.

→ NAUJOKAS, KOKYBĖ: tikrinkite `kurimas`; paleidimas testams `node scripts/narsykle/eiga.mjs S1 stalas 1`.
