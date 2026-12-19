// Mockup Studio submissions: limits, file checks and the shape of a stored mockup.
// Files live in R2 under mockups/<day>/<id>/…; the details are a row in D1's `mockups` table.
import { findMockupProduct, MOCKUP_LIMITS } from '../../src/data/mockupProducts.js';
import { safeName } from './quoteFiles.js';

export { findMockupProduct, MOCKUP_LIMITS };

export const MAX_VIEW_BYTES = 12 * 1024 * 1024; // one designed side, PNG
export const MAX_SHOT_BYTES = 4 * 1024 * 1024; // one 3D snapshot, JPEG
export const MAX_REQUEST_BYTES = 90 * 1024 * 1024;
export const MAX_DESIGN_CHARS = 300_000;
export const STATUSES = ['new', 'reviewing', 'changes', 'approved', 'done'];
export const MAX_PINS = 100;

const startsWith = (head, bytes) => bytes.every((b, i) => head[i] === b);
const ascii = (head, a, b) => String.fromCharCode(...head.slice(a, b));

// Each picture type: how to recognise it from its first bytes, and whether a browser may show it directly
export const IMAGE_TYPES = {
  png: { check: (h) => startsWith(h, [0x89, 0x50, 0x4e, 0x47]), mime: 'image/png', inline: true },
  jpg: { check: (h) => startsWith(h, [0xff, 0xd8, 0xff]), mime: 'image/jpeg', inline: true },
  jpeg: { check: (h) => startsWith(h, [0xff, 0xd8, 0xff]), mime: 'image/jpeg', inline: true },
  webp: { check: (h) => ascii(h, 0, 4) === 'RIFF' && ascii(h, 8, 12) === 'WEBP', mime: 'image/webp', inline: true },
  svg: { check: (h, text) => /<svg[\s>]/i.test(text), mime: 'image/svg+xml', inline: false },
};

export const extOf = (name) => (String(name).match(/\.([a-z0-9]+)$/i) || [])[1]?.toLowerCase() || '';

/** Checks a file's first bytes. `allowed` is a list of IMAGE_TYPES keys. Returns [ext, type] or null. */
export async function sniffImage(file, allowed) {
  const head = new Uint8Array(await file.slice(0, 1024).arrayBuffer());
  const text = new TextDecoder('utf-8', { fatal: false }).decode(head);
  for (const ext of allowed) {
    const type = IMAGE_TYPES[ext];
    if (type.check(head, text)) return [ext === 'jpeg' ? 'jpg' : ext, type];
  }
  return null;
}

export const MOCKUP_ID = /^[0-9a-f]{12}$/;
export const MOCKUP_KEY = /^mockups\/\d{4}-\d{2}-\d{2}\/[0-9a-f]{12}\/[A-Za-z0-9._-]{1,120}$/;

export function newMockupFolder(now = new Date()) {
  const id = crypto.randomUUID().replace(/-/g, '').slice(0, 12);
  return { id, folder: `mockups/${now.toISOString().slice(0, 10)}/${id}` };
}

export const originalKeyName = (i, name) => `original-${i + 1}-${safeName(name)}`;

const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;
export const isEmail = (s) => EMAIL.test(s);

/** The admin's view of a row: parsed JSON columns and links to its files. */
export function rowToMockup(row, { full = false } = {}) {
  const files = safeJson(row.files, []).map((f) => ({ ...f, url: `/api/admin/mockups/file/${f.key}` }));
  const pins = safeJson(row.pins, []);
  const out = {
    id: row.id,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    updatedBy: row.updated_by,
    status: row.status,
    customer: { name: row.name, email: row.email, phone: row.phone, business: row.business },
    product: row.product,
    details: row.details,
    note: row.note,
    staffNote: row.staff_note,
    pinCount: pins.length,
    thumb: files.find((f) => f.kind === 'shot')?.url || files.find((f) => f.kind === 'view')?.url || null,
  };
  if (full) {
    out.files = files;
    out.pins = pins;
    out.design = safeJson(row.design, null);
  }
  return out;
}

export function safeJson(text, fallback) {
  try {
    return text ? JSON.parse(text) : fallback;
  } catch {
    return fallback;
  }
}

const num = (n) => (typeof n === 'number' && Number.isFinite(n) ? Math.round(n * 1e4) / 1e4 : null);

/** A pin from the admin: a 3D point on the model (and its surface direction), or none for a general note. */
export function cleanPin(body) {
  const text = typeof body.text === 'string' ? body.text.replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, ' ').trim().slice(0, 1000) : '';
  if (!text) return null;
  const vec = (v) => (Array.isArray(v) && v.length === 3 && v.every((n) => num(n) !== null) ? v.map(num) : null);
  return { text, point: vec(body.point), normal: vec(body.normal) };
}
