// Shared defaults so each service page only spells out what's unique to it.
export const TOWNS =
  'Sarasota, Venice, North Port, Bradenton, Lakewood Ranch, Nokomis, Englewood, Port Charlotte and surrounding communities';

export function page(p) {
  return {
    breadcrumb: p.offering,
    ...p,
    process: { eyebrow: 'From concept to creation', title: 'Our process.', ...p.process },
    applications: { eyebrow: 'Designed with purpose', ...p.applications },
    local: { eyebrow: 'Local business. Lasting impact.', ...p.local },
    faq: { eyebrow: 'Good questions', title: 'Frequently asked questions.', ...p.faq },
    cta: { eyebrow: 'Let’s create something', ...p.cta },
  };
}
