import logika, { SK } from './logika.js';
import { kurti } from './vaizdas.js';
import duom from '../../../data/pamokos/S3.json';
export default {
  kodas: 'S3', sritis: 'Santechnika', logika, kurti, duom,
  kam: 'Nuotekų klaidos pasimato ne iš karto: po pusmečio ima smirdėti, gurguliuoti ar varvėti kaimynui į lubas. Čia prijungsi praustuvą ir WC prie stovo: parinksi trasą ir skersmenį, nupjausi ir surinksi vamzdį, padarysi nuolydį, vėdinimą ir išbandysi, kol dar matyti kiekviena mova.',
  rezultatas: 'Sandarus, teisingu nuolydžiu nuteka ir per pravalą pasiekiamas praustuvo atvadas.',
  baigta: 'praustuvo ir WC atvadai prijungti su nuolydžiu, pravala prieinama, sandarumas išbandytas vandeniu, stovo vėdinimas įrengtas ir vamzdžiai uždengti su revizijos durelėmis.',
  paruosta: 'Stovas jau stovi, praustuvas ir WC pakabinti, vanduo tiekiamas. Nuo jų iki stovo vamzdžių dar nėra.',
  atsargiai: 'Daugiabučio stovo savavališkai neperdaryk: tai bendra pastato dalis, darbus derink su namo valdytoju. Atvirą stovą laikyk uždengtą, kol nedirbi.',
  prielaidos: [
    `Praustuvo atvadas nevėdinamas: iki ${String(SK.ilgisMax).replace('.', ',')} m, ne daugiau kaip ${SK.alkunesMax} alkūnės, nuolydis ${String(SK.nuolMin).replace('.', ',')}–${String(SK.nuolMax).replace('.', ',')} cm metrui, sifono užtvara bent ${SK.uztvara} mm.`,
    `Pjūvio paklaida ${SK.kampas}° ir vamzdžio atitraukimas movoje ${SK.tarpMin}–${SK.tarpMax} mm – modelio prielaidos (tikslinama pagal vamzdžio gamintoją).`,
    'Tekėjimo greitis skaičiuojamas pusiau pilnam vamzdžiui; tikras priklauso nuo nešmenų ir vamzdžio paviršiaus.',
    'WC atvado skersmuo DN 110 ir apie 10 mm atitraukimas movoje – tikslinama (šaltinis dar nepatikrintas).',
    'WC atvadas, stovo sandara ir oro įleidimo vožtuvo vieta supaprastinti: tikrame name juos nurodo projektas.',
  ],
};
