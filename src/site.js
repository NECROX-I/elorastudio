// Contact details. A link left as "" is hidden everywhere.
//   whatsapp: digits with country code, no + or spaces, e.g. "919876543210"
//   linkedin: full profile or company URL
export const CONTACT = {
  "whatsapp": "",
  "linkedin": "",
  "github": "https://github.com/necrox-i",
  "email": "contact.elorastudio@gmail.com"
};
// Shows the "Taking new projects" badge. Set to false when you are fully booked.
export const AVAILABLE = true;
// Studio location, used for the Google Map on the Contact page and the footer.
const Q = encodeURIComponent("Kolkata, West Bengal, India");
export const LOCATION = {
  label: "Kolkata, West Bengal, India",
  embed: `https://maps.google.com/maps?q=${Q}&z=11&hl=en&output=embed`,
  link: `https://www.google.com/maps/search/?api=1&query=${Q}`,
  dir: `https://www.google.com/maps/dir/?api=1&destination=${Q}`
};
// Vision section copy on the home page.
export const VISION = {
  title: "One studio, carved from a single block.",
  text: [
    "The rock-cut temples of Ellora were shaped from the cliff itself, so nothing in them is bolted on. ELORA Studio works the same way.",
    "Brand, website, marketing, data, automation and store are designed together, so they look and behave like one thing, and one person answers for all of it."
  ],
  points: ["Brand and identity", "Websites and apps", "Marketing and content", "Data and reporting", "AI and automation", "E-commerce and support"]
};
