// Checks the Mockup Studio endpoints (functions/api/mockups.js and functions/api/admin/mockups/*)
// with a fake R2 bucket, an in-memory SQLite standing in for D1, and a fake Turnstile.
// Run: npm run test:mockups
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { onRequestPost } from '../functions/api/mockups.js';
import { onRequestGet as listMockups } from '../functions/api/admin/mockups/index.js';
import { onRequestGet as getMockup, onRequestPatch, onRequestDelete } from '../functions/api/admin/mockups/[id].js';
import { onRequestPost as addPin } from '../functions/api/admin/mockups/[id]/pins.js';
import { onRequestDelete as removePin } from '../functions/api/admin/mockups/[id]/pins/[pinId].js';
import { onRequestGet as getFile } from '../functions/api/admin/mockups/file/[[path]].js';

const ORIGIN = 'https://ospreyvisuals.com';
let passed = 0;
const test = async (name, fn) => {
  await fn();
  passed++;
  console.log(`  ok  ${name}`);
};

function fakeBucket() {
  const store = new Map();
  return {
    store,
    async put(key, body, opts) {
      store.set(key, { bytes: new Uint8Array(await new Response(body).arrayBuffer()), ...opts });
    },
    async get(key) {
      const o = store.get(key);
      return o ? { body: o.bytes, httpMetadata: o.httpMetadata } : null;
    },
    async delete(keys) {
      [].concat(keys).forEach((k) => store.delete(k));
    },
    async list({ prefix }) {
      return { objects: [...store.keys()].filter((k) => k.startsWith(prefix)).map((key) => ({ key })), truncated: false };
    },
  };
}

// D1's API on top of node:sqlite
function fakeD1() {
  const db = new DatabaseSync(':memory:');
  db.exec(readFileSync(new URL('../db/schema.sql', import.meta.url), 'utf8'));
  const stmt = (sql, args = []) => ({
    bind: (...a) => stmt(sql, a),
    run: async () => (db.prepare(sql).run(...args), { success: true }),
    first: async () => db.prepare(sql).get(...args) ?? null,
    all: async () => ({ results: db.prepare(sql).all(...args) }),
  });
  return { prepare: (sql) => stmt(sql), batch: async (list) => Promise.all(list.map((s) => s.run())), raw: db };
}

globalThis.fetch = async (url, init) => {
  if (String(url).includes('turnstile')) {
    const token = init.body.get('response');
    return new Response(JSON.stringify({ success: token === 'good', hostname: 'ospreyvisuals.com' }));
  }
  throw new Error(`unexpected fetch ${url}`);
};

const PNG = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 1, 2, 3]);
const JPG = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 1, 2, 3]);
const SVG = new TextEncoder().encode('<?xml version="1.0"?><svg xmlns="http://www.w3.org/2000/svg"></svg>');
const file = (bytes, name, type = 'application/octet-stream') => new File([bytes], name, { type });

function mockupForm(over = {}) {
  const f = new FormData();
  const fields = {
    name: 'Pat Customer',
    email: 'pat@example.com',
    phone: '941-555-0100',
    business: 'Gulf Plumbing',
    note: 'Logo bigger please',
    product: 'van',
    details: 'paint #ffffff',
    design: JSON.stringify({ version: 1, product: 'van', panels: {} }),
    'cf-turnstile-response': 'good',
    ...over.fields,
  };
  for (const [k, v] of Object.entries(fields)) if (v !== null) f.set(k, v);
  for (const [k, v] of over.files || [
    ['view:left', file(PNG, 'left.png')],
    ['shot', file(JPG, 'a.jpg')],
    ['original', file(SVG, 'Logo Final!.svg')],
    ['original', file(JPG, 'photo.jpg')],
  ])
    f.append(k, v, v.name);
  return f;
}

const post = (env, form, origin = ORIGIN) =>
  onRequestPost({ request: new Request(`${ORIGIN}/api/mockups`, { method: 'POST', body: form, headers: { Origin: origin } }), env });

const env = { MEDIA: fakeBucket(), DB: fakeD1(), TURNSTILE_SECRET: 'x' };
const admin = { admin: 'nick@example.com' };
const jsonOf = async (res) => [res.status, await res.json()];

console.log('Mockup Studio endpoints');

await test('blocks other sites', async () => {
  const [status] = await jsonOf(await post(env, mockupForm(), 'https://evil.example'));
  assert.equal(status, 403);
});

await test('needs the Turnstile check', async () => {
  const [status, body] = await jsonOf(await post(env, mockupForm({ fields: { 'cf-turnstile-response': 'bad' } })));
  assert.equal(status, 403);
  assert.match(body.error, /check/);
});

await test('checks name, email and product', async () => {
  assert.equal((await post(env, mockupForm({ fields: { name: '' } }))).status, 400);
  assert.equal((await post(env, mockupForm({ fields: { email: 'nope' } }))).status, 400);
  assert.equal((await post(env, mockupForm({ fields: { product: 'spaceship' } }))).status, 400);
  // design must be for the same product
  assert.equal((await post(env, mockupForm({ fields: { design: JSON.stringify({ product: 'sticker' }) } }))).status, 400);
});

await test('needs at least one designed side, as a real PNG', async () => {
  assert.equal((await post(env, mockupForm({ files: [['shot', file(JPG, 'a.jpg')]] }))).status, 400);
  assert.equal((await post(env, mockupForm({ files: [['view:left', file(JPG, 'left.png')]] }))).status, 415);
  // a side the product doesn't have is ignored
  assert.equal((await post(env, mockupForm({ files: [['view:tailfin', file(PNG, 'x.png')]] }))).status, 400);
});

