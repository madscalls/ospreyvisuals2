/*
  Sends a finished mockup from the Mockup Studio (/design) to Nick and the team.

  1. POST /api/mockups (Cloudflare, guarded by Turnstile): the 3D snapshots, each designed side as a
     full-size PNG, the customer's original pictures and the design itself. Stored in R2 + D1, shown
     in the admin's Mockups tab.
  2. An email through Web3Forms (same as the contact form) to ospreyvisualsfl@gmail.com, with a link
     to the mockup in the admin (opens only for signed-in admins).

  Without Turnstile/Web3Forms keys (npm run dev, preview builds), it pretends to send.
*/
import { TURNSTILE_SITE_KEY } from './contactForm';

const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;
const DEMO = !TURNSTILE_SITE_KEY && !!(import.meta.env.DEV || import.meta.env.VITE_CONTACT_DEMO);

export const MOCKUPS_ENABLED = !!TURNSTILE_SITE_KEY || DEMO;
export { TURNSTILE_SITE_KEY };

const dataUrlToBlob = async (url) => (await fetch(url)).blob();

/**
 * payload: { customer: {name, email, phone, business, note}, product, productLabel, details,
 *            design (object), views: [{ id, label, canvas }], shots: [{ id, label, dataUrl }],
 *            originals: [File] }
 */
export async function sendMockup(payload, turnstileToken, onProgress = () => {}) {
  if (DEMO) {
    onProgress(0.5);
    await new Promise((r) => setTimeout(r, 1200));
    onProgress(1);
    console.info('[mockup] demo mode: pretending to send', payload);
    return { id: 'demo', demo: true };
  }

  onProgress(0.05);
  const form = new FormData();
  const c = payload.customer;
  for (const k of ['name', 'email', 'phone', 'business', 'note']) form.set(k, c[k] || '');
  form.set('product', payload.product);
  form.set('details', payload.details || '');
  form.set('design', JSON.stringify(payload.design));
  form.set('cf-turnstile-response', turnstileToken || '');

  for (const v of payload.views) {
    const blob = await new Promise((res) => v.canvas.toBlob(res, 'image/png'));
    form.append(`view:${v.id}`, blob, `${v.id}.png`);
  }
  onProgress(0.25);
  for (const s of payload.shots) form.append('shot', await dataUrlToBlob(s.dataUrl), `${s.id}.jpg`);
  for (const f of payload.originals) form.append('original', f, f.name);

  const out = await upload(`${import.meta.env.BASE_URL}api/mockups`, form, (p) => onProgress(0.3 + p * 0.6));
  onProgress(0.92);

  // Email Nick (the mockup is already saved, so a failed email doesn't lose anything)
  if (WEB3FORMS_KEY) {
    try {
      const mail = new FormData();
      mail.set('access_key', WEB3FORMS_KEY);
      mail.set('subject', `New mockup: ${payload.productLabel} from ${c.name || 'a customer'}`);
      mail.set('from_name', 'Osprey Visuals Mockup Studio');
      if (c.email) mail.set('replyto', c.email);
      mail.set('name', c.name);
      mail.set('email', c.email);
      if (c.phone) mail.set('phone', c.phone);
      if (c.business) mail.set('business', c.business);
      mail.set('product', `${payload.productLabel}${payload.details ? ` (${payload.details})` : ''}`);
      mail.set('customer_note', c.note || '(none)');
      mail.set('open_mockup', `${out.adminUrl}\n(Sign in with your email code. Spin it in 3D and pin notes for the team.)`);
      if (out.shots?.length) mail.set('snapshots', out.shots.map((s, i) => `${i + 1}. ${s}`).join('\n'));
      await fetch('https://api.web3forms.com/submit', { method: 'POST', body: mail, headers: { Accept: 'application/json' } });
    } catch (err) {
      console.warn('[mockup] email failed (the mockup is saved in the admin)', err);
    }
  }
  onProgress(1);
  return out;
}

// XMLHttpRequest instead of fetch, for an upload progress bar (several MB on a phone can take a while)
function upload(url, form, onProgress) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', url);
    xhr.responseType = 'json';
    xhr.upload.onprogress = (e) => e.lengthComputable && onProgress(e.loaded / e.total);
    xhr.onload = () => {
      const body = xhr.response || {};
      if (xhr.status >= 200 && xhr.status < 300 && body.id) resolve(body);
      else reject(Object.assign(new Error(body.error || 'The mockup could not be sent.'), { userFacing: !!body.error }));
    };
    xhr.onerror = () => reject(new Error("Can't reach the server. Check your connection and try again."));
    xhr.send(form);
  });
}
