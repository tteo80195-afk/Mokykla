import logika from './logika.js';
import { kurti } from './vaizdas.js';
import duom from '../../../data/pamokos/E5.json';
export default {
  kodas: 'E5', sritis: 'Elektra', logika, kurti, duom,
  kam: 'Ilgame koridoriuje, ant laiptų ar miegamajame patogu šviesą įjungti vienoje vietoje, o išjungti kitoje. Tam reikia dviejų perjungiklių.',
  rezultatas: 'Šviestuvas, kurį įjungia ir išjungia bet kuris iš dviejų klavišų.',
  baigta: 'schema nubraižyta, laidai sujungti, patempti ir uždaryti, elektrikas išmatavo, o šviesa išbandyta visose abiejų perjungiklių padėtyse.',
  paruosta: 'Skydelis veikia. Tiekimo ir šviestuvo kabeliai jau atvesti į dėžutę, šviestuvas prijungtas. Iki perjungiklių sienoje paruošti tušti vamzdeliai.',
  atsargiai: 'Simuliatorius nesuteikia teisės dirbti elektriku. Savo namų instaliacijos darbą turi atlikti ar patikrinti atestuotas elektrikas.',
  prielaidos: [
    'Tinklo įtampa – 230 V.',
    'Perjungikliai – dviejų gamintojų, todėl bendrasis gnybtas jų skirtingoje vietoje. Tikras vietas parodo mechanizmo schema ir multimetras.',
    'Etiketėse B – bendrasis, T1 ir T2 – tarpinės. Dėžutėje pridėtas perjungiklio numeris: T1·2 – antro perjungiklio pirmoji tarpinė.',
    'Šviestuvas – 10 W, laidų ilgiai mokomieji.',
    'Gyslų galai nuvalomi įtraukiant kabelį: tai jau išmokai pamokoje E1.',
  ],
};
