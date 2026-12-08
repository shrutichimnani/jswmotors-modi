import lead from '../../lib/lead.js';

export default async (req, context) => {
  if (req.method !== 'POST') return Response.json({ ok: false, error: 'Method not allowed.' }, { status: 405 });
  let body;
  try { body = JSON.parse(await req.text()); } catch { return Response.json({ ok: false, error: 'Invalid request.' }, { status: 400 }); }
  const { status, body: out } = await lead.handleLead(body, context.ip, process.env);
  return Response.json(out, { status, headers: { 'Cache-Control': 'no-store' } });
};

export const config = { path: '/api/submit' };
