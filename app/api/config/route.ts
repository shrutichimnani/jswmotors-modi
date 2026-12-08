// GET /api/config: hands the public Turnstile site key to the page, so it lives in env vars rather than in the HTML.
export const dynamic = 'force-dynamic';

export function GET() {
  return Response.json(
    { turnstileSiteKey: process.env.TURNSTILE_SITE_KEY || '' },
    { headers: { 'Cache-Control': 'public, max-age=300' } },
  );
}
