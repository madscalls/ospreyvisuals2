import { GOOGLE_REVIEWS, showGoogleReviews } from '../../data/reviews';
import './TrustRow.css';

/** Homepage band above the small print, stacked and centred: Google rating (once real numbers are in), then the free-quotes promise on two lines. */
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
      <li className="trust-row__line">Free quotes</li>
      <li className="trust-row__line">Reply within 1 business day</li>
    </ul>
  );
}
