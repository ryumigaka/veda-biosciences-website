// 3D illustrations of the plant's machines, modelled after the unit's own photographs.
// Only used by scripts/render-machines.mjs, so none of this ships in the site bundle.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const M = (color, roughness, metalness, extra) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
const steel = M('#e6eaec', 0.17, 1);
const brushed = M('#c9ced1', 0.36, 1);
const dark = M('#14181a', 0.5, 0.3);
const white = M('#e9e9e4', 0.45, 0);
const red = M('#c2261d', 0.3, 0.1);

function add(g, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z); m.rotation.set(rx, ry, rz);
  m.castShadow = m.receiveShadow = true;
  g.add(m);
  return m;
}
const box = (g, w, h, d, mat, x, y, z, r = 0.025) => add(g, new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.1, h / 2.1, d / 2.1)), mat, x, y, z);
const cyl = (g, r, h, mat, x, y, z, rx, ry, rz, r2 = r) => add(g, new THREE.CylinderGeometry(r, r2, h, 64), mat, x, y, z, rx, ry, rz);
const ring = (g, r, t, mat, y, x = 0, z = 0) => add(g, new THREE.TorusGeometry(r, t, 16, 96), mat, x, y, z, Math.PI / 2);
const lathe = (g, pts, mat, x = 0, y = 0, z = 0) => add(g, new THREE.LatheGeometry(pts.map(([a, b]) => new THREE.Vector2(a, b)), 96), mat, x, y, z);
const cable = (g, pts, r, mat) => add(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), 80, r, 10), mat);
function strut(g, a, b, w, mat = steel) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A);
  const m = add(g, new RoundedBoxGeometry(w, d.length(), w, 2, 0.02), mat);
  m.position.copy(A).addScaledVector(d, 0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
}
function caster(g, x, z, wheel = white) {
  box(g, 0.16, 0.04, 0.16, brushed, x, 0.25, z);
  box(g, 0.03, 0.16, 0.12, brushed, x - 0.07, 0.17, z); box(g, 0.03, 0.16, 0.12, brushed, x + 0.07, 0.17, z);
  cyl(g, 0.11, 0.09, wheel, x, 0.11, z, 0, 0, Math.PI / 2);
  cyl(g, 0.035, 0.18, brushed, x, 0.11, z, 0, 0, Math.PI / 2);
}
function drive(g, x, buttons) {
  box(g, 0.95, 1.55, 0.9, brushed, x, 1.05, 0);
  box(g, 0.75, 1.3, 0.03, steel, x, 1.02, 0.455);
  box(g, 1.0, 0.82, 0.86, steel, x, 2.24, 0, 0.1);
  [x - 0.45, x + 0.45].forEach((lx) => [-0.4, 0.4].forEach((z) => { box(g, 0.1, 0.34, 0.1, steel, lx, 0.44, z); caster(g, lx, z); }));
  if (buttons) {
    box(g, 0.74, 0.7, 0.16, brushed, x, 2.22, 0.5);
    [['#c2261d', -0.22, 0.2], ['#e6b800', 0, 0.2], ['#1d5fd0', 0.22, 0.2], ['#168a46', -0.24, -0.2], ['#c2261d', -0.08, -0.2], ['#e6b800', 0.08, -0.2]].forEach(([c, dx, dy]) => cyl(g, 0.052, 0.06, M(c, 0.25, 0.1, { emissive: c, emissiveIntensity: 0.35 }), x + dx, 2.22 + dy, 0.6, Math.PI / 2));
    cyl(g, 0.085, 0.1, red, x + 0.25, 2.02, 0.62, Math.PI / 2);
    box(g, 0.34, 0.14, 0.02, white, x, 2.23, 0.59);
  } else {
    box(g, 0.24, 0.3, 0.12, M('#8d9496', 0.5, 0.6), x - 0.2, 1.55, 0.52);
    cyl(g, 0.04, 0.08, dark, x - 0.2, 1.74, 0.54);
  }
}

