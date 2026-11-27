// Share a page with the phone's own share sheet; fall back to copying the link.
// Resolves to "shared", "copied", "cancelled" or "failed" so the caller can show the right message.
export async function sharePage({ title, text, url = window.location.href }) {
  if (navigator.share) {
    try {
      await navigator.share({ title, text, url });
      return "shared";
    } catch (e) {
      if (e?.name === "AbortError") return "cancelled";
    }
  }
  return copyText(url);
}

export async function copyText(value) {
  try {
    await navigator.clipboard.writeText(value);
    return "copied";
  } catch {
    return "failed";
  }
}

// A tiny tap of vibration on phones that support it. Silent everywhere else and for people who asked for less motion.
export function tap(ms = 8) {
  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    navigator.vibrate?.(ms);
  } catch {
    /* not supported */
  }
}
