/*
  GET /api/admin/analytics?days=30: visitor numbers for the admin's Analytics card.

  Visits, top traffic sources, top pages, devices and countries come from Cloudflare Web Analytics
  (cookie-free), read through Cloudflare's GraphQL API. Quote requests come from our own storage:
  upload folders in R2 (requests with files) plus the quote_pings table in D1 (requests without files).

  Settings (Cloudflare Pages → Settings → Variables and secrets):
    CF_ANALYTICS_TOKEN        secret: an API token with only "Account → Account Analytics → Read"
    CF_ACCOUNT_ID             the Cloudflare account id (not secret; wrangler.toml [vars])
    CF_WEB_ANALYTICS_SITE     the Web Analytics site tag for ospreyvisuals.com (not secret; wrangler.toml [vars])
  Without them the card says "not connected yet" and still shows quote requests.
*/
import { json } from '../../_lib/http.js';
import { PING_TABLE_SQL } from '../../_lib/quotePings.js';

const ENDPOINT = 'https://api.cloudflare.com/client/v4/graphql';

// Referring site → a name people recognise. Anything else shows its own address.
const SOURCES = [
  [/(^|\.)google\./, 'Google'],
  [/(^|\.)bing\.com$/, 'Bing'],
  [/(^|\.)(chatgpt\.com|chat\.openai\.com|openai\.com)$/, 'ChatGPT'],
  [/(^|\.)perplexity\.ai$/, 'Perplexity'],
  [/(^|\.)(gemini\.google\.com|bard\.google\.com)$/, 'Gemini'],
  [/(^|\.)claude\.ai$/, 'Claude'],
  [/(^|\.)copilot\.microsoft\.com$/, 'Copilot'],
  [/(^|\.)duckduckgo\.com$/, 'DuckDuckGo'],
  [/(^|\.)search\.brave\.com$/, 'Brave Search'],
  [/(^|\.)yahoo\.com$/, 'Yahoo'],
  [/(^|\.)(facebook\.com|fb\.com|fb\.me)$/, 'Facebook'],
  [/(^|\.)instagram\.com$/, 'Instagram'],
  [/(^|\.)tiktok\.com$/, 'TikTok'],
  [/(^|\.)(t\.co|twitter\.com|x\.com)$/, 'X / Twitter'],
  [/(^|\.)linkedin\.com$/, 'LinkedIn'],
  [/(^|\.)nextdoor\.com$/, 'Nextdoor'],
  [/(^|\.)yelp\.com$/, 'Yelp'],
];
// Gemini is matched before the general Google rule
SOURCES.sort((a, b) => (b[1] === 'Gemini') - (a[1] === 'Gemini'));

export function sourceName(host) {
  const h = String(host || '').toLowerCase().replace(/^www\./, '');
  if (!h) return 'Direct (typed in or bookmarked)';
  if (/(^|\.)ospreyvisuals\.com$|\.pages\.dev$/.test(h)) return null; // moving between our own pages
  for (const [re, name] of SOURCES) if (re.test(h)) return name;
  return h;
}

const isoDay = (d) => d.toISOString().slice(0, 10);

/** Adds rows that share a key (e.g. several Google domains) and returns the top ones. */
function combine(rows, keyOf, limit) {
  const map = new Map();
  for (const r of rows) {
    const key = keyOf(r);
    if (key == null) continue;
    const cur = map.get(key) || { name: key, views: 0, visits: 0 };
    cur.views += r.views;
    cur.visits += r.visits;
    map.set(key, cur);
  }
  return [...map.values()].sort((a, b) => b.visits - a.visits || b.views - a.views).slice(0, limit);
}

async function runQuery(env, query) {
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.CF_ANALYTICS_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query }),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok || body.errors?.length) {
    const detail = JSON.stringify(body.errors || body).slice(0, 500);
    console.error('analytics query failed', res.status, detail);
    throw Object.assign(new Error('Cloudflare analytics could not be read'), { detail });
  }
  return body.data?.viewer?.accounts?.[0] || {};
}

