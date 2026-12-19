/*
  The design document and every change that can be made to it, with undo/redo.

  doc = {
    product, options: { shape, size } (stickers), paint (vehicles),
    assets: [{ id, name, w, h }],                 the customer's pictures (files live outside the doc)
    panels: { [viewId]: { background, layers: [layer, …] } }   bottom layer first
  }
  layer = { id, kind: 'image' | 'text' | 'shape', x, y, rot, opacity, flipX, flipY, hidden, locked, …kind fields }
*/
import { findMockupProduct } from '../../data/mockupProducts.js';

let seq = 0;
export const newId = (p = 'l') => `${p}${Date.now().toString(36)}${(seq++).toString(36)}`;

export function newDoc(productId, prev) {
  const product = findMockupProduct(productId);
  const panels = {};
  for (const v of product.views) panels[v.id] = { background: null, layers: [] };
  if (product.defaultBackground) panels[product.views[0].id].background = product.defaultBackground;
  return {
    product: productId,
    options: product.id === 'sticker' ? { shape: 'rounded', size: 4 } : {},
    paint: product.paint ? product.defaultPaint : null,
    assets: prev?.assets || [], // pictures carry over when switching product
    panels,
  };
}

const updatePanel = (doc, view, fn) => ({ ...doc, panels: { ...doc.panels, [view]: fn(doc.panels[view]) } });
const updateLayer = (doc, view, id, patch) =>
  updatePanel(doc, view, (p) => ({ ...p, layers: p.layers.map((l) => (l.id === id ? { ...l, ...patch } : l)) }));

export function imageLayer(asset, aspect) {
  // Fit the picture to about half the panel, whichever way it's limited
  const imgAspect = asset.w / asset.h;
  const w = Math.min(0.5, (0.6 * aspect) / imgAspect);
  return { id: newId(), kind: 'image', asset: asset.id, x: 0.5, y: 0.5, w, rot: 0, opacity: 1, flipX: false, flipY: false, knockout: false, hidden: false, locked: false };
}

export function textLayer(text = 'Your text') {
  return {
    id: newId(),
    kind: 'text',
    text,
    font: 'Jost',
    bold: true,
    italic: false,
    color: '#1f1f1f',
    outline: false,
    outlineColor: '#ffffff',
    outlineWidth: 0.06,
    size: 0.14,
    x: 0.5,
    y: 0.5,
    rot: 0,
    opacity: 1,
    flipX: false,
    flipY: false,
    hidden: false,
    locked: false,
  };
}

export function shapeLayer(shape = 'rect') {
  return { id: newId(), kind: 'shape', shape, color: '#e8641b', x: 0.5, y: 0.5, w: shape === 'rect' ? 0.9 : 0.3, h: shape === 'rect' ? 0.12 : 0.3, rot: 0, opacity: 1, flipX: false, flipY: false, hidden: false, locked: false };
}

/** Reducer for { doc, past, future }. Actions with `live: true` don't add an undo step (mid-drag). */
export function historyReducer(state, action) {
  if (action.type === 'undo') {
    if (!state.past.length) return state;
    return { doc: state.past[state.past.length - 1], past: state.past.slice(0, -1), future: [state.doc, ...state.future] };
  }
  if (action.type === 'redo') {
    if (!state.future.length) return state;
    return { doc: state.future[0], past: [...state.past, state.doc], future: state.future.slice(1) };
  }
  if (action.type === 'reset') return { doc: action.doc, past: [], future: [] };
  if (action.type === 'commit') {
    // End of a drag: one undo step back to where the drag started
    if (!action.from || action.from === state.doc) return state;
    return { doc: state.doc, past: [...state.past.slice(-60), action.from], future: [] };
  }
  const doc = docReducer(state.doc, action);
  if (doc === state.doc) return state;
  if (action.live) return { ...state, doc };
  return { doc, past: [...state.past.slice(-60), state.doc], future: [] };
}

function docReducer(doc, a) {
  switch (a.type) {
    case 'addAsset':
      return { ...doc, assets: [...doc.assets, a.asset] };
    case 'removeAsset': {
      const panels = {};
      for (const [k, p] of Object.entries(doc.panels)) panels[k] = { ...p, layers: p.layers.filter((l) => l.asset !== a.id) };
      return { ...doc, assets: doc.assets.filter((x) => x.id !== a.id), panels };
    }
    case 'addLayer':
      return updatePanel(doc, a.view, (p) => ({ ...p, layers: [...p.layers, a.layer] }));
    case 'updateLayer':
      return updateLayer(doc, a.view, a.id, a.patch);
    case 'removeLayer':
      return updatePanel(doc, a.view, (p) => ({ ...p, layers: p.layers.filter((l) => l.id !== a.id) }));
    case 'duplicateLayer':
      return updatePanel(doc, a.view, (p) => {
        const i = p.layers.findIndex((l) => l.id === a.id);
        if (i < 0) return p;
        const copy = { ...p.layers[i], id: a.newId, x: Math.min(0.95, p.layers[i].x + 0.04), y: Math.min(0.95, p.layers[i].y + 0.04), locked: false };
        const layers = [...p.layers];
        layers.splice(i + 1, 0, copy);
        return { ...p, layers };
      });
    case 'moveLayer':
      // dir: +1 = forward (up the stack), -1 = backward, 'top', 'bottom'
      return updatePanel(doc, a.view, (p) => {
        const i = p.layers.findIndex((l) => l.id === a.id);
        if (i < 0) return p;
        const layers = [...p.layers];
        const [l] = layers.splice(i, 1);
        const j = a.dir === 'top' ? layers.length : a.dir === 'bottom' ? 0 : Math.max(0, Math.min(layers.length, i + a.dir));
        layers.splice(j, 0, l);
        return { ...p, layers };
      });
    case 'setBackground':
      return updatePanel(doc, a.view, (p) => ({ ...p, background: a.color }));
    case 'setPaint':
      return { ...doc, paint: a.color };
    case 'setOptions':
      return { ...doc, options: { ...doc.options, ...a.options } };
    case 'copyPanel': {
      // Copy one side to another. Mirrored: the layout is flipped left↔right (so graphics at the
      // front of the van stay at the front), but pictures and text still read the right way round.
      const src = doc.panels[a.from];
      const layers = src.layers.map((l) => ({ ...l, id: newId(), x: a.mirror ? 1 - l.x : l.x, rot: a.mirror ? -l.rot : l.rot }));
      return updatePanel(doc, a.to, () => ({ background: src.background, layers }));
    }
    case 'clearPanel':
      return updatePanel(doc, a.view, () => ({ background: null, layers: [] }));
    default:
      return doc;
  }
}
