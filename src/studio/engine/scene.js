/*
  The 3D preview: one WebGL canvas showing the current product with the customer's panels on it.
  Used by the Mockup Studio (/design) and by the admin's Mockups tab (same code, so the team sees
  exactly what the customer saw).

  Renders only when something changes (dragging, a new texture), so it doesn't drain phone batteries.
*/
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { buildProductModel } from './models.js';
import { projectViews, isVehicle } from './projection.js';

// Camera angles for the snapshots and the angle buttons: [azimuth°, elevation°] around the model
export const ANGLES = {
  vehicle: [
    { id: 'front-left', label: 'Front ¾', az: -38, el: 14 },
    { id: 'left', label: 'Driver side', az: -90, el: 6 },
    { id: 'rear-right', label: 'Rear ¾', az: 142, el: 14 },
    { id: 'right', label: 'Passenger side', az: 90, el: 6 },
  ],
  flat: [
    { id: 'front-angle', label: 'Angle', az: -28, el: 10 },
    { id: 'front', label: 'Front', az: 0, el: 4 },
    { id: 'back', label: 'Back', az: 180, el: 4 },
  ],
};

export class Scene3D {
  constructor(canvas, { onChange } = {}) {
    this.canvas = canvas;
    this.onChange = onChange;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: false });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;

    this.scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    this.scene.add(new THREE.HemisphereLight('#ffffff', '#b8a98f', 0.6));
    this.sun = new THREE.DirectionalLight('#ffffff', 1.6);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    this.sun.shadow.bias = -0.0004;
    this.sun.shadow.radius = 4;
    this.scene.add(this.sun, this.sun.target);

    this.camera = new THREE.PerspectiveCamera(32, 1, 0.01, 200);
    this.controls = new OrbitControls(this.camera, canvas);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.12;
    this.controls.enablePan = false;
    this.controls.maxPolarAngle = Math.PI / 2 - 0.04;
    this.controls.addEventListener('change', () => this.requestRender());

    this.product = null;
    this.model = null;
    this.ground = null;
    this.decals = {}; // view id → { mesh, texture, frame, bounds, widthM, heightM }
    this.paintColor = null;

    this._frame = 0;
    this._resize = new ResizeObserver(() => this.resize());
    this._resize.observe(canvas);
    this.resize();
  }

  /** Builds the product. options: { shape, size } for stickers. */
  async setProduct(product, options = {}) {
    const token = (this._token = {});
    const model = await buildProductModel(product, options);
    if (token !== this._token) return false; // a newer product was picked meanwhile
    this.clearProduct();
    this.product = product;
    this.model = model;
    this.scene.add(model);

    const { views, box } = projectViews(model, product);
    this.box = new THREE.Box3().setFromObject(model); // framing: the whole model (stakes, wheels, mirrors)
    this.wrapBox = box;
    for (const [id, v] of Object.entries(views)) {
      const material = new THREE.MeshStandardMaterial({
        transparent: true,
        roughness: 0.4,
        metalness: 0,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2,
        visible: false,
      });
      const mesh = new THREE.Mesh(v.geometry, material);
      mesh.renderOrder = 2;
      mesh.receiveShadow = true;
      mesh.userData.decal = id;
      this.scene.add(mesh);
      this.decals[id] = { mesh, texture: null, ...v };
    }

    this.addGround(product, box);
    this.frameModel();
    if (this.paintColor) this.setPaint(this.paintColor);
    this.requestRender();
    return true;
  }

  clearProduct() {
    if (this.model) {
      this.scene.remove(this.model);
      disposeTree(this.model);
    }
    for (const d of Object.values(this.decals)) {
      this.scene.remove(d.mesh);
      d.mesh.geometry.dispose();
      d.mesh.material.dispose();
      d.texture?.dispose();
    }
    if (this.ground) {
      this.scene.remove(this.ground);
      disposeTree(this.ground);
    }
    this.decals = {};
    this.model = null;
  }

  addGround(product, box) {
    const size = box.getSize(new THREE.Vector3());
    const span = Math.max(size.x, size.z, size.y);
    const g = new THREE.Group();
    if (product.builder === 'sticker') {
      // A wall the sticker is stuck to
      const wall = new THREE.Mesh(
        new THREE.PlaneGeometry(span * 6, span * 6),
        new THREE.MeshStandardMaterial({ color: '#d9d4cb', roughness: 0.9 })
      );
      wall.position.set(0, box.min.y + size.y / 2, box.min.z - 0.0004);
      wall.receiveShadow = true;
      g.add(wall);
    } else {
      // Soft round floor that fades into the page, plus a shadow catcher
      const r = span * 1.6;
      const tex = radialTexture(product.builder === 'yardSign' ? '#7a9a4f' : '#c9c2b5');
      const floor = new THREE.Mesh(
        new THREE.CircleGeometry(r, 64),
        new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })
      );
      floor.rotation.x = -Math.PI / 2;
      floor.position.y = 0.0005;
      const shadow = new THREE.Mesh(new THREE.CircleGeometry(r, 64), new THREE.ShadowMaterial({ opacity: 0.28 }));
      shadow.rotation.x = -Math.PI / 2;
      shadow.position.y = 0.001;
      shadow.receiveShadow = true;
      g.add(floor, shadow);
    }
    this.ground = g;
    this.scene.add(g);

    // Sun high and to the front-left, with its shadow box fitted to the model
    const centre = box.getCenter(new THREE.Vector3());
    this.sun.position.set(centre.x - span * 0.8, centre.y + span * 2, centre.z + span * 1.2);
    this.sun.target.position.copy(centre);
    const cam = this.sun.shadow.camera;
    cam.left = cam.bottom = -span * 1.2;
    cam.right = cam.top = span * 1.2;
    cam.near = 0.01;
    cam.far = span * 6;
    cam.updateProjectionMatrix();
  }

  /** Points the camera at the model from one of the ANGLES (or the first one). */
  frameModel(angleId) {
    const list = this.angles();
    const angle = list.find((a) => a.id === angleId) || list[0];
    const box = this.box;
    const centre = box.getCenter(new THREE.Vector3());
    const sphere = box.getBoundingSphere(new THREE.Sphere());
    const fov = THREE.MathUtils.degToRad(this.camera.fov);
    const aspect = this.camera.aspect || 1;
    const fit = sphere.radius / Math.sin(Math.min(fov, fov * aspect) / 2);
    const dist = fit * 0.98;
    const az = THREE.MathUtils.degToRad(angle.az);
    const el = THREE.MathUtils.degToRad(angle.el);
    const flat = !isVehicle(this.product);
    // Vehicles: azimuth 0 = looking at the front (+x). Flat products: 0 = looking at the front face (+z).
    const dir = flat
      ? new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el))
      : new THREE.Vector3(Math.cos(az) * Math.cos(el), Math.sin(el), Math.sin(az) * Math.cos(el));
    this.camera.position.copy(centre).addScaledVector(dir, dist);
    this.camera.near = dist / 100;
    this.camera.far = dist * 20;
    this.camera.updateProjectionMatrix();
    this.controls.target.copy(centre);
    this.controls.minDistance = sphere.radius * 1.2;
    this.controls.maxDistance = dist * 2.5;
    if (flat && this.product.builder === 'sticker') {
      // Stickers are on a wall: don't let the camera go round the back
      this.controls.minAzimuthAngle = -Math.PI / 2.4;
      this.controls.maxAzimuthAngle = Math.PI / 2.4;
    } else {
      this.controls.minAzimuthAngle = -Infinity;
      this.controls.maxAzimuthAngle = Infinity;
    }
    this.controls.update();
    this.requestRender();
  }

  angles() {
    if (!this.product) return [];
    if (isVehicle(this.product)) return ANGLES.vehicle;
    return this.product.views.length > 1 ? ANGLES.flat : ANGLES.flat.slice(0, 2);
  }

  /** Puts a panel (a canvas or image) on the model. Pass null to clear it. */
  setViewTexture(viewId, source) {
    const d = this.decals[viewId];
    if (!d) return;
    if (!source) {
      d.mesh.material.visible = false;
      this.requestRender();
      return;
    }
    if (!d.texture || d.texture.image !== source) {
      d.texture?.dispose();
      d.texture = source instanceof HTMLCanvasElement ? new THREE.CanvasTexture(source) : new THREE.Texture(source);
      d.texture.colorSpace = THREE.SRGBColorSpace;
      d.texture.anisotropy = this.renderer.capabilities.getMaxAnisotropy();
      d.texture.wrapS = d.texture.wrapT = THREE.ClampToEdgeWrapping;
      d.mesh.material.map = d.texture;
      d.mesh.material.needsUpdate = true;
    }
    d.texture.needsUpdate = true;
    d.mesh.material.visible = true;
    this.requestRender();
  }

  /** The vehicle's paint colour (ignored for signs and stickers). */
  setPaint(color) {
    this.paintColor = color;
    if (!this.model || !this.product?.paint) return;
    const done = new Set();
    this.model.traverse((o) => {
      if (!o.isMesh || !o.userData.paint) return;
      const m = Array.isArray(o.material) ? o.material[0] : o.material;
      if (done.has(m)) return;
      done.add(m);
      m.color.set(color);
      if (m.map) {
        m.map = null; // a model's own paint texture would tint the chosen colour
        m.needsUpdate = true;
      }
    });
    this.requestRender();
  }

  /** Real size of a view in metres (width × height), for the editor's ruler. */
  viewSize(viewId) {
    const d = this.decals[viewId];
    return d ? { w: d.widthM, h: d.heightM } : null;
  }

  /**
   * Draws a view straight on, for the editor's backdrop.
   * Returns { template, mask }: canvases `width` wide. template = the product as it looks from there
   * (no graphics); mask = white where graphics will show, transparent elsewhere.
   */
  renderTemplate(viewId, width = 1400) {
    const d = this.decals[viewId];
    if (!d) return null;
    const height = Math.max(1, Math.round((width * d.heightM) / d.widthM));
    const { frame, bounds } = d;
    const cam = new THREE.OrthographicCamera(bounds.minR, bounds.maxR, bounds.maxU, bounds.minU, 0.01, 100);
    // Camera axes: x = right, y = up, looking along dir
    const far = 40;
    cam.position.copy(frame.dir).multiplyScalar(-far);
    cam.up.copy(frame.up);
    cam.lookAt(0, 0, 0);
    // lookAt sets the orientation; the frustum is in camera space, so offset it by where the origin lands
    cam.near = 0.01;
    cam.far = far * 2;
    cam.updateMatrixWorld(true);
    cam.updateProjectionMatrix();

    const target = new THREE.WebGLRenderTarget(width, height, { samples: 4, colorSpace: THREE.SRGBColorSpace });
    const hidden = [];
    const hide = (o) => {
      if (o.visible) {
        o.visible = false;
        hidden.push(o);
      }
    };
    Object.values(this.decals).forEach((x) => hide(x.mesh));
    if (this.ground) hide(this.ground);
    const shadows = this.renderer.shadowMap.enabled;
    this.renderer.shadowMap.enabled = false;

    const read = () => {
      this.renderer.setRenderTarget(target);
      this.renderer.setClearColor(0x000000, 0);
      this.renderer.clear();
      this.renderer.render(this.scene, cam);
      const px = new Uint8Array(width * height * 4);
      this.renderer.readRenderTargetPixels(target, 0, 0, width, height, px);
      this.renderer.setRenderTarget(null);
      return toCanvas(px, width, height);
    };

    const template = read();

    // Mask: only this view's decal, flat white
    const keepModel = this.model.visible;
    this.model.visible = false;
    const m = d.mesh;
    const oldMat = m.material;
    m.material = new THREE.MeshBasicMaterial({ color: '#ffffff', side: THREE.DoubleSide });
    m.visible = true;
    const toneMapping = this.renderer.toneMapping;
    this.renderer.toneMapping = THREE.NoToneMapping;
    const mask = read();
    this.renderer.toneMapping = toneMapping;
    m.material.dispose();
    m.material = oldMat;
    this.model.visible = keepModel;

    hidden.forEach((o) => (o.visible = true));
    this.renderer.shadowMap.enabled = shadows;
    target.dispose();
    this.requestRender();
    return { template, mask, width, height };
  }

  /** A JPEG of the model from one of the ANGLES. */
  snapshot(angleId, width = 1600, height = 1000) {
    const saved = { pos: this.camera.position.clone(), target: this.controls.target.clone(), aspect: this.camera.aspect };
    const size = new THREE.Vector2();
    this.renderer.getSize(size);
    const ratio = this.renderer.getPixelRatio();
    this.renderer.setPixelRatio(1);
    this.renderer.setSize(width, height, false);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    const damping = this.controls.enableDamping;
    this.controls.enableDamping = false; // no leftover drift from a drag while the shot is taken
    if (angleId) this.frameModel(angleId);
    this.renderer.setClearColor('#f4ead9', 1);
    this.renderer.render(this.scene, this.camera);
    const url = this.canvas.toDataURL('image/jpeg', 0.88);
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.setPixelRatio(ratio);
    this.renderer.setSize(size.x, size.y, false);
    this.camera.aspect = saved.aspect;
    this.camera.position.copy(saved.pos);
    this.controls.target.copy(saved.target);
    this.camera.updateProjectionMatrix();
    this.controls.update();
    this.controls.enableDamping = damping;
    this.requestRender();
    return url;
  }

  /** What's under a point on the canvas (for admin pins): { point, normal } or null. */
  pick(clientX, clientY) {
    if (!this.model) return null;
    const rect = this.canvas.getBoundingClientRect();
    const ndc = new THREE.Vector2(((clientX - rect.left) / rect.width) * 2 - 1, -((clientY - rect.top) / rect.height) * 2 + 1);
    const ray = new THREE.Raycaster();
    ray.setFromCamera(ndc, this.camera);
    const hit = ray.intersectObject(this.model, true)[0];
    if (!hit) return null;
    const normal = hit.face ? hit.face.normal.clone().transformDirection(hit.object.matrixWorld) : new THREE.Vector3(0, 1, 0);
    return { point: hit.point.toArray().map((n) => +n.toFixed(4)), normal: normal.toArray().map((n) => +n.toFixed(3)) };
  }

  /** Where a 3D point is on screen (CSS pixels), and whether it faces the camera. */
  toScreen(point, normal) {
    const p = new THREE.Vector3(...point);
    const facing = normal ? new THREE.Vector3(...normal).dot(this.camera.position.clone().sub(p).normalize()) > -0.05 : true;
    p.project(this.camera);
    const rect = this.canvas.getBoundingClientRect();
    return { x: ((p.x + 1) / 2) * rect.width, y: ((1 - p.y) / 2) * rect.height, visible: facing && p.z < 1 };
  }

  resize() {
    const w = this.canvas.clientWidth || 1;
    const h = this.canvas.clientHeight || 1;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.requestRender();
  }

  requestRender() {
    if (this._frame) return;
    this._frame = requestAnimationFrame(() => {
      this._frame = 0;
      const moving = this.controls.update(); // damping keeps it moving for a moment after a drag
      this.renderer.render(this.scene, this.camera);
      this.onChange?.();
      if (moving) this.requestRender();
    });
  }

  dispose() {
    cancelAnimationFrame(this._frame);
    this._resize.disconnect();
    this.clearProduct();
    this.controls.dispose();
    this.scene.environment?.dispose();
    this.renderer.dispose();
  }
}

function toCanvas(px, width, height) {
  // WebGL rows are bottom-up
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(width, height);
  const row = width * 4;
  for (let y = 0; y < height; y++) img.data.set(px.subarray((height - 1 - y) * row, (height - y) * row), y * row);
  ctx.putImageData(img, 0, 0);
  return canvas;
}

function radialTexture(color) {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, color);
  g.addColorStop(0.55, color + 'cc');
  g.addColorStop(1, color + '00');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function disposeTree(root) {
  root.traverse((o) => {
    if (!o.isMesh) return;
    o.geometry?.dispose();
    (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => {
      m.map?.dispose();
      m.dispose();
    });
  });
}
