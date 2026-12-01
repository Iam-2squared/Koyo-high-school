import { buildingFeatures, buildingDetails } from './campus-buildings.js';
import { groundFeatures, groundDetails, trees } from './campus-ground.js';

const svg = document.querySelector('#map');
const svgNS = 'http://www.w3.org/2000/svg';
const home = { x: -22, y: -18, width: 204, height: 161 };
const site = [
  [0.5, -5.4], [82, -6.4], [138.7, -7.6], [168.9, -4.3],
  [152.2, 128.1], [144.2, 132.1], [76, 131.4], [-10.6, 128.5],
  [-8.4, 81.8], [-3.6, 11.7],
];
const features = [
  { id: 'campus', name: '敷地外形', category: 'base', kind: 'site', approximate: true,
    polygon: site, fill: 'url(#asphalt-grain)', stroke: '#64766b', strokeWidth: 0.42 },
  { id: 'open-north-east', name: '体育館東側の広場', category: 'base', kind: 'surface', approximate: true,
    polygon: [[143.4, -3.2], [167.4, -2.5], [163.8, 29], [143.6, 31.7]],
    fill: '#dcd5c0', stroke: '#a99f86', strokeWidth: 0.24 },
  { id: 'east-paved-area', name: '校舎東側の舗装面', category: 'base', kind: 'surface', approximate: true,
    polygon: [[149.4, 42], [161.7, 41], [151.6, 124], [144.8, 125], [144.8, 108.2],
      [137.2, 103.7], [136, 92], [153.9, 91.9], [153.4, 77.6], [135.2, 77.9], [135, 58.7], [149.6, 57.7]],
    fill: '#c3c6bc' },
  ...groundFeatures,
  ...buildingFeatures,
];
const baseDetails = [
  { type: 'path', category: 'base', d: 'M1 -10.8 83 -12 139 -13.1 179 -9.6 M174 -4 157.7 131.2 148 138 M-17 133.8 74 137.5 147 138',
    fill: 'none', stroke: '#d9ded3', strokeWidth: 3.8 },
  { type: 'path', category: 'base', d: 'M1 -10.8 83 -12 139 -13.1 179 -9.6 M174 -4 157.7 131.2 148 138 M-17 133.8 74 137.5 147 138',
    fill: 'none', stroke: '#f8f8ef', strokeWidth: 2.8 },
  { type: 'polygon', category: 'base', points: [[143.7, 31.8], [163.9, 29.3], [163.1, 35.8], [143.1, 38.8]],
    fill: '#a7b69b', stroke: '#899a7e', strokeWidth: 0.18 },
  { type: 'path', category: 'base', d: 'M82.3 3.2 80.6 40.7 76.8 128.3 M84.1 3.3 82.7 40.7 78.9 128.3',
    fill: 'none', stroke: '#b7bdb0', strokeWidth: 0.28 },
];
const details = [...baseDetails, ...groundDetails, ...buildingDetails];
const layers = new Map(['base', 'sports', 'landscape', 'buildings', 'labels'].map(name => [
  name, document.querySelector(`#layer-${name}`),
]));
const shapeTags = new Set(['polygon', 'path', 'rect', 'line', 'circle', 'ellipse']);
const selectionTitle = document.querySelector('#selection-title');
const selectionCopy = document.querySelector('#selection-copy');
const selectionSize = document.querySelector('#selection-size');
const scaleLabel = document.querySelector('#scale-label');
const scaleBar = document.querySelector('#scale-bar');
let selectedId = null;
let view = { ...home };

function makeShape(tag, attrs = {}) {
  const node = document.createElementNS(svgNS, tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value == null) continue;
    const name = key.replace(/[A-Z]/g, character => `-${character.toLowerCase()}`);
    const content = key === 'points' && Array.isArray(value) ? value.map(pair => pair.join(',')).join(' ') : value;
    node.setAttribute(name, content);
  }
  return node;
}

