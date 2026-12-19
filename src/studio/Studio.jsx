import { useCallback, useEffect, useLayoutEffect, useMemo, useReducer, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { MOCKUP_PRODUCTS, MOCKUP_LIMITS, findMockupProduct } from '../data/mockupProducts.js';
import { Scene3D } from './engine/scene.js';
import { stickerSize } from './engine/models.js';
import { historyReducer, newDoc, imageLayer, textLayer, shapeLayer, newId } from './editor/doc.js';
import { renderPanel, panelCanvas, panelHasContent, loadFonts } from './editor/render.js';
import { ACCEPT, checkFiles, loadImageFile } from './editor/assets.js';
import PanelCanvas from './editor/PanelCanvas.jsx';
import Properties from './editor/Properties.jsx';
import LayerList from './editor/LayerList.jsx';
import ReviewPanel from './ReviewPanel.jsx';
import './Studio.css';

const M_TO_IN = 39.37;
const TEXTURE_SIDE = 1536; // texture size on the 3D preview (the files sent are 2048)

export default function Studio() {
  const [hist, dispatch] = useReducer(historyReducer, null, () => ({ doc: newDoc('van'), past: [], future: [] }));
  const doc = hist.doc;
  const product = findMockupProduct(doc.product);

  const [activeView, setActiveView] = useState(product.views[0].id);
  const [selectedId, setSelectedId] = useState(null);
  const [viewMeta, setViewMeta] = useState({}); // id → { label, aspect, inches, template, mask }
  const [building, setBuilding] = useState(true);
  const [problem, setProblem] = useState('');
  const [reviewing, setReviewing] = useState(false);
  const [sent, setSent] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  // The customer's pictures, for drawing (the doc only keeps their ids and sizes)
  const entries = useRef({});
  const [assetVersion, setAssetVersion] = useState(0);
  const assets = useMemo(() => ({ ...entries.current }), [assetVersion]); // eslint-disable-line react-hooks/exhaustive-deps

  const canvas3d = useRef(null);
  const stageHome = useRef(null);
  const reviewStage = useRef(null);
  const scene = useRef(null);
  const texCanvases = useRef({});
  const editStart = useRef(null);
  const fileInput = useRef(null);

  const panel = doc.panels[activeView] || { background: null, layers: [] };
  const view = viewMeta[activeView];
  const selected = panel.layers.find((l) => l.id === selectedId) || null;

  /* ── 3D scene ── */
  useEffect(() => {
    try {
      scene.current = new Scene3D(canvas3d.current);
    } catch (err) {
      console.error(err);
      setWebglFailed(true);
    }
    loadFonts().then(() => setAssetVersion((v) => v + 1));
    return () => {
      scene.current?.dispose();
      Object.values(entries.current).forEach((e) => URL.revokeObjectURL(e.url));
    };
  }, []);

  // Build the product whenever it (or the sticker's shape/size) changes, then draw each side's template
  const optionsKey = JSON.stringify(doc.options);
  useEffect(() => {
    const s = scene.current;
    if (!s) return;
    let live = true;
    setBuilding(true);
    s.setPaint(doc.paint || '#ffffff');
    s.setProduct(product, doc.options).then((ok) => {
      if (!ok || !live) return;
      setViewMeta(makeViewMeta(s, product, doc.options));
      texCanvases.current = {};
      setBuilding(false);
    });
    return () => {
      live = false;
    };
  }, [product, optionsKey]); // eslint-disable-line react-hooks/exhaustive-deps

  // Paint colour: recolour the model, then redraw the templates (they show the paint) a moment later
  useEffect(() => {
    const s = scene.current;
    if (!s || !product.paint || !doc.paint) return;
    s.setPaint(doc.paint);
    const t = setTimeout(() => s.model && s.product === product && setViewMeta(makeViewMeta(s, product, doc.options)), 180);
    return () => clearTimeout(t);
  }, [doc.paint]); // eslint-disable-line react-hooks/exhaustive-deps

  // Keep the 3D model's graphics in step with the panels (once per frame at most)
  useEffect(() => {
    const s = scene.current;
    if (!s || building) return;
    const raf = requestAnimationFrame(() => {
      for (const v of product.views) {
        const meta = viewMeta[v.id];
        if (!meta) continue;
        const p = doc.panels[v.id];
        if (!panelHasContent(p)) {
          s.setViewTexture(v.id, null);
          continue;
        }
        let c = texCanvases.current[v.id];
        const W = meta.aspect >= 1 ? TEXTURE_SIDE : Math.round(TEXTURE_SIDE * meta.aspect);
        const H = meta.aspect >= 1 ? Math.round(TEXTURE_SIDE / meta.aspect) : TEXTURE_SIDE;
        if (!c || c.width !== W || c.height !== H) {
          c = document.createElement('canvas');
          c.width = W;
          c.height = H;
          texCanvases.current[v.id] = c;
        }
        renderPanel(c.getContext('2d'), p, W, H, assets);
        s.setViewTexture(v.id, c);
      }
    });
    return () => cancelAnimationFrame(raf);
  }, [doc.panels, assets, viewMeta, building, product]);

  // A view that doesn't exist on the new product: go to its first side
  useEffect(() => {
    if (!product.views.some((v) => v.id === activeView)) setActiveView(product.views[0].id);
  }, [product, activeView]);

  // Reviewing: the live 3D canvas moves into the full-screen overlay (and back after). Moving the
  // element keeps the WebGL view as it is. The overlay is on <body> because the page's transition
  // transform would trap a fixed overlay under the nav.
  useLayoutEffect(() => {
    const c = canvas3d.current;
    if (!reviewing || !c || !reviewStage.current) return;
    reviewStage.current.prepend(c);
    scene.current?.frameModel();
    return () => {
      stageHome.current?.prepend(c);
      scene.current?.resize();
    };
  }, [reviewing]);

  /* ── Editing ── */
  const change = useCallback((id, patch) => dispatch({ type: 'updateLayer', view: activeView, id, patch, live: true }), [activeView]);
  const beginEdit = useCallback(() => (editStart.current = hist.doc), [hist.doc]);
  const commit = useCallback(() => {
    dispatch({ type: 'commit', from: editStart.current });
    editStart.current = null;
  }, []);
  // Changes from the side panel's sliders: live while sliding, one undo step when let go
  const setProp = useCallback(
    (patch, { live = false } = {}) => {
      if (!selected) return;
      if (live && !editStart.current) editStart.current = hist.doc;
      dispatch({ type: 'updateLayer', view: activeView, id: selected.id, patch, live: live || !!editStart.current });
      if (!live && editStart.current) commit();
    },
    [selected, activeView, hist.doc, commit],
  );

  async function addFiles(fileList) {
    setProblem('');
    const { ok, problems } = checkFiles([...fileList], Object.values(entries.current));
    const errors = [...problems];
    for (const file of ok) {
      try {
        const { asset, entry } = await loadImageFile(file);
        entries.current[asset.id] = entry;
        dispatch({ type: 'addAsset', asset });
        // Put it straight onto the side being worked on
        if (view) {
          const layer = imageLayer(asset, view.aspect);
          dispatch({ type: 'addLayer', view: activeView, layer });
          setSelectedId(layer.id);
        }
      } catch (err) {
        errors.push(err.message);
      }
    }
    setAssetVersion((v) => v + 1);
    if (errors.length) setProblem(errors.join(' '));
  }

  function placeAsset(asset) {
    if (!view) return;
    const layer = imageLayer(asset, view.aspect);
    dispatch({ type: 'addLayer', view: activeView, layer });
    setSelectedId(layer.id);
  }

  function removeAsset(asset) {
    const used = Object.values(doc.panels).some((p) => p.layers.some((l) => l.asset === asset.id));
    if (used && !window.confirm(`Remove ${asset.name}? It will also be taken off every side it's on.`)) return;
    dispatch({ type: 'removeAsset', id: asset.id });
    // The file stays in memory so undo still works; it's just not sent if unused
  }

  function addLayer(layer) {
    dispatch({ type: 'addLayer', view: activeView, layer });
    setSelectedId(layer.id);
  }

  function pickProduct(id) {
    if (id === doc.product) return;
    const designed = Object.values(doc.panels).some((p) => p.layers.length);
    if (designed && !window.confirm('Switch product? The sides you designed will be cleared. Your pictures stay.')) return;
    const next = newDoc(id, doc);
    dispatch({ type: 'reset', doc: next });
    setActiveView(findMockupProduct(id).views[0].id);
    setSelectedId(null);
    setSent(false);
  }

  // Keyboard: Delete, arrows to nudge, Ctrl/Cmd+Z / Shift+Z / Y, Ctrl+D duplicate
  useEffect(() => {
    const onKey = (e) => {
      const t = e.target;
      if (reviewing || (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable))) return;
      const mod = e.metaKey || e.ctrlKey;
      if (mod && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        dispatch({ type: e.shiftKey ? 'redo' : 'undo' });
        return;
      }
      if (mod && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        dispatch({ type: 'redo' });
        return;
      }
      if (!selected || selected.locked) return;
      if (e.key === 'Delete' || e.key === 'Backspace') {
        e.preventDefault();
        dispatch({ type: 'removeLayer', view: activeView, id: selected.id });
        setSelectedId(null);
      } else if (mod && e.key.toLowerCase() === 'd') {
        e.preventDefault();
        const id = newId();
        dispatch({ type: 'duplicateLayer', view: activeView, id: selected.id, newId: id });
        setSelectedId(id);
      } else if (e.key.startsWith('Arrow')) {
        e.preventDefault();
        const step = e.shiftKey ? 0.02 : 0.002;
        const dx = e.key === 'ArrowLeft' ? -step : e.key === 'ArrowRight' ? step : 0;
        const dy = e.key === 'ArrowUp' ? -step : e.key === 'ArrowDown' ? step : 0;
        dispatch({ type: 'updateLayer', view: activeView, id: selected.id, patch: { x: selected.x + dx, y: selected.y + dy } });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected, activeView, reviewing]);

  // Warn before leaving with unsent work
  const hasWork = Object.values(doc.panels).some((p) => p.layers.length);
  useEffect(() => {
    if (!hasWork || sent) return;
    const onLeave = (e) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', onLeave);
    return () => window.removeEventListener('beforeunload', onLeave);
  }, [hasWork, sent]);

  const designedViews = product.views.filter((v) => panelHasContent(doc.panels[v.id]));
  const usedAssetIds = new Set(Object.values(doc.panels).flatMap((p) => p.layers.map((l) => l.asset).filter(Boolean)));
  const details = productDetails(product, doc);

  /** Everything the review step needs to send: full-size sides, snapshots, original files. */
  const prepareSend = useCallback(() => {
    const s = scene.current;
    const views = designedViews.map((v) => ({
      id: v.id,
      label: v.label,
      canvas: panelCanvas(doc.panels[v.id], viewMeta[v.id].aspect, assets, 2048),
    }));
    const shots = s.angles().map((a) => ({ id: a.id, label: a.label, dataUrl: s.snapshot(a.id, 1600, 1000) }));
    const originals = doc.assets.filter((a) => usedAssetIds.has(a.id)).map((a) => entries.current[a.id]?.file).filter(Boolean);
    const design = {
      version: 1,
      product: doc.product,
      options: doc.options,
      paint: doc.paint,
      assets: doc.assets.filter((a) => usedAssetIds.has(a.id)),
      panels: doc.panels,
      views: Object.fromEntries(product.views.map((v) => [v.id, { inches: viewMeta[v.id]?.inches || null }])),
    };
    return { views, shots, originals, design };
  }, [designedViews, doc, viewMeta, assets, product, usedAssetIds]);

  const otherSide = activeView === 'left' ? 'right' : activeView === 'right' ? 'left' : activeView === 'front' && product.views.some((v) => v.id === 'back') && !product.paint ? 'back' : activeView === 'back' && !product.paint ? 'front' : null;
  const angles = scene.current?.angles() || [];

  return (
    <div className="studio studio-scope">
      {/* Step 1: product */}
      <section className="studio__products" aria-label="Pick a product">
        <h2 className="studio__step">
          <span>1</span> Pick a product
        </h2>
        <div className="studio__product-list" role="radiogroup">
          {MOCKUP_PRODUCTS.map((p) => (
            <button
              key={p.id}
              type="button"
              role="radio"
              aria-checked={p.id === doc.product}
              className={`studio__product${p.id === doc.product ? ' is-active' : ''}`}
              onClick={() => pickProduct(p.id)}
            >
              <strong>{p.label}</strong>
              <small>{p.blurb}</small>
            </button>
          ))}
        </div>
        <ProductOptions product={product} doc={doc} dispatch={dispatch} />
      </section>

      <div className="studio__work">
        {/* Left: pictures and layers */}
        <aside className="studio__side studio__side--left">
          <section className="studio-card">
            <h2 className="studio__step">
              <span>2</span> Your pictures
            </h2>
            <div
              className="studio-drop"
              onDragOver={(e) => {
                e.preventDefault();
                e.currentTarget.classList.add('is-over');
              }}
              onDragLeave={(e) => e.currentTarget.classList.remove('is-over')}
              onDrop={(e) => {
                e.preventDefault();
                e.currentTarget.classList.remove('is-over');
                addFiles(e.dataTransfer.files);
              }}
            >
              <button type="button" className="studio-btn studio-btn--primary" onClick={() => fileInput.current?.click()} disabled={doc.assets.length >= MOCKUP_LIMITS.maxImages}>
                Upload pictures
              </button>
              <p>or drop them here · PNG, JPG, WebP or SVG · up to {MOCKUP_LIMITS.maxImages}</p>
              <input
                ref={fileInput}
                type="file"
                accept={ACCEPT}
                multiple
                hidden
                onChange={(e) => {
                  addFiles(e.target.files);
                  e.target.value = '';
                }}
              />
            </div>
            {problem && (
              <p className="studio__problem" role="alert">
                {problem}
              </p>
            )}
            {doc.assets.length > 0 && (
              <ul className="studio-assets">
                {doc.assets.map((a) => (
                  <li key={a.id}>
                    <button type="button" className="studio-assets__add" onClick={() => placeAsset(a)} title={`Add ${a.name} to the ${view?.label || 'panel'}`}>
                      {entries.current[a.id] && <img src={entries.current[a.id].url} alt="" />}
                      <span className="visually-hidden">Add {a.name}</span>
                    </button>
                    <button type="button" className="studio-assets__remove" onClick={() => removeAsset(a)} aria-label={`Remove ${a.name}`}>
                      ×
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <p className="studio__hint">
              {doc.assets.length}/{MOCKUP_LIMITS.maxImages} pictures. Click one to add it again.
            </p>
            <div className="studio__add-row">
              <button type="button" className="studio-btn" onClick={() => addLayer(textLayer())}>
                + Text
              </button>
              <button type="button" className="studio-btn" onClick={() => addLayer(shapeLayer('rect'))}>
                + Stripe
              </button>
              <button type="button" className="studio-btn" onClick={() => addLayer(shapeLayer('ellipse'))}>
                + Circle
              </button>
            </div>
          </section>

          <section className="studio-card">
            <h2 className="studio-card__title">Layers on {view?.label || 'this side'}</h2>
            <LayerList
              layers={panel.layers}
              assets={doc.assets}
              selectedId={selectedId}
              onSelect={setSelectedId}
              onToggle={(id, key, value) => dispatch({ type: 'updateLayer', view: activeView, id, patch: { [key]: value } })}
              onMove={(id, dir) => dispatch({ type: 'moveLayer', view: activeView, id, dir })}
            />
          </section>
        </aside>

        {/* Middle: the panel being designed */}
        <section className="studio__center" aria-label="Design area">
          <h2 className="studio__step">
            <span>3</span> Design each side
          </h2>
          <div className="studio__views" role="tablist">
            {product.views.map((v) => (
              <button
                key={v.id}
                type="button"
                role="tab"
                aria-selected={v.id === activeView}
                className={`studio__view${v.id === activeView ? ' is-active' : ''}`}
                onClick={() => {
                  setActiveView(v.id);
                  setSelectedId(null);
                }}
              >
                {v.label}
                {panelHasContent(doc.panels[v.id]) && <span className="studio__dot" aria-label="(designed)" />}
              </button>
            ))}
          </div>

          <div className="studio__canvas-box">
            {view && !building ? (
              <PanelCanvas
                panel={panel}
                view={view}
                assets={assets}
                selectedId={selectedId}
                onSelect={setSelectedId}
                onChange={change}
                onBeginEdit={beginEdit}
                onCommit={commit}
                paint={doc.paint}
              />
            ) : (
              <p className="studio__loading">{webglFailed ? '' : 'Setting up the product…'}</p>
            )}
          </div>

          <div className="studio__toolbar">
            <button type="button" className="studio-btn studio-btn--small" onClick={() => dispatch({ type: 'undo' })} disabled={!hist.past.length}>
              ↶ Undo
            </button>
            <button type="button" className="studio-btn studio-btn--small" onClick={() => dispatch({ type: 'redo' })} disabled={!hist.future.length}>
              ↷ Redo
            </button>
            <span className="studio__toolbar-gap" />
            {otherSide && panelHasContent(panel) && (
              <button
                type="button"
                className="studio-btn studio-btn--small"
                onClick={() => {
                  const target = product.views.find((v) => v.id === otherSide);
                  if (panelHasContent(doc.panels[otherSide]) && !window.confirm(`Replace what's on the ${target.label}?`)) return;
                  dispatch({ type: 'copyPanel', from: activeView, to: otherSide, mirror: !!product.paint });
                }}
              >
                Copy to {product.views.find((v) => v.id === otherSide)?.label}
              </button>
            )}
            {panelHasContent(panel) && (
              <button
                type="button"
                className="studio-btn studio-btn--small studio-btn--quiet"
                onClick={() => {
                  if (window.confirm(`Clear everything on the ${view?.label}?`)) {
                    dispatch({ type: 'clearPanel', view: activeView });
                    setSelectedId(null);
                  }
                }}
              >
                Clear side
              </button>
            )}
          </div>
          {product.paint && (
            <p className="studio__hint studio__hint--center">The shaded parts (windows, wheels, trim) don't get graphics. Spin the model to check every side.</p>
          )}
        </section>

        {/* Right: settings for the selected layer, and the live 3D view */}
        <aside className="studio__side studio__side--right">
          <section className="studio-card">
            <Properties
              layer={selected}
              asset={selected?.asset ? doc.assets.find((a) => a.id === selected.asset) : null}
              panel={panel}
              viewLabel={view?.label}
              onChange={setProp}
              onBackground={(color) => dispatch({ type: 'setBackground', view: activeView, color })}
              onAction={(action) => {
                if (!selected) return;
                if (action === 'delete') {
                  dispatch({ type: 'removeLayer', view: activeView, id: selected.id });
                  setSelectedId(null);
                } else if (action === 'duplicate') {
                  const id = newId();
                  dispatch({ type: 'duplicateLayer', view: activeView, id: selected.id, newId: id });
                  setSelectedId(id);
                } else {
                  dispatch({ type: 'moveLayer', view: activeView, id: selected.id, dir: action });
                }
              }}
              onEndSlide={commit}
            />
          </section>
        </aside>
      </div>

      {/* The 3D preview: a card on the page, full screen while reviewing */}
      <section className="studio__preview" aria-label="3D preview">
        <div className="studio__preview-head">
          <h2 className="studio__step">
            <span>4</span> See it in 3D
          </h2>
          <div className="studio__angles">
            {angles.map((a) => (
              <button key={a.id} type="button" className="studio-btn studio-btn--small" onClick={() => scene.current?.frameModel(a.id)}>
                {a.label}
              </button>
            ))}
          </div>
        </div>
        <div className="studio__stage" ref={stageHome}>
          <canvas ref={canvas3d} className="studio__3d" aria-label="3D preview of your design. Drag to spin, scroll or pinch to zoom." />
          {webglFailed && (
            <p className="studio__problem studio__stage-note">This browser can't show the 3D preview. You can still design each side and send it to the team.</p>
          )}
          {building && !webglFailed && <p className="studio__stage-note">Loading…</p>}
          <p className="studio__stage-hint">Drag to spin · scroll or pinch to zoom</p>
        </div>
        {!reviewing && (
          <div className="studio__send-row">
            <p className="studio__hint">{designedViews.length ? `Designed: ${designedViews.map((v) => v.label).join(', ')}` : 'Add a picture or some text to get started.'}</p>
            <button type="button" className="studio-btn studio-btn--primary studio-btn--big" disabled={!designedViews.length || building} onClick={() => setReviewing(true)}>
              Review &amp; send to the team
            </button>
          </div>
        )}
      </section>

      {reviewing &&
        createPortal(
          <div className="studio-scope studio-review-overlay">
            <section className="studio-review-overlay__stage" aria-label="3D view of your mockup">
              <div className="studio__preview-head">
                <h2 className="studio__step">Your {product.label.toLowerCase()}</h2>
                <div className="studio__angles">
                  {angles.map((a) => (
                    <button key={a.id} type="button" className="studio-btn studio-btn--small" onClick={() => scene.current?.frameModel(a.id)}>
                      {a.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="studio__stage studio__stage--full" ref={reviewStage}>
                <p className="studio__stage-hint">Drag to spin · scroll or pinch to zoom</p>
              </div>
            </section>
            <ReviewPanel
              productLabel={product.label}
              details={details}
              designedViews={designedViews}
              prepareSend={prepareSend}
              onClose={() => setReviewing(false)}
              onSent={() => setSent(true)}
              onNew={() => {
                dispatch({ type: 'reset', doc: newDoc(doc.product, doc) });
                setSelectedId(null);
                setSent(false);
                setReviewing(false);
              }}
            />
          </div>,
          document.body,
        )}
    </div>
  );
}

function ProductOptions({ product, doc, dispatch }) {
  if (product.id === 'sticker') {
    const { w, h } = stickerSize(doc.options.shape, doc.options.size);
    return (
      <div className="studio__options">
        <label>
          Shape
          <select value={doc.options.shape} onChange={(e) => dispatch({ type: 'setOptions', options: { shape: e.target.value } })}>
            {product.shapes.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
        <label>
          Size
          <select value={doc.options.size} onChange={(e) => dispatch({ type: 'setOptions', options: { size: Number(e.target.value) } })}>
            {product.sizes.map((n) => (
              <option key={n} value={n}>
                {n}" across
              </option>
            ))}
          </select>
        </label>
        <span className="studio__hint">
          {w}" × {h}"
        </span>
      </div>
    );
  }
  if (product.paint) {
    return (
      <div className="studio__options">
        <span className="studio__options-label">Paint colour</span>
        {['#f2f2f0', '#1f1f1f', '#8a8f96', '#1d2733', '#9b1c1c', '#1f4e8c', '#2f5d3a'].map((c) => (
          <button
            key={c}
            type="button"
            className={`studio-swatch${doc.paint === c ? ' is-active' : ''}`}
            style={{ background: c }}
            onClick={() => dispatch({ type: 'setPaint', color: c })}
            aria-label={`Paint ${c}`}
          />
        ))}
        <label className="studio-swatch studio-swatch--custom" title="Any colour">
          <input type="color" value={doc.paint || '#ffffff'} onChange={(e) => dispatch({ type: 'setPaint', color: e.target.value, live: true })} />
          <span className="visually-hidden">Pick any paint colour</span>
        </label>
      </div>
    );
  }
  return null;
}

/** Template + mask for every side, plus its real size. */
function makeViewMeta(s, product, options) {
  const out = {};
  for (const v of product.views) {
    const size = s.viewSize(v.id);
    if (!size) continue;
    const t = s.renderTemplate(v.id, 1400);
    let inches = { w: Math.round(size.w * M_TO_IN), h: Math.round(size.h * M_TO_IN) };
    if (product.size?.w) inches = { w: product.size.w, h: product.size.h };
    if (product.id === 'sticker') inches = stickerSize(options.shape, options.size);
    out[v.id] = { id: v.id, label: v.label, aspect: size.w / size.h, inches, template: t.template, mask: t.mask };
  }
  return out;
}

function productDetails(product, doc) {
  if (product.id === 'sticker') {
    const { w, h } = stickerSize(doc.options.shape, doc.options.size);
    const shape = product.shapes.find((s) => s.id === doc.options.shape)?.label;
    return `${shape}, ${w}" × ${h}"`;
  }
  if (product.paint) return `paint ${doc.paint}`;
  if (product.size?.w) return `${product.size.w}" × ${product.size.h}"`;
  return '';
}
