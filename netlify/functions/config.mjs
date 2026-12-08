// Hands the public Turnstile site key to the page, so it lives in env vars rather than in the HTML.
export default async () => Response.json(
  { turnstileSiteKey: process.env.TURNSTILE_SITE_KEY || '' },
  { headers: { 'Cache-Control': 'public, max-age=300' } },
);

export const config = { path: '/api/config' };