function addDetails(category) {
  for (const { type, category: layer, ...attrs } of details) {
    if (layer === category && shapeTags.has(type)) {
      layers.get(category).append(makeShape(type, { ...attrs, pointerEvents: 'none' }));
    }
  }
}

function addFeature(feature) {
  const interactive = feature.category !== 'base';
  const shape = makeShape('polygon', {
    points: feature.polygon,
    fill: feature.fill,
    stroke: feature.stroke ?? (feature.category === 'buildings' ? '#748588' : '#788b7d'),
    strokeWidth: feature.strokeWidth ?? 0.27,
    class: `feature feature-${feature.category}`,
    strokeLinejoin: 'round',
    'data-feature': feature.id,
    tabindex: interactive ? 0 : null,
    role: interactive ? 'button' : null,
    'aria-label': interactive ? feature.name : null,
  });
  layers.get(feature.category).append(shape);

  if (!feature.labelAt) return;
  const [x, y] = feature.labelAt;
  const group = makeShape('g', { class: 'feature-label', 'data-label-layer': feature.category });
  const label = makeShape('text', { x, y, class: 'feature-label-text', 'text-anchor': 'middle' });
  label.textContent = feature.name;
  group.append(label);
  layers.get('labels').append(group);
}

function addTree({ x, y, r }) {
  const crown = makeShape('g', { class: 'tree', pointerEvents: 'none' });
  crown.append(
    makeShape('ellipse', { cx: x + r * 0.21, cy: y + r * 0.25, rx: r, ry: r * 0.96, fill: '#415f51', opacity: 0.19 }),
    makeShape('circle', { cx: x, cy: y, r, fill: '#688c70', stroke: '#486c56', strokeWidth: 0.15 }),
    makeShape('circle', { cx: x - r * 0.18, cy: y - r * 0.19, r: r * 0.76, fill: '#88a483' }),
    makeShape('circle', { cx: x - r * 0.28, cy: y - r * 0.32, r: r * 0.43, fill: '#a4b598', opacity: 0.64 }),
  );
  layers.get('landscape').append(crown);
}

addDetails('base');
const siteContext = layers.get('base');
const contextDetails = [...siteContext.children];
siteContext.replaceChildren(...contextDetails.slice(0, 2));
for (const feature of features) addFeature(feature);
siteContext.append(...contextDetails.slice(2));
for (const category of ['sports', 'landscape', 'buildings']) addDetails(category);
trees.forEach(addTree);

function polygonArea(points) {
  return Math.abs(points.reduce((area, [x, y], index) => {
    const [nextX, nextY] = points[(index + 1) % points.length];
    return area + x * nextY - y * nextX;
  }, 0)) / 2;
}

function selectFeature(id) {
  if (selectedId) svg.querySelector(`[data-feature="${selectedId}"]`)?.classList.remove('is-selected');
  const feature = features.find(item => item.id === id && item.category !== 'base');
  selectedId = feature?.id ?? null;
  selectionSize.hidden = !feature;
  if (!feature) {
    selectionTitle.textContent = '敷地全体';
    selectionCopy.textContent = '建物や運動施設を選ぶと、図に描いた内容を確認できます。';
    return;
  }
  svg.querySelector(`[data-feature="${feature.id}"]`).classList.add('is-selected');
  selectionTitle.textContent = feature.name;
  selectionCopy.textContent = feature.description ?? '航空写真から読み取った外形を表示しています。';
  const area = polygonArea(feature.polygon);
  const measuredArea = area < 100 ? Math.round(area) : Math.round(area / 10) * 10;
  selectionSize.textContent = `図上面積　約 ${measuredArea.toLocaleString('ja-JP')} m²`;
}

for (const toggle of document.querySelectorAll('[data-layer]')) {
  toggle.addEventListener('change', () => {
    const layer = toggle.dataset.layer;
    layers.get(layer).toggleAttribute('data-layer-hidden', !toggle.checked);
    for (const label of svg.querySelectorAll(`[data-label-layer="${layer}"]`)) {
      label.toggleAttribute('data-layer-hidden', !toggle.checked);
    }
    if (!toggle.checked && features.find(feature => feature.id === selectedId)?.category === layer) selectFeature(null);
  });
}

