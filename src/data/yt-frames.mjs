// =============================================================
//  NÁHLEDY VIDEÍ BEZ STARÉ ADRESY (12/2026)
//  Vlastní náhled nahraný na YouTube má u těchto videí vypálenou adresu
//  www.ruskamodra.com a starý e-mail. Web proto místo něj ukazuje skutečný
//  záběr z videa, který YouTube vytváří sám (číslo 1, 2 nebo 3).
//  Až bude na YouTube náhled bez adresy, stačí řádek smazat.
// =============================================================
const frames = {
  '-OQh2RST0po': 3, '0KDi62FAlGY': 2, '0oa83-ASC68': 2, '1SgyAVyeb64': 1, '1_IriNECG2w': 3,
  '1_QXMU5AnEA': 2, '24V2VryUmSk': 3, '2BO8Xpmt6JQ': 3, '2EMpJQkwHYM': 2, '2ZyV7GXUS-4': 3,
  '4P1M3U1_1Hk': 2, '4XLAUju8rf8': 3, '645idyadCqo': 3, '6pxqhMczfaY': 2, '75ljxvPpweA': 3,
  '7OAN4oU7AU8': 3, '7Pbsh05mulE': 2, '7rSz0aKGxio': 2, '8fX2M__biJE': 3, '9He84cl-PkU': 2,
  '9Ti37XUNdWc': 2, '9Yl6HhGefUU': 2, '9cfjbG7Patk': 2, 'CAf5fekDjYY': 2, 'DKU9MZo9i-4': 3,
  'DbhF7BsfEZY': 2, 'HqFjd51Z-DI': 2, 'IMhaNQOuOsg': 2, 'IkPC0tydNAo': 2, 'JGfDWRWs05Y': 2,
  'Kresyl2wLK8': 2, 'LM8aALWrp0Q': 1, 'LPh0xFR_Eug': 2, 'LRPiJEpkHx0': 3, 'O7r7NdZaRDk': 1,
  'O8ghxxOZyKw': 1, 'OEoPmpY1FrU': 1, 'QuWfpAeGGjs': 3, 'SSXF4ej0RFw': 3, 'T_gqV_43Yzo': 1,
  'W-BeSsRp6cg': 1, 'YDCC_O8IaTQ': 1, 'YI3zFs7gync': 1, 'YeapONhpBsM': 2, 'Yjw_72f2gjg': 2,
  'anLCMMbxGnc': 2, 'b0H4E5TZWog': 1, 'b9Y_J8CgFtI': 2, 'bOjUa0DRxV4': 3, 'chUlvH61m0s': 1,
  'dLY_oXWYf2o': 3, 'dVDjEj0S4rY': 1, 'dml3Mg1u06w': 1, 'ds-XTIgCs10': 1, 'eCNhvkee4o8': 2,
  'eN0sCsW1yIA': 1, 'gxqd5zWV5Z0': 3, 'iLZfdQtQv7E': 2, 'jvqKHuHBSUM': 3, 'jwGTdRqe3n8': 3,
  'kjp_iCw6hZo': 2, 'lW4GD316Obc': 2, 'mP8YDdu0c3k': 3, 'mxlkb2SGKcA': 2, 'nsmm0oDeC7o': 3,
  'opc702mxdEA': 2, 'piw3Qv2uK3k': 2, 'q02nFCZT6Mk': 2, 'qevLah091HE': 2, 'qq3AmrnrwqY': 1,
  'r1k8-SPOG9o': 3, 'rLhhvq_H0_A': 3, 'tzVfuxAq4U8': 2, 'u7xez5dm4Yo': 2, 'urs9_nj42-c': 2,
  'vzDAj5wzJnY': 3, 'weoC2pg6vn4': 2, 'y4A87IsN3V0': 2, 'yIJdb78Lr7A': 3, 'zm9ViY3pP2U': 3,
};

// Ani jeden záběr z tohoto videa se nehodí (titulky, rozmazání): zůstává vlastní náhled, oříznutý nad pruhem s adresou.
export const ytCropped = new Set(['HjBHpX1JA-w']);

// size: maxresdefault | sddefault | hqdefault | mqdefault
export const ytImg = (id, size) => `https://i.ytimg.com/vi/${id}/${frames[id] ? size.replace('default', frames[id]) : size}.jpg`;
