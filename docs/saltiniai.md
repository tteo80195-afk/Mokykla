# Šaltiniai ir jų patikra

Sudarė MOKYTOJAS, 2026-12-28 (UTC).

**Ką reiškia `patikrinta`.** `taip` – skaičių ar taisyklę perskaičiau nurodytame tekste ir žinau punktą (gamintojo instrukcijoje – skyrių). Tai **nereiškia**, kad patikrinta, jog tai naujausia redakcija, jei šaltinis yra kopija. `ne` – neradau, punktas nežinomas, šaltinis antrinis arba tai praktikos skaičius. Mokiniui `ne` rodoma kaip „tikslinama“.

**Prieigos ribos.** e-seimas.lrs.lt aktų puslapiai ir dalis vert.lt per WebFetch neatsidarė, e-tar.lt ir esavadai.lt neleidžia automatinio skaitymo. Todėl dalis aktų skaityta iš kopijų (infolex.lt, temidy.lt, suvirinimopasaulis.lt, statybajums.lt) arba iš paieškos ištraukų. Meistras ar savininkas turėtų sutikrinti su e-seimas.

## 0. Ką fizinis asmuo gali pats daryti savo namų elektros instaliacijoje

**Išvada: NEAIŠKU.** Neradau nuostatos, kuri aiškiai leistų neatestuotam žmogui keisti savo namų stacionarią instaliaciją, ir neradau nuostatos, kuri tai aiškiai draustų būtent buities vartotojui savo namuose. Saugesnis variantas, kurį vartoja pamokos: **„darbą turi atlikti ar patikrinti atestuotas elektrikas“**. Jokio darbų sąrašo „galima pačiam“ mokiniui nerodyti.

| Aktas ir punktas | Ką jame radau | Redakcija / patikrinta |
|---|---|---|
| Energetikos įstatymas (IX-884), 22 str. | Atestatas reikalingas elektros įrenginių įrengimo ir eksploatavimo **veiklai**. Išimties asmeniui, dirbančiam savo reikmėms, straipsnyje neradau. | infolex.lt nurodo str. redakciją nuo 2026-06-01; skaityta santrauka, ne pažodinis tekstas – **ne** |
| Energetikos įstatymas, 2 str. | „Energetikos veikla“ apibrėžta kaip ekonominė veikla. Iš to galima manyti, kad darbas sau nėra „veikla“, bet tai aiškinimas, ne norma. | infolex.lt santrauka – **ne** |
| Saugos eksploatuojant elektros įrenginius taisyklės (1-100), 2–3 p. | Taikomos ir elektros vartotojams, įrenginiams virš 50 V kintamosios srovės; netaikomos buitiniams kilnojamiesiems prietaisams. | skaityta suvestinė nuo 2021-07-20 (kopija) |
| Tos pačios taisyklės, 15 p. | Savarankiškai dirbti **veikiančiuose** įrenginiuose gali tik ne jaunesni kaip 18 m., pasitikrinę sveikatą, instruktuoti, apmokyti, atestuoti ir turintys pažymėjimą. Veikiantis – ir tas, kurį galima bet kada įjungti, t. y. ir išjungta namų grandinė. | 2021-07-20 kopija; vėlesnis pakeitimas 1-105 (nuo 2024-05-25) matomoje dalyje keičia 10–11 p., ar keistas 15 p. vėliau – **iki galo nepatikrinta** |
| VERT atestavimo taisyklės (2024-11-05 nutarimas O3E-1388), 1–10 p. | Išimties darbams savo namuose tuose punktuose nėra; priedai neperskaityti. | vert.lt PDF, dalinai – **ne** |
| VERT puslapis apie atestatų išdavimą | Energetikos veikla be atestato draudžiama; išimties gyventojams nemini. | aiškinamasis puslapis, ne teisės aktas |

Parduotuvių ir elektrikų svetainės teigia, kad pats gali pakeisti lemputę, lizdo ar jungiklio rėmelį, pakabinti šviestuvą ant esamo išvado. Teisės akto, kuris tai pasakytų, neradau, todėl tai nėra šaltinis.

