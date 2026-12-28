// Kaip padaryti kiekvieną klaidą: [klaida, iki kurio žingsnio atlikta, veiksmai [daiktas, taikinys, kiek], būsenos pataisa]
const sand = ['teptukas', 'sanduros'];
const lauk = ['laikrodis', 'grindys'];
const bandymas = [['akle', 'trapasP'], ['kibiras', 'grindys'], lauk, ['rankos', 'zyma']];
const sluoksniai = [['volelis', 'sienos', 200], lauk, ['volelis', 'sienos', 'skersai'], lauk];
const manzetes = [['manzetes', 'ivadai', 'sava'], ['manzeteT', 'junge']];
const klijuoti = [...bandymas, ['servetele', 'salia'], ['rankos', 'trapasP'], ['plyteles', 'grindys', 'gerai']];
export default [
  ['neuzsukta', 'maisytuvas', [['rankos', 'ventilis'], ['rankos', 'akles']]],
  ['atvira', 'maisytuvas', [['rankos', 'akles'], ['rankos', 'ventilis']]],
  ['elektra', 'elektra', [['rankos', 'lizdas']]],
  ['lizdas', 'galas', [['rankos', 'ventilis'], ['rankos', 'maisytuvasT']], { lizdas: true }],
  ['grezta', 'laikiklis', [['greztuvas', 'laikiklisV']]],
  ['netelpa', 'trapas', [['trapas', 'duobe', 'A']]],
  ['uztvara', 'galas', [['rankos', 'ventilis'], ['rankos', 'maisytuvasT']], { trapas: 'C' }],
  ['nuotakas', 'nuotakas', [['vamzdis', 'trasa', 1], ['kibiras', 'trapasP']]],
  ['neistumta', 'bandytiN', [['rankos', 'jungtisS', 70], ['kibiras', 'trapasP'], ['servetele', 'jungtisS']]],
  ['neisbandyta', 'bandytiN', [['rankos', 'pirstinesT'], ['rankos', 'langas'], ['misinys', 'duobe']]],
  ['beApsaugos', 'misinys', [['misinys', 'duobe']], { pirst: false }],
  ['kreivas', 'galas', [['rankos', 'ventilis'], ['rankos', 'maisytuvasT']], { tx: 2 }],
  ['nuolydis', 'galas', [['rankos', 'ventilis'], ['rankos', 'maisytuvasT']], { nuol: -3 }],
  ['gruntBlogai', 'dziuti', [['gruntas', 'grindys']]],
  ['pagrindas', 'valyti', [sand]],
  ['sausai', 'sandariklis', [['juosta', 'sanduros', 5]]],
  ['perdanga', 'juosta', [['juosta', 'sanduros', 2], ...manzetes, ...sluoksniai, ...bandymas]],
  ['sistema', 'manzetes', [['manzetes', 'ivadai', 'kita'], ['manzeteT', 'junge'], ...sluoksniai, ...bandymas]],
  ['kampai', 'juosta', [...manzetes, ...sluoksniai, ...bandymas]],
  ['ivadai', 'manzetes', [['manzeteT', 'junge'], ...sluoksniai, ...klijuoti]],
  ['junge', 'manzetes', [['manzetes', 'ivadai', 'sava'], ...sluoksniai, ...bandymas]],
  ['zemai', 'hi1', [['volelis', 'sienos', 150], lauk, ['volelis', 'sienos', 'skersai'], lauk, ...klijuoti]],
  ['nelaukta', 'hi2', [['volelis', 'sienos', 'skersai']]],
  ['kryptis', 'hi2', [lauk, ['volelis', 'sienos', 'isilgai'], lauk, ...bandymas]],
  ['beAkles', 'bandymas', [['kibiras', 'grindys']]],
  ['vienas', 'hi2', [['plyteles', 'grindys', 'gerai']]],
  ['beHi', 'hi1', [['plyteles', 'grindys', 'gerai']]],
  ['nebandyta', 'bandymas', [['plyteles', 'grindys', 'gerai']]],
  ['betarpo', 'plyteles', [['plyteles', 'grindys', 'betarpo']]],
  ['klijai', 'plyteles', [['plyteles', 'grindys', 'skiedinys']]],
  ['groteles', 'groteles', [['rankos', 'groteles', 4], ['rankos', 'akles'], ['maisytuvas', 'maisytuvasT'], ['rankos', 'ventilis'], ['rankos', 'maisytuvasT']]],
  ['kietas', 'silikonas', [['glaistas', 'kampaiP']]],
  ['skyles', 'laikiklis', [['ieskiklis', 'laikiklisV'], ['greztuvas', 'laikiklisV'], ['laikiklis', 'laikiklisV']]],
  ['grindys', 'pertvara', [['pertvara', 'pertvaraV', 'grindys']]],
  ['silDregnas', 'silikonas', [['silikonas', 'kampaiP']], { slapia: true }],
  ['silMinkstas', 'galas', [['rankos', 'ventilis'], ['rankos', 'maisytuvasT']], { minkstas: true }],
  ['beIdeklo', 'valymas', [['rankos', 'trapasP'], ['rankos', 'trapasP', 'be']]],
  ['akleLiko', 'galas', [['rankos', 'ventilis'], ['rankos', 'maisytuvasT']], { akle: true }],
  ['naudoja', 'galas', [['rankos', 'ventilis']], { lubos: true }],
  ['ardo', 'galas', [['rankos', 'laikiklisV'], ['rankos', 'pertvaraV'], ['rankos', 'ivadaiM'], ['mentele', 'plytelesT']], { lubos: true }],
];
