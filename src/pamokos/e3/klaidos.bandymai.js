// Kaip padaryti kiekvieną klaidą: [klaida, iki kurio žingsnio atlikta, veiksmai [daiktas, taikinys, kiek], būsenos pataisa]
const val = [['rankos', 'mygt']];
export default [
  ['vienas', 'galios', [['rankos', 'v'], ['skaiciuotuvas', 'lapas']]],
  ['permazas', 'bandyti', val, { aut: 'B10' }],
  ['perdidelis', 'automatas', [['automatas', 'begelis', 'B20'], ['kabelis', 'vamzdelis', '2.5'], ...val]],
  ['padidintas', 'bandyti', [['automatas', 'begelis', 'B20']]],
  ['plonas', 'kabelis', [['kabelis', 'vamzdelis', '1.5'], ...val]],
  ['klojimas', 'bandyti', [['rankos', 'siena', 'C'], ...val]],
  ['ilgis', 'kritimas', [['rulete', 'trasa'], ['skaiciuotuvas', 'trasa', 'vienas']]],
  ['bereles', 'rele', val],
  ['aliuminis', 'kabelis', [['kabelis', 'vamzdelis', 'al'], ...val]],
  ['charC', 'bandyti', [['automatas', 'begelis', 'C16'], ...val]],
];
