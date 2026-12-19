// The layers on the current side, top layer first (like Photoshop/Canva): select, hide, lock, reorder.
export default function LayerList({ layers, assets, selectedId, onSelect, onToggle, onMove }) {
  if (!layers.length) return <p className="studio__hint">Nothing on this side yet.</p>;
  const name = (l) =>
    l.kind === 'image' ? assets.find((a) => a.id === l.asset)?.name || 'Picture' : l.kind === 'text' ? `“${(l.text || '').split('\n')[0].slice(0, 28)}”` : l.shape === 'ellipse' ? 'Circle' : 'Stripe';
  const top = [...layers].reverse();
  return (
    <ol className="studio-layers">
      {top.map((l, i) => (
        <li key={l.id} className={`studio-layers__item${l.id === selectedId ? ' is-selected' : ''}${l.hidden ? ' is-hidden' : ''}`}>
          <button type="button" className="studio-layers__name" onClick={() => onSelect(l.id)} title={name(l)}>
            <span className="studio-layers__kind" aria-hidden="true">
              {l.kind === 'image' ? '▣' : l.kind === 'text' ? 'T' : '■'}
            </span>
            {name(l)}
          </button>
          <button type="button" className="studio-layers__icon" onClick={() => onMove(l.id, 1)} disabled={i === 0} aria-label="Move up">
            ↑
          </button>
          <button type="button" className="studio-layers__icon" onClick={() => onMove(l.id, -1)} disabled={i === top.length - 1} aria-label="Move down">
            ↓
          </button>
          <button type="button" className="studio-layers__icon" onClick={() => onToggle(l.id, 'hidden', !l.hidden)} aria-label={l.hidden ? 'Show' : 'Hide'} aria-pressed={l.hidden} title={l.hidden ? 'Show' : 'Hide'}>
            {l.hidden ? '◌' : '◉'}
          </button>
          <button type="button" className="studio-layers__icon" onClick={() => onToggle(l.id, 'locked', !l.locked)} aria-label={l.locked ? 'Unlock' : 'Lock'} aria-pressed={l.locked} title={l.locked ? 'Unlock' : 'Lock'}>
            {l.locked ? '🔒' : '🔓'}
          </button>
        </li>
      ))}
    </ol>
  );
}
