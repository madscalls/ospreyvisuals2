/*
  The 3D products. Each builder returns a THREE.Group sized in metres, standing on the ground (y = 0),
  front of a vehicle pointing +x, centred on x and z.

  Every mesh carries userData:
    wrap  = true  → graphics are projected onto it (body panels, sign faces)
    paint = true  → takes the customer's paint colour (vehicle body)
  Glass, tyres, lights and trim have neither, so graphics never land on them.

  loadGlbModel() does the same for a real model file: it scales it, stands it on the ground and
  guesses which parts are glass/wheels/paint from their names (see docs/mockup-studio.md).
*/
import * as THREE from 'three';

const std = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0, ...extra });

function mesh(geometry, material, { wrap = false, paint = false, shadow = true } = {}) {
  const m = new THREE.Mesh(geometry, material);
  m.userData.wrap = wrap;
  m.userData.paint = paint;
  m.castShadow = shadow;
  m.receiveShadow = shadow;
  if (!shadow) {
    // Glass, lights and trim laid on the body: drawn after the projected graphics so they stay on top
    m.renderOrder = 3;
    material.transparent = true;
  }
  return m;
}

/* ───────────────────────── shared vehicle parts ───────────────────────── */

const MATS = () => ({
  glass: std('#141a21', { roughness: 0.08, metalness: 0.3, envMapIntensity: 1.4 }),
  tyre: std('#1a1a1a', { roughness: 0.9 }),
  rim: std('#b9bec4', { roughness: 0.3, metalness: 0.85 }),
  trim: std('#2a2c2f', { roughness: 0.7 }),
  chrome: std('#d4d7db', { roughness: 0.2, metalness: 0.9 }),
  head: std('#f4f6f8', { roughness: 0.1, metalness: 0.2, emissive: '#3a3d40' }),
  tail: std('#a3121a', { roughness: 0.25, emissive: '#2a0003' }),
  amber: std('#e08a12', { roughness: 0.3 }),
});

function wheel(r, width, mats) {
  const g = new THREE.Group();
  const tyre = mesh(new THREE.CylinderGeometry(r, r, width, 40, 1), mats.tyre);
  tyre.rotation.x = Math.PI / 2;
  // Sidewall bulge: a torus hides the hard cylinder edge
  const wall = mesh(new THREE.TorusGeometry(r - width * 0.18, width * 0.2, 12, 40), mats.tyre);
  const wall2 = wall.clone();
  wall.position.z = width / 2 - width * 0.12;
  wall2.position.z = -(width / 2 - width * 0.12);
  const rim = mesh(new THREE.CylinderGeometry(r * 0.62, r * 0.62, width * 1.02, 32), mats.rim);
  rim.rotation.x = Math.PI / 2;
  const hub = mesh(new THREE.CylinderGeometry(r * 0.2, r * 0.2, width * 1.08, 16), mats.trim);
  hub.rotation.x = Math.PI / 2;
  g.add(tyre, wall, wall2, rim, hub);
  // Spokes
  for (let i = 0; i < 6; i++) {
    const s = mesh(new THREE.BoxGeometry(r * 0.1, r * 0.95, width * 1.05), mats.rim);
    s.rotation.z = (i / 6) * Math.PI;
    g.add(s);
  }
  return g;
}

function addWheels(group, { axles, r, width, halfW, mats }) {
  for (const x of axles) {
    for (const side of [-1, 1]) {
      const w = wheel(r, width, mats);
      w.position.set(x, r, side * (halfW - width / 2 + 0.03));
      group.add(w);
    }
  }
}

/** A flat polygon (window, light) laid on one side of the vehicle. pts are [x, y] in side view. */
function sidePanel(pts, z, material, flip) {
  const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
  const geo = new THREE.ShapeGeometry(s);
  if (flip) {
    // Facing -z (driver side): mirror so the face points outwards
    geo.scale(1, 1, -1);
    geo.index && geo.setIndex([...geo.index.array].reverse());
  }
  const m = mesh(geo, material, { shadow: false });
  m.position.z = z;
  return m;
}

/** A quad between two side-view points, spanning z from -halfW to +halfW, pushed out along its normal. */
function slopedPanel([x1, y1], [x2, y2], halfW, material, out = 0.006) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  const geo = new THREE.PlaneGeometry(len, halfW * 2);
  const m = mesh(geo, material, { shadow: false });
  const angle = Math.atan2(y2 - y1, x2 - x1);
  // Plane lies in XY; rotate it to lie along the slope, facing outward (up/forward)
  m.rotation.order = 'YXZ';
  m.rotation.set(-Math.PI / 2, 0, 0);
  const holder = new THREE.Group();
  holder.add(m);
  holder.rotation.z = angle;
  const nx = -Math.sin(angle);
  const ny = Math.cos(angle);
  holder.position.set((x1 + x2) / 2 + nx * out, (y1 + y2) / 2 + ny * out, 0);
  return holder;
}

