// Original 3D models of supplement packaging, used by the hero, the design studio
// and scripts/render-products.mjs (which produces the catalogue images).
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export { KINDS } from '../kinds.js';

const rand = (seed) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

function wrap(ctx, text, max) {
  const lines = [''];
  for (const word of text.split(' ')) {
    const next = lines.at(-1) ? `${lines.at(-1)} ${word}` : word;
    if (ctx.measureText(next).width > max && lines.at(-1)) lines.push(word);
    else lines[lines.length - 1] = next;
  }
  return lines;
}

// The canvas centre is the front of the pack.
function labelTexture({ brand, name, sub, size, color }, radius, height) {
  const H = 512;
  const W = Math.round((H * 2 * Math.PI * radius) / height);
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d');
  const front = Math.min(W * 0.27, H * 1.05);
  const x = W / 2;
  g.fillStyle = '#fdfdfb'; g.fillRect(0, 0, W, H);
  g.fillStyle = color; g.fillRect(0, 0, W, H * 0.24); g.fillRect(0, H * 0.84, W, H * 0.16);
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = '#fff';
  let fs = 58;
  const b = (brand || 'YOUR BRAND').toUpperCase();
  do { g.font = `800 ${fs}px "Plus Jakarta Sans Variable", sans-serif`; fs -= 2; } while (g.measureText(b).width > front && fs > 16);
  g.fillText(b, x, H * 0.125);
  g.fillStyle = '#12211a';
  let size2 = 62, lines;
  do {
    g.font = `800 ${size2}px "Plus Jakarta Sans Variable", sans-serif`;
    lines = wrap(g, name.replace(/\s*\(.*?\)/g, '').toUpperCase(), front);
    size2 -= 3;
  } while ((lines.length > 3 || lines.some((l) => g.measureText(l).width > front)) && size2 > 22);
  const lh = size2 * 1.22;
  lines.forEach((l, i) => g.fillText(l, x, H * 0.49 + (i - (lines.length - 1) / 2) * lh));
  g.fillStyle = color;
  g.font = '600 30px "Inter Variable", sans-serif';
  if (sub) g.fillText(sub, x, H * 0.76, front);
  g.fillStyle = '#fff';
  g.fillText(size || '', x, H * 0.92, front);
  // Back panel
  g.fillStyle = '#9aa79d';
  for (let i = 0; i < 9; i++) g.fillRect(W * 0.04, H * 0.32 + i * 26, W * 0.14 * (i % 3 === 2 ? 0.7 : 1), 8);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

const std = (color, extra) => new THREE.MeshStandardMaterial({ color, roughness: 0.42, ...extra });
const clear = (color, opacity) => new THREE.MeshPhysicalMaterial({ color, transparent: true, opacity, roughness: 0.08, clearcoat: 1, depthWrite: false, side: THREE.DoubleSide });

function mesh(group, geometry, material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geometry, material);
  m.position.set(x, y, z);
  group.add(m);
  return m;
}

// Bottle/jar outline revolved around the vertical axis.
const lathe = (points) => new THREE.LatheGeometry(points.map(([x, y]) => new THREE.Vector2(x, y)), 72);

function label(group, d, radius, height, y) {
  mesh(group, new THREE.CylinderGeometry(radius, radius, height, 96, 1, true, -Math.PI, Math.PI * 2), std('#ffffff', { map: labelTexture(d, radius, height), roughness: 0.55 }), 0, y, 0);
}

function cap(group, radius, height, y, color) {
  mesh(group, lathe([[0, 0], [radius * 0.98, 0], [radius, 0.04], [radius, height - 0.05], [radius - 0.05, height], [0, height]]), std(color, { roughness: 0.35 }), 0, y, 0);
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    mesh(group, new THREE.BoxGeometry(0.025, height * 0.66, 0.025), std(color), Math.sin(a) * radius, y + height * 0.45, Math.cos(a) * radius).rotation.y = a;
  }
}

const capsuleGeo = new THREE.CapsuleGeometry(0.085, 0.2, 6, 14);
function looseCapsule(group, x, z, turn, a, b) {
  const g = new THREE.Group();
  const top = mesh(g, capsuleGeo, std(a, { roughness: 0.25 }));
  top.scale.set(1, 1, 1);
  mesh(g, new THREE.CylinderGeometry(0.087, 0.087, 0.14, 14), std(b, { roughness: 0.25 }), 0, -0.05, 0);
  mesh(g, new THREE.SphereGeometry(0.087, 14, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), std(b, { roughness: 0.25 }), 0, -0.11, 0);
  g.position.set(x, 0.09, z);
  g.rotation.set(Math.PI / 2, 0, turn);
  group.add(g);
}

