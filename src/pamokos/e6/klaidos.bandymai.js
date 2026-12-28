// Kaip padaryti kiekvieną klaidą: [klaida, iki kurio žingsnio atlikta, veiksmai [daiktas, taikinys, kiek, antras taikinys], būsenos pataisa]
const N = undefined;
export default [
  ['aukstis', 'z1', [['juosta', 'z1', 2]]],
  ['matmuo', 'z2', [['juosta', 'z2', 0.4]]],
  ['ipNeskaitytas', 'etiketes', [['rankos', 'ventA', N, 'vC']]],
  ['ilgintuvas', 'iskelti', [['rankos', 'ilg', 'patraukti']]],
  ['jungiklisZonoje', 'sukabinti', [['rankos', 'jung', N, 'vL1']]],
  ['lizdasZonoje', 'sukabinti', [['rankos', 'lizdas', N, 'vL2']]],
  ['dezuteZonoje', 'sukabinti', [['rankos', 'dez', N, 'vC']]],
  ['beRele', 'iskelti', [['rankos', 'lizdas', 'be', 'vD']]],
  ['kambarinis', 'iskelti', [['rankos', 'svK', N, 'vC']]],
  ['ventBeIP', 'sukabinti', [['rankos', 'ventB', N, 'vA']]],
  ['neleidziama', 'sukabinti', [['rankos', 'svII', N, 'vA']]],
  ['dusas', 'dusas', [['juosta', 'pur', 'trapas']]],
  ['jungiklioUztenka', 'lempute', [['rankos', 'skyd', 'jungikliu']]],
  ['suvienodinimas', 'elektrikas', [['rankos', 'suv', 'palikti']]],
  ['nepatikrinta', 'lempute', [['rankos', 'skyd', 'akimis']]],
  ['tikVonia', 'elektrikas', [['rankos', 'skyd', 'vonia']], { ged: 'persti' }],
  ['pats', 'elektrikas', [['rankos', 'svII']], { ged: 'gaubte' }],
];