function extrudeBody(shape, width, material) {
  const bevel = 0.045;
  const depth = width - bevel * 2;
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelOffset: -bevel, // keep the outline where it's drawn (the bevel would otherwise grow it)
    bevelSegments: 4,
    curveSegments: 18,
  });
  geo.translate(0, 0, -depth / 2);
  geo.computeVertexNormals();
  return mesh(geo, material, { wrap: true, paint: true });
}

/* ───────────────────────── Transit-style high-roof van ───────────────────────── */

export function buildVan() {
  const mats = MATS();
  const body = std('#f2f2f0', { roughness: 0.35, metalness: 0.1 });
  const L = 5.98;
  const W = 2.06;
  const rTyre = 0.36;
  const rear = 1.28;
  const front = 5.03;
  const arch = 0.47;
  const g = new THREE.Group();

  const s = new THREE.Shape();
  s.moveTo(0.04, 0.4);
  s.lineTo(0, 0.48);
  s.lineTo(0, 2.6);
  s.quadraticCurveTo(0, 2.76, 0.16, 2.77);
  s.lineTo(4.0, 2.77);
  s.quadraticCurveTo(4.42, 2.76, 4.6, 2.32);
  s.lineTo(4.66, 2.08); // windshield top
  s.lineTo(5.36, 1.4); // windshield bottom
  s.quadraticCurveTo(5.62, 1.3, 5.86, 1.2); // hood
  s.quadraticCurveTo(5.98, 1.14, 5.98, 0.98);
  s.lineTo(5.98, 0.5);
  s.lineTo(5.9, 0.4);
  s.lineTo(front + arch, 0.4);
  s.absarc(front, rTyre, arch, 0.08, Math.PI - 0.08, false);
  s.lineTo(rear + arch, 0.4);
  s.absarc(rear, rTyre, arch, 0.08, Math.PI - 0.08, false);
  s.lineTo(0.04, 0.4);
  const shell = extrudeBody(s, W, body);
  g.add(shell);

  const zOut = W / 2 + 0.004;
  // Side glass: driver/passenger door window and the small quarter glass ahead of it
  for (const [z, flip] of [
    [zOut, false],
    [-zOut, true],
  ]) {
    g.add(sidePanel([[4.05, 1.5], [5.22, 1.5], [4.62, 2.06], [4.05, 2.06]], z, mats.glass, flip));
    g.add(sidePanel([[5.55, 1.18], [5.8, 1.12], [5.82, 1.2], [5.6, 1.27]], z, mats.head, flip)); // headlight edge
    g.add(sidePanel([[0.02, 0.9], [0.08, 0.9], [0.08, 1.7], [0.02, 1.7]], z, mats.tail, flip)); // tail light edge
    // Door handle and the side indicator
    g.add(sidePanel([[4.18, 1.38], [4.36, 1.38], [4.36, 1.42], [4.18, 1.42]], z + (flip ? -0.002 : 0.002), mats.trim, flip));
    g.add(sidePanel([[5.3, 0.98], [5.4, 0.98], [5.4, 1.02], [5.3, 1.02]], z, mats.amber, flip));
  }
  // Windshield
  g.add(slopedPanel([4.66, 2.08], [5.36, 1.4], W / 2 - 0.1, mats.glass));

  // Back: two rear-door windows, tail lights, bumper, door seam
  const back = new THREE.Group();
  const bw = (z0, z1, y0, y1, m, x = -0.006) => {
    const p = mesh(new THREE.PlaneGeometry(z1 - z0, y1 - y0), m, { shadow: false });
    p.rotation.y = -Math.PI / 2;
    p.position.set(x, (y0 + y1) / 2, (z0 + z1) / 2);
    return p;
  };
  back.add(bw(-0.88, -0.06, 1.7, 2.45, mats.glass), bw(0.06, 0.88, 1.7, 2.45, mats.glass));
  back.add(bw(-1.0, -0.9, 0.9, 1.75, mats.tail), bw(0.9, 1.0, 0.9, 1.75, mats.tail));
  back.add(bw(-0.006, 0.006, 0.5, 2.6, mats.trim, -0.007));
  g.add(back);

  // Front: grille, headlights, bumper
  const fp = (z0, z1, y0, y1, m, x = L + 0.006) => {
    const p = mesh(new THREE.PlaneGeometry(z1 - z0, y1 - y0), m, { shadow: false });
    p.rotation.y = Math.PI / 2;
    p.position.set(x, (y0 + y1) / 2, (z0 + z1) / 2);
    return p;
  };
  g.add(fp(-0.55, 0.55, 0.72, 1.02, mats.trim));
  g.add(fp(-0.96, -0.62, 0.86, 1.06, mats.head), fp(0.62, 0.96, 0.86, 1.06, mats.head));

  // Bumpers and side step (dark plastic, no graphics)
  const box = (sx, sy, sz, x, y, z, m) => {
    const b = mesh(new THREE.BoxGeometry(sx, sy, sz), m);
    b.position.set(x, y, z);
    return b;
  };
  g.add(box(0.16, 0.24, W + 0.04, L + 0.02, 0.55, 0, mats.trim));
  g.add(box(0.16, 0.22, W + 0.04, -0.02, 0.52, 0, mats.trim));
  // Mirrors
  for (const side of [-1, 1]) {
    g.add(box(0.08, 0.32, 0.22, 4.7, 1.72, side * (W / 2 + 0.13), mats.trim));
  }

  addWheels(g, { axles: [rear, front], r: rTyre, width: 0.24, halfW: W / 2, mats });
  g.position.x = -L / 2;
  const wrapper = new THREE.Group();
  wrapper.add(g);
  return wrapper;
}

