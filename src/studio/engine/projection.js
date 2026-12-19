/*
  Projects the customer's flat panels onto a 3D model.

  Each view (driver side, back, …) looks at the model straight on from one direction, like a print
  proof. Every triangle of a "wrap" mesh is given to the view it faces most squarely, and its texture
  coordinates are where it lands in that view. So a panel drawn in the editor lands on the model
  exactly where it sits on the flat template, whatever the model's shape.

  A triangle hidden behind another part from that direction (the inside of a pickup's bed wall, say)
  is skipped, using a small depth map of the whole model drawn on the CPU.
*/
import * as THREE from 'three';

// Directions for each view: `dir` is the way the "camera" looks, `up` is the panel's up.
// Vehicles face +x (driver side is -z). Flat products (signs, stickers) face +z.
const VEHICLE_VIEWS = {
  left: { dir: [0, 0, 1], up: [0, 1, 0] },
  right: { dir: [0, 0, -1], up: [0, 1, 0] },
  back: { dir: [1, 0, 0], up: [0, 1, 0] },
  front: { dir: [-1, 0, 0], up: [0, 1, 0] },
  top: { dir: [0, -1, 0], up: [1, 0, 0] },
};
const FLAT_VIEWS = {
  front: { dir: [0, 0, -1], up: [0, 1, 0] },
  back: { dir: [0, 0, 1], up: [0, 1, 0] },
};

export const isVehicle = (product) => product.builder === 'van' || product.builder === 'pickup' || !!product.model?.url;

export function viewFrames(product, viewIds) {
  const table = isVehicle(product) ? VEHICLE_VIEWS : FLAT_VIEWS;
  const out = {};
  for (const id of viewIds) {
    const v = table[id];
    if (!v) continue;
    const dir = new THREE.Vector3(...v.dir);
    const up = new THREE.Vector3(...v.up);
    const right = new THREE.Vector3().crossVectors(dir, up).normalize();
    out[id] = { id, dir, up, right };
  }
  return out;
}

const MIN_FACING = 0.3; // how squarely a triangle must face a view to get its graphics
const GRID = 320; // depth-map size
const DEPTH_TOLERANCE = 0.025; // metres

/** World-space triangles of a mesh: Float32Array of positions (9 per triangle) and vertex normals. */
function worldTriangles(m) {
  let geo = m.geometry;
  if (geo.index) geo = geo.toNonIndexed();
  else geo = geo.clone();
  if (!geo.attributes.normal) geo.computeVertexNormals();
  geo.applyMatrix4(m.matrixWorld);
  return { pos: geo.attributes.position.array, nor: geo.attributes.normal.array, geo };
}

/**
 * Splits long triangles (a box side is just two) so the hidden-face check works on small pieces:
 * the part of a wall behind the tailgate is skipped while the part above it still gets graphics.
 */
function subdivide({ pos, nor, geo }, maxEdge) {
  const P = [];
  const N = [];
  const max2 = maxEdge * maxEdge;
  const d2 = (a, i, j) => (a[i] - a[j]) ** 2 + (a[i + 1] - a[j + 1]) ** 2 + (a[i + 2] - a[j + 2]) ** 2;
  const stack = [];
  for (let t = 0; t < pos.length; t += 9) stack.push([...pos.slice(t, t + 9)], [...nor.slice(t, t + 9)]);
  let guard = 0;
  while (stack.length) {
    const n = stack.pop();
    const p = stack.pop();
    const e = [d2(p, 0, 3), d2(p, 3, 6), d2(p, 6, 0)];
    const k = e.indexOf(Math.max(...e));
    if (e[k] <= max2 || ++guard > 400000) {
      P.push(...p);
      N.push(...n);
      continue;
    }
    // Split the longest edge at its midpoint
    const i = k * 3;
    const j = ((k + 1) % 3) * 3;
    const o = ((k + 2) % 3) * 3;
    const mid = (a) => [(a[i] + a[j]) / 2, (a[i + 1] + a[j + 1]) / 2, (a[i + 2] + a[j + 2]) / 2];
    const mp = mid(p);
    const mn = mid(n);
    const v = (a, x) => a.slice(x, x + 3);
    stack.push([...v(p, i), ...mp, ...v(p, o)], [...v(n, i), ...mn, ...v(n, o)]);
    stack.push([...mp, ...v(p, j), ...v(p, o)], [...mn, ...v(n, j), ...v(n, o)]);
  }
  geo?.dispose();
  return { pos: new Float32Array(P), nor: new Float32Array(N), geo: null };
}

