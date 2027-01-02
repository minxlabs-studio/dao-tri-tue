// Cloudflare trả nguyên file khi trình duyệt chỉ xin một đoạn, còn Safari trên iPhone cần đúng đoạn đó mới phát tiếng.
// Chỉ file mp3 đi qua đây, mọi file khác Cloudflare tự trả.
export default {
  async fetch(req, env) {
    const xin = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get('range') || '');
    const r = await env.ASSETS.fetch(req);
    const h = new Headers(r.headers);
    if (r.status !== 200) return r;
    h.set('Accept-Ranges', 'bytes');
    if (!xin || (!xin[1] && !xin[2]) || req.method !== 'GET') return new Response(r.body, { status: 200, headers: h });
    const b = await r.arrayBuffer(), n = b.byteLength;
    const dau = xin[1] ? +xin[1] : Math.max(0, n - +xin[2]);
    const cuoi = xin[1] && xin[2] ? Math.min(+xin[2], n - 1) : n - 1;
    h.delete('Content-Length');
    if (dau > cuoi) { h.set('Content-Range', `bytes */${n}`); return new Response(null, { status: 416, headers: h }); }
    h.set('Content-Range', `bytes ${dau}-${cuoi}/${n}`);
    return new Response(b.slice(dau, cuoi + 1), { status: 206, headers: h });
  }
};
