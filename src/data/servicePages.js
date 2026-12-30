/*
  Service pages (/services/<slug>). One entry per page; the page layout is src/pages/ServicePage.
  The Services page links an offering to its page when `offering` matches the name in SERVICE_DETAILS.
  Pages live in ./servicePages/<category>.js. Logo Design copy is Nick's; the rest are drafts for his review.
  Keep each page's FAQ answers true and specific: no invented prices, stats or claims.
*/
import branding from './servicePages/branding.js';
import wraps from './servicePages/wraps.js';
import custom from './servicePages/custom.js';
import print from './servicePages/print.js';
import digital from './servicePages/digital.js';
import business from './servicePages/business.js';

// Same order as the categories on the Services page.
export const SERVICE_PAGES = [...branding, ...wraps, ...custom, ...print, ...digital, ...business];


export const findServicePage = (slug) => SERVICE_PAGES.find((p) => p.slug === slug);

/** The service page for an offering name on the Services page, if one exists. */
export const servicePageFor = (offering) => SERVICE_PAGES.find((p) => p.offering === offering);
