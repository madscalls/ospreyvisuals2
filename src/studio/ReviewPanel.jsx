import { useEffect, useRef, useState } from 'react';
import Turnstile from '../components/ContactForm/Turnstile.jsx';
import { sendMockup, MOCKUPS_ENABLED, TURNSTILE_SITE_KEY } from '../services/mockups.js';
import { MOCKUP_LIMITS } from '../data/mockupProducts.js';
import { CONTACT } from '../data/contact.js';

/*
  The last step: the 3D view goes full screen (spin it, check every side) next to a short form.
  Sending saves the mockup for the team (admin → Mockups) and emails Nick.
*/
export default function ReviewPanel({ productLabel, details, designedViews, prepareSend, onClose, onSent, onNew }) {
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [error, setError] = useState('');
  const [progress, setProgress] = useState(0);
  const [sentTo, setSentTo] = useState('');
  const token = useRef('');
  const [round, setRound] = useState(0);
  const first = useRef(null);

  useEffect(() => {
    first.current?.focus();
    const onKey = (e) => e.key === 'Escape' && status !== 'sending' && onClose();
    window.addEventListener('keydown', onKey);
    document.documentElement.classList.add('studio-review-open');
    return () => {
      window.removeEventListener('keydown', onKey);
      document.documentElement.classList.remove('studio-review-open');
    };
  }, [onClose, status]);

  async function waitForToken() {
    for (let i = 0; i < 60 && !token.current; i++) await new Promise((r) => setTimeout(r, 250));
    if (!token.current) throw Object.assign(new Error('The security check didn’t finish. Please try again.'), { userFacing: true });
  }

  async function onSubmit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const customer = Object.fromEntries(['name', 'email', 'phone', 'business', 'note'].map((k) => [k, String(f.get(k) || '').trim()]));
    setStatus('sending');
    setError('');
    setProgress(0.02);
    try {
      if (TURNSTILE_SITE_KEY) await waitForToken();
      // Let the "Sending…" state paint before the snapshots are rendered
      await new Promise((r) => setTimeout(r, 30));
      const files = prepareSend();
      await sendMockup({ customer, product: files.design.product, productLabel, details, ...files }, token.current, setProgress);
      setSentTo(customer.email);
      setStatus('sent');
      onSent();
    } catch (err) {
      console.error(err);
      setError(err.userFacing ? err.message : `Something went wrong sending your mockup. Please try again, or call us at ${CONTACT.phone}.`);
      setStatus('error');
      token.current = '';
      setRound((n) => n + 1); // a Turnstile token only works once
    }
  }

  return (
    <aside className="studio-review" role="dialog" aria-modal="true" aria-labelledby="studio-review-title">
      <div className="studio-review__inner">
        {status === 'sent' ? (
          <div className="studio-review__done">
            <h2 id="studio-review-title">Sent! 🎉</h2>
            <p>
              Nick and the team have your {productLabel.toLowerCase()} mockup. They'll look it over and get back to you{sentTo ? ` at ${sentTo}` : ''}, usually within a business day.
            </p>
            <p className="studio__hint">Your design is a starting point: they'll tidy it up and send a proper proof before anything is printed.</p>
            <div className="studio-review__actions">
              <button type="button" className="studio-btn" onClick={onClose}>
                Keep looking
              </button>
              <button type="button" className="studio-btn studio-btn--primary" onClick={onNew}>
                Start a new design
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="studio-review__form">
            <button type="button" className="studio-review__close" onClick={onClose} disabled={status === 'sending'} aria-label="Back to editing">
              ← Back to editing
            </button>
            <h2 id="studio-review-title">Send to the team</h2>
            <p className="studio-review__summary">
              <strong>{productLabel}</strong>
              {details && ` · ${details}`}
              <br />
              Sides: {designedViews.map((v) => v.label).join(', ')}
            </p>
            <p className="studio__hint">Spin the model to check it. If it's not quite right, say so below: the team will fix it up for you.</p>

            <label className="studio-field">
              <span className="studio-field__label">Name *</span>
              <input ref={first} name="name" required maxLength={100} autoComplete="name" />
            </label>
            <label className="studio-field">
              <span className="studio-field__label">Email *</span>
              <input name="email" type="email" required maxLength={150} autoComplete="email" />
            </label>
            <div className="studio-review__pair">
              <label className="studio-field">
                <span className="studio-field__label">Phone</span>
                <input name="phone" type="tel" maxLength={40} autoComplete="tel" />
              </label>
              <label className="studio-field">
                <span className="studio-field__label">Business</span>
                <input name="business" maxLength={100} autoComplete="organization" />
              </label>
            </div>
            <label className="studio-field">
              <span className="studio-field__label">Notes for the team</span>
              <textarea
                name="note"
                rows={4}
                maxLength={MOCKUP_LIMITS.maxNote}
                placeholder="e.g. Logo should be bigger on the real van. Phone number in white. How many signs, when you need them…"
              />
            </label>

            {TURNSTILE_SITE_KEY && <Turnstile siteKey={TURNSTILE_SITE_KEY} resetKey={round} onToken={(t) => (token.current = t)} />}

            {error && (
              <p className="studio__problem" role="alert">
                {error}
              </p>
            )}
            {!MOCKUPS_ENABLED && (
              <p className="studio__problem">
                Sending isn't switched on yet. Call {CONTACT.phone} or email {CONTACT.email}.
              </p>
            )}

            <button type="submit" className="studio-btn studio-btn--primary studio-btn--big" disabled={status === 'sending' || !MOCKUPS_ENABLED}>
              {status === 'sending' ? `Sending… ${Math.round(progress * 100)}%` : 'Send my mockup'}
            </button>
            {status === 'sending' && <progress className="studio-review__progress" value={progress} max={1} />}
            <p className="studio__hint">
              We'll get your mockup, your pictures and your note. By sending, you confirm you have the right to use these pictures.
            </p>
          </form>
        )}
      </div>
    </aside>
  );
}
