// ─────────────────────────────────────────────────────────────────────────────────────────────
//  MAIL SETTINGS. Edit these three lines. This file does not read environment variables.
//
//  RESEND_API_KEY  resend.com → API Keys → Create API Key (choose "Sending access"), then paste it here.
//                  Anyone who can read this file can send mail as you, so keep the GitHub repo private.
//  MAIL_TO         the inbox that receives enquiries. While MAIL_FROM is Resend's test sender, Resend only
//                  delivers to the address you signed up to Resend with, so MAIL_TO must be that address.
//  MAIL_FROM       leave it as it is until you verify your own domain at resend.com/domains. Then use an
//                  address on that domain, for example "ELORA Studio <hello@yourdomain.com>".
//
//  After editing, commit and push. Vercel redeploys by itself; there is nothing to add in its dashboard.
// ─────────────────────────────────────────────────────────────────────────────────────────────
const RESEND_API_KEY = "re_PASTE_YOUR_KEY_HERE";
const MAIL_TO = "contact.elorastudio@gmail.com";
const MAIL_FROM = "ELORA Studio <onboarding@resend.dev>";

const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// Always a string, never throws, even if someone posts numbers, arrays or nothing.
const str = (v) => (typeof v === "string" ? v : "");
const oneLine = (v) => v.replace(/[\r\n]+/g, " ").trim();

// A little protection against someone flooding the inbox: at most 5 briefs per 10 minutes from one IP address.
// The counts live in this server instance's memory. Vercel may run several instances and restarts them from time to
// time, so this slows a flood down; it does not stop a determined one. For a hard limit, turn on rate limiting in the
// Vercel dashboard (project, Firewall). Real visitors never come near it.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_SENDS = 5;
const recentSends = new Map(); // ip -> times of its recent briefs

const clientIp = (req) => str(req.headers?.["x-forwarded-for"]).split(",")[0].trim() || str(req.headers?.["x-real-ip"]).trim();

function overLimit(ip) {
  if (!ip) return false; // no address to count against: let it through rather than block everyone together
  const now = Date.now();
  const recent = (recentSends.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  const blocked = recent.length >= MAX_SENDS;
  if (!blocked) recent.push(now);
  recentSends.set(ip, recent);
  if (recentSends.size > 500) for (const [k, v] of recentSends) if (!v.some((t) => now - t < WINDOW_MS)) recentSends.delete(k); // keep memory small
  return blocked;
}

// The key with any stray space or newline removed. It counts as ready once the placeholder has been replaced.
const KEY = RESEND_API_KEY.trim();
const keyReady = KEY.startsWith("re_") && !/PASTE|YOUR/i.test(KEY);

// Resend answers a refusal with { name, message, statusCode }. Read it so the log says exactly what to change.
// (Printed in the Vercel logs only; the visitor just sees that sending failed and is offered WhatsApp and email.)
async function readRefusal(r) {
  const raw = await r.text().catch(() => "");
  try {
    const j = JSON.parse(raw);
    return { name: str(j.name), message: str(j.message) || raw.slice(0, 300) };
  } catch {
    return { name: "", message: raw.slice(0, 300) };
  }
}

function hint(status, { name, message }) {
  const m = message.toLowerCase();
  if (name === "invalid_api_key" || m.includes("api key is invalid"))
    return "The key in api/contact.js is wrong or was deleted. Create a new key in Resend, paste it into RESEND_API_KEY and push.";
  if (name === "missing_api_key" || status === 401) return "Resend received no usable key. Check RESEND_API_KEY at the top of api/contact.js.";
  if (m.includes("testing emails") || m.includes("verify a domain"))
    return "Resend's test sender only delivers to the email you signed up to Resend with. Make MAIL_TO that address, or verify your own domain at resend.com/domains and set MAIL_FROM to an address on it.";
  if (status === 422) return "Resend rejected the From or To address. Check MAIL_FROM and MAIL_TO.";
  if (status === 429) return "Resend's sending limit was reached. Try again later, or check your Resend plan.";
  return "";
}

export default async function handler(req, res) {
  // Open /api/contact in a browser to check the setup. It says whether the key has been pasted, nothing else.
  if (req.method === "GET") return res.status(200).json({ mail: keyReady ? "configured" : "paste your Resend key into api/contact.js" });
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

  if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || !message.trim()) return res.status(400).json({ error: "Invalid input", code: "invalid" });
  if (phone && !/^[+\d][\d\s().-]{5,28}$/.test(phone)) return res.status(400).json({ error: "Invalid input", code: "invalid" });
  if (name.length > 100 || email.length > 200 || service.length > 400 || timeline.length > 80 || budget.length > 80 || message.length > 5000)
    return res.status(400).json({ error: "Input too long", code: "invalid" });

  if (!keyReady) {
    console.error("Contact form: no Resend key yet. Paste it into RESEND_API_KEY at the top of api/contact.js, then push.");
    return res.status(500).json({ error: "Email is not configured", code: "not_configured" });
  }

  if (overLimit(clientIp(req))) {
    res.setHeader("Retry-After", String(WINDOW_MS / 1000));
    return res.status(429).json({ error: "Too many requests", code: "rate_limited" });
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
      headers: { Authorization: `Bearer ${KEY}`, "Content-Type": "application/json" },
      signal: AbortSignal.timeout(8000),
      body: JSON.stringify({
        from: MAIL_FROM,
        to: [MAIL_TO],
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
      const refusal = await readRefusal(r);
      console.error(`Contact form: Resend refused the message (HTTP ${r.status}${refusal.name ? `, ${refusal.name}` : ""}). ${hint(r.status, refusal)}`, refusal.message);
      return res.status(502).json({ error: "Send failed", code: `provider_${r.status}` });
    }
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("Contact form: could not reach Resend:", err);
    return res.status(502).json({ error: "Send failed", code: "network" });
  }
}
