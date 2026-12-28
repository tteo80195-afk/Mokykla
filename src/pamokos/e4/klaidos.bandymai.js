// Kaip padaryti kiekvieną klaidą: [klaida, iki kurio žingsnio atlikta, veiksmai [daiktas, taikinys, kiek], būsenos pataisa]
const ap = [['rankos', 'bApkr']];
export default [
  ['gaubtas', 'atpazinti', [['rankos', 'gaubtas', 'nuimti']]],
  ['zymos', 'zymos', [['piestukas', 'zA1', 'Kambario lizdai']]],
  ['sviesa', 'planas', [['piestukas', 'pLemp', 'kartu']]],
  ['bendra', 'planas', [['piestukas', 'pOrk', 'kartu']]],
  ['vienarele', 'reles', [['piestukas', 'pRel', 'viena']]],
  ['tinkle', 'kistukas', [['jungtuvas', 'v1']]],
  ['nepatikrinta', 'kistukas', [['rankos', 'kist'], ['jungtuvas', 'v1']]],
  ['perdidelis', 'skirtumas', [['automatas', 'v3', 'B25'], ...ap]],
  ['bereles', 'begelis', [['jungtuvas', 'v1'], ['automatas', 'v3', 'B10'], ['automatas', 'v4', 'B16'], ['rudas', 'aIn']]],
  ['beautomato', 'begelis', [['jungtuvas', 'v1'], ['rele', 'v2'], ['kab2', 'rOut', 'L']]],
  ['nuliai', 'matuoti', [['kab2', 'N0', 'N'], ['dinam', 'vSyn', 'mom'], ['rankos', 'laidai'], ...ap]],
  ['NPE', 'matuoti', [['kab1', 'PE', 'N'], ['multimetras', 'N1']]],
  ['bePE', 'grupes', [['kab1', 'G1', 'L'], ['kab1', 'N1', 'N'], ['kab2', 'G2', 'L'], ['kab2', 'N1', 'N'], ['kab2', 'PE', 'PE'], ...ap]],
  ['laisvas', 'verzti', [['dinam', 'vApar', 'mom'], ['dinam', 'vAut', 'ranka'], ['dinam', 'vSyn', 'mom'], ['rankos', 'laidai']]],
  ['perverzta', 'verzti', [['dinam', 'vAut', 'per']]],
  ['kaista', 'zymos', [['rankos', 'nIv'], ['rankos', 'nIv']], { z: { kvapas: true } }],
  ['kelia', 'planas', [['rankos', 'nA3'], ['rankos', 'nA3'], ['rankos', 'nA3']], { z: { trump: 3 }, sild: true }],
  ['nebandyta', 'bandyti', [['piestukas', 'data']]],
];
