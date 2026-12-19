// POST /api/admin/mockups/:id/pins { text, point?, normal? }: a staff note pinned to a spot on the
// 3D model (or a general note when there's no point). Returns the mockup's pins.
import { json, readJson, HttpError } from '../../../../_lib/http.js';
import { audit } from '../../../../_lib/portfolio.js';
import { cleanPin, safeJson, MAX_PINS } from '../../../../_lib/mockups.js';
import { loadRow } from '../[id].js';

export async function onRequestPost({ params, request, env, data }) {
  const row = await loadRow(env, params.id);
  const pin = cleanPin(await readJson(request));
  if (!pin) throw new HttpError(400, 'Write a note first.');
  const pins = safeJson(row.pins, []);
  if (pins.length >= MAX_PINS) throw new HttpError(400, 'This mockup has too many notes.');
  const now = new Date().toISOString();
  pins.push({ id: crypto.randomUUID().slice(0, 8), ...pin, author: data.admin, at: now });
  await env.DB.batch([
    env.DB.prepare('UPDATE mockups SET pins = ?, updated_at = ?, updated_by = ? WHERE id = ?').bind(JSON.stringify(pins), now, data.admin, row.id),
    audit(env.DB, data.admin, 'pin-mockup', row.id),
  ]);
  return json({ pins });
}
