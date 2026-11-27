import Accordion from "../components/Accordion";
import Icon from "../components/Icon";
import Link from "../components/Link";
import OfferRow from "../components/OfferRow";
import SectionTitle from "../components/SectionTitle";
import Steps from "../components/Steps";
import WorkCard from "../components/WorkCard";
import { SITE, waLink } from "../config/site";
import { FAQ } from "../data/faq";
import { HERO, POINTS, START } from "../data/home";
import { PROCESS } from "../data/process";
import { SERVICES } from "../data/services";
import { SOLUTIONS } from "../data/solutions";
import { WORKS } from "../data/works";
import { openEnquiry } from "../features/enquiry/store";

// A business visitor's questions, in order: what do you do, what can it do for me, can I see proof, how do you work,
// what do I do next. Same content on phone and desktop; src/styles/ui-base.css lays it out for each.
export default function Home() {
  const process = PROCESS.filter((p) => !p.ongoing);
  const faq = FAQ.slice(0, 4).map((f) => ({ title: f.q, body: <p>{f.a}</p> }));
  return (
    <>
      <section className="hm" aria-labelledby="hm-h">
        <div className="hm__copy">
          <h1 id="hm-h">{HERO.title}</h1>
          <p className="lead">{HERO.text}</p>
          <div className="hm__cta">
            <button type="button" className="btn" onClick={() => openEnquiry()}>
              Start a project
            </button>
            {WORKS.length > 0 && (
              <Link href="/work" className="btn btn--ghost">
                See our work
              </Link>
            )}
          </div>
          <ul className="hm__pts">
            {POINTS.map((p) => (
              <li key={p}>
                <Icon name="check" size={18} />
                {p}
              </li>
            ))}
          </ul>
        </div>
        <section className="hm__start" aria-labelledby="hm-s">
          <h2 id="hm-s">How to get started</h2>
          <Steps steps={START} />
        </section>
      </section>

      <section className="sec wrap" aria-labelledby="hm-g">
        <SectionTitle id="hm-g" title="Start with your goal" text="Each solution combines the services it needs around one business outcome." to="/solutions" toLabel="All solutions" />
        <ul className="rows">
          {SOLUTIONS.map((s) => (
            <OfferRow key={s.slug} item={s} base="/solutions" />
          ))}
        </ul>
      </section>

      <section className="sec wrap" aria-labelledby="hm-n">
        <SectionTitle id="hm-n" title="Or hire one service" text="Specialist work for a single job or an ongoing need." to="/services" toLabel="All services" />
        <div className="hm__chips">
          {SERVICES.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="chip">
              {s.title}
            </Link>
          ))}
        </div>
      </section>

      {WORKS.length > 0 && (
        <section className="sec" aria-labelledby="hm-w">
          <div className="wrap">
            <SectionTitle id="hm-w" title="Our work" text="Open a project to see every page, screen and detail." to="/work" />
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

      <div className="sec wrap hm__duo">
        <section aria-labelledby="hm-p">
          <SectionTitle id="hm-p" title="How a project runs" text="Five steps. Support continues after delivery." to="/about#process" toLabel="Details" />
          <Steps steps={process} />
        </section>
        <section aria-labelledby="hm-f">
          <SectionTitle id="hm-f" title="Common questions" />
          <Accordion items={faq} />
          <p className="faq__more">
            <Link href="/about#faq" className="link">
              More questions
            </Link>
          </p>
        </section>
      </div>

      <section className="sec wrap">
        <div className="cta-card">
          <h2>Ready to start?</h2>
          <p>Send a short brief and we'll reply by email. A message on WhatsApp or an email works too.</p>
          <div className="stack">
            <button type="button" className="btn btn--ink" onClick={() => openEnquiry()}>
              Start a project
            </button>
            <a className="btn btn--line-ink" href={waLink(`Hi ${SITE.name}, I'd like to talk about a project.`)} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            <a className="btn btn--line-ink" href={`mailto:${SITE.email}`}>
              {SITE.email}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
