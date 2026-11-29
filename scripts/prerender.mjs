// Runs after `vite build` (see package.json). For every Services, Solutions, Work, Contact and project page it writes
// dist/<page>/index.html: a copy of the built index.html with that page's own <title>, description, canonical URL,
// social-share tags and breadcrumb data, plus a small hidden block of text and links inside #root.
// Why: this site is a single-page app, so without this every address would serve the homepage's tags to anything
// that does not run JavaScript (WhatsApp, LinkedIn, some crawlers). React replaces the hidden block when it starts.
// Titles and descriptions come from src/config/seo.js and the data files, so there is nothing to keep in sync here.
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { OG_IMAGE, SITE_URL, abs, allRoutes, breadcrumbLd } from "../src/config/seo.js";
import { FEEDBACK } from "../src/data/feedback.js";
import { SERVICES } from "../src/data/services.js";
import { SOLUTIONS } from "../src/data/solutions.js";
import { WORKS } from "../src/data/works.js";
import { sameSlug } from "../src/lib/slug.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Replace one tag and fail loudly if the template does not contain it, so a changed index.html is noticed.
function swap(html, pattern, replacement, label) {
  if (!pattern.test(html)) throw new Error(`prerender: could not find ${label} in dist/index.html`);
  return html.replace(pattern, () => replacement);
}
const metaTag = (attr, name) => new RegExp(`<meta\\s+${attr}="${name}"\\s+content="[^"]*"\\s*>`);

const links = (items, base) => items.map((i) => `<li><a href="${base}/${i.slug}">${esc(i.title)}</a></li>`).join("");

function render(r) {
  let html = template;
  html = swap(html, /<title>[^<]*<\/title>/, `<title>${esc(r.title)}</title>`, "<title>");
  html = swap(html, metaTag("name", "description"), `<meta name="description" content="${esc(r.description)}">`, "description");
  html = swap(html, metaTag("property", "og:title"), `<meta property="og:title" content="${esc(r.title)}">`, "og:title");
  html = swap(html, metaTag("property", "og:description"), `<meta property="og:description" content="${esc(r.description)}">`, "og:description");
  html = swap(html, metaTag("property", "og:url"), `<meta property="og:url" content="${abs(r.path)}">`, "og:url");
  html = swap(html, metaTag("property", "og:image"), `<meta property="og:image" content="${abs(OG_IMAGE)}">`, "og:image");
  html = swap(html, metaTag("name", "twitter:title"), `<meta name="twitter:title" content="${esc(r.title)}">`, "twitter:title");
  html = swap(html, metaTag("name", "twitter:description"), `<meta name="twitter:description" content="${esc(r.description)}">`, "twitter:description");
  html = swap(html, metaTag("name", "twitter:image"), `<meta name="twitter:image" content="${abs(OG_IMAGE)}">`, "twitter:image");
  html = swap(html, /<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${abs(r.path)}">`, "canonical");
  html = html.replace(/<link rel="preload" as="image" href="\/(?:hero-arch|banner)\.webp"[^>]*>\s*/g, ""); // homepage-only image

  const ld = `<script type="application/ld+json">${JSON.stringify(breadcrumbLd(r.crumbs))}</script>`;
  const css = "<style>.seo-fallback{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}</style>";
  html = swap(html, /<\/head>/, `${ld}${css}</head>`, "</head>");

  const fallback =
    `<div class="seo-fallback"><h1>${esc(r.h1)}</h1><p>${esc(r.description)}</p>` +
    `<nav aria-label="Services"><ul>${links(SERVICES, "/services")}</ul></nav>` +
    `<nav aria-label="Solutions"><ul>${links(SOLUTIONS, "/solutions")}</ul></nav></div>`;
  html = swap(html, /<div id="root"><\/div>/, `<div id="root">${fallback}</div>`, '<div id="root">');
  return html;
}

// Stamp the service worker with this build. A different build makes dist/sw.js differ, which is how browsers (and the
// app's "A new version is ready" Refresh button) notice an update. Built files carry hashed names, so hashing the HTML is enough.
const swFile = path.join(dist, "sw.js");
if (fs.existsSync(swFile)) {
  const build = crypto.createHash("sha1").update(template).digest("hex").slice(0, 10);
  const sw = fs.readFileSync(swFile, "utf8");
  if (!sw.includes('const BUILD = "dev";')) throw new Error("prerender: could not find the BUILD line in dist/sw.js");
  fs.writeFileSync(swFile, sw.replace('const BUILD = "dev";', `const BUILD = "${build}";`));
  console.log(`prerender: service worker stamped ${build}`);
}

const routes = allRoutes();
for (const r of routes) {
  const html = render(r);
  // Project slugs have capitals ("Shy-Fly") and the app accepts any case (src/lib/slug.js), but Vercel serves files
  // case-sensitively. So a lowercase copy is written too: /work/shy-fly then gets this page's title and preview as well
  // instead of the homepage's. Its canonical link still names the real address, so search engines count it as one page.
  for (const p of new Set([r.path, r.path.toLowerCase()])) {
    const dir = path.join(dist, ...p.split("/").filter(Boolean));
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), html);
  }
}
console.log(`prerender: wrote ${routes.length} pages`);

// The sitemap is edited by hand (see MANAGING.md). Warn if it is missing a page.
const sitemap = fs.readFileSync(path.join(root, "public", "sitemap.xml"), "utf8");
const expected = routes.map((r) => r.path); // includes every /work/<slug> project page
const missing = expected.filter((p) => !sitemap.includes(`<loc>${SITE_URL}${p}</loc>`));
if (missing.length) console.warn(`prerender: public/sitemap.xml is missing ${missing.length} page(s):\n  ${missing.join("\n  ")}`);

// Feedback appears on the project page named by its `project` field. Warn about any quote that names no real project.
const unplaced = FEEDBACK.filter((f) => !WORKS.some((w) => sameSlug(w.slug, f.project)));
if (unplaced.length) console.warn(`prerender: ${unplaced.length} feedback quote(s) match no project slug in src/data/works.js and are not shown:\n  ${unplaced.map((f) => `"${f.project || "(no project)"}" (${f.name})`).join("\n  ")}`);
