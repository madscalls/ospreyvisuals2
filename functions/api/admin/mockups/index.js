// GET /api/admin/mockups: every mockup customers sent from the Mockup Studio, newest first.
import { json } from '../../../_lib/http.js';
import { rowToMockup } from '../../../_lib/mockups.js';

export async function onRequestGet({ env }) {
  const { results } = await env.DB.prepare(
    'SELECT id, created_at, updated_at, updated_by, status, name, email, phone, business, product, details, note, staff_note, files, pins FROM mockups ORDER BY created_at DESC LIMIT 500',
  ).all();
  return json({ mockups: results.map((r) => rowToMockup(r)) });
}
