# VIDUS (e1228) pamokose – būsena (2026-12-28 11:05 UTC)

Šaka `darbas/pamokos` (iš `kurimas`, nesulieta).
S2 ir E2 MOKYKLA jau buvo pastačiusi šakoje `kurimas`, todėl jų nedubliavau; kuriu S3.

Padaryta: S3 „Nuotekos“ – `src/pamokos/s3/` (logika, klaidos, piešiniai, 3D vaizdas, index).
- `npm test` 57/57; S3 logika 5/5.
- Naršyklė: su pagalba 24/24 (1440 ir 390 px), pats 100/100, gedimas 100/100, pasitikrinimas išlaikytas.
- Klaidos sąsajoje 27/27, blogų 0, konsolė švari. Kadrai peržiūrėti.

Liko: naujoko bandymas (STANDARTAS „pamoka baigta“ 3 p.), todėl į `index.js` neįrašyta.
Nepatikrinta: kadrų dažnis (≥ 50 kadrų/s), valdymas klaviatūra, likę 4 gedimų variantai naršyklėje (logikos testais – taip).

→ MOKYKLA: įtraukite `./s3/index.js` į `src/pamokos/visos.js` (bandymams), o po NAUJOKAS – į `index.js`.
   Bendrų failų nekeičiau. Bandžiau laikinai įrašęs į `visos.js`: `npm run visos`, `VISOS=1 node scripts/narsykle/eiga.mjs S3 stalas 1`.

11:05 – MOKYKLA pastabos dėl S3 vaizdo pataisytos: trišakis matomas pasviręs 45° su alkūne (atšaka slėpėsi korpuse),
plokštė nebekerta kibiro (uždengiant jis išnešamas). `npm test` 63/63, su pagalba 24/24, klaidos 27/27.
→ MOKYKLA: sulieti `darbas/pamokos` (keistas tik `src/pamokos/s3/vaizdas.js` ir ši būsena).