export function ribbonBlender({ cutaway = false } = {}) {
  const g = new THREE.Group();
  const L = 2.6, R = 0.62, H = 0.52, Y = 1.92, cx = -0.55;
  const profile = (r, h) => { const s = new THREE.Shape(); s.moveTo(-r, h); s.lineTo(-r, 0); s.absarc(0, 0, r, Math.PI, Math.PI * 2, false); s.lineTo(r, h); return s; };
  // Trough: an open U with a wall thickness; the cutaway version turns the shell to glass.
  const wall = profile(R, H);
  wall.lineTo(R - 0.05, H); wall.lineTo(R - 0.05, 0); wall.absarc(0, 0, R - 0.05, 0, Math.PI, true); wall.lineTo(-R + 0.05, H); wall.closePath();
  const shell = cutaway ? new THREE.MeshPhysicalMaterial({ color: '#dfeee6', metalness: 0.5, roughness: 0.04, transparent: true, opacity: 0.2, depthWrite: false }) : steel;
  add(g, new THREE.ExtrudeGeometry(wall, { depth: L, bevelEnabled: false, curveSegments: 64 }), shell, cx - L / 2, Y, 0, 0, Math.PI / 2);
  [-L / 2, L / 2].forEach((dx) => add(g, new THREE.ExtrudeGeometry(profile(R, H), { depth: 0.06, bevelEnabled: false, curveSegments: 64 }), cutaway ? shell : brushed, cx + dx - 0.03, Y, 0, 0, Math.PI / 2));
  [-R, R].forEach((z) => box(g, L + 0.14, 0.07, 0.09, steel, cx, Y + H, z));
  if (!cutaway) box(g, L + 0.18, 0.09, R * 2 + 0.14, brushed, cx, Y + H + 0.07, 0);
  // Double helical ribbon agitator
  cyl(g, 0.07, L + 0.5, brushed, cx + 0.1, Y, 0, 0, 0, Math.PI / 2);
  [[R - 0.12, 1, 0.042], [R - 0.3, -1, 0.032]].forEach(([r, dir, t]) => [0, Math.PI].forEach((phase) => {
    const pts = Array.from({ length: 121 }, (_, i) => { const u = i / 120, a = dir * u * Math.PI * 4 + phase; return [cx - L / 2 + 0.12 + u * (L - 0.24), Y + Math.sin(a) * r, Math.cos(a) * r]; });
    cable(g, pts, t, steel);
    for (let i = 8; i < 121; i += 28) strut(g, [pts[i][0], Y, 0], pts[i], 0.035);
  }));
  // Frame, discharge valve and drive
  const legs = [cx - L / 2 - 0.12, cx + L / 2 + 0.12];
  legs.forEach((x, i) => [-0.62, 0.62].forEach((z) => { const out = i ? 0 : -0.14; strut(g, [x + out, 0.28, z], [x, Y - 0.34, z], 0.14); caster(g, x + out, z); }));
  [-0.66, 0.66].forEach((z) => box(g, L + 0.42, 0.14, 0.1, steel, cx, Y - 0.62, z));
  legs.forEach((x) => { box(g, 0.1, 0.1, 1.3, steel, x, Y - 0.34, 0); box(g, 0.08, 0.08, 1.24, steel, x, 0.55, 0); });
  box(g, L + 0.2, 0.09, 0.09, steel, cx, 0.55, -0.62);
  cyl(g, 0.19, 0.24, steel, cx, Y - R - 0.1, 0); ring(g, 0.22, 0.035, brushed, Y - R - 0.22, cx); lathe(g, [[0, -0.14], [0.11, -0.1], [0.17, 0]], steel, cx, Y - R - 0.24, 0);
  cyl(g, 0.018, 0.55, brushed, cx + 0.32, Y - R - 0.42, 0.14); add(g, new THREE.SphereGeometry(0.045, 20, 16), steel, cx + 0.32, Y - R - 0.7, 0.14);
  cyl(g, 0.17, 0.5, brushed, 0.98, Y, 0, 0, 0, Math.PI / 2);
  drive(g, 1.6, true);
  cable(g, [[1.66, 1.86, 0.6], [1.64, 1.5, 0.66], [1.4, 1.15, 0.56], [1.38, 1.3, 0.47]], 0.03, dark);
  cable(g, [[1.78, 1.86, 0.6], [1.86, 1.45, 0.68], [2.16, 0.95, 0.62], [2.3, 0.62, 0.2], [2.1, 0.5, -0.4]], 0.032, M('#8b9195', 0.6, 0.2));
  return g;
}