/* ───────────────────────── Crew-cab pickup ───────────────────────── */

export function buildPickup() {
  const mats = MATS();
  const body = std('#1d2733', { roughness: 0.3, metalness: 0.25 });
  const L = 5.89;
  const W = 2.03;
  const rTyre = 0.42;
  const rear = 1.22;
  const front = 4.86;
  const arch = 0.52;
  const bedFloor = 0.96;
  const bedTop = 1.42;
  const cabX = 1.92;
  const g = new THREE.Group();

  const s = new THREE.Shape();
  s.moveTo(0.04, 0.52);
  s.lineTo(0, 0.6);
  s.lineTo(0, bedFloor);
  s.lineTo(cabX, bedFloor);
  s.lineTo(cabX, 1.86);
  s.quadraticCurveTo(cabX, 1.96, cabX + 0.12, 1.96);
  s.lineTo(3.5, 1.96);
  s.quadraticCurveTo(3.62, 1.95, 3.68, 1.9); // windshield top
  s.lineTo(4.32, 1.43); // windshield bottom
  s.quadraticCurveTo(5.0, 1.38, 5.62, 1.33); // hood
  s.quadraticCurveTo(5.89, 1.3, 5.89, 1.1);
  s.lineTo(5.89, 0.62);
  s.lineTo(5.8, 0.52);
  s.lineTo(front + arch, 0.52);
  s.absarc(front, rTyre, arch, 0.18, Math.PI - 0.18, false);
  s.lineTo(rear + arch, 0.52);
  s.absarc(rear, rTyre, arch, 0.18, Math.PI - 0.18, false);
  s.lineTo(0.04, 0.52);
  g.add(extrudeBody(s, W, body));

  // Bed sides and tailgate (graphics go on these too)
  const box = (sx, sy, sz, x, y, z, m, opts) => {
    const b = mesh(new THREE.BoxGeometry(sx, sy, sz), m, opts);
    b.position.set(x, y, z);
    return b;
  };
  const wallT = 0.07;
  for (const side of [-1, 1]) {
    g.add(box(cabX, bedTop - bedFloor, wallT, cabX / 2, (bedFloor + bedTop) / 2, side * (W / 2 - wallT / 2), body, { wrap: true, paint: true }));
    g.add(box(cabX, 0.03, wallT + 0.02, cabX / 2, bedTop + 0.015, side * (W / 2 - wallT / 2), mats.trim)); // bed rail cap
  }
  g.add(box(wallT, bedTop - bedFloor, W, wallT / 2 - 0.03, (bedFloor + bedTop) / 2, 0, body, { wrap: true, paint: true }));
  // Bed floor liner
  g.add(box(cabX, 0.02, W - 0.1, cabX / 2, bedFloor + 0.01, 0, mats.trim));

  const zOut = W / 2 + 0.004;
  for (const [z, flip] of [
    [zOut, false],
    [-zOut, true],
  ]) {
    g.add(sidePanel([[2.08, 1.48], [2.86, 1.48], [2.86, 1.86], [2.16, 1.86]], z, mats.glass, flip)); // rear door glass
    g.add(sidePanel([[2.94, 1.48], [4.12, 1.48], [3.6, 1.86], [2.94, 1.86]], z, mats.glass, flip)); // front door glass
    g.add(sidePanel([[5.6, 1.14], [5.86, 1.1], [5.86, 1.22], [5.62, 1.26]], z, mats.head, flip));
    g.add(sidePanel([[0.0, 0.98], [0.07, 0.98], [0.07, 1.38], [0.0, 1.38]], z, mats.tail, flip));
    g.add(sidePanel([[2.62, 1.34], [2.78, 1.34], [2.78, 1.38], [2.62, 1.38]], z, mats.chrome, flip));
    g.add(sidePanel([[3.62, 1.34], [3.78, 1.34], [3.78, 1.38], [3.62, 1.38]], z, mats.chrome, flip));
  }
  g.add(slopedPanel([3.68, 1.9], [4.32, 1.43], W / 2 - 0.1, mats.glass));

  // Cab back window (seen over the bed) and tail lights
  const bw = (z0, z1, y0, y1, m, x) => {
    const p = mesh(new THREE.PlaneGeometry(z1 - z0, y1 - y0), m, { shadow: false });
    p.rotation.y = -Math.PI / 2;
    p.position.set(x, (y0 + y1) / 2, (z0 + z1) / 2);
    return p;
  };
  g.add(bw(-0.75, 0.75, 1.5, 1.84, mats.glass, cabX - 0.006));
  g.add(bw(-1.06, -0.9, 0.98, 1.38, mats.tail, -0.05), bw(0.9, 1.06, 0.98, 1.38, mats.tail, -0.05));

  const fp = (z0, z1, y0, y1, m) => {
    const p = mesh(new THREE.PlaneGeometry(z1 - z0, y1 - y0), m, { shadow: false });
    p.rotation.y = Math.PI / 2;
    p.position.set(L + 0.006, (y0 + y1) / 2, (z0 + z1) / 2);
    return p;
  };
  g.add(fp(-0.62, 0.62, 0.78, 1.22, mats.chrome));
  g.add(fp(-0.55, 0.55, 0.83, 1.17, mats.trim));
  g.add(fp(-0.98, -0.66, 1.0, 1.2, mats.head), fp(0.66, 0.98, 1.0, 1.2, mats.head));

  g.add(box(0.18, 0.24, W + 0.06, L + 0.02, 0.66, 0, mats.chrome));
  g.add(box(0.14, 0.2, W + 0.06, -0.07, 0.66, 0, mats.chrome));
  // Running boards
  for (const side of [-1, 1]) {
    g.add(box(1.9, 0.05, 0.16, 3.0, 0.48, side * (W / 2 + 0.06), mats.trim));
    g.add(box(0.08, 0.26, 0.24, 3.72, 1.62, side * (W / 2 + 0.14), mats.trim));
  }

  addWheels(g, { axles: [rear, front], r: rTyre, width: 0.28, halfW: W / 2, mats });
  g.position.x = -L / 2;
  const wrapper = new THREE.Group();
  wrapper.add(g);
  return wrapper;
}

