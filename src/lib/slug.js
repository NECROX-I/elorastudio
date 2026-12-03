// Compare two slugs ignoring capitals and stray spaces ("Shy-Fly" = "shy-fly").
export const sameSlug = (a, b) => String(a ?? "").trim().toLowerCase() === String(b ?? "").trim().toLowerCase();
