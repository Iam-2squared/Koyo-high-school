// A visual study of the east gate based on IMG_9284–9288 in Archive.zip.
// Dimensions are in illustration units. Geometry represents exterior finishes.
const palette = {
  concrete: '#f0f0e7',
  blue: '#4a86ae',
  blueInset: '#426d8a',
  tile: '#c6a994',
  edging: '#deddd0',
  soil: '#9a8f77',
};
const meshFaces = [
  [4, 5, 6, 7], [1, 0, 3, 2], [7, 6, 2, 3],
  [0, 1, 5, 4], [5, 1, 2, 6], [0, 4, 7, 3],
];

function block(x, y, z, width, height, depth, color) {
  return {
    color,
    vertices: [
      [x, y, z], [x + width, y, z], [x + width, y + height, z], [x, y + height, z],
      [x, y, z + depth], [x + width, y, z + depth],
      [x + width, y + height, z + depth], [x, y + height, z + depth],
    ],
    faces: meshFaces,
  };
}

function squarePaving() {
  const meshes = [block(-5.6, -0.22, -2.05, 11.2, 0.22, 4.05, palette.edging)];
  for (let col = 0; col < 24; col += 1) {
    for (let row = 0; row < 8; row += 1) {
      const x = -5.53 + col * 0.462;
      const z = -1.98 + row * 0.49;
      const y = 0.008;
      const width = 0.447;
      const depth = 0.475;
      meshes.push({
        color: ((col * 11 + row * 7) % 13 === 0) ? '#cfb49e' : (row + col) % 4 === 0 ? '#c2a48e' : palette.tile,
        vertices: [[x, y, z + depth], [x + width, y, z + depth], [x + width, y, z], [x, y, z]],
        faces: [[0, 1, 2, 3]],
      });
    }
  }
  return meshes;
}

function shrub(x, z, width, height, depth, color, rotation = 0) {
  const steps = 7;
  const bottom = 0.3;
  const vertices = [];
  for (const [radius, y] of [[0.68, bottom], [1, bottom + height * 0.55], [0.51, bottom + height]]) {
    for (let i = 0; i < steps; i += 1) {
      const angle = rotation + i * Math.PI * 2 / steps;
      vertices.push([x + Math.cos(angle) * width * radius / 2, y, z + Math.sin(angle) * depth * radius / 2]);
    }
  }
  const faces = [Array.from({ length: steps }, (_, i) => steps * 3 - 1 - i)];
  for (let ring = 0; ring < 2; ring += 1) {
    for (let i = 0; i < steps; i += 1) {
      const a = ring * steps + i;
      const b = ring * steps + (i + 1) % steps;
      faces.push([a, a + steps, b + steps, b]);
    }
  }
  return { color, vertices, faces };
}

function blueFrame() {
  const left = -0.77;
  const width = 3.35;
  const height = 1.24;
  const base = 0.12;
  const z = 0.5;
  const rail = 0.075;
  const color = palette.blue;
  const pieces = [
    block(left, base, z, width, rail, rail, color),
    block(left, base + height - rail, z, width, rail, rail, color),
    block(left, base, z, rail, height, rail, color),
    block(left + width - rail, base, z, rail, height, rail, color),
  ];
  for (let i = 1; i < 14; i += 1) {
    pieces.push(block(left + i * width / 14, base + rail, z + 0.01, 0.041, height - 2 * rail, 0.055, color));
  }
  return pieces;
}

const architecturalMeshes = [
  // Low white garden border and the white mass framing the blue panel.
  block(2.54, 0, -0.91, 2.93, 0.22, 1.67, palette.concrete),
  block(2.72, 0.215, -0.77, 2.52, 0.035, 1.38, palette.soil),
  block(2.64, 0.25, -0.91, 2.8, 0.79, 0.30, palette.concrete),
  block(2.55, 0, 0.26, 0.39, 1.55, 0.53, palette.concrete),
  block(2.51, 1.51, 0.22, 0.47, 0.08, 0.61, '#fafaf0'),
  // Opposite plaster block with a flush blue color field recessed in its white surround.
  block(-5.43, 0, -0.60, 2.88, 0.97, 0.29, palette.concrete),
  block(-5.43, 0, -0.31, 2.26, 0.21, 1.05, palette.concrete),
  block(-5.28, 0.19, -0.28, 1.97, 0.036, 0.85, palette.soil),
  block(-2.99, 0, 0.13, 1.15, 1.57, 0.55, palette.concrete),
  block(-2.79, 0.14, 0.686, 0.75, 1.23, 0.04, palette.blueInset),
  block(-3.02, 1.53, 0.09, 1.20, 0.10, 0.63, '#f6f6ed'),
  shrub(-4.68, 0.04, 1.22, 0.68, 0.88, '#7d8959', 0.42),
  shrub(-3.84, 0.10, 0.96, 0.44, 0.72, '#8d9a67', 1.3),
  shrub(3.24, -0.14, 0.86, 0.50, 0.78, '#6f865b', 0.38),
  shrub(4.05, -0.22, 1.16, 0.88, 1.0, '#8e9b6a', 1.64),
  shrub(4.89, -0.23, 0.99, 0.55, 1.05, '#707e51', 0.2),
  ...blueFrame(),
];

