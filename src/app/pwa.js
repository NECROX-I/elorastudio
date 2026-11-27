import { useSyncExternalStore } from "react";

// Install-as-app and offline support.
//  - Android / desktop Chrome: the browser offers an install prompt; we hold on to it and show our own button.
//  - iPhone / iPad: there is no prompt, so we show a two-step hint (Share, then Add to Home Screen).
//  - The service worker (public/sw.js) keeps the pages and images so the site opens with no signal.
//    When a new version is published, onUpdate() lets the app offer a "Refresh" button instead of
//    swapping the page under the visitor.

let deferred = null;
let snap = { canPrompt: false };
const subs = new Set();
const set = (next) => {
  snap = next;
  subs.forEach((f) => f());
};

export const isStandalone = () =>
  window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;

export const isIOS = () =>
  /iphone|ipad|ipod/i.test(window.navigator.userAgent) ||
  (window.navigator.platform === "MacIntel" && window.navigator.maxTouchPoints > 1);

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferred = e;
  set({ canPrompt: true });
});
window.addEventListener("appinstalled", () => {
  deferred = null;
  set({ canPrompt: false });
});

export function useInstall() {
  const s = useSyncExternalStore(
    (f) => (subs.add(f), () => subs.delete(f)),
    () => snap,
    () => snap,
  );
  const standalone = isStandalone();
  return {
    standalone,
    canPrompt: s.canPrompt && !standalone,
    iosHint: isIOS() && !standalone,
    async install() {
      if (!deferred) return "unavailable";
      deferred.prompt();
      const { outcome } = await deferred.userChoice;
      deferred = null;
      set({ canPrompt: false });
      return outcome; // "accepted" | "dismissed"
    },
  };
}

// ---- service worker ----
const updateSubs = new Set();
export const onUpdate = (f) => (updateSubs.add(f), () => updateSubs.delete(f));

// A new version of the site is a new service worker. It saves everything and takes over by itself (see public/sw.js),
// and the page notices the hand-over here. The very first install also "takes over", but that is not an update, so
// it is ignored: only a page that was already under a worker's control is told.
export function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  const secure = window.location.protocol === "https:" || window.location.hostname === "localhost";
  if (!secure) return;

  let controlled = Boolean(navigator.serviceWorker.controller);
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (controlled) updateSubs.forEach((f) => f());
    controlled = true;
  });

  window.addEventListener("load", async () => {
    try {
      const reg = await navigator.serviceWorker.register("/sw.js");
      // Look for a new version whenever the app comes back to the foreground (an installed app can stay open for days).
      document.addEventListener("visibilitychange", () => document.visibilityState === "visible" && reg.update().catch(() => {}));
    } catch (err) {
      console.warn("Service worker not registered:", err);
    }
  });
}

// The "Refresh" button: the new version is already in charge, so a plain reload picks it up.
export const applyUpdate = () => window.location.reload();
