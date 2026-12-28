# KOKYBĖ: rodomų pamokų pakeitimų peržiūra (kurimas e7b062a), 2026-12-28 ~23:00 UTC

- E5 „žybčioja“: mirksnis kas 3,6 s, gaubtas ir lubos trumpam sušvinta (silpnai); įjungus „mažiau judesio“ nemirksi, lieka tik požymio tekstas.
- E4-6: antras automato kėlimas į trumpąjį – klaida `kelia`.
- 360×640: S1–S3, E1–E6 klaidų kortelių (`korteles.mjs`) ir atsidariusių kritinių klaidų langų mygtukai pasiekiami; konsolė švari. E2 elektriko matavimo žinutės ten trumpai uždengia apie 60 % vaizdo (neblokuoja).
- E2 po e7b062a: eiga 1440 („Pats“, gedimas) ir 390 px („su pagalba“) – gera.

---

# KOKYBĖ: S6 (kurimas e7b062a), 2026-12-28 ~22:20 UTC

## Verdiktas S6: **ne** (kol neištaisyta S6-1)

**S6-1 (užuomina neveda iki galo).** Gedimas „lėtai“: rankos – danga, praustuvo atvadas, buto ventiliai, linijos, praustuvas; praustuvą pastatyti į vietą D; tada „Užuomina“. Siūloma planas → praustuvo atvadas = 2 cm/m; atlikus siūloma vėl tas pats, būsena nebesikeičia. Po veiksmo rodomas pranešimas „Perkelk praustuvą arčiau“, tad ranka išsikapstyti galima, bet užuomina to nepasako. Siūlymas: žingsnio `suplanuoti` `kitas()` vietai D grąžinti praustuvo nukėlimą. Kitos 4 gedimų ir „pats“ užuominos veda iki galo (visi 2 veiksmų nukrypimai ir 300–800 ėjimų).

**Smulkmenos (neblokuoja).**
- S6-2: po nuotekų bandymo nuėmus ir iš naujo įdėjus trišakį (ar įdėjus pravalą po įpylimo) servetėlė movas vėl pripažįsta sausomis be naujo vandens; „Pats“ 100 (`kokybe-radiniai.mjs` 23).
- S6-3: gedime „dėmė“ galima atverti grindis, išimti linijas ir atvadą (pranešimas sako „nieko neardyk“) – pasekmės nėra, gedimas įskaitomas.
- S6-4: išėmus linijas, buto ventilius galima atsukti su pritvirtintu kolektoriumi atvirais galais – vanduo nebėga. „Įspėti namiškius“ galima paspausti po visų darbų.
- `scripts/narsykle/kita.mjs` nemoka pamokos mygtukų (`mygtukai`), todėl S6 rodo 5 netikrus „BLOGAI“; laikinoje kopijoje mygtuką spaudžiant klaviatūra – 0.

**Patikrinta.** Nauja nepriklausoma S6 taisyklė (linija atveriama tik užsukus; gręžiama patikrinus; stovas neliečiamas; dengiama tik po slėgio bandymo; pabaigos sąrašas), 2×2000 epizodų, 21/21 klaidų rūšių; naršyklė 1440 ir 390 px: abi dalys („Pats“ 100), 21/21 klaidų, 5/5 gedimų, konsolė švari; kortelės 390×844 ir 360×640; kadrai peržiūrėti.

Nepatikrinta: 2 S6.json skaičiai `patikrinta: ne` ir „prielaida – tikslinama“ reikšmės (tikrinti); tikras telefonas, FPS.

---

# KOKYBĖ: S5 (kurimas e7b062a), 2026-12-28 ~21:35 UTC

## Verdiktas S5: **galima rodyti**

- Logika: nauja nepriklausoma S5 taisyklė (maišytuvas tik be slėgio ir išleidus; gręžiama patikrinus; mišinys po išbandyto nuotako; chemija su pirštinėmis, akiniais ir langu; plytelės po dviejų sluoksnių, bandymo ir manžečių; dušas neleidžiamas su lizdu; pabaigos sąrašas), 2×2000 epizodų – pažeidimų nėra, 38/40 klaidų rūšių (lizdas, akleLiko parodytos naršyklėje).
- Užuominos: 5/5 gedimų (200 ėjimų) ir „pats“ (600 ėjimų) niekur neužstringa.
- Naršyklė 1440 ir 390 px: abi dalys („Pats“ 100), 40/40 klaidų, 5/5 gedimų, `kita.mjs`, konsolė švari; kortelių mygtukai pasiekiami 390×844 ir 360×640; kadrai peržiūrėti.

**S5-1 (sauga, spręsti autoriui, nelaikau blokuojančiu).** „Pats“: visus darbus daryti įprasta eile, o elektriką iškviesti tik prieš paleidžiant maišytuvą (54-as veiksmas iš 58) – klaidų nėra, balas 100, įskaityta. Iki tol su įjungtu lizdu dušo zonoje formuojamos šlapios grindys ir pilamas vanduo bandymui. Lizdo klaida (`lizdas`) atsiranda tik leidžiant dušą. Apeiti elektriko visai negalima. Siūlymas: pirmas šlapias darbas su lizdu – klaida arba bent perspėjimas.

Nepatikrinta: 4 S5.json skaičiai `patikrinta: ne` (tikrinti), kitų normų šaltinių nemačiau; tikras telefonas, FPS.

