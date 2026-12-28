import logika from './logika.js';
import { kurti } from './vaizdas.js';
import duom from '../../../data/pamokos/P1.json';
export default {
  kodas: 'P1', sritis: 'Grindys', logika, kurti, duom,
  kam: 'Laminatas nėra klijuojamas: jis guli laisvai ir visą laiką po truputį juda. Čia paruošti pagrindą, paliksi vietos judėti ir pamatysi, kas po metų nutinka grindims, kurios jos neturi.',
  rezultatas: 'Kambarys su lygiomis, tyliomis grindimis.',
  baigta: 'pagrindas sausas, lygus ir švarus, visos eilės suspaustos, tarpas prie sienų tuščias ir uždengtas grindjuoste, o po metų grindys tebėra lygios.',
  paruosta: 'Tuščias kambarys su betono pagrindu. Šlapi darbai baigti, lentų pakai atnešti. Pagrindas neapžiūrėtas – jo trūkumus rasi tu.',
  atsargiai: 'Pjūklas, šlifuoklis ir grąžtas – su akiniais, respiratoriumi ir ausinėmis. Į sieną negręžk, kol nepatikrinai, kur eina laidai ir vamzdžiai.',
  prielaidos: [
    'Kambario ir lentos matmenys mokomieji. Tikras ribas skaityk ant savo lentų pako – jos skiriasi.',
    'Grindys nešildomos. Šildomoms galioja mažesnė pagrindo drėgmė ir atskira šildymo tvarka.',
    'Laukimas – 48 valandos, mišinio džiūvimas ir metai – parodyti iš karto.',
    'Grindų pailgėjimas skaičiuojamas pagal gamintojo tarpo taisyklę – 1,5 mm vienam metrui (tikslinama). Kauburio aukštis apytikslis, o pakilusios briaunos parodytos ryškiau nei tikrovėje.',
    'Mažiausias kraštinės eilės plotis – 50 mm, mažiausias gabalas – 30 cm (tikslinama): tikras ribas rasi savo lentų instrukcijoje.',
    'Rodoma viena anga vamzdžiui ir viena stakta. Tikrame kambaryje taip apeinamas kiekvienas kietas daiktas.',
  ],
};
