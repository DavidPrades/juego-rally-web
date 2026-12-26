// Ambiente de cada pista: colores, cielo, luces y vegetación.
const CANTERA = {
  haze: 0xf3c9a0, mid: 0x9fd3cf, top: 0x2b8fb8, fog: [110, 480],
  hemi: [0xcfeaf2, 0xa8623a, 1.5], sun: [0xffdfb0, 3],
  dirt: 0xa9562f, dirtD: 0x81391f, dirtL: 0xcd8450, lip: 0xe0a06a, grass: 0x8d9a4c, grass2: 0xb3a559,
  rock: 0xb4694a, rock2: 0xd79a72, stone: 0xc07f5c, hills: 1,
  tree: 'pino', trunk: 0x7a4a32, leaf: 0x4c7a45, leaf2: 0x64934f, bush: [0x6f8443, 0x9aa052], trees: .2, rocks: .07, bushes: .25,
  dust: 0xc07a4c, clod: 0x7c391f,
};
export const THEMES = {
  cantera: CANTERA,
  bosque: {
    ...CANTERA, haze: 0xbfd3c4, mid: 0x9fc6cf, top: 0x3d7fa8, fog: [60, 330],
    hemi: [0xd5ecf0, 0x4c5a32, 1.5], sun: [0xfff0c8, 2.5],
    dirt: 0x8a5d39, dirtD: 0x6a4429, dirtL: 0xab7c4e, lip: 0xd0a674, grass: 0x4f7a39, grass2: 0x688f43,
    rock: 0x5d7356, rock2: 0x7d8c6c, stone: 0x8b8d80, mud: 0x30201a, wet: 0x6c6a64, hills: .7,
    tree: 'abeto', trunk: 0x5d3d2a, leaf: 0x2f6440, leaf2: 0x3e7a48, bush: [0x3f6a32, 0x5f8a3c], trees: .5, rocks: .05, bushes: .35,
    dust: 0x9a7350, clod: 0x4a2f1d,
  },
  dunas: {
    ...CANTERA, haze: 0xf6d9a8, mid: 0xa8d8e0, top: 0x2f7fc4, fog: [150, 560],
    hemi: [0xe2f0fa, 0xc99a58, 1.4], sun: [0xfff0cc, 3],
    dirt: 0xb5763c, dirtD: 0x96592a, dirtL: 0xd09550, lip: 0xf4c27a, grass: 0xe6bd74, grass2: 0xf2d494, sand: 0xf0cf8c,
    rock: 0xd9a35c, rock2: 0xedc57e, stone: 0xc8884e, hills: .55,
    tree: 'cactus', trunk: 0x4f7d4a, leaf: 0x5d8f52, bush: [0xa89a55, 0xbfa865], trees: .035, rocks: .02, bushes: .07,
    dust: 0xe3bd7c, clod: 0xb98445,
  },
  costa: {
    ...CANTERA, haze: 0xcfe8ee, mid: 0x8fd0ea, top: 0x2377c9, fog: [170, 700],
    hemi: [0xe0f4ff, 0xb08a5a, 1.5], sun: [0xfff0cc, 3],
    dirt: 0xb9774a, dirtD: 0x955832, dirtL: 0xdca372, lip: 0xf2c592, grass: 0x7fa552, grass2: 0xa8b866,
    rock: 0x8f9a6a, rock2: 0xb9a878, stone: 0xb9a48c, hills: .6,
    sea: 0x1486b4, sea2: 0x3fc0cf, beach: 0xf0d8a0,
    tree: 'palmera', trunk: 0x8a6440, leaf: 0x3f8a4a, leaf2: 0x57a557, bush: [0x5f8f45, 0x8fae55], trees: .07, rocks: .05, bushes: .22,
  },
  noche: {
    ...CANTERA, night: true, haze: 0x141b33, mid: 0x172044, top: 0x070a1c, fog: [80, 360],
    hemi: [0x7f93d8, 0x2a2440, 1.05], sun: [0x9db4ff, 1.1],
    dirt: 0x8d5a41, dirtD: 0x664030, dirtL: 0xb0795a, lip: 0xffd9a0, grass: 0x3f5b46, grass2: 0x55704e,
    rock: 0x3d4260, rock2: 0x565a7a, stone: 0x6a6a80, hills: .9,
    leaf: 0x2e5340, leaf2: 0x3b6649, bush: [0x35533c, 0x486848], dust: 0x9c7a6a, clod: 0x533428,
  },
};