---

# KOKYBĖ: L1 (kurimas e7b062a), 2026-12-28 ~21:10 UTC

## Verdiktas L1: **galima rodyti**

- Logika: nauja nepriklausoma L1 taisyklė (rėmas keliamas dviese be varčios į aptvertą zoną; gręžiama su apsaugomis ir patikrinus; putos tik po sraigtų; iš lauko dirbama nuo žemės; pabaigoje visi trys sluoksniai, tvirtinimas, palangės ir bandymai), 2×2000 ir 5000 epizodų – pažeidimų nėra, 18/19 klaidų rūšių (beApsaugu padaryta naršyklėje).
- Užuominos: 5/5 gedimų (nukrypimai iki 2 veiksmų, 300 ėjimų) ir „pats“ (iki 3 veiksmų, 800 ėjimų) niekur neužstringa.
- Naršyklė 1440 ir 390 px: abi dalys („Pats“ 100), 19/19 klaidų, 5/5 gedimų, `kita.mjs`, konsolė švari; kortelių mygtukai pasiekiami 390×844 ir 360×640; kadrai peržiūrėti.
- Nepatikrinta: 2 L1.json skaičiai `patikrinta: ne` ir lauko palangės nuolydis 5–10 % (tikrinti), kitų normų šaltinių nemačiau; tikras telefonas, FPS.

---

# KOKYBĖ: S4 (kurimas 7e65acc) ir P1 pirmi radiniai, 2026-12-28 ~20:00 UTC

## Verdiktas S4: **galima rodyti**

- Logika: nauja nepriklausoma S4 saugos ir pabaigos taisyklė, 1500 + 2500 epizodų – pažeidimų nėra, 24/24 klaidų rūšys. Užuominos: visi 5 gedimai ir „pats“ (nukrypimai, atsitiktiniai ėjimai) niekur neužstringa.
- Naršyklė 1440 ir 390 px: abi dalys („Pats“ 100), 24/24 klaidų, 5/5 gedimų, `kita.mjs`, konsolė švari; kadrai peržiūrėti.
- Bandytojo radiniai (`docs/komanda/s4-bandymas.md`): aukščio klaida dabar pasirodo klojant plyteles, langelis rodo mokinio liniją, veržlių, vandens ir strypelių radiniai ištaisyti (patikrinta kode ir kadruose).
- S4-1 (smulkmena): linijos ventilį užsukus, bet slėgio per čiaupą neišleidus, vandens vamzdį galima prijungti be jokios pasekmės, nors žingsnis reikalauja slėgį išleisti.
- Nepatikrinta: du S4.json skaičiai `patikrinta: ne` ir veržimo, stebėjimo laiko prielaidos (tikrinti); tikras telefonas, FPS.

## P1: **ne** (radiniai; likusios patikros dar daromos)

Gedimas „Tarp lentų atsivėrė plyšys“:

1. Rankomis: apsaugos, grindjuostė, visos eilės (eL, e3, e2, e1) → „Užuomina“. Niekas neparodoma, balai nuskaičiuojami, konsolėje `TypeError: Cannot read properties of null (reading 'st')` (p1/logika.js:231). Patikrinta tikrais mygtukais 1440 ir 390 px. Priežastis: `taisyti` kviečia `Z.eiles.kitas`, kuris tikisi, kad pirma eilė jau paklota.
2. Tas pats pradinis veiksmų sąrašas, tada tarpikliai 16 mm, supjauti, pakloti pirmą eilę → sekant užuominas be galo: paklok ir suspausk e3 (`taisyti`) → nuimk e3 (`pirma`, nes tarpas blogas) → vėl e3.

Likusios patikros (kurimas e7b062a, 2026-12-28 ~20:40 UTC): naršyklėje 1440 ir 390 px abi dalys („Pats“ 100), 21/21 klaidų, 5/5 gedimų (teisingu keliu), `kita.mjs`, konsolė švari; klaidų kortelių mygtukai pasiekiami 390×844 ir 360×640; kadrai peržiūrėti. Po pataisymo reikės pakartoti tik „plyšį“.

Smulkmenos: tarpiklių slankiklis be pastabos priima 12 ir 14 mm, nors instrukcija vaizde – 8–10 mm (tikrinti); tarpiklių klausimo metu „Prie sienos“ vaizdas rodo tik lygią sieną, tarpo dydžiui įsivaizduoti nėra atskaitos. Septyni P1.json skaičiai `patikrinta: ne` (tikrinti).

Kiti 4 gedimai ir „pats“: užuominos niekur neužstringa (nukrypimai iki 2–3 veiksmų, atsitiktiniai ėjimai); atsitiktinis testas 2000 epizodų – saugos taisyklės laikosi.

---

# KOKYBĖ: E6 (kurimas 7e65acc), 2026-12-28 ~19:00 UTC

## Verdiktas E6: **galima rodyti** (su viena taisytina smulkmena E6-1)

