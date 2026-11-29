// Single source of truth for the five integrated solutions.
// Services describe what ELORA can do. Solutions combine several services around one business outcome.
// The header menus, /solutions, /solutions/<slug>, the contact form and the sitemap all read this file.
//
// Fields
//   slug          URL: /solutions/<slug>
//   icon          a name from src/components/OfferIcon.jsx
//   title, text   card title and one-sentence, outcome-focused description
//   blurb         a few words, shown in the header menu
//   headline      the large line on the detail page
//   deliverables  [{ title, service }]  what can be combined. `service` is a slug from services.js and is used to
//                 link each item to its service page and to build the "related services" list automatically.
//   problems      business problems this solution addresses
//   approach      how the work is approached (a short paragraph)
//   workflow      [{ title, text }]  five stages, shown as a sequence
//   addons        optional extras
//   related       slugs of other solutions shown at the bottom
//   image, meta   as in services.js

export const SOLUTIONS = [
  {
    slug: "startup-launch",
    icon: "Rocket",
    title: "Startup Launch Solutions",
    text: "Launch with a brand, website and digital foundation that make a new business look credible from day one.",
    blurb: "Brand, website and tools for a new business",
    headline: "From Idea to Market-Ready Business.",
    deliverables: [
      { title: "Brand identity", service: "creative-brand-design" },
      { title: "Website development", service: "web-ui-ux-development" },
      { title: "UI/UX design", service: "web-ui-ux-development" },
      { title: "Digital presence setup", service: "digital-marketing-content" },
      { title: "Business technology setup", service: "ecommerce-it-support" },
      { title: "Initial marketing assets", service: "creative-brand-design" },
      { title: "Analytics and tracking", service: "digital-marketing-content" },
    ],
    problems: [
      "You have a business idea but no brand, website or online presence yet.",
      "Hiring separate designers, developers and marketers is slow and hard to coordinate.",
      "You need to look credible to customers before you have a track record.",
      "You are not sure which tools and setup a new business needs.",
    ],
    approach:
      "We start by clarifying what you offer, who it is for and how soon you need to launch. Then we build the foundation in a sensible order: identity first, then the website and digital presence, then the marketing assets and tracking you need on launch day. One team handles every stage, so decisions made in the brand carry through to the site and everything after it.",
    workflow: [
      { title: "Discover", text: "Clarify the offer, the audience and the launch timeline." },
      { title: "Define the brand", text: "Create the identity, voice and visual direction." },
      { title: "Build the presence", text: "Design and develop the website and set up your digital channels." },
      { title: "Prepare to launch", text: "Produce launch assets, set up tools and tracking, and check everything." },
      { title: "Launch and support", text: "Go live, then stay available for fixes and adjustments." },
    ],
    addons: ["Social media launch content", "Pitch deck design", "Online store setup", "Enquiry chatbot", "Ongoing maintenance"],
    related: ["brand-development", "business-growth"],
    image: "/images/solutions/startup-launch.svg",
    imageAlt: "Illustration of a rocket travelling from a lightbulb towards a flag, representing an idea reaching the market.",
    meta: "Startup launch solutions from ELORA Studio: brand identity, website, digital presence and tracking, configured around your launch.",
  },
  {
    slug: "business-growth",
    icon: "TrendingUp",
    title: "Business Growth Solutions",
    text: "Improve how your business is found, how visitors become enquiries, and how you measure what works.",
    blurb: "Visibility, leads and measurable marketing",
    headline: "Turn Your Digital Presence Into a Growth Engine.",
    deliverables: [
      { title: "Website optimization", service: "web-ui-ux-development" },
      { title: "SEO", service: "digital-marketing-content" },
      { title: "Digital marketing", service: "digital-marketing-content" },
      { title: "Social media and content", service: "digital-marketing-content" },
      { title: "Lead generation infrastructure", service: "web-ui-ux-development" },
      { title: "Marketing automation", service: "ai-automation" },
      { title: "Business analytics", service: "business-data-solutions" },
    ],
    problems: [
      "Your website gets few visitors, or visitors who never get in touch.",
      "Marketing activity is scattered across channels without a plan.",
      "Follow-ups with enquiries are manual and easy to miss.",
      "You cannot tell which efforts actually produce leads.",
    ],
    approach:
      "We begin with a review of your current site, channels and numbers, then prioritise the changes most likely to make a difference: fixing what stops visitors from getting in touch, building steady search and content visibility, and automating follow-up. Reporting is set up from the start, so decisions rest on evidence rather than guesses.",
    workflow: [
      { title: "Audit", text: "Review your website, channels and the data you already have." },
      { title: "Prioritise", text: "Agree which changes and campaigns come first." },
      { title: "Improve and publish", text: "Optimise the site, create content and launch campaigns." },
      { title: "Automate", text: "Connect forms, follow-ups and reporting." },
      { title: "Review and refine", text: "Read the results together and adjust the plan." },
    ],
    addons: ["Paid advertising campaigns", "Video content production", "Email marketing", "Monthly reporting dashboard", "Campaign landing pages"],
    related: ["startup-launch", "digital-transformation"],
    image: "/images/solutions/business-growth.svg",
    imageAlt: "Illustration of ascending steps with a rising arrow and a flag on the highest step.",
    meta: "Business growth solutions from ELORA Studio: website optimization, SEO, marketing, lead generation and analytics, configured to your goals.",
  },
  {
    slug: "digital-transformation",
    icon: "Workflow",
    title: "Digital Transformation Solutions",
    text: "Replace manual, disconnected processes with connected systems, automation and clear reporting.",
    blurb: "Automation, software and data for operations",
    headline: "Make Your Business Smarter With Technology.",
    deliverables: [
      { title: "Business process analysis", service: "business-data-solutions" },
      { title: "AI integration", service: "ai-automation" },
      { title: "Workflow automation", service: "ai-automation" },
      { title: "Custom software", service: "web-ui-ux-development" },
      { title: "API integration", service: "ai-automation" },
      { title: "Data dashboards", service: "business-data-solutions" },
      { title: "Operational optimization", service: "business-data-solutions" },
    ],
    problems: [
      "Work depends on spreadsheets, email threads and manual copying.",
      "Systems do not share data, so teams re-enter the same information.",
      "Leadership cannot see the current state of the business without asking around.",
      "You are curious about AI but do not want a gimmick.",
    ],
    approach:
      "We map how work actually flows today, find where time and accuracy are lost, and recommend changes in order of value. Where software is the answer we build or connect it; where a simpler process change is enough, we say so. Changes are introduced in stages so your team keeps working while the systems improve.",
    workflow: [
      { title: "Map the process", text: "Document how work flows today and where it slows down." },
      { title: "Recommend changes", text: "Agree what to automate, integrate or simplify, in priority order." },
      { title: "Build and connect", text: "Develop the software, automations and integrations." },
      { title: "Hand over", text: "Walk your team through the new way of working." },
      { title: "Measure and improve", text: "Review results and tune the system as needs change." },
    ],
    addons: ["Team training sessions", "Additional integrations", "Custom reporting dashboards", "Question-answering chatbot", "Ongoing support"],
    related: ["business-growth", "ecommerce"],
    image: "/images/solutions/digital-transformation.svg",
    imageAlt: "Illustration of disconnected dashed boxes leading to a gear connected to a network of nodes.",
    meta: "Digital transformation solutions from ELORA Studio: process analysis, AI integration, workflow automation, custom software and dashboards.",
  },
  {
    slug: "ecommerce",
    icon: "ShoppingBag",
    title: "E-commerce Solutions",
    text: "Go from products to a working store that takes payments, matches your brand and keeps running smoothly.",
    blurb: "Build, launch and grow an online store",
    headline: "Build, Launch, and Grow Your Online Store.",
    deliverables: [
      { title: "E-commerce website development", service: "ecommerce-it-support" },
      { title: "Store design", service: "web-ui-ux-development" },
      { title: "Product catalogue setup", service: "ecommerce-it-support" },
      { title: "Payment integration", service: "ecommerce-it-support" },
      { title: "Marketing integration", service: "digital-marketing-content" },
      { title: "Store automation", service: "ai-automation" },
      { title: "Technical support", service: "ecommerce-it-support" },
    ],
    problems: [
      "You sell offline or on social media and want a store of your own.",
      "Your current store is slow, dated or hard to manage.",
      "Orders, stock and payments are tracked by hand.",
      "You need help after launch, not only before it.",
    ],
    approach:
      "We choose the platform and store structure that suit your products and the way you sell, design the store to match your brand, set up the catalogue and payments, and connect the tools you will use every day. After launch we stay available for support and improvements.",
    workflow: [
      { title: "Plan the store", text: "Choose the platform, structure and payment methods." },
      { title: "Design the experience", text: "Create the store design around your brand and products." },
      { title: "Build and load", text: "Develop the store, add the catalogue and connect payments." },
      { title: "Test and launch", text: "Check ordering, payment and the mobile experience, then go live." },
      { title: "Support and grow", text: "Maintenance, fixes and improvements after launch." },
    ],
    addons: ["Search and marketing setup", "Product page copywriting", "Order and inventory automation", "Accounting and shipping integrations", "Ongoing maintenance"],
    related: ["startup-launch", "business-growth"],
    image: "/images/solutions/ecommerce.svg",
    imageAlt: "Illustration of a shopping cart filled with products beside a rising growth arrow.",
    meta: "E-commerce solutions from ELORA Studio: store design and development, catalogue setup, payments, automation and ongoing support.",
  },
  {
    slug: "brand-development",
    icon: "Gem",
    title: "Brand Development Solutions",
    text: "Define who you are and express it consistently across your logo, website and every piece of communication.",
    blurb: "Strategy, identity and consistent communication",
    headline: "Build a Brand People Recognize and Remember.",
    deliverables: [
      { title: "Brand strategy", service: "creative-brand-design" },
      { title: "Logo and visual identity", service: "creative-brand-design" },
      { title: "Brand guidelines", service: "creative-brand-design" },
      { title: "Website design", service: "web-ui-ux-development" },
      { title: "Marketing materials", service: "creative-brand-design" },
      { title: "Content direction", service: "digital-marketing-content" },
      { title: "Brand communication", service: "creative-brand-design" },
    ],
    problems: [
      "Your business has grown but your brand still looks improvised.",
      "Your visuals, tone and website do not feel like they belong together.",
      "Competitors look more established even when you are just as capable.",
      "Each new designer or vendor interprets your brand differently.",
    ],
    approach:
      "We start with strategy: who you serve and what makes you different. Then we turn it into an identity, guidelines and a website that apply it. Content direction and marketing materials follow, so the brand shows up the same way everywhere people meet it.",
    workflow: [
      { title: "Discover and position", text: "Define your audience, your difference and your tone." },
      { title: "Design the identity", text: "Create the logo, colours, typography and visual style." },
      { title: "Document the system", text: "Write the guidelines that keep the brand consistent." },
      { title: "Apply it", text: "Design the website, materials and content direction." },
      { title: "Hand over", text: "Deliver final files with everything explained." },
    ],
    addons: ["Presentation templates", "Social media template kit", "Print and packaging design", "Brand launch content", "Ongoing design support"],
    related: ["startup-launch", "business-growth"],
    image: "/images/solutions/brand-development.svg",
    imageAlt: "Illustration of a logo mark inside nested arches with a colour palette, a guidelines page and a business card.",
    meta: "Brand development solutions from ELORA Studio: brand strategy, logo and identity, guidelines, website design and marketing materials.",
  },
];