async function cloudflareNumbers(env, from, to) {
  // Values go in as JSON strings, which are also valid GraphQL strings
  // bot: 0 matches the dashboard's "Exclude bots: Yes" setting
  const filterFor = (noBots) =>
    `{ siteTag: ${JSON.stringify(String(env.CF_WEB_ANALYTICS_SITE))}, date_geq: ${JSON.stringify(from)}, date_leq: ${JSON.stringify(to)}${noBots ? ', bot: 0' : ''} }`;
  const build = (withVisits, noBots) => {
    const filter = filterFor(noBots);
    const groups = (dims, limit, order) => `rumPageloadEventsAdaptiveGroups(filter: ${filter}, limit: ${limit}, orderBy: [${order}]) {
        count
        ${withVisits ? 'sum { visits }' : ''}
        dimensions { ${dims} }
      }`;
    const top = withVisits ? 'sum_visits_DESC' : 'count_DESC';
    return `query {
    viewer {
      accounts(filter: { accountTag: ${JSON.stringify(String(env.CF_ACCOUNT_ID))} }) {
        days: ${groups('date', 400, 'date_ASC')}
        sources: ${groups('refererHost', 100, top)}
        pages: ${groups('requestPath', 25, top)}
        devices: ${groups('deviceType', 10, top)}
        countries: ${groups('countryName', 10, top)}
      }
    }
  }`;
  };
  // Try the fullest query first. If the account doesn't expose the bot filter
  // or the "visits" total, drop that piece and try again.
  let withVisits = true;
  let noBots = true;
  let acc;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      acc = await runQuery(env, build(withVisits, noBots));
      break;
    } catch (err) {
      const detail = err.detail || '';
      if (noBots && /\bbot\b/i.test(detail)) noBots = false;
      else if (withVisits && /visits/i.test(detail)) withVisits = false;
      else throw err;
    }
  }
  const rows = (list) =>
    (list || []).map((r) => ({ ...r.dimensions, views: r.count || 0, visits: r.sum?.visits ?? r.count ?? 0 }));
  return {
    days: rows(acc.days),
    sources: combine(rows(acc.sources), (r) => sourceName(r.refererHost), 10),
    pages: combine(rows(acc.pages), (r) => r.requestPath || '/', 10),
    devices: combine(rows(acc.devices), (r) => r.deviceType || 'Other', 5),
    countries: combine(rows(acc.countries), (r) => r.countryName || 'Unknown', 5),
  };
}

/** Quote requests with files, per day, from the folders the contact form uploads into (quotes/<day>/<request>/). */
async function quoteRequests(env, from) {
  const perDay = new Map();
  let cursor;
  let seen = 0;
  do {
    const page = await env.MEDIA.list({ prefix: 'quotes/', cursor, limit: 1000 });
    for (const o of page.objects) {
      const m = o.key.match(/^quotes\/(\d{4}-\d{2}-\d{2})\/([^/]+)\//);
      if (!m || m[1] < from) continue;
      if (!perDay.has(m[1])) perDay.set(m[1], new Set());
      perDay.get(m[1]).add(m[2]);
    }
    seen += page.objects.length;
    cursor = page.truncated ? page.cursor : undefined;
  } while (cursor && seen < 10000);
  return new Map([...perDay].map(([day, ids]) => [day, ids.size]));
}

/** Quote requests sent without files, from the dates the contact form records (functions/api/quote-ping.js). */
async function quotePings(env, from) {
  if (!env.DB) return new Map();
  await env.DB.prepare(PING_TABLE_SQL).run();
  const { results } = await env.DB.prepare('SELECT day, COUNT(*) AS n FROM quote_pings WHERE day >= ? GROUP BY day')
    .bind(from)
    .all();
  return new Map((results || []).map((r) => [r.day, r.n]));
}

/** Adds the per-day counts of two maps. */
export function addCounts(a, b) {
  const out = new Map(a);
  for (const [day, n] of b) out.set(day, (out.get(day) || 0) + n);
  return out;
}

export async function onRequestGet({ request, env }) {
  const days = Math.min(90, Math.max(7, Number(new URL(request.url).searchParams.get('days')) || 30));
  const today = new Date();
  const start = new Date(today.getTime() - (days - 1) * 86400_000);
  const from = isoDay(start);
  const to = isoDay(today);

  const connected = !!(env.CF_ANALYTICS_TOKEN && env.CF_ACCOUNT_ID && env.CF_WEB_ANALYTICS_SITE);
  let traffic = null;
  let trafficError = null;
  if (connected) {
    try {
      traffic = await cloudflareNumbers(env, from, to);
    } catch (err) {
      trafficError = err.message;
    }
  }
  const [withFiles, withoutFiles] = await Promise.all([
    quoteRequests(env, from).catch(() => new Map()),
    quotePings(env, from).catch(() => new Map()),
  ]);
  const quotes = addCounts(withFiles, withoutFiles);

  // One row per day, gaps filled with zeros, so the chart has no holes
  const byDay = new Map((traffic?.days || []).map((d) => [d.date, d]));
  const series = [];
  for (let t = start.getTime(); t <= today.getTime() + 1; t += 86400_000) {
    const day = isoDay(new Date(t));
    const d = byDay.get(day);
    series.push({
      day,
      visits: d?.visits || 0,
      views: d?.views || 0,
      quotes: quotes.get(day) || 0, // all quote requests that day
      quotesFiles: withFiles.get(day) || 0, // sent with files (deep orange dot)
      quotesForm: withoutFiles.get(day) || 0, // form only, no files (light orange dot)
    });
  }

  return json({
    from,
    to,
    days,
    connected,
    error: trafficError,
    totals: {
      visits: series.reduce((n, d) => n + d.visits, 0),
      views: series.reduce((n, d) => n + d.views, 0),
      quotes: series.reduce((n, d) => n + d.quotes, 0),
      quotesFiles: series.reduce((n, d) => n + d.quotesFiles, 0),
      quotesForm: series.reduce((n, d) => n + d.quotesForm, 0),
    },
    series,
    sources: traffic?.sources || [],
    pages: traffic?.pages || [],
    devices: traffic?.devices || [],
    countries: traffic?.countries || [],
  });
}
