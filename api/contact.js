const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// Always a string, never throws, even if someone posts numbers, arrays or nothing.
const str = (v) => (typeof v === "string" ? v : "");
const oneLine = (v) => v.replace(/[\r\n]+/g, " ").trim();
// Values pasted into Vercel often carry a space or a newline, which breaks the key. Trim them.
const env = (k) => (process.env[k] || "").trim();

// Why Resend refuses a message. Printed in the Vercel logs (never sent to the visitor) so the cause is obvious.
const HINTS = {
  401: "The API key is wrong or was deleted. Create a new one in Resend and update RESEND_API_KEY.",
  403: "Resend's test sender (onboarding@resend.dev) only delivers to the email you signed up to Resend with. Make CONTACT_TO that address, or verify your own domain and set CONTACT_FROM.",
  422: "Resend rejected the From or To address. Check CONTACT_FROM and CONTACT_TO.",
};

export default async function handler(req, res) {
  // Open /api/contact in a browser to check the setup. It says whether the key is present, nothing else.
  if (req.method === "GET") return res.status(200).json({ mail: env("RESEND_API_KEY") ? "configured" : "missing RESEND_API_KEY" });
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

  if (!name.trim() || !/^\S+@\S+\.\S+$/.test(email) || !message.trim()) return res.status(400).json({ error: "Invalid input", code: "invalid" });
  if (phone && !/^[+\d][\d\s().-]{5,28}$/.test(phone)) return res.status(400).json({ error: "Invalid input", code: "invalid" });
  if (name.length > 100 || email.length > 200 || service.length > 400 || timeline.length > 80 || budget.length > 80 || message.length > 5000)
    return res.status(400).json({ error: "Input too long", code: "invalid" });

  const key = env("RESEND_API_KEY");
  if (!key) {
    console.error("Contact form: RESEND_API_KEY is not set for this deployment. Add it in Vercel > Settings > Environment Variables, then redeploy.");
    return res.status(500).json({ error: "Email is not configured", code: "not_configured" });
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
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: env("CONTACT_FROM") || "ELORA Studio <onboarding@resend.dev>",
        to: [env("CONTACT_TO") || "contact.elorastudio@gmail.com"],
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
      console.error(`Contact form: Resend refused the message (HTTP ${r.status}). ${HINTS[r.status] ?? ""}`, await r.text());
      return res.status(502).json({ error: "Send failed", code: `provider_${r.status}` });
    }
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("Contact form: could not reach Resend:", err);
    return res.status(502).json({ error: "Send failed", code: "network" });
  }
}
