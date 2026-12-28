import logika from './logika.js';
import { kurti } from './vaizdas.js';
import duom from '../../../data/pamokos/E6.json';
export default {
  kodas: 'E6', sritis: 'Elektra', logika, kurti, duom,
  kam: 'Vonioje pavojų lemia centimetrai: tas pats lizdas prie praustuvo leidžiamas, o prie vonios gali užmušti. Čia pats pažymėsi zonas, iškelsi, kas jose draudžiama, ir išmoksi perskaityti IP žymenį.',
  rezultatas: 'Vonia, kurioje kiekvienas prietaisas kabo savo zonoje.',
  baigta: 'pažymėtos visos zonos, perskaitytos etiketės, netinkama įranga iškelta, o tinkama sukabinta, išspręsti dušo be padėklo ir perdegusios lemputės atvejai, suvienodinimas patikrintas su elektriku.',
  paruosta: 'Mokomasis vonios stendas be įtampos ir prietaisų maketai su etiketėmis. Kai kas pakabinta ne vietoje – tai rasi tu.',
  atsargiai: 'Simuliatorius nesuteikia teisės dirbti elektriku. Vonios elektros darbus turi atlikti ar patikrinti atestuotas elektrikas.',
  prielaidos: [
    'Stende perkabinami maketai. Tikroje vonioje lizdo, jungiklio ar šviestuvo pats neperkelsi – tai elektriko darbas.',
    'Atstumai matuojami tiesiai nuo vonios krašto. Pertvara iki lubų zonas nukerta, todėl koridorius už jos zonoms nepriklauso.',
    'Praustuvas savų zonų neturi: svarbu tik atstumas nuo vonios ar dušo.',
    'IP reikalavimai – butų vonioms. Kur naudojamos vandens srovės, pavyzdžiui, masažinis dušas, 1 zonoje reikia IP X5.',
    'Dušo be padėklo zonų atstumai čia nenurodyti: juos elektrikas ima iš taisyklių paveikslo.',
    'Tikrai lemputei keisti automato svirtelės neužtenka – dar palauk, kol lemputė atvės.',
  ],
};
