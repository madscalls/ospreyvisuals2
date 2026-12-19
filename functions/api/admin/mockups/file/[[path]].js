// GET /api/admin/mockups/file/mockups/<day>/<id>/<name>: a file from a mockup (3D snapshot, designed
// side, or the customer's original picture). Admins only (Cloudflare Access + ../../_middleware.js),
// so the links in the email only open for the team. SVGs always download, never render here.
import { MOCKUP_KEY, IMAGE_TYPES, extOf } from '../../../../_lib/mockups.js';

export async function onRequestGet({ params, env, request }) {
  const key = (Array.isArray(params.path) ? params.path : [params.path ?? '']).join('/');
  if (!MOCKUP_KEY.test(key)) return new Response('Not found', { status: 404 });
  const object = await env.MEDIA.get(key);
  if (!object) return new Response('This file has been removed.', { status: 404 });
  const type = IMAGE_TYPES[extOf(key)];
  const name = key.split('/').pop();
  const download = new URL(request.url).searchParams.has('download') || !type?.inline;
  const headers = new Headers();
  headers.set('Content-Type', type?.inline ? type.mime : 'application/octet-stream');
  headers.set('Content-Disposition', `${download ? 'attachment' : 'inline'}; filename="${name}"`);
  headers.set('Cache-Control', 'private, max-age=3600');
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('Content-Security-Policy', "default-src 'none'; img-src 'self'");
  return new Response(object.body, { headers });
}
