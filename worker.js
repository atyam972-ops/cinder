// Cinder static site worker: serves the files in public/ and falls back to
// index.html for client-side routes (the app has its own router).
const ASSET_RE = /\.[a-zA-Z0-9]+$/;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const res = await env.ASSETS.fetch(request);
    const isRoute = request.method === 'GET' && !ASSET_RE.test(url.pathname);
    if (res.status === 404 && isRoute) {
      const indexUrl = new URL('/', url);
      return env.ASSETS.fetch(new Request(indexUrl.toString(), { method: 'GET', headers: request.headers }));
    }
    return res;
  },
};
