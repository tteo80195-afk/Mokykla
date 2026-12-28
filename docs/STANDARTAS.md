# Statybų mokykla: ką kuriame ir pagal kokį standartą

## Kam ir kas

Žmogus, niekada nelaikęs rankoje įrankio, atidaro puslapį ir **darydamas** išmoksta namų santechnikos ir elektros, vėliau – parketo, langų ir kitų darbų. Tai simuliatorius: detales imi, jungi, suki, tikrini, o klaida turi pasekmę (varva, išmuša automatą). Ne vaizdo įrašas ir ne tekstas su testu.

- Rezultatas – atskiras puslapis `mokykla.html` (vienas failas, veikia be serverio), lietuvių kalba, kompiuteryje ir telefone (390 px).
- Atskira nuo namo konfigūratoriaus. Iš `tteo80195-afk/Nakties-siutas` galima perimti savą kodą ir faktus, bet ne priklausyti nuo jo.

## Pamokos eiga (visos vienodos)

1. **Kam to reikia** – 1–2 sakiniai ir rezultatas, kurį pastatysi.
2. **Pamatai** – 3D parodymas žingsniais, galima sustabdyti ir apsukti.
3. **Padarai su pagalba** – kitas žingsnis paryškintas, paaiškinta **kodėl**, ne tik kas.
4. **Padarai pats** – be užuominų; užuominą galima paprašyti (mažina balą).
5. **Randi gedimą** – atsitiktinis gedimas iš ≥ 4; reikia rasti ir pataisyti.
6. **Pasitikrinimas** – kontrolinis sąrašas, kurį žmogus galėtų naudoti tikrame darbe.

Įskaita ≥ 80 %, bet **viena kritinė saugos klaida = neišlaikyta**, kad ir koks balas.

## Sauga (nediskutuojama)

- Elektra: visi darbai rodomi tik **atjungus**. Privaloma eilė: atjungti → apsaugoti nuo įjungimo → patikrinti įtampos nebuvimą dviejų polių indikatoriumi (indikatorių prieš tai ir po to patikrinti) → tik tada dirbti. Praleidus – pamoka stabdoma ir paaiškinama.
- Nemokome: darbų su įtampa, įvado, skaitiklio ir plombuotų dalių, dujų. Čia parašyta, kad kviečiamas specialistas.
- Kiekviena elektros pamoka pradžioje aiškiai pasako: simuliatorius nesuteikia teisės dirbti elektriku; ką savo namuose leidžiama daryti pačiam ir kada būtinas atestuotas asmuo – pagal patikrintą teisės šaltinį. Kol šaltinio nėra, rašoma: „darbą turi atlikti ar patikrinti atestuotas elektrikas“.
- Santechnika: pirmas žingsnis – uždaryti vandenį ir išleisti slėgį; pabaigoje – sandarumo bandymas.
- Žyma „Pamoką dar turi peržiūrėti meistras“ lieka, kol savininkas pasakys, kad peržiūrėta.

## Tikslumas

- Kiekvienas skaičius (skerspjūvis, automatas, aukštis, nuolydis, skersmuo, slėgis, priveržimas) – iš šaltinio: norma, gamintojo instrukcija. Duomenyse `saltinis`, `punktas`, `data`, `patikrinta: taip/ne`.
- `patikrinta: ne` mokiniui rodoma kaip „tikslinama“. Išgalvoti draudžiama.
- Pirmiausia Lietuvos normos (EĮĮT, STR, HN, LST), tada EN, tada gamintojas. Užsienio praktika, kuri Lietuvoje netinka, pažymima.
- Elgsena tikra: srovė, įtampos kritimas, automato ir srovės nuotėkio relės suveikimas, vandens slėgis, nuolydis ir sifono hidraulinė užtvara skaičiuojami, o ne suvaidinti. Skaičiavimai – atskirame modulyje su testais.

## Kokybė: pamoka baigta, kai

1. pereinama nuo pradžios iki galo automatiniu testu **ir** padarius kiekvieną galimą klaidą – kiekviena klaida turi pasekmę ir paaiškinimą;
2. neįmanoma užstrigti: iš bet kurios būsenos yra kelias pirmyn, „atgal“ ir „iš naujo“;
3. naujokas (atskiras pokalbis) ją praėjo be pagalbos ir suprato, **kodėl** taip daroma;
4. konsolėje 0 klaidų ir įspėjimų; ≥ 50 kadrų/s vidutiniame kompiuteryje (kur neišmatuota – „nepatikrinta“); pirmas vaizdas ≤ 3 s;
5. detalės atpažįstamos: jungiklis, dėžutė, gyslos, sifonas, ventilis atrodo kaip tikri – kadrai iš arti peržiūrėti savo akimis; laidų spalvos pagal galiojantį standartą;
6. valdoma pele, lietimu ir klaviatūra; tekstas ≥ 14 px, kontrastas ≥ 4,5 : 1; spalva niekada nėra vienintelis ženklas;
7. pažanga išsaugoma naršyklėje (`try/catch`), paskyros nereikia;
8. nėra tuščių mygtukų, „netrukus“ pamokų, rašybos klaidų. Nebaigta pamoka nerodoma.

