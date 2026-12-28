# Architektūra

Vienas puslapis `mokykla.html`: viskas viduje, be serverio ir be išorinių užklausų. Surenka `npm run surinkti` (esbuild), tikrina `npm test`.

```
data/pamokos/<kodas>.json    pamokos turinys ir skaičiai su šaltiniais (MOKYTOJAS)
src/fizika/                  skaičiavimai be DOM ir be 3D + *.test.js
  elektra.js                 mazgų metodas, laido varža, įtampos kritimas, automatas, nuotėkio relė, srovė per kūną, kontakto kaitimas
  vanduo.js                  slėgis, sandūros nuotėkis, nuolydis, sifono užtvara, maišytuvo srautas
src/variklis/variklis.js     pamokos eiga: veiksmas → būsena, atgal, iš naujo, užuominos, balas, kritinės klaidos (be DOM)
src/variklis/pazanga.js      pažanga naršyklėje (try/catch)
src/trimate/                 three.js: scena, medžiagos, formos, detalės
src/sasaja/                  puslapis: pradžia, pamoka, daiktų juosta, taikiniai, skalė
src/pamokos/<kodas>/
  logika.js                  būsena, daiktai, taikiniai, veiksmai, klaidos, gedimai (be 3D, tikrinama su node)
  vaizdas.js                 būsena → 3D vaizdas, zonos (kameros vietos), taikinių taškai
  index.js                   sujungia logiką, vaizdą ir duomenis
  logika.test.js             visas kelias, kiekviena klaida, kiekvienas gedimas
src/pamokos/index.js         pamokų sąrašas; pamoka rodoma tik tada, kai čia įrašyta
```

## Pagrindinė taisyklė: būsena atskirta nuo vaizdo

Pamoka yra gryna funkcija `atlikti(busena, veiksmas) → { s, ivykiai }`. Veiksmas – `{ d, t, t2, kiek }`: daiktas (įrankis ar detalė), taikinys, antras taikinys (kai jungiami du galai) ir kiekis (kiek pasukta, koks ilgis). Iš to seka:

- **„Atgal“ ir „Iš naujo“** veikia visada: laikoma būsenų istorija, todėl užstrigti negalima.
- **„Pamatai“, „Su pagalba“ ir automatinis testas** eina tuo pačiu keliu: `zingsniai[].kitas(s)` grąžina kitą teisingą veiksmą.
- **Klaidų niekas nevaidina**: `bukle(s)` ir bandymai kviečia fizikos modulį, kuris iš esamų sujungimų suskaičiuoja srovę, potencialus ar nuotėkį.
- Vaizdas tik perskaito būseną. Pridėti pamoką = naujas aplankas ir viena eilutė `src/pamokos/index.js`.

## Klaidos

| Rūšis | Kada pasirodo | Pasekmė |
|---|---|---|
| `negalima` | veiksmas fiziškai neįmanomas | paaiškinimas, balas nemažinamas |
| klaida iš karto | veiksmo metu | pasekmė matoma, balas mažinamas |
| paslėpta klaida | su pagalba – iš karto; savarankiškai – kai pasireiškia bandant arba vertinant | varva, išmuša, neveikia |
| kritinė | iš karto | pamoka stabdoma, bandymas neišlaikytas; galima grįžti mokytis arba pradėti iš naujo |

Balas: 100 − 8 už klaidą − 5 už užuominą, įskaita nuo 80. Viena kritinė klaida = neišlaikyta.

## Valdymas

Taikiniai yra tikri HTML mygtukai virš 3D vaizdo, todėl pelė, lietimas ir klaviatūra naudoja tą patį kelią.

| | Pelė | Lietimas | Klaviatūra |
|---|---|---|---|
| paimti daiktą | spustelėti arba tempti ant vietos | bakstelėti arba tempti aukštyn | Tab, Enter |
| panaudoti | spustelėti vietą | bakstelėti | Tab arba rodyklės, Enter |
| apsukti vaizdą | tempti | tempti vienu pirštu | rodyklės, kai pažymėtas vaizdas |
| priartinti | ratukas | dviem pirštais | + ir − |
| atgal / padėti daiktą | mygtukas | mygtukas | Ctrl+Z / Esc |

## Greitis

Piešiama tik pasikeitus vaizdui. Detalės kuriamos kode (procedūrinės), paveikslėlių nesiunčiama. Aplinkos atspindžiai skaičiuojami vieną kartą.

## Sprendimai

- **three.js 0.180.0 (MIT)** įdėta į failą: veikia be interneto, o artefakto apsaugos taisyklės netrukdo.
- **Šriftai – sistemos.** Atviri šriftai dažniausiai turi OFL licenciją, o leidžiamos tik CC0, MIT ir Zlib.
- **Tik šviesi tema**: standartas prašo šviesios dirbtuvės, detalių spalvos (laidai!) turi atrodyti vienodai.
