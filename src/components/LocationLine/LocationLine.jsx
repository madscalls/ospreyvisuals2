import { SERVICE_AREA_LINE } from '../../data/serviceArea';
import './LocationLine.css';

/** "Serving Sarasota, Manatee & Charlotte Counties" with a map pin. */
export default function LocationLine({ className = '' }) {
  return (
    <p className={`location-line ${className}`.trim()}>
      <svg className="location-line__pin" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
        <circle cx="12" cy="9.5" r="2.5" />
      </svg>
      <span>{SERVICE_AREA_LINE}</span>
    </p>
  );
}
