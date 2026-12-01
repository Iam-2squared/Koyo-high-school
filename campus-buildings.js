// Exterior roof edges traced from the aerial views in a shared, metre-scale frame.
// The polygons describe a 2D roof plan. Ground-level offsets and heights are unknown.
function roof(id, name, polygon, fill, options = {}) {
  return { id, name, category: 'buildings', polygon, fill, kind: 'roof', approximate: true, ...options };
}

function roofRect(id, name, x, y, width, depth, fill, options) {
  return roof(id, name, [
    [x, y], [x + width, y], [x + width, y + depth], [x, y + depth],
  ], fill, options);
}

const connectorRoof = 'var(--connector)';
const blueRoof = 'var(--roof-blue)';
const lightRoof = 'var(--roof)';
const metalRoof = 'var(--roof-metal)';

export const buildingFeatures = [
  roofRect('gym-north-shelter', '体育館北側の細長い屋根', 91.7, -3.7, 47.2, 3.8, 'var(--roof-red)'),
  roofRect('gym-west-link', '体育館と北校舎の屋根接続（西側）', 93.1, 35.0, 4.4, 10.1, lightRoof, { kind: 'covered-link' }),
  roofRect('gym-east-link', '体育館と北校舎の屋根接続（東側）', 128.6, 35.0, 3.7, 4.3, connectorRoof, { kind: 'covered-link' }),
  roofRect('north-center-west-link', '北校舎と中央校舎の渡り廊下（西側）', 94.1, 56.7, 3.1, 22.2, metalRoof, { kind: 'covered-link' }),
  roofRect('north-center-east-link', '北校舎と中央校舎の渡り廊下（東側）', 130.8, 56.9, 3.2, 21.9, connectorRoof, { kind: 'covered-link' }),
  roofRect('center-south-west-link', '中央校舎と南校舎の渡り廊下（西側）', 93.7, 90.8, 3.3, 17.9, metalRoof, { kind: 'covered-link' }),
  roofRect('center-south-east-link', '中央校舎と南校舎の渡り廊下（東側）', 130.8, 90.8, 3.2, 15.0, connectorRoof, { kind: 'covered-link' }),
  roofRect('gym-west-roof', '体育館西側の金属屋根', 86, 1.5, 11.8, 34.2, metalRoof),
  roof('gym-main', '体育館', [
    [97.8, 1.5], [142.7, 1.5], [142.7, 35.1], [97.8, 35.7],
  ], lightRoof, {
    labelAt: [120.8, 23],
    description: '大屋根の周縁と一段高い中央部が航空写真で読み取れる。西側には別の細長い屋根が連続する。',
  }),
  roofRect('north-raised-strip', '北校舎北面の屋根', 104.5, 39.8, 19.8, 5.5, metalRoof),
  roof('north-wing', '北校舎', [
    [85, 44.9], [95.3, 44.9], [95.3, 39.2], [105, 39.2], [105, 44.9],
    [123.8, 44.9], [123.8, 39.1], [134.3, 39.1], [134.3, 45.1], [148.8, 45.1],
    [148.8, 57.1], [85, 57.1],
  ], lightRoof, {
    labelAt: [117.3, 51.8],
    description: '中庭の北にある東西に長い棟。屋上には大小二つの太陽光パネル群が見える。',
  }),
  roof('center-wing', '中央校舎', [
    [84, 78.4], [96, 78.4], [96, 72.5], [106, 72.5], [106, 78.3], [121.4, 78.3],
    [121.4, 72.4], [132, 72.4], [132, 78.2], [152.8, 78.2], [153.2, 91.1], [84.2, 91.1],
  ], lightRoof, {
    labelAt: [115, 85.2],
    description: '二つの中庭の間にある棟。北側に二つの突出部があり、屋上東端に二組の太陽光パネルが見える。',
  }),
  roof('south-wing', '南校舎', [
    [84.2, 108.6], [96.2, 108.6], [96.2, 102.8], [105.8, 102.8], [105.8, 108.8],
    [132.6, 108.9], [132.6, 105.3], [139.4, 105.3], [139.4, 108.9], [144.6, 109.1],
    [144.6, 121.5], [84.2, 120.8],
  ], blueRoof, {
    labelAt: [115, 115.3],
    description: '校地南側の長い屋根。北側に大小の突出部があり、東寄りに小型設備の影が見える。',
  }),
  roofRect('south-light-shelter', '南校舎南側の細長い屋根', 106.1, 123.0, 29.0, 2.4, lightRoof),
];

const roofEdge = '#83949b';
const roofSeam = '#a4aeb3';
const raisedFill = '#e2e7e8';

function detail(type, attributes) {
  return { type, category: 'buildings', ...attributes };
}

