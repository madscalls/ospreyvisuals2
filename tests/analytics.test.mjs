// Checks how referring sites are named on the admin Analytics card. Run: npm run test:analytics
import assert from 'node:assert/strict';
import { sourceName, addCounts } from '../functions/api/admin/analytics.js';

const cases = {
  'www.google.com': 'Google', 'google.co.uk': 'Google', 'gemini.google.com': 'Gemini', 'chatgpt.com': 'ChatGPT',
  'www.bing.com': 'Bing', 'm.facebook.com': 'Facebook', 'l.instagram.com': 'Instagram', 'perplexity.ai': 'Perplexity',
  '': 'Direct (typed in or bookmarked)', 'example.org': 'example.org',
};
for (const [host, want] of Object.entries(cases)) assert.equal(sourceName(host), want, host);
assert.equal(sourceName('ospreyvisuals.com'), null);
assert.equal(sourceName('www.ospreyvisuals.com'), null);
// Quote requests: with files (upload folders) + without files (pings) per day
const both = addCounts(new Map([['2026-12-19', 1], ['2026-12-18', 2]]), new Map([['2026-12-19', 1], ['2026-12-17', 3]]));
assert.deepEqual(Object.fromEntries(both), { '2026-12-19': 2, '2026-12-18': 2, '2026-12-17': 3 });
console.log(`analytics: ${Object.keys(cases).length + 3} checks passed`);
