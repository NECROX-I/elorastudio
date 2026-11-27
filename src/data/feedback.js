// Client feedback. Each quote is shown on the page of the project it belongs to (/work/<slug>), and nowhere else.
// Add one block per quote, as many as you like, in the client's own words and with their permission.
//   quote, name, role   name: the person's real name if they agree, otherwise "Owner"
//   project             the slug of the project in works.js. Capitals do not matter ("Shy-Fly" = "shy-fly").
//                       Required: a quote whose project matches no slug in works.js is not shown anywhere,
//                       and `npm run build` prints a warning for it.
// Several quotes can share one project: the project page lists all of them, in the order written here.
// To hide a quote, put // in front of every line of its block, or delete the block.
import { sameSlug } from "../lib/slug.js";

export const FEEDBACK = [
  {
    quote:
      "Elora Studio did an amazing job bringing our vision to life. We're extremely happy with the final result and truly satisfied with the entire experience!",
    project: "Shy-Fly",
    name: "Sumit Punday",
    role: "Shy-Fly · Website Development",
  },
  {
    quote: "Satisfied with the service you've done 👍",
    project: "SwadBun",
    name: "Sanjay Sinha",
    role: "SwadBun · Graphic Design & Advertising",
  },
];

// Every quote for one project (matched by slug, ignoring capitals).
export const feedbackFor = (slug) => FEEDBACK.filter((f) => sameSlug(f.project, slug));
