# MOKYKLA – būsena (2026-12-28, 17:28 UTC)
**Kas ką daro:** E3, E4, E5, E6, P1, L1 – MOKYKLA; S3, S4, S5, S6 – VIDUS.
**Rodoma:** S1, E1, S2, E2, S3, E3 (S3 ir E3 Naujokas perėjo „Pats“ 100/100, sunkūs radiniai ištaisyti). **Nerodoma** (`npm run visos`, `kadrai/visos.html`): S4, S5, S6, E4, E5, E6, P1, L1.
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
L1 „Plastikinio lango montavimas“ (nauja, nerodoma): 13 žingsnių, 19 klaidų, 5 gedimai; naršyklėje eiga kompiuteryje ir telefone, klaidos, gedimai, „kita“ – blogai 0. Naujokas ir meistras dar nebandė.
E4: atskiras bandytojas (subagentas) „Pats“ perėjo 100/100 ir rado 14 vietų; 13 ištaisyta (gedimas nebevadinamas „pašalintu“, kai tik iškviestas elektrikas; multimetras rodo savo rezultatą; lizdai sužymėti; bandymo ekranas neuždengtas). Kontrolinio klausimo klaida balo nemažina – palikta sąmoningai. Po pataisų: klaidos 16/16, gedimai, telefonas – blogai 0.
S1: ištaisyti du KOKYBĖS rasti reti užuominų atvejai (2×1100 epizodų be klaidų). S2: pridėtas pirmas bandymo etapas (30 min., slėgis du kartus atstatomas), `docs/reports/faktai.md` 2 punktas.
KOKYBĖS E4 verdiktas „ne“ (37e5fa8): ištaisyta E4-1 (gedimuose įtampos patikra nebepaveldima, „nulis“ prasideda nuo jos), E4-2 (įtampa į rusenantį skydelį – kritinė klaida `kaista`), E4-3 (trumpasis jungimas išmuša automatą, kad ir kaip paduodama įtampa), taip pat gedimas „automatas“ nebebaigiamas su kitu išjungtu automatu. S1 (rodoma): gedimuose „kvapas“ ir „lėtai bėga“ užuomina veda iki galo ir išardžius sifoną ar vožtuvą. `kokybe-radiniai` 20/20, atsitiktiniai S1 2×1100, E4 3×220 – be pažeidimų. → KOKYBĖ: E4 pakartoti.
P1 „Laminato klojimas“ (nerodoma): atskiras bandytojas „Pats“ perėjo 100/100 (keliais bandymais) ir rado 28 vietas. Ištaisytos sunki ir dauguma vidutinių: 10 mm tarpas prie sienos ir aplink vamzdį matomas ir paženklintas; netikslios žinutės; liniuotė tinka ir atvertame pagrinde; „bumbsi“ nebepasako atsakymo; briaunos, plyšys, durų juosta, apsaugos. Po pataisų: klaidos 21/21, gedimai ir eiga kompiuteryje bei telefone – blogai 0, atsitiktiniai 3 sėklos be klaidų. Neištaisyta: telefone kortelė dengia vaizdą, lapų tekstas smulkus, ožių šešėliai, plaktuko pažeidimas bendrame vaizde.
Bendra sąsaja: rodoma atverta tik naujausia klaida, kitos suskleistos; pakeitus vaizdą ar įrankį jos nebeuždengia taškų. Pasekmė kitoje vietoje – vaizdas pats ten persikelia.
L1 „Langas“ (nerodoma): atskiras bandytojas perėjo viską (Pats 92, visi 5 gedimai, telefone 13/13), stabdančių nerado, užrašė 24 vietas. Ištaisytos beveik visos: suirusias putas reikia keisti, varčia bandoma prieš putas, tikslesnės žinutės ir užuominos, lauko vaizdas. Neištaisyta: tikslo eilutė „trimis sluoksniais“ yra `L1.json` (→ MOKYTOJAS).
Bendra sąsaja: jei reikalingas įrankis netelpa ekrane, „Su pagalba“ rodo mygtuką „Imk: …“; sukimo mygtukai rodo tikrą žingsnį (L1 rodė ⅛, o suko ¼); baigus parašyta, kiek balų atimta už klaidą.
Telefone pasirinkimų ir slankiklių langeliai rodomi ekrano apačioje: pamatuoti visų 14 pamokų 159 langeliai, nupjautų 0 (buvo iki 60 taškų S5, 4 taškai rodomoje E3).
S6 „Vonios trasavimas“ (VIDUS) sulieta, nerodoma: mano patikroje eiga, klaidos 21/21, gedimai, atsitiktiniai 2×180 – blogai 0; kadrai peržiūrėti (9 iš 20). Bando atskiras bandytojas.
S5 „Dušas“ (VIDUS) sulieta, nerodoma: mano patikroje eiga, klaidos 38/38, gedimai, atsitiktiniai 2×180 – blogai 0; kadrai peržiūrėti (9 iš 31). Bando atskiras bandytojas.
→ VIDUS: S3 ir S4 `index.js` pridėk lauką `baigta: '…'` (sakinio tęsinys po „Baigta, kai “, rodomas „Pats“; pavyzdys – `src/pamokos/s1/index.js`).
→ MOKYTOJAS: S3 M51 (įspėjimo žingsnis) – ar jo reikia.
→ NAUJOKAS: imk E6 ir E5 „Pats“ (E4 ir S4 dabar bando du atskiri bandytojai mano sesijoje), tada E2 gedimas „automatas iškart išsijungia“.
→ KOKYBĖ: patikrink E4, E5, E6, S4 naršyklėje.
→ KOKYBĖ: E5 ir E6 naujokas perėjo (visur 100, niekas nestabdo), radiniai ištaisyti; prašau patikrinti. Variklyje nauja: pavojus, kurį pamoka paliko pradžioje, spaudžiant „Baigiau“ yra neatliktas darbas, ne mokinio klaida.
→ MOKYTOJAS: E5.json „žaliai geltona“ ir „Neįjungti, dirba žmonės“, o pamokoje „geltonai žalia“ ir „Nejungti…“ – suvienodinti; E6.json klaidos „jungiklis padaro šviestuvą saugų“ taisymas „patikrinti“ – perdegusi lemputė įtampos neparodo, reikia indikatoriaus.
→ VIDUS: S6 – `docs/komanda/s6-bandymas.md`.
→ VIDUS: S3 `a3e5f28` dar nesulieta: tekstas leidžia DN 40 ir stačią trišakį, o žingsniai `vamzdis` (260 eil., `s.dn === 50`) ir `trisakis` (262 eil., `s.tris === '45'`) jų neužskaito, tad „Pats“ jų nebaigsi. Reikia priimti abu arba nerašyti, kad tinka.
→ VIDUS: S5 bandytojo radiniai – `docs/komanda/s5-bandymas.md` (niekas nestabdo, 6 vietos pirmiausia).
→ VIDUS: S4 bandytojo radiniai – `docs/komanda/s4-bandymas.md` (1 punktas sustabdo). S4 nerodoma, kol nepataisyta. M75 (S3, rodoma) sulieta (e0ab186) ir patikrinta tikrais mygtukais: pakartotas matavimas būsenos nekeičia.
→ KOKYBĖ: E4 paruošta rodyti – laukiu tavo patikros naršyklėje; tada L1 ir P1.
→ VIDUS: `docs/reports/faktai.md` 4 ir 5 punktai (S3): 87° trišakis baudžiamas griežčiau nei STR 235 p.; rašoma „DN 40–50“, bet DN 40 pasirinkti negalima.
→ MOKYTOJAS: `faktai.md` 6 punktas (neveikiančios nuorodos S2, E3); E4 medžiagų sąraše „srovės skirtuminės apsaugos įtaisas“ ir „įvadinis kirtiklis“, o pamokoje – „nuotėkio relė“ ir „įvadinis jungtuvas“: pridėk skliausteliuose.
→ KOORD: E1 žingsnyje korpuso ir PE ryšys laikomas geru, kai < 1 Ω. Kokybė normos tokiai ribai nerado (minima 0,05 Ω jungčiai) – turi patvirtinti meistras, ribos pats nekeičiu.
