// Homepage text, in plain words. Edit here; keep every line true.
import { SITE } from "../config/site";

export const HERO = {
  title: "Brand, web and digital services from",
  accent: "one accountable studio.",
  text: "Design, development, marketing, data and automation for businesses in India and abroad. Scope, timeline and price are agreed in writing before work begins.",
  // The picture beside (desktop) or under (phone) the headline: public/hero-arch.webp, a 4:5 crop of public/banner.webp.
  image: "/hero-arch.webp",
  imageAlt: "ELORA Studio, Design. Create. Build. The studio's carved doorway monogram in front of an ancient cave temple.",
};

// Three promises under the buttons. Each is already stated elsewhere on the site. The reply time comes from SITE.replyTime.
const reply = SITE.replyTime ? ` ${SITE.replyTime.toLowerCase()}` : "";
export const POINTS = [
  "Scope, timeline and price agreed in writing before work starts",
  `We reply by email${reply}`,
  "Remote projects for clients in India and abroad",
];

// What a visitor does, in order.
export const START = [
  { title: "Tell us what you need", text: "Pick one or more services, or choose \"Not sure yet\"." },
  { title: "Send a short brief", text: "Three short steps: what you need, timing and budget (both optional), and where to reply." },
  { title: "Get a written plan", text: `We reply by email${reply}. Scope, timeline and price are agreed in writing before any work starts.` },
];
