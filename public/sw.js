/* Toranj PWA service worker — minimal & safe.
   - static assets: stale-while-revalidate
   - documents: network-first with cache fallback
   - dev hosts & preview hosts are bypassed to avoid stale chunks */
const VERSION = "toranj-v1";
const ASSETS = `${VERSION}-assets`;
const PAGES = `${VERSION}-pages`;

const HOST = self.location.hostname;
const SKIP =
  HOST === "localhost" ||
  HOST === "127.0.0.1" ||
  HOST.startsWith("preview-") ||
  HOST.endsWith(".local");

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => !k.startsWith(VERSION))
            .map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (SKIP) return;
  const { request } = e;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const isStatic =
    url.pathname.startsWith("/_next/static") ||
    url.pathname.startsWith("/images/") ||
    url.pathname.startsWith("/fonts/") ||
    url.pathname.startsWith("/icons/") ||
    url.pathname === "/manifest.webmanifest";

  if (isStatic) {
    e.respondWith(
      caches.open(ASSETS).then(async (cache) => {
        const hit = await cache.match(request);
        const net = fetch(request)
          .then((res) => {
            if (res && res.ok) cache.put(request, res.clone());
            return res;
          })
          .catch(() => hit);
        return hit || net;
      })
    );
    return;
  }

  if (request.mode === "navigate") {
    e.respondWith(
      fetch(request)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(PAGES).then((c) => c.put(request, copy));
          }
          return res;
        })
        .catch(
          async () =>
            (await caches.match(request)) ||
            (await caches.match("/")) ||
            new Response(
              "<!doctype html><html lang=fa dir=rtl><meta charset=utf-8><meta name=viewport content='width=device-width,initial-scale=1'><body style='margin:0;display:grid;place-items:center;height:100vh;background:#071309;color:#a4e75a;font-family:sans-serif'><div style=text-align:center><div style=font-size:64px>✦</div><h1>اتصال برقرار نیست</h1><p>پس از اتصال به اینترنت، دوباره تلاش کنید.</p></div></body></html>",
              { headers: { "Content-Type": "text/html; charset=utf-8" } }
            )
        )
    );
  }
});