/** Builds a min-depth grid of every mesh in `root` as seen along a view. */
function depthGrid(allTris, frame, bounds) {
  const { right, up, dir } = frame;
  const grid = new Float32Array(GRID * GRID).fill(Infinity);
  const sx = (GRID - 1) / (bounds.maxR - bounds.minR || 1);
  const sy = (GRID - 1) / (bounds.maxU - bounds.minU || 1);
  const P = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  const gx = new Float32Array(3);
  const gy = new Float32Array(3);
  const gd = new Float32Array(3);
  for (const { pos } of allTris) {
    for (let t = 0; t < pos.length; t += 9) {
      for (let k = 0; k < 3; k++) {
        P[k].set(pos[t + k * 3], pos[t + k * 3 + 1], pos[t + k * 3 + 2]);
        gx[k] = (P[k].dot(right) - bounds.minR) * sx;
        gy[k] = (P[k].dot(up) - bounds.minU) * sy;
        gd[k] = P[k].dot(dir);
      }
      const x0 = Math.max(0, Math.floor(Math.min(gx[0], gx[1], gx[2])));
      const x1 = Math.min(GRID - 1, Math.ceil(Math.max(gx[0], gx[1], gx[2])));
      const y0 = Math.max(0, Math.floor(Math.min(gy[0], gy[1], gy[2])));
      const y1 = Math.min(GRID - 1, Math.ceil(Math.max(gy[0], gy[1], gy[2])));
      const den = (gy[1] - gy[2]) * (gx[0] - gx[2]) + (gx[2] - gx[1]) * (gy[0] - gy[2]);
      if (Math.abs(den) < 1e-9) {
        // Edge-on triangle: just mark its corners
        for (let k = 0; k < 3; k++) {
          const i = Math.round(gy[k]) * GRID + Math.round(gx[k]);
          if (i >= 0 && i < grid.length && gd[k] < grid[i]) grid[i] = gd[k];
        }
        continue;
      }
      for (let y = y0; y <= y1; y++) {
        for (let x = x0; x <= x1; x++) {
          const a = ((gy[1] - gy[2]) * (x - gx[2]) + (gx[2] - gx[1]) * (y - gy[2])) / den;
          const b = ((gy[2] - gy[0]) * (x - gx[2]) + (gx[0] - gx[2]) * (y - gy[2])) / den;
          const c = 1 - a - b;
          if (a < -0.02 || b < -0.02 || c < -0.02) continue;
          const d = a * gd[0] + b * gd[1] + c * gd[2];
          const i = y * GRID + x;
          if (d < grid[i]) grid[i] = d;
        }
      }
    }
  }
  return {
    visible(p) {
      const x = Math.round((p.dot(right) - bounds.minR) * sx);
      const y = Math.round((p.dot(up) - bounds.minU) * sy);
      if (x < 0 || y < 0 || x >= GRID || y >= GRID) return true;
      // Look at the cell and its neighbours: the nearest surface there
      let best = Infinity;
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const xx = x + dx;
          const yy = y + dy;
          if (xx < 0 || yy < 0 || xx >= GRID || yy >= GRID) continue;
          best = Math.max(best === Infinity ? -Infinity : best, grid[yy * GRID + xx]);
        }
      }
      return p.dot(dir) <= best + DEPTH_TOLERANCE;
    },
  };
}

/**
 * Projects the views onto `root`'s wrap meshes.
 * Returns { views: { [id]: { frame, bounds, geometry, widthM, heightM } }, box }.
 * `geometry` is a BufferGeometry (positions, normals, uvs) for that view's decal mesh.
 */