await test('rejects pictures that aren’t pictures, and too many of them', async () => {
  const [status, body] = await jsonOf(await post(env, mockupForm({ files: [['view:left', file(PNG, 'l.png')], ['original', file(new TextEncoder().encode('MZ...'), 'logo.png')]] })));
  assert.equal(status, 415);
  assert.match(body.error, /logo\.png/);
  const many = [['view:left', file(PNG, 'l.png')], ...Array.from({ length: 11 }, (_, i) => ['original', file(PNG, `p${i}.png`)])];
  assert.equal((await post(env, mockupForm({ files: many }))).status, 400);
});

assert.equal(env.MEDIA.store.size, 0, 'nothing stored by the rejected requests');

let id;
await test('stores a good mockup in R2 and D1', async () => {
  const [status, body] = await jsonOf(await post(env, mockupForm()));
  assert.equal(status, 200, JSON.stringify(body));
  id = body.id;
  assert.match(id, /^[0-9a-f]{12}$/);
  assert.equal(body.adminUrl, `${ORIGIN}/admin#mockup=${id}`);
  assert.equal(body.shots.length, 1);
  const keys = [...env.MEDIA.store.keys()];
  assert.equal(keys.length, 4);
  assert.ok(keys.some((k) => k.endsWith('/view-left.png')));
  assert.ok(keys.some((k) => /\/original-1-Logo-Final.svg$/.test(k)), keys.join());
  const row = env.DB.raw.prepare('SELECT * FROM mockups WHERE id = ?').get(id);
  assert.equal(row.status, 'new');
  assert.equal(row.note, 'Logo bigger please');
});

await test('admin list and detail', async () => {
  const [, list] = await jsonOf(await listMockups({ env }));
  assert.equal(list.mockups.length, 1);
  assert.equal(list.mockups[0].customer.name, 'Pat Customer');
  assert.match(list.mockups[0].thumb, /shot-1\.jpg$/);
  const [, one] = await jsonOf(await getMockup({ params: { id }, env }));
  assert.equal(one.mockup.files.length, 4);
  assert.equal(one.mockup.design.product, 'van');
  assert.equal((await getMockup({ params: { id: 'ffffffffffff' }, env }).catch((e) => e)).status, 404);
  assert.equal((await getMockup({ params: { id: '../etc' }, env }).catch((e) => e)).status, 404);
});

await test('status and team note', async () => {
  const req = (body) => new Request(`${ORIGIN}/x`, { method: 'PATCH', body: JSON.stringify(body) });
  const [, out] = await jsonOf(await onRequestPatch({ params: { id }, request: req({ status: 'approved', staffNote: 'Ready to print' }), env, data: admin }));
  assert.equal(out.mockup.status, 'approved');
  assert.equal(out.mockup.staffNote, 'Ready to print');
  assert.equal(out.mockup.updatedBy, 'nick@example.com');
  const err = await onRequestPatch({ params: { id }, request: req({ status: 'shipped-to-mars' }), env, data: admin }).catch((e) => e);
  assert.equal(err.status, 400);
});

await test('pinned notes: add, check, remove', async () => {
  const req = (body) => new Request(`${ORIGIN}/x`, { method: 'POST', body: JSON.stringify(body) });
  const [, a] = await jsonOf(await addPin({ params: { id }, request: req({ text: 'Move logo up', point: [1, 1.5, -1.03], normal: [0, 0, -1] }), env, data: admin }));
  assert.equal(a.pins.length, 1);
  assert.deepEqual(a.pins[0].point, [1, 1.5, -1.03]);
  assert.equal(a.pins[0].author, 'nick@example.com');
  const [, b] = await jsonOf(await addPin({ params: { id }, request: req({ text: 'General note', point: ['x', 1, 2] }), env, data: admin }));
  assert.equal(b.pins[1].point, null, 'a bad point becomes a general note');
  assert.equal((await addPin({ params: { id }, request: req({ text: '   ' }), env, data: admin }).catch((e) => e)).status, 400);
  const [, c] = await jsonOf(await removePin({ params: { id, pinId: a.pins[0].id }, env, data: admin }));
  assert.equal(c.pins.length, 1);
});

await test('file route: serves pictures, downloads SVGs, refuses odd paths', async () => {
  const keys = [...env.MEDIA.store.keys()];
  const shot = keys.find((k) => k.endsWith('shot-1.jpg'));
  const res = await getFile({ params: { path: shot.split('/') }, env, request: new Request(`${ORIGIN}/x`) });
  assert.equal(res.status, 200);
  assert.equal(res.headers.get('Content-Type'), 'image/jpeg');
  const svg = keys.find((k) => k.endsWith('.svg'));
  const res2 = await getFile({ params: { path: svg.split('/') }, env, request: new Request(`${ORIGIN}/x`) });
  assert.equal(res2.headers.get('Content-Type'), 'application/octet-stream');
  assert.match(res2.headers.get('Content-Disposition'), /^attachment/);
  const bad = await getFile({ params: { path: ['quotes', '2026-01-01', 'aaaaaaaaaaaa', 'x.png'] }, env, request: new Request(`${ORIGIN}/x`) });
  assert.equal(bad.status, 404);
});

await test('delete removes the files and the row', async () => {
  const [status] = await jsonOf(await onRequestDelete({ params: { id }, env, data: admin }));
  assert.equal(status, 200);
  assert.equal(env.MEDIA.store.size, 0);
  assert.equal(env.DB.raw.prepare('SELECT COUNT(*) AS n FROM mockups').get().n, 0);
  assert.equal(env.DB.raw.prepare("SELECT COUNT(*) AS n FROM audit_log WHERE action = 'delete-mockup'").get().n, 1);
});

console.log(`\n${passed} checks passed`);