**→ KOORD / savininkui:** vienareikšmį atsakymą gali duoti tik VERT (raštiškas paklausimas). Iki tol formuluotės nekeisti.

## Kas dar nepatikrinta

- Elektrinių matavimų ribos (1 MΩ, 500 V) – iš antrinio IEC 60364-6 aprašo.
- Gyslų spalvų punktas galiojančioje EĮĮBT (1-22) redakcijoje.
- Apšvietimo automato dydis (10 A yra praktika).
- Laido atsargos ilgis dėžutėje.
- Žarnelės lenkimo spindulys, veržimo momentai, G 3/8 sriegis, nuotako skersmuo – priklauso nuo gaminio.
- STR 2.07.01 vamzdyno bandymo (1,5 × darbinis slėgis) punkto numeris.
- Jungiklių aukščio vaikų patalpose punktas 1-28 taisyklėse.
- Lizdo aukštis: privalomo aukščio 1-309 matomame tekste neradau (ankstesnėje 2007 m. redakcijoje buvo 30 ir 115 cm); 30 cm yra praktika.
- Lizdų grandinės 2,5 mm² ir 16 A automatas – praktika; rasta norma leidžia butų grupinėms linijoms nuo 1,5 mm² (1-52, 25 p.).
- PE atšakojimas dėžutėje – praktika, punktas neperskaitytas.
- Vamzdžių jungtys: skaičiai yra konkrečių gamintojų (Uponor, KAN-therm); kitos sistemos gali reikalauti kitų. Užveržiamos jungties veržimo momento neradau.
- STR 2.07.01, HN ir LST reikalavimų presuojamoms jungtims atskirai neieškojau.

## Skaičiai pagal pamokas

Lentelės sudarytos iš `data/pamokos/*.json`.

### E1 Jungiklis ir šviestuvas

