// Cloudflare Turnstile ("are you human") check, shared by the public upload endpoints
// (contact-form files and Mockup Studio submissions). Secret: Pages secret TURNSTILE_SECRET.
export async function humanCheck(token, request, env, hostname) {
  if (!token || typeof token !== 'string' || token.length > 2048) return false;
  const body = new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: token });
  const ip = request.headers.get('CF-Connecting-IP');
  if (ip) body.set('remoteip', ip);
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
    const out = await res.json();
    // Test keys report "example.com"; real keys report the page's hostname
    return out.success === true && (out.hostname === hostname || out.hostname === 'example.com');
  } catch {
    return false;
  }
}
