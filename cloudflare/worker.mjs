// Cloudflare entry point: the Next.js app, plus video streaming.
// Cloudflare's static files ignore Range requests, and Safari/iPhones won't play a video served that way.
import app from '../.open-next/worker.js';

async function serveVideo(request, env, ctx) {
  const url = new URL(request.url);
  const key = new Request(url.origin + url.pathname);
  const range = request.headers.get('range');
  const head = request.method === 'HEAD';

  // Once stored, the edge cache answers Range requests itself.
  const hit = await caches.default.match(new Request(key, { headers: range ? { range } : {} })).catch(() => undefined);
  if (hit) {
    const out = new Response(head ? null : hit.body, hit);
    out.headers.set('Accept-Ranges', 'bytes');
    return out;
  }

  const file = await env.ASSETS.fetch(key);
  if (!file.ok) return file;
  const bytes = new Uint8Array(await file.arrayBuffer());
  const size = bytes.byteLength;
  const headers = new Headers({
    'Content-Type': 'video/mp4',
    'Content-Length': String(size),
    'Cache-Control': 'public, max-age=604800',
    'Accept-Ranges': 'bytes',
    'X-Content-Type-Options': 'nosniff',
  });
  ctx.waitUntil(caches.default.put(key, new Response(bytes, { headers })).catch(() => {}));

  const m = /^bytes=(\d*)-(\d*)$/.exec(range?.trim() ?? '');
  if (!m || (!m[1] && !m[2])) return new Response(head ? null : bytes, { headers });
  const start = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2]));
  const end = m[1] && m[2] ? Math.min(Number(m[2]), size - 1) : size - 1;
  if (start >= size || start > end) {
    return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
  }
  headers.set('Content-Range', `bytes ${start}-${end}/${size}`);
  headers.set('Content-Length', String(end - start + 1));
  return new Response(head ? null : bytes.subarray(start, end + 1), { status: 206, headers });
}

export default {
  async fetch(request, env, ctx) {
    const { pathname } = new URL(request.url);
    if (pathname.endsWith('.mp4') && (request.method === 'GET' || request.method === 'HEAD')) {
      return serveVideo(request, env, ctx);
    }
    return app.fetch(request, env, ctx);
  },
};
