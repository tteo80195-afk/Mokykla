// Kaip padaryti kiekvieną klaidą: [klaida, iki kurio žingsnio atlikta, veiksmai [daiktas, taikinys, kiek, antras taikinys], būsenos pataisa]
const N = undefined, SN = ['gnybtas', 'tN', N, 'sN'];
const gn = (a, b) => ({ A: { 1: a[0], 2: a[1], 3: a[2] }, B: { 1: b[0], 2: b[1], 3: b[2] } });
const jungta = (...j) => [['tN', 'sN'], ['tPE', 'sPE', 'ag', 'bg'], ...j], GERAI = [['tL', 'ar'], ['aj', 'bj'], ['ap', 'bp'], ['br', 'sL']];
const kviesti = [['telefonas', 'elektr']];
export default [
  ['neatjungta', 'atjungti', [SN]],
  ['neuzrakinta', 'atjungti', [['rankos', 'autA'], SN]],
  ['nepatikrinta', 'patikrinti', [SN]],
  ['atvira', 'sviesa', [['rankos', 'uzr'], ['rankos', 'autA']]],
  ['beElektriko', 'elektrikas', [['rankos', 'uzr'], ['rankos', 'autA']]],
  ['nulisPer', 'planas', [['piestukas', 'planas', 'nulisper']]],
  ['dvipole', 'planas', [['piestukas', 'planas', 'pusiau']]],
  ['melyna', 'detales', [['kabelis', 'kA', '3xN']]],
  ['zalia', 'detales', [['kabelis', 'kA', '3xPE']]],
  ['paprastas', 'elektrikas', kviesti, { mech: { A: 'perj', B: 'paprastas' }, gn: gn('rjp', 'j r'.split('').map((x) => (x === ' ' ? null : x))) }],
  ['lempute', 'elektrikas', kviesti, { mech: { A: 'lempute', B: 'perj' } }],
  ['fazeTarpiniam', 'elektrikas', kviesti, { gn: gn('jrp', 'jpr') }],
  ['lempaTarpiniam', 'elektrikas', kviesti, { gn: gn('rjp', 'rpj') }],
  ['trumpas', 'elektrikas', kviesti, { jungtys: [['tN', 'sN', 'aj'], ['tPE', 'sPE', 'ag', 'bg'], ['tL', 'ar'], ['ap', 'bp'], ['br', 'sL']] }],
  ['peSuDarbiniu', 'elektrikas', kviesti, { jungtys: [['tN', 'sN'], ['tPE', 'sPE', 'ag', 'bg', 'bj'], ['tL', 'ar'], ['ap', 'bp'], ['br', 'sL']] }],
  ['bePE', 'elektrikas', kviesti, { jungtys: [['tN', 'sN'], ['tPE', 'ag', 'bg'], ...GERAI] }],
  ['peNebaigtas', 'elektrikas', kviesti, { jungtys: [['tN', 'sN'], ['tPE', 'sPE', 'ag'], ...GERAI] }],
  ['apeita', 'elektrikas', kviesti, { jungtys: jungta(['tL', 'ar', 'sL'], ['aj', 'bj'], ['ap', 'bp']) }],
  ['suJuosta', 'nulis', [['juosta', 'tN', N, 'sN']]],
];
