import { useEffect } from 'react';

/*
  Google tag (GA4 + Google Ads), public site only (never the admin). Off until a tag ID is set in .env.production:
    VITE_GTM_ID=GTM-XXXXXXX   the Google tag / Tag Manager container (Nick's GA4 G-JXS0DCSC6K is set up inside it)
  Both IDs are public, like the other keys there. The script loads after the page has finished loading, so it
  doesn't slow the first view. Page changes inside the app are counted by GA4's enhanced measurement
  ("page changes based on browser history"), so this hook doesn't send its own page views (that would double count).
*/
const GTM_ID = import.meta.env.VITE_GTM_ID || '';
let started = false;

function start() {
  if (started || !GTM_ID || typeof window === 'undefined') return;
  started = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments); // gtag expects the arguments object itself
  };
  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  const load = () => {
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`;
    document.head.appendChild(s);
  };
  if (document.readyState === 'complete') load();
  else window.addEventListener('load', load, { once: true });
}

export function useGoogleAnalytics() {
  useEffect(() => {
    start();
  }, []);
}

/**
 * Records a sent quote request as a GA4 "generate_lead" event. Mark it as a key event in GA4 and import it into
 * Google Ads to count ad conversions. No personal details are sent: only whether files were attached.
 */
export function trackLead({ withFiles = false } = {}) {
  try {
    if (GTM_ID && typeof window.gtag === 'function') {
      window.gtag('event', 'generate_lead', { form_name: 'quote_request', with_files: withFiles });
    }
  } catch {
    /* analytics must never affect the form */
  }
}
