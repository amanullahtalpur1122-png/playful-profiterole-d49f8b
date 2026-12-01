/* StudySpace service worker: lets the app open offline and be installed.
   Change VERSION whenever you upload a new index.html, so phones pick up the update. */
const VERSION = "studyspace-v1";
const SHELL = ["./", "index.html", "manifest.webmanifest", "favicon.ico", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png"];
const LIB_HOSTS = ["cdnjs.cloudflare.com", "fonts.googleapis.com", "fonts.gstatic.com"];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    await Promise.all(SHELL.map((url) => cache.add(url).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter((n) => n !== VERSION).map((n) => caches.delete(n)));
    await self.clients.claim();
  })());
});

async function networkFirst(request) {
  const cache = await caches.open(VERSION);
  try {
    const fresh = await fetch(request);
    if (fresh && fresh.ok) cache.put(request, fresh.clone());
    return fresh;
  } catch (error) {
    return (await cache.match(request, { ignoreSearch: true })) || (await cache.match("index.html")) || Response.error();
  }
}

async function staleWhileRevalidate(request) {
  const cache = await caches.open(VERSION);
  const cached = await cache.match(request);
  const refresh = fetch(request).then((response) => {
    if (response && (response.ok || response.type === "opaque")) cache.put(request, response.clone());
    return response;
  }).catch(() => null);
  return cached || (await refresh) || Response.error();
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;               // never touch AI calls or other POSTs
  const url = new URL(request.url);
  if (url.origin === self.location.origin) {
    event.respondWith(request.mode === "navigate" ? networkFirst(request) : staleWhileRevalidate(request));
  } else if (LIB_HOSTS.includes(url.hostname)) {
    event.respondWith(staleWhileRevalidate(request));  // PDF/ZIP libraries and fonts keep working offline after the first use
  }
  // Everything else (Google AI, WhatsApp...) goes straight to the network.
});
