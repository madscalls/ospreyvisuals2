import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { findMockupProduct } from '../data/mockupProducts.js';

// Mockups: what customers designed in the Mockup Studio (/design). The list shows the newest first;
// opening one shows it in 3D with the customer's note, its status, and the team's pinned notes.
import './MockupsTab.css';

const MockupViewer = lazy(() => import('./MockupViewer.jsx'));

export const STATUS_LABELS = {
  new: 'New',
  reviewing: 'Looking at it',
  changes: 'Needs changes',
  approved: 'Approved',
  done: 'Done',
};

const fmtDate = (iso) =>
  new Date(iso).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' });
const fmtSize = (b) => (b > 1048576 ? `${(b / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1024))} KB`);
const productLabel = (id) => findMockupProduct(id)?.label || id;

export default function MockupsTab({ api, notify, onAuthError, openId, onOpen }) {
  const [list, setList] = useState(null);

  const handle = useCallback(
    (err) => {
      if (err.status === 401) onAuthError();
      else notify(err.message || 'Something went wrong.', 'error');
    },
    [notify, onAuthError],
  );

  const load = useCallback(async () => {
    try {
      setList((await api.mockups()).mockups);
    } catch (err) {
      handle(err);
      setList((l) => l || []);
    }
  }, [api, handle]);

  useEffect(() => {
    load();
  }, [load]);

  if (openId) {
    return (
      <MockupDetail
        api={api}
        id={openId}
        onBack={() => {
          onOpen(null);
          load();
        }}
        onDeleted={() => {
          onOpen(null);
          setList((l) => (l || []).filter((m) => m.id !== openId));
          notify('Mockup deleted.');
        }}
        notify={notify}
        handle={handle}
      />
    );
  }

  return (
    <section className="admin-mockups" aria-labelledby="mockups-title">
      <div className="admin-portfolio__head">
        <h1 id="mockups-title">Mockups</h1>
        <p className="admin__note">
          Designs customers made in the <a href="/design">Mockup Studio</a> and sent to the team. Each one also arrives by email at
          ospreyvisualsfl@gmail.com. Open one to spin it in 3D and pin notes for each other.
        </p>
        <button type="button" className="admin-btn admin-btn--small admin-quotes__refresh" onClick={load}>
          Refresh
        </button>
      </div>

      {list === null ? (
        <p className="admin__note">Loading…</p>
      ) : list.length === 0 ? (
        <p className="admin__empty">No mockups yet. When a customer sends one from the Mockup Studio, it shows up here.</p>
      ) : (
        <ol className="admin-mockups__list">
          {list.map((m) => (
            <li key={m.id}>
              <button type="button" className="admin-mockups__card" onClick={() => onOpen(m.id)}>
                {m.thumb ? <img src={m.thumb} alt="" loading="lazy" /> : <span className="admin-mockups__nothumb" />}
                <span className="admin-mockups__info">
                  <span className={`admin-status admin-status--${m.status}`}>{STATUS_LABELS[m.status] || m.status}</span>
                  <strong>
                    {m.customer.name}
                    {m.customer.business ? ` · ${m.customer.business}` : ''}
                  </strong>
                  <span className="admin__note">
                    {productLabel(m.product)} · {fmtDate(m.createdAt)}
                    {m.pinCount ? ` · ${m.pinCount} note${m.pinCount === 1 ? '' : 's'}` : ''}
                  </span>
                  {m.note && <span className="admin-mockups__excerpt">“{m.note.slice(0, 120)}{m.note.length > 120 ? '…' : ''}”</span>}
                </span>
              </button>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

function MockupDetail({ api, id, onBack, onDeleted, notify, handle }) {
  const [m, setM] = useState(null);
  const [pinning, setPinning] = useState(false);
  const [draft, setDraft] = useState(null); // { point, normal } waiting for its text
  const [draftText, setDraftText] = useState('');
  const [generalText, setGeneralText] = useState('');
  const [activePin, setActivePin] = useState(null);
  const [staffNote, setStaffNote] = useState('');
  const [armed, setArmed] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let live = true;
    api
      .mockup(id)
      .then(({ mockup }) => {
        if (!live) return;
        setM(mockup);
        setStaffNote(mockup.staffNote || '');
      })
      .catch((err) => {
        handle(err);
        onBack();
      });
    return () => {
      live = false;
    };
  }, [api, id]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!m) return <p className="admin__note">Loading…</p>;

  async function update(changes, message) {
    try {
      const { mockup } = await api.updateMockup(id, changes);
      setM((old) => ({ ...old, status: mockup.status, staffNote: mockup.staffNote, updatedBy: mockup.updatedBy, updatedAt: mockup.updatedAt }));
      notify(message);
    } catch (err) {
      handle(err);
    }
  }

  async function savePin(pin) {
    if (!pin.text.trim()) return;
    setBusy(true);
    try {
      const { pins } = await api.addPin(id, pin);
      setM((old) => ({ ...old, pins }));
      setActivePin(pins[pins.length - 1].id);
      setDraft(null);
      setDraftText('');
      setGeneralText('');
      setPinning(false);
      notify('Note added.');
    } catch (err) {
      handle(err);
    } finally {
      setBusy(false);
    }
  }

  async function deletePin(pinId) {
    try {
      const { pins } = await api.removePin(id, pinId);
      setM((old) => ({ ...old, pins }));
    } catch (err) {
      handle(err);
    }
  }

  async function remove() {
    try {
      await api.deleteMockup(id);
      onDeleted();
    } catch (err) {
      handle(err);
    }
  }

  const shots = m.files.filter((f) => f.kind === 'shot');
  const views = m.files.filter((f) => f.kind === 'view');
  const originals = m.files.filter((f) => f.kind === 'original');
  const product = findMockupProduct(m.product);
  const viewLabel = (v) => product?.views.find((x) => x.id === v)?.label || v;

  return (
    <section className="admin-mockup" aria-labelledby="mockup-title">
      <button type="button" className="admin-link admin-mockup__back" onClick={onBack}>
        ← All mockups
      </button>
      <header className="admin-mockup__head">
        <div>
          <h1 id="mockup-title">
            {productLabel(m.product)} for {m.customer.name}
          </h1>
          <p className="admin__note">
            Sent {fmtDate(m.createdAt)}
            {m.details ? ` · ${m.details}` : ''}
          </p>
        </div>
        <label className="admin-mockup__status">
          Status
          <select value={m.status} onChange={(e) => update({ status: e.target.value }, `Marked “${STATUS_LABELS[e.target.value]}”.`)}>
            {Object.entries(STATUS_LABELS).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
        </label>
      </header>

      <div className="admin-mockup__grid">
        <div className="admin-mockup__view">
          <Suspense fallback={<p className="admin__note">Loading 3D…</p>}>
            <MockupViewer
              mockup={m}
              pins={m.pins}
              pinning={pinning}
              activePin={activePin}
              onPinClick={setActivePin}
              onPick={(hit) => {
                setDraft(hit);
                setDraftText('');
              }}
            />
          </Suspense>
          <div className="admin-mockup__pinbar">
            <button type="button" className={`admin-btn${pinning ? ' admin-btn--primary' : ''}`} onClick={() => (setPinning((p) => !p), setDraft(null))}>
              {pinning ? 'Cancel pin' : '📍 Pin a note on the model'}
            </button>
            {pinning && !draft && <span className="admin__note">Click the spot on the model the note is about.</span>}
          </div>
          {draft && (
            <form
              className="admin-mockup__draft"
              onSubmit={(e) => {
                e.preventDefault();
                savePin({ text: draftText, point: draft.point, normal: draft.normal });
              }}
            >
              <label>
                New note for this spot
                <textarea autoFocus rows={2} maxLength={1000} value={draftText} onChange={(e) => setDraftText(e.target.value)} placeholder="e.g. Logo needs to move up 4 inches, clear of the door handle" />
              </label>
              <div className="admin-mockup__row">
                <button type="submit" className="admin-btn admin-btn--primary" disabled={busy || !draftText.trim()}>
                  Save note
                </button>
                <button type="button" className="admin-btn" onClick={() => setDraft(null)}>
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>

        <aside className="admin-mockup__side">
          <div className="admin__panel admin-mockup__box">
            <h2>Customer</h2>
            <p>
              <strong>{m.customer.name}</strong>
              {m.customer.business && <> · {m.customer.business}</>}
              <br />
              <a href={`mailto:${m.customer.email}?subject=${encodeURIComponent(`Your ${productLabel(m.product).toLowerCase()} mockup`)}`}>{m.customer.email}</a>
              {m.customer.phone && (
                <>
                  {' · '}
                  <a href={`tel:${m.customer.phone.replace(/[^\d+]/g, '')}`}>{m.customer.phone}</a>
                </>
              )}
            </p>
            <h3>Their note</h3>
            <p className="admin-mockup__quote">{m.note || <span className="admin__note">No note.</span>}</p>
          </div>

          <div className="admin__panel admin-mockup__box">
            <h2>Team notes</h2>
            {m.pins.length === 0 && <p className="admin__note">No notes yet. Pin one on the model, or add a general note below.</p>}
            <ol className="admin-mockup__pins">
              {m.pins.map((p, i) => (
                <li key={p.id} className={activePin === p.id ? 'is-active' : ''}>
                  <button type="button" className="admin-mockup__pin-n" onClick={() => setActivePin(p.id)} aria-label={p.point ? `Show pin ${i + 1}` : 'General note'}>
                    {p.point ? i + 1 : '•'}
                  </button>
                  <div>
                    <p>{p.text}</p>
                    <p className="admin__note">
                      {p.author.split('@')[0]} · {fmtDate(p.at)}
                    </p>
                  </div>
                  <button type="button" className="admin-btn admin-btn--small admin-btn--quiet" onClick={() => deletePin(p.id)} aria-label="Delete note">
                    ×
                  </button>
                </li>
              ))}
            </ol>
            <form
              className="admin-mockup__general"
              onSubmit={(e) => {
                e.preventDefault();
                savePin({ text: generalText });
              }}
            >
              <textarea rows={2} maxLength={1000} value={generalText} onChange={(e) => setGeneralText(e.target.value)} placeholder="General note (not pinned to a spot)" />
              <button type="submit" className="admin-btn admin-btn--small" disabled={busy || !generalText.trim()}>
                Add note
              </button>
            </form>
            <label className="admin-mockup__staff">
              Summary for the job
              <textarea rows={2} maxLength={4000} value={staffNote} onChange={(e) => setStaffNote(e.target.value)} placeholder="e.g. Quoted $1,850, install Tue" />
            </label>
            {staffNote !== (m.staffNote || '') && (
              <button type="button" className="admin-btn admin-btn--small admin-btn--primary" onClick={() => update({ staffNote }, 'Saved.')}>
                Save summary
              </button>
            )}
            {m.updatedBy && <p className="admin__note">Last change by {m.updatedBy.split('@')[0]}, {fmtDate(m.updatedAt)}</p>}
          </div>
        </aside>
      </div>

      <div className="admin__panel admin-mockup__files">
        <h2>Files</h2>
        {shots.length > 0 && (
          <>
            <h3>3D snapshots</h3>
            <div className="admin-mockup__thumbs">
              {shots.map((f) => (
                <a key={f.key} href={f.url} target="_blank" rel="noreferrer">
                  <img src={f.url} alt={f.name} loading="lazy" />
                </a>
              ))}
            </div>
          </>
        )}
        <h3>Each side, full size (PNG)</h3>
        <div className="admin-mockup__thumbs admin-mockup__thumbs--sides">
          {views.map((f) => (
            <a key={f.key} href={f.url} target="_blank" rel="noreferrer" className="admin-mockup__side-file">
              <img src={f.url} alt="" loading="lazy" />
              <span>{viewLabel(f.view)}</span>
            </a>
          ))}
        </div>
        <h3>Customer's own pictures</h3>
        {originals.length === 0 ? (
          <p className="admin__note">None (text and shapes only).</p>
        ) : (
          <ul className="admin-mockup__originals">
            {originals.map((f) => (
              <li key={f.key}>
                <a href={`${f.url}?download`}>{f.name}</a> <span className="admin__note">({fmtSize(f.size)})</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="admin-mockup__danger">
        {armed ? (
          <>
            <span>Delete this mockup and all its files for good?</span>
            <button type="button" className="admin-btn admin-btn--danger" onClick={remove}>
              Yes, delete
            </button>
            <button type="button" className="admin-btn" onClick={() => setArmed(false)}>
              Keep it
            </button>
          </>
        ) : (
          <button type="button" className="admin-btn admin-btn--quiet" onClick={() => setArmed(true)}>
            Delete mockup…
          </button>
        )}
      </div>
    </section>
  );
}