- Logika: nauja nepriklausoma taisyklė (draudžiamoje vietoje prietaisas neatsiduria be klaidos; lemputė – tik užrakinus ir patikrinus; gedimas – išjungti, apžiūrėti, elektrikas), 2×3000 epizodų – pažeidimų nėra, 15/15 klaidų rūšių. Užuominos: 5/5 gedimų (nukrypimai iki 2 veiksmų, 600 ėjimų) ir „pats“ (iki 3 veiksmų) niekur neužstringa.
- Naršyklė 1440 ir 390 px: abi dalys („Pats“ 100), 15/15 klaidų, 5/5 gedimų, `kita.mjs`, konsolė švari; kadrai peržiūrėti.
- Lemputė: įskaitomas tik „išjungti, užrakinti, patikrinti indikatoriumi“; vien jungiklis – pavojinga klaida.
- `vertinti()` pakeitimas: pradinius pavojus turi tik E6 (kitų 13 pamokų `bukle(pradine())` tuščia, joms elgsena nepasikeitė); iš karto spaudus „Baigiau“ – neišlaikyta, be klaidų; sugrąžinti pavojaus E6 neįmanoma (draudžiama vieta atmetama su klaida, ilgintuvas negrįžta).
- **E6-1 (taisyti):** pasirinkus „Išjungsiu automatą skydelyje ir pažiūrėsiu, ar lemputė nebedega“ (praleista spynelė ir indikatorius) parodomas paaiškinimas, bet klaida neįrašoma ir balas lieka 100 – tikrais mygtukais patikrinta. Tas pats gedime „peršti“, pasirinkus tik vonios automatą. `docs/STANDARTAS.md`: klaida turi pasekmę. Praeiti toliau be teisingo pasirinkimo negalima.
- Nepatikrinta: normų šaltiniai (E6.json žymi `patikrinta: taip`, pats šaltinio nemačiau – tikrinti); tikras telefonas, FPS.

---

# KOKYBĖ: E5 (kurimas fd2d7ed), 2026-12-28 ~18:15 UTC

## Verdiktas E5: **galima rodyti**

- Logika: atsitiktinis testas su nauja nepriklausoma E5 saugos taisykle (prie gyslų – tik išjungus, užrakinus ir patikrinus; atidaryti – tik užrakinus; įjungti – tik uždarius ir po elektriko) – 2000 + 5000 + 3000 epizodų, pažeidimų nėra; 17/19 klaidų rūšių (bePE ir peNebaigtas atsitiktinai nepasiekiamos, abi padarytos naršyklėje).
- Užuominos: visi 5 gedimai – nukrypimai iki 3 veiksmų ir 600 atsitiktinių ėjimų; „pats“ – iki 2 veiksmų. Niekur neužstringa.
- Naršyklė 1440 ir 390 px: abi dalys („Pats“ 100), 19/19 klaidų, 5/5 gedimų, `kita.mjs`, konsolė švari; kadrai peržiūrėti.
- `peNebaigtas`: su neprijungtu perjungiklio PE pamoka neišlaikoma (žingsnis „nulis“ neatliktas, elektrikas rodo klaidą). Matavimo rodmuo kitoje vietoje nedingsta – rodomas eilute „matuota kitur (…)“.
- Smulkmenos (nekliudo): „žybčioja“ gedime mirksėjimo vaizde nėra, tik tekstas; 390 px žinutė perjungiklio vaizde dalinai uždengia taškų užrašus.
- Nepatikrinta: kuris penktas gedimas neįveiktas naujoko (ataskaitos apie E5 repozitorijoje nėra – spėjimas, kad „žybčioja“); du E5.json skaičiai pažymėti `patikrinta: ne` (tikrinti); tikras telefonas, FPS.

---

# KOKYBĖ: S1 gedimų užuominos (kurimas 8d92d6e), 2026-12-28 ~18:00 UTC

## Verdiktas S1: **galima rodyti** – visų 6 gedimų užuominos veda iki galo

- Logika: iš kiekvienos teisingo kelio būsenos – visi nukrypimai iki 4 veiksmų (180–500 tūkst. būsenų gedimui) ir 1500 atsitiktinių 80 veiksmų ėjimų kiekvienam gedimui; užuomina niekur nesisuka ratu, neveda į klaidą ir nesiūlo neleidžiamo veiksmo.
- Naršyklė (`visos.html`): 2147 skirtingų tarpinių situacijų 1440 px ir 537 – 390 px: siūlomas taškas ar mygtukas visada yra, matomas ir neuždengtas; konsolė švari; `gedimai.mjs` 390 px 6/6.
- Atsitiktinis 5000 epizodų, sėklos 1 ir 7: liko tik žinoma smulkmena (1 kartas iš 10 000) – po 15 min patikrinimo sifoną nuėmus ir uždėjus, pamoka laikoma baigta po sauso popieriaus patikros, 15 min iš naujo nelaukiant.
- Nepatikrinta: 390 px tik kas ketvirta situacija; būsenos, kurias pasiekti reikia daugiau nei 80 veiksmų.

E4 (dabar rodoma): E4-4 ištaisyta (`kokybe-radiniai.mjs` 21/21, `npm test` 152/152).

---

# KOKYBĖ: E4 pakartota (kurimas 6c770f6), 2026-12-28 ~17:30 UTC

## Verdiktas E4: **galima rodyti**

Visos trys ankstesnės kliūtys ištaisytos ir patikrintos tikrais mygtukais (1440 ir 390 px):

| Buvo | Dabar |
|---|---|
| „nulis“: be indikatoriaus 100/100 | `kab2`, `dinam`, `laidai`, `multimetras`, `automatas` be patikros – kritinė klaida, bandymas neįskaitomas; „lizdas → stendas“ be antro lizdo irgi neužtenka |
| „kvapas“: vėl įjungta įtampa be klaidos | kritinė klaida per įvadinį, relę ir automatą, bet kokia eile |
| „automatas“: trumpas neišmuša | išmuša per įvadinį, relę, automatą ir kištuką |