| Žingsnis | Reikšmė | Kas tai | Šaltinis | Punktas | Patikrinta |
|---|---|---|---|---|---|
| 1 | 50 | V kintamosios srovės (virš šios ribos galioja saugos taisyklės) | Saugos eksploatuojant elektros įrenginius taisyklės | 3 p. | taip |
| 1 | 230 | V (vienfazio tinklo įtampa) | bendra žinia, atskirai netikrinta | - | ne |
| 2 | atjungti, neleisti įjungti, iškabinti ženklą, patikrinti, ar nėra įtampos | darbų eiliškumas | Saugos eksploatuojant elektros įrenginius taisyklės | 80 p. | taip |
| 3 | prieš tikrinant įtampos nebuvimą | indikatoriaus patikros laikas | Saugos eksploatuojant elektros įrenginius taisyklės | 84 p. | taip |
| 4 | dviejų polių indikatorius, išbandytas ir patikrintas | priemonė | Saugos eksploatuojant elektros įrenginius taisyklės | 82-84 p. | taip |
| 5 | po tikrinimo | antra indikatoriaus patikra (griežčiau nei Saugos taisyklių 84 p., kur rasta tik patikra prieš) | mokyklos saugos standartas | Sauga | ne |
| 6 | 0,8-1,7 | m (bendrojo apšvietimo jungiklio aukštis nuo grindų) | Apšvietimo elektros įrenginių įrengimo taisyklės | 165 p. | taip |
| 6 | 1,8 | m (vaikų patalpose ne žemiau) | Apšvietimo elektros įrenginių įrengimo taisyklės | punktas neperskaitytas | ne |
| 6 | 30 | cm (horizontalios instaliacijos zonos plotis) | Elektros linijų ir instaliacijos įrengimo taisyklės | 53 p. | taip |
| 6 | 20 | cm (vertikalios instaliacijos zonos plotis) | Elektros linijų ir instaliacijos įrengimo taisyklės | 53 p. | taip |
| 6 | 15 | cm (horizontalios zonos pradžia nuo lubų; nuo grindų 15 ir 90 cm) | Elektros linijų ir instaliacijos įrengimo taisyklės | 53 p. | taip |
| 6 | 10 | cm (vertikalios zonos pradžia nuo durų, langų kraštų ir kampų) | Elektros linijų ir instaliacijos įrengimo taisyklės | 53 p. | taip |
| 7 | 1,5 | mm² (mažiausias varinės gyslos skerspjūvis apšvietimo grandinei) | Elektros linijų ir instaliacijos įrengimo taisyklės | 5 p. ir 1 priedo 1 lentelė | taip |
| 7 | 10 | A (dažnas apšvietimo grandinės automatas; tikrą dydį parenka elektrikas pagal skaičiavimą) | praktika, norma nerasta | - | ne |
| 8 | 11 | mm (izoliacijos nuėmimo ilgis WAGO 221, 4 mm² serijai) | WAGO 221 serijos jungties su svirtelėmis duomenys | gaminio duomenys, strip length | taip |
| 8 | 0,2-4 | mm² (šios jungties vienvielių gyslų skerspjūvio ribos) | WAGO 221 serijos jungties su svirtelėmis duomenys | gaminio duomenys | taip |
| 8 | 10-15 | cm (paliekama laido atsarga dėžutėje) | praktika | 14 p. | ne |
| 9 | mėlyna | N gyslos spalva | Elektros įrenginių įrengimo bendrosios taisyklės | spalvų punkto numeris galiojančioje redakcijoje nepatikrintas | ne |
| 10 | žalia-geltona | PE gyslos spalva | Elektros įrenginių įrengimo bendrosios taisyklės | spalvų punkto numeris galiojančioje redakcijoje nepatikrintas | ne |
| 11 | vienpolis jungiklis fazinio laidininko grandinėje | jungimo taisyklė | Apšvietimo elektros įrenginių įrengimo taisyklės | 164 p. | taip |
| 12 | varžtiniai ar spyruokliniai gnybtai, presavimas, virinimas, litavimas | leidžiami sujungimo būdai (susukimo sąraše nėra) | Elektros linijų ir instaliacijos įrengimo taisyklės | 13 p. | taip |
| 12 | tik dėžutėse, gnybtų korpusuose, nišose ar aparatų korpusuose | sujungimų vieta | Elektros linijų ir instaliacijos įrengimo taisyklės | 18 p. | taip |
| 13 | srieginė lizdo dalis jungiama prie nulinio laidininko | jungimo taisyklė | Apšvietimo elektros įrenginių įrengimo taisyklės | 153 p. | taip |
| 13 | PE jungiamas prie atskiro korpuso gnybto, jo nejungti su N šviestuvo viduje | jungimo taisyklė | Apšvietimo elektros įrenginių įrengimo taisyklės | 42 p. | taip |
| 14 | dėžutės uždengiamos dangteliais | reikalavimas | Elektros linijų ir instaliacijos įrengimo taisyklės | 19 p. | taip |
| 15 | 1 | MΩ (mažiausia izoliacijos varža 230/400 V grandinei) | IEC 60364-6 izoliacijos varžos ribos | 61.1 lentelė (pagal antrinį šaltinį) | ne |
| 15 | 500 | V nuolatinės srovės (bandymo įtampa) | IEC 60364-6 izoliacijos varžos ribos | 61.1 lentelė (pagal antrinį šaltinį) | ne |

### E2 Kištukinis lizdas ir jo grandinė

