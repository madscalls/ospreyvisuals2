/*
  POST /api/quote-ping: the contact form calls this after a message WITHOUT files is sent, so the admin's
  Website visitors card can count every quote request. (Requests with files are already counted from their
  upload folders, so they don't ping.) Stores the date only: no name, email, IP or message.

  Public and unauthenticated, so it's kept harmless: same-site requests only, no body is read, and at most
  MAX_PINGS_PER_DAY rows a day, so a flood can only inflate one chart, never fill the database.
*/
import { fail } from '../_lib/http.js';
import { MAX_PINGS_PER_DAY, PING_TABLE_SQL } from '../_lib/quotePings.js';

export async function onRequestPost({ request, env }) {
  if (!env.DB) return fail(503, 'Not available.');
  if (request.headers.get('Origin') !== new URL(request.url).origin) return fail(403, 'Request blocked.');

  const now = new Date();
  const day = now.toISOString().slice(0, 10); // UTC, same as the upload folders
  try {
    await env.DB.prepare(PING_TABLE_SQL).run();
    const row = await env.DB.prepare('SELECT COUNT(*) AS n FROM quote_pings WHERE day = ?').bind(day).first();
    if ((row?.n || 0) < MAX_PINGS_PER_DAY) {
      await env.DB.prepare('INSERT INTO quote_pings (day, at) VALUES (?, ?)').bind(day, now.toISOString()).run();
    }
  } catch (err) {
    console.error('quote ping failed', err);
  }
  return new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } });
}