export const eastGateModel = {
  kind: 'exterior-illustration',
  units: 'relative',
  axes: { x: 'lateral', y: 'up', z: 'depth' },
  approximate: true,
  paving: squarePaving(),
  meshes: architecturalMeshes,
};

const homeCamera = { yaw: -0.43, pitch: 0.46, zoom: 1 };
const light = [-0.32, 0.88, 0.35];
const svgNS = 'http://www.w3.org/2000/svg';
const clamp = (value, low, high) => Math.max(low, Math.min(high, value));
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

function normalFrom(points) {
  const [a, b, c] = points;
  const u = b.map((value, i) => value - a[i]);
  const v = c.map((value, i) => value - a[i]);
  const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
  const length = Math.hypot(...n);
  return n.map(value => value / length);
}

function shade(color, amount) {
  const channels = color.slice(1).match(/../g).map(channel => parseInt(channel, 16));
  return '#' + channels.map(channel => clamp(Math.round(channel * amount), 0, 255).toString(16).padStart(2, '0')).join('');
}

function bake(meshes) {
  return meshes.flatMap(({ color, vertices, faces }) => faces.map(indices => {
    const points = indices.map(index => vertices[index]);
    const normal = normalFrom(points);
    return { points, normal, fill: shade(color, 0.78 + (dot(normal, light) + 1) * 0.13) };
  }));
}

const plinthFaces = bake(eastGateModel.paving.slice(0, 1));
const tileFaces = bake(eastGateModel.paving.slice(1));
const structureFaces = bake(eastGateModel.meshes);

function projection({ yaw, pitch }) {
  const sine = Math.sin(yaw);
  const cosine = Math.cos(yaw);
  const rise = Math.sin(pitch);
  const run = Math.cos(pitch);
  const right = [cosine, 0, -sine];
  const up = [-sine * rise, run, -cosine * rise];
  const forward = [sine * run, rise, cosine * run];
  return {
    forward,
    point: point => [dot(right, point), -dot(up, point), dot(forward, point)],
  };
}

function projectFaces(faces, camera) {
  return faces.filter(face => dot(face.normal, camera.forward) > 0.001)
    .map(({ fill, points }) => {
      const projected = points.map(camera.point);
      return { fill, points: projected, depth: projected.reduce((sum, point) => sum + point[2], 0) / projected.length };
    })
    .sort((a, b) => a.depth - b.depth);
}

export function drawEastGateMarker(group) {
  const iconCamera = projection({ yaw: -0.55, pitch: 0.54 });
  const shapes = [
    ...projectFaces(plinthFaces, iconCamera),
    ...projectFaces(structureFaces, iconCamera),
  ];
  const halo = document.createElementNS(svgNS, 'circle');
  halo.setAttribute('r', '4.8');
  halo.setAttribute('cy', '-0.7');
  halo.setAttribute('fill', '#f9fbf0');
  halo.setAttribute('stroke', '#577982');
  halo.setAttribute('stroke-width', '0.25');
  group.append(halo);
  for (const { points, fill } of shapes) {
    const face = document.createElementNS(svgNS, 'polygon');
    face.setAttribute('points', points.map(([x, y]) => `${(x * 0.65).toFixed(2)},${(y * 0.65 - 0.5).toFixed(2)}`).join(' '));
    face.setAttribute('fill', fill);
    face.setAttribute('stroke', fill);
    face.setAttribute('stroke-width', '0.016');
    group.append(face);
  }
  const hit = document.createElementNS(svgNS, 'circle');
  hit.setAttribute('r', '7');
  hit.setAttribute('fill', 'transparent');
  group.append(hit);
}

