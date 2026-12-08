// Shared by server.js (local) and netlify/functions/submit.mjs (production).
// Verifies the Cloudflare Turnstile token, then forwards the lead to Google Sheets and n8n.
const SOURCES = new Set(['home-page', 'combat-page', 'contact-us-page']);
const clean = (v, max) => String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max);

async function verifyTurnstile(token, ip, secret) {
  const form = new URLSearchParams({ secret, response: token });
  if (ip) form.set('remoteip', ip);
  const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST', body: form, signal: AbortSignal.timeout(10000),
  });
  const data = await r.json();
  if (!data.success) console.warn('Turnstile rejected:', (data['error-codes'] || []).join(', '));
  return data.success === true;
}

// Returns { status, body } so both runtimes can send it however they like.
async function handleLead(input, ip, env) {
  const secret = env.TURNSTILE_SECRET_KEY;
  if (!secret || !env.SHEETS_URL || !env.N8N_WEBHOOK_URL) {
    console.error('Form endpoint is not configured: set TURNSTILE_SECRET_KEY, SHEETS_URL and N8N_WEBHOOK_URL.');
    return { status: 500, body: { ok: false, error: 'Something went wrong, please try again.' } };
  }
  const body = input && typeof input === 'object' ? input : {};
  const token = clean(body.token, 2048);
  if (!token) return { status: 400, body: { ok: false, error: 'Please complete the security check.' } };

  const fullName = clean(body.fullName, 100);
  const city = clean(body.city, 80);
  const mobileNumber = clean(body.mobileNumber, 20).replace(/\D/g, '').slice(-10);
  const formSource = clean(body.formSource, 40);
  if (fullName.length < 2 || city.length < 2 || !/^\d{10}$/.test(mobileNumber) || !SOURCES.has(formSource)) {
    return { status: 422, body: { ok: false, error: 'Please check your details and try again.' } };
  }

  try {
    if (!(await verifyTurnstile(token, ip, secret))) {
      return { status: 403, body: { ok: false, error: 'Security check failed, please try again.' } };
    }
  } catch (err) {
    console.error('Turnstile verification error:', err.message);
    return { status: 502, body: { ok: false, error: 'Something went wrong, please try again.' } };
  }

  const payload = JSON.stringify({ fullName, mobileNumber, city, formSource });
  const post = url => fetch(url, {
    method: 'POST', body: payload, headers: { 'Content-Type': 'text/plain' }, signal: AbortSignal.timeout(15000),
  });
  try {
    const responses = await Promise.all([post(env.SHEETS_URL), post(env.N8N_WEBHOOK_URL)]);
    if (responses.some(r => !r.ok)) throw new Error('Upstream returned ' + responses.map(r => r.status).join('/'));
  } catch (err) {
    console.error('Lead forwarding failed:', err.message);
    return { status: 502, body: { ok: false, error: 'Something went wrong, please try again.' } };
  }
  return { status: 200, body: { ok: true } };
}

module.exports = { handleLead };
