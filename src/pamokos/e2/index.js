import logika, { SK } from './logika.js';
import { kurti } from './vaizdas.js';
import duom from '../../../data/pamokos/E2.json';
export default {
  kodas: 'E2', sritis: 'Elektra', logika, kurti, duom,
  kam: 'Lizdas gali veikti ir tada, kai jo apsauga nutrūkusi. Čia nuo saugaus atjungimo iki elektriko matavimų pakeisi lizdą taip, kad apsauga liktų vientisa ir jam, ir tolimesniems lizdams.',
  rezultatas: 'Kištukinis lizdas su nenutrūkstančia apsauga ir kabeliu į kitą lizdą.',
  baigta: 'skydelio užrašuose pasirinkta grandinė, lizdas prijungtas ir uždarytas, elektrikas viską išmatavo, automatas įjungtas ir nuotėkio relė išbandyta.',
  paruosta: 'Mokomojoje sienoje įmontuotos trys dėžutės, vienoje jų – ateinantis kabelis. Laidų galai laikinai uždaryti gnybtais. Tau reikia rasti tinkamą vietą.',
  atsargiai: 'Simuliatorius nesuteikia teisės dirbti elektriku. Tikrą darbą turi atlikti ar patikrinti atestuotas elektrikas.',
  prielaidos: [
    'Tinklo įtampa – 230 V. Bandomasis prietaisas – 2 kW.',
    `Kabelis – ${SK.tiek} m iki skydelio ir ${SK.toliau} m iki kito lizdo, 2,5 mm² varis (varža pagal IEC 60228).`,
    'Automatas – B16, pagal IEC 60898-1 srovei pasiekus 5 × 16 A atjungia per 0,1 s. Nuotėkio relė – 30 mA.',
    `Nuvalymo ilgis ${SK.galas} mm galioja tik šiam lizdo modeliui: tikrą ilgį nurodo gamintojas.`,
    `Mažiausia izoliacijos varža – ${String(SK.izolRiba).replace('.', ',')} MΩ, matuojant 1000 V (Lietuvos bandymų normos). Šiame modelyje ji neskaičiuojama: elektrikas ją išmatuoja savo prietaisu.`,
    'Laisvo gnybto varža – 0,5 Ω, žmogaus kūno – 1000 Ω (supaprastinta).',
    'Dušo 2 zonos plotis – 0,6 m, abi zonos – iki 2,25 m nuo grindų. Dušui be padėklo atstumas matuojamas nuo purkštuko.',
    'Leistinus atstumus ir zonas tikrame bute patikrina elektrikas pagal galiojančias taisykles.',
  ],
};