| Žingsnis | Reikšmė | Kas tai | Šaltinis | Punktas | Patikrinta |
|---|---|---|---|---|---|
| 1 | atjungti, neleisti įjungti, iškabinti ženklą, patikrinti, ar nėra įtampos | darbų eiliškumas | Saugos eksploatuojant elektros įrenginius taisyklės | 80 p. | taip |
| 2 | išbandytas ir patikrintas indikatorius; veikimas tikrinamas prieš naudojant | priemonė | Saugos eksploatuojant elektros įrenginius taisyklės | 82-84 p. | taip |
| 3 | 0,5 | m (mažiausias atstumas nuo dujų vamzdžių iki lizdo) | Specialiųjų patalpų ir technologinių procesų elektros įrenginių įrengimo taisyklės | 38 p. | taip |
| 3 | 0, 1 ir 2 | vonios ir dušo zonos, kuriose lizdai draudžiami | Specialiųjų patalpų ir technologinių procesų elektros įrenginių įrengimo taisyklės | 128 p. | taip |
| 3 | 15-45 | cm nuo grindų (apatinė horizontali instaliacijos zona: prasideda 15 cm, plotis 30 cm) | Elektros linijų ir instaliacijos įrengimo taisyklės | 53 p. | taip |
| 3 | 30 | cm (įprastas lizdo aukštis; privalomo aukščio galiojančiose taisyklėse neradome) | praktika | - | ne |
| 4 | 30 | mA (didžiausia srovės nuotėkio relės suveikimo srovė lizdų grupei) | Specialiųjų patalpų ir technologinių procesų elektros įrenginių įrengimo taisyklės | 57 p. | taip |
| 4 | 16 | A (dažnas lizdų grandinės automatas; dydį parenka elektrikas pagal kabelį ir lizdą) | praktika | - | ne |
| 4 | 10 | A (mažiausia vardinė lizdo su apsauginiu kontaktu srovė) | Specialiųjų patalpų ir technologinių procesų elektros įrenginių įrengimo taisyklės | 37 p. | taip |
| 4 | 16 | A (virš šios srovės prietaisui reikia atskiros linijos) | Elektros linijų ir instaliacijos įrengimo taisyklės | 53 p. | taip |
| 5 | 1,5 | mm² (mažiausias leidžiamas varinių laidininkų skerspjūvis buto grupinei linijai) | Specialiųjų patalpų ir technologinių procesų elektros įrenginių įrengimo taisyklės | 25 p. | taip |
| 5 | 2,5 | mm² (įprastai lizdų grandinėms; tai praktika, ne rasta norma) | praktika | - | ne |
| 5 | 3 | gyslos ar daugiau (L, N, PE iki lizdo) | Specialiųjų patalpų ir technologinių procesų elektros įrenginių įrengimo taisyklės | 27 p. | taip |
| 6 | pagal gamintojo matą ant mechanizmo | mm (izoliacijos nuėmimo ilgis) | lizdo instrukcija | - | ne |
| 6 | 10-15 | cm (paliekama laido atsarga; ilgio norma nenurodo) | praktika | - | ne |
| 7 | žalia-geltona | PE gyslos spalva | Elektros įrenginių įrengimo bendrosios taisyklės | spalvų punkto numeris galiojančioje redakcijoje nepatikrintas | ne |
| 8 | mėlyna – N, ruda – L | gyslų spalvos | Elektros įrenginių įrengimo bendrosios taisyklės | spalvų punkto numeris galiojančioje redakcijoje nepatikrintas | ne |
| 9 | PE atšakojamas neišardant pagrindinės linijos | jungimo taisyklė | praktika pagal EĮĮBT principą, punktas neperskaitytas | - | ne |
| 9 | varžtiniai ar spyruokliniai gnybtai, presavimas, virinimas, litavimas | leidžiami sujungimo būdai | Elektros linijų ir instaliacijos įrengimo taisyklės | 13 p. | taip |
| 11 | 1 | MΩ (mažiausia izoliacijos varža) | IEC 60364-6 izoliacijos varžos ribos | 61.1 lentelė (pagal antrinį šaltinį) | ne |
| 12 | pagal relės gamintoją | mėnesiai (kaip dažnai spausti bandymo mygtuką) | relės instrukcija | - | ne |

### S2 Vamzdžių jungtys: PEX, daugiasluoksnis, presavimas ir užveržimas

