// Kaip padaryti kiekvieną klaidą ir sulaukti jos pasekmės: [klaida, iki kurio žingsnio atlikta, veiksmai [daiktas, taikinys, kiek, antras taikinys], būsenos pataisa]
const nu = { uzraktas: false }, ij = ['rankos', 'autA'], kl = ['rankos', 'klavisas'];
export default [
  ['neatjungta', 'atjungti', [['zniples', 'dezute', 11]]],
  ['neuzrakinta', 'uzrakinti', [['zniples', 'dezute', 11]]],
  ['nepatikrinta', 'indPries', [['zniples', 'dezute', 11]]],
  ['atviri', 'uzdaryti', [ij], nu],
  ['beApsaugos', 'ijungti', [ij], { ...nu, svies: { L: 'svL', N: 'svN', PE: null } }],
  ['peSuDarbiniu', 'ijungti', [ij, kl], { ...nu, jungtys: [['tL', 'jL'], ['j1', 'sL'], ['tPE', 'jPE', 'sN'], ['tN', 'sPE']] }],
  ['jungiklisNulyje', 'ijungti', [ij, kl, kl], { ...nu, jungtys: [['tL', 'sL'], ['tN', 'jL'], ['j1', 'sN'], ['tPE', 'sPE', 'jPE']] }],
  ['fazeSuNuliu', 'ijungti', [ij, kl], { ...nu, jungtys: [['tL', 'jL'], ['tPE', 'sPE', 'jPE'], ['tN', 'sN', 'j1']] }],
  ['apeitasJungiklis', 'ijungti', [ij, kl], { ...nu, jungtys: [['tN', 'sN'], ['tPE', 'sPE', 'jPE'], ['tL', 'jL', 'sL']] }],
  ['sumaisytaSpalva', 'ijungti', [ij, kl], { ...nu, jungtys: [['tL', 'j1'], ['jL', 'sL'], ['tN', 'sN'], ['tPE', 'sPE', 'jPE']] }],
  ['sviestuveSukeista', 'ijungti', [ij, kl], { ...nu, svies: { L: 'svN', N: 'svL', PE: 'svPE' } }],
  ['laisvasGalas', 'ijungti', [ij], { ...nu, izol: {} }],
  ['suJuosta', 'dezute', [['juosta', 'tN', undefined, 'sN']]],
  ['perTrumpai', 'valyti', [['zniples', 'dezute', 6], ['gnybtas', 'tN', undefined, 'sN'], ['rankos', 'patD']]],
  ['perIlgai', 'ijungti', [ij], { ...nu, galai: { dezute: 18, jungiklis: 11, sviestuvas: 11 } }],
  ['nematuota', 'ijungti', [ij], { ...nu, matuota: {} }],
  ['nepatempta', 'ijungti', [ij], { ...nu, patempta: {} }],
  ['neuzverzta', 'ijungti', [ij], { ...nu, sukta: false }],
];
