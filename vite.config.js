import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

// `npm run build` warns about a client quote whose project matches no slug in src/content.js.
const checkFeedback = () => ({
  name: "check-feedback",
  apply: "build",
  async buildStart() {
    try {
      const load = (p) => import(pathToFileURL(path.resolve(p)).href);
      const [{ FEEDBACK }, { WORKS }, { sameSlug }] = await Promise.all([load("src/data/feedback.js"), load("src/content.js"), load("src/lib/slug.js")]);
      for (const f of FEEDBACK)
        if (!WORKS.some((w) => sameSlug(w.slug, f.project)))
          this.warn(`Feedback from "${f.name}" names project "${f.project}", which matches no slug in src/content.js, so it is not shown anywhere.`);
    } catch (e) {
      this.warn(`Feedback check skipped: ${e.message}`);
    }
  },
});

// Stamps a fresh build id into dist/sw.js so browsers notice every new deploy.
const stampSW = () => ({
  name: "stamp-sw",
  apply: "build",
  closeBundle() {
    const f = "dist/sw.js";
    if (fs.existsSync(f)) fs.writeFileSync(f, fs.readFileSync(f, "utf8").replace('const BUILD = "dev"', `const BUILD = "${Date.now()}"`));
  },
});

export default defineConfig({ plugins: [react(), checkFeedback(), stampSW()] });
