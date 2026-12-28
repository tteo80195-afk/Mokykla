import logika, { SK } from './logika.js';
import { kurti } from './vaizdas.js';
import duom from '../../../data/pamokos/S4.json';
export default {
  kodas: 'S4', sritis: 'Santechnika', logika, kurti, duom,
  kam: 'Potinkinis rėmas lieka už sienos: kreivas, per žemai pastatytas ar nesandarus jis pasimato tik tada, kai plytelės jau priklijuotos. Čia rėmą išlyginsi ir pritvirtinsi, prijungsi vandenį ir nuotekas, įrodysi, kad niekur nelaša, ir tik tada uždengsi sieną bei pakabinsi puodą.',
  rezultatas: 'Tvirtai stovintis, sandarus potinkinis WC su prieinamu bakeliu.',
  baigta: 'rėmas išlygintas ir pritvirtintas, vanduo ir nuotekos prijungti, sandarumas išbandytas prieš uždengiant, puodas pritvirtintas ir nuleidimas patikrintas.',
  paruosta: 'Mūrinė siena ir juodos grindys (plikas betonas, be apdailos), stovas su atvado mova (šaka su praplatintu galu, į kurį įstumiamas vamzdis), vandens linija su ventiliu ir čiaupu virš kibiro. Rėmas dar pakuotėje, puodas šalia.',
  atsargiai: 'Daugiabučio stovo ir laikančiųjų konstrukcijų nepjauk. Prieš gręždamas ieškikliu patikrink sieną ir grindis. Puodą kelk su pirštinėmis, geriausia dviese.',
  prielaidos: [
    `Pamokos bute grindų konstrukcija nuo juodų iki gatavų grindų – ${SK.grindys} cm (pavyzdys). Savo namuose šį aukštį imk iš projekto ar pas meistrą.`,
    'Gulsčiuko reguliavimas rodomas sutartinėmis padalomis: tikrame rėme sukami kojų ir sienos laikiklių reguliatoriai.',
    `Puodo veržlių veržimas (${String(SK.verzMin).replace('.', ',')}–${SK.verzMax} aps. po rankinio užsukimo) – modelio prielaida – tikslinama: tikrą veržimą nurodo puodo gamintojas.`,
    `Bandant vanduo nuleidžiamas ${SK.nuleidimai} kartus per laikiną jungtį nuo bakelio į nuotekų alkūnę, stebima ${SK.laikas} min (prielaida – tikslinama: mokymo praktika, ne norma).`,
    'Rėmas, bakelis, puodas ir jungtys nupiešti supaprastintai. Tvirtinimo tvarką, jungčių matmenis ir veržimą nurodo konkretaus rėmo instrukcija.',
  ],
};
