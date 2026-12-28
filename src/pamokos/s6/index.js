import logika, { SK } from './logika.js';
import { kurti } from './vaizdas.js';
import duom from '../../../data/pamokos/S6.json';
const sk = (x) => String(x).replace('.', ',');
export default {
  kodas: 'S6', sritis: 'Santechnika', logika, kurti, duom,
  kam: 'Vonios vamzdžiai dingsta po grindimis: per mažas nuolydis, sukeisti įvadai ar nesandari jungtis paaiškėja tik tada, kai viską reikia ardyti. Čia suplanuosi trasas nuo stovo iki prietaisų, paklosi jas, išbandysi, nufotografuosi ir tik tada uždengsi.',
  rezultatas: 'Vonia su patikrintomis, išbandytomis ir nufotografuotomis trasomis.',
  paruosta: 'Tuščia 2,6 × 1,9 m vonia su juodomis grindimis, stovas dešiniajame kampe su atšaka, buto karšto ir šalto vandens ventiliai. Prietaisų vietos A–D pažymėtos ant grindų.',
  atsargiai: 'Stovo, bendrų ventilių ir skaitiklių plombų neliesk. Prieš darbą užsuk vandenį ir įspėk namiškius. Negręžk, kol nepatikrinai, kas po paviršiumi.',
  prielaidos: [
    `Stovo atšakos ašis – ${SK.atsaka} mm, trapo išėjimo ašis – ${SK.trapas} mm žemiau gatavų grindų (prielaida – tikslinama). Savo namuose išmatuok stovą ir žiūrėk trapo gamintojo brėžinį.`,
    `Buto darbinis vandens slėgis – ${SK.darbinis} bar, todėl bandymo slėgis ${SK.bandymo} bar (prielaida – tikslinama). Tikrame bandyme laikykis vamzdžių sistemos gamintojo eigos: čia rodomas tik pirmasis 30 min etapas.`,
    `Praustuvo atvado ribos (iki ${sk(SK.ilgisMax)} m, ${SK.alkunesMax} alkūnės, ${sk(SK.nuolMin)}–${sk(SK.nuolMax)} cm metrui) – iš STR 2.07.01:2003. Trapui mažiausias nuolydis tas pats (tikslinama); WC atvadui pamoka taiko tas pačias ribas (prielaida – tikslinama).`,
    'Atvadų ilgiai ir alkūnių skaičius prie vietų A–D – pamokos plano prielaida. Vamzdžiai, prietaisai ir kolektorius nupiešti supaprastintai, nuolydis piešinyje beveik nematomas – jį rodo gulsčiukas ir užrašai.',
  ],
};