// Copy for the /solutions page itself.
export const SOLUTIONS_OVERVIEW = {
  h1: "Solutions built around the outcome you want.",
  lead:
    "Services describe what we provide individually. Solutions combine several of them around a business goal: launching, growing, going digital, selling online or building a brand.",
  short: "Services combined around one goal: launch, grow, go digital, sell online or build a brand.",
  image: "/images/solutions/overview.svg",
  imageAlt: "Illustration of three overlapping circles combining into one shape, representing services combined into a solution.",
};

export const getSolution = (slug) => SOLUTIONS.find((s) => s.slug === slug);

// The service divisions a solution draws on, most-used first (derived, so it never goes out of date).
export const servicesOf = (solution) => {
  const count = new Map();
  solution.deliverables.forEach((d) => count.set(d.service, (count.get(d.service) ?? 0) + 1));
  return [...count.entries()].sort((a, b) => b[1] - a[1]).map(([slug]) => slug);
};

// The solutions that include a given service, most-relevant first.
export const solutionsUsing = (serviceSlug) =>
  SOLUTIONS.map((s) => ({ s, n: s.deliverables.filter((d) => d.service === serviceSlug).length }))
    .filter((x) => x.n > 0)
    .sort((a, b) => b.n - a.n)
    .map((x) => x.s);