export function doubleCone() {
  const g = new THREE.Group();
  const Y = 2.0, x = -0.45;
  lathe(g, [[0, -1.18], [0.3, -1.18], [0.32, -1.08], [0.84, -0.26], [0.86, -0.22], [0.86, 0.22], [0.84, 0.26], [0.32, 1.08], [0.3, 1.18], [0, 1.18]], steel, x, Y, 0);
  [-0.24, 0.24].forEach((y) => ring(g, 0.862, 0.014, brushed, Y + y, x));
  [-1.14, 1.14].forEach((y) => { ring(g, 0.34, 0.035, brushed, Y + y, x); cyl(g, 0.34, 0.08, steel, x, Y + y * 1.06, 0); });
  [-1, 1].forEach((s) => { cyl(g, 0.11, 0.1, brushed, x + s * 0.36, Y - 1.2, 0); box(g, 0.3, 0.42, 0.36, brushed, x + s * 0.94, Y, 0); cyl(g, 0.13, 0.34, steel, x + s * 1.1, Y, 0, 0, 0, Math.PI / 2); });
  cyl(g, 0.22, 0.16, steel, x - 1.24, Y, 0, 0, 0, Math.PI / 2);
  [-0.55, 0.55].forEach((z) => { strut(g, [x - 1.55, 0.3, z], [x - 1.22, Y, z * 0.25], 0.13); caster(g, x - 1.55, z, red); box(g, 2.3, 0.09, 0.09, steel, x - 0.35, 0.48, z); });
  box(g, 0.09, 0.09, 1.1, steel, x - 1.5, 0.48, 0);
  [-0.3, 0.3].forEach((z) => strut(g, [x + 1.2, 0.4, z], [x + 1.22, Y + 0.2, z], 0.11));
  drive(g, 1.32, false);
  cable(g, [[1.12, 1.4, 0.6], [1.06, 0.9, 0.62], [1.14, 0.42, 0.72], [1.5, 0.05, 0.95], [1.95, 0.05, 0.7], [1.95, 0.5, 0.1]], 0.032, M('#9aa0a3', 0.6, 0.2));
  return g;
}

export function vibroSifter() {
  const g = new THREE.Group();
  cyl(g, 1.05, 0.1, brushed, 0, 0.36, 0); ring(g, 1.05, 0.03, steel, 0.41);
  [0, 2.1, 4.2].forEach((a) => caster(g, Math.sin(a + 0.6) * 0.82, Math.cos(a + 0.6) * 0.82, red));
  lathe(g, [[0.86, 0], [0.86, 0.72], [0.91, 0.74], [0.91, 1.1], [0.83, 1.12]], steel, 0, 0.41);
  const deck = (y, h) => { lathe(g, [[0.93, 0], [0.93, h]], steel, 0, y); ring(g, 0.95, 0.032, brushed, y); ring(g, 0.95, 0.032, brushed, y + h); };
  deck(1.58, 0.52); deck(2.16, 0.56);
  ring(g, 0.99, 0.022, dark, 1.55); ring(g, 0.96, 0.02, dark, 2.13);
  lathe(g, [[0.95, 0], [0.93, 0.06], [0.45, 0.12], [0, 0.12]], steel, 0, 2.72);
  lathe(g, [[0.38, 0], [0.38, 0.24], [0.42, 0.25], [0.42, 0.29], [0.34, 0.29], [0.34, 0.05]], steel, 0, 2.83);
  // Two discharge chutes
  box(g, 1.0, 0.3, 0.44, steel, -1.3, 1.84, 0.12, 0.05); cyl(g, 0.2, 0.52, steel, -1.84, 1.73, 0.12); ring(g, 0.205, 0.025, brushed, 1.47, -1.84, 0.12);
  box(g, 0.56, 0.3, 0.42, steel, 1.08, 2.38, -0.05, 0.05); cyl(g, 0.17, 0.3, steel, 1.42, 2.55, -0.05); ring(g, 0.175, 0.022, brushed, 2.7, 1.42, -0.05);
  cable(g, [[0.84, 1.2, 0.35], [1.14, 1.1, 0.45], [1.18, 0.6, 0.5], [1.0, 0.12, 0.7], [1.7, 0.06, 0.2]], 0.035, M('#9aa0a3', 0.6, 0.2));
  return g;
}