export function mountEastGateViewer({ canvas, resetButton }) {
  const context = canvas.getContext('2d');
  const pointers = new Map();
  let view = { ...homeCamera };
  let frame = 0;

  function paint() {
    frame = 0;
    const bounds = canvas.getBoundingClientRect();
    if (!context || bounds.width === 0 || bounds.height === 0) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.round(bounds.width * dpr);
    const height = Math.round(bounds.height * dpr);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    const { width: cssWidth, height: cssHeight } = bounds;
    context.clearRect(0, 0, cssWidth, cssHeight);
    const originX = cssWidth * 0.5;
    const originY = cssHeight * 0.54;
    const scale = Math.min(cssWidth / 13.6, cssHeight / 7.3) * view.zoom;
    const camera = projection(view);

    const shadow = context.createRadialGradient(originX, originY + scale * 0.50, 0,
      originX, originY + scale * 0.50, scale * 5.7);
    shadow.addColorStop(0, 'rgba(50, 61, 48, 0.21)');
    shadow.addColorStop(1, 'rgba(50, 61, 48, 0)');
    context.save();
    context.translate(originX, originY + scale * 0.50);
    context.scale(1, 0.32);
    context.translate(-originX, -originY - scale * 0.50);
    context.fillStyle = shadow;
    context.fillRect(originX - scale * 6, originY - scale * 5.5, scale * 12, scale * 12);
    context.restore();

    const faces = [
      ...projectFaces(plinthFaces, camera), ...projectFaces(tileFaces, camera),
      ...projectFaces(structureFaces, camera),
    ];
    for (const { points, fill } of faces) {
      context.beginPath();
      for (const [index, [x, y]] of points.entries()) {
        if (index === 0) context.moveTo(originX + x * scale, originY + y * scale);
        else context.lineTo(originX + x * scale, originY + y * scale);
      }
      context.closePath();
      context.fillStyle = fill;
      context.fill();
    }
  }

  function render() {
    if (!frame) frame = requestAnimationFrame(paint);
  }

  function reset() {
    view = { ...homeCamera };
    render();
  }

  function zoom(factor) {
    view.zoom = clamp(view.zoom * factor, 0.7, 2.8);
    render();
  }

  function orbit(dx, dy) {
    view.yaw -= dx * 0.009;
    view.pitch = clamp(view.pitch + dy * 0.008, 0.11, 1.33);
    render();
  }

  resetButton.addEventListener('click', reset);
  canvas.addEventListener('wheel', event => {
    event.preventDefault();
    const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? 100 : 1);
    zoom(Math.exp(-clamp(delta, -200, 200) * 0.002));
  }, { passive: false });
  canvas.addEventListener('pointerdown', event => {
    if (event.button !== 0) return;
    canvas.setPointerCapture(event.pointerId);
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    canvas.classList.add('is-orbiting');
  });
  canvas.addEventListener('pointermove', event => {
    const previous = pointers.get(event.pointerId);
    if (!previous) return;
    const current = { x: event.clientX, y: event.clientY };
    pointers.set(event.pointerId, current);
    if (pointers.size === 1) orbit(current.x - previous.x, current.y - previous.y);
    else if (pointers.size === 2) {
      const other = [...pointers.entries()].find(([id]) => id !== event.pointerId)[1];
      const before = Math.hypot(previous.x - other.x, previous.y - other.y);
      const after = Math.hypot(current.x - other.x, current.y - other.y);
      if (before > 2 && after > 2) zoom(after / before);
    }
  });
  function release(event) {
    pointers.delete(event.pointerId);
    if (pointers.size === 0) canvas.classList.remove('is-orbiting');
  }
  canvas.addEventListener('pointerup', release);
  canvas.addEventListener('pointercancel', release);
  canvas.addEventListener('lostpointercapture', release);
  canvas.addEventListener('keydown', event => {
    const commands = {
      ArrowLeft: () => orbit(-18, 0), ArrowRight: () => orbit(18, 0),
      ArrowUp: () => orbit(0, 18), ArrowDown: () => orbit(0, -18),
      '+': () => zoom(1.1), '=': () => zoom(1.1), '-': () => zoom(1 / 1.1), Home: reset,
    };
    const command = commands[event.key];
    if (typeof command === 'function' && Object.hasOwn(commands, event.key)) {
      event.preventDefault();
      command();
    }
  });
  new ResizeObserver(render).observe(canvas);
  render();
  return { render, reset };
}
