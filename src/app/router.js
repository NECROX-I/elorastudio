import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

// A very small router for a very small site. Same URLs as before (so search results, links and the prerendered
// pages keep working), with four things an app needs:
//   1. code for the next page is loaded BEFORE the switch, so nothing flashes
//   2. page changes use the browser's View Transitions (slide forward, slide back, fade between tabs)
//   3. every history entry remembers its scroll position (Back lands exactly where you were)
//   4. it knows if there is an earlier page in THIS site to go back to (goBack)

const clean = (p) => p.replace(/\/+$/, "") || "/";
const read = () => ({ path: clean(window.location.pathname), hash: window.location.hash });

// Old links: "/#contact" used to scroll to the form on the homepage. The form now has its own page.
if (window.location.pathname === "/" && window.location.hash === "#contact") window.history.replaceState(window.history.state, "", "/contact");

let loc = read();
let idx = 0; // position of the current entry in this site's history
let loader = null; // (path) => Promise, set once by main.jsx so the router never imports the pages
const subs = new Set();

const subscribe = (f) => (subs.add(f), () => subs.delete(f));
export const useLocation = () => useSyncExternalStore(subscribe, () => loc, () => loc);
export const setRouteLoader = (fn) => (loader = fn);
export const hasHistory = () => idx > 0;

if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
idx = window.history.state?.idx ?? 0;
window.history.replaceState({ ...window.history.state, idx }, "");
window.addEventListener("pagehide", () => window.history.replaceState({ ...window.history.state, y: window.scrollY }, ""));

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function restore(y) {
  const id = decodeURIComponent(window.location.hash.slice(1));
  const el = id ? document.getElementById(id) : null;
  if (typeof y === "number") window.scrollTo({ top: y, behavior: "instant" });
  else if (el) el.scrollIntoView({ behavior: "instant", block: "start" });
  else window.scrollTo({ top: 0, behavior: "instant" });
}

// dir: "forward" | "back" | "tab" run inside a view transition; "none" and "replace" switch at once.
function commit(dir, y) {
  const run = () => {
    flushSync(() => {
      loc = read();
      subs.forEach((f) => f());
    });
    restore(y);
  };
  if (dir === "none" || dir === "replace" || !document.startViewTransition || calm()) return run();
  const root = document.documentElement;
  root.dataset.nav = dir;
  document.startViewTransition(run).finished.finally(() => delete root.dataset.nav);
}

export const prefetch = (to) => {
  try {
    return loader?.(clean(new URL(to, window.location.href).pathname));
  } catch {
    return undefined;
  }
};

// Go to an internal address without reloading. options: { replace, dir }
export async function navigate(to, { replace = false, dir } = {}) {
  const url = new URL(to, window.location.href);
  if (url.origin !== window.location.origin) {
    window.location.href = to;
    return;
  }
  const path = clean(url.pathname);
  const here = window.history.state;

  if (path === loc.path) {
    // Same page: only the section changes (or back to the top).
    window.history.replaceState({ ...here, y: window.scrollY }, "");
    if (url.hash) {
      const el = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      window.history.pushState({ idx: ++idx }, "", url.pathname + url.search + url.hash);
      loc = read();
      subs.forEach((f) => f());
      el?.scrollIntoView({ behavior: calm() ? "auto" : "smooth", block: "start" });
    } else {
      window.scrollTo({ top: 0, behavior: calm() ? "auto" : "smooth" });
    }
    return;
  }

  await loader?.(path); // code first, then switch
  window.history.replaceState({ ...here, y: window.scrollY }, "");
  if (replace) window.history.replaceState({ idx }, "", url.pathname + url.search + url.hash);
  else window.history.pushState({ idx: ++idx }, "", url.pathname + url.search + url.hash);
  commit(replace ? "replace" : dir || "forward");
}

// The in-app Back button: a real Back when there is an earlier page of this site, otherwise the parent page.
export function goBack(fallback = "/") {
  if (hasHistory()) window.history.back();
  else navigate(fallback, { replace: true });
}

window.addEventListener("popstate", async () => {
  const state = window.history.state || {};
  const to = typeof state.idx === "number" ? state.idx : idx;
  const dir = to < idx ? "back" : "forward";
  idx = to;
  const moved = clean(window.location.pathname) !== loc.path;
  if (moved) await loader?.(clean(window.location.pathname));
  commit(moved ? dir : "none", typeof state.y === "number" ? state.y : undefined);
});
