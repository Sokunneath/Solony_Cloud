export function onRequestGet(context) {
  return Response.json({
    message: "Hello from Cloudflare Pages Functions!",
    runtime: "Cloudflare Workers",
    timestamp: new Date().toISOString()
  });
}