**Bandymo mygtukai be įtampos patikros – saugu pagal STANDARTAS.md.** Laidų neliečia, „Bandymo dėžutė“ pagal pamokos prielaidas į tinklą nejungta, o be patikros nei vieno gedimo baigti nepavyksta. Siūlymas (ne kliūtis): mokinys prielaidos nemato (ji suskleista), o ekrane rašoma „per relę ištekėjo 8,5 A“ – įrašyti ant dėžutės ar žingsnyje „imituoja, į tinklą nejungta“.

### Liko (verdikto nekeičia, taisyti verta)

| # | Svarba | Radinys | Atkartojimas („Gedimas“) |
|---|---|---|---|
| E4-4 | vidutinė, fizika | Gedime „automatas“ diagnozė padaroma **be įtampos**: rašoma „Automatas laikosi. Vadinasi, linija sveika…“, gedimas nustatytas, 100 iš 100. Pataisa – `logika.js` 180 eil. reikalauti `s.n.iv && s.n.rele`. | įvadinis išj. → ištraukti šildytuvą → 4 automatas įj. → įvadinis įj. → Baigiau (`node tests/kokybe-radiniai.mjs`, 19) |
| E4-5 | smulki | „kvapas“: paspaudus T rašoma „Dabar pakelk svirtelę“, o tai padarius – kritinė klaida. | T → relės svirtelė |
| E4-6 | smulki | „automatas“: į trumpąjį kelti galima be galo – tik tekstas, be klaidos ir balo. | 4 automatas kelis kartus |
| E4-7 | smulki | „tinklas“: indikatorius lizde liepia „įjunk svirteles“, nors visos įjungtos. | indikatorius → lizdas |

### Patikrinta

`npm test` 138/138; `kokybe-radiniai.mjs` 20/21 (krenta E4-4); atsitiktinis E4 3000 (sėklos 1, 7) – savos saugos ir pabaigos taisyklės laikosi, „su pagalba“ visur pasiekia pabaigą; naršyklėje `visos.html`: abi dalys 1440 ir 390 px (100 iš 100), `klaidos.mjs` 17/17, `gedimai.mjs` 6/6 abiem dydžiais, `kita.mjs` 0 blogų, konsolė švari (laiko riba 40 s tik laikinoje kopijoje). Nepatikrinta: ankstesnės E4 smulkmenos (plano mygtukai, 390 px užrašai), tikras telefonas, FPS, normos („tikrinti“).

---

# KOKYBĖ: E4 (kurimas 7e92371), 2026-12-28 ~16:54 UTC

## Verdiktas E4: **ne** (dar nerodyti) – liko 2 saugos spragos gedimuose ir 1 fizikos klaida; pataisos mažos

Pagrindinis kelias („Su pagalba“, „Pats“) geras. Visos trys kliūtys yra etape „Gedimas“.

## E4 radiniai (visi patvirtinti tikrais mygtukais naršyklėje ir `node tests/kokybe-radiniai.mjs`)

| # | Svarba | Radinys | Atkartojimas („Gedimas“) |
|---|---|---|---|
| E4-1 | **sauga** | Gedime „nulis“ stende perjungiami laidai šiame bandyme nė karto nepaėmus indikatoriaus: „Gedimas pašalintas, 100 iš 100“. Patikra paveldima iš paruoštos būsenos (`logika.js` `gedimai` → `nulis`: nėra žingsnio `kistukas`, `s.ind` lieka `true`). Prieštarauja pačios pamokos saugos sąrašui ir STANDARTAS „Privaloma eilė“. | Lizdų kabelis → N šyna po relės → mėlyna; dinamometrinis → šynos; patraukti; multimetras ×2; Apkrova, Perkrova, Nuotėkis; Baigiau |
| E4-2 | **sauga** | Gedime „kvapas“ į rusenantį skydelį vėl įjungiama įtampa – jokios klaidos ir paaiškinimo, kiek nori kartų; 100 iš 100. Taip pat ir po skambučio („Iki tol to, kas išjungta, nejunk“). | įvadinis išj. → įj. → išj. → telefonas: elektrikas → Baigiau |
| E4-3 | vidutinė, fizika | Gedime „automatas“ trumpai sujungęs šildytuvas gauna įtampą ir automatas neiššoka, jei ji paduodama įvadiniu jungtuvu ar rele (tikrinamas tik paties automato kėlimas; `jungti()` tikrina tik nuotėkį). Šildytuvas „veikia“. | įvadinis išj. → 4 automatas įj. → įvadinis įj. |

Siūlymai: E4-1 – `nulis.paruosti` nustatyti `s.ind` į `false` ir pirmu žingsniu įdėti `Z.kistukas`. E4-2 – įjungimas, kai `z.kvapas`, yra klaida. E4-3 – `jungti()` tikrinti ir `z.trump`.

## E4 smulkmenos (verdikto nekeičia)

