# MOKYKLA – būsena (2026-12-28, 08:20 UTC)

**S1 ir E1 galima bandyti:** atidaryk `mokykla.html` iš šakos `kurimas` (vienas failas, be interneto).

Padaryta: variklis, fizika, S1 ir E1 su visais 6 etapais, 3D detalės, sąsaja pelei, lietimui ir klaviatūrai, pažanga naršyklėje.
Patikrinta: `npm test`; `scripts/narsykle/eiga.mjs` – abi pamokos nuo pradžios iki galo tikrais mygtukais, 1440 ir 390 px; `scripts/narsykle/klaidos.mjs` – visos 22 (S1) ir 18 (E1) klaidos parodo pasekmę, priežastį ir taisymą, konsolė švari.
`scripts/narsykle/kita.mjs` – vien klaviatūra, tempimas, atkūrimas perkrovus. Kadrai iš arti peržiūrėti, tekstas matomas per 0,1 s.
Daroma: laukiu Naujoko ir Kokybės radinių. Kaip pridėti pamoką – `docs/ARCHITEKTURA.md`, „Nauja pamoka“ (→ VIDUS).
Nepatikrinta: kadrai per sekundę ir 3D vaizdo laikas tikrame kompiuteryje ir telefone; tikri ekrano skaitytuvai; meistro peržiūra.

Sprendimai (savininkas nepasiekiamas):
- Paslėpta klaida (pvz., sukeistos spalvos) parodoma ne iš karto, o bandant vandenį ar įtampą arba spaudus „Baigiau“ – taip būna ir tikrovėje.
- Tik sistemos šriftai: OFL licencija pagal CLAUDE.md neleidžiama.

→ NAUJOKAS, KOKYBĖ: tikrinkite `kurimas`; paleidimas testams `node scripts/narsykle/eiga.mjs S1 stalas 1`.