export function projectViews(root, product) {
  root.updateMatrixWorld(true);
  const frames = viewFrames(
    product,
    product.views.map((v) => v.id)
  );

  const wrapMeshes = [];
  const allMeshes = [];
  root.traverse((o) => {
    if (!o.isMesh || !o.visible) return;
    allMeshes.push(o);
    if (o.userData.wrap) wrapMeshes.push(o);
  });

  // The flat panel covers the whole vehicle (wheels and all, so the template looks like the van);
  // for a sign or sticker it's exactly the printed face
  const box = new THREE.Box3();
  (isVehicle(product) ? allMeshes : wrapMeshes).forEach((m) => box.expandByObject(m));
  const corners = [];
  for (const x of [box.min.x, box.max.x])
    for (const y of [box.min.y, box.max.y]) for (const z of [box.min.z, box.max.z]) corners.push(new THREE.Vector3(x, y, z));

  const span = box.getSize(new THREE.Vector3()).length();
  const wrapTris = wrapMeshes.map((m) => subdivide(worldTriangles(m), span / 45));
  const allTris = allMeshes.map((m) => (m.userData.wrap ? wrapTris[wrapMeshes.indexOf(m)] : worldTriangles(m)));

  const views = {};
  for (const [id, frame] of Object.entries(frames)) {
    const r = corners.map((c) => c.dot(frame.right));
    const u = corners.map((c) => c.dot(frame.up));
    const bounds = { minR: Math.min(...r), maxR: Math.max(...r), minU: Math.min(...u), maxU: Math.max(...u) };
    views[id] = {
      frame,
      bounds,
      widthM: bounds.maxR - bounds.minR,
      heightM: bounds.maxU - bounds.minU,
      depth: depthGrid(allTris, frame, bounds),
      pos: [],
      nor: [],
      uv: [],
    };
  }

  const ids = Object.keys(views);
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const c = new THREE.Vector3();
  const n = new THREE.Vector3();
  const e1 = new THREE.Vector3();
  const e2 = new THREE.Vector3();
  const centre = new THREE.Vector3();
  const sample = new THREE.Vector3();

  for (const { pos, nor } of wrapTris) {
    for (let t = 0; t < pos.length; t += 9) {
      a.fromArray(pos, t);
      b.fromArray(pos, t + 3);
      c.fromArray(pos, t + 6);
      e1.subVectors(b, a);
      e2.subVectors(c, a);
      n.crossVectors(e1, e2);
      const area = n.length();
      if (area < 1e-12) continue;
      n.divideScalar(area);

      // The view this triangle faces most squarely
      let best = null;
      let bestDot = MIN_FACING;
      for (const id of ids) {
        const d = -n.dot(views[id].frame.dir);
        if (d > bestDot) {
          bestDot = d;
          best = id;
        }
      }
      if (!best) continue;
      const view = views[best];

      // Hidden from that direction? (all of its corners and its centre behind something else)
      centre.copy(a).add(b).add(c).divideScalar(3);
      let seen = view.depth.visible(centre);
      for (const v of [a, b, c]) {
        if (seen) break;
        sample.copy(v).lerp(centre, 0.15);
        seen = view.depth.visible(sample);
      }
      if (!seen) continue;

      const { right, up } = view.frame;
      const { minR, minU } = view.bounds;
      for (let k = 0; k < 3; k++) {
        const v = k === 0 ? a : k === 1 ? b : c;
        const nx = nor[t + k * 3];
        const ny = nor[t + k * 3 + 1];
        const nz = nor[t + k * 3 + 2];
        // Lift a hair off the surface so it never flickers through the paint
        view.pos.push(v.x + nx * 0.0012, v.y + ny * 0.0012, v.z + nz * 0.0012);
        view.nor.push(nx, ny, nz);
        view.uv.push((v.dot(right) - minR) / view.widthM, (v.dot(up) - minU) / view.heightM);
      }
    }
  }

  wrapTris.forEach((t) => t.geo?.dispose());
  allTris.forEach((t) => t.geo?.dispose());

  const out = {};
  for (const [id, v] of Object.entries(views)) {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(v.pos, 3));
    geometry.setAttribute('normal', new THREE.Float32BufferAttribute(v.nor, 3));
    geometry.setAttribute('uv', new THREE.Float32BufferAttribute(v.uv, 2));
    out[id] = { frame: v.frame, bounds: v.bounds, widthM: v.widthM, heightM: v.heightM, geometry };
  }
  return { views: out, box };
}