function gradient(stops, w = 1024, h = 1024) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  const s = g.createRadialGradient(w / 2, h * 0.46, 40, w / 2, h * 0.46, w * 0.7);
  stops.forEach(([o, col]) => s.addColorStop(o, col));
  g.fillStyle = s; g.fillRect(0, 0, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// A photo-studio environment: softboxes give the stainless steel its highlights.
function studioEnvironment(renderer) {
  const s = new THREE.Scene();
  s.background = new THREE.Color('#47584d');
  const panel = (w, h, color, k, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 1.5, 0); s.add(m); };
  panel(9, 5, '#ffffff', 3.2, 0, 9, 2);
  panel(2.4, 8, '#ffffff', 3.6, -8, 3, 3);
  panel(1.6, 8, '#ffffff', 2.4, 8, 3, 4);
  panel(3, 7, '#9fd63a', 2.2, 7, 3, -5);
  panel(3, 7, '#4fc3a1', 1.2, -7, 3, -6);
  panel(14, 3, '#e8f0ea', 0.9, 0, 3, 10);
  panel(16, 2, '#aab8ae', 1.4, 0, -1, 7);
  panel(5, 6, '#ffffff', 1.7, -3, 3, 9);
  return new THREE.PMREMGenerator(renderer).fromScene(s, 0.02).texture;
}

function renderer(canvas, w, h) {
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
  r.setSize(w, h, false);
  r.toneMapping = THREE.ACESFilmicToneMapping;
  r.shadowMap.enabled = true;
  r.shadowMap.type = THREE.PCFShadowMap;
  return r;
}

function light(scene, intensity, x, y, z) {
  const sun = new THREE.DirectionalLight('#ffffff', intensity);
  sun.position.set(x, y, z);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7 });
  sun.shadow.radius = 6;
  sun.shadow.bias = -0.0005;
  scene.add(sun);
}

