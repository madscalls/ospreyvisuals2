import { useEffect } from 'react';

/*
  Google Analytics 4, for the public site only (never the admin). Off until a measurement ID is set:
  add VITE_GA_ID=G-XXXXXXXXXX to .env.production (the ID is public, like the other keys there).
  The script loads after the page has finished loading, so it doesn't slow the first view, and each
  page change in the app is sent as a page view.
*/
const GA_ID = import.meta.env.VITE_GA_ID || '';
let started = false;

function start() {
  if (started || !GA_ID || typeof window === 'undefined') return;
  started = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments); // gtag expects the arguments object itself
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID, { send_page_view: false });
  const load = () => {
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
    document.head.appendChild(s);
  };
  if (document.readyState === 'complete') load();
  else window.addEventListener('load', load, { once: true });
}

export function useGoogleAnalytics(pathname) {
  useEffect(() => {
    if (!GA_ID) return;
    start();
    window.gtag('event', 'page_view', { page_path: pathname, page_location: window.location.href, page_title: document.title });
  }, [pathname]);
}
