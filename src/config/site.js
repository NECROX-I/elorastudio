// Everything about the studio that you edit by hand lives here. No component needs touching.

export const SITE = {
  name: "ELORA Studio",
  shortName: "ELORA",
  tagline: "Design. Create. Build.",
  email: "contact.elorastudio@gmail.com",
  location: "Kolkata, West Bengal, India",
  availability: "Always Available For You.",
  // The status line on the homepage (with the glowing dot). Set to "" to hide it.
  announcement: "Now taking on new projects — tell us what you need.",
  mapQuery: "Kolkata, India",
  // Shown on the Contact page and after a brief is sent, only when not empty.
  // Write a promise you can keep, e.g. "Within 1 business day".
  replyTime: "Within 24-48 hours",
  whatsapp: "917439485463",
  linkedin: "https://www.linkedin.com/in/itzrahulnaskar/",
};

export const FORM_ENDPOINT = "/api/contact";

// Sections you can switch off without deleting anything. Change false to true to bring one back.
export const FEATURES = {
  // "The team" on the About page. Paused for now: the people and photos are kept in src/data/team.js.
  team: false,
};

// A WhatsApp link, optionally with a ready-written message.
export const waLink = (text) =>
  `https://wa.me/${SITE.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

// The bottom bar on phones, left to right. `to` is a page, `action: "start"` opens the project sheet (the
// raised gold arch in the middle). The Work tab only appears once src/data/works.js has a project.
// `match` lists the route groups that light the tab up (see `tab` in src/app/routes.jsx).
export const TABS = [
  { id: "home", label: "Home", to: "/", icon: "home" },
  { id: "services", label: "Services", to: "/services", icon: "grid" },
  { id: "start", label: "Start a project", short: "Start", action: "start", icon: "spark" },
  { id: "work", label: "Work", to: "/work", icon: "images", needsWork: true },
  { id: "about", label: "Studio", to: "/about", icon: "arch" },
];

// The same places as links in the side rail on tablets and desktops (960px and up).
export const NAV = [
  { id: "home", label: "Home", to: "/" },
  { id: "services", label: "Services", to: "/services" },
  { id: "solutions", label: "Solutions", to: "/solutions" },
  { id: "work", label: "Our Work", to: "/work", needsWork: true },
  { id: "about", label: "Studio", to: "/about" },
];

// The optional questions in step 2 of the project sheet. Edit freely, or set a list to [] to drop that question.
// These are PLACEHOLDER ranges: change them to what you actually work with.
export const TIMELINES = ["As soon as possible", "Within a month", "In 1 to 3 months", "Flexible"];
export const BUDGETS = ["Under ₹10,000", "₹10,000 to ₹30,000", "₹30,000 to ₹75,000", "Above ₹75,000", "Not sure yet"];