- Planas, 1440 ir 390 px: mygtukai „Šviesos linija“ ir „Orkaitės linija“ uždengia užrašus „Apšvietimas“ ir „Orkaitė“.
- 390 px: aparatų užrašai 3D skydelyje (30 mA, B16, žymos) be priartinimo neįskaitomi, o 1 žingsnis liepia pagal juos atpažinti.
- Gedime „automatas“: kartotinai kelti automatą į trumpąjį galima be paaiškinimo, kodėl negerai; pamoką galima baigti su kitu išjungtu automatu, o rašoma „Viskas padaryta ir veikia“.
- Žymas galima atspėti neišjungus automato (lieka tik klausimas „Ar tikrai?“, balas nemažėja).
- „Įrankiai ir medžiagos“: „kirtiklis“, „skirtuminės apsaugos įtaisas“, o pamokoje – „jungtuvas“, „nuotėkio relė“.
- **Tikrinti** (šaltinių netikrinau): „Įjungus orkaitę ir virdulį automatas vis išsijungia“ (22 A per B16 – 1,36 In, atjungimas per valandą negarantuotas); perveržtas gnybtas „pataisomas“ paveržus iš naujo, nors tekstas sako, kad gysla įtrūkusi.

## S1 (rodoma): nauja klaida, kurią anksčiau praleidau

Gedimas „kvapas“ – užuomina sukasi ratu arba veda į klaidą (patvirtinta naršyklėje su `mokykla.html`; yra ir 951d52b, kuriai daviau „galima“):

- uždarius dugno vožtuvą (1 veiksmas) „Užuomina“ be galo siūlo svirtį ir niekada – atidaryti vožtuvą;
- nusukus sifoną (natūralu ieškant kvapo) siūlo svirtį → „vanduo paleistas, kai nuotakas neprijungtas“, ir taip vėl;
- nuėmus maišytuvo dalis siūlo svirtį, kurios sąsaja nerodo; ventilių atvejais – į klaidą.

Priežastis – `s1/logika.js` gedimo žingsnis `uzpildyti`: `kitas` visada `svirtis`. Išeitis mokiniui yra („Atgal“, „Iš naujo“, pačiam surinkti), todėl tai ne aklavietė, bet taisyti pirmiausia.

**Kodėl praleista:** mano teste `e % 3 === 2` ir `gedimai[e % 6]` kartu parinkdavo tik 2 gedimus iš 6 (S1, E1, S2). Ištaisyta; perleista visoms rodomoms.

## S1 du seni užuominų atvejai ir S2 naujas etapas

- S1: abu ištaisyti (už gedimo „kvapas“ ribų pažeidimų 2×5000 nėra; „svirtis“ be maišytuvo lieka tik „kvapas“).
- S2: 30 min. etapas su dviem slėgio atstatymais veikia (9,0 → 8,7 → 9,0; tada 30 min. ir 2 val.); atsitiktinis 2×5000 su privalomu nauju etapu – be pažeidimų. Slėgį atstato pati programa, mokinys tik tris kartus žiūri į manometrą.

## Kas patikrinta

- `npm test` 128/128; `kokybe-radiniai.mjs` 15/20 (5 nauji krenta: 3 E4, 2 S1).
- Atsitiktinis, 5000 epizodų, sėklos 1 ir 7: E4 (savos saugos, pabaigos ir fizikos taisyklės) – 16/16 klaidų rūšių, nelūžta, pagalba visur pasiekia pabaigą; „Pats“ saugos eilės apeiti nepavyko; krenta tik E4-1, E4-2 ir smulkmena apie išjungtą automatą (E4-3 atsitiktinai nepasiekiamas – tikrintas tiksliniu testu). E1, E2, S2, S3, E3 – be pažeidimų.
- Naršyklėje tikrais mygtukais, E4, 1440 ir 390 px: abi dalys (100 iš 100), `klaidos.mjs` 16/16, `gedimai.mjs` 6/6, `kita.mjs` (klaviatūra, tempimas, perkrovimas) – blogų 0, konsolė švari (8 s riba – laikinoje kopijoje 40 s).
- `mokykla.html` (a0d65b1) sutapo su šaltiniais.
- Repozitorijos tvarka: `kurimas` turi netyčia įkeltus `undefined/P1m-neivyko.png` ir `undefined/P1s-neivyko.png` (82a319b) – ištrinti.

Nepatikrinta: kurimas po 7e92371 (86570f2: smulkūs `app.js`, `valdikliai.js` keitimai, S6, L1), tikras telefonas, FPS, ekrano skaitytuvai, šaltinių ir normų atitiktis, paskelbtas artefaktas.

---

# KOKYBĖ: galutinė pakartota patikra po pataisų (951d52b, su kurimas iki „E1, E2, E5: skydelis arčiau“), 2026-12-28 ~16:05 UTC

## Verdiktas: **S1, E1, S2, E2, S3, E3 galima rodyti**

| Pamoka | Rodyti? | Liko |
|---|---|---|
| S1 | galima | 2 reti užuominos atvejai (žemiau) |
| E1 | galima | R3, R4 ištaisyti |
| S2 | galima | R5, R6 ištaisyti |
| E2 | galima | R3, R7, R8 ištaisyti |
| S3 | galima | R9 (burbuliukas), R10 (pravala) ištaisyti |
| E3 | galima | R11 (tekstas) ištaisytas |

Žemiau esanti ankstesnė sekcija (su „ne“) galioja senesniam kodui; ji palikta dėl atkartojimo žingsnių.