export function renderStudio(canvas, machine, { turn = -0.42, w = 1440, h = 1080, fill = 0.84 } = {}) {
  const r = renderer(canvas, w, h);
  r.toneMappingExposure = 1.2;
  const scene = new THREE.Scene();
  scene.background = gradient([[0, '#2f5a3e'], [0.45, '#14291c'], [1, '#07100b']]);
  scene.environment = studioEnvironment(r);
  light(scene, 1.6, 3, 8, 5);
  machine.rotation.y = turn;
  const mirror = machine.clone(); mirror.scale.y = -1; scene.add(mirror, machine);
  const floor = new THREE.Mesh(new THREE.CircleGeometry(9, 96), M('#0c1a12', 0.6, 0.2, { transparent: true, opacity: 0.86, envMapIntensity: 0.25 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  const glow = new THREE.Mesh(new THREE.RingGeometry(2.62, 2.65, 128), new THREE.MeshBasicMaterial({ color: '#8fc63a', transparent: true, opacity: 0.75 }));
  glow.rotation.x = -Math.PI / 2; glow.position.y = 0.004; scene.add(glow);

  // Frame the machine: move the camera out until every corner of its bounds fits.
  const bounds = new THREE.Box3().setFromObject(machine);
  const centre = bounds.getCenter(new THREE.Vector3());
  const camera = new THREE.PerspectiveCamera(24, w / h, 0.1, 100);
  const corners = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => new THREE.Vector3(i & 1 ? bounds.max.x : bounds.min.x, i & 2 ? bounds.max.y : bounds.min.y, i & 4 ? bounds.max.z : bounds.min.z));
  const dir = new THREE.Vector3(0, 0.27, 1).normalize();
  for (let d = 5; d < 60; d += 0.15) {
    camera.position.copy(centre).addScaledVector(dir, d);
    camera.lookAt(centre); camera.updateMatrixWorld();
    if (corners.every((c) => { const p = c.clone().project(camera); return Math.abs(p.x) < fill && Math.abs(p.y) < fill; })) break;
  }
  r.render(scene, camera);
  return canvas.toDataURL('image/webp', 0.86);
}

export function renderRoom(canvas, { w = 1440, h = 1080 } = {}) {
  const r = renderer(canvas, w, h);
  r.toneMappingExposure = 0.92;
  const scene = new THREE.Scene();
  scene.environment = new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.62;
  light(scene, 1.1, 3, 9, 6);
  const wall = M('#dfe5e2', 0.9, 0), blue = M('#12319b', 0.28, 0.15);
  const plane = (pw, ph, mat, x, y, z, rx = 0, ry = 0) => { const m = add(scene, new THREE.PlaneGeometry(pw, ph), mat, x, y, z, rx, ry); m.castShadow = false; return m; };
  plane(16, 16, M('#1d4f86', 0.32, 0.1), 0, 0, 1, -Math.PI / 2);
  plane(16, 5, wall, 0, 2.5, -4.4);
  plane(16, 5, wall, -6.4, 2.5, 1, 0, Math.PI / 2);
  plane(16, 5, wall, 6.4, 2.5, 1, 0, -Math.PI / 2);
  plane(16, 16, M('#cfd5d2', 0.9, 0), 0, 4.6, 1, Math.PI / 2);
  box(scene, 1.9, 3.5, 0.1, blue, 0.4, 1.75, -4.35);
  [-0.02, 0.82].forEach((x) => cyl(scene, 0.03, 0.35, steel, x, 1.7, -4.26));
  const lamp = new THREE.MeshBasicMaterial({ color: '#ffffff' });
  [-3, 0.4, 3.6].forEach((x) => [-2.6, 0.6].forEach((z) => box(scene, 1.7, 0.05, 0.22, lamp, x, 4.57, z)));
  // Hazard tape around the machine bays
  const c = document.createElement('canvas'); c.width = 64; c.height = 16;
  const k = c.getContext('2d'); k.fillStyle = '#f2c200'; k.fillRect(0, 0, 64, 16); k.fillStyle = '#111';
  for (let x = -16; x < 64; x += 32) { k.beginPath(); k.moveTo(x, 16); k.lineTo(x + 16, 0); k.lineTo(x + 32, 0); k.lineTo(x + 16, 16); k.fill(); }
  const tape = (len, x, z, ry) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.repeat.set(len * 2.4, 1); const m = add(scene, new THREE.PlaneGeometry(len, 0.12), M('#ffffff', 0.6, 0, { map: t }), x, 0.006, z, -Math.PI / 2, 0, ry); m.castShadow = false; };
  tape(4.4, -3.1, -1.5, 0); tape(3.9, 3.4, -1.4, 0); tape(2.4, -0.9, -2.7, Math.PI / 2); tape(2.4, 1.45, -2.6, Math.PI / 2);
  const ribbon = ribbonBlender(); ribbon.position.set(-3.3, 0, -2.9); ribbon.rotation.y = 0.12; scene.add(ribbon);
  const cone = doubleCone(); cone.position.set(3.3, 0, -2.7); cone.rotation.y = -0.3; scene.add(cone);
  const table = (x, z, ry) => {
    const t = new THREE.Group();
    box(t, 2.7, 0.09, 1.15, steel, 0, 1.02, 0);
    [-1.22, 1.22].forEach((a) => [-0.46, 0.46].forEach((b) => box(t, 0.08, 1, 0.08, steel, a, 0.5, b)));
    box(t, 2.44, 0.06, 0.06, steel, 0, 0.28, -0.46); box(t, 2.44, 0.06, 0.06, steel, 0, 0.28, 0.46);
    t.position.set(x, 0, z); t.rotation.y = ry; scene.add(t);
  };
  table(-1.2, 1.1, 0.5); table(1.6, 2.3, 0.5);
  const camera = new THREE.PerspectiveCamera(46, w / h, 0.1, 60);
  camera.position.set(1.3, 3.0, 7.4);
  camera.lookAt(-0.2, 1.15, -1.8);
  r.render(scene, camera);
  return canvas.toDataURL('image/webp', 0.86);
}