function rect(x, y, width, height, fill, attributes = {}) {
  return detail('rect', { x, y, width, height, fill, ...attributes });
}

function polygon(points, fill, attributes = {}) {
  return detail('polygon', { points, fill, ...attributes });
}

function path(d, stroke, strokeWidth = 0.16) {
  return detail('path', { d, stroke, strokeWidth, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' });
}

function solar(x, y, width, height) {
  return rect(x, y, width, height, 'url(#solar-grid)', { stroke: '#426574', strokeWidth: 0.16 });
}

function roofUnit(x, y, width, depth) {
  return [
    rect(x + 0.17, y + 0.24, width, depth, '#617580', { opacity: 0.24 }),
    rect(x, y, width, depth, raisedFill, { stroke: roofEdge, strokeWidth: 0.13 }),
  ];
}

export const buildingDetails = [
  // The gym's white rim and the four sloped faces around its lighter centre.
  polygon([[98.4, 2.1], [142.1, 2.1], [142.1, 34.6], [98.4, 35.1]], '#f3f4ef'),
  polygon([[98.4, 2.1], [102.4, 5.8], [138.0, 5.8], [142.1, 2.1]], '#eaeeed'),
  polygon([[98.4, 2.1], [102.4, 5.8], [102.4, 31.3], [98.4, 35.1]], '#e3e8e8'),
  polygon([[142.1, 2.1], [138.0, 5.8], [138.0, 31.3], [142.1, 34.6]], '#f9f9f4'),
  polygon([[98.4, 35.1], [102.4, 31.3], [138.0, 31.3], [142.1, 34.6]], '#f7f7f0'),
  polygon([[102.4, 5.8], [138.0, 5.8], [138.0, 31.3], [102.4, 31.3]], '#dfe6e8', {
    stroke: roofSeam, strokeWidth: 0.22,
  }),
  path('M87.4 2.3 V34.7 M89.7 2.3 V34.7 M92.0 2.3 V34.7 M94.3 2.3 V34.7 M96.6 2.3 V34.7', roofSeam),
  path('M87 2.6 H97.2 V34.5 H87 Z', roofEdge),
  ...[[105.7, 26.4], [111.5, 18.2], [122.9, 18.9], [134.9, 17.9]].map(([cx, cy]) =>
    detail('circle', { cx, cy, r: 0.47, fill: '#e9efee', stroke: '#b6c3c5', strokeWidth: 0.12 })
  ),
  ...Array.from({ length: 28 }, (_, index) => {
    const x = 92.4 + index * 1.66;
    return path('M' + x + ' -3.5 v3.4', '#aa7f6e', 0.14);
  }),
  path('M104.8 40.7 H123.4 V44.15 H104.8', roofEdge, 0.22),
  rect(119.2, 40.6, 3.9, 3.5, '#c5cdd0', { stroke: roofEdge, strokeWidth: 0.14 }),

  // Panel extents are visible in the source images; the grid depicts module rows.
  solar(88.6, 48.1, 8.6, 6.4),
  solar(104.9, 47.4, 39.0, 7.5),
  solar(134.8, 80.8, 6.1, 5.3),
  solar(143.5, 80.8, 5.8, 5.2),
  path('M85.8 55.7 H147.9 M85.8 89.9 H152.0 M85.1 119.7 L143.6 120.3', roofSeam, 0.24),
  path('M86.2 46.3 H94.7 M105.3 46.2 H123.2 M134.8 46.2 H148.0', roofSeam),
  path('M85.2 79.6 H95.6 M107.0 79.6 H120.8 M132.5 79.5 H151.6', roofSeam),
  path('M85.2 109.8 H95.3 M106.8 110 H132.1 M139.9 110.4 H143.8', roofSeam),

  // Roof caps, visible utility volumes, and expansion joints.
  ...roofUnit(97.0, 40.8, 5.9, 3.6),
  ...roofUnit(125.0, 40.3, 7.8, 3.8),
  ...roofUnit(98.2, 74.0, 5.6, 3.5),
  ...roofUnit(123.0, 73.6, 6.9, 4.0),
  ...roofUnit(98.3, 104.0, 5.7, 3.1),
  ...roofUnit(133.6, 106.0, 4.6, 2.3),
  ...roofUnit(132.1, 114.5, 1.4, 1.4),
  ...roofUnit(136.7, 114.4, 1.3, 1.3),
  path('M104.1 109.6 V120.1 M131.0 110.1 V117.8 H143.1 M132.8 116.0 H137.4', roofSeam),
  path('M104.2 79.6 V89.5 M111.8 79.7 V89.4 M149.9 79.1 V89.6', roofSeam, 0.12),
  path('M95.65 57.7 V72.4 M132.4 58.0 V77.5 M95.35 91.5 V101.2 M132.4 92.0 V104.3', '#8fb0b9', 0.16),
];
