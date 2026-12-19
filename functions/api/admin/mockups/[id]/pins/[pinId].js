// DELETE /api/admin/mockups/:id/pins/:pinId: removes one staff note.
import { json, HttpError } from '../../../../../_lib/http.js';
import { safeJson } from '../../../../../_lib/mockups.js';
import { loadRow } from '../../[id].js';

export async function onRequestDelete({ params, env, data }) {
  const row = await loadRow(env, params.id);
  const pins = safeJson(row.pins, []);
  const next = pins.filter((p) => p.id !== params.pinId);
  if (next.length === pins.length) throw new HttpError(404, 'That note is already gone.');
  await env.DB.prepare('UPDATE mockups SET pins = ?, updated_at = ?, updated_by = ? WHERE id = ?')
    .bind(JSON.stringify(next), new Date().toISOString(), data.admin, row.id)
    .run();
  return json({ pins: next });
}
