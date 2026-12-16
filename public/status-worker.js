// Store only public fallback resources. Never cache authenticated pages or API data.
const cacheName = "maja-status-v3";
self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll(["/status.html", "/maja.png"]);
    await self.skipWaiting();
  })());
});
self.addEventListener("activate", event => event.waitUntil((async () => {
  await Promise.all(["maja-status-v1", "maja-status-v2"].map(key => caches.delete(key)));
  await self.clients.claim();
})()));
self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (url.origin !== location.origin || request.method !== "GET") return;
  if (url.pathname === "/maja.png") {
    event.respondWith(fetch(request).catch(() => caches.match("/maja.png", {cacheName})));
    return;
  }
  if (request.mode !== "navigate" || url.pathname.startsWith("/api/")) return;
  event.respondWith((async () => {
    let response;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      response = await fetch(request, {signal:controller.signal});
      if (response.status < 500) return response;
    } catch { /* The network is unavailable. */ }
    finally { clearTimeout(timeout); }
    const page = await caches.match("/status.html", {cacheName});
    if (!page) return response || Response.error();
    const state = !navigator.onLine ? "offline" : "error";
    const html = (await page.text()).replace('data-state=""', 'data-state="' + state + '"');
    const headers = new Headers({"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store"});
    for (const key of ["Content-Security-Policy", "X-Content-Type-Options", "X-Frame-Options", "Referrer-Policy", "Permissions-Policy"]) {
      if (page.headers.has(key)) headers.set(key, page.headers.get(key));
    }
    return new Response(html, {status:503, headers});
  })());
});
