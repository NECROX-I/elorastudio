// Single source of truth for the six service divisions.
// The header menus, /services, /services/<slug>, the contact form and the sitemap all read this file,
// so editing a title, description or capability here updates everywhere. No component needs touching.
//
// Fields
//   slug          URL: /services/<slug>. Changing it changes the URL (update public/sitemap.xml too).
//   icon          a name from src/components/OfferIcon.jsx
//   title, text   card title and one-sentence description
//   blurb         a few words, shown in the header menu
//   headline      the large line on the detail page
//   intro         one short paragraph on the detail page
//   capabilities  [{ title, text }]  what is offered
//   problems      business problems this division addresses
//   related       slugs of other services shown at the bottom of the detail page
//   image         3:2 picture in /public/images/services/ (swap the file or the path to use a photo)
//   meta          search-result description, about 150 characters

export const SERVICES = [
  {
    slug: "creative-brand-design",
    icon: "Palette",
    title: "Creative & Brand Design",
    // text: "Build distinctive brand identities and compelling visual experiences that help businesses communicate their value.",
    blurb: "Identity, logos, graphics and presentations",
    headline:
      "Brand identities and visuals that say what your business stands for.",
    intro:
      "Good design makes a business easier to recognise, trust and remember.",
    capabilities: [
      {
        title: "Brand identity and strategy",
        text: "Positioning, personality and a visual direction that fit your audience and goals.",
      },
      {
        title: "Logo design",
        text: "Logos built to stay clear and consistent from a favicon to a signboard.",
      },
      {
        title: "Graphic design",
        text: "Posters, social graphics, banners and print-ready artwork.",
      },
      {
        title: "Brand guidelines",
        text: "A simple rulebook for logo, colour, type and layout, so your team stays consistent.",
      },
      {
        title: "Marketing creatives",
        text: "Campaign visuals and ad creatives sized for the channels you use.",
      },
      {
        title: "Presentation design",
        text: "Clear, well-structured decks that are easy to present and easy to update.",
      },
      {
        title: "Visual communication",
        text: "Infographics, diagrams and layouts that explain complex information at a glance.",
      },
    ],
    problems: [
      "Your brand looks different on every platform and document.",
      "Your business looks less established than it really is.",
      "Marketing materials take too long because every piece starts from scratch.",
      "Presentations are cluttered and hard to follow.",
    ],
    related: [
      "web-ui-ux-development",
      "digital-marketing-content",
      "ecommerce-it-support",
    ],
    image: "/images/services/creative-brand-design.svg",
    imageAlt:
      "Illustration of a logo mark drawn on a construction grid, with a bezier curve and a colour palette.",
    meta: "Brand identity, logo design, graphic design, brand guidelines and presentation design from ELORA Studio in Kolkata, for clients in India and worldwide.",
  },
  {
    slug: "web-ui-ux-development",
    icon: "Globe",
    title: "Web & UI/UX Development",
    // text: "Design and develop modern, responsive digital experiences that combine functionality, performance, and usability.",
    blurb: "Websites, web apps and custom software",
    headline: "Websites and web apps that are fast, usable and built to last.",
    intro:
      "We design the interface and build the code behind it, from a one-page launch site to a custom web application, with responsive layouts, clean structure and performance in mind.",
    capabilities: [
      {
        title: "Website development",
        text: "Business websites that are responsive, accessible and easy to maintain.",
      },
      {
        title: "Landing pages",
        text: "Focused single-purpose pages for campaigns, launches and enquiries.",
      },
      {
        title: "UI/UX design",
        text: "User flows, wireframes and interface design shaped around how visitors actually use a site.",
      },
      {
        title: "Web applications",
        text: "Interactive apps with accounts, dashboards and data handled in the browser and on the server.",
      },
      {
        title: "Custom software",
        text: "Tools built around your own workflow when off-the-shelf software does not fit.",
      },
      {
        title: "Frontend and backend development",
        text: "Interfaces, APIs and databases built together so they fit.",
      },
      {
        title: "Website optimization",
        text: "Speed, accessibility, search basics and fixes for sites that already exist.",
      },
    ],
    problems: [
      "Your current site is slow or hard to use on a phone.",
      "Visitors arrive but do not know what to do next.",
      "You need a tool or portal that no off-the-shelf product provides.",
      "Updating the website depends on someone who is no longer available.",
    ],
    related: ["creative-brand-design", "ecommerce-it-support", "ai-automation"],
    image: "/images/services/web-ui-ux-development.svg",
    imageAlt:
      "Illustration of a browser window with a hero section, content cards, a cursor and a code symbol.",
    meta: "Website development, landing pages, UI/UX design, web applications and custom software from ELORA Studio, built responsive, accessible and fast.",
  },
  {
    slug: "digital-marketing-content",
    icon: "Megaphone",
    title: "Digital Marketing & Content",
    // text: "Help businesses improve their online visibility, reach relevant audiences, and build stronger digital engagement.",
    blurb: "SEO, social, ads and video content",
    headline: "Be found by the right people, and give them a reason to stay.",
    intro:
      "We plan and run the search, social, content and advertising work that brings relevant visitors to your business, then track what is working so effort goes where it counts.",
    capabilities: [
      {
        title: "Search engine optimization",
        text: "On-page, technical and content improvements that help the right customers find you.",
      },
      {
        title: "Social media management",
        text: "Planning, posting and community management on the platforms you use.",
      },
      {
        title: "Content strategy",
        text: "A content plan tied to your audience and goals, not just a posting calendar.",
      },
      {
        title: "Digital advertising",
        text: "Paid campaigns on search and social platforms, set up with clear targeting and budgets.",
      },
      {
        title: "Video editing and content production",
        text: "Edited video, reels and short-form content for social and the web.",
      },
      {
        title: "Campaign management",
        text: "Planning, launching and reviewing campaigns from brief to report.",
      },
      {
        title: "Marketing analytics",
        text: "Tracking and reporting that show which channels and content bring results.",
      },
    ],
    problems: [
      "People cannot find your business when they search.",
      "Social media is irregular because nobody has time to run it.",
      "Advertising money is spent without a clear view of what it achieved.",
      "You have content ideas but no plan connecting them to your goals.",
    ],
    related: [
      "creative-brand-design",
      "web-ui-ux-development",
      "business-data-solutions",
    ],
    image: "/images/services/digital-marketing-content.svg",
    imageAlt:
      "Illustration of a rising bar chart with a trend line, a magnifying glass, a video card and a chat bubble.",
    meta: "SEO, social media management, content strategy, digital advertising and video content from ELORA Studio to grow your online visibility.",
  },
  {
    slug: "business-data-solutions",
    icon: "BriefcaseBusiness",
    title: "Business & Data Solutions",
    // text: "Turn business information into useful insights and improve operational efficiency through structured data solutions.",
    blurb: "Analysis, dashboards and process improvement",
    headline:
      "Turn scattered business information into decisions you can act on.",
    intro:
      "We organise your data, build the sheets and dashboards that make sense of it, and tidy the processes around it, so reporting takes less effort and tells you more.",
    capabilities: [
      {
        title: "Data analysis",
        text: "Cleaning, exploring and interpreting your data to answer specific business questions.",
      },
      {
        title: "Business intelligence",
        text: "Structured reporting that brings data from different sources into one view.",
      },
      {
        title: "Excel solutions",
        text: "Formula-driven workbooks, templates and automation in Excel and other spreadsheets.",
      },
      {
        title: "Reporting dashboards",
        text: "Dashboards that show the figures you review most, kept up to date from your data.",
      },
      {
        title: "Data visualization",
        text: "Charts and visuals that make trends and comparisons easy to read.",
      },
      {
        title: "Workflow optimization",
        text: "Mapping repetitive tasks and simplifying them step by step.",
      },
      {
        title: "Business process improvement",
        text: "Reviewing how work moves through your business and recommending practical changes.",
      },
    ],
    problems: [
      "Reports are rebuilt by hand every week or month.",
      "Information lives in several files and nobody fully trusts the numbers.",
      "Decisions rely on guesses because the data is hard to read.",
      "Routine tasks take hours because the process was never reviewed.",
    ],
    related: [
      "ai-automation",
      "web-ui-ux-development",
      "digital-marketing-content",
    ],
    image: "/images/services/business-data-solutions.svg",
    imageAlt:
      "Illustration of a business dashboard with a donut chart, summary tiles, a bar chart and a data table.",
    meta: "Data analysis, business intelligence, Excel solutions, reporting dashboards and process improvement from ELORA Studio.",
  },
  {
    slug: "ai-automation",
    icon: "Bot",
    title: "AI & Automation",
    // text: "Help businesses simplify operations and improve productivity through practical AI and automation solutions.",
    blurb: "Chatbots, integrations and workflow automation",
    headline:
      "Practical AI and automation that take repetitive work off your team.",
    intro:
      "We look for the tasks that use up time, connect your tools, add AI where it genuinely helps and automate the rest, so people can spend their time on work that needs judgement.",
    capabilities: [
      {
        title: "AI integration",
        text: "Adding AI features to your existing website, app or workflow.",
      },
      {
        title: "AI-powered applications",
        text: "Applications built around language models for tasks like drafting, summarising and search.",
      },
      {
        title: "Chatbot development",
        text: "Website and messaging chatbots that answer common questions and collect enquiries.",
      },
      {
        title: "Workflow automation",
        text: "Automated steps between forms, spreadsheets, email and the tools you already use.",
      },
      {
        title: "API integrations",
        text: "Connecting platforms so data moves between them without copy and paste.",
      },
      {
        title: "Intelligent business processes",
        text: "Processes that classify, route or summarise information automatically, with a person still in control.",
      },
      {
        title: "Automation consulting",
        text: "An honest review of what is worth automating, and what is not.",
      },
    ],
    problems: [
      "Staff copy the same data between tools every day.",
      "Customers wait for answers to questions you have already answered many times.",
      "You want to use AI but are not sure where it would actually help.",
      "Your tools do not talk to each other.",
    ],
    related: [
      "business-data-solutions",
      "web-ui-ux-development",
      "ecommerce-it-support",
    ],
    image: "/images/services/ai-automation.svg",
    imageAlt:
      "Illustration of an AI chip at the centre of a network of connected nodes.",
    meta: "AI integration, chatbots, workflow automation and API integrations from ELORA Studio, practical automation that saves your team time.",
  },
  {
    slug: "ecommerce-it-support",
    icon: "MonitorCog",
    title: "E-commerce & IT Support",
    // text: "Build and maintain reliable digital commerce experiences and provide ongoing technical assistance.",
    blurb: "Online stores, payments and technical support",
    headline:
      "Online stores that take payments reliably, and support that keeps them running.",
    intro:
      "We set up and improve online stores, connect payments and platforms, and stay available for maintenance and technical help after launch.",
    capabilities: [
      {
        title: "E-commerce development",
        text: "Custom and platform-based stores built for browsing, checkout and order handling.",
      },
      {
        title: "Online store setup",
        text: "Products, categories, shipping and store settings configured and ready to sell.",
      },
      {
        title: "Payment integration",
        text: "Payment gateways connected and checked for the payment methods your customers use.",
      },
      {
        title: "E-commerce optimization",
        text: "Better product pages, a smoother checkout and a faster store.",
      },
      {
        title: "Website maintenance",
        text: "Updates, backups and monitoring to keep your site secure and online.",
      },
      {
        title: "Technical support",
        text: "Help with domains, hosting, email, software and troubleshooting.",
      },
      {
        title: "Platform integrations",
        text: "Connecting your store with inventory, accounting, shipping and marketing tools.",
      },
    ],
    problems: [
      "You want to sell online but do not know which platform fits.",
      "Customers leave at checkout because it is slow or confusing.",
      "Site updates, backups and security are nobody's job.",
      "A technical problem appears and there is nobody to call.",
    ],
    related: [
      "web-ui-ux-development",
      "digital-marketing-content",
      "ai-automation",
    ],
    image: "/images/services/ecommerce-it-support.svg",
    imageAlt:
      "Illustration of a shop front with a striped awning, a payment card and a settings gear.",
    meta: "E-commerce development, online store setup, payment integration, website maintenance and technical support from ELORA Studio.",
  },
];

// Copy for the /services page itself.
export const SERVICES_OVERVIEW = {
  h1: "Creative, digital and technology services under one roof.",
  lead: "From brand identity and websites to marketing, data, AI automation and e-commerce, ELORA Studio covers six service divisions, so one team can take your project from first idea to launch and keep it running.",
  short: "Six services, one team. Hire one, or combine several.",
  image: "/images/services/overview.svg",
  imageAlt:
    "Illustration of six arched tiles, each holding a symbol for one of the studio's service divisions.",
};

export const getService = (slug) => SERVICES.find((s) => s.slug === slug);
