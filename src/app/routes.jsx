import Home from "../pages/Home";
import NotFound from "../pages/NotFound";
import { getService } from "../data/services";
import { getSolution } from "../data/solutions";
import lazyPage from "./lazyPage";

// Every address the site answers to. The URLs are the same as before the redesign, so search results,
// shared links and the prerendered pages (scripts/prerender.mjs) all keep working.
//
// Home and "not found" ship in the main file so the first screen paints at once; every other page is its own small
// file that loads when it is first needed (and is warmed up as soon as a link is touched).
//
// What a route can say about itself:
//   tab        which bottom-bar tab is lit          nav      which top-bar link is lit (desktop)
//   back       the parent page. Setting it makes the bar show Back + `section` instead of the brand
//   backLabel  the parent's name, for the small "back to ..." link the desktop shows above the page
//   topic      the service or solution this page is about: the Start button opens the sheet with it ticked
//   immersive  full screen, no bars (the image viewer)       footer   show the quiet footer
const Services = lazyPage(() => import("../pages/Services"));
const ServiceDetail = lazyPage(() => import("../pages/ServiceDetail"));
const Solutions = lazyPage(() => import("../pages/Solutions"));
const SolutionDetail = lazyPage(() => import("../pages/SolutionDetail"));
const Work = lazyPage(() => import("../pages/Work"));
const Project = lazyPage(() => import("../pages/Project"));
const Viewer = lazyPage(() => import("../pages/Viewer"));
const About = lazyPage(() => import("../pages/About"));
const Contact = lazyPage(() => import("../pages/Contact"));
const Privacy = lazyPage(() => import("../pages/Privacy"));

Home.load = NotFound.load = () => Promise.resolve();

export function resolve(path) {
  const [a, b, c, d] = path.split("/").filter(Boolean);
  const hit = (o) => ({ path, params: {}, ...o });
  const missing = (back = "/", label = "Back to home", what = "Page") =>
    hit({ name: "notfound", Page: NotFound, back, section: what, params: { what, backHref: back, backLabel: label } });

  if (!a || path === "/index.html") return hit({ name: "home", Page: Home, tab: "home", nav: "home", footer: true });
  if (d) return missing();

  switch (a) {
    case "services":
      if (c) return missing("/services", "Back to Services", "Service");
      return b
        ? hit({ name: "service", Page: ServiceDetail, tab: "services", nav: "services", back: "/services", backLabel: "Services", section: "Services", topic: getService(b)?.title, params: { slug: b } })
        : hit({ name: "services", Page: Services, tab: "services", nav: "services" });
    case "solutions":
      if (c) return missing("/solutions", "Back to Solutions", "Solution");
      return b
        ? hit({ name: "solution", Page: SolutionDetail, tab: "services", nav: "solutions", back: "/solutions", backLabel: "Solutions", section: "Solutions", topic: getSolution(b)?.title, params: { slug: b } })
        : hit({ name: "solutions", Page: Solutions, tab: "services", nav: "solutions" });
    case "work":
      if (!b) return hit({ name: "work", Page: Work, tab: "work", nav: "work" });
      if (c) return hit({ name: "viewer", Page: Viewer, tab: "work", nav: "work", immersive: true, params: { slug: b, n: c } });
      return hit({ name: "project", Page: Project, tab: "work", nav: "work", back: "/work", backLabel: "Our Work", section: "Our Work", params: { slug: b } });
    case "about":
      return c || b ? missing() : hit({ name: "about", Page: About, tab: "about", nav: "about", footer: true });
    case "contact":
      return c || b ? missing() : hit({ name: "contact", Page: Contact, footer: true });
    case "privacy":
      return c || b ? missing() : hit({ name: "privacy", Page: Privacy, back: "/", backLabel: "Home", section: "Privacy", footer: true });
    default:
      return missing();
  }
}

// Used by the router to fetch a page's code before switching to it. It never rejects: if the code cannot be fetched
// the page itself shows the "This page didn't load" screen (see lazyPage.jsx).
export const preloadRoute = (path) => (resolve(path).Page.load?.() ?? Promise.resolve()).catch(() => {});
