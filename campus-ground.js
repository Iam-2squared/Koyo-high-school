// Local coordinates in approximate metres, traced from the overview and close-ups.
const rectangle = (x, y, width, height) => [
  [x, y], [x + width, y], [x + width, y + height], [x, y + height],
];

const surface = (id, name, category, polygon, fill, options = {}) => ({
  id, name, category, polygon, fill, approximate: true, ...options,
});

const northRoofs = [
  { x: 2.1, y: -5.4, width: 18.6, height: 6.2 },
  { x: 23.4, y: -5.4, width: 17.8, height: 6.2 },
  { x: 46.9, y: -5.1, width: 17.9, height: 6.2 },
  { x: 67.5, y: -5.0, width: 11.4, height: 6.0 },
];

const courtStarts = [3.2, 16.9, 30.6, 44.3, 58.0];
const courtLength = 23.77;
const doublesWidth = 10.97;
const singlesInset = 1.37;
const courtNorth = 8.0;
const courtCenter = courtNorth + courtLength / 2;

export const groundFeatures = [
  surface('tennis-court-area', 'テニスコート', 'sports',
    [[0.8, 1.9], [80.5, 1.2], [79.5, 40.2], [-2.7, 39.4]],
    'var(--court)', { labelAt: [38.5, 36], kind: 'surface' }),
  surface('athletic-field', '運動場', 'sports',
    [[-2.7, 39.4], [79.5, 40.2], [75.7, 118.3], [72.3, 123.6],
      [65.5, 127.0], [-10.7, 127.1]],
    'url(#field-grain)', { labelAt: [35.4, 83.0], kind: 'surface',
      description: '校地の西側を占める広い運動場。航空写真に写る外形と地表の質感を描いています。' }),
  surface('field-northwest-surface', '運動場脇の舗装', 'sports',
    [[-2.7, 40.1], [1.1, 40.1], [0.0, 51.4], [-3.7, 51.4]],
    'var(--paving)', { kind: 'surface' }),
  surface('tennis-north-planting', 'テニスコート沿いの植栽', 'landscape',
    [[-1.5, -8.5], [79.4, -8.5], [79.2, -5.0], [0.6, -3.7], [0.3, 1.8], [-1.5, 1.9]],
    'var(--planting)', { kind: 'planting' }),
  ...northRoofs.map(({ x, y, width, height }, index) =>
    surface('tennis-shelter-' + (index + 1), 'コート北側の上屋 ' + (index + 1), 'sports',
      rectangle(x, y, width, height), '#748786', { stroke: '#526966', kind: 'canopy' })),
  ...courtStarts.map((x, index) =>
    surface('tennis-court-' + (index + 1), 'テニスコート ' + (index + 1), 'sports',
      rectangle(x, courtNorth, doublesWidth, courtLength), '#6f827c',
      { stroke: '#dce3d7', strokeWidth: 0.14, kind: 'court' })),
  surface('paved-courtyard', '舗装の中庭', 'landscape',
    [[95.4, 59.8], [129.1, 59.8], [129.3, 77.4], [124.8, 77.4],
      [122.2, 76.1], [99.4, 77.9], [96.0, 78.7]],
    '#b99486', { labelAt: [111.9, 71.6], kind: 'surface' }),
  surface('paved-courtyard-north-green', '中庭北側の植栽帯', 'landscape',
    [[95.3, 59.5], [129.1, 59.6], [129.0, 64.5], [120.3, 65.3], [116.7, 64.0],
      [110.7, 65.7], [104.9, 64.9], [99.9, 66.6], [95.5, 68.1]],
    'var(--planting)', { kind: 'planting' }),
  surface('paved-courtyard-south-green', '中庭南側の植栽帯', 'landscape',
    [[97.2, 76.6], [103.3, 74.9], [110.9, 75.1], [115.8, 74.2], [123.4, 75.0],
      [127.1, 75.0], [129.3, 77.5], [124.9, 77.6], [122.0, 76.6], [96.5, 78.5]],
    'var(--planting)', { kind: 'planting' }),
  surface('garden-courtyard', '緑地の中庭', 'landscape',
    [[95.3, 90.5], [130.4, 90.5], [130.4, 105.0], [95.5, 105.3]],
    'var(--grass)', { labelAt: [111.7, 98.8], kind: 'surface' }),
  surface('garden-courtyard-north-bed', '緑地北側の植栽帯', 'landscape',
    [[95.2, 90.5], [130.4, 90.5], [130.4, 95.7], [122.4, 95.5],
      [116.8, 96.5], [108.8, 95.2], [102.4, 96.1], [95.3, 95.9]],
    'var(--planting)', { kind: 'planting' }),
  surface('garden-courtyard-south-bed', '緑地南側の植栽帯', 'landscape',
    [[95.3, 101.8], [101.9, 102.5], [113.9, 103.1], [124.5, 101.7],
      [130.4, 101.5], [130.4, 105.0], [95.5, 105.3]],
    'var(--planting)', { kind: 'planting' }),
];

const detail = (type, category, attributes) => ({ type, category, ...attributes });

