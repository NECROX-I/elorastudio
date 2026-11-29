// Single source of truth for the portfolio.
// Every project uses the SAME pages. Only the data below changes:
//   homepage card  ->  /work/<slug>  (project page)  ->  /work/<slug>/<n>  (each image, large)
// While the array is empty, the Work section and its menu link are hidden automatically.
//
// Fields (only the first 7 are required):
//   id, slug, kind, title, category, type, overview   (required)
//   shortDescription  one or two sentences for the homepage card
//   status            optional label, e.g. "Completed" or "Upcoming"
//   features          optional list shown as "What's included"
//   technologies      optional list; the box is hidden if you leave it out
//   image             optional homepage card image (any shape: posters and logos are never cropped).
//                     Leave it out and the card shows the status instead of an image.
//   screenshots       optional list of gallery images. Each one gets its own page /work/<slug>/<n>.
//
// kind: "personal" -> Personal Projects, "client" -> Client Projects (use type "Client Project").
// layout (optional) picks the project page style. Leave it out for posters, designs, presentations:
//   "gallery" (default)  images only
//   "web"        website / web app: browser frames. Extra: liveUrl, repoUrl
//   "automation" AI & automation: problem -> workflow steps -> outcome. Extra: problem, outcome, steps
//   "data"       Excel / dashboards / reports: KPI tiles + what's inside. Extra: metrics, modules, outcome
//   "it"         e-commerce & IT support: challenge / what we did / result. Extra: problem, steps, outcome
//   client, delivered  optional: shown in the project header (for example client "Shy-Fly", delivered "March 2026")
//   outcome            what was delivered, in one sentence. Only what is true. Shown on every project page.
// Extra fields (all optional; a block simply does not appear if its field is missing):
//   liveUrl, repoUrl   buttons on the project page (web)
//   problem, outcome   short paragraphs
//   steps              [{ title, text, tool }]  (text and tool optional)
//   metrics            [{ value, label }]       ONLY real numbers you can back up
//   modules            [{ title, text }]        sheets / dashboards / reports inside the file
//
// Images live in public/projects/<slug>/ and are written WITHOUT "public" in the path.
// The images below are PLACEHOLDERS. Replace each file with your real design, keeping the same file name.

import { sameSlug } from "../lib/slug.js";

export const WORKS = [
  {
    id: 1,
    slug: "Shy-Fly",
    kind: "client",
    layout: "web",
    status: "Delivered",
    title: "ShyFly: For Every Woman, Every You.",
    category: "Web & UI/UX Development",
    type: "Client Project",
    shortDescription:
      "Shyfly is an online fashion and lifestyle store offering a wide range of products for women in one place.",
    overview:
      "A full-stack women's fashion and lifestyle ecommerce platform built for seamless product browsing, shopping, and secure online purchases.",
    features: ["Fashion", "Shopping", "Categories", "Payments"],
    technologies: ["React", "MongoDB", "Razorpay", "Resend", "Cloudinary"],
    client: "Shy-Fly",
    outcome:
      "Delivered as a live online store with product categories, shopping and Razorpay payments.",
    liveUrl: "https://shyflyfashion.com",
    repoUrl: "https://github.com/necrox-i/shyfly",
    image: "/projects/shyfly/shyfly-cover.webp",
    screenshots: [
      "/projects/shyfly/shyfly-1.webp",
      "/projects/shyfly/shyfly-2.webp",
    ],
  },
  {
    id: 2,
    slug: "Urban-Pulse",
    kind: "client",
    status: "Delivered",
    title: "Urban Pulse",
    category: "Graphic Design & Advertising",
    type: "Client Project",
    shortDescription: "A fitness advertising poster.",
    overview:
      "A high-energy fitness poster featuring bold typography, dynamic visuals, and an intense, attention-grabbing aesthetic.",
    features: ["1 fitness advertising poster"],
    image: "/projects/urban-pulse/poster.webp",
    screenshots: ["/projects/urban-pulse/poster.webp"],
  },
  {
    id: 3,
    slug: "SwadBun",
    kind: "client",
    status: "Delivered",
    title: "SwadBun",
    category: "Digital Marketing & Content",
    type: "Client Project",
    shortDescription: "Presentation pages for a bakery shop.",
    overview: "A collection of advertising and presentation designs created for a bakery shop.",
    // features: ["4 presentation pages"],
    image: "/projects/swadbun/cover.jpg",
    screenshots: [
      "/projects/swadbun/1.jpeg",
      "/projects/swadbun/2.jpeg",
      "/projects/swadbun/3.jpeg",
      "/projects/swadbun/4.jpeg",
      "/projects/swadbun/5.jpeg",
    ],
  },
];

// Case-insensitive, so /work/shy-fly and /work/Shy-Fly both open the same project.
export const getWork = (slug) => WORKS.find((w) => sameSlug(w.slug, slug));

// ---------------------------------------------------------------------------
// TEMPLATES for the other page styles. They are commented out on purpose so the
// placeholder text never shows on the live site. To use one: copy it into the
// WORKS array above, remove the leading "//", then replace every value.
// ---------------------------------------------------------------------------
// const TEMPLATES = [
//   {
//     id: 10, slug: "my-website", kind: "personal", layout: "web", status: "Completed",
//     title: "My Website", category: "Web & UI/UX Development", type: "Personal Project",
//     shortDescription: "One sentence.", overview: "What it is and what you built.",
//     features: ["Responsive layout", "Contact form"], technologies: ["React", "Vite", "Tailwind CSS"],
//     liveUrl: "https://example.com", repoUrl: "https://github.com/you/repo",
//     image: "/projects/my-website/cover.webp",
//     screenshots: ["/projects/my-website/01.webp", "/projects/my-website/02.webp"],
//   },
//   {
//     id: 11, slug: "my-automation", kind: "personal", layout: "automation", status: "Completed",
//     title: "My Automation", category: "AI & Automation", type: "Personal Project",
//     shortDescription: "One sentence.", overview: "What it does.",
//     problem: "The manual process it replaces.", outcome: "What changed, in plain words.",
//     steps: [
//       { title: "Trigger", text: "New enquiry arrives.", tool: "Webhook" },
//       { title: "Process", text: "Details are summarised and sorted.", tool: "AI model" },
//       { title: "Deliver", text: "Row added and reply drafted.", tool: "Google Sheets" },
//     ],
//     technologies: ["n8n", "OpenAI API"],
//   },
//   {
//     id: 12, slug: "my-dashboard", kind: "personal", layout: "data", status: "Completed",
//     title: "My Dashboard", category: "Business & Data Solutions", type: "Personal Project",
//     shortDescription: "One sentence.", overview: "What it tracks and for whom.",
//     modules: [{ title: "Sales summary", text: "Monthly totals by product." }, { title: "Inventory", text: "Stock levels." }],
//     metrics: [{ value: "5", label: "Sheets" }],   // only real numbers
//     technologies: ["Excel", "Pivot tables"],
//     screenshots: ["/projects/my-dashboard/01.webp"],
//   },
//   {
//     id: 13, slug: "my-store-setup", kind: "personal", layout: "it", status: "Completed",
//     title: "My Store Setup", category: "E-commerce & IT Support", type: "Personal Project",
//     shortDescription: "One sentence.", overview: "Scope in one line.",
//     problem: "What was broken or missing.", outcome: "What works now.",
//     steps: [{ title: "Set up store", text: "Products, payments, shipping." }, { title: "Connect domain", text: "DNS and SSL." }],
//     technologies: ["Shopify", "Cloudflare"],
//   },
// ];
