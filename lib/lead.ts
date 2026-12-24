// Server-only lead handling, used by app/api/submit/route.ts.
// Verifies the Cloudflare Turnstile token, then forwards the lead to Google Sheets and n8n.
import 'server-only';
import { SHOWROOMS } from './locations';

const SOURCES = new Set(['home-page', 'combat-page', 'contact-us-page']);
const clean = (v: unknown, max: number) =>
  String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max);

export type LeadResult = { status: number; body: { ok: boolean; error?: string } };

type LeadEnv = {
  TURNSTILE_SECRET_KEY?: string;
  SHEETS_URL?: string;
  N8N_WEBHOOK_URL?: string;
};

async function verifyTurnstile(token: string, ip: string, secret: string) {
  const form = new URLSearchParams({ secret, response: token });
  if (ip) form.set('remoteip', ip);
  const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST', body: form, signal: AbortSignal.timeout(10000),
  });
  const data = (await r.json()) as { success?: boolean; 'error-codes'?: string[] };
  if (!data.success) console.warn('Turnstile rejected:', (data['error-codes'] || []).join(', '));
  return data.success === true;
}

export async function handleLead(input: unknown, ip: string, env: LeadEnv = process.env as LeadEnv): Promise<LeadResult> {
  const secret = env.TURNSTILE_SECRET_KEY;
  if (!secret || !env.SHEETS_URL || !env.N8N_WEBHOOK_URL) {
    console.error('Form endpoint is not configured: set TURNSTILE_SECRET_KEY, SHEETS_URL and N8N_WEBHOOK_URL.');
    return { status: 500, body: { ok: false, error: 'Something went wrong, please try again.' } };
  }
  const body = (input && typeof input === 'object' ? input : {}) as Record<string, unknown>;
  const token = clean(body.token, 2048);
  if (!token) return { status: 400, body: { ok: false, error: 'Please complete the security check.' } };

  const fullName = clean(body.fullName, 100);
  const showroom = clean(body.showroom, 40);
  const email = clean(body.email, 120);
  // Test drive forms ask for a showroom instead of a city; it also fills the sheet's existing City column.
  const city = showroom || clean(body.city, 80);
  const mobileNumber = clean(body.mobileNumber, 20).replace(/\D/g, '').slice(-10);
  const formSource = clean(body.formSource, 40);
  if ((showroom && !SHOWROOMS.some(s => s.value === showroom)) || (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) {
    return { status: 422, body: { ok: false, error: 'Please check your details and try again.' } };
  }
  if (fullName.length < 2 || city.length < 2 || !/^\d{10}$/.test(mobileNumber) || !SOURCES.has(formSource)) {
    return { status: 422, body: { ok: false, error: 'Please check your details and try again.' } };
  }

  try {
    if (!(await verifyTurnstile(token, ip, secret))) {
      return { status: 403, body: { ok: false, error: 'Security check failed, please try again.' } };
    }
  } catch (err) {
    console.error('Turnstile verification error:', (err as Error).message);
    return { status: 502, body: { ok: false, error: 'Something went wrong, please try again.' } };
  }

  const payload = JSON.stringify({ fullName, mobileNumber, city, formSource, email, ...(showroom && { showroom }) });
  const post = (url: string) => fetch(url, {
    method: 'POST', body: payload, headers: { 'Content-Type': 'text/plain' }, signal: AbortSignal.timeout(15000),
  });
  try {
    const responses = await Promise.all([post(env.SHEETS_URL), post(env.N8N_WEBHOOK_URL)]);
    if (responses.some(r => !r.ok)) throw new Error('Upstream returned ' + responses.map(r => r.status).join('/'));
  } catch (err) {
    console.error('Lead forwarding failed:', (err as Error).message);
    return { status: 502, body: { ok: false, error: 'Something went wrong, please try again.' } };
  }
  return { status: 200, body: { ok: true } };
}
