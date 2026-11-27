import { useSyncExternalStore } from "react";

// Which project sheet is open, and which service or solution it was opened for.
// openEnquiry("Web & UI/UX Development") opens the sheet with that choice already ticked.
// On the Contact page the form is already on screen, so the same call just ticks the choice there.
export const NOT_SURE = "Not sure yet";

let state = { open: false, topic: null, nonce: 0 };
const subs = new Set();
const set = (next) => {
  state = next;
  subs.forEach((f) => f());
};

export function openEnquiry(topic) {
  if (window.location.pathname.replace(/\/+$/, "") === "/contact") {
    window.dispatchEvent(new CustomEvent("elora:topic", { detail: topic ?? null }));
    document.getElementById("brief")?.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  set({ open: true, topic: topic ?? null, nonce: state.nonce + 1 });
}
export const closeEnquiry = () => state.open && set({ ...state, open: false });

export const useEnquiry = () =>
  useSyncExternalStore(
    (f) => (subs.add(f), () => subs.delete(f)),
    () => state,
    () => state,
  );
