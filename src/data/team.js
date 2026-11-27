// The people shown in "The team" row on /about#team, in this order: founders first, then members.
// Each person:
//   name   required
//   role   optional, printed under the name ("Founder" or "Member" is used when it is left out)
//   photo  optional portrait. Save the file in public/team/ and write "/team/your-file.webp".
//          Best: a 4:5 portrait (for example 800 x 1000 px), under 200 KB. It is shown in full colour. Without a photo (or if the file is not found) the card shows the person's first letter.
//          Any shape works (portrait, square, landscape): the whole photo is shown. Use .jpg, .png or .webp; a phone's HEIC will not show.
//   fit    optional. By default the WHOLE photo is shown inside the card (nothing is cut off) and any spare space is filled with a
//          blurred copy of the photo. Write fit: "fill" to crop the photo so it fills the card edge to edge instead.
//   focus  optional, only with fit: "fill": which part of the photo stays in view, as "x% y%". Default "50% 22%" (centred, a little above
//          the middle, good for faces). A face near the top: "50% 10%". A face at the left of a wide photo: "20% 25%".
// A group with no people is simply left out. See MANAGING.md ("The team").

export const FOUNDERS = [
  // CHECK THIS ENTRY: the name was taken from the LinkedIn link in src/config/site.js. Correct it if it is wrong.
  { name: "Rahul Naskar", role: "Co-Founder", photo: "/images/team/rahul_naskar.jpg", focus: "50% 10%" },
  { name: "PradipJyoti Maity", role: "Co-Founder" },
  //
];

export const MEMBERS = [
  // { name: "Full Name", role: "Designer", photo: "/team/full-name.webp" },
  //
];