| Žingsnis | Reikšmė | Kas tai | Šaltinis | Punktas | Patikrinta |
|---|---|---|---|---|---|
| 2 | U, C arba TH (pagal vamzdžio skersmenį ir sistemą) | presavimo žiaunų profilis (KAN-therm ultraPRESS) | KAN-therm puslapis „Jungimo technika“ | skyrius „Jungimo technika“ | taip |
| 2 | 10 | bar (didžiausias darbinis slėgis, Uponor MLC 16 x 2) | Uponor daugiasluoksnių | 1 lentelė, 6 p. | taip |
| 2 | 95 | °C (didžiausia trumpalaikė temperatūra; nuolatinė 70 °C) | Uponor daugiasluoksnių | 1 lentelė, 6 p. | taip |
| 3 | statmenai ašiai | pjūvio kryptis | Uponor daugiasluoksnių | 17 p. | taip |
| 4 | 80 | mm (16 x 2 daugiasluoksnis, lenkiant ranka) | Uponor daugiasluoksnių | 1 lentelė, 6 p. | taip |
| 4 | 64 | mm (16 x 2 daugiasluoksnis su vidine spyruokle) | Uponor daugiasluoksnių | 1 lentelė, 6 p. | taip |
| 4 | 128 | mm (16 mm PEX šaltai: 8 x išorinis skersmuo) | Uponor PEX vamzdynų sistemos techninė informacija | 6.5 sk. | taip |
| 4 | 80 | mm (16 mm PEX su lenkimo atrama ar pašildžius: 5 x išorinis skersmuo) | Uponor PEX vamzdynų sistemos techninė informacija | 6.5 sk. | taip |
| 5 | 2 | mm (mažiausia matoma nuožula po kalibravimo, Uponor MLC) | Uponor daugiasluoksnių | 18 p. | taip |
| 6 | vamzdis matomas kontrolinėje angoje | įstūmimo kriterijus | Uponor daugiasluoksnių | 19 p. | taip |
| 7 | 1 | kartas (įvorės presavimų skaičius) | KAN-therm puslapis „Jungimo technika“ | skyrius „Jungimo technika“ | taip |
| 8 | 0,5-1 | mm (žiedo atstumas nuo vamzdžio krašto) | KAN-therm projektuotojo ir montuotojo vadovas | srieginių jungčių montavimo aprašas | taip |
| 9 | iki atramos, be slydimo medžiagų | vamzdžio užmovimas | KAN-therm projektuotojo ir montuotojo vadovas | srieginių jungčių montavimo aprašas | taip |
| 10 | pagal jungties gamintoją | Nm arba apsisukimai (veržimo momentas) | gaminio instrukcija | - | ne |
| 11 | 1,2 | m (didžiausias atstumas tarp laikiklių, 16 mm horizontaliai, lentelės reikšmė) | Uponor daugiasluoksnių | 8 lentelė, 21 p. | taip |
| 11 | 1,5 | m (tas pats vertikaliai) | Uponor daugiasluoksnių | 8 lentelė, 21 p. | taip |
| 11 | 500 | mm (16 mm vamzdžiui atvirai montuojant) | Uponor daugiasluoksnių | 21 p. | taip |
| 12 | 1,5 | karto darbinis slėgis, ne daugiau kaip 15 bar | Uponor daugiasluoksnių | 21 p. | taip |
| 12 | 30 | min (bandymo pradžios trukmė) | Uponor daugiasluoksnių | 21 p. | taip |
| 12 | 0,6 | bar (didžiausias leistinas kritimas per pirmąsias 30 min po dviejų patikrų) | Uponor daugiasluoksnių | 21 p. | taip |
| 12 | 0,2 | bar (didžiausias leistinas kritimas per kitas 2 val.) | Uponor daugiasluoksnių | 21 p. | taip |
| 12 | 1,5 | karto darbinis slėgis (statybos norma vamzdynui) | STR 2.07.01:2003 „Vandentiekis ir nuotekų šalintuvas“ | punkto numeris nenustatytas | ne |
| 13 | užveržiama jungtis paliekama prieinama | montavimo vieta | praktinė taisyklė, normos punktas neperskaitytas | - | ne |
| 13 | presuojamas jungtis KAN-therm leidžia tiesti grindyse ar po tinku | gamintojo leidimas | KAN-therm puslapis „Jungimo technika“ | skyrius „Jungimo technika“ | taip |

### S1 Praustuvo prijungimas