Liko smulkmenos (tik S1, rasta atsitiktiniu testu, naršyklėje nebandyta):
- „Gedimas“ lėtai bėga: nuėmus sifoną ir vietoj jo prijungus tiesų vamzdį, užuomina siūlo sifono dugną, kurio nėra (2 kartai per 5000 epizodų, sėkla 1).
- Nuėmus žarnelę su atsuktu maišytuvu pagalba siūlo svirtį, kurios sąsaja nerodo (3–5 kartai per 5000, keliai > 20 veiksmų).
- Atkartoti: `node tests/kokybe-atsitiktinis.mjs S1 5000 1` (ir sėkla 7).

Patikrinta: `npm test` 95/95; `kokybe-radiniai.mjs` 15/15; atsitiktinis perrinkimas su savomis saugos taisyklėmis, 5000 epizodų, sėklos 1 ir 7 – E1, S2, E2, S3, E3 be pažeidimų; naršyklėje visos šešios, 1440 ir 390 px: abi dalys, `klaidos.mjs` (23, 18, 23, 22, 27, 10), `gedimai.mjs` – blogų 0, konsolė švari; `mokykla.html` atitinka šaltinius.

Nepatikrinta: E4, E5, E6, S4, P1, L1 naršyklėje; nauji „Baigta, kai“ tekstai ir pataisyti vaizdai akimis (kadrus žiūrėjau tik eaa3bf9); paskelbtas artefaktas; tikras telefonas; FPS; šaltinių ir normų atitiktis.

---

# KOKYBĖ: S1, E1, S2, E2, S3, E3 (kurimas d19765d), 2026-12-28 ~14:50 UTC

## Verdiktas

| Pamoka | Rodyti? | Kodėl |
|---|---|---|
| S1 (rodoma) | **galima** | 2 vidutinės užuominų klaidos (R1, R2), 2 smulkmenos |
| E1 (rodoma) | **ne, kol nepataisyta R3** | saugos eilę galima apeiti ir gauti 100 iš 100; R4 pagalba veda į kritinę klaidą |
| S2 (rodoma) | **ne** | R5 kritinė: bandymas „išlaikomas“ atjungta jungtimi, jungiama su 8,6 bar; R6 pagalba įstringa |
| E2 (rodoma) | **ne** | R3 saugos eilė; R7 pagalba įstringa; R8 smulkmena |
| S3 (nerodoma) | **ne** | R9 gulsčiuko burbuliukas rodo atvirkščiai (tai ir Naujoko M48); R10 smulkmena |
| E3 (nerodoma) | **galima** (po Naujoko bandymo) | tik tekstai: R11 |

„Ne“ E1 – griežtas vertinimas pagal STANDARTAS.md („Privaloma eilė … Praleidus – pamoka stabdoma“). Pataisa maža.

## Radiniai ir atkartojimas

`node tests/kokybe-radiniai.mjs` – 5/15: seni 5 laikosi, 10 naujų krenta (kiekvienas žemiau turi savo eilutę teste; R9, R11 – tekstas / piešinys).

- **R5 (S2, kritinė, naršyklėje patvirtinta).** „Pats“ → slėgio bandymo žingsnis → Rankos: užveržiama veržlė (atsukti) → Pompa 9 bar → Manometras du kartus: „Jungtys sausos. Bandymas išlaikytas“, nors vamzdis atjungtas ir galas atviras. Tada žiedas → Rankos: atvamzdis – vamzdis prijungiamas su 8,6 bar be klaidos. Pakartojus bandymą gaunama 100 iš 100.
- **R6 (S2, aukšta, naršyklėje).** „Su pagalba“, „Užmauk veržlę ir žiedą“: mova, vamzdis į movą, tada žiedas anksčiau už veržlę (be klaidos) → pagalba siūlo Rankos → vamzdžio galas, o taško nėra. Išeitis tik „Atgal“, „Iš naujo“ arba movą nuimti savo nuožiūra. Atsitiktinis testas: ~150 kartų per 5000 epizodų.
- **R7 (E2, aukšta, naršyklėje).** „Su pagalba“, „Sujunk laidus dėžutėje“: PE laidelį įkišti į lizdo ⏚ anksčiau, nei sujungtas dėžutėje (be klaidos) → pagalba siūlo PE gnybtą, kurio antrojo taško nėra. Tas pats su L ir N.
- **R3 (E1, E2, sauga, naršyklėje E1).** „Pats“: išjungti automatą → indikatorius (lizdas, L–N, L–PE, N–PE, lizdas) → tik tada spynelė → baigti darbą: „Išlaikyta 100 iš 100“. Taip pat praeina nuėmus spynelę po patikros ir uždėjus vėl, netikrinus iš naujo. Siūlymas: nuimant spynelę ar įjungiant automatą išvalyti patikrą, matavimus be spynelės neįskaityti.
- **R4 (E1, vidutinė, naršyklėje).** „Su pagalba“, „Uždaryk viską“: atsukti šviestuvo varžtus, viską uždėti, nuimti spynelę → pagalba liepia nuimti gaubtą → „Automatas neužrakintas“; po „Grįžti prieš klaidą“ siūlo tą patį. Ratą nutraukia tik pačiam uždėta spynelė.
- **R1 (S1 „Gedimas“, lėtai bėga, vidutinė).** Kibiras → Rankos: sifono veržlė (nuimamas visas sifonas) → užuomina rodo į sifono dugną, kurio nebėra; kad reikia pakabinti sifoną, nepasako.
- **R2 (S1 „Pats“, vidutinė).** Praleisti apatinę dugno vožtuvo tarpinę, pripilti praustuvą (laša) → „Užuomina“ liepia nusukti sifoną ir veržlę, neatidarius vožtuvo → potvynis, kritinė klaida. Su sėkla 1 – 104, su sėkla 7 – 110 kartų per 5000 epizodų.
- **R8 (E2, smulkmena).** Pamoką galima baigti palikus spynelę ant kito automato (ta grandinė lieka išjungta).
- **R9 (S3, vidutinė, fizika).** `src/pamokos/s3/piesiniai.js:5` `cx="${120 + x}"`: pakėlus praustuvo (kairį) galą burbuliukas eina į dešinę, tikrame gulsčiuke – į aukštesnį galą.
- **R10 (S3, smulkmena).** Gedimas „dangtelis“: pravalą nuimti neužsukus vandens galima be pasekmės (įsukti atgal – jau klaida, tad iki galo apeiti neišeina).
- **R11 (E3, smulkmena).** „Akimirksniu C16 išjungia tik nuo 160 A, o B16 – nuo 80 A“ prieštarauja tos pačios pamokos „B – nuo 3–5, C – nuo 5–10“: 80 ir 160 A yra garantuoto išjungimo ribos, ne „tik nuo“.

