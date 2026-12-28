import logika, { SK } from './logika.js';
import { kurti } from './vaizdas.js';
import duom from '../../../data/pamokos/S2.json';
export default {
  kodas: 'S2', sritis: 'Santechnika', logika, kurti, duom,
  kam: 'Blogai supresuota jungtis dažnai nelaša iš karto. Ji prateka po kelių mėnesių, kai jau uždengta plytelėmis. Čia pratęsi vandens liniją: nupjausi, sulenksi ir paruoši vamzdį, padarysi presuojamą ir užveržiamą jungtį, o tada slėgiu įrodysi, kad jos laiko.',
  rezultatas: 'Pratęsta vandens linija su dviem patikrintomis jungtimis.',
  baigta: 'vamzdis pritvirtintas laikikliais, slėgio bandymas išlaikytas, jungtys uždengtos paliekant prieigą, o vanduo vėl atsuktas.',
  paruosta: 'Šalto vandens linija užaklinta, naujas ventilis jau pritvirtintas prie sienos. Reikia juos sujungti vienu lenktu vamzdžiu.',
  atsargiai: 'Dujų vamzdžių šiais būdais nejunk ir neliesk: tai tik atestuoto specialisto darbas. Prieš gręždamas laikikliams įsitikink, kad sienoje nėra laidų ir vamzdžių.',
  prielaidos: [
    `Linijos darbinis slėgis – ${SK.darbinis} bar, todėl bandoma ${SK.bandymo} bar (1,5 karto, ne daugiau kaip ${SK.bandymoMax} bar). Įprastas slėgis – ${SK.bar} bar.`,
    'Mažiausias 16 × 2 mm daugiasluoksnio vamzdžio lenkimo spindulys: ranka – 80 mm, su spyruokle – 64 mm. Kitų vamzdžių ribos kitokios.',
    'Užveržiamos jungties veržlė sandari pasukus nuo ¾ iki 1¼ apsisukimo po rankinio veržimo (tikslinama: tikrą veržimą nurodo jungties gamintojas).',
    '„A sistema“ ir „B sistema“ – išgalvoti pavadinimai. Tikri užrašai būna ant vamzdžio, jungties ir preso žiaunų.',
    'Slėgio kritimas bandant skaičiuojamas pagal plyšio plotą; plyšio dydis, vamzdžio plėtimasis ir oro įtaka – modelio prielaidos.',
    'Naujas ventilis ir trumpa atkarpa supaprastinti: tikrame bute trasą, laikiklių tarpus ir jungčių vietą nurodo projektas ir gamintojas.',
  ],
};
