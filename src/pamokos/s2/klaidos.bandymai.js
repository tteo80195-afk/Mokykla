// Kaip padaryti kiekvieną klaidą: [klaida, iki kurio žingsnio atlikta, veiksmai [daiktas, taikinys, kiek, antras taikinys], būsenos pataisa]
const jung = (o) => ({ jung: { sis: 'sava', K: { ist: 100, zal: false, ziaunos: 'U16', n: 1 }, D: { ist: 100, zal: false, ziaunos: 'U16', n: 1, ...o } } });
const bandymas = [['rankos', 'ciaupas'], ['pompa', 'ventN'], ['rankos', 'orlaidis'], ['pompa', 'pompaS', 9]];
export default [
  ['pjautaSuSlegiu', 'uzsukti', [['zirkles', 'senas', 0]]],
  ['atviraLinija', 'istumti', [['rankos', 'ivadas']], { cia: false }],
  ['kreivai', 'pjauti', [['zirkles', 'senas', 14]]],
  ['sumaisyta', 'mova', [['jungtis', 'stalas', 'kita']]],
  ['lenkimas', 'lenkti', [['rankos', 'lenkti', 64]]],
  ['nekalibruota', 'kalibruoti', [['rankos', 'mova', 100]]],
  ['ziedas', 'uzmauti', [['verzle', 'galasB'], ['ziedas', 'galasB', 3]]],
  ['neistumta', 'bandyti', bandymas, jung({ ist: 60 })],
  ['ziaunos', 'bandyti', bandymas, jung({ ziaunos: 'TH16' })],
  ['nepresuota', 'bandyti', bandymas, jung({ n: 0, ziaunos: null })],
  ['dukart', 'atvamzdis', [['presas', 'ivoreK', 'U16']]],
  ['vienuRaktu', 'verzti', [['raktas', 'verzleB', 1]]],
  ['neuzverzta', 'bandyti', bandymas, { B: { ist: 100, sukta: 0.25, zal: false } }],
  ['perverzta', 'bandyti', [['raktai', 'verzleB', 1], ...bandymas]],
  ['kietai', 'laikikliai', [['laikiklis', 'l1', 'kietai']]],
  ['orlaidis', 'bandyti', [['rankos', 'ciaupas'], ['pompa', 'ventN'], ['pompa', 'pompaS', 9], ['rankos', 'orlaidis']]],
  ['mazas', 'bandyti', [['rankos', 'ciaupas'], ['pompa', 'ventN'], ['rankos', 'orlaidis'], ['pompa', 'pompaS', 3], ['rankos', 'manometras']]],
  ['oras', 'bandyti', [['rankos', 'ciaupas'], ['pompa', 'ventN'], ['pompa', 'pompaS', 9], ['rankos', 'manometras']]],
  ['perDidelis', 'bandyti', [['rankos', 'ciaupas'], ['pompa', 'ventN'], ['rankos', 'orlaidis'], ['pompa', 'pompaS', 18]]],
  ['verztaSuSlegiu', 'bandyti', [...bandymas, ['raktai', 'verzleB', 0.125]]],
  ['beBandymo', 'bandyti', [['rankos', 'ciaupas'], ['rankos', 'ivadas']]],
  ['uzdengta', 'bandyti', [['apdaila', 'siena', 'dureles']]],
  ['nepasiekiama', 'uzdengti', [['apdaila', 'siena', 'aklina']]],
];
