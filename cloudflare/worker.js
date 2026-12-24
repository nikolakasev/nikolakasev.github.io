// Pages advanced mode. Only configured page routes invoke the worker.
const sources = [
  "chatgpt.com",
  "gemini.google.com",
  "claude.ai",
  "perplexity.ai",
  "copilot.microsoft.com",
];
function sourceOf(request) {
  const value = request.headers.get("referer");
  if (!value) return;
  try {
    const { protocol, hostname } = new URL(value);
    if (protocol === "https:")
      return sources.find(
        (domain) => hostname === domain || hostname.endsWith("." + domain),
      );
  } catch {
    return;
  }
}
export function handler({ origin, routes, aliases }) {
  return {
    async fetch(request, env, ctx) {
      const url = new URL(request.url);
      const path = url.pathname;
      const canonical = Object.hasOwn(aliases, path) ? aliases[path] : path;
      const production = url.origin === origin;
      const liveDomain =
        url.hostname === new URL(origin).hostname ||
        url.hostname === "www." + new URL(origin).hostname;
      if (canonical !== path || (liveDomain && !production)) {
        return Response.redirect(
          (liveDomain ? origin : url.origin) + canonical + url.search,
          301,
        );
      }
      const response = await env.ASSETS.fetch(request);
      if (!production) {
        const copy = new Response(response.body, response);
        copy.headers.set("X-Robots-Tag", "noindex");
        return copy;
      }
      if (
        request.method === "GET" &&
        response.status === 200 &&
        routes.includes(path) &&
        response.headers.get("content-type")?.includes("text/html") &&
        env.REFERRALS
      ) {
        const source = sourceOf(request);
        if (source) {
          const day = new Date().toISOString().slice(0, 10);
          ctx.waitUntil(
            Promise.resolve()
              .then(() =>
                env.REFERRALS.prepare(
                  "INSERT INTO referrals(day,source,path,requests) VALUES(?,?,?,1) ON CONFLICT(day,source,path) DO UPDATE SET requests=requests+1",
                )
                  .bind(day, source, path)
                  .run(),
              )
              .catch(() => console.warn("Referral counter unavailable")),
          );
        }
      }
      return response;
    },
  };
}