const builders = {
  tub(g, d) {
    mesh(g, lathe([[0, 0], [0.92, 0], [1, 0.1], [1, 2.0], [0.93, 2.14], [0.82, 2.2], [0, 2.2]]), std(d.color, { roughness: 0.3 }));
    label(g, d, 1.012, 1.5, 1.04);
    cap(g, 0.86, 0.34, 2.19, '#14201a');
    mesh(g, new THREE.SphereGeometry(0.5, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), std('#d9c39a', { roughness: 0.95 }), 1.45, 0, 0.55).scale.y = 0.34;
  },
  bottle(g, d) {
    const profile = [[0, 0], [0.55, 0], [0.62, 0.12], [0.62, 1.95], [0.55, 2.2], [0.3, 2.55], [0.26, 2.62], [0.26, 2.82], [0, 2.82]];
    mesh(g, lathe(profile.map(([x, y]) => [x * 0.95, y * 0.97 + 0.02])), std(d.liquid || '#b9d77a', { roughness: 0.15, transparent: true, opacity: 0.85 }));
    mesh(g, lathe(profile), clear('#ffffff', 0.22));
    label(g, d, 0.632, 1.15, 1.12);
    cap(g, 0.29, 0.26, 2.78, d.color);
  },
  capsules(g, d) {
    mesh(g, lathe([[0, 0], [0.66, 0], [0.74, 0.1], [0.74, 1.62], [0.68, 1.76], [0.48, 1.86], [0.48, 1.98], [0, 1.98]]), std('#f4f5f1', { roughness: 0.3 }));
    label(g, d, 0.752, 1.3, 0.85);
    cap(g, 0.55, 0.34, 1.93, d.color);
    [[0.95, 0.7, 0.4], [1.2, 0.3, 1.9], [-1.0, 0.75, -0.7], [0.55, 1.05, 1.2], [-0.62, 1.05, 2.4]].forEach(([x, z, t]) => looseCapsule(g, x, z, t, d.color, '#f4f5f1'));
  },
  gummies(g, d) {
    const r = rand(7);
    const colors = { '#': 0 };
    const gum = std(d.liquid || '#b8324f', { roughness: 0.22 });
    const geo = new THREE.SphereGeometry(0.17, 20, 14);
    for (let i = 0; i < 150 + colors['#']; i++) {
      const a = r() * Math.PI * 2, q = Math.sqrt(r()) * 0.66;
      const m = mesh(g, geo, gum, Math.sin(a) * q, 0.18 + r() * 1.3, Math.cos(a) * q);
      m.scale.set(1, 0.8, 1); m.rotation.set(r(), r(), r());
    }
    mesh(g, lathe([[0, 0.02], [0.82, 0.02], [0.9, 0.12], [0.9, 1.6], [0.82, 1.74], [0.72, 1.8], [0.72, 1.92]]), clear('#ffffff', 0.2));
    label(g, d, 0.912, 0.95, 0.72);
    cap(g, 0.77, 0.3, 1.88, d.color);
    [[1.15, 0.6], [1.38, 0.2], [-1.2, 0.55]].forEach(([x, z]) => { mesh(g, geo, gum, x, 0.13, z).scale.set(1, 0.8, 1); });
  },
  tube(g, d) {
    mesh(g, lathe([[0, 0], [0.4, 0], [0.43, 0.05], [0.43, 2.5], [0, 2.5]]), std('#f4f5f1', { roughness: 0.3 }));
    label(g, d, 0.438, 2.3, 1.22);
    cap(g, 0.45, 0.3, 2.47, d.color);
    const tab = std(d.liquid || '#f4a63b', { roughness: 0.8 });
    mesh(g, new THREE.CylinderGeometry(0.33, 0.33, 0.13, 40), tab, 0.95, 0.07, 0.35);
    mesh(g, new THREE.CylinderGeometry(0.33, 0.33, 0.13, 40), tab, 0.88, 0.22, 0.28).rotation.z = 0.14;
  },
  softgels(g, d) {
    const r = rand(11);
    const gel = std('#f0b429', { roughness: 0.08, metalness: 0.15 });
    const geo = new THREE.SphereGeometry(0.13, 24, 16);
    const place = (x, y, z, t) => { const m = mesh(g, geo, gel, x, y, z); m.scale.set(1.7, 1, 1); m.rotation.y = t; return m; };
    for (let i = 0; i < 110; i++) { const a = r() * Math.PI * 2, q = Math.sqrt(r()) * 0.48; place(Math.sin(a) * q, 0.15 + r() * 1.35, Math.cos(a) * q, r() * 3); }
    mesh(g, lathe([[0, 0.02], [0.68, 0.02], [0.75, 0.12], [0.75, 1.6], [0.68, 1.75], [0.48, 1.86], [0.48, 1.98]]), clear('#8a5a1c', 0.38));
    label(g, d, 0.762, 1.05, 0.8);
    cap(g, 0.54, 0.32, 1.94, d.color);
    [[1.05, 0.55, 0.3], [1.28, 0.1, 1.4], [0.8, 1.0, 2.2], [-1.1, 0.6, -0.5]].forEach(([x, z, t]) => place(x, 0.13, z, t));
  },
};

function shadowTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d');
  const s = g.createRadialGradient(64, 64, 4, 64, 64, 64);
  s.addColorStop(0, 'rgba(0,0,0,.38)'); s.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = s; g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

function dispose(object) {
  object.traverse((o) => { o.geometry !== capsuleGeo && o.geometry?.dispose(); o.material?.map?.dispose(); o.material?.dispose(); });
}

export function createStage(canvas, { preserve = false } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: preserve });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.75;
  const sun = new THREE.DirectionalLight('#ffffff', 1.3);
  sun.position.set(3, 5, 4);
  scene.add(sun);
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
  camera.position.set(0, 2.5, 9.2);
  camera.lookAt(0, 1.35, 0);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 3), new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = -0.01;
  scene.add(shadow);
  let pack = new THREE.Group();
  scene.add(pack);

  return {
    set(design) {
      const turn = pack.rotation.y;
      scene.remove(pack); dispose(pack);
      pack = new THREE.Group();
      builders[design.kind](pack, design);
      pack.rotation.y = turn;
      scene.add(pack);
    },
    render(turn = pack.rotation.y) { pack.rotation.y = turn; renderer.render(scene, camera); },
    resize(w, h, ratio = Math.min(window.devicePixelRatio, 2)) {
      renderer.setPixelRatio(ratio);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    },
    // Free the graphics context as well: browsers only allow a handful at once.
    destroy() {
      dispose(pack); dispose(shadow);
      scene.environment.dispose(); pmrem.dispose();
      renderer.dispose(); renderer.forceContextLoss();
    },
  };
}
