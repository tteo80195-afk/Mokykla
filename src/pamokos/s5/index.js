import logika, { SK } from './logika.js';
import { kurti } from './vaizdas.js';
import duom from '../../../data/pamokos/S5.json';
const sk = (x) => String(x).replace('.', ',');
export default {
  kodas: 'S5', sritis: 'Santechnika', logika, kurti, duom,
  kam: 'Dušas be padėklo laikosi tik tuo, ko vėliau nebematyti: nuolydžiu, sandarinimu ir sujungtu nuotaku. Čia prijungsi trapą, suformuosi grindis, padarysi ištisą hidroizoliaciją ir įrodysi vandeniu, kad niekur neteka.',
  rezultatas: 'Dušas grindų lygyje: vanduo nubėga į trapą, o po plytelėmis – ištisa, išbandyta hidroizoliacija.',
  paruosta: 'Vonios kampas su dušo duobe grindyse, griovelis iki stovo, vandens linija su ventiliu ir čiaupu virš kibiro, du užakinti įvadai maišytuvui. Dušo zonoje ant sienos dar yra lizdas.',
  atsargiai: 'Prieš pradėdamas užsuk vandenį. Elektros darbų vonioje pats nedaryk – juos atlieka atestuotas elektrikas. Stovo ir perdangos nekirsk ir neplonink be specialisto. Dirbk su pirštinėmis, akiniais ir atidarytu langu.',
  prielaidos: [
    `Pavyzdžio matmenys: grindų konstrukcija ${SK.grindys} cm, plytelė su klijais ${sk(SK.plytele)} cm, nuotakas iki stovo ${sk(SK.trasa)} m, dušo plotas 90 × 90 cm su trapu viduryje, dušo galvutė ${SK.galvute} cm aukštyje. Savo namuose matmenis imk iš projekto ir gaminių pasų.`,
    `Siūlomų trapų aukščiai ir užtvaros (${Object.values(SK.trapai).map((t) => `${t.h} cm ir ${t.u} mm`).join('; ')}) – pavyzdiniai, ne konkretūs gaminiai.`,
    'Vandens kritimas užpylimo bandyme skaičiuojamas pagal sąlyginį plyšio plotą ir vandens stulpelį; tikras priklauso nuo nesandarumo ir garavimo.',
    'Piešinyje grindų nuolydis padidintas du kartus, kad matytųsi. Skaičiai rodomi tikri.',
    'Mišinio, grunto ir hidroizoliacijos džiūvimo bei silikono kietėjimo laikas priklauso nuo gaminio – imk iš jo aprašo. Laikai simuliatoriuje praleidžiami.',
    'Grotelių aukštis (lygiai su plytele arba iki 2 mm žemiau) – modelio prielaida (tikslinama pagal trapo gamintoją).',
  ],
};
