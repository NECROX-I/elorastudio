// Vercel function: POST /api/contact sends the enquiry through Resend. GET reports the setup.
// Set in Vercel (Project > Settings > Environment Variables). Never commit keys.
//   RESEND_API_KEY  required.   MAIL_TO  inbox for enquiries.   MAIL_FROM  verified sender once you own a domain.
//   Optional shared rate limit: UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN (or KV_REST_API_URL / KV_REST_API_TOKEN).
const KEY = (process.env.RESEND_API_KEY || "").trim();
const MAIL_TO = process.env.MAIL_TO || "contact.elorastudio@gmail.com";
const MAIL_FROM = process.env.MAIL_FROM || "ELORA Studio <onboarding@resend.dev>";
const REDIS_URL = (process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || "").replace(/\/+$/, "");
const REDIS_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || "";
const keyReady = KEY.startsWith("re_");
const shared = Boolean(REDIS_URL && REDIS_TOKEN);

const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const str = (v) => (typeof v === "string" ? v : "");
const oneLine = (v) => v.replace(/[\r\n]+/g, " ").trim();
const ipOf = (req) => str(req.headers?.["x-forwarded-for"]).split(",")[0].trim() || str(req.headers?.["x-real-ip"]).trim();

// At most 5 enquiries per 10 minutes per IP. Shared via Redis when configured, else per server instance.
const WINDOW_S = 600, MAX_SENDS = 5, recent = new Map();
function overLimitHere(ip) {
  const now = Date.now();
  const hits = (recent.get(ip) || []).filter((t) => now - t < WINDOW_S * 1000);
  const blocked = hits.length >= MAX_SENDS;
  if (!blocked) hits.push(now);
  recent.set(ip, hits);
  if (recent.size > 500) for (const [k, v] of recent) if (!v.some((t) => now - t < WINDOW_S * 1000)) recent.delete(k);
  return blocked;
}
async function overLimit(ip) {
  if (!ip) return false;
  if (shared) {
    try {
      const key = `elora:contact:${ip}`;
      const r = await fetch(`${REDIS_URL}/pipeline`, {
        method: "POST",
        headers: { Authorization: `Bearer ${REDIS_TOKEN}`, "Content-Type": "application/json" },
        body: JSON.stringify([["SET", key, 0, "EX", WINDOW_S, "NX"], ["INCR", key]]),
        signal: AbortSignal.timeout(2500),
      });
      if (!r.ok) throw new Error(`Redis HTTP ${r.status}`);
      const count = Number((await r.json())?.[1]?.result);
      if (!Number.isFinite(count)) throw new Error("no count");
      return count > MAX_SENDS;
    } catch (err) {
      console.error("Contact form: shared rate limit unavailable, using this instance:", err.message);
    }
  }
  return overLimitHere(ip);
}

function hint(status, name, message) {
  const m = message.toLowerCase();
  if (name === "invalid_api_key" || m.includes("api key is invalid")) return "The Resend key is wrong or deleted. Create a new one and update RESEND_API_KEY.";
  if (name === "missing_api_key" || status === 401) return "Resend received no usable key. Check RESEND_API_KEY.";
  if (m.includes("testing emails") || m.includes("verify a domain")) return "Resend's test sender only delivers to the address you signed up with. Set MAIL_TO to it, or verify a domain and set MAIL_FROM.";
  if (status === 422) return "Resend rejected the From or To address. Check MAIL_FROM and MAIL_TO.";
  if (status === 429) return "Resend's sending limit was reached.";
  return "";
}

export default async function handler(req, res) {
  if (req.method === "GET")
    return res.status(200).json({ mail: keyReady ? "configured" : "set RESEND_API_KEY in Vercel", rateLimit: shared ? "shared" : "per-instance" });
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const b = req.body && typeof req.body === "object" ? req.body : {};
  const name = str(b.name), email = str(b.email).trim(), message = str(b.message), service = str(b.service);
  const phone = str(b.phone).trim(), timeline = oneLine(str(b.timeline)), budget = oneLine(str(b.budget));
  const source = b.source === "sheet" || b.source === "page" ? b.source : "";

  if (str(b._gotcha)) return res.status(200).json({ ok: true }); // honeypot: pretend success
  if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || !message.trim()) return res.status(400).json({ error: "Invalid input", code: "invalid" });
  if (phone && !/^[+\d][\d\s().-]{5,28}$/.test(phone)) return res.status(400).json({ error: "Invalid input", code: "invalid" });
  if (name.length > 100 || email.length > 200 || service.length > 400 || timeline.length > 80 || budget.length > 80 || message.length > 5000)
    return res.status(400).json({ error: "Input too long", code: "invalid" });
  if (!keyReady) {
    console.error("Contact form: RESEND_API_KEY is not set in Vercel.");
    return res.status(500).json({ error: "Email is not configured", code: "not_configured" });
  }
  if (await overLimit(ipOf(req))) {
    res.setHeader("Retry-After", String(WINDOW_S));
    return res.status(429).json({ error: "Too many requests", code: "rate_limited" });
  }

  const rows = [["Name", oneLine(name)], ["Email", email], ["WhatsApp", phone], ["Needs", oneLine(service)], ["Timeline", timeline], ["Budget", budget]].filter(([, v]) => v);
  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${KEY}`, "Content-Type": "application/json" },
      signal: AbortSignal.timeout(8000),
      body: JSON.stringify({
        from: MAIL_FROM, to: [MAIL_TO], reply_to: email,
        subject: `New ELORA Studio enquiry from ${oneLine(name).slice(0, 80)}`,
        html: rows.map(([k, v]) => `<p><b>${k}:</b> ${esc(v)}</p>`).join("") + `<p><b>Message:</b></p><p>${esc(message).replace(/\n/g, "<br>")}</p>` +
          (source ? `<p style="color:#888;font-size:12px">Sent from the ${source === "sheet" ? "Start a project sheet" : "Contact page"}.</p>` : ""),
        text: `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nMessage:\n${message}`,
      }),
    });
    if (!r.ok) {
      const raw = await r.text().catch(() => "");
      let j = {}; try { j = JSON.parse(raw); } catch {}
      const msg = str(j.message) || raw.slice(0, 300);
      console.error(`Contact form: Resend refused (HTTP ${r.status}). ${hint(r.status, str(j.name), msg)}`, msg);
      return res.status(502).json({ error: "Send failed", code: `provider_${r.status}` });
    }
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("Contact form: could not reach Resend:", err);
    return res.status(502).json({ error: "Send failed", code: "network" });
  }
}