const tennisCourtLines = courtStarts.flatMap(x => {
  const leftSingles = x + singlesInset;
  const rightSingles = x + doublesWidth - singlesInset;
  const northService = courtCenter - 6.4;
  const southService = courtCenter + 6.4;
  const center = x + doublesWidth / 2;
  return [
    detail('path', 'sports', {
      d: `M ${leftSingles} ${courtNorth} V ${courtNorth + courtLength} M ${rightSingles} ${courtNorth} V ${courtNorth + courtLength} M ${leftSingles} ${northService} H ${rightSingles} M ${leftSingles} ${southService} H ${rightSingles} M ${center} ${northService} V ${southService} M ${center} ${courtNorth} v .18 M ${center} ${courtNorth + courtLength} v -.18`,
      fill: 'none', stroke: '#e4eadf', strokeWidth: 0.13,
    }),
    detail('line', 'sports', {
      x1: x - 0.8, y1: courtCenter, x2: x + doublesWidth + 0.8, y2: courtCenter,
      stroke: '#426462', strokeWidth: 0.16,
    }),
  ];
});

const canopyLines = northRoofs.map(({ x, y, width }) => detail('line', 'sports', {
  x1: x + 0.6, y1: y + 2.9, x2: x + width - 0.6, y2: y + 2.9,
  stroke: '#a8b9b4', strokeWidth: 0.17,
}));

const plazaInlays = [
  'M 95.9 73.1 L 103.5 68.7 L 108.6 69.6 L 115.8 68.1 L 126.4 66.5',
  'M 103.5 68.7 l -1.9 -2.5 m 1.9 2.5 -0.1 3.3 m 0.1 -3.3 2.8 3.9 m -2.8 -3.9 3.1 -1.5',
  'M 115.8 68.1 l -1.3 -3.0 m 1.3 3.0 -4.3 2.4 m 4.3 -2.4 0.1 4.5 m -0.1 -4.5 3.4 2.9 m -3.4 -2.9 3.7 -3.3',
  'M 123.4 71.3 l 3.1 -2.9 M 124.7 72.4 l 3.2 -2.8',
];

const plazaBenches = [
  [105.0, 64.7, 2.2], [114.0, 64.1, 2.0], [123.3, 65.0, 2.4], [109.8, 72.9, 2.1],
];

export const groundDetails = [
  ...tennisCourtLines,
  ...canopyLines,
  detail('path', 'sports', {
    d: 'M -2.7 39.4 L 79.5 40.2', fill: 'none', stroke: '#5f8884', strokeWidth: 0.62,
  }),
  detail('path', 'sports', {
    d: 'M -2.6 38.6 L 79.5 39.4 M -3.6 50.7 L -9.3 114.5',
    fill: 'none', stroke: '#a2b5aa', strokeWidth: 0.22,
  }),
  // The white rectangular sporting frames are visible in the enlarged aerial views.
  ...[[11.7, 40.3, 4.8], [33.4, 40.5, 6.4], [60.0, 40.6, 5.4],
    [4.4, 123.7, 5.2], [13.1, 123.7, 6.0], [63.1, 123.1, 6.0]]
    .map(([x, y, width]) => detail('rect', 'sports', {
      x, y, width, height: 1.2, fill: 'none', stroke: '#d6e2d7', strokeWidth: 0.21,
    })),
  ...plazaInlays.map(d => detail('path', 'landscape', {
    d, fill: 'none', stroke: '#ded2be', strokeWidth: 0.40, strokeLinecap: 'round',
  })),
  ...plazaBenches.map(([x, y, width]) => detail('rect', 'landscape', {
    x, y, width, height: 0.39, fill: '#e2d6c1', stroke: '#9c8b76', strokeWidth: 0.08,
  })),
  detail('path', 'landscape', {
    d: 'M 96 97.3 Q 107.6 97.6 113.4 97.8 T 129.9 98.4', fill: 'none',
    stroke: '#d4c8a2', strokeWidth: 1.7, opacity: 0.65,
  }),
];

export const trees = [
  { x: 98.5, y: 64.9, r: 4.3 }, { x: 111.9, y: 62.6, r: 4.0 },
  { x: 121.4, y: 63.4, r: 3.2 }, { x: 126.9, y: 63.2, r: 2.7 },
  { x: 87.1, y: 63.1, r: 2.0 }, { x: 89.1, y: 73.8, r: 2.4 },
  { x: 100.7, y: 76.3, r: 1.5 }, { x: 104.1, y: 76.0, r: 1.2 },
  { x: 117.4, y: 75.4, r: 1.2 }, { x: 121.7, y: 75.8, r: 1.4 },
  { x: 97.7, y: 93.4, r: 2.1 }, { x: 102.1, y: 93.4, r: 2.4 },
  { x: 106.3, y: 93.6, r: 2.5 }, { x: 116.1, y: 92.6, r: 3.1 },
  { x: 120.7, y: 93.3, r: 3.3 }, { x: 125.5, y: 92.7, r: 3.0 },
  ...[102, 105, 108, 111, 114, 117, 120, 123, 126].map(x => ({ x, y: 103.4, r: 1.05 })),
  { x: 85.6, y: 94.4, r: 2.7 }, { x: 83.8, y: 102.6, r: 2.6 },
  { x: 83.5, y: 108.5, r: 2.7 }, { x: 82.5, y: 115.0, r: 2.6 },
  { x: 83.8, y: 120.3, r: 2.8 },
  { x: 82.3, y: 1.0, r: 2.6 }, { x: 85.0, y: 14.4, r: 2.4 },
  { x: 85.1, y: 19.7, r: 2.7 }, { x: 85.2, y: 24.3, r: 1.8 },
  { x: 85.5, y: 52.9, r: 3.2 },
  ...[2, 6, 10, 14, 18, 22, 27, 32, 36, 40, 45, 50, 55, 60, 65, 70, 75]
    .map((x, index) => ({ x, y: -7.15 + (index % 3) * 0.35, r: 1.05 + (index % 3) * 0.24 })),
];
