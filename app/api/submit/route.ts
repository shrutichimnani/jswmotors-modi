// POST /api/submit: the lead forms send their details here.
import { handleLead } from '@/lib/lead';

export const dynamic = 'force-dynamic';

const json = (body: object, status: number) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

// Small per-instance rate limit: 10 requests per 10 minutes per IP.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter(t => now - t < 600000);
  arr.push(now);
  hits.set(ip, arr);
  if (hits.size > 5000) hits.clear();
  return arr.length > 10;
}

function clientIp(req: Request) {
  return req.headers.get('cf-connecting-ip') // Cloudflare
    || req.headers.get('x-nf-client-connection-ip') // Netlify
    || (req.headers.get('x-forwarded-for') || '').split(',')[0].trim()
    || '';
}

export async function POST(req: Request) {
  const ip = clientIp(req);
  if (limited(ip || 'unknown')) return json({ ok: false, error: 'Too many requests. Please try again later.' }, 429);
  let body: unknown;
  try {
    const raw = await req.text();
    if (raw.length > 10 * 1024) throw new Error('too large');
    body = JSON.parse(raw);
  } catch {
    return json({ ok: false, error: 'Invalid request.' }, 400);
  }
  const out = await handleLead(body, ip);
  return json(out.body, out.status);
}

export function GET() {
  return json({ ok: false, error: 'Method not allowed.' }, 405);
}
