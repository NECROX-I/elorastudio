import { useEffect } from "react";
import { OG_IMAGE, abs, breadcrumbLd } from "../config/seo.js";

// Sets the page title, description, canonical link, social-share tags and breadcrumb data for the current page,
// and puts the previous values back when the page is left (so the homepage keeps the tags from index.html).
// Search engines that run JavaScript read these; the build step writes the same values into static HTML for the rest.
export default function usePageMeta({ title, description, path, crumbs, noindex = false }) {
  useEffect(() => {
    const undo = [];
    const head = document.head;

    const meta = (attr, name, content) => {
      let el = head.querySelector(`meta[${attr}="${name}"]`);
      if (el) {
        const prev = el.getAttribute("content");
        undo.push(() => el.setAttribute("content", prev));
      } else {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        head.appendChild(el);
        undo.push(() => el.remove());
      }
      el.setAttribute("content", content);
    };

    const prevTitle = document.title;
    document.title = title;
    undo.push(() => (document.title = prevTitle));

    const url = abs(path);
    let link = head.querySelector('link[rel="canonical"]');
    if (link) {
      const prev = link.getAttribute("href");
      undo.push(() => link.setAttribute("href", prev));
    } else {
      link = document.createElement("link");
      link.setAttribute("rel", "canonical");
      head.appendChild(link);
      undo.push(() => link.remove());
    }
    link.setAttribute("href", url);

    meta("name", "description", description);
    meta("property", "og:title", title);
    meta("property", "og:description", description);
    meta("property", "og:url", url);
    meta("property", "og:image", abs(OG_IMAGE));
    meta("name", "twitter:title", title);
    meta("name", "twitter:description", description);
    meta("name", "twitter:image", abs(OG_IMAGE));
    if (noindex) meta("name", "robots", "noindex");

    if (crumbs?.length) {
      const ld = document.createElement("script");
      ld.type = "application/ld+json";
      ld.id = "page-ld";
      ld.textContent = JSON.stringify(breadcrumbLd(crumbs));
      head.appendChild(ld);
      undo.push(() => ld.remove());
    }

    return () => undo.reverse().forEach((f) => f());
  // crumbs is derived from path, so path alone is enough to re-run when the page changes.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [title, description, path, noindex]);
}
