// Homepage text, in plain words. Edit here; keep every line true.
import { SITE } from "../config/site";

export const HERO = {
  title: "Branding, websites and digital systems for your business, from one studio.",
  text: "Design, development, marketing, data and automation under one roof. You deal directly with the people doing the work.",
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