**„Padaryta“** = priežastis arba tikslas + testas + peržiūrėtas kadras + commit. Testo ribų nekeisti, klaidų neslėpti, ko nepatikrinai – parašyk „nepatikrinta“.

## Išvaizda

Rami, šviesi dirbtuvė: neutralus fonas, viena akcentinė spalva, daug oro, jokio mirgėjimo ir medalių lietaus. Ekrane tik tai, ko reikia šiam žingsniui. Be emocinių ikonų ir šablonų „kortelė ant kortelės“.

## Programa (pirmiausia pilotai S1 ir E1)

| Santechnika | Elektra |
|---|---|
| **S1 Praustuvo prijungimas** (maišytuvas, lanksčios žarnelės, sifonas, sandarumas) | **E1 Jungiklis ir šviestuvas** (atjungimas, L / N / PE, dėžutė, sujungimas, patikra) |
| S2 Vamzdžių jungtys: PEX, daugiasluoksnis, presavimas ir užveržimas | E2 Kištukinis lizdas ir jo grandinė |
| S3 Nuotekos: nuolydis, trišakiai, alsuoklis | E3 Kabelis ir automatas: skerspjūvis, apkrova, ilgis |
| S4 WC su potinkiniu rėmu | E4 Skydelis: automatai, srovės nuotėkio relė, grupės |
| S5 Dušas ir hidroizoliacija | E5 Perjungikliai: du jungikliai vienam šviestuvui |
| S6 Vonios trasavimas nuo stovo iki prietaisų | E6 Vonios zonos |
| S7 Kolektorius ir slėgio bandymas | E7 Kambario trasavimas nuo skydelio |
| S8 Baigiamasis: visa vonia | E8 Baigiamasis: visas butas |

Eilė: S1 ir E1 iki žalio standarto → S2, E2 → S3, E3 → … **Geriau 4 nepriekaištingos pamokos nei 16 vidutinių.** Vėliau: parketas, langai.

## Sesijos ir failai

| Kas | Šaka | Failai |
|---|---|---|
| MOKYKLA (Opus 5.6, Code) | `kurimas` (vienintelė sulieja) | variklis, sąsaja, fizika `src/`, pilotai S1 ir E1, surinkimas `mokykla.html` |
| VIDUS (Sonnet 5.6, Code, nuo ~09:45 UTC) | `darbas/pamokos` | `src/pamokos/<kodas>/` – nauja pamoka = naujas aplankas |
| MOKYTOJAS (Sonnet 5.6, pokalbis) | `darbas/mokytojas` | `data/pamokos/<kodas>.json` ir `docs/saltiniai.md` |
| NAUJOKAS (Sonnet 5.6, pokalbis) | `darbas/naujokas` | `docs/naujokas/<data-laikas>.md` ir kadrai |
| KOKYBĖ (Sonnet 5.6, Code) | `darbas/kokybe` | `tests/`, `docs/reports/` |

Būsena – `docs/komanda/<sritis>.md` savo šakoje, ≤ 25 eilutės: padaryta (commit, skaičiai) · daroma · liko · nepatikrinta · prašymai `→ SRITIS:`.

## Pamokos duomenys (`data/pamokos/<kodas>.json`)

`kodas, pavadinimas, tikslas, trukme_min, irankiai[], medziagos[{pavadinimas, matmenys, kiekis}], sauga[], zingsniai[{nr, veiksmas, kodel, kaip_patikrinti, skaiciai[{reiksme, vienetas, saltinis, punktas, patikrinta}]}], klaidos[{klaida, pasekme, kaip_atpazinti, kaip_taisyti, kritine}], gedimai[{pozymis, priezastis, taisymas}], kada_kviesti_meistra[], kontrolinis_sarasas[], saltiniai[{pavadinimas, url, data}]`

## Laikas (2026-12-28, UTC)

07:30 pradžia · 08:00 MOKYTOJAS įkelia S1 ir E1 duomenis · 09:30 pilotai tinka bandyti · 10:45 užšaldymas: tik taisymai · 11:50 paskelbtas privatus artefaktas „Statybų mokykla“ · 12:15 visi sustoja.

Savininkas nepasiekiamas: klausimų nekelti, rinktis saugesnį variantą ir užrašyti kodėl. Neatšaukiama ar kainuoja – `→ KOORD:` ir dirbti toliau. Jokių pirkimų, paskyrų ar matomumo keitimo.
