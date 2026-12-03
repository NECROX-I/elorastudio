/* ELORA Studio service worker. No build plugin: it reads what the build produced.
 *
 *  - On install it saves the page shell and every script and style file the shell lists (plus the page chunks
 *    those scripts name), so the whole site opens with no signal.
 *  - Pages:   network first (always fresh when online), the saved copy when the network is slow or gone.
 *  - /assets: cache first. File names carry a hash, so a saved file is never out of date.
 *  - Images and fonts: show the saved copy at once, refresh it in the background.
 *  - /api is never touched, so a brief is never queued or faked: offline, the form says it could not send.
 *
 * BUILD is stamped by scripts/prerender.mjs on every build. A new BUILD makes this file differ, which is how
 * the browser notices an update. A new worker takes over by itself as soon as it has saved everything (skipWaiting
 * at the end of install, claim in activate); the page sees the hand-over and offers "A new version is ready".
 */
const BUILD = "dev";
const SHELL = `elora-shell-${BUILD}`;
const ASSETS = `elora-assets-${BUILD}`;
const MEDIA = "elora-media-v1"; // kept across builds: pictures rarely change
const MEDIA_LIMIT = 90;

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const shell = await caches.open(SHELL);
      const home = await fetch("/", { cache: "reload" });
      await shell.put("/", home.clone());
      const html = await home.text();

      const assets = await caches.open(ASSETS);
      const entry = [...new Set(html.match(/\/assets\/[^"'\s>]+\.(?:js|css)/g) ?? [])];
      await assets.addAll(entry);

      // The page chunks are named inside the scripts (as "assets/X.js" or "./X.js"), and they import shared chunks in turn:
      // follow those names until nothing new turns up, so every page works offline, even ones never opened.
      const seen = new Set(entry);
      const queue = entry.filter((u) => u.endsWith(".js"));
      while (queue.length) {
        const url = queue.shift();
        const text = await (await assets.match(url))?.text();
        for (const m of text?.match(/(?:\.\/|assets\/)[A-Za-z0-9_.-]+\.(?:js|css)/g) ?? []) {
          const next = new URL(m.startsWith("assets/") ? `/${m}` : m, self.location.origin + url).pathname;
          if (seen.has(next)) continue;
          seen.add(next);
          try {
            await assets.add(next);
            if (next.endsWith(".js")) queue.push(next);
          } catch {
            /* a name that is not a real file: skip it */
          }
        }
      }

      await shell.addAll(["/offline.html", "/manifest.webmanifest", "/favicon.png", "/logo-mark-t.webp", "/elora-banner-768.webp", "/elora-banner-1152.webp"]);

      // Everything is saved: take over now instead of waiting for every open tab to close.
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keep = [SHELL, ASSETS, MEDIA];
      for (const key of await caches.keys()) if (key.startsWith("elora-") && !keep.includes(key)) await caches.delete(key);
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  if (url.origin !== self.location.origin) {
    if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") event.respondWith(fresh(req, MEDIA));
    return;
  }
  if (url.pathname.startsWith("/api/")) return;
  if (req.mode === "navigate") return event.respondWith(page(req));
  if (url.pathname.startsWith("/assets/")) return event.respondWith(saved(req, ASSETS));
  if (/\.(?:webp|png|jpe?g|gif|svg|ico|woff2?)$/i.test(url.pathname)) return event.respondWith(fresh(req, MEDIA));
});

async function page(req) {
  const shell = await caches.open(SHELL);
  const net = fetch(req).then((res) => {
    if (res.ok) shell.put(req, res.clone());
    return res;
  });
  net.catch(() => {}); // handled below; stops a late failure being reported as unhandled
  const slow = new Promise((resolve) => setTimeout(resolve, 5000, null));
  try {
    const first = await Promise.race([net, slow]);
    if (first) return first;
  } catch {
    /* offline: fall through to the saved copy */
  }
  // Every page is the same shell (the router runs in the browser), so "/" can stand in for any address.
  const copy = (await shell.match(req, { ignoreSearch: true })) || (await shell.match("/"));
  if (copy) return copy;
  return net.catch(async () => (await shell.match("/offline.html")) || Response.error());
}

async function saved(req, name) {
  const cache = await caches.open(name);
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok) cache.put(req, res.clone());
  return res;
}

async function fresh(req, name) {
  const cache = await caches.open(name);
  const hit = await cache.match(req);
  const net = fetch(req)
    .then((res) => {
      if (res.ok || res.type === "opaque") cache.put(req, res.clone()).then(() => trim(cache, MEDIA_LIMIT));
      return res;
    })
    .catch(() => hit || Response.error());
  return hit || net;
}

async function trim(cache, max) {
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - max; i++) await cache.delete(keys[i]);
}