/* ───────────────────────── Yard sign ───────────────────────── */

export function buildYardSign() {
  const g = new THREE.Group();
  const w = 24 * 0.0254;
  const h = 18 * 0.0254;
  const t = 0.004;
  const bottom = 0.3;
  const board = mesh(new THREE.BoxGeometry(w, h, t), std('#ffffff', { roughness: 0.6 }), { wrap: true, paint: false });
  board.position.y = bottom + h / 2;
  g.add(board);
  // H-stake: two wire legs and a cross bar, below the sign
  const wire = std('#6d7176', { roughness: 0.4, metalness: 0.8 });
  for (const x of [-0.16, 0.16]) {
    const leg = mesh(new THREE.CylinderGeometry(0.0035, 0.0035, bottom + 0.12, 8), wire);
    leg.position.set(x, (bottom + 0.12) / 2 - 0.04, 0);
    g.add(leg);
  }
  const bar = mesh(new THREE.CylinderGeometry(0.0035, 0.0035, 0.32, 8), wire);
  bar.rotation.z = Math.PI / 2;
  bar.position.y = 0.12;
  g.add(bar);
  return g;
}

/* ───────────────────────── Sticker ───────────────────────── */

/** Outline of a sticker shape, w × h metres, centred on 0. */
export function stickerShape(shapeId, w, h) {
  const s = new THREE.Shape();
  if (shapeId === 'circle' || shapeId === 'oval') {
    s.absellipse(0, 0, w / 2, h / 2, 0, Math.PI * 2, false);
    return s;
  }
  const r = shapeId === 'square' ? Math.min(w, h) * 0.02 : Math.min(w, h) * (shapeId === 'wide' ? 0.18 : 0.14);
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

/** Width and height (inches) of a sticker for a shape and its longest side. */
export function stickerSize(shapeId, longest) {
  if (shapeId === 'oval') return { w: longest, h: +(longest * (2 / 3)).toFixed(2) };
  if (shapeId === 'wide') return { w: longest, h: +(longest / 3).toFixed(2) };
  return { w: longest, h: longest };
}

export function buildSticker({ shape = 'rounded', size = 4 } = {}) {
  const g = new THREE.Group();
  const { w, h } = stickerSize(shape, size);
  const wm = w * 0.0254;
  const hm = h * 0.0254;
  const geo = new THREE.ExtrudeGeometry(stickerShape(shape, wm, hm), {
    depth: 0.0003,
    bevelEnabled: false,
    curveSegments: 48,
  });
  const sticker = mesh(geo, std('#ffffff', { roughness: 0.35 }), { wrap: true });
  // Stand it up a little off the "surface" so the preview reads as a sticker, not a print
  sticker.position.y = hm / 2 + 0.01;
  g.add(sticker);
  return g;
}

/* ───────────────────────── Real model files (.glb) ───────────────────────── */

const GLASS = /glass|window|windshield|windscreen|screen/i;
const NO_WRAP = /wheel|tyre|tire|rim|trim|seam|brake|light|lamp|chrome|grill|grille|mirror|plate|interior|seat|bumper|exhaust/i;
const PAINT = /paint|body|car_?body|exterior|shell/i;

/**
 * Loads a .glb, faces it +x, scales it to `length` metres, stands it on the ground and marks its parts.
 * config: { url, rotateY (degrees), length, paintMaterial?, noWrap? (regex string), glass? (regex string) }
 */
export async function loadGlbModel(config) {
  const { GLTFLoader } = await import('three/examples/jsm/loaders/GLTFLoader.js');
  const gltf = await new GLTFLoader().loadAsync(config.url);
  const root = gltf.scene;
  root.rotation.y = THREE.MathUtils.degToRad(config.rotateY || 0);
  root.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(root);
  const size = box.getSize(new THREE.Vector3());
  const scale = (config.length || 5) / Math.max(size.x, 0.001);
  root.scale.setScalar(scale);
  root.updateMatrixWorld(true);
  box.setFromObject(root);
  const centre = box.getCenter(new THREE.Vector3());
  root.position.x -= centre.x;
  root.position.z -= centre.z;
  root.position.y -= box.min.y;

  const glass = config.glass ? new RegExp(config.glass, 'i') : GLASS;
  const noWrap = config.noWrap ? new RegExp(config.noWrap, 'i') : NO_WRAP;
  const areas = new Map();
  root.traverse((o) => {
    if (!o.isMesh) return;
    o.castShadow = true;
    o.receiveShadow = true;
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    const names = `${o.name} ${mats.map((m) => m.name).join(' ')}`;
    const isGlass = glass.test(names) || mats.some((m) => m.transparent && m.opacity < 0.95);
    o.userData.wrap = !isGlass && !noWrap.test(names);
    if (!o.userData.wrap) {
      // Glass, lights and trim sit on the body: draw them after the projected graphics so they stay on top
      o.renderOrder = 3;
      mats.forEach((m) => {
        m.transparent = true;
      });
    }
    if (o.userData.wrap) {
      const tris = (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3;
      const key = mats[0];
      areas.set(key, (areas.get(key) || 0) + tris);
    }
  });
  // Paint: the named material, else one whose name looks like paint, else the most-used wrapped material
  let paintMat = null;
  for (const m of areas.keys()) {
    if (config.paintMaterial ? m.name === config.paintMaterial : PAINT.test(m.name)) paintMat = m;
  }
  if (!paintMat) paintMat = [...areas.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
  root.traverse((o) => {
    if (o.isMesh) o.userData.paint = !!paintMat && (Array.isArray(o.material) ? o.material[0] : o.material) === paintMat;
  });
  const wrapper = new THREE.Group();
  wrapper.add(root);
  return wrapper;
}

/** Builds (or loads) the model for a product. options: { shape, size } for stickers. */
export async function buildProductModel(product, options = {}) {
  if (product.model?.url) {
    try {
      return await loadGlbModel(product.model);
    } catch (err) {
      console.warn('[studio] model file failed to load, using the built-in shape', err);
    }
  }
  switch (product.builder) {
    case 'van':
      return buildVan();
    case 'pickup':
      return buildPickup();
    case 'yardSign':
      return buildYardSign();
    case 'sticker':
      return buildSticker(options);
    default:
      throw new Error(`Unknown product ${product.id}`);
  }
}
