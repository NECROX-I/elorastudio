import { SITE } from "../../config/site";

// The brief as a plain message, for the "Send on WhatsApp" button. It carries only what the person has filled in.
export function composeBrief(d) {
  const lines = [`Hi ${SITE.name}, ${d.name?.trim() ? `I'm ${d.name.trim()}. ` : ""}I'd like to talk about a project.`];
  if (d.picks?.length) lines.push(`Needs: ${d.picks.join(", ")}`);
  if (d.timeline) lines.push(`Timeline: ${d.timeline}`);
  if (d.budget) lines.push(`Budget: ${d.budget}`);
  if (d.message?.trim()) lines.push("", d.message.trim().slice(0, 1200));
  if (d.email?.trim()) lines.push("", `Email: ${d.email.trim()}`);
  return lines.join("\n");
}
