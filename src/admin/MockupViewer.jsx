import { useEffect, useRef, useState } from 'react';
import { Scene3D } from '../studio/engine/scene.js';
import { findMockupProduct } from '../data/mockupProducts.js';

/*
  The customer's mockup in 3D, rebuilt from what they sent (same code as the studio, so it looks the
  same). With "pinning" on, clicking the model asks for a note and pins it to that spot; numbered pins
  follow the model as it turns, and fade when they're round the back.
  Loaded only when a mockup is opened (three.js is large).
*/
export default function MockupViewer({ mockup, pins, pinning, onPick, activePin, onPinClick }) {
  const canvas = useRef(null);
  const scene = useRef(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState('');
  const [, setTick] = useState(0); // re-render pins as the camera moves
  const [angles, setAngles] = useState([]);
  const downAt = useRef(null);

  useEffect(() => {
    let s;
    try {
      s = new Scene3D(canvas.current, { onChange: () => setTick((t) => (t + 1) % 1e6) });
    } catch {
      setFailed("This browser can't show 3D. The snapshots and files below show the design.");
      return undefined;
    }
    scene.current = s;
    let live = true;
    (async () => {
      const product = findMockupProduct(mockup.product);
      if (!product) throw new Error('Unknown product');
      const design = mockup.design || {};
      s.setPaint(design.paint || product.defaultPaint || '#ffffff');
      await s.setProduct(product, design.options || {});
      if (!live) return;
      // Each designed side, as the customer sent it
      await Promise.all(
        mockup.files
          .filter((f) => f.kind === 'view')
          .map(async (f) => {
            const img = new Image();
            img.src = f.url;
            await img.decode();
            if (live) s.setViewTexture(f.view, img);
          }),
      );
      if (!live) return;
      setAngles(s.angles());
      setReady(true);
    })().catch((err) => {
      console.error(err);
      live && setFailed('The 3D view could not be loaded. The snapshots and files below show the design.');
    });
    return () => {
      live = false;
      s.dispose();
      scene.current = null;
    };
  }, [mockup]);

  // A click (not a drag) on the model while pinning
  function onPointerDown(e) {
    downAt.current = { x: e.clientX, y: e.clientY };
  }
  function onPointerUp(e) {
    const d = downAt.current;
    downAt.current = null;
    if (!pinning || !d || Math.hypot(e.clientX - d.x, e.clientY - d.y) > 5) return;
    const hit = scene.current?.pick(e.clientX, e.clientY);
    if (hit) onPick(hit);
  }

  const s = scene.current;
  return (
    <div className={`admin-mockup-3d${pinning ? ' is-pinning' : ''}`}>
      <div className="admin-mockup-3d__angles">
        {angles.map((a) => (
          <button key={a.id} type="button" className="admin-btn admin-btn--small" onClick={() => s?.frameModel(a.id)}>
            {a.label}
          </button>
        ))}
      </div>
      <div className="admin-mockup-3d__stage">
        <canvas ref={canvas} onPointerDown={onPointerDown} onPointerUp={onPointerUp} aria-label="3D view of the customer's mockup" />
        {ready &&
          s &&
          pins.map((p, i) =>
            p.point ? (
              <PinMarker key={p.id} n={i + 1} pin={p} at={s.toScreen(p.point, p.normal)} active={activePin === p.id} onClick={() => onPinClick(p.id)} />
            ) : null,
          )}
        {!ready && !failed && <p className="admin-mockup-3d__note">Loading 3D…</p>}
        {failed && <p className="admin-mockup-3d__note">{failed}</p>}
        <p className="admin-mockup-3d__hint">{pinning ? 'Click the spot the note is about' : 'Drag to spin · scroll or pinch to zoom'}</p>
      </div>
    </div>
  );
}

function PinMarker({ n, pin, at, active, onClick }) {
  if (!at.visible && !active) return null;
  return (
    <button
      type="button"
      className={`admin-pin${active ? ' is-active' : ''}${at.visible ? '' : ' is-behind'}`}
      style={{ transform: `translate(${at.x}px, ${at.y}px)` }}
      onClick={onClick}
      title={pin.text}
      aria-label={`Note ${n}: ${pin.text}`}
    >
      {n}
    </button>
  );
}
