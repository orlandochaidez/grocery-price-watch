/* Grocery Price Watch service worker.
   Bump CACHE version whenever shell files change (index/cart/styles/app/cart/i18n/icons).
   Data files (data*.js) are network-first, so price flips are never served stale online. */
const CACHE = "gpw-v2";
const SHELL = [
  "./",
  "index.html",
  "cart.html",
  "styles.css",
  "app.js",
  "cart.js",
  "i18n.js",
  "data.js",
  "data-columbus.js",
  "data-youngstown.js",
  "data-california.js",
  "data-losangeles.js",
  "data-history.js",
  "manifest.webmanifest",
  "icon-192.png",
  "icon-512.png",
  "icon-maskable-512.png",
  "apple-touch-icon.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const path = url.pathname;
  const isHTML = req.mode === "navigate" || path.endsWith(".html") || path.endsWith("/");
  const isData = /\/data[^/]*\.js$/.test(path);

  if (isHTML || isData) {
    // Network-first: fresh prices/pages online, cache fallback offline.
    e.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() =>
          caches.match(req, { ignoreSearch: true }).then(
            (hit) => hit || (isHTML ? caches.match("index.html", { ignoreSearch: true }) : undefined)
          )
        )
    );
    return;
  }

  // Stale-while-revalidate for css/js/icons/images.
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => {
      const network = fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => hit);
      return hit || network;
    })
  );
});