| Žingsnis | Reikšmė | Kas tai | Šaltinis | Punktas | Patikrinta |
|---|---|---|---|---|---|
| 2 | 0,80 | m (praustuvo viršus nuo grindų, gyvenamosios patalpos) | STR 2.07.01:2003 „Vandentiekis ir nuotekų šalintuvas“ | 227 p. | taip |
| 2 | 0,20 | m (sieninis čiaupas virš prietaiso, jei maišytuvas ne ant praustuvo) | STR 2.07.01:2003 „Vandentiekis ir nuotekų šalintuvas“ | 227 p. | taip |
| 3 | 100 | µm (rekomenduojamo vandens filtro akutės, ne didesnės) | Aquasanita maišytuvo Eko 2561 montavimo instrukcija | montavimo instrukcijos įžanga | taip |
| 4 | ranka, be įrankių | veržimo būdas | Aquasanita maišytuvo Eko 2561 montavimo instrukcija | montavimo instrukcija, lankstaus atvedimo įsukimas | taip |
| 4 | nenurodyta | Nm (veržimo momentas; bendro nėra, vadovautis gaminio instrukcija) | gamintojo instrukcija konkrečiam gaminiui | - | ne |
| 6 | šaltas dešinėje, karštas kairėje | pajungimo pusės | Hansgrohe praustuvo maišytuvo montavimo instrukcija | techniniai duomenys, jungtys | taip |
| 6 | G 1/2 | col. (maišytuvo prijungimo sriegis šiame gaminyje) | Hansgrohe praustuvo maišytuvo montavimo instrukcija | techniniai duomenys, jungtys | taip |
| 6 | G 3/8 | col. (dažnas žarnelės galas) | gaminio pakuotė | - | ne |
| 6 | pagal gamintoją | mm (mažiausias žarnelės lenkimo spindulys) | žarnelės gamintojo instrukcija | - | ne |
| 8 | 50 | mm (mažiausias hidraulinės užtvaros aukštis) | Viega „Techninis pritaikymas“, II tomas | skyrius apie hidraulinės užtvaros aukštį | taip |
| 8 | 32 arba 40 | mm (praustuvo nuotako skersmuo) | gaminio pakuotė ir esamas išvadas | - | ne |
| 9 | 0,1-0,5 | MPa (rekomenduojamas darbinis slėgis šiam maišytuvui) | Hansgrohe praustuvo maišytuvo montavimo instrukcija | techniniai duomenys | taip |
| 9 | 1 | MPa (didžiausias leistinas darbinis slėgis šiam maišytuvui) | Hansgrohe praustuvo maišytuvo montavimo instrukcija | techniniai duomenys | taip |
| 10 | 50 | °C (karšto vandens temperatūra čiaupe, ne žemesnė, matuojant po 1 min.) | HN 136:2023 „Karšto vandens visuomenės sveikatos saugos reikalavimai“ | 6.2 p. | taip |
| 10 | 65 | °C (gamintojo rekomenduojama karšto vandens temperatūra; didesnė kaip 80 °C neleidžiama) | Hansgrohe praustuvo maišytuvo montavimo instrukcija | techniniai duomenys | taip |
| 11 | 15 | min (laukimo trukmė prieš antrą apžiūrą) | mokyklos praktinė taisyklė | - | ne |
| 11 | 1,5 | karto didesnis už didžiausią darbinį slėgį (naujo vamzdyno hidraulinis bandymas, ne šios pamokos darbas) | STR 2.07.01:2003 „Vandentiekis ir nuotekų šalintuvas“ | punkto numeris nenustatytas | ne |

## Šaltinių adresai (žiūrėta 2026-12-28)

