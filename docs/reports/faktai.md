# Pamokų faktų patikra (2026-12-28, KOKYBĖ; `kurimas` 5c7a4bc, 1 punktas pakartotas ant 748c49a)

Tikrinta pagal viešus šaltinius; LT aktai skaityti iš kopijų (e-tar / e-seimas neatsidarė). Tai ne meistro peržiūra.

## Taisytina (→ MOKYKLA)

1. ~~**E3** C16 / B16 išjungimo ribų tekstas~~ – **jau ištaisyta** (`748c49a`: „tikrai išjungia“, „garantijos nėra“).
2. **S2** 12 žingsnis („bandyti“): praleistas pirmas bandymo etapas – 30 min laikomas slėgis, 2 kartus atstatant; tik tada 30 min ≤ 0,6 bar ir dar 2 val. ≤ 0,2 bar (iš viso 3 val.). [Uponor, 21 p.](https://www.uponor.com/getmedia/45abc8fd-6917-4653-b836-ea928753d462/mlc-projektavimo-ir-montavimo-taisyklespdf?sitename=Lithuania)
3. **E1** 15 žingsnis: korpusas–PE laikoma gerai, jei < 1 Ω (`e1/logika.js:238`). Tokios normos nerasta; įžeminimo jungčiai nurodoma ≤ 0,05 Ω (1-281 521 p.), tad 0,5 Ω blogas kontaktas praeitų. [bandymo normos](http://varzumatavimas.eu/wp-content/uploads/BANDYMONORMOSIRAPIMTYS1021.pdf) – **tikrinti su meistru**.
4. **S3**: 87° trišakis į stovą baudžiamas kaip klaida; STR 2.07.01 235 p. virš grindų leidžia įvairius trišakius (įžambūs privalomi palubėje, rūsyje). [STR](https://www.temidy.lt/teises-aktas/58316)
5. **S3** skersmuo: rašoma „DN 40–50“, o siūloma tik DN 32 arba DN 50 – DN 40 pasirinkti negalima, nors STR ribos (3,0 m, 2 alkūnės, 1,8–4,4 cm/m) yra būtent DN 40.
6. **Šaltinių nuorodos neveikia**: S2.json dvi `lt.kan-therm.com` veda į pradinį puslapį; E3.json EUPEN ir HELU – 404.

## Tikrinti su meistru

- E1 / E2 „80 p.“: eilėje dar yra įžeminimas (80.6) ir darbo vietos paruošimas (80.7); praleisti įžeminimą leidžia 94 p. – verta paminėti. [SEEIT](https://suvirinimopasaulis.lt/wp-content/uploads/2022/04/SAUGOS-EKSPLOATUOJANT-ELEKTROS-IRENGINIUS-TAISYKLES2021-07-20.pdf)
- S1 užtvara „bent 50 mm“ (Viega), o STR III sistema praustuvui reikalauja 75 mm – sistemą nustato projektuotojas.
- S1: antgalių sukimo eilė, G 3/8 galas, „ketvirtis apsisukimo“, 15 min laukimas – šaltinyje nerasta.
- E1: mygtukas „T“ netikrina PE ir atjungimo laiko.
- Pamokose nėra penktos saugos taisyklės (apsauga nuo gretimų įtampingų dalių, EN 50110-1 6.2.6).

## Patvirtinta

Vonios zonos (2 zona 0,6 m iki 2,25 m; lizdai 0–2 draudžiami) – [taisyklės](https://www.temidy.lt/teises-aktas/331801) 122, 124, 128, 131 p.; RCD ≤ 30 mA, dujos ≥ 0,5 m; jungiklio aukštis ir fazė; N ir PE spalvos; indikatoriaus tikrinimas prieš ir po; izoliacija ≥ 0,5 MΩ / 1000 V; praustuvas 0,80 m; bandymo slėgis 1,5× (STR 28 p. – S1 / S2 „punktas nenustatytas“ galima pakeisti); paslėptos srieginės jungtys draudžiamos (STR 27.4.4); karštas vanduo ≥ 50 °C.
