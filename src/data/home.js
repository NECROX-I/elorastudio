// Homepage text, in plain words. Edit here; keep every line true.
import { SITE } from "../config/site";

export const HERO = {
  title: "Brand, web and digital services from",
  accent: "one accountable studio.",
  text: "Design, development, marketing, data and automation for businesses in India and abroad. Scope, timeline and price are agreed in writing before work begins.",
  // The same promise in one short line, for phones (see src/styles/mobile-lite.css).
  short: "Design, websites, marketing, data and AI for businesses in India and abroad.",
};

// Three promises under the intro. Phones only. Each is already stated elsewhere on the site. The reply time comes from SITE.replyTime.
const reply = SITE.replyTime ? ` ${SITE.replyTime.toLowerCase()}` : "";
export const POINTS = [
  "Price and timeline agreed in writing first",
  `We reply by email${reply}`,
  "Remote projects for clients in India and abroad",
];

// What a visitor does, in order: the "How it works" rows on the phone homepage.
export const START = [
  { title: "Tell us what you need", text: "Pick a service, or choose \"Not sure yet\"." },
  { title: "Send a short brief", text: "Three quick steps. Timing and budget are optional." },
  { title: "Get a written plan", text: `We reply by email${reply} with scope, timeline and price in writing.` },
];
