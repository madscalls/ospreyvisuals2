import { useCallback, useEffect, useRef, useState } from 'react';
import { drawLayer, hitLayer, layerBox } from './render.js';

/*
  The flat panel you design on. Drag a layer to move it, a corner handle to resize it, the round
  handle above it to rotate (hold Shift to snap to 15°). Snaps to the centre lines.

  The product's template sits underneath (what that side really looks like), and anything outside
  the printable area (windows, wheels, off the edge) is shaded so it's clear it won't show.
*/
const HANDLE = 9;
const SNAP_PX = 7;

export default function PanelCanvas({ panel, view, assets, selectedId, onSelect, onChange, onBeginEdit, onCommit, paint }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const [size, setSize] = useState({ w: 600, h: 300, dpr: 1 });
  const drag = useRef(null);
  const [guides, setGuides] = useState({ v: false, h: false });

  // Fit the canvas to its box, keeping the panel's real proportions
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const fit = () => {
      const maxW = el.clientWidth;
      const maxH = Math.max(220, Math.min(window.innerHeight * 0.58, 640));
      let w = maxW;
      let h = w / view.aspect;
      if (h > maxH) {
        h = maxH;
        w = h * view.aspect;
      }
      setSize({ w: Math.round(w), h: Math.round(h), dpr: Math.min(window.devicePixelRatio || 1, 2) });
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [view.aspect]);

  const touch = typeof window !== 'undefined' && window.matchMedia?.('(pointer: coarse)').matches;
  const handle = touch ? HANDLE * 1.6 : HANDLE;

  const selected = panel.layers.find((l) => l.id === selectedId) || null;

  // Draw
  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const { w: W, h: H, dpr } = size;
    c.width = W * dpr;
    c.height = H * dpr;
    const ctx = c.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    // What the product looks like from this side (paint colour included)
    if (view.template) ctx.drawImage(view.template, 0, 0, W, H);
    else {
      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, W, H);
    }
    // Background colour and layers, clipped to the printable area so it previews honestly…
    const layerCanvas = document.createElement('canvas');
    layerCanvas.width = W * dpr;
    layerCanvas.height = H * dpr;
    const lc = layerCanvas.getContext('2d');
    lc.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (panel.background) {
      lc.fillStyle = panel.background;
      lc.fillRect(0, 0, W, H);
    }
    for (const l of panel.layers) drawLayer(lc, l, W, H, assets);
    if (view.mask) {
      lc.setTransform(1, 0, 0, 1, 0, 0);
      lc.globalCompositeOperation = 'destination-in';
      lc.drawImage(view.mask, 0, 0, W * dpr, H * dpr);
      lc.globalCompositeOperation = 'source-over';
      ctx.drawImage(layerCanvas, 0, 0, W, H);
      // …but still show the parts that fall off it, faintly, so they can be dragged back
      lc.setTransform(dpr, 0, 0, dpr, 0, 0);
      lc.clearRect(0, 0, W, H);
      for (const l of panel.layers) drawLayer(lc, { ...l, opacity: (l.opacity ?? 1) * 0.28 }, W, H, assets);
      lc.setTransform(1, 0, 0, 1, 0, 0);
      lc.globalCompositeOperation = 'destination-out';
      lc.drawImage(view.mask, 0, 0, W * dpr, H * dpr);
      ctx.drawImage(layerCanvas, 0, 0, W, H);
    } else {
      ctx.drawImage(layerCanvas, 0, 0, W, H);
    }

    // Centre guides while dragging
    ctx.save();
    ctx.strokeStyle = '#e8641b';
    ctx.setLineDash([5, 4]);
    ctx.lineWidth = 1;
    if (guides.v) {
      ctx.beginPath();
      ctx.moveTo(W / 2 + 0.5, 0);
      ctx.lineTo(W / 2 + 0.5, H);
      ctx.stroke();
    }
    if (guides.h) {
      ctx.beginPath();
      ctx.moveTo(0, H / 2 + 0.5);
      ctx.lineTo(W, H / 2 + 0.5);
      ctx.stroke();
    }
    ctx.restore();

    // Selection box and handles
    if (selected && !selected.hidden) {
      const b = layerBox(selected, W, H, assets);
      ctx.save();
      ctx.translate(b.cx, b.cy);
      ctx.rotate((selected.rot * Math.PI) / 180);
      ctx.strokeStyle = selected.locked ? '#888' : '#e8641b';
      ctx.lineWidth = 1.5;
      ctx.setLineDash(selected.locked ? [4, 3] : []);
      ctx.strokeRect(-b.w / 2, -b.h / 2, b.w, b.h);
      if (!selected.locked) {
        ctx.setLineDash([]);
        ctx.fillStyle = '#fff';
        for (const [sx, sy] of [
          [-1, -1],
          [1, -1],
          [1, 1],
          [-1, 1],
        ]) {
          ctx.beginPath();
          ctx.rect((sx * b.w) / 2 - handle / 2, (sy * b.h) / 2 - handle / 2, handle, handle);
          ctx.fill();
          ctx.stroke();
        }
        // Rotate handle
        const ry = -b.h / 2 - handle * 2.6;
        ctx.beginPath();
        ctx.moveTo(0, -b.h / 2);
        ctx.lineTo(0, ry + handle / 1.6);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, ry, handle / 1.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    }
  }, [panel, view, assets, size, selected, guides, handle, paint]);

  const toPanel = (e) => {
    const r = canvasRef.current.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  // Which handle of the selected layer is under the pointer?
  const handleAt = useCallback(
    (p) => {
      if (!selected || selected.locked || selected.hidden) return null;
      const { w: W, h: H } = size;
      const b = layerBox(selected, W, H, assets);
      const r = (-selected.rot * Math.PI) / 180;
      const dx = p.x - b.cx;
      const dy = p.y - b.cy;
      const lx = dx * Math.cos(r) - dy * Math.sin(r);
      const ly = dx * Math.sin(r) + dy * Math.cos(r);
      const near = (x, y) => Math.abs(lx - x) <= handle && Math.abs(ly - y) <= handle;
      if (near(0, -b.h / 2 - handle * 2.6)) return 'rotate';
      for (const [sx, sy] of [
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, 1],
      ])
        if (near((sx * b.w) / 2, (sy * b.h) / 2)) return 'scale';
      return null;
    },
    [selected, size, assets, handle],
  );

  function onPointerDown(e) {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const p = toPanel(e);
    const { w: W, h: H } = size;
    const h = handleAt(p);
    let target = h ? selected : null;
    if (!target) {
      for (let i = panel.layers.length - 1; i >= 0; i--) {
        const l = panel.layers[i];
        if (!l.hidden && hitLayer(l, p.x, p.y, W, H, assets)) {
          target = l;
          break;
        }
      }
    }
    if (!target) {
      onSelect(null);
      return;
    }
    if (target.id !== selectedId) onSelect(target.id);
    if (target.locked) return;
    e.preventDefault();
    canvasRef.current.setPointerCapture(e.pointerId);
    const b = layerBox(target, W, H, assets);
    drag.current = {
      mode: h || 'move',
      id: target.id,
      start: p,
      layer: target,
      box: b,
      startDist: Math.hypot(p.x - b.cx, p.y - b.cy),
      startAngle: Math.atan2(p.y - b.cy, p.x - b.cx),
    };
    onBeginEdit();
  }

  function onPointerMove(e) {
    const d = drag.current;
    const p = toPanel(e);
    if (!d) {
      // Cursor hints
      const h = handleAt(p);
      canvasRef.current.style.cursor = h === 'rotate' ? 'grab' : h === 'scale' ? 'nwse-resize' : 'default';
      return;
    }
    const { w: W, h: H } = size;
    const l = d.layer;
    if (d.mode === 'move') {
      let cx = d.box.cx + (p.x - d.start.x);
      let cy = d.box.cy + (p.y - d.start.y);
      const v = Math.abs(cx - W / 2) < SNAP_PX;
      const hz = Math.abs(cy - H / 2) < SNAP_PX;
      if (v) cx = W / 2;
      if (hz) cy = H / 2;
      setGuides({ v, h: hz });
      onChange(d.id, { x: cx / W, y: cy / H });
    } else if (d.mode === 'scale') {
      const dist = Math.hypot(p.x - d.box.cx, p.y - d.box.cy);
      const k = Math.max(0.03, dist / Math.max(d.startDist, 1));
      if (l.kind === 'text') onChange(d.id, { size: Math.max(0.01, l.size * k) });
      else if (l.kind === 'shape') onChange(d.id, { w: Math.max(0.005, l.w * k), h: Math.max(0.005, l.h * k) });
      else onChange(d.id, { w: Math.max(0.01, l.w * k) });
    } else if (d.mode === 'rotate') {
      const a = Math.atan2(p.y - d.box.cy, p.x - d.box.cx);
      let deg = l.rot + ((a - d.startAngle) * 180) / Math.PI;
      deg = ((((deg + 180) % 360) + 360) % 360) - 180;
      if (e.shiftKey || Math.abs(deg % 90) < 3 || Math.abs(deg % 90) > 87) deg = Math.round(deg / (e.shiftKey ? 15 : 90)) * (e.shiftKey ? 15 : 90);
      onChange(d.id, { rot: Math.round(deg * 10) / 10 });
    }
  }

  function onPointerUp() {
    if (!drag.current) return;
    drag.current = null;
    setGuides({ v: false, h: false });
    onCommit();
  }

  return (
    <div className="studio-canvas" ref={wrapRef}>
      <canvas
        ref={canvasRef}
        className="studio-canvas__surface"
        style={{ width: size.w, height: size.h }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        aria-label={`${view.label} panel. Drag to move, corner handles resize, top handle rotates.`}
        role="img"
      />
      {view.inches && (
        <p className="studio-canvas__size">
          About {view.inches.w}" × {view.inches.h}"
        </p>
      )}
    </div>
  );
}
