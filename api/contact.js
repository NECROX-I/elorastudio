const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// Always a string, never throws, even if someone posts numbers, arrays or nothing.
const str = (v) => (typeof v === "string" ? v : "");
const oneLine = (v) => v.replace(/[\r\n]+/g, " ").trim();

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const body = req.body && typeof req.body === "object" ? req.body : {};
  const name = str(body.name);
  const email = str(body.email).trim();
  const message = str(body.message);
  const service = str(body.service);
  // Optional fields from the three-step brief. Older versions of the form send only the four above, and that still works.
  const phone = str(body.phone).trim();
  const timeline = oneLine(str(body.timeline));
  const budget = oneLine(str(body.budget));
  const source = body.source === "sheet" || body.source === "page" ? body.source : "";

  // Honeypot: pretend success so bots don't retry
  if (str(body._gotcha)) return res.status(200).json({ ok: true });

  if (!name.trim() || !/^\S+@\S+\.\S+$/.test(email) || !message.trim()) return res.status(400).json({ error: "Invalid input" });
  if (phone && !/^[+\d][\d\s().-]{5,28}$/.test(phone)) return res.status(400).json({ error: "Invalid input" });
  if (name.length > 100 || email.length > 200 || service.length > 400 || timeline.length > 80 || budget.length > 80 || message.length > 5000)
    return res.status(400).json({ error: "Input too long" });

  // A missing key is a setup problem: say so in the logs instead of sending "Bearer undefined".
  if (!process.env.RESEND_API_KEY) {
    console.error("RESEND_API_KEY is not set");
    return res.status(500).json({ error: "Email is not configured" });
  }

  // Only the lines the visitor filled in.
  const rows = [
    ["Name", oneLine(name)],
    ["Email", email],
    ["WhatsApp", phone],
    ["Needs", oneLine(service)],
    ["Timeline", timeline],
    ["Budget", budget],
  ].filter(([, v]) => v);

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || "ELORA Studio <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO || "contact.elorastudio@gmail.com"],
        reply_to: email,
        subject: `New ELORA Studio enquiry from ${oneLine(name).slice(0, 80)}`,
        html:
          rows.map(([k, v]) => `<p><b>${k}:</b> ${esc(v)}</p>`).join("") +
          `<p><b>Message:</b></p><p>${esc(message).replace(/\n/g, "<br>")}</p>` +
          (source ? `<p style="color:#888;font-size:12px">Sent from the ${source === "sheet" ? "Start a project sheet" : "Contact page"}.</p>` : ""),
        text: `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nMessage:\n${message}`,
      }),
    });

    if (!r.ok) {
      console.error("Resend error:", r.status, await r.text());
      return res.status(502).json({ error: "Send failed" });
    }
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("Contact handler failed:", err);
    return res.status(502).json({ error: "Send failed" });
  }
}
