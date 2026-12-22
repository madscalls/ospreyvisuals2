import { GOOGLE_REVIEWS, showGoogleReviews } from '../../data/reviews';
import './TrustRow.css';

const Icon = ({ children }) => (
  <svg className="trust-row__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    {children}
  </svg>
);

/** Homepage band above the small print: Google rating (once real numbers are in), plus two trust points. */
export default function TrustRow() {
  const r = GOOGLE_REVIEWS;
  const stars = (
    <>
      <span className="trust-row__stars" aria-hidden="true">★★★★★</span>
      <span>
        <strong>{Number(r.rating).toFixed(1)}</strong> on Google · {r.count} review{Number(r.count) === 1 ? '' : 's'}
      </span>
    </>
  );
  return (
    <ul className="trust-row" aria-label="Why choose Osprey Visuals">
      {showGoogleReviews(r) && (
        <li>
          {r.url ? (
            <a className="trust-row__badge" href={r.url} target="_blank" rel="noopener noreferrer">{stars}</a>
          ) : (
            <span className="trust-row__badge">{stars}</span>
          )}
        </li>
      )}
      <li>
        <Icon>
          <path d="M3 21h18" />
          <path d="M5 21V8l7-5 7 5v13" />
          <path d="M9 21v-6h6v6" />
        </Icon>
        <span>Design, print &amp; install under one roof</span>
      </li>
      <li>
        <Icon>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </Icon>
        <span>Free quotes · reply within 1 business day</span>
      </li>
    </ul>
  );
}
