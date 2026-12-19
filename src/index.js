// Browsers get the landing page at "/"; AltStore, SideStore and other non-browser clients get source.json,
// so the bare address works as a source URL too.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/" || url.pathname === "/index.json") {
      const accept = request.headers.get("accept") || "";
      const ua = request.headers.get("user-agent") || "";
      const isApp = /AltStore|SideStore|CFNetwork|Darwin/i.test(ua) && !/Safari|Mozilla/i.test(ua);
      if (url.pathname === "/index.json" || isApp || !accept.includes("text/html")) {
        const res = await env.ASSETS.fetch(new Request(new URL("/source.json", url), request));
        return new Response(res.body, { status: res.status, headers: {
          "content-type": "application/json; charset=utf-8", "access-control-allow-origin": "*",
          "cache-control": "public, max-age=300", "vary": "Accept, User-Agent" } });
      }
    }
    return env.ASSETS.fetch(request);
  },
};
