import Icon from "../components/Icon";
import Link from "../components/Link";
import SectionTitle from "../components/SectionTitle";
import ServiceCard from "../components/ServiceCard";
import WorkCard from "../components/WorkCard";
import { SITE } from "../config/site";
import { SERVICES } from "../data/services";
import { TRUST } from "../data/trust";
import { WORKS } from "../data/works";
import { openEnquiry } from "../features/enquiry/store";

const LINES = ["Design.", "Create.", "Build."];

// The first screen is a doorway into the cave: the photo cut into the ELORA arch, the words lit by a slow lamp.
// Below it, only what a visitor needs, in order: what we do, proof, why trust us, how to start.
// (Contact tiles, the solutions list and the install card live on their own pages; the bottom bar and the top bar
// already carry WhatsApp and Start a project.)
export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-h">
        <div className="hero__stage">
          <figure className="hero__arch arch">
            <img
              src="/hero-temple.webp"
              alt="A shaft of sunlight falling into a carved cave temple, with a lone figure standing on the steps."
              width="490"
              height="1024"
              fetchPriority="high"
              decoding="async"
            />
            <span className="hero__lamp" aria-hidden="true" />
            <span className="hero__shade" aria-hidden="true" />
          </figure>
          <h1 id="hero-h" className="hero__h">
            {LINES.map((t, i) => (
              <span key={t}>
                <span className="ln" style={{ "--i": i }}>
                  {t}
                </span>{" "}
              </span>
            ))}
          </h1>
        </div>

        <div className="wrap hero__copy">
          <p className="hero__tag">Creative &amp; digital studio</p>
          <p className="lead">Heritage-inspired craft for the modern web. One studio, one point of contact.</p>
          <div className="hero__cta">
            <button type="button" className="btn" onClick={() => openEnquiry()}>
              Start a project
            </button>
            {WORKS.length > 0 ? (
              <Link href="/work" className="btn btn--ghost">
                See our work
              </Link>
            ) : (
              <Link href="/services" className="btn btn--ghost">
                Explore services
              </Link>
            )}
          </div>
          {SITE.announcement && (
            <p className="status">
              <span className="dot" aria-hidden="true" />
              {SITE.announcement}
            </p>
          )}
        </div>
      </section>

      <section className="sec" aria-labelledby="svc-h">
        <div className="wrap">
          <SectionTitle id="svc-h" title="What do you need?" text="Six specialist services. Hire one, or combine them." to="/services" />
        </div>
        <ul className="rail" aria-label="Services">
          {SERVICES.map((s) => (
            <ServiceCard key={s.slug} item={s} />
          ))}
        </ul>
        <div className="wrap">
          <p className="browse">
            Not sure where to start?{" "}
            <Link href="/solutions" className="link">
              Browse by goal
            </Link>
          </p>
        </div>
      </section>

      {WORKS.length > 0 && (
        <section className="sec" aria-labelledby="work-h">
          <div className="wrap">
            <SectionTitle id="work-h" title="Selected work" text="Open a project to see every page, screen and detail." to="/work" />
          </div>
          <ul className="rail rail--work" aria-label="Projects">
            {WORKS.map((w) => (
              <li key={w.id}>
                <WorkCard w={w} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="sec wrap" aria-labelledby="trust-h">
        <SectionTitle id="trust-h" title="Ideas turned into meaningful results" />
        <ul className="trust">
          {TRUST.map((t) => (
            <li key={t.title}>
              <Link href={t.to}>
                <span className="trust__ico">
                  <Icon name={t.icon} size={22} />
                </span>
                <span>
                  <strong>{t.title}</strong>
                  <small>{t.text}</small>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="sec wrap">
        <div className="cta-card">
          <h2>Have a project in mind?</h2>
          <p>Tell us what you need. We'll reply by email with the simplest route to get it done.</p>
          <div className="stack">
            <button type="button" className="btn btn--ink" onClick={() => openEnquiry()}>
              Start a project
            </button>
            <a className="btn btn--line-ink" href={`mailto:${SITE.email}`}>
              {SITE.email}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
