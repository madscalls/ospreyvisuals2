import { FONTS } from './render.js';

/*
  Settings for the selected layer: size, rotation, see-through, flip, white-background removal,
  text options, order. With nothing selected: the side's background colour.
*/
const SWATCHES = ['#ffffff', '#1f1f1f', '#e8641b', '#f4c430', '#1f4e8c', '#2f8f4e', '#c62828', '#7b3fa0'];

export default function Properties({ layer, asset, panel, viewLabel, onChange, onBackground, onAction, onEndSlide }) {
  if (!layer) {
    return (
      <div className="studio-props">
        <h2 className="studio-card__title">{viewLabel || 'This side'}</h2>
        <p className="studio__hint">Click a picture or text on the panel to change it.</p>
        <div className="studio-field">
          <span className="studio-field__label">Background colour</span>
          <div className="studio-swatches">
            <button type="button" className={`studio-swatch studio-swatch--none${!panel.background ? ' is-active' : ''}`} onClick={() => onBackground(null)} aria-label="No background (paint shows through)" title="None" />
            {SWATCHES.map((c) => (
              <button key={c} type="button" className={`studio-swatch${panel.background === c ? ' is-active' : ''}`} style={{ background: c }} onClick={() => onBackground(c)} aria-label={`Background ${c}`} />
            ))}
            <label className="studio-swatch studio-swatch--custom" title="Any colour">
              <input type="color" value={panel.background || '#ffffff'} onChange={(e) => onBackground(e.target.value)} />
              <span className="visually-hidden">Pick any background colour</span>
            </label>
          </div>
        </div>
      </div>
    );
  }

  // Sliders: live while dragging, one undo step on release
  const slide = (key, scale = 1) => ({
    onChange: (e) => onChange({ [key]: Number(e.target.value) / scale }, { live: true }),
    onPointerUp: onEndSlide,
    onKeyUp: onEndSlide,
    onBlur: onEndSlide,
  });

  const title = layer.kind === 'image' ? asset?.name || 'Picture' : layer.kind === 'text' ? 'Text' : layer.shape === 'ellipse' ? 'Circle' : 'Stripe';

  return (
    <div className="studio-props">
      <h2 className="studio-card__title" title={title}>
        {title}
      </h2>

      {layer.locked && <p className="studio__hint">Locked. Unlock it in the layer list to move or change it.</p>}

      <fieldset disabled={layer.locked} className="studio-props__fields">
        {layer.kind === 'text' && (
          <>
            <label className="studio-field">
              <span className="studio-field__label">Text</span>
              <textarea rows={2} value={layer.text} maxLength={200} onChange={(e) => onChange({ text: e.target.value })} />
            </label>
            <label className="studio-field">
              <span className="studio-field__label">Font</span>
              <select value={layer.font} onChange={(e) => onChange({ font: e.target.value })}>
                {FONTS.map((f) => (
                  <option key={f.id} value={f.id} style={{ fontFamily: f.css }}>
                    {f.label}
                  </option>
                ))}
              </select>
            </label>
            <div className="studio-field studio-field--row">
              <button type="button" className={`studio-btn studio-btn--small${layer.bold ? ' is-on' : ''}`} aria-pressed={layer.bold} onClick={() => onChange({ bold: !layer.bold })}>
                <b>B</b>
              </button>
              <button type="button" className={`studio-btn studio-btn--small${layer.italic ? ' is-on' : ''}`} aria-pressed={layer.italic} onClick={() => onChange({ italic: !layer.italic })}>
                <i>I</i>
              </button>
              <ColorPick label="Colour" value={layer.color} onChange={(color) => onChange({ color })} />
            </div>
            <div className="studio-field studio-field--row">
              <label className="studio-check">
                <input type="checkbox" checked={layer.outline} onChange={(e) => onChange({ outline: e.target.checked })} /> Outline
              </label>
              {layer.outline && <ColorPick label="Outline colour" value={layer.outlineColor} onChange={(outlineColor) => onChange({ outlineColor })} />}
            </div>
            {layer.outline && (
              <Range label="Outline thickness" value={Math.round(layer.outlineWidth * 100)} min={1} max={20} {...slide('outlineWidth', 100)} />
            )}
            <Range label="Size" value={Math.round(layer.size * 1000)} min={10} max={600} {...slide('size', 1000)} />
          </>
        )}

        {layer.kind === 'image' && <Range label="Size" value={Math.round(layer.w * 1000)} min={10} max={1500} {...slide('w', 1000)} />}

        {layer.kind === 'shape' && (
          <>
            <ColorPick label="Colour" value={layer.color} onChange={(color) => onChange({ color })} wide />
            <Range label="Width" value={Math.round(layer.w * 1000)} min={5} max={1500} {...slide('w', 1000)} />
            <Range label="Height" value={Math.round(layer.h * 1000)} min={5} max={1500} {...slide('h', 1000)} />
          </>
        )}

        <Range label="Rotate" value={Math.round(layer.rot)} min={-180} max={180} suffix="°" {...slide('rot')} />
        <Range label="See-through" value={Math.round((1 - (layer.opacity ?? 1)) * 100)} min={0} max={95} suffix="%" onChange={(e) => onChange({ opacity: 1 - Number(e.target.value) / 100 }, { live: true })} onPointerUp={onEndSlide} onKeyUp={onEndSlide} onBlur={onEndSlide} />

        <div className="studio-field studio-field--row">
          <button type="button" className={`studio-btn studio-btn--small${layer.flipX ? ' is-on' : ''}`} aria-pressed={layer.flipX} onClick={() => onChange({ flipX: !layer.flipX })}>
            ⇋ Flip
          </button>
          <button type="button" className={`studio-btn studio-btn--small${layer.flipY ? ' is-on' : ''}`} aria-pressed={layer.flipY} onClick={() => onChange({ flipY: !layer.flipY })}>
            ⇵ Flip
          </button>
          <button type="button" className="studio-btn studio-btn--small" onClick={() => onChange({ x: 0.5 })} title="Centre left to right">
            ↔ Centre
          </button>
          <button type="button" className="studio-btn studio-btn--small" onClick={() => onChange({ y: 0.5 })} title="Centre top to bottom">
            ↕ Centre
          </button>
          <button type="button" className="studio-btn studio-btn--small" onClick={() => onChange({ rot: 0 })}>
            Straighten
          </button>
        </div>

        {layer.kind === 'image' && (
          <div className="studio-field studio-field--row">
            <label className="studio-check" title="Makes white areas see-through: handy for logos saved as JPG">
              <input type="checkbox" checked={!!layer.knockout} onChange={(e) => onChange({ knockout: e.target.checked })} /> Remove white background
            </label>
            <button type="button" className="studio-btn studio-btn--small" onClick={() => onChange({ w: 1, x: 0.5 })}>
              Full width
            </button>
          </div>
        )}
      </fieldset>

      <div className="studio-field studio-field--row studio-props__order">
        <button type="button" className="studio-btn studio-btn--small" onClick={() => onAction(1)} disabled={layer.locked}>
          Forward
        </button>
        <button type="button" className="studio-btn studio-btn--small" onClick={() => onAction(-1)} disabled={layer.locked}>
          Backward
        </button>
        <button type="button" className="studio-btn studio-btn--small" onClick={() => onAction('duplicate')}>
          Duplicate
        </button>
        <button type="button" className="studio-btn studio-btn--small studio-btn--danger" onClick={() => onAction('delete')} disabled={layer.locked}>
          Delete
        </button>
      </div>
    </div>
  );
}

function Range({ label, value, min, max, suffix = '', ...handlers }) {
  return (
    <label className="studio-field studio-range">
      <span className="studio-field__label">
        {label} <output>{value}{suffix}</output>
      </span>
      <input type="range" min={min} max={max} value={value} {...handlers} />
    </label>
  );
}

function ColorPick({ label, value, onChange, wide }) {
  return (
    <span className={`studio-colorpick${wide ? ' studio-colorpick--wide' : ''}`}>
      {wide && <span className="studio-field__label">{label}</span>}
      <span className="studio-swatches">
        {SWATCHES.slice(0, wide ? 8 : 4).map((c) => (
          <button key={c} type="button" className={`studio-swatch studio-swatch--sm${value === c ? ' is-active' : ''}`} style={{ background: c }} onClick={() => onChange(c)} aria-label={`${label} ${c}`} />
        ))}
        <label className="studio-swatch studio-swatch--sm studio-swatch--custom" title={label}>
          <input type="color" value={value || '#000000'} onChange={(e) => onChange(e.target.value)} />
          <span className="visually-hidden">{label}</span>
        </label>
      </span>
    </span>
  );
}