Dar smulkmenos:
- 390 px: kai rankoje yra daiktas, kitas paryškintas įrankis („imk šitą“) dažnai lieka už juostos krašto (`src/sasaja/app.js:135` paslenka tik tuščiomis rankomis; matyta S3, E3 kadruose).
- S1: po 15 min patikrinimo dar kartą paveržus sifono veržlę pamoka lieka baigta (`SVARIAI=1 node tests/kokybe-atsitiktinis.mjs S1 3000 1`).
- S1: nuėmus žarnelę su atsuktu maišytuvu pagalba siūlo „svirtį“, kurios sąsaja nerodo (tik atsitiktiniame teste, ilgas kelias).
- Įkeltas `mokykla.html` atsilieka nuo šaltinių: `npm run surinkti` pakeičia vieną MOKYTOJO sakinį („…pro angą matyti pati veržlė…“).

„Tikrinti“ (normų neišgalvoju, šaltinių netikrinau): E3 „lemputės prigęsta“ lizdų linijoje; E3 gedimo „šilta siena“ taisymas „grąžinti B16“ skamba, lyg automatą keistų pats mokinys; S3 oro vožtuvas vietoj vėdinimo virš stogo („kitas stovas vėdinamas“).

S3 ir E3 kadrai (1440 ir 390): kitas žingsnis aiškus, vidinių užrašų ir rašybos klaidų nepastebėta, mygtukai turinio ilgam neuždengia.

## Kas patikrinta

- `npm ci`, `npm test` 70/70.
- Atsitiktinis perrinkimas: po 5000 epizodų, sėklos 1 ir 7, visos šešios. Saugos ir pabaigos taisyklės dabar parašytos visoms (`tests/kokybe-atsitiktinis.mjs`); niekas nelūžta, neaprašytų klaidų nėra; E3 be pažeidimų. E4 papildomai tik bendra patikra be savų saugos taisyklių – nelūžta, pagalba pasiekia pabaigą.
- Naršyklėje tikrais mygtukais (`visos.html`), visos šešios, 1440 ir 390 px: abi dalys, `klaidos.mjs` (S1 23, E1 18, S2 23, E2 22, S3 27, E3 10) ir `gedimai.mjs` – perėjo, blogų 0, konsolė švari (testo 8 s laiko riba apkrautoje mašinoje per maža – leista su 40 s).
- Radiniai, patvirtinti ir naršyklėje: R3 (E1), R4, R5, R6, R7; R3 (E2) – tik logikoje.
- Nepatikrinta: E4 (ne šios užduoties), paskelbtas artefaktas, tikras telefonas, FPS, šaltinių atitiktis, R1, R2, R8, R10 naršyklėje (tik logikoje).

---

# KOKYBĖ: pakartota po `app.js` keitimo (kurimas 9a6462d), 2026-12-28 ~11:48 UTC

## S1 ir E1 galima skelbti. S2 ir E2 naršyklėje irgi pereina.

- S1, E1, S2, E2: abi dalys tikrais mygtukais 1440 ir 390 px – perėjo, konsolė švari.
- `klaidos.mjs`: S1 23/23, E1 18/18, S2 21/21, E2 22/22, blogų 0.
- `npm test` 63/63, `kokybe-radiniai.mjs` 5/5.
- Nepatikrinta: S3 ir E3 naršyklėje, paskelbto artefakto turinys, tikras telefonas, FPS, šaltinių atitiktis.

---

# KOKYBĖ: galutinė patikra po užšaldymo (kurimas f776dee), 2026-12-28 ~11:07 UTC

## S1 ir E1 galima skelbti.

