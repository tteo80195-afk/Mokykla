import logika from './logika.js';
import { kurti } from './vaizdas.js';
import duom from '../../../data/pamokos/S1.json';
export default {
  kodas: 'S1', sritis: 'Santechnika', logika, kurti, duom,
  kam: 'Praustuvas be tvarkingų jungčių iš pradžių tik laša, o po mėnesio – išbrinkusi spintelė ir šlapios kaimynų lubos. Čia surinksi visą mazgą: maišytuvą, žarneles, dugno vožtuvą ir sifoną – ir pats įrodysi, kad jis sausas.',
  rezultatas: 'Veikiantis praustuvas, kurio visos penkios jungtys patikrintos popieriumi.',
  baigta: 'maišytuvas prijungtas ir praplautas, jungtys patikrintos ir atsukus vandenį, ir pilnu praustuvu, o po 15 minučių viskas tebėra sausa.',
  paruosta: 'Praustuvas jau pakabintas, sienoje yra vandens ir nuotekų išvadai, ant ventilių užsuktos aklės.',
  atsargiai: null,
  prielaidos: [
    'Slėgis vamzdžiuose – 3 bar. Šiam maišytuvui gamintojas nurodo 1–5 bar (0,1–0,5 MPa).',
    'Karštas vanduo – 55 °C, šaltas – 10 °C.',
    'Veržlė ant ventilio sandari pasukus raktu nuo ⅛ iki ½ apsisukimo po rankinio veržimo (tikslinama: tikrą jėgą nurodo gaminio instrukcija).',
    'Praustuve telpa 8 l, per maišytuvą teka 6 l/min (tikslinama: priklauso nuo gaminio).',
    'Nuotėkis skaičiuojamas pagal slėgį ir plyšio plotą; plyšio dydis – modelio prielaida.',
  ],
};
