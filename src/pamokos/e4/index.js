import logika, { NUOT, GALIA } from './logika.js';
import { kurti } from './vaizdas.js';
import duom from '../../../data/pamokos/E4.json';
export default {
  kodas: 'E4', sritis: 'Elektra', logika, kurti, duom,
  kam: 'Kai dingsta šviesa arba išmuša automatas, pirmiausia einama prie skydelio. Čia išmoksi jį skaityti ir saugiai naudoti uždarytą, o stende be įtampos pats surinksi jo schemą.',
  rezultatas: 'Sužymėtas buto skydelis, grupių planas ir stende surinkta relė su dviem grupėmis.',
  baigta: 'aparatai atpažinti, automatai sužymėti, grandinės paskirstytos relėms, stendas surinktas ir patikrintas, išbandyta buto relė ir pamatuotas atstumas iki dujų.',
  paruosta: 'Buto skydelis veikia, jo gaubtas uždarytas. Mokomasis stendas – ant sienos dešinėje. Jo kištukas dar lizde.',
  atsargiai: 'Simuliatorius nesuteikia teisės dirbti elektriku. Tikro skydelio gaubto neatidaryk: tokį darbą turi atlikti ar patikrinti atestuotas elektrikas.',
  prielaidos: [
    'Tinklo įtampa – 230 V.',
    `Įprasti grandinių nuotėkiai (${NUOT.join(', ')} mA) – mokomieji. Tikrus išmatuoja elektrikas.`,
    `Prietaisų galios (${GALIA.virdulys}, ${GALIA.orkaite} ir ${GALIA.sildytuvas} W) – mokomosios. Tikras perskaityk nuo savo prietaisų lentelių.`,
    'Bandymo dėžutė prie tinklo nejungiama: ji tik apskaičiuoja ir parodo, kaip elgtųsi automatas ir relė.',
    'Atjungimo laikas – pagal B charakteristikos ir bendrojo tipo relės ribas.',
    'Aparatai stende išdėstyti plačiau nei tikrame skydelyje, kad matytųsi laidai.',
    'Gnybtų veržimo momentas – pagal aparato duomenis. 3 Nm – vieno gamintojo automatų iki 63 A riba.',
  ],
};
