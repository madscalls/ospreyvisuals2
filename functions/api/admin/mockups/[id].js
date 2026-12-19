/*
  /api/admin/mockups/:id
    GET     one mockup with its design, files and pins (the admin rebuilds the 3D view from these)
    PATCH   { status?, staffNote? }
    DELETE  removes the mockup and all its files for good (the admin page asks twice first)
*/
import { json, readJson, HttpError } from '../../../_lib/http.js';
import { audit } from '../../../_lib/portfolio.js';
import { MOCKUP_ID, STATUSES, rowToMockup } from '../../../_lib/mockups.js';

export async function loadRow(env, id) {
  if (!MOCKUP_ID.test(id || '')) throw new HttpError(404, 'Mockup not found.');
  const row = await env.DB.prepare('SELECT * FROM mockups WHERE id = ?').bind(id).first();
  if (!row) throw new HttpError(404, 'Mockup not found.');
  return row;
}

export async function onRequestGet({ params, env }) {
  return json({ mockup: rowToMockup(await loadRow(env, params.id), { full: true }) });
}

export async function onRequestPatch({ params, request, env, data }) {
  const row = await loadRow(env, params.id);
  const body = await readJson(request);
  const status = body.status === undefined ? row.status : body.status;
  if (!STATUSES.includes(status)) throw new HttpError(400, 'Unknown status.');
  const staffNote = body.staffNote === undefined ? row.staff_note : String(body.staffNote).slice(0, 4000);
  const now = new Date().toISOString();
  await env.DB.batch([
    env.DB.prepare('UPDATE mockups SET status = ?, staff_note = ?, updated_at = ?, updated_by = ? WHERE id = ?').bind(status, staffNote, now, data.admin, row.id),
    audit(env.DB, data.admin, 'update-mockup', row.id, { status }),
  ]);
  return json({ mockup: rowToMockup(await loadRow(env, row.id), { full: true }) });
}

export async function onRequestDelete({ params, env, data }) {
  const row = await loadRow(env, params.id);
  const page = await env.MEDIA.list({ prefix: `${row.folder}/`, limit: 100 });
  const keys = page.objects.map((o) => o.key);
  if (keys.length) await env.MEDIA.delete(keys);
  await env.DB.batch([
    env.DB.prepare('DELETE FROM mockups WHERE id = ?').bind(row.id),
    audit(env.DB, data.admin, 'delete-mockup', row.id, { files: keys.length, customer: row.email }),
  ]);
  return json({ deleted: row.id });
}