function scaleValue(scale) {
  return [0.5, 1, 2, 5, 10, 20, 50].reduce((best, candidate) => (
    Math.abs(candidate * scale - 80) < Math.abs(best * scale - 80) ? candidate : best
  ));
}

function updateView() {
  svg.setAttribute('viewBox', [view.x, view.y, view.width, view.height].join(' '));
  const scale = svg.getScreenCTM()?.a;
  if (!scale) return;
  const metres = scaleValue(scale);
  scaleLabel.textContent = `${metres} m（概算）`;
  scaleBar.style.width = `${metres * scale}px`;
}

function point(x, y) {
  return new DOMPoint(x, y).matrixTransform(svg.getScreenCTM().inverse());
}

function zoomAt(x, y, factor) {
  const anchor = point(x, y);
  const width = Math.max(22, Math.min(390, view.width * factor));
  const ratio = width / view.width;
  view.x = anchor.x + (view.x - anchor.x) * ratio;
  view.y = anchor.y + (view.y - anchor.y) * ratio;
  view.width = width;
  view.height *= ratio;
  updateView();
}

function zoomCenter(factor) {
  const bounds = svg.getBoundingClientRect();
  zoomAt(bounds.left + bounds.width / 2, bounds.top + bounds.height / 2, factor);
}

document.querySelector('#zoom-in').addEventListener('click', () => zoomCenter(0.72));
document.querySelector('#zoom-out').addEventListener('click', () => zoomCenter(1 / 0.72));
document.querySelector('#reset-view').addEventListener('click', () => {
  view = { ...home };
  updateView();
});
svg.addEventListener('wheel', event => {
  event.preventDefault();
  const pixelDelta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? 100 : 1);
  zoomAt(event.clientX, event.clientY, Math.exp(Math.max(-100, Math.min(100, pixelDelta)) * 0.005));
}, { passive: false });

const pointers = new Map();
let gestureMoved = false;
function position(event) {
  return { x: event.clientX, y: event.clientY };
}
function midpoint(a, b) {
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
}
function distance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}
function pan(from, to) {
  const a = point(from.x, from.y);
  const b = point(to.x, to.y);
  view.x += a.x - b.x;
  view.y += a.y - b.y;
  updateView();
}

svg.addEventListener('pointerdown', event => {
  if (event.button !== 0) return;
  if (pointers.size === 0) gestureMoved = false;
  else gestureMoved = true;
  pointers.set(event.pointerId, {
    ...position(event), start: position(event), feature: event.target.closest('[data-feature]')?.dataset.feature,
  });
  svg.setPointerCapture(event.pointerId);
});
svg.addEventListener('pointermove', event => {
  const previous = pointers.get(event.pointerId);
  if (!previous) return;
  const current = { ...previous, ...position(event) };
  if (pointers.size === 1 && !gestureMoved && distance(current, current.start) < 4) return;
  gestureMoved = true;
  svg.classList.add('is-dragging');
  pointers.set(event.pointerId, current);
  if (pointers.size === 1) {
    pan(previous, current);
  } else if (pointers.size === 2) {
    const other = [...pointers.entries()].find(([id]) => id !== event.pointerId)[1];
    const center = midpoint(previous, other);
    const nextCenter = midpoint(current, other);
    const before = distance(previous, other);
    const after = distance(current, other);
    if (before > 2 && after > 2) zoomAt(center.x, center.y, before / after);
    pan(center, nextCenter);
  }
});
svg.addEventListener('pointerup', event => {
  const previous = pointers.get(event.pointerId);
  if (previous && !gestureMoved && pointers.size === 1) selectFeature(previous.feature);
  releasePointer(event);
});
function releasePointer(event) {
  pointers.delete(event.pointerId);
  if (pointers.size === 0) svg.classList.remove('is-dragging');
}
svg.addEventListener('pointercancel', releasePointer);
svg.addEventListener('lostpointercapture', releasePointer);
svg.addEventListener('keydown', event => {
  const feature = event.target.closest('[data-feature]')?.dataset.feature;
  if (feature && ['Enter', ' '].includes(event.key)) {
    event.preventDefault();
    selectFeature(feature);
  } else if (event.key === 'Escape') {
    selectFeature(null);
  }
});
new ResizeObserver(updateView).observe(svg);
updateView();

