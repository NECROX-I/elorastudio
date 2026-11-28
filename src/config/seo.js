// Page titles, descriptions and canonical URLs. Used in two places so they can never disagree:
//   - the browser (src/hooks/usePageMeta.js) when a visitor moves between pages
//   - the build (scripts/prerender.mjs), which writes a real HTML file for each page so search engines
//     and link previews (WhatsApp, LinkedIn) see the right title and description without running JavaScript.
// This file imports nothing but plain data, so Node can run it. Imports keep their ".js" for that reason.
import { SERVICES } from "../data/services.js";
import { SOLUTIONS } from "../data/solutions.js";
import { WORKS } from "../data/works.js";

// Change this one line if the site moves to another domain (also update index.html, public/robots.txt and public/sitemap.xml).
export const SITE_URL = "https://elora-studioo.vercel.app";
export const OG_IMAGE = "/og-banner.jpg"; // 1200 x 630 JPEG cut from banner.webp: WhatsApp and LinkedIn read JPEG more reliably than WebP
const BRAND = "ELORA Studio";

export const abs = (path) => SITE_URL + path;

const HOME = ["Home", "/"];

export const servicesIndexMeta = () => ({
  path: "/services",
  title: `Creative, Web, Marketing, Data & AI Services — ${BRAND}`,
  description:
    "Brand design, web development, digital marketing, data, AI automation and e-commerce support from one studio in Kolkata, working with clients in India and abroad.",
  crumbs: [HOME, ["Services", "/services"]],
});

export const solutionsIndexMeta = () => ({
  path: "/solutions",
  title: `Business Solutions: Launch, Growth, Transformation — ${BRAND}`,
  description:
    "Integrated solutions that combine design, web, marketing, data and AI around one goal: launch, growth, digital transformation, online selling or brand building.",
  crumbs: [HOME, ["Solutions", "/solutions"]],
});

export const aboutMeta = () => ({
  path: "/about",
  title: `About, Process and FAQ — ${BRAND}`,
  description:
    "Who ELORA Studio is, how a project runs from first message to final file, and answers to common questions.",
  crumbs: [HOME, ["About", "/about"]],
});

export const workMeta = () => ({
  path: "/work",
  title: `Our Work — ${BRAND}`,
  description: "Selected projects from ELORA Studio. Open a project to see every page, screen and detail.",
  crumbs: [HOME, ["Our Work", "/work"]],
});

export const contactMeta = () => ({
  path: "/contact",
  title: `Start a project — Contact ${BRAND}`,
  description:
    "Send ELORA Studio a brief in three short steps, or reach the studio on WhatsApp, email or LinkedIn. Kolkata, working with clients in India and worldwide.",
  crumbs: [HOME, ["Contact", "/contact"]],
});

export const privacyMeta = () => ({
  path: "/privacy",
  title: `Privacy — ${BRAND}`,
  description: "What ELORA Studio collects through its contact form and how it is used.",
  crumbs: [HOME, ["Privacy", "/privacy"]],
});

// One project page (/work/<slug>). The description is the project's own short description plus its category, so even a
// very short one ("A fitness advertising poster.") reads as a proper search snippet.
const sentence = (t) => (/[.!?]$/.test(t) ? t : `${t}.`);
export const projectMeta = (w) => ({
  path: `/work/${w.slug}`,
  title: `${w.title} — ${BRAND}`,
  description: `${sentence((w.shortDescription || w.overview || w.title).trim())} ${w.category ? `${w.category} project` : "Project"} by ${BRAND}.`,
  crumbs: [HOME, ["Our Work", "/work"], [w.title, `/work/${w.slug}`]],
});

export const serviceMeta = (s) => ({
  path: `/services/${s.slug}`,
  title: `${s.title} Services — ${BRAND}`,
  description: s.meta,
  crumbs: [HOME, ["Services", "/services"], [s.title, `/services/${s.slug}`]],
});

export const solutionMeta = (s) => ({
  path: `/solutions/${s.slug}`,
  title: `${s.title} — ${BRAND}`,
  description: s.meta,
  crumbs: [HOME, ["Solutions", "/solutions"], [s.title, `/solutions/${s.slug}`]],
});

// Every page this feature adds, for the build step and the sitemap check.
export const allRoutes = () => [
  { ...aboutMeta(), h1: "About ELORA" },
  { ...workMeta(), h1: "Our Work" },
  ...WORKS.map((w) => ({ ...projectMeta(w), h1: w.title })),
  { ...contactMeta(), h1: "Start a project" },
  { ...privacyMeta(), h1: "Privacy" },
  { ...servicesIndexMeta(), h1: "Services" },
  ...SERVICES.map((s) => ({ ...serviceMeta(s), h1: s.title })),
  { ...solutionsIndexMeta(), h1: "Solutions" },
  ...SOLUTIONS.map((s) => ({ ...solutionMeta(s), h1: s.title })),
];

// schema.org breadcrumb trail for a page.
export const breadcrumbLd = (crumbs) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: abs(path),
  })),
});