- Naršyklėje tikrais mygtukais: S1 ir E1, abi dalys, 1440 ir 390 px – perėjo, konsolė švari (testo 8 s laiko riba apkrautoje mašinoje neužtenka – leista su 40 s; programa ta pati).
- Klaidos sąsajoje (`klaidos.mjs`): S1 23/23, E1 18/18, blogų 0.
- `tests/kokybe-radiniai.mjs` 5/5.
- `acaa074`: atsitiktinis perrinkimas S1, E1, S2, E2, S3, E3 po 1500 epizodų – be pažeidimų (saugos taisyklės savos tik S1 ir E1; kitoms – nelūžta, pagalba pasiekia pabaigą, klaidos aprašytos).
- Nepatikrinta: paskelbto privataus artefakto turinys, tikras telefonas, FPS, šaltinių atitiktis, S2/E2/S3/E3 naršyklėje.

---

# KOKYBĖ: pakartota po pataisų (kurimas 3cd5cb8), 2026-12-28 ~09:27 UTC

## Verdiktas: **S1 ir E1 galima skelbti** (logikos lygiu). Visi 5 radiniai ištaisyti.

- `node tests/kokybe-radiniai.mjs` – 5/5 (buvo 0/5). `npm test` – 52/52.
- `node tests/kokybe-atsitiktinis.mjs <S1|E1|S2|E2> 3000 1`: S1, E1, S2 – be pažeidimų; klaidų rūšių pasiekta 23/23, 14/18 (E1; nepasiekta beApsaugos, nematuota, nepatempta, neuzverzta – jas tikrina `klaidos.mjs`), 21/21.
- E2 (dar nerodoma), smulku: įstačius mechanizmą nepatempus laidų, „su pagalba“ nepasiūlo jo išimti ir patempti – veda pas elektriką, kur įrašoma „nepatempta“. Atitinka „paslėptos klaidos“ taisyklę; spręsti MOKYKLAI.
- Ankstesni „S2 lūžta / užstringa“ rezultatai buvo mano testo klaida (naudojau `kelias()`, kuris negrįžta į ankstesnį žingsnį); testas pataisytas, programa nekalta.
- Nepatikrinta šiame paleidime: naršyklė su `3cd5cb8` (tikri mygtukai) – bus po užšaldymo 10:45.

---

# Ankstesnis radinys: pamokos S1 ir E1 (kurimas 976235a), 2026-12-28 ~08:50 UTC

## Verdiktas: **E1 dar neskelbti** be 1 pataisos (saugos klaida). S1 – 3 vidutiniai radiniai.

Atkartoti: `node tests/kokybe-radiniai.mjs` (dabar 0/5, pataisius turi būti 5/5).

| # | Svarba | Radinys | Kaip atkartoti |
|---|---|---|---|
| 1 | **Kritinė (sauga)** | E1 „Gedimas“, visi 6 gedimai: kartą išjungus ir vėl įjungus automatą (natūralu tikrinant požymį) „Užuomina“ liepia **atsukti dėžutę / nuimti gaubtą su įtampa** → „Darbas sustabdytas: pavojinga klaida“. Saugos žingsniai laikomi atliktais, nes `atlikta()` priima `s.z.ijungta` (`e1/logika.js`, `atjungti`…`indPo`) | Gedimas → Rankos → automatas „Šviesa“ 2 kartus → Užuomina. Patvirtinta naršyklėje: `kadrai/e1-gedimas-uzuomina-itampa.jpg` |
| 2 | Vidutinė | E1 „Išbandyk“: išjungus automatą „su pagalba“ be galo siūlo klavišą ir niekada – įjungti automatą | pereiti iki „Išbandyk“, išjungti automatą |
| 3 | Vidutinė | S1 „pilnas“: užsukus ventilius (svirtis atsukta) pagalba be galo siūlo svirtį, neliepia atsukti vandens | žr. testą |
| 4 | Vidutinė | S1 gedimas „lėtai bėga“: atsukus maišytuvą užuomina liepia nusukti sifono dugną, programa atsako „Pirma uždaryk maišytuvą“ | Gedimas → svirtis → Užuomina |
| 5 | Vidutinė („kiekviena klaida turi pasekmę“) | S1: praustuve 8 l, nuimamas sifonas, dugno vožtuvo veržlė ir pats vožtuvas – jokios pasekmės, vanduo dingsta | išbandyti pilnu praustuvu → kamštis → svirtis → ardyti iš apačios |

Smulkiau (netestuojama, sprendžia MOKYKLA): S1 pamoką galima baigti palikus atsuktą maišytuvą; E1 – palikus automatą išjungtą ir užrakintą (kelias: … → T mygtukas → spynelė).

## Kas patikrinta ir gerai
- `npm test` 38/38; `eiga.mjs` S1, E1 abi dalys 1440 ir 390 px – pereina, konsolė švari; `kita.mjs` 0 blogų; `klaidos.mjs` 22/22 ir 18/18 su pasekme.
- `node tests/kokybe-atsitiktinis.mjs S1|E1 3000 1` – atsitiktiniai sąsajos leidžiami veiksmai (489 tūkst. / 223 tūkst.): programa nelūžta nė karto, visos klaidos aprašytos; E1 jokio atsitiktinio kelio, kur laidai keičiami ar atidaroma be atjungimo ir spynelės **be klaidos**, nerasta (sauga neprašokama).
- „Atgal“ / „Iš naujo“ yra variklyje visada – visiškai įstrigti negalima; radiniai 2–4 yra pagalbos, ne variklio.

## Nepatikrinta
Tikras telefonas, kadrai per sekundę, ekrano skaitytuvai, meistro peržiūra, ar skaičiai atitinka šaltinius.
