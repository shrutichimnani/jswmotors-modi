// Server-only lead handling, used by app/api/submit/route.ts.
// Verifies the Cloudflare Turnstile token, then forwards the lead to Google Sheets and n8n.
import 'server-only';
import { FIELDS, ORIGIN_FIELDS, PURPOSES, RULES, type LeadField } from './lead-fields';
import { phoneNumber } from './phone';

// 'home-page' is the old name of 'vision-page': still accepted from pages opened before the rename.
const SOURCES = new Set(['vision-page', 'home-page', 'combat-page', 'combat-hero', 'contact-us-page', 'nav-popup', 'side-panel-popup']);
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

  const purpose = PURPOSES.find(p => p.value === body.purpose)?.value;
  const formSource = clean(body.formSource, 40);
  // Only what this purpose asks for is read; anything else sent along is ignored.
  const lead: Partial<Record<LeadField, string>> = {};
  if (purpose) for (const f of FIELDS[purpose]) lead[f] = clean(body[f], f === 'message' ? 2000 : 120);
  if (!purpose || !SOURCES.has(formSource) || FIELDS[purpose].some(f => !RULES[f](lead[f]!))) {
    return { status: 422, body: { ok: false, error: 'Please check your details and try again.' } };
  }
  lead.mobileNumber = phoneNumber(lead.mobileNumber!);

  try {
    if (!(await verifyTurnstile(token, ip, secret))) {
      return { status: 403, body: { ok: false, error: 'Security check failed, please try again.' } };
    }
  } catch (err) {
    console.error('Turnstile verification error:', (err as Error).message);
    return { status: 502, body: { ok: false, error: 'Something went wrong, please try again.' } };
  }

  const origin = Object.fromEntries(ORIGIN_FIELDS.map(f => [f, clean(body[f], 150)]));
  // For test drives the showroom is also sent as the city, which n8n already reads.
  const payload = JSON.stringify({ purpose, ...lead, ...(lead.showroom && { city: lead.showroom }), formSource, ...origin });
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
