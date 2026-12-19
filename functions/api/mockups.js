/*
  POST /api/mockups: a customer sends a mockup from the Mockup Studio (/design).

  Multipart fields: name, email, phone, business, note, product, details, design (JSON),
  cf-turnstile-response; files: view:<side> (PNG, one per designed side), shot (JPEG 3D snapshots,
  up to 4), original (the customer's own pictures, up to 10, 25 MB in total).

  Public, so it's guarded like the contact-form upload: this site's pages only (Origin), Cloudflare
  Turnstile, every file checked by its contents, sizes capped. Stored in R2 (mockups/<day>/<id>/)
  and D1 (mockups). The links returned only open for signed-in admins.
*/
import { json, fail, cleanText } from '../_lib/http.js';
import { humanCheck } from '../_lib/turnstile.js';
import {
  findMockupProduct,
  MOCKUP_LIMITS,
  MAX_VIEW_BYTES,
  MAX_SHOT_BYTES,
  MAX_REQUEST_BYTES,
  MAX_DESIGN_CHARS,
  sniffImage,
  newMockupFolder,
  originalKeyName,
  isEmail,
} from '../_lib/mockups.js';

export async function onRequestPost({ request, env }) {
  if (!env.MEDIA || !env.DB || !env.TURNSTILE_SECRET) return fail(503, 'Sending mockups is not available right now.');

  const url = new URL(request.url);
  if (request.headers.get('Origin') !== url.origin) return fail(403, 'Request blocked.');
  if (!(request.headers.get('Content-Type') || '').startsWith('multipart/form-data')) return fail(400, 'Invalid request.');
  if (Number(request.headers.get('Content-Length') || 0) > MAX_REQUEST_BYTES) return fail(413, 'That mockup is too large to send.');

  let form;
  try {
    form = await request.formData();
  } catch {
    return fail(400, 'Invalid request.');
  }

  if (!(await humanCheck(form.get('cf-turnstile-response'), request, env, url.hostname))) {
    return fail(403, 'Please complete the check and try again.');
  }

  // Who and what
  const customer = {
    name: cleanText(form.get('name'), 100),
    email: cleanText(form.get('email'), 150),
    phone: cleanText(form.get('phone'), 40),
    business: cleanText(form.get('business'), 100),
  };
  if (!customer.name) return fail(400, 'Please add your name.');
  if (!isEmail(customer.email)) return fail(400, 'Please check your email address.');
  const note = typeof form.get('note') === 'string' ? form.get('note').replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, ' ').trim().slice(0, MOCKUP_LIMITS.maxNote) : '';
  const product = findMockupProduct(String(form.get('product') || ''));
  if (!product) return fail(400, 'Unknown product.');
  const details = cleanText(form.get('details'), 120);

  const designText = form.get('design');
  if (typeof designText !== 'string' || designText.length > MAX_DESIGN_CHARS) return fail(400, 'Invalid design.');
  let design;
  try {
    design = JSON.parse(designText);
  } catch {
    return fail(400, 'Invalid design.');
  }
  if (!design || design.product !== product.id) return fail(400, 'Invalid design.');

  // Files: check everything before storing anything
  const isFile = (f) => f && typeof f !== 'string';
  const views = [];
  for (const v of product.views) {
    const file = form.get(`view:${v.id}`);
    if (!isFile(file)) continue;
    if (file.size === 0 || file.size > MAX_VIEW_BYTES) return fail(413, `The ${v.label} image is too large.`);
    if (!(await sniffImage(file, ['png']))) return fail(415, 'Invalid side image.');
    views.push({ file, view: v });
  }
  if (!views.length) return fail(400, 'Design at least one side before sending.');

  const shots = form.getAll('shot').filter(isFile);
  if (shots.length > MOCKUP_LIMITS.maxShots) return fail(400, 'Too many snapshots.');
  for (const s of shots) {
    if (s.size === 0 || s.size > MAX_SHOT_BYTES || !(await sniffImage(s, ['jpg']))) return fail(415, 'Invalid snapshot.');
  }

  const originals = form.getAll('original').filter(isFile);
  if (originals.length > MOCKUP_LIMITS.maxImages) return fail(400, `Up to ${MOCKUP_LIMITS.maxImages} pictures can be sent.`);
  if (originals.reduce((n, f) => n + f.size, 0) > MOCKUP_LIMITS.maxImageBytes) return fail(413, 'Pictures can be up to 25 MB in total.');
  const checkedOriginals = [];
  for (const f of originals) {
    if (f.size === 0) return fail(400, `${f.name} is empty.`);
    const sniffed = await sniffImage(f, ['png', 'jpg', 'webp', 'svg']);
    if (!sniffed) return fail(415, `${f.name} isn't a PNG, JPG, WebP or SVG picture.`);
    checkedOriginals.push({ file: f, type: sniffed[1] });
  }

  // Store
  const { id, folder } = newMockupFolder();
  const files = [];
  const put = async (name, file, mime, meta) => {
    const key = `${folder}/${name}`;
    await env.MEDIA.put(key, file.stream(), { httpMetadata: { contentType: mime }, customMetadata: { mockup: id } });
    files.push({ key, size: file.size, ...meta });
  };
  try {
    for (const { file, view } of views) await put(`view-${view.id}.png`, file, 'image/png', { kind: 'view', view: view.id, name: `${view.label}.png` });
    for (const [i, s] of shots.entries()) await put(`shot-${i + 1}.jpg`, s, 'image/jpeg', { kind: 'shot', name: `3D view ${i + 1}.jpg` });
    for (const [i, { file, type }] of checkedOriginals.entries()) {
      await put(originalKeyName(i, file.name), file, type.mime, { kind: 'original', name: String(file.name).slice(0, 200) });
    }
  } catch (err) {
    console.error('mockup upload failed', err);
    if (files.length) await env.MEDIA.delete(files.map((f) => f.key));
    return fail(500, 'Your mockup could not be saved. Please try again.');
  }

  const now = new Date().toISOString();
  try {
    await env.DB.prepare(
      `INSERT INTO mockups (id, folder, created_at, updated_at, updated_by, status, name, email, phone, business, product, details, note, staff_note, design, files, pins)
       VALUES (?, ?, ?, ?, '', 'new', ?, ?, ?, ?, ?, ?, ?, '', ?, ?, '[]')`,
    )
      .bind(id, folder, now, now, customer.name, customer.email, customer.phone, customer.business, product.id, details, note, designText, JSON.stringify(files))
      .run();
  } catch (err) {
    console.error('mockup save failed', err);
    await env.MEDIA.delete(files.map((f) => f.key));
    return fail(500, 'Your mockup could not be saved. Please try again.');
  }

  return json({
    id,
    adminUrl: `${url.origin}/admin#mockup=${id}`,
    shots: files.filter((f) => f.kind === 'shot').map((f) => `${url.origin}/api/admin/mockups/file/${f.key}`),
  });
}
