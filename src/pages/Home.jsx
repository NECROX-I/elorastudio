import { useEffect, useRef } from "react";
import Icon from "../components/Icon";
import Link from "../components/Link";
import { SITE, waLink } from "../config/site";
import { HERO, POINTS, START } from "../data/home";
import { SERVICES } from "../data/services";
import { WORKS } from "../data/works";
import { openEnquiry } from "../features/enquiry/store";

// The homepage: the studio banner is a fixed backdrop. The first screen is the banner alone (its own logo and tagline),
// with the two actions in the dark foreground. Scrolling dims it and the type slides over it.
function Index({ id, title, to, toLabel, className = "", children }) {
  return (
    <section className={`wrap tp__sec ${className}`.trim()} aria-labelledby={id}>
      <header className="tp__h">
        <h2 id={id}>{title}</h2>
        {to && <Link href={to}>{toLabel}</Link>}
      </header>
      <ol>{children}</ol>
    </section>
  );
}

function Item({ n, href, title, note }) {
  return (
    <li>
      <Link href={href} className="tp__row">
        <span className="tp__n">{String(n).padStart(2, "0")}</span>
        <h3>{title}</h3>
        <p>{note}</p>
      </Link>
    </li>
  );
}

// One step of "How it works": the same row as an Item, but not a link.
function Step({ n, title, note }) {
  return (
    <li>
      <div className="tp__row tp__row--static">
        <span className="tp__n">{String(n).padStart(2, "0")}</span>
        <h3>{title}</h3>
        <p>{note}</p>
      </div>
    </li>
  );
}

export default function Home() {
  const bg = useRef(null);
  const reply = SITE.replyTime ? ` We reply by email ${SITE.replyTime.toLowerCase()}.` : "";

  // --dim goes from 0 (banner fully lit) to 1 (banner pulled back) over the first half screen of scrolling.
  useEffect(() => {
    const el = bg.current;
    if (!el) return undefined;
    let raf = 0;
    const tick = () => {
      raf = 0;
      el.style.setProperty("--dim", Math.min(1, window.scrollY / (window.innerHeight * 0.5)).toFixed(3));
    };
    const on = () => raf || (raf = requestAnimationFrame(tick));
    tick();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);

  return (
    <>
      <div className="tp__bg" ref={bg} aria-hidden="true">
        <picture>
          <source media="(min-width: 960px)" srcSet="/banner.webp" width="1536" height="1024" />
          <img src="/hero-arch.webp" alt="" width="819" height="1024" fetchpriority="high" decoding="async" />
        </picture>
        <span className="tp__dim" />
        <span className="tp__vig" />
        <span className="tp__grain" />
      </div>

      <section className="tp__cover" aria-label={`${SITE.name}, ${SITE.tagline}`}>
        <div className="tp__act tp__act--c">
          <button type="button" className="btn" onClick={() => openEnquiry()}>
            Start a project
          </button>
          {WORKS.length > 0 && (
            <Link href="/work" className="btn btn--ghost">
              View our work
            </Link>
          )}
        </div>
      </section>

      <section className="wrap tp__intro" aria-labelledby="hm-h">
        <p className="tp__kicker">
          {SITE.name} · {SITE.location.split(",")[0]}
        </p>
        <h1 id="hm-h">
          {HERO.title} <em>{HERO.accent}</em>
        </h1>
        <p className="tp__lead">
          <span className="on-d">{HERO.text}</span>
          <span className="on-m">{HERO.short}</span>
        </p>
        <ul className="tp__pts on-m" aria-label="What to expect">
          {POINTS.map((t) => (
            <li key={t}>
              <Icon name="check" size={18} />
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </section>

      <Index id="hm-n" title="Services" to="/services" toLabel="All services">
        {SERVICES.map((s, i) => (
          <Item key={s.slug} n={i + 1} href={`/services/${s.slug}`} title={s.title} note={s.blurb} />
        ))}
      </Index>

      <Index id="hm-s" title="How it works" className="on-m">
        {START.map((s, i) => (
          <Step key={s.title} n={i + 1} title={s.title} note={s.text} />
        ))}
      </Index>

      {WORKS.length > 0 && (
        <Index id="hm-w" title="Selected work" to="/work" toLabel="All work">
          {WORKS.map((w, i) => (
            <Item key={w.id} n={i + 1} href={`/work/${w.slug}`} title={w.title} note={w.category} />
          ))}
        </Index>
      )}

      <section className="wrap tp__end" aria-labelledby="hm-c">
        <h2 id="hm-c">
          Discuss your <em>project.</em>
        </h2>
        <p>
          <span className="on-d">Send a short brief and we will respond with a written plan.{reply}</span>
          <span className="on-m">Send a short brief.{reply}</span>
        </p>
        <div className="tp__act">
          <button type="button" className="btn" onClick={() => openEnquiry()}>
            Start a project
          </button>
          <a className="btn btn--ghost on-m" href={waLink(`Hi ${SITE.name}, I'd like to talk about a project.`)} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" size={19} /> Chat on WhatsApp
          </a>
          <a className="tp__link" href={`mailto:${SITE.email}`}>
            {SITE.email}
          </a>
        </div>
      </section>
    </>
  );
}