function saveFile(filename, contents, mimeType) {
  const url = URL.createObjectURL(new Blob([contents], { type: mimeType }));
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  document.querySelector('#export-menu').open = false;
}

document.querySelector('#export-json').addEventListener('click', () => {
  const data = {
    title: '名古屋市立向陽高校 外構平面図',
    version: 1,
    source: '添付の航空写真の全景と拡大画像',
    coordinateSystem: {
      unit: 'm', axes: { x: '校舎の長辺に沿って東向き', y: '校舎の長辺に垂直に南向き' },
      origin: '全景画像の運動施設北西付近', orientation: '校舎の長辺で回転を補正したローカル座標',
    },
    measurement: { method: '全景の50 m目盛と拡大画像の重なりから概算', verticalDatum: null,
      note: '建物は航空写真で読み取れる屋根の輪郭。地表とのずれと高さは未計測。校舎名は図中での仮称。' },
    features: features.map(({ id, name, category, kind, polygon }) => ({
      id, name, category, kind: kind ?? category, polygon, approximate: true,
    })),
    treeCrowns: trees.map(({ x, y, r }) => ({ center: [x, y], radius: r })),
    linework: [...groundDetails, ...buildingDetails],
  };
  saveFile('koyo-campus-plan.json', `${JSON.stringify(data, null, 2)}\n`, 'application/json');
});

document.querySelector('#export-svg').addEventListener('click', () => {
  const copy = svg.cloneNode(true);
  copy.removeAttribute('id');
  copy.removeAttribute('class');
  copy.setAttribute('viewBox', [home.x, home.y, home.width, home.height].join(' '));
  copy.setAttribute('width', '1224');
  copy.setAttribute('height', '966');
  copy.querySelectorAll('[data-layer-hidden]').forEach(node => node.removeAttribute('data-layer-hidden'));
  copy.querySelectorAll('polygon.is-selected').forEach(node => node.classList.remove('is-selected'));
  copy.querySelectorAll('[tabindex]').forEach(node => node.removeAttribute('tabindex'));
  const styles = getComputedStyle(document.documentElement);
  copy.querySelectorAll('[fill],[stroke]').forEach(node => {
    for (const attr of ['fill', 'stroke']) {
      const property = node.getAttribute(attr)?.match(/^var\((--[a-z-]+)\)$/)?.[1];
      if (property) node.setAttribute(attr, styles.getPropertyValue(property).trim());
    }
  });
  copy.querySelectorAll('.feature-label-text').forEach(label => {
    for (const [name, value] of Object.entries({
      'font-size': '2.7', 'font-weight': '700', 'font-family': 'sans-serif',
      fill: '#263b36', stroke: '#f6f6ef', 'stroke-width': '0.8', 'paint-order': 'stroke',
      'stroke-linejoin': 'round',
    })) label.setAttribute(name, value);
  });
  const ruler = makeShape('g', { 'aria-label': '縮尺 20メートル（概算）' });
  ruler.append(makeShape('path', { d: 'M-18 -13v1.2H2V-13', fill: 'none', stroke: '#315048', strokeWidth: 0.22 }));
  const rulerText = makeShape('text', { x: -18, y: -14.3, fill: '#315048', 'font-size': 2, 'font-family': 'sans-serif' });
  rulerText.textContent = '20 m（概算）';
  ruler.append(rulerText);
  copy.append(ruler);
  saveFile('koyo-campus-plan.svg', new XMLSerializer().serializeToString(copy), 'image/svg+xml');
});
