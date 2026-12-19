/*
  Draws a panel (one side of the product) onto a 2D canvas. Used for three things, so they always match:
  the editor's canvas, the textures on the 3D model, and the full-size PNGs sent to the team.

  Positions are stored as fractions of the panel (x, y = the layer's centre; w = its width as a share
  of the panel's width), so a design looks the same at any resolution.
*/

export const FONTS = [
  { id: 'Jost', label: 'Jost', css: "'Jost', sans-serif" },
  { id: 'Ayr', label: 'Ayr Condensed', css: "'Ayr Basepath Condensed', 'Arial Narrow', sans-serif" },
  { id: 'Marker', label: 'Permanent Marker', css: "'Permanent Marker', cursive" },
  { id: 'Rezojas', label: 'Rezojas (script)', css: "'Rezojas', cursive" },
  { id: 'Arial', label: 'Arial', css: 'Arial, Helvetica, sans-serif' },
  { id: 'Impact', label: 'Impact', css: "Impact, 'Arial Black', sans-serif" },
  { id: 'Georgia', label: 'Georgia', css: 'Georgia, serif' },
];
export const fontCss = (id) => (FONTS.find((f) => f.id === id) || FONTS[0]).css;

/** Waits for the brand fonts so text measures correctly the first time it's drawn. */
export async function loadFonts() {
  if (!document.fonts?.load) return;
  await Promise.allSettled(
    FONTS.slice(0, 4).map((f) => document.fonts.load(`700 48px ${f.css}`)),
  );
}

let measureCtx = null;
const measurer = () => (measureCtx ||= document.createElement('canvas').getContext('2d'));

function textFont(layer, H) {
  const px = Math.max(1, layer.size * H);
  return { px, css: `${layer.italic ? 'italic ' : ''}${layer.bold ? 700 : 400} ${px}px ${fontCss(layer.font)}` };
}

/**
 * A layer's box in panel pixels: { cx, cy, w, h }. `assets` maps asset id → { img, w, h }.
 */
export function layerBox(layer, W, H, assets) {
  const cx = layer.x * W;
  const cy = layer.y * H;
  if (layer.kind === 'text') {
    const { px, css } = textFont(layer, H);
    const ctx = measurer();
    ctx.font = css;
    const lines = String(layer.text || ' ').split('\n');
    const w = Math.max(...lines.map((l) => ctx.measureText(l || ' ').width)) + (layer.outline ? layer.outlineWidth * px * 2 : 0);
    const h = lines.length * px * 1.15;
    return { cx, cy, w: Math.max(w, px * 0.5), h };
  }
  if (layer.kind === 'shape') {
    return { cx, cy, w: layer.w * W, h: layer.h * H };
  }
  const a = assets[layer.asset];
  const ratio = a ? a.h / a.w : 1;
  const w = layer.w * W;
  return { cx, cy, w, h: w * ratio };
}

/** Is panel point (px, py) inside the layer? */
export function hitLayer(layer, px, py, W, H, assets) {
  const b = layerBox(layer, W, H, assets);
  const r = (-layer.rot * Math.PI) / 180;
  const dx = px - b.cx;
  const dy = py - b.cy;
  const lx = dx * Math.cos(r) - dy * Math.sin(r);
  const ly = dx * Math.sin(r) + dy * Math.cos(r);
  return Math.abs(lx) <= b.w / 2 && Math.abs(ly) <= b.h / 2;
}

// "Remove white background": a copy of the picture with near-white pixels made see-through.
const knockoutCache = new WeakMap();
export function knockedOut(img, tolerance = 28) {
  let byTol = knockoutCache.get(img);
  if (!byTol) knockoutCache.set(img, (byTol = new Map()));
  if (byTol.has(tolerance)) return byTol.get(tolerance);
  const w = img.width;
  const h = img.height;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, 0, 0);
  const data = ctx.getImageData(0, 0, w, h);
  const d = data.data;
  const lo = 255 - tolerance;
  for (let i = 0; i < d.length; i += 4) {
    const m = Math.min(d[i], d[i + 1], d[i + 2]);
    if (m >= lo) d[i + 3] = 0;
    else if (m >= lo - 24) d[i + 3] = Math.round(d[i + 3] * ((lo - m) / 24)); // soft edge
  }
  ctx.putImageData(data, 0, 0);
  byTol.set(tolerance, c);
  return c;
}

export function drawLayer(ctx, layer, W, H, assets) {
  if (layer.hidden) return;
  const b = layerBox(layer, W, H, assets);
  ctx.save();
  ctx.globalAlpha = layer.opacity ?? 1;
  ctx.translate(b.cx, b.cy);
  ctx.rotate((layer.rot * Math.PI) / 180);
  ctx.scale(layer.flipX ? -1 : 1, layer.flipY ? -1 : 1);

  if (layer.kind === 'image') {
    const a = assets[layer.asset];
    if (a?.img) {
      const src = layer.knockout ? knockedOut(a.img) : a.img;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(src, -b.w / 2, -b.h / 2, b.w, b.h);
    }
  } else if (layer.kind === 'text') {
    const { px, css } = textFont(layer, H);
    ctx.font = css;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    const lines = String(layer.text || '').split('\n');
    const lh = px * 1.15;
    lines.forEach((line, i) => {
      const y = (i - (lines.length - 1) / 2) * lh;
      if (layer.outline && layer.outlineWidth > 0) {
        ctx.strokeStyle = layer.outlineColor || '#000';
        ctx.lineWidth = layer.outlineWidth * px * 2;
        ctx.strokeText(line, 0, y);
      }
      ctx.fillStyle = layer.color || '#000';
      ctx.fillText(line, 0, y);
    });
  } else if (layer.kind === 'shape') {
    ctx.fillStyle = layer.color || '#e8641b';
    if (layer.shape === 'ellipse') {
      ctx.beginPath();
      ctx.ellipse(0, 0, b.w / 2, b.h / 2, 0, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h);
    }
  }
  ctx.restore();
}

/**
 * Draws a whole panel: background colour, then the layers bottom to top.
 * `mask` (optional canvas): clip everything to where graphics will actually show.
 */
export function renderPanel(ctx, panel, W, H, assets, { mask } = {}) {
  ctx.save();
  ctx.clearRect(0, 0, W, H);
  if (panel?.background) {
    ctx.fillStyle = panel.background;
    ctx.fillRect(0, 0, W, H);
  }
  for (const layer of panel?.layers || []) drawLayer(ctx, layer, W, H, assets);
  if (mask) {
    ctx.globalCompositeOperation = 'destination-in';
    ctx.drawImage(mask, 0, 0, W, H);
  }
  ctx.restore();
}

/** A new canvas `longSide` px on its longest side, with the panel drawn on it. */
export function panelCanvas(panel, aspect, assets, longSide, opts) {
  const W = aspect >= 1 ? longSide : Math.round(longSide * aspect);
  const H = aspect >= 1 ? Math.round(longSide / aspect) : longSide;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  renderPanel(c.getContext('2d'), panel, W, H, assets, opts);
  return c;
}

export const panelHasContent = (panel) => !!(panel && (panel.background || panel.layers?.some((l) => !l.hidden)));
