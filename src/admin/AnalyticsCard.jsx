import { useEffect, useState } from 'react';

/**
 * Analytics card at the top of the admin: visits over the last 30 days as a small chart. "Show details"
 * opens where visitors came from, the most-viewed pages, devices, countries and quote requests.
 * Numbers come from Cloudflare Web Analytics (cookie-free) via /api/admin/analytics.
 */
const RANGES = [7, 30, 90];
const fmt = (n) => Number(n || 0).toLocaleString();
const dayLabel = (iso) => new Date(`${iso}T12:00:00`).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });

export default function AnalyticsCard({ api, onAuthError }) {
  const [days, setDays] = useState(30);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let live = true;
    setError(null);
    api
      .analytics(days)
      .then((d) => live && setData(d))
      .catch((err) => {
        if (!live) return;
        if (err.status === 401) onAuthError();
        else setError(err.message || 'Analytics could not be loaded.');
      });
    return () => {
      live = false;
    };
  }, [api, days, onAuthError]);

  return (
    <section className="admin-stats" aria-labelledby="stats-title">
      <header className="admin-stats__head">
        <div>
          <h2 id="stats-title">Website visitors</h2>
          {data && (
            <p className="admin__note">
              {dayLabel(data.from)} – {dayLabel(data.to)}
            </p>
          )}
        </div>
        <div className="admin-stats__ranges" role="group" aria-label="Time range">
          {RANGES.map((n) => (
            <button key={n} type="button" className={`admin-stats__range${days === n ? ' is-on' : ''}`} aria-pressed={days === n} onClick={() => setDays(n)}>
              {n} days
            </button>
          ))}
        </div>
      </header>

      {error && <p className="admin__error">{error}</p>}
      {!data && !error && <p className="admin__note">Loading…</p>}

      {data && (
        <>
          {!data.connected && (
            <p className="admin-stats__notice">
              Visitor numbers aren't connected yet. Quote requests are shown below; visits appear once Cloudflare Web Analytics is linked (see docs/admin-setup.md).
            </p>
          )}
          {data.error && <p className="admin-stats__notice">Cloudflare didn't answer just now, so visitor numbers are missing. Try Refresh in a minute.</p>}

          <div className="admin-stats__totals">
            <Total label="Visits" value={data.totals.visits} />
            <Total label="Page views" value={data.totals.views} />
            <Total
              label="Quote requests"
              value={data.totals.quotes}
              detail={data.totals.quotes ? `${fmt(data.totals.quotesFiles || 0)} with files · ${fmt(data.totals.quotesForm || 0)} form only` : ''}
            />
          </div>

          <VisitsChart series={data.series} />

          <button type="button" className="admin-btn admin-btn--small admin-stats__toggle" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            {open ? 'Hide details' : 'Show details: where visitors come from'}
          </button>

          {open && (
            <div className="admin-stats__details">
              <TopList title="Top traffic sources" rows={data.sources} empty="No visits recorded yet." />
              <TopList title="Most-viewed pages" rows={data.pages} empty="No page views recorded yet." />
              <TopList title="Devices" rows={data.devices} empty="—" />
              <TopList title="Countries" rows={data.countries} empty="—" />
            </div>
          )}
        </>
      )}
    </section>
  );
}

function Total({ label, value, detail }) {
  return (
    <div className="admin-stats__total">
      <span className="admin-stats__num">{fmt(value)}</span>
      <span className="admin-stats__label">{label}</span>
      {detail && <span className="admin-stats__detail">{detail}</span>}
    </div>
  );
}

/** Visits per day as an area line. Quote requests get a dot: deep orange with files, light orange form only. */
function VisitsChart({ series }) {
  const W = 640;
  const H = 140;
  const pad = { top: 12, right: 8, bottom: 22, left: 34 };
  const max = Math.max(4, ...series.map((d) => d.visits));
  const top = Math.ceil(max / 4) * 4; // round the scale so the grid lines land on whole numbers
  const x = (i) => pad.left + (i / Math.max(1, series.length - 1)) * (W - pad.left - pad.right);
  const y = (v) => pad.top + (1 - v / top) * (H - pad.top - pad.bottom);
  const line = series.map((d, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(d.visits).toFixed(1)}`).join('');
  const area = `${line}L${x(series.length - 1).toFixed(1)},${y(0)}L${x(0).toFixed(1)},${y(0)}Z`;
  const ticks = [0, top / 2, top];
  const labelEvery = Math.ceil(series.length / 6);

  return (
    <figure className="admin-stats__chart">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Visits per day, highest ${fmt(max)}`}>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={pad.left} x2={W - pad.right} y1={y(t)} y2={y(t)} className="admin-stats__grid" />
            <text x={pad.left - 6} y={y(t) + 4} textAnchor="end" className="admin-stats__axis">
              {fmt(t)}
            </text>
          </g>
        ))}
        <path d={area} className="admin-stats__area" />
        <path d={line} className="admin-stats__line" />
        {series.map((d, i) => (
          <g key={d.day}>
            {quoteDots(d).map((kind, k, all) => (
              <circle
                key={kind}
                cx={x(i) + (all.length > 1 ? (k ? 4.5 : -4.5) : 0)}
                cy={y(d.visits)}
                r="4"
                className={`admin-stats__quote admin-stats__quote--${kind}`}
              />
            ))}
            <rect x={x(i) - (W / series.length) / 2} y={pad.top} width={W / series.length} height={H - pad.top - pad.bottom} className="admin-stats__hit">
              <title>
                {dayLabel(d.day)}: {fmt(d.visits)} visits, {fmt(d.views)} page views{quoteText(d)}
              </title>
            </rect>
            {i % labelEvery === 0 && (
              <text x={x(i)} y={H - 6} textAnchor="middle" className="admin-stats__axis">
                {dayLabel(d.day)}
              </text>
            )}
          </g>
        ))}
      </svg>
      <figcaption className="admin__note">
        Visits per day. <span className="admin-stats__key admin-stats__key--files" aria-hidden="true" /> quote request with
        files, <span className="admin-stats__key admin-stats__key--form" aria-hidden="true" /> form only (no files).
      </figcaption>
    </figure>
  );
}

function TopList({ title, rows, empty }) {
  const max = Math.max(1, ...rows.map((r) => r.visits));
  return (
    <div className="admin-stats__list">
      <h3>{title}</h3>
      {rows.length === 0 ? (
        <p className="admin__note">{empty}</p>
      ) : (
        <ol>
          {rows.map((r) => (
            <li key={r.name}>
              <span className="admin-stats__name" title={r.name}>
                {r.name}
              </span>
              <span className="admin-stats__bar" style={{ '--w': r.visits / max }} aria-hidden="true" />
              <span className="admin-stats__count">{fmt(r.visits)}</span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

/** Which dots a day gets. Older data without the split counts as "with files" (that's all that was counted then). */
function quoteDots(d) {
  const files = d.quotesFiles ?? d.quotes ?? 0;
  const form = d.quotesForm ?? 0;
  return [...(files > 0 ? ['files'] : []), ...(form > 0 ? ['form'] : [])];
}

function quoteText(d) {
  if (!d.quotes) return '';
  const parts = [];
  if (d.quotesFiles) parts.push(`${d.quotesFiles} with files`);
  if (d.quotesForm) parts.push(`${d.quotesForm} form only`);
  return `, ${d.quotes} quote request${d.quotes > 1 ? 's' : ''}${parts.length ? ` (${parts.join(', ')})` : ''}`;
}