- Apšvietimo elektros įrenginių įrengimo taisyklės (energetikos ministro 2011-02-03 įsak. Nr. 1-28); skaityta temidy.lt kopija: <https://www.temidy.lt/teises-aktas/303406>
- Aquasanita maišytuvo Eko 2561 montavimo instrukcija: <https://www.aquasanita.com/uploads/Products/product_137/Montavimas_(LT)_Eko2561_NEW.pdf>
- Elektros linijų ir instaliacijos įrengimo taisyklės (Nr. 1-309), 1 priedo 1 lentelė: <https://e-seimas.lrs.lt/rs/legalact/TAD/TAIS.416425/>
- Elektros linijų ir instaliacijos įrengimo taisyklės (energetikos ministro 2011-12-20 įsak. Nr. 1-309); skaityta suvestinės nuo 2022-05-13 kopija: <https://suvirinimopasaulis.lt/wp-content/uploads/2022/05/ELEKTROS-LINIJU-IR-INSTALIACIJOS-IRENGIMO-TAISYKLES.pdf>
- Elektros įrenginių įrengimo bendrosios taisyklės (ankstesnė redakcija, ūkio ministro 2007-01-31 įsak. Nr. 4-40): <https://www.statybajums.lt/aplinka/darbo-gaisrine-sauga/elektros-irenginiu-irengimo-bendrosios-taisykles/>
- HN 136:2023 „Karšto vandens visuomenės sveikatos saugos reikalavimai“: <https://e-seimas.lrs.lt/rs/legalact/TAD/8be6a0520fa211ee9ac6bb8cb9c06455/format/OO3_ODT/>
- Hansgrohe praustuvo maišytuvo montavimo instrukcija (Mediano S): <https://assets.hansgrohe.com/mam/celum/celum_assets/16__hrgh0422_pdf.pdf>
- IEC 60364-6 izoliacijos varžos ribos (antrinis šaltinis, pats standartas neskaitytas): <https://nen.sulerr.com/en/guides/nen-3140/isolatieweerstandsmeting>
- KAN-therm projektuotojo ir montuotojo vadovas (gamintojas): <https://lt.kan-therm.com/resfile/open/1968/kan-therm-guidebook-designer&contractor-LT-2025-V2.pdf>
- KAN-therm puslapis „Jungimo technika“ (gamintojas): <https://lt.kan-therm.com/about/technika_laczenia.html>
- Lietuvos Respublikos energetikos įstatymas, 2 ir 22 str. (infolex.lt): <https://www.infolex.lt/ta/78701:str22>
- STR 2.07.01:2003 „Vandentiekis ir nuotekų šalintuvas“ (aplinkos ministro 2003-07-21 įsak. Nr. 390), suvestinė redakcija: <https://e-seimas.lrs.lt/rs/actualedition/TAIS.216857/RRhjoAPTEP/>
- Saugos eksploatuojant elektros įrenginius taisyklės (energetikos ministro 2010-03-30 įsak. Nr. 1-100); skaityta suvestinės nuo 2021-07-20 kopija: <https://suvirinimopasaulis.lt/wp-content/uploads/2022/04/SAUGOS-EKSPLOATUOJANT-ELEKTROS-IRENGINIUS-TAISYKLES2021-07-20.pdf>
- Specialiųjų patalpų ir technologinių procesų elektros įrenginių įrengimo taisyklės (energetikos ministro 2013-03-05 įsak. Nr. 1-52); skaityta temidy.lt kopija: <https://www.temidy.lt/teises-aktas/331801>
- Uponor PEX vamzdynų sistemos techninė informacija (gamintojas): <https://www.uponor.com/getmedia/6616ccf4-03aa-4d20-a9df-242d635ed5c7/uponor-pex-vamzdynu-sistemos-technine-informa?sitename=Lithuania&disposition=attachment>
- Uponor daugiasluoksnių (MLC) vamzdžių sistemos projektavimo ir montavimo taisyklės (gamintojas): <https://www.uponor.com/getmedia/45abc8fd-6917-4653-b836-ea928753d462/mlc-projektavimo-ir-montavimo-taisyklespdf?sitename=Lithuania>
- Viega „Techninis pritaikymas“, II tomas (sifonai ir hidraulinė užtvara): <https://www.viega.com/content/dam/viega/aem_online_assets/download_assets/com/643997_awt_band_2_2017_lt_net.pdf>
- WAGO 221 serijos jungties su svirtelėmis duomenys (gamintojas): <https://wago.com/lt/installation-terminal-blocks-and-connectors/splicing-connector-with-levers/p/221-423>
