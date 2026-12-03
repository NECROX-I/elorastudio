import { createContext, useContext, useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { CONTACT, LOCATION } from "./site.js";
import { SERVICES } from "./content.js";
import { FAQ } from "./data/faq.js";
import { Ico, pick } from "./theme.jsx";

export const StartCtx = createContext(() => {});
export const useStart = () => useContext(StartCtx);

export function useTitle(t) {
  useEffect(() => {
    document.title = t ? `${t} | ELORA Studio` : "ELORA Studio | Design. Create. Build.";
  }, [t]);
}

// Jump to #hash targets, otherwise to the top, whenever the page changes.
export function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const el = hash && document.getElementById(decodeURIComponent(hash.slice(1)));
    if (el) el.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);
  return null;
}

const PATHS = {
  services: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  solutions: "M12 3l9 5-9 5-9-5zM3 13l9 5 9-5",
  work: "M3 7h18v13H3zM8 7V4h8v3",
  contact: "M3 5h18v14H3zM3 6l9 7 9-7",
  plus: "M12 5v14M5 12h14",
  about: "M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0",
};
const Icon = ({ n }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={PATHS[n]} /></svg>
);

export function ContactList() {
  const items = [
    CONTACT.email && ["Email", CONTACT.email, `mailto:${CONTACT.email}`],
    CONTACT.whatsapp && ["WhatsApp", `+${CONTACT.whatsapp}`, `https://wa.me/${CONTACT.whatsapp}`],
    CONTACT.linkedin && ["LinkedIn", "View profile", CONTACT.linkedin],
    CONTACT.github && ["GitHub", CONTACT.github.replace(/^https?:\/\/(www\.)?/, ""), CONTACT.github],
  ].filter(Boolean);
  return (
    <ul className="clist">
      {items.map(([k, v, href]) => (
        <li key={k}>
          <a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
            <small>{k}</small>
            {v}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Header() {
  const start = useStart();
  return (
    <header className="top">
      <div className="wrap bar">
        <Link to="/" className="brand">
          <img src="/logo-mark-t.webp" alt="" width="36" height="36" />
          ELORA Studio
        </Link>
        <nav className="dnav" aria-label="Main">
          <NavLink to="/services">Services</NavLink>
          <NavLink to="/solutions">Solutions</NavLink>
          <NavLink to="/work">Work</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <button className="btn solid sm" onClick={() => start()}>Start a project</button>
        </nav>
        <Link to="/contact" className="pill">Contact</Link>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap fgrid">
        <div>
          <Link to="/" className="brand"><img src="/logo-mark-t.webp" alt="" width="30" height="30" />ELORA Studio</Link>
          <p className="muted">Design. Create. Build.</p>
          <p className="muted">
            <a href={LOCATION.link} target="_blank" rel="noopener noreferrer">{LOCATION.label}</a>
          </p>
        </div>
        <ul className="flinks">
          <li><Link to="/services">Services</Link></li>
          <li><Link to="/solutions">Solutions</Link></li>
          <li><Link to="/work">Work</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
        <ContactList />
      </div>
      <p className="wrap muted copy">© {new Date().getFullYear()} ELORA Studio</p>
    </footer>
  );
}

// Slot of each tab in the bar (the middle slot is the Start button). The glow slides to the active tab.
const SLOTS = ["/services", "/solutions", null, "/work", "/about"];
export function BottomBar() {
  const start = useStart();
  const { pathname } = useLocation();
  const idx = SLOTS.findIndex((p) => p && pathname.startsWith(p));
  const buzz = () => navigator.vibrate?.(8);
  return (
    <nav className="bbar" aria-label="Quick navigation" data-on={idx >= 0} style={{ "--i": Math.max(idx, 0) }}>
      <span className="ind" aria-hidden="true" />
      <NavLink to="/services" onClick={buzz}><Icon n="services" />Services</NavLink>
      <NavLink to="/solutions" onClick={buzz}><Icon n="solutions" />Solutions</NavLink>
      <button className="go" onClick={() => { buzz(); start(); }} aria-label="Start a project">
        <span className="disc"><Icon n="plus" /></span>Start
      </button>
      <NavLink to="/work" onClick={buzz}><Icon n="work" />Work</NavLink>
      <NavLink to="/about" onClick={buzz}><Icon n="about" />About</NavLink>
    </nav>
  );
}

const MSG = {
  invalid: "Please check your name, email and message, then try again.",
  rate_limited: "Too many enquiries from this connection. Please try again in a few minutes.",
  not_configured: "The form is not set up yet. Please email directly:",
  network: "Could not reach the server. Check your connection or email directly:",
  default: "The message could not be sent. Please try again or email directly:",
};
const TIMELINES = ["As soon as possible", "Within a month", "1 to 3 months", "Flexible"];
const BUDGETS = ["Under ₹25,000", "₹25,000 to ₹75,000", "₹75,000 to ₹2,00,000", "Above ₹2,00,000", "Not sure yet"];

export function EnquiryForm({ source, onDone, service = "" }) {
  const [st, setSt] = useState("idle");
  const [err, setErr] = useState("");

  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const body = { ...Object.fromEntries(new FormData(form)), source };
    setSt("sending");
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (r.ok) {
        form.reset();
        setSt("sent");
        return;
      }
      const j = await r.json().catch(() => ({}));
      setErr(MSG[j.code] || MSG.default);
    } catch {
      setErr(MSG.network);
    }
    setSt("error");
  }

  if (st === "sent")
    return (
      <div className="sent" role="status">
        <h3>Thank you</h3>
        <p>Your enquiry is on its way. The reply will come to your email address.</p>
        <button className="btn" onClick={onDone || (() => setSt("idle"))}>{onDone ? "Close" : "Send another"}</button>
      </div>
    );

  return (
    <form onSubmit={submit} className="form">
      <label>Your name<input name="name" autoComplete="name" required maxLength={100} /></label>
      <label>Your email<input name="email" type="email" autoComplete="email" inputMode="email" required maxLength={200} /></label>
      <label>WhatsApp number (optional)
        <input name="phone" type="tel" autoComplete="tel" inputMode="tel" pattern="[+0-9][0-9 ().\-]{5,28}" title="Digits only, with country code if possible" placeholder="+91 98765 43210" />
      </label>
      <label>What do you need?
        <select name="service" defaultValue={service}>
          <option value="" disabled>Choose a service</option>
          {SERVICES.map((s) => <option key={s.slug}>{s.title}</option>)}
          <option>Not sure yet</option>
        </select>
      </label>
      <div className="row2">
        <label>Timeline<select name="timeline" defaultValue="">
          <option value="">Not decided</option>{TIMELINES.map((t) => <option key={t}>{t}</option>)}
        </select></label>
        <label>Budget<select name="budget" defaultValue="">
          <option value="">Not decided</option>{BUDGETS.map((t) => <option key={t}>{t}</option>)}
        </select></label>
      </div>
      <label>Tell us about the project<textarea name="message" required maxLength={5000} placeholder="What are you making, and who is it for?" /></label>
      <input className="hp" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn solid" type="submit" disabled={st === "sending"}>{st === "sending" ? "Sending…" : "Send enquiry"}</button>
      {st === "error" && (
        <p className="err" role="alert">
          {err} <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        </p>
      )}
    </form>
  );
}

// The bottom sheet opened by the "Start" button.
export function Sheet({ open, service, onClose }) {
  const ref = useRef(null);
  const drag = useRef({ y: 0, dy: 0 });
  const down = (e) => { drag.current = { y: e.touches[0].clientY, dy: 0 }; ref.current.style.transition = "none"; };
  const move = (e) => {
    const dy = Math.max(0, e.touches[0].clientY - drag.current.y);
    drag.current.dy = dy;
    ref.current.style.transform = `translateY(${dy}px)`;
  };
  const up = () => {
    ref.current.style.transition = "transform .2s";
    if (drag.current.dy > 90) onClose();
    else ref.current.style.transform = "";
  };
  useEffect(() => {
    if (!open) return;
    const key = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", key);
    document.body.style.overflow = "hidden";
    ref.current?.focus();
    return () => {
      window.removeEventListener("keydown", key);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="scrim" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-t" tabIndex={-1} ref={ref}>
        <div className="grabzone" onTouchStart={down} onTouchMove={move} onTouchEnd={up} aria-hidden="true"><div className="grab" /></div>
        <button className="x" onClick={onClose} aria-label="Close">×</button>
        <h2 id="sheet-t">Start a project</h2>
        <p className="muted">Share a few details and the brief goes straight to the studio.</p>
        <EnquiryForm source="sheet" service={service} onDone={onClose} />
      </div>
    </div>
  );
}

// Full-screen banner behind the Home page. It drifts up and fades as the page scrolls, so the content
// that slides over it stays readable while a ghost of the banner remains. The value is set on the
// banner element only, so scrolling never restyles the rest of the page.
export function Backdrop() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    let raf = 0;
    const update = () => {
      raf = 0;
      el.style.setProperty("--fade", Math.min(Math.max(window.scrollY, 0) / (window.innerHeight * 0.8), 1).toFixed(3));
    };
    const onScroll = () => { raf = raf || requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div className="backdrop" ref={ref} aria-hidden="true">
      <img
        src="/elora-banner-768.webp"
        srcSet="/elora-banner-768.webp 768w, /elora-banner-1152.webp 1152w, /elora-banner-1536.webp 1536w"
        sizes="(max-aspect-ratio: 6/5) 190vw, 108vw"
        width="1536"
        height="1024"
        alt=""
        fetchpriority="high"
      />
    </div>
  );
}

export function Faq() {
  return (
    <div className="faq">
      {FAQ.map((f, i) => (
        <details key={f.q} className="cbox" style={{ "--c": pick(i) }}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

// Colourful quick-contact tiles. A link left empty in site.js is hidden; the studio location always shows.
export function ContactCards() {
  const host = (u) => u.replace(/^https?:\/\/(www\.)?/, "");
  const items = [
    CONTACT.email && ["Email", CONTACT.email, `mailto:${CONTACT.email}`, "Mail", "#ec6b8e"],
    CONTACT.whatsapp && ["WhatsApp", `+${CONTACT.whatsapp}`, `https://wa.me/${CONTACT.whatsapp}`, "MessageCircle", "#5bd68a"],
    CONTACT.linkedin && ["LinkedIn", "View profile", CONTACT.linkedin, "Linkedin", "#4fa8ff"],
    CONTACT.github && ["GitHub", host(CONTACT.github), CONTACT.github, "Github", "#a57bff"],
    ["Studio", LOCATION.label, LOCATION.link, "MapPin", "#e8b04a"],
  ].filter(Boolean);
  return (
    <ul className="qc">
      {items.map(([k, v, href, icon, c]) => (
        <li key={k}>
          <a className="qcard cbox" style={{ "--c": c }} href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
            <span className="chip"><Ico name={icon} size={20} /></span>
            <span><small>{k}</small><b>{v}</b></span>
          </a>
        </li>
      ))}
    </ul>
  );
}

// Google Map of the studio location, in a dark frame. The styled card behind the map stays usable if the embed is blocked.
export function MapCard() {
  return (
    <div className="mapcard cbox" style={{ "--c": "#e8b04a" }}>
      <div className="maphead">
        <span className="chip"><Ico name="MapPin" size={20} /></span>
        <div><small>Based in</small><b>{LOCATION.label}</b></div>
      </div>
      <div className="mapframe">
        <div className="mapfall">Loading map…</div>
        <iframe title={`Map of ${LOCATION.label}`} src={LOCATION.embed} loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" />
      </div>
      <div className="btns left">
        <a className="btn solid sm" href={LOCATION.link} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
        <a className="btn sm" href={LOCATION.dir} target="_blank" rel="noopener noreferrer">Get directions</a>
      </div>
    </div>
  );
}

// Thin colour bar under the top edge that shows how far down the page you are.
export function Progress() {
  const ref = useRef(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      ref.current?.style.setProperty("--p", h > 0 ? Math.min(window.scrollY / h, 1).toFixed(4) : "0");
    };
    const on = () => { raf = raf || requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, []);
  return <div className="prog" ref={ref} aria-hidden="true" />;
}

// Sections that start below the fold rise into view as they are scrolled to (skipped for reduced motion).
export function useReveal() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { rootMargin: "0px 0px -6% 0px", threshold: 0.04 }
    );
    document.querySelectorAll("main .sec, main .phead, main .detail, main .ahead").forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      el.classList.add("rv");
      io.observe(el);
    });
    return () => io.disconnect();
  }, [pathname]);
}
