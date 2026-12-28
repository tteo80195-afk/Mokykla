import logika, { SK } from './logika.js';
import { kurti } from './vaizdas.js';
import duom from '../../../data/pamokos/E3.json';
export default {
  kodas: 'E3', sritis: 'Elektra', logika, kurti, duom,
  kam: 'Automatas saugo kabelį, bet tik tada, kai jie tinka vienas kitam. Čia iš prietaisų galios apskaičiuosi srovę, parinksi automatą ir kabelį, o tada stende pamatysi, kas šiltinamoje sienoje įkaista, o kas ne.',
  rezultatas: 'Linijos skaičiavimas, kurį gali pasirašyti elektrikas.',
  baigta: 'lape yra srovė, siena, automatas, kabelis, įtampos kritimas ir nuotėkio relė, linija išbandyta stende, o lapas atiduotas elektrikui.',
  paruosta: 'Trys prietaisai ir mokomasis stendas. Stendas prie tinklo neprijungtas: srovę ir įšilimą jis tik apskaičiuoja ir parodo.',
  atsargiai: 'Simuliatorius nesuteikia teisės dirbti elektriku. Savo namų instaliacijos darbą turi atlikti ar patikrinti atestuotas elektrikas.',
  prielaidos: [
    'Tinklo įtampa – 230 V. Prietaisai šildo, todėl srovė gaunama galią dalijant iš įtampos.',
    'Kabelio leistinos srovės ir gyslų varža – iš gamintojų lentelių. Tikrą eilutę parenka elektrikas pagal Lietuvos taisykles.',
    `Gyslos temperatūra: ${SK.T0} °C sienoje ir ${SK.Tr} °C esant leistinai srovei, tarp jų – pagal srovės kvadratą (supaprastinta).`,
    `Įtampos kritimo riba ${SK.riba} % – rekomendacija. Kritimas skaičiuojamas 20 °C gyslai.`,
    `Aliuminio varža – ${String(SK.Al).replace('.', ',')} karto didesnė už vario (supaprastinta).`,
    'Automato atjungimo laikas – pagal B ir C charakteristikų ribas. Tikri automatai tarp ribų šiek tiek skiriasi.',
    'Prietaisų galios – mokomosios. Tikras perskaityk nuo savo prietaisų lentelių.',
  ],
};
