// Slugs are compared without regard to case or stray spaces, so "Shy-Fly", "shy-fly" and "Shy-Fly " all mean the
// same project. Used for project URLs (/work/<slug>) and for matching feedback to its project.
// Plain data only (no imports), so Node can run it too: src/data/works.js is read by scripts/prerender.mjs.
const key = (s) => String(s ?? "").trim().toLowerCase();

export const sameSlug = (a, b) => key(a) === key(b);
