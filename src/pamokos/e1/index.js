import logika from './logika.js';
import { kurti } from './vaizdas.js';
import duom from '../../../data/pamokos/E1.json';
export default {
  kodas: 'E1', sritis: 'Elektra', logika, kurti, duom,
  kam: 'Jungiklis turi pertraukti fazę, o ne nulį: šviesa užgęsta abiem atvejais, bet tik vienu keisti lemputę saugu. Čia nuo saugaus atjungimo iki paskutinio bandymo sujungsi dėžutę, jungiklį ir šviestuvą – ir suprasi, kodėl kiekvienas laidas eina būtent ten.',
  rezultatas: 'Šviestuvas, kurį valdo jungiklis prie durų, su veikiančia apsauga.',
  baigta: 'laidai patempti, grandinė išmatuota prieš įjungiant, viskas uždaryta, spynelė nuimta ir šviesa išbandyta.',
  paruosta: 'Kabeliai jau sienoje, dėžutės įmontuotos, šviestuvas pritvirtintas prie lubų. Tiekimo laidų galai laikinai uždaryti gnybtais.',
  atsargiai: 'Simuliatorius nesuteikia teisės dirbti elektriku. Tikrą darbą turi atlikti ar patikrinti atestuotas elektrikas.',
  prielaidos: [
    'Tinklo įtampa – 230 V, lempa – 10 W.',
    'Laidų varža pagal IEC 60228: 1,5 mm² – 12,1 Ω/km. Kabelių ilgiai: 12, 3 ir 4 m.',
    'Automatas – B10, pagal IEC 60898-1 srovei pasiekus 5 × 10 A atjungia per 0,1 s.',
    'Nuotėkio relė – 30 mA, bendrojo tipo, pagal IEC 61008-1.',
    'Žmogaus kūno varža – 1000 Ω (supaprastinta; tikroji priklauso nuo drėgmės ir kelio).',
    'Automato, relės ir kūno varžos skaičiai dar tikslinami pagal pačius standartus.',
  ],
};
